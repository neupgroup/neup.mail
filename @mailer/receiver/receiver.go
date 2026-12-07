package receiver

import (
	"bufio"
	"bytes"
	"crypto/tls"
	"encoding/base64"
	"errors"
	"fmt"
	"io"
	"log"
	"mime"
	"mime/multipart"
	"mime/quotedprintable"
	"net"
	"net/mail"
	"regexp"
	"strconv"
	"strings"
	"time"
)

// Config contains the IMAP connection settings used to retrieve messages.
type Config struct {
	Host, Port, User, Password, Mailbox string
	TLS                                 bool
}

// Message represents a message fetched from an IMAP mailbox.
type Message struct {
	ID          string    `json:"id"`
	From        string    `json:"from"`
	To          []string  `json:"to"`
	Subject     string    `json:"subject"`
	Text        string    `json:"text"`
	Date        time.Time `json:"date"`
	Read        bool      `json:"read"`
	Labels      []string  `json:"labels"`
	Disposition string    `json:"disposition,omitempty"`
	Reason      string    `json:"reason,omitempty"`
}

// ParseRaw parses an RFC 5322 message received over SMTP.
func ParseRaw(id string, raw []byte) (Message, error) {
	return parseMessage(id, raw, nil)
}

// Fetch connects to IMAP and returns up to limit newest messages.
func Fetch(cfg Config, limit int) ([]Message, error) {
	client, err := newIMAPClient(cfg)
	if err != nil {
		return nil, err
	}
	defer client.close()
	if err := client.login(cfg.User, cfg.Password); err != nil {
		return nil, err
	}
	if err := client.selectBox(cfg.Mailbox); err != nil {
		return nil, err
	}
	uids, err := client.searchAll()
	if err != nil {
		return nil, err
	}
	if len(uids) > limit {
		uids = uids[len(uids)-limit:]
	}
	out := make([]Message, 0, len(uids))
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

func newIMAPClient(cfg Config) (*imapClient, error) {
	addr := net.JoinHostPort(cfg.Host, cfg.Port)
	var (
		conn net.Conn
		err  error
	)
	if cfg.TLS {
		conn, err = tls.DialWithDialer(&net.Dialer{Timeout: 10 * time.Second}, "tcp", addr, &tls.Config{
			ServerName: cfg.Host,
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

func parseMessage(id string, raw []byte, flags []string) (Message, error) {
	parsed, err := mail.ReadMessage(bytes.NewReader(raw))
	if err != nil {
		return Message{}, err
	}

	body, _ := io.ReadAll(parsed.Body)
	body, _ = extractMessageBody(parsed.Header, body)
	date := time.Now()
	if rawDate := parsed.Header.Get("Date"); rawDate != "" {
		if parsedDate, err := mail.ParseDate(rawDate); err == nil {
			date = parsedDate
		}
	}

	return Message{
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

// extractMessageBody selects a renderable message body, preferring HTML while retaining plain-text fallback.
func extractMessageBody(header mail.Header, raw []byte) ([]byte, bool) {
	mediaType, params, err := mime.ParseMediaType(header.Get("Content-Type"))
	if err != nil {
		mediaType = "text/plain"
	}

	if strings.HasPrefix(mediaType, "multipart/") {
		reader := multipart.NewReader(bytes.NewReader(raw), params["boundary"])
		var plain []byte
		for {
			part, err := reader.NextPart()
			if err != nil {
				break
			}
			partBody, readErr := io.ReadAll(part)
			if readErr != nil {
				_ = part.Close()
				continue
			}
			extracted, isHTML := extractMessageBody(mail.Header(part.Header), partBody)
			if isHTML {
				_ = part.Close()
				return extracted, true
			}
			partType, _, _ := mime.ParseMediaType(part.Header.Get("Content-Type"))
			if (partType == "text/plain" || partType == "") && plain == nil {
				plain = extracted
			}
			_ = part.Close()
		}
		if plain != nil {
			return plain, false
		}
		return raw, false
	}

	if mediaType != "text/html" && mediaType != "text/plain" {
		return raw, false
	}
	return decodeTransferEncoding(header.Get("Content-Transfer-Encoding"), raw), mediaType == "text/html"
}

// decodeTransferEncoding decodes common MIME body encodings without failing the whole message.
func decodeTransferEncoding(encoding string, body []byte) []byte {
	switch strings.ToLower(strings.TrimSpace(encoding)) {
	case "base64":
		decoded, err := io.ReadAll(base64.NewDecoder(base64.StdEncoding, bytes.NewReader(body)))
		if err == nil {
			return decoded
		}
	case "quoted-printable":
		decoded, err := io.ReadAll(quotedprintable.NewReader(bytes.NewReader(body)))
		if err == nil {
			return decoded
		}
	}
	return body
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

// quoteIMAP escapes a string for an IMAP quoted-string argument.
func quoteIMAP(value string) string {
	value = strings.ReplaceAll(value, `\`, `\\`)
	value = strings.ReplaceAll(value, `"`, `\"`)
	return `"` + value + `"`
}
