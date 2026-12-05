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

The HTTP API listens on `PORT` when set, otherwise `MAILER_ADDR` (default `:6245`). Inbound SMTP listens on `:25`.

On Linux, port 25 requires a bind capability. After building the `neupmailer` executable and installing the Supervisor config, run `sudo ./enable-smtp-port25.sh` from the deployed mailer directory. The script grants the capability and discovers the Supervisor program name from its config, so it does not depend on the generated program ID.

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
MAILER_SECURITY_VALIDATE_URL=https://neupgroup.com/mail/bridge/api.v1/security/validate
MAILER_LOG_RECEIVE_URL=https://neupgroup.com/mail/bridge/api.v1/mailer/logReceive.ts
MAILER_LOG_SEND_URL=https://neupgroup.com/mail/bridge/api.v1/mailer/logSend.ts
MAILER_LOG_CANCEL_URL=https://neupgroup.com/mail/bridge/api.v1/mailer/logCancel.ts
MAILER_RECEIVE_URL=https://neupgroup.com/mail/bridge/api.v1/mail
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
GET /emails
GET /emails?from=2026-12-01T00:00:00Z&to=2026-12-03T23:59:59Z%3D<identifier>
GET /emails?from=2026-12-01T00:00:00Z
GET /emails?to=2026-12-03T23:59:59Z%3D<identifier>
GET /emails/<identifier>
```

When deployed behind the Neup.Mail base path, the same list and send handlers are also available at `/mail/bridge/api.v1/mailer/emails` and `/bridge/api.v1/mailer/emails`, with the identifier appended for one email. This supports proxies that preserve or strip `/mail` before forwarding.

These endpoints list, read, or delete pending files in `MAILER_EMAIL_QUEUE_DIR`. `DELETE /bridge/api.v1/mailer/emails/{identifier}` removes a queue item after the Next.js app has saved it to the database. Timestamps use RFC3339; an optional `=<identifier>` adds an inclusive ID tie-breaker at that timestamp. Responses use `{ "status": true, "result": ... }`. The Next.js app reads this list from `https://neupgroup.com/mailer/emails` and removes each item from the mailer after its database save succeeds.

Inbound SMTP messages arrive on port `25`. The mailer accepts `RCPT TO` provisionally, reads the full `DATA`, then asks Next.js to accept or cancel the message. It sends the SMTP acceptance or rejection only after that response. If Next.js is unavailable, the mailer writes a pending `.txt` file under `MAILER_EMAIL_QUEUE_DIR` and retries every five minutes. The Next.js endpoint at `/bridge/api.v1/mail` responds with `{ "status": "received" }` after saving; queued files are removed after a `received` acknowledgement.

The mailer uses `disposition` values `accept`, `quarrantine`, `reject`, and `defer`. Queue JSON and app records use `accept` for accepted mail and `quarrantine` for mail held for later processing under DMARC quarantine policy. `reject` is a permanent SMTP rejection; `defer` is used when a temporary verification problem requires the sending server to retry. Rejected and deferred messages are not queued or delivered to the application.

### Send Message

```http
POST /emails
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
