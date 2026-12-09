package main

import (
	"bufio"
	"bytes"
	"context"
	"crypto/tls"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"log"
	"net"
	"net/http"
	"net/mail"
	"os"
	"path/filepath"
	"regexp"
	"sort"
	"strconv"
	"strings"
	"time"

	"blitiri.com.ar/go/spf"
	"github.com/emersion/go-msgauth/dkim"
	"neup.mail/mailer/receiver"
	"neup.mail/mailer/sender"
)

type config struct {
	addr                string
	securityValidateURL string
	logReceiveURL       string
	logSendURL          string
	logCancelURL        string
	mailReceiveURL      string
	quarantinedMailURL  string
	rejectedMailURL     string
	appBaseURL          string
	mailReceiveKey      string
	emailQueueDir       string
	inboundTLSCertFile  string
	inboundTLSKeyFile   string
	apiToken            string
	smtpHost            string
	smtpPort            string
	smtpUser            string
	smtpPass            string
	smtpFrom            string
	smtpTLS             bool
	imapHost            string
	imapPort            string
	imapUser            string
	imapPass            string
	imapTLS             bool
	imapBox             string
	imapLimit           int
	readTimout          time.Duration
	writeTimout         time.Duration
}

type server struct {
	cfg           config
	smtpTLSConfig *tls.Config
}

type sendRequest struct {
	To      []string `json:"to"`
	CC      []string `json:"cc,omitempty"`
	BCC     []string `json:"bcc,omitempty"`
	Subject string   `json:"subject"`
	Text    string   `json:"text"`
	HTML    string   `json:"html,omitempty"`
}

type apiError struct {
	Code        string `json:"code,omitempty"`
	Description string `json:"description,omitempty"`
	Error       string `json:"error,omitempty"`
}

type securityValidateRequest struct {
	Email    string `json:"email"`
	Password string `json:"password"`
}

type securityValidateResponse struct {
	Valid         bool   `json:"valid"`
	AccountID     string `json:"accountId,omitempty"`
	AccountNeupid string `json:"accountNeupid,omitempty"`
	MailboxID     string `json:"mailboxId,omitempty"`
	MailboxEmail  string `json:"mailboxEmail,omitempty"`
	SMTPAccountID string `json:"smtpAccountId,omitempty"`
	Error         string `json:"error,omitempty"`
}

type mailerLogResponse struct {
	MailBodyID string `json:"mailBodyId,omitempty"`
	Status     string `json:"status,omitempty"`
	Error      string `json:"error,omitempty"`
}

type mailerLogReceiveRequest struct {
	MailboxEmail string   `json:"mailboxEmail"`
	From         string   `json:"from"`
	To           []string `json:"to"`
	Subject      string   `json:"subject"`
	Body         string   `json:"body"`
	ReceivedAt   string   `json:"receivedAt,omitempty"`
	Status       string   `json:"status,omitempty"`
}

type mailerLogSendRequest struct {
	MailboxEmail string   `json:"mailboxEmail"`
	From         string   `json:"from"`
	To           []string `json:"to"`
	CC           []string `json:"cc,omitempty"`
	BCC          []string `json:"bcc,omitempty"`
	Subject      string   `json:"subject"`
	Body         string   `json:"body"`
	SentAt       string   `json:"sentAt,omitempty"`
	Status       string   `json:"status,omitempty"`
}

type mailerLogCancelRequest struct {
	MailboxEmail string `json:"mailboxEmail"`
	Subject      string `json:"subject,omitempty"`
	Body         string `json:"body,omitempty"`
	Reason       string `json:"reason"`
	CanceledAt   string `json:"canceledAt,omitempty"`
	Status       string `json:"status,omitempty"`
}

type queuedEmail struct {
	ID           string    `json:"id"`
	MailboxEmail string    `json:"mailboxEmail"`
	From         string    `json:"from"`
	To           []string  `json:"to"`
	Subject      string    `json:"subject"`
	Body         string    `json:"body"`
	ReceivedAt   time.Time `json:"receivedAt"`
	Status       string    `json:"status"`
	Disposition  string    `json:"disposition"`
	Reason       string    `json:"reason,omitempty"`
	Summary      string    `json:"summary,omitempty"`
}

type unacceptedEmailRequest struct {
	Identifier  string    `json:"identifier"`
	Disposition string    `json:"disposition"`
	Summary     string    `json:"summary"`
	Body        string    `json:"body"`
	From        string    `json:"from"`
	To          []string  `json:"to"`
	Reason      string    `json:"reason"`
	ReceivedAt  time.Time `json:"receivedAt"`
}

type pendingEmail struct {
	ID           string    `json:"id"`
	MailboxEmail string    `json:"mailboxEmail"`
	From         string    `json:"from"`
	To           []string  `json:"to"`
	Subject      string    `json:"subject"`
	Body         string    `json:"body"`
	ReceivedAt   time.Time `json:"receivedAt"`
	Status       string    `json:"status"`
	Disposition  string    `json:"disposition"`
}

type apiEnvelope struct {
	Status bool      `json:"status"`
	Error  *apiError `json:"error,omitempty"`
	Result any       `json:"result,omitempty"`
}

type emailCursor struct {
	Timestamp time.Time
	ID        string
}

type receiveDeliveryResult struct {
	Status      string
	Description string
}

func main() {
	cfg := loadConfig()
	if err := os.MkdirAll(cfg.emailQueueDir, 0o700); err != nil {
		log.Fatalf("create email queue directory: %v", err)
	}
	srv := &server{cfg: cfg}

	mux := http.NewServeMux()
	mux.HandleFunc("GET /health", srv.health)
	mux.HandleFunc("GET /v1/messages", srv.auth(srv.listMessages))
	mux.HandleFunc("POST /mails", srv.auth(srv.sendMessage))
	mux.HandleFunc("GET /mails", srv.auth(srv.listPendingEmails))
	mux.HandleFunc("GET /mails/{identifier}", srv.auth(srv.getPendingEmail))
	mux.HandleFunc("DELETE /mails/{identifier}", srv.auth(srv.deletePendingEmail))
	mux.HandleFunc("POST /bridge/api.v1/mailer/mails", srv.auth(srv.sendMessage))
	mux.HandleFunc("GET /bridge/api.v1/mailer/mails", srv.auth(srv.listPendingEmails))
	mux.HandleFunc("GET /bridge/api.v1/mailer/mails/{identifier}", srv.auth(srv.getPendingEmail))
	mux.HandleFunc("DELETE /bridge/api.v1/mailer/mails/{identifier}", srv.auth(srv.deletePendingEmail))
	mux.HandleFunc("POST /mail/bridge/api.v1/mailer/mails", srv.auth(srv.sendMessage))
	mux.HandleFunc("GET /mail/bridge/api.v1/mailer/mails", srv.auth(srv.listPendingEmails))
	mux.HandleFunc("GET /mail/bridge/api.v1/mailer/mails/{identifier}", srv.auth(srv.getPendingEmail))
	mux.HandleFunc("DELETE /mail/bridge/api.v1/mailer/mails/{identifier}", srv.auth(srv.deletePendingEmail))
	mux.HandleFunc("GET /mails/unaccepted/{disposition}", srv.auth(srv.listUnacceptedEmails))
	mux.HandleFunc("GET /bridge/api.v1/mailer/mails/unaccepted/{disposition}", srv.auth(srv.listUnacceptedEmails))
	mux.HandleFunc("GET /mail/bridge/api.v1/mailer/mails/unaccepted/{disposition}", srv.auth(srv.listUnacceptedEmails))

	httpServer := &http.Server{
		Addr:         cfg.addr,
		Handler:      mux,
		ReadTimeout:  cfg.readTimout,
		WriteTimeout: cfg.writeTimout,
	}

	errs := make(chan error, 2)
	go func() {
		errs <- srv.listenSMTP()
	}()
	go srv.retryQueuedEmails()
	go func() {
		log.Printf("mailer HTTP API listening on %s", cfg.addr)
		if err := httpServer.ListenAndServe(); err != nil && !errors.Is(err, http.ErrServerClosed) {
			errs <- err
			return
		}
		errs <- nil
	}()

	if err := <-errs; err != nil {
		log.Fatal(err)
	}
}

// listenSMTP accepts inbound SMTP connections on the configured port.
func (s *server) listenSMTP() error {
	if s.cfg.inboundTLSCertFile == "" {
		log.Printf("inbound SMTP TLS certificate path is missing; set SMTP_TLS_CERT_FILE")
	}
	if s.cfg.inboundTLSKeyFile == "" {
		log.Printf("inbound SMTP TLS private key path is missing; set SMTP_TLS_KEY_FILE")
	}
	certificate, err := tls.LoadX509KeyPair(s.cfg.inboundTLSCertFile, s.cfg.inboundTLSKeyFile)
	if err != nil {
		log.Printf("unable to load inbound SMTP TLS certificate %q and private key %q: %v", s.cfg.inboundTLSCertFile, s.cfg.inboundTLSKeyFile, err)
		return fmt.Errorf("load inbound SMTP STARTTLS certificate and key: %w", err)
	}
	log.Printf("inbound SMTP TLS certificate and private key loaded from %q and %q", s.cfg.inboundTLSCertFile, s.cfg.inboundTLSKeyFile)
	log.Printf("Keys are logged")
	s.smtpTLSConfig = &tls.Config{
		Certificates: []tls.Certificate{certificate},
		MinVersion:   tls.VersionTLS12,
	}
	listener, err := net.Listen("tcp", ":25")
	if err != nil {
		return err
	}
	defer listener.Close()
	log.Printf("mailer SMTP listener accepting connections on :25")
	for {
		conn, err := listener.Accept()
		if err != nil {
			return err
		}
		go s.handleSMTPConnection(conn)
	}
}

// handleSMTPConnection receives one message through the inbound SMTP protocol.
func (s *server) handleSMTPConnection(conn net.Conn) {
	defer conn.Close()
	_ = conn.SetDeadline(time.Now().Add(5 * time.Minute))
	reader := bufio.NewReader(conn)
	peerIP := smtpPeerIP(conn.RemoteAddr())
	startTLSReady := false
	tlsActive := false
	writeSMTPResponse(conn, "220 neup.email ESMTP ready")
	var from string
	var recipients []string
	for {
		line, err := reader.ReadString('\n')
		if err != nil {
			return
		}
		command := strings.TrimSpace(line)
		upper := strings.ToUpper(command)
		switch {
		case strings.HasPrefix(upper, "EHLO "):
			startTLSReady = true
			if tlsActive {
				_, _ = io.WriteString(conn, "250-neup.email\r\n250 SIZE 26214400\r\n")
			} else {
				_, _ = io.WriteString(conn, "250-neup.email\r\n250-STARTTLS\r\n250 SIZE 26214400\r\n")
			}
		case strings.HasPrefix(upper, "HELO "):
			startTLSReady = false
			writeSMTPResponse(conn, "250 neup.email")
		case upper == "STARTTLS":
			if tlsActive {
				writeSMTPResponse(conn, "503 TLS is already active")
				continue
			}
			if !startTLSReady {
				writeSMTPResponse(conn, "503 issue EHLO before STARTTLS")
				continue
			}
			writeSMTPResponse(conn, "220 ready to start TLS")
			tlsConn := tls.Server(conn, s.smtpTLSConfig)
			if err := tlsConn.Handshake(); err != nil {
				log.Printf("inbound SMTP STARTTLS handshake failed: %v", err)
				return
			}
			conn = tlsConn
			reader = bufio.NewReader(conn)
			tlsActive = true
			startTLSReady = false
			from, recipients = "", nil
		case strings.HasPrefix(upper, "MAIL FROM:"):
			from = parseSMTPPath(command[len("MAIL FROM:"):])
			recipients = nil
			writeSMTPResponse(conn, "250 sender accepted")
		case strings.HasPrefix(upper, "RCPT TO:"):
			recipient := parseSMTPPath(command[len("RCPT TO:"):])
			recipients = append(recipients, recipient)
			writeSMTPResponse(conn, "250 recipient accepted")
		case upper == "DATA":
			if from == "" || len(recipients) == 0 {
				writeSMTPResponse(conn, "503 sender and recipient required")
				continue
			}
			writeSMTPResponse(conn, "354 end with <CRLF>.<CRLF>")
			raw, err := readSMTPData(reader)
			if err != nil {
				writeSMTPResponse(conn, "451 could not read message")
				return
			}
			message, err := receiver.ParseRaw(fmt.Sprintf("smtp-%d", time.Now().UnixNano()), raw)
			if err != nil {
				writeSMTPResponse(conn, "550 invalid message")
				continue
			}
			message.From, message.To = from, recipients
			if !tlsActive {
				message.Disposition = "reject"
				message.Reason = "Message rejected because the SMTP session did not negotiate STARTTLS."
				if err := s.saveUnacceptedEmail(message, "reject", message.Reason); err != nil {
					log.Printf("save plaintext SMTP rejection failed: %v", err)
					writeSMTPResponse(conn, "451 temporary delivery failure")
					return
				}
				writeSMTPResponse(conn, "550 5.7.0 message rejected: STARTTLS is required")
				from, recipients = "", nil
				continue
			}
			decision, err := evaluateDMARC(context.Background(), peerIP, from, raw)
			if err != nil {
				log.Printf("inbound DMARC verification failed for peer %s, envelope sender %q: %v", peerIP, from, err)
				decision = dmarcDecision{
					Disposition: "reject",
					Reason:      "DMARC verification could not be completed; message retained for review. " + err.Error(),
				}
			}
			if decision.Disposition == "defer" {
				decision = dmarcDecision{
					Disposition: "reject",
					Reason:      "DMARC verification could not be completed; message retained for review.",
				}
			}
			message.Reason = decision.Reason
			if decision.Disposition == "reject" {
				message.Disposition = "reject"
				if err := s.saveUnacceptedEmail(message, "reject", message.Reason); err != nil {
					log.Printf("save rejected email failed: %v", err)
					writeSMTPResponse(conn, "451 temporary delivery failure")
					return
				}
				writeSMTPResponse(conn, "250 message accepted for review")
				from, recipients = "", nil
				continue
			}
			message.Disposition = decision.Disposition
			message.From, message.To = from, recipients
			if message.Disposition == "quarrantine" {
				if err := s.saveUnacceptedEmail(message, "quarrantine", message.Reason); err != nil {
					log.Printf("save quarantined email failed: %v", err)
					writeSMTPResponse(conn, "451 temporary delivery failure")
					return
				}
				writeSMTPResponse(conn, "250 message accepted for quarantine")
				from, recipients = "", nil
				continue
			}
			delivery, err := s.deliverOrQueue(message)
			if err != nil {
				log.Printf("queue received email failed: %v", err)
				writeSMTPResponse(conn, "451 temporary delivery failure")
				return
			}
			if delivery.Status == "cancelled" {
				writeSMTPResponse(conn, "550 message rejected: "+smtpSafeText(delivery.Description))
				from, recipients = "", nil
				continue
			}
			writeSMTPResponse(conn, "250 message accepted")
			from, recipients = "", nil
		case upper == "RSET":
			from, recipients = "", nil
			writeSMTPResponse(conn, "250 reset")
		case upper == "NOOP":
			writeSMTPResponse(conn, "250 ok")
		case upper == "QUIT":
			writeSMTPResponse(conn, "221 bye")
			return
		default:
			writeSMTPResponse(conn, "502 command not supported")
		}
	}
}

// smtpPeerIP extracts the connecting SMTP peer's IP for SPF evaluation.
func smtpPeerIP(address net.Addr) net.IP {
	if address == nil {
		return nil
	}
	host, _, err := net.SplitHostPort(address.String())
	if err != nil {
		return net.ParseIP(address.String())
	}
	return net.ParseIP(host)
}

type dmarcDecision struct{ Disposition, Reason string }

// evaluateDMARC applies a published reject policy only when aligned SPF and DKIM both fail.
func evaluateDMARC(ctx context.Context, ip net.IP, envelopeFrom string, raw []byte) (dmarcDecision, error) {
	parsed, err := mail.ReadMessage(bytes.NewReader(raw))
	if err != nil {
		return dmarcDecision{}, err
	}
	fromAddresses, err := mail.ParseAddressList(parsed.Header.Get("From"))
	if err != nil || len(fromAddresses) == 0 {
		return dmarcDecision{}, nil
	}
	fromDomain := strings.ToLower(strings.TrimSpace(strings.Split(fromAddresses[0].Address, "@")[len(strings.Split(fromAddresses[0].Address, "@"))-1]))
	if fromDomain == "" {
		return dmarcDecision{}, nil
	}
	policy, organizationalDomain, found, err := lookupDMARCPolicy(ctx, fromDomain)
	if err != nil {
		return dmarcDecision{}, err
	}
	if !found {
		return dmarcDecision{}, nil
	}
	spfDomain := domainFromAddress(envelopeFrom)
	spfAligned := false
	if ip != nil && spfDomain != "" {
		result, spfErr := spf.CheckHostWithSender(ip, spfDomain, envelopeFrom, spf.WithContext(ctx))
		if spfErr != nil && !isSPFMatchError(spfErr) {
			return dmarcDecision{}, spfErr
		}
		spfAligned = result == spf.Pass && dmarcDomainsAlign(fromDomain, spfDomain, policy.aspfRelaxed)
	}
	signatures, dkimErr := dkim.Verify(bytes.NewReader(raw))
	if dkimErr != nil {
		return dmarcDecision{}, dkimErr
	}
	dkimAligned := false
	for _, signature := range signatures {
		domain := strings.ToLower(strings.TrimSpace(signature.Domain))
		if signature.Err == nil && dmarcDomainsAlign(fromDomain, domain, policy.adkimRelaxed) {
			dkimAligned = true
			break
		}
	}
	if spfAligned || dkimAligned {
		return dmarcDecision{Disposition: "accept"}, nil
	}
	policyDisposition := policy.policy
	if fromDomain != organizationalDomain && policy.subdomainPolicy != "" {
		policyDisposition = policy.subdomainPolicy
	}
	switch policyDisposition {
	case "reject":
		return dmarcDecision{Disposition: "reject", Reason: "DMARC policy p=reject; aligned SPF and DKIM both failed."}, nil
	case "quarantine":
		return dmarcDecision{Disposition: "quarrantine", Reason: "DMARC policy p=quarantine; aligned SPF and DKIM both failed."}, nil
	default:
		return dmarcDecision{Disposition: "accept"}, nil
	}
}

// isSPFMatchError identifies the library's informational errors for matched SPF mechanisms.
func isSPFMatchError(err error) bool {
	return errors.Is(err, spf.ErrMatchedAll) ||
		errors.Is(err, spf.ErrMatchedA) ||
		errors.Is(err, spf.ErrMatchedIP) ||
		errors.Is(err, spf.ErrMatchedMX) ||
		errors.Is(err, spf.ErrMatchedPTR) ||
		errors.Is(err, spf.ErrMatchedExists)
}

type dmarcPolicy struct {
	policy, subdomainPolicy   string
	adkimRelaxed, aspfRelaxed bool
}

// lookupDMARCPolicy finds a From-domain or organizational-domain DMARC record.
func lookupDMARCPolicy(ctx context.Context, domain string) (dmarcPolicy, string, bool, error) {
	for candidate := domain; candidate != "" && strings.Contains(candidate, "."); candidate = parentDomain(candidate) {
		records, err := net.DefaultResolver.LookupTXT(ctx, "_dmarc."+candidate)
		if err != nil && !isDNSEmpty(err) {
			return dmarcPolicy{}, "", false, err
		}
		for _, record := range records {
			if !strings.HasPrefix(strings.ToLower(strings.TrimSpace(record)), "v=dmarc1") {
				continue
			}
			policy := dmarcPolicy{adkimRelaxed: true, aspfRelaxed: true}
			for _, field := range strings.Split(record, ";") {
				parts := strings.SplitN(strings.TrimSpace(field), "=", 2)
				if len(parts) != 2 {
					continue
				}
				switch strings.ToLower(parts[0]) {
				case "p":
					policy.policy = strings.ToLower(parts[1])
				case "sp":
					policy.subdomainPolicy = strings.ToLower(parts[1])
				case "adkim":
					policy.adkimRelaxed = strings.ToLower(parts[1]) != "s"
				case "aspf":
					policy.aspfRelaxed = strings.ToLower(parts[1]) != "s"
				}
			}
			if candidate == domain {
				return policy, candidate, true, nil
			}
			return policy, candidate, true, nil
		}
	}
	return dmarcPolicy{}, "", false, nil
}

// dmarcDomainsAlign compares strict or relaxed DMARC domains.
func dmarcDomainsAlign(fromDomain, authDomain string, relaxed bool) bool {
	fromDomain, authDomain = strings.ToLower(fromDomain), strings.ToLower(authDomain)
	if fromDomain == authDomain {
		return true
	}
	if !relaxed {
		return false
	}
	return strings.HasSuffix(fromDomain, "."+authDomain) || strings.HasSuffix(authDomain, "."+fromDomain)
}

// domainFromAddress extracts a domain from an SMTP mailbox.
func domainFromAddress(address string) string {
	address = strings.Trim(address, "<>")
	_, domain, ok := strings.Cut(address, "@")
	if !ok {
		return ""
	}
	return strings.ToLower(strings.TrimSpace(domain))
}

// parentDomain returns the next DNS parent name.
func parentDomain(domain string) string {
	_, parent, ok := strings.Cut(domain, ".")
	if !ok {
		return ""
	}
	return parent
}

// isDNSEmpty identifies DNS responses that mean no TXT policy exists.
func isDNSEmpty(err error) bool {
	var dnsErr *net.DNSError
	return errors.As(err, &dnsErr) && dnsErr.IsNotFound
}

// readSMTPData reads dot-terminated SMTP DATA and unescapes doubled leading dots.
func readSMTPData(reader *bufio.Reader) ([]byte, error) {
	var body bytes.Buffer
	for {
		line, err := reader.ReadString('\n')
		if err != nil {
			return nil, err
		}
		if line == ".\r\n" || line == ".\n" {
			return body.Bytes(), nil
		}
		if strings.HasPrefix(line, "..") {
			line = line[1:]
		}
		if body.Len()+len(line) > 25*1024*1024 {
			return nil, errors.New("message exceeds 25 MB")
		}
		_, _ = body.WriteString(line)
	}
}

// parseSMTPPath extracts the address from an SMTP path.
func parseSMTPPath(value string) string {
	value = strings.TrimSpace(value)
	if start := strings.Index(value, "<"); start >= 0 {
		if end := strings.Index(value[start+1:], ">"); end >= 0 {
			return value[start+1 : start+1+end]
		}
	}
	return strings.Trim(value, "<>")
}

// writeSMTPResponse writes one SMTP response line.
func writeSMTPResponse(conn net.Conn, response string) { _, _ = io.WriteString(conn, response+"\r\n") }

func loadConfig() config {
	return config{
		addr:                httpListenAddr(),
		securityValidateURL: env("MAILER_SECURITY_VALIDATE_URL", "https://neupgroup.com/mail/bridge/api.v1/security/validate"),
		logReceiveURL:       env("MAILER_LOG_RECEIVE_URL", "https://neupgroup.com/mail/bridge/api.v1/mailer/logReceive.ts"),
		logSendURL:          env("MAILER_LOG_SEND_URL", "https://neupgroup.com/mail/bridge/api.v1/mailer/logSend.ts"),
		logCancelURL:        env("MAILER_LOG_CANCEL_URL", "https://neupgroup.com/mail/bridge/api.v1/mailer/logCancel.ts"),
		mailReceiveURL:      env("MAILER_RECEIVE_URL", "https://neupgroup.com/mail/bridge/api.v1/receive/mails"),
		quarantinedMailURL:  env("MAILER_QUARANTINED_URL", "https://neupgroup.com/mail/bridge/api.v1/receive/mails/quarrantined"),
		rejectedMailURL:     env("MAILER_REJECTED_URL", "https://neupgroup.com/mail/bridge/api.v1/receive/mails/rejected"),
		appBaseURL:          strings.TrimRight(env("MAILER_APP_BASE_URL", "https://neupgroup.com/mail"), "/"),
		mailReceiveKey:      os.Getenv("MAILER_RECEIVE_PRIVATE_KEY"),
		emailQueueDir:       env("MAILER_EMAIL_QUEUE_DIR", "emails"),
		inboundTLSCertFile:  strings.TrimSpace(os.Getenv("SMTP_TLS_CERT_FILE")),
		inboundTLSKeyFile:   strings.TrimSpace(os.Getenv("SMTP_TLS_KEY_FILE")),
		apiToken:            os.Getenv("MAILER_API_TOKEN"),
		smtpHost:            os.Getenv("SMTP_HOST"),
		smtpPort:            env("SMTP_PORT", "587"),
		smtpUser:            os.Getenv("SMTP_USER"),
		smtpPass:            os.Getenv("SMTP_PASSWORD"),
		smtpFrom:            os.Getenv("SMTP_FROM_EMAIL"),
		smtpTLS:             env("SMTP_TLS", "false") == "true",
		imapHost:            os.Getenv("IMAP_HOST"),
		imapPort:            env("IMAP_PORT", "993"),
		imapUser:            os.Getenv("IMAP_USER"),
		imapPass:            os.Getenv("IMAP_PASSWORD"),
		imapTLS:             env("IMAP_TLS", "true") != "false",
		imapBox:             env("IMAP_MAILBOX", "INBOX"),
		imapLimit:           envInt("IMAP_LIMIT", 50),
		readTimout:          15 * time.Second,
		writeTimout:         60 * time.Second,
	}
}

// httpListenAddr honors the deployment-provided PORT before the mailer fallback.
func httpListenAddr() string {
	port := strings.TrimSpace(os.Getenv("PORT"))
	if port == "" {
		return env("MAILER_ADDR", ":6245")
	}
	if strings.HasPrefix(port, ":") {
		return port
	}
	return ":" + port
}

// deliverOrQueue asks Next.js to accept the email, queuing only temporary delivery failures.
func (s *server) deliverOrQueue(message receiver.Message) (receiveDeliveryResult, error) {
	queued := queuedEmail{
		MailboxEmail: firstAddress(message.To, s.cfg.imapUser),
		From:         message.From,
		To:           message.To,
		Subject:      message.Subject,
		Body:         message.Text,
		ReceivedAt:   message.Date,
		Status:       statusFromRead(message.Read),
		Disposition:  message.Disposition,
	}
	if queued.Disposition == "" {
		queued.Disposition = "accept"
	}
	if queued.Disposition == "quarrantine" {
		reason := message.Reason
		if reason == "" {
			reason = "DMARC policy requested quarantine."
		}
		if err := s.saveUnacceptedEmail(message, "quarrantine", reason); err != nil {
			return receiveDeliveryResult{}, fmt.Errorf("save quarantined email: %w", err)
		}
		return receiveDeliveryResult{Status: "pending"}, nil
	}
	delivery, err := s.postReceivedEmail(context.Background(), queued)
	if err == nil {
		switch delivery.Status {
		case "received", "logged":
			return delivery, nil
		case "cancelled":
			return delivery, nil
		}
	}
	if queueErr := s.saveQueuedEmail(queued); queueErr != nil {
		if err != nil {
			return receiveDeliveryResult{}, fmt.Errorf("delivery failed (%v) and queue save failed: %w", err, queueErr)
		}
		return receiveDeliveryResult{}, queueErr
	}
	return receiveDeliveryResult{Status: "pending"}, nil
}

// saveUnacceptedEmail stores unaccepted messages on disk before forwarding them to the app.
func (s *server) saveUnacceptedEmail(message receiver.Message, disposition, reason string) error {
	identifier := message.ID
	if identifier == "" {
		identifier = fmt.Sprintf("smtp-%d", time.Now().UnixNano())
	}
	queued := queuedEmail{ID: identifier, From: message.From, To: message.To, Subject: message.Subject, Summary: message.Subject, Body: message.Text, ReceivedAt: message.Date, Disposition: disposition, Reason: reason}
	directory := filepath.Join(s.cfg.emailQueueDir, unacceptedDirectoryName(disposition))
	if err := os.MkdirAll(directory, 0o700); err != nil {
		return err
	}
	path := filepath.Join(directory, unacceptedQueueFilename(queued))
	if _, err := os.Stat(path); err == nil {
		return s.deliverUnacceptedEmail(path, queued)
	} else if !errors.Is(err, os.ErrNotExist) {
		return err
	}
	payload, err := json.MarshalIndent(queued, "", "  ")
	if err != nil {
		return err
	}
	temporary, err := os.CreateTemp(directory, ".pending-*.tmp")
	if err != nil {
		return err
	}
	defer os.Remove(temporary.Name())
	if err := temporary.Chmod(0o600); err != nil {
		_ = temporary.Close()
		return err
	}
	if _, err := temporary.Write(payload); err != nil {
		_ = temporary.Close()
		return err
	}
	if err := temporary.Close(); err != nil {
		return err
	}
	if err := os.Rename(temporary.Name(), path); err != nil {
		return err
	}
	if err := s.deliverUnacceptedEmail(path, queued); err != nil {
		log.Printf("deliver %s email to app failed; keeping queue file: %v", disposition, err)
	}
	return nil
}

// unacceptedQueueFilename returns the stable queue file name for an unaccepted message.
func unacceptedQueueFilename(email queuedEmail) string {
	stamp := email.ReceivedAt
	if stamp.IsZero() {
		stamp = time.Now()
	}
	return fmt.Sprintf("%s-%s.txt", stamp.UTC().Format("20060102T150405.000000000Z"), safeEmailFilename(email.ID))
}

// unacceptedDirectoryName maps mail protocol dispositions to the queue folder names.
func unacceptedDirectoryName(disposition string) string {
	if disposition == "quarrantine" {
		return "quarantined"
	}
	return "rejected"
}

// deliverUnacceptedEmail retries storage at the app and keeps the queue file unless acknowledged.
func (s *server) deliverUnacceptedEmail(path string, email queuedEmail) error {
	if strings.TrimSpace(s.cfg.mailReceiveKey) == "" {
		return errors.New("MAILER_RECEIVE_PRIVATE_KEY is not configured")
	}
	payload, err := json.Marshal(unacceptedEmailRequest{Identifier: email.ID, Disposition: email.Disposition, Summary: email.Summary, Body: email.Body, From: email.From, To: email.To, Reason: email.Reason, ReceivedAt: email.ReceivedAt})
	if err != nil {
		return err
	}
	endpoint := s.cfg.quarantinedMailURL
	if email.Disposition == "reject" {
		endpoint = s.cfg.rejectedMailURL
	}
	request, err := http.NewRequest(http.MethodPost, endpoint, bytes.NewReader(payload))
	if err != nil {
		return err
	}
	request.Header.Set("Content-Type", "application/json")
	request.Header.Set("Accept", "application/json")
	request.Header.Set("Authorization", "Bearer "+s.cfg.mailReceiveKey)
	response, err := (&http.Client{Timeout: 15 * time.Second}).Do(request)
	if err != nil {
		return err
	}
	defer response.Body.Close()
	var result struct {
		Status string `json:"status"`
	}
	if err := json.NewDecoder(response.Body).Decode(&result); err != nil {
		return err
	}
	if response.StatusCode < 200 || response.StatusCode >= 300 || result.Status != "received" {
		return fmt.Errorf("unaccepted email persistence returned %s", response.Status)
	}
	if err := os.Remove(path); err != nil && !errors.Is(err, os.ErrNotExist) {
		return err
	}
	return nil
}

// postReceivedEmail sends one message and reads the application's delivery decision.
func (s *server) postReceivedEmail(ctx context.Context, email queuedEmail) (receiveDeliveryResult, error) {
	if strings.TrimSpace(s.cfg.mailReceiveKey) == "" {
		return receiveDeliveryResult{}, errors.New("MAILER_RECEIVE_PRIVATE_KEY is not configured")
	}
	body, err := json.Marshal(email)
	if err != nil {
		return receiveDeliveryResult{}, err
	}
	request, err := http.NewRequestWithContext(ctx, http.MethodPost, s.cfg.mailReceiveURL, bytes.NewReader(body))
	if err != nil {
		return receiveDeliveryResult{}, err
	}
	request.Header.Set("Content-Type", "application/json")
	request.Header.Set("Accept", "application/json")
	request.Header.Set("Authorization", "Bearer "+s.cfg.mailReceiveKey)
	response, err := (&http.Client{Timeout: 15 * time.Second}).Do(request)
	if err != nil {
		return receiveDeliveryResult{}, err
	}
	defer response.Body.Close()
	var result struct {
		Status string `json:"status"`
		Error  struct {
			Description string `json:"description"`
		} `json:"error"`
	}
	if err := json.NewDecoder(io.LimitReader(response.Body, 1<<20)).Decode(&result); err != nil {
		return receiveDeliveryResult{}, err
	}
	delivery := receiveDeliveryResult{Status: strings.ToLower(result.Status), Description: result.Error.Description}
	if delivery.Status == "cancelled" {
		if delivery.Description == "" {
			delivery.Description = "message cancelled by application"
		}
		return delivery, nil
	}
	if response.StatusCode < 200 || response.StatusCode >= 300 {
		return receiveDeliveryResult{}, fmt.Errorf("application endpoint returned status %d", response.StatusCode)
	}
	switch delivery.Status {
	case "received", "logged", "pending":
		return delivery, nil
	default:
		return receiveDeliveryResult{}, fmt.Errorf("application endpoint returned unrecognized status %q", result.Status)
	}
}

// smtpSafeText removes control characters before including an application reason in SMTP output.
func smtpSafeText(value string) string {
	value = strings.Join(strings.Fields(value), " ")
	if value == "" {
		return "message cancelled by application"
	}
	if len(value) > 200 {
		return value[:200]
	}
	return value
}

// saveQueuedEmail writes a pending message atomically into the emails directory.
func (s *server) saveQueuedEmail(email queuedEmail) error {
	if err := os.MkdirAll(s.cfg.emailQueueDir, 0o700); err != nil {
		return err
	}
	payload, err := json.MarshalIndent(email, "", "  ")
	if err != nil {
		return err
	}
	stamp := email.ReceivedAt
	if stamp.IsZero() {
		stamp = time.Now()
	}
	name := fmt.Sprintf("%s-%s-%s.txt", stamp.UTC().Format("20060102T150405.000000000Z"), safeEmailFilename(email.From), safeEmailFilename(firstAddress(email.To, "unknown")))
	path := filepath.Join(s.cfg.emailQueueDir, name)
	temporary, err := os.CreateTemp(s.cfg.emailQueueDir, ".pending-*.tmp")
	if err != nil {
		return err
	}
	defer os.Remove(temporary.Name())
	if err := temporary.Chmod(0o600); err != nil {
		_ = temporary.Close()
		return err
	}
	if _, err := temporary.Write(payload); err != nil {
		_ = temporary.Close()
		return err
	}
	if err := temporary.Close(); err != nil {
		return err
	}
	return os.Rename(temporary.Name(), path)
}

var unsafeFilenameChars = regexp.MustCompile(`[^a-zA-Z0-9.@+-]+`)
var validEmailIdentifier = regexp.MustCompile(`^[a-zA-Z0-9.@_+-]+$`)

// safeEmailFilename produces a filesystem-safe address component.
func safeEmailFilename(address string) string {
	return strings.Trim(unsafeFilenameChars.ReplaceAllString(address, "_"), "_.")
}

// retryQueuedEmails retries pending files immediately and every five minutes.
func (s *server) retryQueuedEmails() {
	s.processQueuedEmails()
	ticker := time.NewTicker(5 * time.Minute)
	defer ticker.Stop()
	for range ticker.C {
		s.processQueuedEmails()
	}
}

// processQueuedEmails delivers queued files and removes files only after acknowledgement.
func (s *server) processQueuedEmails() {
	s.processUnacceptedQueue("quarrantine")
	s.processUnacceptedQueue("reject")
	entries, err := os.ReadDir(s.cfg.emailQueueDir)
	if errors.Is(err, os.ErrNotExist) {
		return
	}
	if err != nil {
		log.Printf("read pending email queue failed: %v", err)
		return
	}
	for _, entry := range entries {
		if entry.IsDir() || filepath.Ext(entry.Name()) != ".txt" {
			continue
		}
		path := filepath.Join(s.cfg.emailQueueDir, entry.Name())
		payload, err := os.ReadFile(path)
		if err != nil {
			log.Printf("read queued email %s failed: %v", entry.Name(), err)
			continue
		}
		var email queuedEmail
		if err := json.Unmarshal(payload, &email); err != nil {
			log.Printf("decode queued email %s failed: %v", entry.Name(), err)
			continue
		}
		if email.Disposition == "" {
			email.Disposition = "accept"
		}
		delivery, err := s.postReceivedEmail(context.Background(), email)
		if err != nil {
			if err != nil {
				log.Printf("retry queued email %s failed: %v", entry.Name(), err)
			}
			continue
		}
		if delivery.Status == "received" || delivery.Status == "logged" || delivery.Status == "cancelled" {
			if delivery.Status == "cancelled" {
				log.Printf("queued email %s was cancelled by application: %s", entry.Name(), smtpSafeText(delivery.Description))
			}
			if err := os.Remove(path); err != nil {
				log.Printf("remove delivered email %s failed: %v", entry.Name(), err)
			}
		}
	}
}

// processUnacceptedQueue retries persistence for messages held in a disposition-specific directory.
func (s *server) processUnacceptedQueue(disposition string) {
	directory := filepath.Join(s.cfg.emailQueueDir, unacceptedDirectoryName(disposition))
	entries, err := os.ReadDir(directory)
	if errors.Is(err, os.ErrNotExist) {
		return
	}
	if err != nil {
		log.Printf("read %s email queue failed: %v", disposition, err)
		return
	}
	for _, entry := range entries {
		if entry.IsDir() || filepath.Ext(entry.Name()) != ".txt" {
			continue
		}
		path := filepath.Join(directory, entry.Name())
		payload, err := os.ReadFile(path)
		if err != nil {
			log.Printf("read unaccepted email %s failed: %v", entry.Name(), err)
			continue
		}
		var email queuedEmail
		if err := json.Unmarshal(payload, &email); err != nil {
			log.Printf("decode unaccepted email %s failed: %v", entry.Name(), err)
			continue
		}
		if email.Summary == "" {
			email.Summary = email.Subject
		}
		if err := s.deliverUnacceptedEmail(path, email); err != nil {
			log.Printf("retry unaccepted email %s failed: %v", entry.Name(), err)
		}
	}
}

func (s *server) logSentMail(input sendRequest) (mailerLogResponse, error) {
	return postBridgeJSON(s.cfg.logSendURL, mailerLogSendRequest{
		MailboxEmail: s.cfg.smtpFrom,
		From:         s.cfg.smtpFrom,
		To:           input.To,
		CC:           input.CC,
		BCC:          input.BCC,
		Subject:      input.Subject,
		Body:         messageBody(input),
		SentAt:       time.Now().Format(time.RFC3339),
		Status:       "sent",
	})
}

func (s *server) logCanceledMail(input sendRequest, reason string) (mailerLogResponse, error) {
	return postBridgeJSON(s.cfg.logCancelURL, mailerLogCancelRequest{
		MailboxEmail: s.cfg.smtpFrom,
		Subject:      input.Subject,
		Body:         messageBody(input),
		Reason:       reason,
		CanceledAt:   time.Now().Format(time.RFC3339),
		Status:       "cancelled",
	})
}

func postBridgeJSON(url string, payload any) (mailerLogResponse, error) {
	body, err := json.Marshal(payload)
	if err != nil {
		return mailerLogResponse{}, err
	}

	request, err := http.NewRequest(http.MethodPost, url, bytes.NewReader(body))
	if err != nil {
		return mailerLogResponse{}, err
	}
	request.Header.Set("Content-Type", "application/json")
	request.Header.Set("Accept", "application/json")

	client := &http.Client{
		Timeout: 10 * time.Second,
	}
	response, err := client.Do(request)
	if err != nil {
		return mailerLogResponse{}, err
	}
	defer response.Body.Close()

	var result mailerLogResponse
	if err := json.NewDecoder(response.Body).Decode(&result); err != nil {
		return mailerLogResponse{}, err
	}

	if response.StatusCode >= 200 && response.StatusCode < 300 {
		return result, nil
	}
	if result.Error != "" {
		return result, errors.New(result.Error)
	}
	return result, fmt.Errorf("bridge log request failed with status %d", response.StatusCode)
}

func (s *server) validateSecurity(email string, password string) (securityValidateResponse, error) {
	payload, err := json.Marshal(securityValidateRequest{
		Email:    email,
		Password: password,
	})
	if err != nil {
		return securityValidateResponse{}, err
	}

	request, err := http.NewRequest(http.MethodPost, s.cfg.securityValidateURL, bytes.NewReader(payload))
	if err != nil {
		return securityValidateResponse{}, err
	}
	request.Header.Set("Content-Type", "application/json")
	request.Header.Set("Accept", "application/json")

	client := &http.Client{
		Timeout: 10 * time.Second,
	}
	response, err := client.Do(request)
	if err != nil {
		return securityValidateResponse{}, err
	}
	defer response.Body.Close()

	var result securityValidateResponse
	if err := json.NewDecoder(response.Body).Decode(&result); err != nil {
		return securityValidateResponse{}, err
	}

	if response.StatusCode == http.StatusOK && result.Valid {
		return result, nil
	}
	if response.StatusCode == http.StatusUnauthorized {
		return result, nil
	}

	if result.Error != "" {
		return result, errors.New(result.Error)
	}
	return result, fmt.Errorf("security validation failed with status %d", response.StatusCode)
}

func (s *server) auth(next http.HandlerFunc) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		if s.cfg.apiToken == "" {
			next(w, r)
			return
		}

		if r.Header.Get("Authorization") != "Bearer "+s.cfg.apiToken {
			writeJSON(w, http.StatusUnauthorized, apiError{Error: "unauthorized"})
			return
		}

		next(w, r)
	}
}

func (s *server) health(w http.ResponseWriter, _ *http.Request) {
	writeJSON(w, http.StatusOK, map[string]string{"status": "ok"})
}

// sendMessage validates input and delegates SMTP delivery to the sender package.
func (s *server) sendMessage(w http.ResponseWriter, r *http.Request) {
	if missing := firstMissing(map[string]string{"SMTP_HOST": s.cfg.smtpHost, "SMTP_FROM_EMAIL": s.cfg.smtpFrom}); missing != "" {
		writeJSON(w, http.StatusServiceUnavailable, apiError{Error: missing + " is not configured"})
		return
	}
	var input sendRequest
	if err := json.NewDecoder(r.Body).Decode(&input); err != nil {
		writeJSON(w, http.StatusBadRequest, apiError{Error: "invalid JSON body"})
		return
	}
	if len(input.To) != 1 || strings.TrimSpace(input.To[0]) == "" {
		writeJSON(w, http.StatusBadRequest, apiError{Error: "to must contain exactly one email address"})
		return
	}
	request := sender.Request{To: input.To, CC: input.CC, BCC: input.BCC, Subject: input.Subject, Text: input.Text, HTML: input.HTML}
	if err := sender.Validate(request); err != nil {
		writeJSON(w, http.StatusBadRequest, apiError{Error: err.Error()})
		return
	}
	if err := sender.Send(request, s.cfg.smtpHost, s.cfg.smtpPort, s.cfg.smtpUser, s.cfg.smtpPass, s.cfg.smtpFrom, s.cfg.smtpTLS); err != nil {
		log.Printf("send failed: %v", err)
		if _, logErr := s.logCanceledMail(input, err.Error()); logErr != nil {
			log.Printf("send cancellation log failed: %v", logErr)
		}
		writeJSON(w, http.StatusBadGateway, apiError{Error: "failed to send email"})
		return
	}
	if _, err := s.logSentMail(input); err != nil {
		log.Printf("send log failed: %v", err)
	}
	writeJSON(w, http.StatusAccepted, map[string]string{"status": "queued"})
}

// listMessages retrieves messages through the receiver package.
func (s *server) listMessages(w http.ResponseWriter, r *http.Request) {
	if missing := firstMissing(map[string]string{"IMAP_HOST": s.cfg.imapHost, "IMAP_USER": s.cfg.imapUser, "IMAP_PASSWORD": s.cfg.imapPass}); missing != "" {
		writeJSON(w, http.StatusServiceUnavailable, apiError{Error: missing + " is not configured"})
		return
	}
	limit := s.cfg.imapLimit
	if raw := r.URL.Query().Get("limit"); raw != "" {
		parsed, err := strconv.Atoi(raw)
		if err != nil || parsed < 1 || parsed > 500 {
			writeJSON(w, http.StatusBadRequest, apiError{Error: "limit must be between 1 and 500"})
			return
		}
		limit = parsed
	}
	messages, err := receiver.Fetch(receiver.Config{Host: s.cfg.imapHost, Port: s.cfg.imapPort, User: s.cfg.imapUser, Password: s.cfg.imapPass, Mailbox: s.cfg.imapBox, TLS: s.cfg.imapTLS}, limit)
	if err != nil {
		log.Printf("receive failed: %v", err)
		writeJSON(w, http.StatusBadGateway, apiError{Error: "failed to receive email"})
		return
	}
	writeJSON(w, http.StatusOK, messages)
}

// listPendingEmails returns pending email files, optionally filtered by timestamp cursors.
func (s *server) listPendingEmails(w http.ResponseWriter, r *http.Request) {
	from, err := parseEmailCursor(r.URL.Query().Get("from"))
	if err != nil {
		writeAPIError(w, http.StatusBadRequest, "invalidfrom", err.Error())
		return
	}
	to, err := parseEmailCursor(r.URL.Query().Get("to"))
	if err != nil {
		writeAPIError(w, http.StatusBadRequest, "invalidto", err.Error())
		return
	}
	emails, err := s.readPendingEmails()
	if err != nil {
		log.Printf("read pending emails failed: %v", err)
		writeAPIError(w, http.StatusInternalServerError, "readfailed", "Could not read pending email files.")
		return
	}
	filtered := make([]pendingEmail, 0, len(emails))
	now := time.Now()
	for _, email := range emails {
		if from != nil && compareEmailCursor(email.ReceivedAt, email.ID, *from) < 0 {
			continue
		}
		if from != nil && to == nil && email.ReceivedAt.After(now) {
			continue
		}
		if to != nil && compareEmailCursor(email.ReceivedAt, email.ID, *to) > 0 {
			continue
		}
		filtered = append(filtered, email)
	}
	writeJSON(w, http.StatusOK, apiEnvelope{Status: true, Result: filtered})
}

// listUnacceptedEmails returns stored messages for one validated unaccepted disposition.
func (s *server) listUnacceptedEmails(w http.ResponseWriter, r *http.Request) {
	disposition := r.PathValue("disposition")
	if disposition != "rejected" && disposition != "quarantined" {
		writeAPIError(w, http.StatusBadRequest, "invaliddisposition", "Disposition must be rejected or quarantined.")
		return
	}
	request, err := http.NewRequestWithContext(r.Context(), http.MethodGet, s.cfg.appBaseURL+"/bridge/api.v1/mails/unaccepted/"+disposition, nil)
	if err != nil {
		writeAPIError(w, http.StatusBadGateway, "fetchfailed", "Unaccepted emails could not be fetched from the application.")
		return
	}
	request.Header.Set("Accept", "application/json")
	request.Header.Set("Authorization", "Bearer "+s.cfg.mailReceiveKey)
	response, err := (&http.Client{Timeout: 15 * time.Second}).Do(request)
	if err != nil {
		writeAPIError(w, http.StatusBadGateway, "fetchfailed", "Unaccepted emails could not be fetched from the application.")
		return
	}
	defer response.Body.Close()
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(response.StatusCode)
	if _, err := io.Copy(w, io.LimitReader(response.Body, 10<<20)); err != nil {
		log.Printf("write unaccepted email response failed: %v", err)
	}
}

// getPendingEmail returns one pending email file by its filename identifier.
func (s *server) getPendingEmail(w http.ResponseWriter, r *http.Request) {
	identifier := r.PathValue("identifier")
	if !isEmailIdentifier(identifier) {
		writeAPIError(w, http.StatusBadRequest, "invalididentifier", "Email identifier is invalid.")
		return
	}
	path := filepath.Join(s.cfg.emailQueueDir, identifier+".txt")
	payload, err := os.ReadFile(path)
	if errors.Is(err, os.ErrNotExist) {
		writeAPIError(w, http.StatusNotFound, "notfound", "Pending email was not found.")
		return
	}
	if err != nil {
		log.Printf("read pending email %s failed: %v", identifier, err)
		writeAPIError(w, http.StatusInternalServerError, "readfailed", "Could not read pending email.")
		return
	}
	var email queuedEmail
	if err := json.Unmarshal(payload, &email); err != nil {
		writeAPIError(w, http.StatusInternalServerError, "invalidfile", "Pending email file could not be decoded.")
		return
	}
	writeJSON(w, http.StatusOK, apiEnvelope{Status: true, Result: pendingEmailFromQueue(identifier, email)})
}

// deletePendingEmail removes one queued email after the application confirms persistence.
func (s *server) deletePendingEmail(w http.ResponseWriter, r *http.Request) {
	identifier := r.PathValue("identifier")
	if !isEmailIdentifier(identifier) {
		writeAPIError(w, http.StatusBadRequest, "invalididentifier", "Email identifier is invalid.")
		return
	}
	err := os.Remove(filepath.Join(s.cfg.emailQueueDir, identifier+".txt"))
	if err != nil && !errors.Is(err, os.ErrNotExist) {
		log.Printf("delete pending email %s failed: %v", identifier, err)
		writeAPIError(w, http.StatusInternalServerError, "deletefailed", "Pending email could not be deleted.")
		return
	}
	writeJSON(w, http.StatusOK, apiEnvelope{Status: true, Result: map[string]any{"id": identifier, "deleted": true}})
}

// readPendingEmails loads and sorts all valid queued email files newest first.
func (s *server) readPendingEmails() ([]pendingEmail, error) {
	entries, err := os.ReadDir(s.cfg.emailQueueDir)
	if err != nil {
		return nil, err
	}
	emails := make([]pendingEmail, 0, len(entries))
	for _, entry := range entries {
		if entry.IsDir() || filepath.Ext(entry.Name()) != ".txt" {
			continue
		}
		identifier := strings.TrimSuffix(entry.Name(), ".txt")
		if !isEmailIdentifier(identifier) {
			continue
		}
		payload, err := os.ReadFile(filepath.Join(s.cfg.emailQueueDir, entry.Name()))
		if err != nil {
			return nil, err
		}
		var queued queuedEmail
		if err := json.Unmarshal(payload, &queued); err != nil {
			log.Printf("skip invalid pending email file %s: %v", entry.Name(), err)
			continue
		}
		emails = append(emails, pendingEmailFromQueue(identifier, queued))
	}
	sort.Slice(emails, func(i, j int) bool {
		if emails[i].ReceivedAt.Equal(emails[j].ReceivedAt) {
			return emails[i].ID > emails[j].ID
		}
		return emails[i].ReceivedAt.After(emails[j].ReceivedAt)
	})
	return emails, nil
}

// pendingEmailFromQueue maps the durable queue payload to the public API model.
func pendingEmailFromQueue(identifier string, queued queuedEmail) pendingEmail {
	return pendingEmail{
		ID: identifier, MailboxEmail: queued.MailboxEmail, From: queued.From,
		To: queued.To, Subject: queued.Subject, Body: queued.Body,
		ReceivedAt: queued.ReceivedAt, Status: queued.Status, Disposition: queued.Disposition,
	}
}

// parseEmailCursor parses an RFC3339 timestamp optionally followed by =identifier.
func parseEmailCursor(value string) (*emailCursor, error) {
	if value == "" {
		return nil, nil
	}
	timestamp, identifier, hasIdentifier := strings.Cut(value, "=")
	parsed, err := time.Parse(time.RFC3339Nano, timestamp)
	if err != nil {
		unix, unixErr := strconv.ParseInt(timestamp, 10, 64)
		if unixErr != nil {
			return nil, errors.New("timestamp must be RFC3339 or Unix time")
		}
		if len(timestamp) >= 13 {
			parsed = time.UnixMilli(unix)
		} else {
			parsed = time.Unix(unix, 0)
		}
	}
	if hasIdentifier && !isEmailIdentifier(identifier) {
		return nil, errors.New("cursor identifier is invalid")
	}
	return &emailCursor{Timestamp: parsed, ID: identifier}, nil
}

// compareEmailCursor compares a message timestamp and identifier to a cursor.
func compareEmailCursor(timestamp time.Time, identifier string, cursor emailCursor) int {
	if timestamp.Before(cursor.Timestamp) {
		return -1
	}
	if timestamp.After(cursor.Timestamp) {
		return 1
	}
	if cursor.ID == "" {
		return 0
	}
	if identifier < cursor.ID {
		return -1
	}
	if identifier > cursor.ID {
		return 1
	}
	return 0
}

// isEmailIdentifier rejects path separators and unsupported file identifier characters.
func isEmailIdentifier(identifier string) bool {
	return identifier != "" && filepath.Base(identifier) == identifier && validEmailIdentifier.MatchString(identifier)
}

// messageBody chooses the message body used when writing bridge logs.
func messageBody(input sendRequest) string {
	return sender.Body(sender.Request{Text: input.Text, HTML: input.HTML})
}

// firstAddress returns the first recipient or the configured mailbox as fallback.
func firstAddress(addresses []string, fallback string) string {
	if len(addresses) == 0 {
		return fallback
	}
	return addresses[0]
}

// statusFromRead maps IMAP read state to the bridge status value.
func statusFromRead(read bool) string {
	if read {
		return "read"
	}
	return "unread"
}

// firstMissing returns the first empty required setting.
func firstMissing(values map[string]string) string {
	for key, value := range values {
		if strings.TrimSpace(value) == "" {
			return key
		}
	}
	return ""
}

// env returns an environment value or its fallback.
func env(key, fallback string) string {
	value := os.Getenv(key)
	if value == "" {
		return fallback
	}
	return value
}

// envInt returns a parsed environment integer or its fallback.
func envInt(key string, fallback int) int {
	value := os.Getenv(key)
	if value == "" {
		return fallback
	}
	parsed, err := strconv.Atoi(value)
	if err != nil {
		return fallback
	}
	return parsed
}

// writeJSON encodes a response using the requested HTTP status.
func writeJSON(w http.ResponseWriter, status int, value any) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(status)
	if err := json.NewEncoder(w).Encode(value); err != nil {
		log.Printf("write response failed: %v", err)
	}
}

// writeAPIError writes the mailer's standard error envelope.
func writeAPIError(w http.ResponseWriter, status int, code, description string) {
	writeJSON(w, status, apiEnvelope{
		Status: false,
		Error:  &apiError{Code: code, Description: description},
	})
}
