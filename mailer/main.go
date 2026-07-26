package main

import (
	"bufio"
	"bytes"
	"crypto/tls"
	"encoding/base64"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"log"
	"mime"
	"net"
	"net/http"
	"net/mail"
	"net/smtp"
	"os"
	"regexp"
	"strconv"
	"strings"
	"time"
)

type config struct {
	addr                string
	smtpListenAddr      string
	securityValidateURL string
	logReceiveURL       string
	logSendURL          string
	logCancelURL        string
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
	cfg config
}

type sendRequest struct {
	To      []string `json:"to"`
	CC      []string `json:"cc,omitempty"`
	BCC     []string `json:"bcc,omitempty"`
	Subject string   `json:"subject"`
	Text    string   `json:"text"`
	HTML    string   `json:"html,omitempty"`
}

type message struct {
	ID      string    `json:"id"`
	From    string    `json:"from"`
	To      []string  `json:"to"`
	Subject string    `json:"subject"`
	Text    string    `json:"text"`
	Date    time.Time `json:"date"`
	Read    bool      `json:"read"`
	Labels  []string  `json:"labels"`
}

type apiError struct {
	Error string `json:"error"`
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

func main() {
	cfg := loadConfig()
	srv := &server{cfg: cfg}

	mux := http.NewServeMux()
	mux.HandleFunc("GET /health", srv.health)
	mux.HandleFunc("GET /v1/messages", srv.auth(srv.listMessages))
	mux.HandleFunc("POST /v1/send", srv.auth(srv.sendMessage))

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

func (s *server) listenSMTP() error {
	listener, err := net.Listen("tcp", s.cfg.smtpListenAddr)
	if err != nil {
		return err
	}
	defer listener.Close()

	log.Printf("mailer SMTP listener accepting connections on %s", s.cfg.smtpListenAddr)
	for {
		conn, err := listener.Accept()
		if err != nil {
			return err
		}

		go s.handleSMTPConnection(conn)
	}
}

func (s *server) handleSMTPConnection(conn net.Conn) {
	defer conn.Close()

	_ = conn.SetDeadline(time.Now().Add(10 * time.Second))
	if _, err := io.WriteString(conn, "220 neup.email ESMTP ready\r\n"); err != nil {
		log.Printf("SMTP greeting failed: %v", err)
	}
}

func loadConfig() config {
	return config{
		addr:                env("MAILER_ADDR", ":8088"),
		smtpListenAddr:      env("MAILER_SMTP_LISTEN_ADDR", ":1465"),
		securityValidateURL: env("MAILER_SECURITY_VALIDATE_URL", "https://neupgroup.com/mail/bridge/api.v1/security/validate"),
		logReceiveURL:       env("MAILER_LOG_RECEIVE_URL", "https://neupgroup.com/mail/bridge/api.v1/mailer/logReceive.ts"),
		logSendURL:          env("MAILER_LOG_SEND_URL", "https://neupgroup.com/mail/bridge/api.v1/mailer/logSend.ts"),
		logCancelURL:        env("MAILER_LOG_CANCEL_URL", "https://neupgroup.com/mail/bridge/api.v1/mailer/logCancel.ts"),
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

func (s *server) logReceivedMail(message message) (mailerLogResponse, error) {
	return postBridgeJSON(s.cfg.logReceiveURL, mailerLogReceiveRequest{
		MailboxEmail: firstAddress(message.To, s.cfg.imapUser),
		From:         message.From,
		To:           message.To,
		Subject:      message.Subject,
		Body:         message.Text,
		ReceivedAt:   message.Date.Format(time.RFC3339),
		Status:       statusFromRead(message.Read),
	})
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

func (s *server) sendMessage(w http.ResponseWriter, r *http.Request) {
	if missing := firstMissing(map[string]string{
		"SMTP_HOST":       s.cfg.smtpHost,
		"SMTP_FROM_EMAIL": s.cfg.smtpFrom,
	}); missing != "" {
		writeJSON(w, http.StatusServiceUnavailable, apiError{Error: missing + " is not configured"})
		return
	}

	var input sendRequest
	if err := json.NewDecoder(r.Body).Decode(&input); err != nil {
		writeJSON(w, http.StatusBadRequest, apiError{Error: "invalid JSON body"})
		return
	}

	if err := validateSend(input); err != nil {
		writeJSON(w, http.StatusBadRequest, apiError{Error: err.Error()})
		return
	}

	if err := s.smtpSend(input); err != nil {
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

func (s *server) listMessages(w http.ResponseWriter, r *http.Request) {
	if missing := firstMissing(map[string]string{
		"IMAP_HOST":     s.cfg.imapHost,
		"IMAP_USER":     s.cfg.imapUser,
		"IMAP_PASSWORD": s.cfg.imapPass,
	}); missing != "" {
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

	messages, err := s.imapFetch(limit)
	if err != nil {
		log.Printf("receive failed: %v", err)
		writeJSON(w, http.StatusBadGateway, apiError{Error: "failed to receive email"})
		return
	}

	writeJSON(w, http.StatusOK, messages)
}

func validateSend(input sendRequest) error {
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

func messageBody(input sendRequest) string {
	if strings.TrimSpace(input.HTML) != "" {
		return input.HTML
	}

	return input.Text
}

func firstAddress(addresses []string, fallback string) string {
	if len(addresses) == 0 {
		return fallback
	}

	parsed, err := mail.ParseAddress(addresses[0])
	if err != nil {
		return addresses[0]
	}

	return parsed.Address
}

func statusFromRead(read bool) string {
	if read {
		return "read"
	}

	return "unread"
}

func (s *server) smtpSend(input sendRequest) error {
	to := append(append([]string{}, input.To...), append(input.CC, input.BCC...)...)
	body := messageBody(input)
	contentType := "text/plain; charset=UTF-8"
	if strings.TrimSpace(input.HTML) != "" {
		contentType = "text/html; charset=UTF-8"
	}

	var msg bytes.Buffer
	writeHeader(&msg, "From", s.cfg.smtpFrom)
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

	addr := net.JoinHostPort(s.cfg.smtpHost, s.cfg.smtpPort)
	var auth smtp.Auth
	if s.cfg.smtpUser != "" || s.cfg.smtpPass != "" {
		auth = smtp.PlainAuth("", s.cfg.smtpUser, s.cfg.smtpPass, s.cfg.smtpHost)
	}

	if s.cfg.smtpTLS || s.cfg.smtpPort == "465" {
		return sendMailTLS(addr, s.cfg.smtpHost, auth, s.cfg.smtpFrom, to, msg.Bytes())
	}

	return smtp.SendMail(addr, auth, s.cfg.smtpFrom, to, msg.Bytes())
}

func sendMailTLS(addr string, host string, auth smtp.Auth, from string, to []string, msg []byte) error {
	conn, err := tls.DialWithDialer(&net.Dialer{Timeout: 10 * time.Second}, "tcp", addr, &tls.Config{
		ServerName: host,
		MinVersion: tls.VersionTLS12,
	})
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

func (s *server) imapFetch(limit int) ([]message, error) {
	client, err := newIMAPClient(s.cfg)
	if err != nil {
		return nil, err
	}
	defer client.close()

	if err := client.login(s.cfg.imapUser, s.cfg.imapPass); err != nil {
		return nil, err
	}
	if err := client.selectBox(s.cfg.imapBox); err != nil {
		return nil, err
	}

	uids, err := client.searchAll()
	if err != nil {
		return nil, err
	}
	if len(uids) > limit {
		uids = uids[len(uids)-limit:]
	}

	out := make([]message, 0, len(uids))
	for i := len(uids) - 1; i >= 0; i-- {
		raw, flags, err := client.fetchRFC822(uids[i])
		if err != nil {
			log.Printf("skip uid %s: %v", uids[i], err)
			continue
		}
		parsed, err := parseMessage("imap-"+uids[i], raw, flags)
		if err != nil {
			log.Printf("skip uid %s: %v", uids[i], err)
			continue
		}
		out = append(out, parsed)
	}

	return out, nil
}

type imapClient struct {
	conn   net.Conn
	reader *bufio.Reader
	tag    int
}

func newIMAPClient(cfg config) (*imapClient, error) {
	addr := net.JoinHostPort(cfg.imapHost, cfg.imapPort)
	var (
		conn net.Conn
		err  error
	)
	if cfg.imapTLS {
		conn, err = tls.DialWithDialer(&net.Dialer{Timeout: 10 * time.Second}, "tcp", addr, &tls.Config{
			ServerName: cfg.imapHost,
			MinVersion: tls.VersionTLS12,
		})
	} else {
		conn, err = net.DialTimeout("tcp", addr, 10*time.Second)
	}
	if err != nil {
		return nil, err
	}

	c := &imapClient{conn: conn, reader: bufio.NewReader(conn)}
	if _, err := c.reader.ReadString('\n'); err != nil {
		conn.Close()
		return nil, err
	}
	return c, nil
}

func (c *imapClient) login(user, pass string) error {
	_, err := c.command("LOGIN %s %s", quoteIMAP(user), quoteIMAP(pass))
	return err
}

func (c *imapClient) selectBox(box string) error {
	_, err := c.command("SELECT %s", quoteIMAP(box))
	return err
}

func (c *imapClient) searchAll() ([]string, error) {
	lines, err := c.command("UID SEARCH ALL")
	if err != nil {
		return nil, err
	}

	for _, line := range lines {
		if strings.HasPrefix(line, "* SEARCH") {
			fields := strings.Fields(strings.TrimPrefix(line, "* SEARCH"))
			return fields, nil
		}
	}

	return []string{}, nil
}

func (c *imapClient) fetchRFC822(uid string) ([]byte, []string, error) {
	lines, err := c.command("UID FETCH %s (FLAGS RFC822)", uid)
	if err != nil {
		return nil, nil, err
	}

	var raw []byte
	var flags []string
	for _, line := range lines {
		if strings.Contains(line, "FLAGS") {
			flags = parseFlags(line)
		}
		if strings.Contains(line, "RFC822 {") {
			size, ok := literalSize(line)
			if ok {
				raw = []byte(lineLiteral(line, size))
			}
		}
	}

	if len(raw) == 0 {
		return nil, nil, errors.New("empty RFC822 body")
	}

	return raw, flags, nil
}

func (c *imapClient) command(format string, args ...any) ([]string, error) {
	c.tag++
	tag := fmt.Sprintf("A%04d", c.tag)
	command := tag + " " + fmt.Sprintf(format, args...) + "\r\n"
	if _, err := c.conn.Write([]byte(command)); err != nil {
		return nil, err
	}

	var lines []string
	for {
		line, err := c.reader.ReadString('\n')
		if err != nil {
			return nil, err
		}
		line = strings.TrimRight(line, "\r\n")

		if size, ok := literalSize(line); ok {
			literal := make([]byte, size)
			if _, err := io.ReadFull(c.reader, literal); err != nil {
				return nil, err
			}
			line += string(literal)
			if b, err := c.reader.Peek(2); err == nil && string(b) == "\r\n" {
				_, _ = c.reader.Discard(2)
			}
		}

		lines = append(lines, line)
		if strings.HasPrefix(line, tag+" ") {
			if strings.Contains(line, " OK") {
				return lines, nil
			}
			return lines, errors.New(line)
		}
	}
}

func (c *imapClient) close() {
	_, _ = c.command("LOGOUT")
	_ = c.conn.Close()
}

func parseMessage(id string, raw []byte, flags []string) (message, error) {
	parsed, err := mail.ReadMessage(bytes.NewReader(raw))
	if err != nil {
		return message{}, err
	}

	body, _ := io.ReadAll(parsed.Body)
	date := time.Now()
	if rawDate := parsed.Header.Get("Date"); rawDate != "" {
		if parsedDate, err := mail.ParseDate(rawDate); err == nil {
			date = parsedDate
		}
	}

	return message{
		ID:      id,
		From:    parsed.Header.Get("From"),
		To:      splitAddresses(parsed.Header.Get("To")),
		Subject: decodeHeader(parsed.Header.Get("Subject")),
		Text:    string(body),
		Date:    date,
		Read:    hasFlag(flags, "\\Seen"),
		Labels:  flags,
	}, nil
}

func splitAddresses(raw string) []string {
	list, err := mail.ParseAddressList(raw)
	if err != nil {
		return nil
	}
	out := make([]string, 0, len(list))
	for _, address := range list {
		out = append(out, address.String())
	}
	return out
}

func decodeHeader(raw string) string {
	value, err := new(mime.WordDecoder).DecodeHeader(raw)
	if err != nil {
		return raw
	}
	return value
}

func parseFlags(line string) []string {
	start := strings.Index(line, "FLAGS (")
	if start == -1 {
		return nil
	}
	start += len("FLAGS (")
	end := strings.Index(line[start:], ")")
	if end == -1 {
		return nil
	}
	return strings.Fields(line[start : start+end])
}

var literalPattern = regexp.MustCompile(`\{(\d+)\}`)

func literalSize(line string) (int, bool) {
	match := literalPattern.FindStringSubmatch(line)
	if len(match) != 2 {
		return 0, false
	}
	size, err := strconv.Atoi(match[1])
	return size, err == nil
}

func lineLiteral(line string, size int) string {
	index := strings.LastIndex(line, "}")
	if index == -1 || index+1 >= len(line) {
		return ""
	}
	literal := line[index+1:]
	if len(literal) > size {
		return literal[:size]
	}
	return literal
}

func hasFlag(flags []string, target string) bool {
	for _, flag := range flags {
		if strings.EqualFold(flag, target) {
			return true
		}
	}
	return false
}

func writeHeader(w io.StringWriter, key, value string) {
	_, _ = w.WriteString(key + ": " + value + "\r\n")
}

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

func quoteIMAP(value string) string {
	value = strings.ReplaceAll(value, `\`, `\\`)
	value = strings.ReplaceAll(value, `"`, `\"`)
	return `"` + value + `"`
}

func firstMissing(values map[string]string) string {
	for key, value := range values {
		if strings.TrimSpace(value) == "" {
			return key
		}
	}
	return ""
}

func env(key, fallback string) string {
	value := os.Getenv(key)
	if value == "" {
		return fallback
	}
	return value
}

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

func writeJSON(w http.ResponseWriter, status int, value any) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(status)
	if err := json.NewEncoder(w).Encode(value); err != nil {
		log.Printf("write response failed: %v", err)
	}
}
