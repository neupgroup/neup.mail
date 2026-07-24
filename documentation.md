# Custom Email Infrastructure Requirements

## 1. Project Overview

The goal is to build a complete email infrastructure controlled by a central application.

The system should support:

* Sending outbound emails
* Receiving inbound emails
* Email delivery tracking
* Email open tracking
* External email client connections
* Centralized authentication
* Database-backed mailbox and user management
* Reliable message storage
* Recovery from service or server failures

The infrastructure should not depend on user accounts, passwords, or mailbox configuration being permanently stored inside local mail-server configuration files.

The main application and its database should remain the primary source of truth.

---

## 2. Main System Components

The infrastructure will contain several separate but connected components.

### 2.1 Central Application

The central application will manage:

* User accounts
* Organizations
* Domains
* Email addresses
* Mailboxes
* Authentication credentials
* Application-specific passwords
* Permissions
* Sending permissions
* Receiving permissions
* SMTP access
* Mail client access
* Message metadata
* Email tracking records
* Domain configuration
* Delivery status
* Account suspension and access revocation

The central application will be responsible for deciding:

* Whether a user exists
* Whether an email address exists
* Whether a user is allowed to send
* Whether a user is allowed to access a mailbox
* Whether a user is allowed to connect through an external email client
* Which domains and sender addresses belong to each account
* Whether authentication credentials are valid
* Which messages are visible to each authenticated account

The central application database will be the authoritative source for user, account, mailbox, permission, and authentication data.

---

### 2.2 SMTP Service

The SMTP service will handle outbound email submission and server-to-server email delivery.

Its responsibilities will include:

* Accepting authenticated email submissions
* Validating the sender
* Validating the authenticated user
* Checking whether the sender is authorized
* Applying sending policies
* Queuing outgoing messages
* Signing messages with DKIM
* Delivering messages to destination mail servers
* Retrying temporary delivery failures
* Recording delivery attempts
* Recording SMTP responses
* Recording delivery success or failure
* Preventing sender spoofing
* Applying sending limits
* Applying abuse protection
* Sending delivery status notifications where required

The SMTP service should not independently maintain a separate permanent user database.

Instead, it should authenticate and authorize users through the central application or a shared authentication service controlled by the application.

---

### 2.3 Inbound Mail Receiver

The inbound receiver will accept emails sent to domains managed by the platform.

Its responsibilities will include:

* Listening for inbound SMTP connections
* Receiving messages from external mail servers
* Validating recipient domains
* Validating recipient email addresses
* Rejecting unknown recipients when appropriate
* Applying spam and security checks
* Preserving the complete raw email
* Storing message headers
* Storing the message body
* Storing attachments
* Recording sender and recipient information
* Delivering the message into the correct mailbox
* Making received messages available through the central application

Inbound mail must first be stored reliably before secondary processing begins.

This prevents email loss if:

* The application crashes
* The database temporarily becomes unavailable
* Attachment processing fails
* Spam analysis fails
* A background worker stops
* The server restarts during processing

The system should acknowledge successful SMTP receipt only after the message has been saved to durable storage.

---

### 2.4 Email Web Application

The platform will include an email interface similar to Gmail or other webmail applications.

The web application will allow users to:

* View inbox messages
* View sent messages
* View drafts
* View archived messages
* View spam messages
* View trash
* Compose emails
* Reply to emails
* Reply to all participants
* Forward emails
* Add attachments
* Search messages
* Organize messages using folders or labels
* Mark messages as read or unread
* Track message status
* View delivery failures
* View message headers where permitted
* Manage signatures
* Manage sender identities
* Manage external client access

The application will not itself replace the mail transport infrastructure.

Instead, it will communicate with the SMTP and mailbox services through controlled internal APIs or protocols.

---

## 3. Authentication Architecture

Authentication must be controlled by the central application.

The platform should not require manually creating every user inside local SMTP server files.

Authentication data should be stored in the application database.

Relevant records may include:

* User ID
* Account ID
* Organization ID
* Domain ID
* Mailbox ID
* Email address
* Password hash
* Application-password hash
* Account status
* Mailbox status
* Allowed protocols
* Allowed sender identities
* Sending limits
* Authentication timestamps
* Failed login attempts
* Session information
* Credential expiration
* Credential revocation status

Passwords must never be stored as plain text.

The system should store secure password hashes using an appropriate password-hashing algorithm.

The SMTP service should validate credentials through one of the following controlled methods:

1. Querying an internal authentication API
2. Querying a dedicated authentication service
3. Querying a restricted database view
4. Using short-lived authentication tokens issued by the application
5. Using a synchronized authentication cache with controlled expiration

The SMTP server should not require direct access to the complete application database.

It should only receive the minimum information required to authenticate and authorize the connection.

---

## 4. External Email Client Support

External clients such as Thunderbird, Apple Mail, Outlook, mobile mail applications, and compatible third-party applications should be able to connect to the infrastructure.

Users should be able to configure an account using information such as:

* Email address
* Username
* Password or application password
* SMTP hostname
* SMTP port
* Mailbox access hostname
* Mailbox access port
* Encryption method

External clients will use SMTP for sending.

SMTP does not provide mailbox synchronization or message retrieval.

Therefore, external clients will require a separate mailbox-access protocol.

The platform will need to support one or more of the following:

* IMAP for mailbox synchronization
* JMAP for modern API-based mailbox access
* A proprietary mail API for the platform’s own clients

For broad compatibility with existing mail applications, IMAP support will likely be required.

The external client should authenticate using credentials controlled by the central application.

The client should not bypass the application’s permission system.

---

## 5. Sending Flow

The expected authenticated sending flow is:

1. A user signs into the web application or external mail client.
2. The user composes an email.
3. The client submits the email to the SMTP submission service.
4. The SMTP service receives the authentication credentials.
5. The SMTP service checks the credentials through the central authentication system.
6. The SMTP service checks whether the user may send from the selected address.
7. The SMTP service validates recipients and message limits.
8. The message is assigned an internal message identifier.
9. The message is saved to durable storage or an outbound queue.
10. Tracking metadata is attached when tracking is enabled.
11. DKIM signing is applied.
12. The message is delivered to the recipient’s mail server.
13. Every delivery attempt is recorded.
14. Temporary failures are retried.
15. Permanent failures are recorded.
16. A sent copy is added to the sender’s mailbox.
17. The application displays the current delivery state.

The message should not disappear if the delivery worker crashes.

The queued message must remain available for retry after restart.

---

## 6. Receiving Flow

The expected inbound flow is:

1. An external mail server looks up the domain’s MX record.
2. The external server connects to the inbound SMTP service.
3. The inbound service checks whether the domain is accepted.
4. The inbound service checks whether the recipient exists.
5. The message is received.
6. The complete raw message is written to durable storage.
7. The message is added to an inbound processing queue.
8. The SMTP service confirms successful receipt.
9. Background workers parse the message.
10. Headers, body parts, attachments, and participants are extracted.
11. Spam and security checks are performed.
12. The message is associated with the correct mailbox.
13. The central application is notified.
14. The message becomes visible in the user’s inbox.
15. External clients receive the update through IMAP, JMAP, or another supported synchronization method.

The raw original email should be preserved even after parsing.

This allows the platform to:

* Reprocess messages
* Debug parsing problems
* Verify original headers
* Rebuild mailbox data
* Investigate delivery disputes
* Recover from database corruption

---

## 7. Email Tracking

Tracking will be implemented as part of the mail infrastructure and central application rather than being limited to the web interface.

### 7.1 Delivery Tracking

The system should track events such as:

* Message submitted
* Message queued
* Delivery attempt started
* Destination server connected
* Message accepted by the destination server
* Temporary delivery failure
* Permanent delivery failure
* Message deferred
* Message bounced
* Delivery status notification received
* Complaint received
* Message suppressed

An important distinction must be maintained:

A destination server accepting an email does not guarantee that the recipient opened it, read it, or saw it in the inbox.

The system can accurately state that the destination mail server accepted the message.

It cannot always guarantee final inbox placement.

---

### 7.2 Open Tracking

Open tracking may use a unique remote image, commonly called a tracking pixel.

The process is:

1. A unique tracking identifier is generated.
2. A small remote image URL is inserted into the HTML message.
3. The recipient’s email client requests the image.
4. The tracking service records the request.
5. The application records an estimated open event.

Possible recorded data may include:

* Message ID
* Tracking ID
* Timestamp
* IP address, where legally and operationally appropriate
* User agent
* Approximate client type
* Number of image requests

Open tracking is not perfectly reliable.

Some email clients:

* Block remote images
* Proxy remote images
* Cache remote images
* Preload images automatically
* Hide the recipient’s original IP address
* Trigger the tracking request without the human opening the email

Therefore, the application should describe this event as an estimated open or image-load event rather than guaranteed proof that a person read the message.

---

### 7.3 Link Tracking

Tracked links may be rewritten through a redirect service.

The process is:

1. The original destination URL is stored.
2. A unique redirect URL is inserted into the email.
3. The recipient opens the redirect URL.
4. The tracking service records the event.
5. The recipient is redirected to the original destination.

The application may record:

* Message ID
* Link ID
* Destination URL
* Click timestamp
* Number of clicks
* User agent
* Approximate client information

Tracking should be configurable by:

* Organization
* Domain
* Mailbox
* Sender
* Individual message
* Recipient
* Campaign

---

## 8. Sent-Mail Synchronization

Messages sent through the platform must appear in the sender’s Sent folder regardless of the sending client.

This includes emails sent from:

* The platform web application
* Thunderbird
* Apple Mail
* Outlook
* Mobile mail applications
* Terminal SMTP clients
* Application integrations
* Server-side scripts
* API clients

The platform should not depend entirely on the sending client to upload a copy into the Sent folder.

After accepting a message for authenticated submission, the platform should create or preserve a sent-mail copy internally.

This ensures consistent sent-mail history across all clients.

The system should avoid creating duplicate Sent copies when an external client also uploads its own copy.

Deduplication may use:

* Message-ID
* Internal submission ID
* Content hash
* Sender
* Recipients
* Timestamp
* Mailbox ID

---

## 9. Database and Storage Model

The system should distinguish between structured mailbox data and raw message storage.

### Structured database data may include:

* Accounts
* Users
* Organizations
* Domains
* Mailboxes
* Email addresses
* Credentials
* Application passwords
* Permissions
* Messages
* Threads
* Participants
* Folders
* Labels
* Attachments
* Delivery attempts
* Tracking events
* Authentication activity
* SMTP sessions
* Client connections
* Bounce events
* Complaint events
* Suppression records

### Durable object or file storage may contain:

* Raw email source
* MIME content
* Attachment binaries
* Inline images
* Large message bodies
* Archived message data
* Delivery logs
* Processing artifacts

The database should reference durable stored objects using stable identifiers.

The system should not rely only on temporary local files.

---

## 10. Reliability Requirements

The infrastructure must be designed to prevent email loss.

Required reliability measures include:

* Durable inbound message storage
* Durable outbound queues
* Transactional database writes
* Idempotent message processing
* Retryable background jobs
* Dead-letter queues
* Service health checks
* Delivery-attempt logs
* Duplicate detection
* Message-processing locks
* Graceful shutdown
* Crash recovery
* Queue recovery after restart
* Database backups
* Raw-message backups
* Attachment backups
* Monitoring and alerting

An SMTP transaction should not be acknowledged as successful until the received message has been safely stored.

Outbound messages should not be removed from the queue until delivery reaches a final state or the retry policy is exhausted.

---

## 11. Security Requirements

The system should support:

* TLS encryption
* STARTTLS for SMTP submission
* Secure credential storage
* Application-specific passwords
* Credential revocation
* Rate limiting
* Brute-force protection
* IP reputation controls
* Sender authorization
* Recipient validation
* Domain ownership verification
* SPF
* DKIM
* DMARC
* Replay protection
* Message-size limits
* Attachment limits
* Malware scanning
* Spam filtering
* Audit logging
* Account suspension
* Protocol-specific permissions
* Administrative access control

External clients should preferably use application-specific passwords instead of the user’s primary account password.

Authentication services should return only the minimum necessary authorization result.

---

## 12. Port Requirements

Different email functions use different ports.

### SMTP server-to-server delivery

Port 25 is normally used when one mail server directly delivers email to another mail server.

Receiving email directly from external mail servers generally requires inbound port 25.

Sending email directly to destination mail servers also generally requires outbound port 25.

### SMTP message submission

Port 587 is normally used by authenticated clients submitting messages to a mail server.

Examples include:

* Web applications
* Thunderbird
* Apple Mail
* Outlook
* Mobile email applications
* Internal business applications

Port 587 does not replace port 25 for direct server-to-server internet delivery.

A server accepting authenticated messages on port 587 must still either:

* Deliver the messages to destination servers using port 25, or
* Forward them to an external SMTP relay that performs port-25 delivery

### Implicit TLS submission

Port 465 is commonly used for SMTP submission over immediate TLS encryption.

### Alternative submission

Port 2525 is commonly supported by some SMTP relay services as an alternative submission port.

It is not the standard port used for direct server-to-server delivery.

### Mailbox access

Common mailbox-access ports include:

* IMAP: 143
* IMAP over TLS: 993

The exact available ports will depend on the protocols implemented.

---

## 13. Current Infrastructure Constraint

The available Linux server has multiple ports available, but port 25 is not currently open.

This creates an important limitation.

The server may still:

* Accept authenticated submissions on port 587
* Accept encrypted submissions on port 465
* Run the web application
* Run the authentication service
* Store mail
* Run tracking services
* Allow compatible external client connections
* Forward outgoing messages through an external SMTP relay

However, without inbound port 25, external mail servers cannot normally deliver email directly to this server.

Without outbound port 25, this server cannot normally deliver email directly to recipient mail servers such as Google’s mail exchangers.

Therefore, under the current port restriction, an external relay or separate mail-delivery server will be required for internet-facing SMTP delivery.

---

## 14. Custom Implementation Requirement

The desired system is not simply a configuration of an existing complete mail stack.

The intention is to develop a custom SMTP and email platform controlled by the central application.

The custom system should include or integrate:

* SMTP submission service
* Inbound SMTP receiver
* Outbound delivery engine
* Durable message queue
* Retry system
* Authentication adapter
* Authorization service
* DKIM signing
* SPF and DMARC support
* MIME parser
* MIME composer
* Mailbox storage
* Sent-mail synchronization
* IMAP or JMAP access
* Tracking service
* Bounce processor
* Delivery status processor
* Abuse prevention
* Spam filtering
* Malware scanning
* Administrative interface
* Webmail interface
* Logging and monitoring

Even when the SMTP protocol implementation is custom, DNS, remote mail-server behavior, SMTP standards, reputation requirements, and port requirements still apply.

---

## 15. Core Architectural Principle

The central application is the source of truth.

The mail services are protocol and processing layers that enforce the application’s decisions.

The SMTP, mailbox, tracking, and delivery services should not each create separate independent account systems.

All components should resolve identity and permissions through a unified authentication and authorization architecture.

The final system should operate as one integrated email platform while keeping each responsibility separated enough to remain secure, recoverable, scalable, and maintainable.
