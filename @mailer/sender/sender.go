package sender

import (
	"bytes"
	"crypto/tls"
	"encoding/base64"
	"errors"
	"fmt"
	"io"
	"mime"
	"net"
	"net/mail"
	"net/smtp"
	"strings"
	"time"
)

// Request contains the supported recipients and message content for SMTP delivery.
type Request struct {
	To      []string
	CC      []string
	BCC     []string
	Subject string
	Text    string
	HTML    string
}

// Validate checks the required fields and every recipient address before sending.
func Validate(input Request) error {
	if len(input.To) == 0 {
		return errors.New("to is required")
	}
	if strings.TrimSpace(input.Subject) == "" {
		return errors.New("subject is required")
	}
	if strings.TrimSpace(input.Text) == "" && strings.TrimSpace(input.HTML) == "" {
		return errors.New("text or html is required")
	}
	for _, address := range append(append(input.To, input.CC...), input.BCC...) {
		if _, err := mail.ParseAddress(address); err != nil {
			return fmt.Errorf("invalid email address: %s", address)
		}
	}
	return nil
}

// Body returns the HTML body when supplied, otherwise the plain text body.
func Body(input Request) string {
	if strings.TrimSpace(input.HTML) != "" {
		return input.HTML
	}
	return input.Text
}

// Send submits the request through the configured SMTP server.
func Send(input Request, host, port, user, password, from string, useTLS bool) error {
	recipients := append(append([]string{}, input.To...), append(input.CC, input.BCC...)...)
	body := Body(input)
	contentType := "text/plain; charset=UTF-8"
	if strings.TrimSpace(input.HTML) != "" {
		contentType = "text/html; charset=UTF-8"
	}
	var msg bytes.Buffer
	writeHeader(&msg, "From", from)
	writeHeader(&msg, "To", strings.Join(input.To, ", "))
	if len(input.CC) > 0 {
		writeHeader(&msg, "Cc", strings.Join(input.CC, ", "))
	}
	writeHeader(&msg, "Subject", mime.QEncoding.Encode("UTF-8", input.Subject))
	writeHeader(&msg, "MIME-Version", "1.0")
	writeHeader(&msg, "Content-Type", contentType)
	writeHeader(&msg, "Content-Transfer-Encoding", "base64")
	msg.WriteString("\r\n")
	msg.WriteString(chunkBase64([]byte(body)))
	addr := net.JoinHostPort(host, port)
	var auth smtp.Auth
	if user != "" || password != "" {
		auth = smtp.PlainAuth("", user, password, host)
	}
	if useTLS || port == "465" {
		return sendMailTLS(addr, host, auth, from, recipients, msg.Bytes())
	}
	return sendMailStartTLS(addr, host, auth, from, recipients, msg.Bytes())
}

// sendMailStartTLS requires a successful STARTTLS upgrade before sending credentials or mail.
func sendMailStartTLS(addr, host string, auth smtp.Auth, from string, to []string, msg []byte) error {
	client, err := smtp.Dial(addr)
	if err != nil {
		return err
	}
	defer client.Close()
	if supported, _ := client.Extension("STARTTLS"); !supported {
		return errors.New("SMTP relay does not support STARTTLS")
	}
	if err := client.StartTLS(&tls.Config{ServerName: host, MinVersion: tls.VersionTLS12}); err != nil {
		return fmt.Errorf("start SMTP TLS: %w", err)
	}
	if auth != nil {
		if err := client.Auth(auth); err != nil {
			return err
		}
	}
	if err := client.Mail(from); err != nil {
		return err
	}
	for _, recipient := range to {
		if err := client.Rcpt(recipient); err != nil {
			return err
		}
	}
	writer, err := client.Data()
	if err != nil {
		return err
	}
	if _, err := writer.Write(msg); err != nil {
		_ = writer.Close()
		return err
	}
	if err := writer.Close(); err != nil {
		return err
	}
	return client.Quit()
}

// writeHeader writes one RFC 5322 header line.
func writeHeader(w io.StringWriter, key, value string) {
	_, _ = w.WriteString(key + ": " + value + "\r\n")
}

// chunkBase64 wraps encoded content at the MIME recommended line width.
func chunkBase64(data []byte) string {
	encoded := base64.StdEncoding.EncodeToString(data)
	var out strings.Builder
	for len(encoded) > 76 {
		out.WriteString(encoded[:76])
		out.WriteString("\r\n")
		encoded = encoded[76:]
	}
	out.WriteString(encoded)
	out.WriteString("\r\n")
	return out.String()
}

// sendMailTLS sends a message over an implicit TLS SMTP connection.
func sendMailTLS(addr, host string, auth smtp.Auth, from string, to []string, msg []byte) error {
	conn, err := tls.DialWithDialer(&net.Dialer{Timeout: 10 * time.Second}, "tcp", addr, &tls.Config{ServerName: host, MinVersion: tls.VersionTLS12})
	if err != nil {
		return err
	}
	defer conn.Close()
	client, err := smtp.NewClient(conn, host)
	if err != nil {
		return err
	}
	defer client.Close()
	if auth != nil {
		if err := client.Auth(auth); err != nil {
			return err
		}
	}
	if err := client.Mail(from); err != nil {
		return err
	}
	for _, recipient := range to {
		if err := client.Rcpt(recipient); err != nil {
			return err
		}
	}
	writer, err := client.Data()
	if err != nil {
		return err
	}
	if _, err := writer.Write(msg); err != nil {
		_ = writer.Close()
		return err
	}
	if err := writer.Close(); err != nil {
		return err
	}
	return client.Quit()
}
