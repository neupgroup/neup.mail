# Neup.Mail Mailer

Neup.Mail Mailer is the dumb mail transport service for Neup.Mail.

It owns only mail I/O:

- Send email through SMTP.
- Receive email from IMAP.
- Expose those operations over a small HTTP API for the Next application.

It does not own accounts, permissions, UI state, business rules, or persistence.

## Run

```sh
cd @mailer
go run .
```

The HTTP API listens on `PORT` when set, otherwise `MAILER_ADDR` (default `:6245`). Inbound SMTP listens on `:25` and requires STARTTLS certificate and key files.

On Linux, port 25 requires a bind capability. After building the `neupmailer` executable and installing the Supervisor config, run `sudo ./enable-smtp.sh` from the deployed mailer directory. The script creates `_cert/fullchain.pem` and `_cert/privkey.pem` if either is missing, configures their paths in the matching Supervisor program, grants the low-port capability, and restarts the service.

## Generate Mail Keys

Use this to generate a private and public key pair for mail-server setup tasks such as DKIM.

```sh
openssl genrsa -out mail.private.key 2048
openssl rsa -in mail.private.key -pubout -out mail.public.key
chmod 600 mail.private.key
```

## Environment

```sh
MAILER_ADDR=:6245
SMTP_TLS_CERT_FILE=/path/to/neup.mailer/_cert/fullchain.pem
SMTP_TLS_KEY_FILE=/path/to/neup.mailer/_cert/privkey.pem
MAILER_SECURITY_VALIDATE_URL=https://neupgroup.com/mail/bridge/api.v1/security/validate
MAILER_LOG_RECEIVE_URL=https://neupgroup.com/mail/bridge/api.v1/mailer/logReceive.ts
MAILER_LOG_SEND_URL=https://neupgroup.com/mail/bridge/api.v1/mailer/logSend.ts
MAILER_LOG_CANCEL_URL=https://neupgroup.com/mail/bridge/api.v1/mailer/logCancel.ts
MAILER_RECEIVE_URL=https://neupgroup.com/mail/bridge/api.v1/receive/mails
MAILER_QUARANTINED_URL=https://neupgroup.com/mail/bridge/api.v1/receive/mails/quarrantined
MAILER_REJECTED_URL=https://neupgroup.com/mail/bridge/api.v1/receive/mails/rejected
MAILER_APP_BASE_URL=https://neupgroup.com/mail
MAILER_RECEIVE_PRIVATE_KEY=
MAILER_EMAIL_QUEUE_DIR=emails
MAILER_API_TOKEN=

SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=user@example.com
SMTP_PASSWORD=password
SMTP_FROM_EMAIL=user@example.com
SMTP_TLS=false

IMAP_HOST=imap.example.com
IMAP_PORT=993
IMAP_USER=user@example.com
IMAP_PASSWORD=password
IMAP_TLS=true
IMAP_MAILBOX=INBOX
IMAP_LIMIT=50
```

Inbound SMTP advertises `STARTTLS` after `EHLO`. If a client sends a message without negotiating TLS, the mailer stores it in `emails/rejected`, pushes the rejection record to the app, and returns a permanent `550`; it never delivers that message as accepted mail. `enable-smtp.sh` generates a self-signed certificate using `SMTP_TLS_HOSTNAME` or `hostname -f` when certificate files are missing. Use a publicly trusted certificate with the same paths for production mail delivery. Outbound SMTP on ports other than `465` also requires STARTTLS; `SMTP_TLS=true` or port `465` uses implicit TLS.

If `MAILER_API_TOKEN` is set, application requests must send:

```http
Authorization: Bearer <token>
```

Set the same `MAILER_RECEIVE_PRIVATE_KEY` in both the Go mailer and the Next.js app environment.

## API

### Health

```http
GET /health
```

Returns `200 OK` when the service is alive.

### List Messages

```http
GET /v1/messages?limit=50
```

Fetches messages from the configured IMAP mailbox and returns them as JSON.

### Pending Emails

```http
GET /mails
GET /mails?from=2026-12-01T00:00:00Z&to=2026-12-03T23:59:59Z%3D<identifier>
GET /mails?from=2026-12-01T00:00:00Z
GET /mails?to=2026-12-03T23:59:59Z%3D<identifier>
GET /mails/<identifier>
GET /mails/unaccepted/rejected
GET /mails/unaccepted/quarantined
```

When deployed behind the Neup.Mail base path, the same handlers are available at `/mail/bridge/api.v1/mailer/mails` and `/bridge/api.v1/mailer/mails`, with the identifier appended for one mail. Unaccepted records are available at `/mail/bridge/api.v1/mailer/mails/unaccepted/rejected` and `/mail/bridge/api.v1/mailer/mails/unaccepted/quarantined`; the Go mailer fetches these from the Next.js app using `MAILER_APP_BASE_URL` and `MAILER_RECEIVE_PRIVATE_KEY`.

These endpoints list, read, or delete pending files in `MAILER_EMAIL_QUEUE_DIR`. `DELETE /bridge/api.v1/mailer/mails/{identifier}` removes a queue item after the Next.js app has saved it to the database. Timestamps use RFC3339; an optional `=<identifier>` adds an inclusive ID tie-breaker at that timestamp. Responses use `{ "status": true, "result": ... }`. The Next.js app reads this list from `https://neupgroup.com/mailer/mails` and removes each item from the mailer after its database save succeeds.

Inbound SMTP messages arrive on port `25`. The mailer advertises STARTTLS and immediately POSTs accepted messages to Next.js at `/bridge/api.v1/receive/mails`; quarantined messages go to `/bridge/api.v1/receive/mails/quarrantined`; rejected messages go to `/bridge/api.v1/receive/mails/rejected`. A message sent without STARTTLS is saved to the rejected queue and receives a permanent `550` response. The mailer sends the SMTP response after the message is durably queued locally. Queue files are retried every five minutes and removed after Next.js responds with `{ "status": "received" }`.

The mailer uses `disposition` values `accept`, `quarrantine`, `reject`, and `defer`. Quarantined and rejected messages are queued under `MAILER_EMAIL_QUEUE_DIR/quarantined` and `MAILER_EMAIL_QUEUE_DIR/rejected`, then saved to `emails_messages_unaccepted` through their matching receive endpoints. These records are separate from inbox, sent, and spam messages. A temporary DMARC verification error and a DMARC reject decision are saved to the rejected queue with their reasons before SMTP acceptance, so Next.js can fetch and review them without causing the sending server to retry the same email. A DMARC quarantine decision is saved to the quarantined queue.

### Send Message

```http
POST /mails
Content-Type: application/json
```

```json
{
  "to": "person@example.com",
  "subject": "Hello",
  "text": "Plain text body",
  "html": "<p>Optional HTML body</p>"
}
```

Returns `202 Accepted` after SMTP accepts the message.

## Code Structure

- `sender/` validates outbound messages and sends them over SMTP.
- `receiver/` connects to IMAP and parses fetched messages.
- `main.go` exposes the HTTP API and delegates transport work to those packages.

## Application Boundary

The Next app should call this service instead of talking to SMTP or IMAP directly.

Recommended app environment:

```sh
MAILER_BASE_URL=https://neupgroup.com/mailer
MAILER_API_TOKEN=
```

The app remains responsible for shaping messages into UI models. The mailer remains responsible only for transport.
