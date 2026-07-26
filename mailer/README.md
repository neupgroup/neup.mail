# Neup.Mail Mailer

Neup.Mail Mailer is the dumb mail transport service for Neup.Mail.

It owns only mail I/O:

- Send email through SMTP.
- Receive email from IMAP.
- Expose those operations over a small HTTP API for the Next application.

It does not own accounts, permissions, UI state, business rules, or persistence.

## Run

```sh
cd mailer
go run .
```

The service listens on `:8088` by default.

## Generate Mail Keys

Use this to generate a private and public key pair for mail-server setup tasks such as DKIM.

```sh
openssl genrsa -out mail.private.key 2048
openssl rsa -in mail.private.key -pubout -out mail.public.key
chmod 600 mail.private.key
```

## Environment

```sh
MAILER_ADDR=:8088
MAILER_SMTP_LISTEN_ADDR=:1465
MAILER_SECURITY_VALIDATE_URL=https://neupgroup.com/mail/bridge/api.v1/security/validate
MAILER_LOG_RECEIVE_URL=https://neupgroup.com/mail/bridge/api.v1/mailer/logReceive.ts
MAILER_LOG_SEND_URL=https://neupgroup.com/mail/bridge/api.v1/mailer/logSend.ts
MAILER_LOG_CANCEL_URL=https://neupgroup.com/mail/bridge/api.v1/mailer/logCancel.ts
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

Returns messages fetched directly from IMAP.

### Send Message

```http
POST /v1/send
Content-Type: application/json
```

```json
{
  "to": ["person@example.com"],
  "cc": [],
  "bcc": [],
  "subject": "Hello",
  "text": "Plain text body",
  "html": "<p>Optional HTML body</p>"
}
```

Returns `202 Accepted` after SMTP accepts the message.

## Application Boundary

The Next app should call this service instead of talking to SMTP or IMAP directly.

Recommended app environment:

```sh
MAILER_BASE_URL=http://localhost:8088
MAILER_API_TOKEN=
```

The app remains responsible for shaping messages into UI models. The mailer remains responsible only for transport.
