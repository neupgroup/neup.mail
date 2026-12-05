import { simpleParser } from "mailparser";

export type RenderedMailBody = { html: string; text: string };

// renderInboundMailBody parses raw MIME into content suitable for mailbox display.
export async function renderInboundMailBody(input: string): Promise<RenderedMailBody> {
  input = normalizeEscapedHtmlSource(input);

  if (/^\s*(?:<!doctype\s+html\b|<html\b)/i.test(input) && /=[\da-f]{2}/i.test(input)) {
    const parsed = await simpleParser(wrapQuotedPrintableHtml(input));
    const html = typeof parsed.html === "string" ? parsed.html : input;
    const text = decodeWebEncodedText(parsed.text || stripHtml(html));
    return { html, text };
  }

  if (/^\s*(?:<!doctype\s+html\b|<html\b)/i.test(input)) {
    return { html: input, text: stripHtml(input) };
  }

  if (containsHtmlMarkup(input)) {
    if (/=[\da-f]{2}/i.test(input)) {
      const parsed = await simpleParser(wrapQuotedPrintableHtml(input));
      const html = typeof parsed.html === "string" ? parsed.html : input;
      const text = decodeWebEncodedText(parsed.text || stripHtml(html));
      return { html, text };
    }

    return { html: input, text: stripHtml(input) };
  }

  const fragment = parseMimeFragment(input);
  if (fragment) {
    const parsed = await simpleParser(fragment);
    const text = decodeWebEncodedText(parsed.text || (typeof parsed.html === "string" ? stripHtml(parsed.html) : input));
    const html = typeof parsed.html === "string" ? parsed.html : textToHtml(text);
    return { html, text };
  }

  if (!/^\s*(?:MIME-Version:|Content-Type:.*(?:multipart\/|text\/))/im.test(input)) {
    const text = decodeWebEncodedText(input);
    return { html: textToHtml(text), text };
  }

  const parsed = await simpleParser(input);
  const text = decodeWebEncodedText(parsed.text || (typeof parsed.html === "string" ? stripHtml(parsed.html) : input));
  const html = typeof parsed.html === "string"
    ? decodeHtmlEntities(parsed.html)
    : textToHtml(formatForwardedBlocks(text));
  return { html, text };
}

// containsHtmlMarkup identifies HTML elements even when the message has no document wrapper.
function containsHtmlMarkup(input: string): boolean {
  return /<!doctype\s+html\b|<!--|<\/?(?:a|abbr|article|b|blockquote|br|caption|code|div|em|h[1-6]|hr|i|img|li|ol|p|pre|section|small|span|strong|sub|sup|table|tbody|td|th|thead|tr|u|ul)(?:\s[^<>]*?)?\s*\/?>/i.test(input);
}

// normalizeEscapedHtmlSource removes mail-client escaping and wrapped-line markers.
function normalizeEscapedHtmlSource(input: string): string {
  return input
    .replace(/=\\\r?\n/g, "")
    .replace(/\\\r?\n/g, "")
    .replace(/\\(?=[<>])/g, "");
}

// wrapQuotedPrintableHtml lets mailparser decode standalone quoted-printable HTML.
function wrapQuotedPrintableHtml(input: string): string {
  return [
    "MIME-Version: 1.0",
    "Content-Type: text/html; charset=UTF-8",
    "Content-Transfer-Encoding: quoted-printable",
    "",
    input,
  ].join("\r\n");
}

// parseMimeFragment adds a multipart wrapper when stored content contains MIME parts only.
function parseMimeFragment(input: string): string | null {
  const boundaryMatch = /(?:^|\n)--([^\r\n]+)(?:--)?\s*(?:\r?\n|$)/.exec(input);
  if (!boundaryMatch) return null;
  const boundary = boundaryMatch[1].trim();
  const hasPartHeaders = /(?:^|\n)Content-Type:\s*text\/(?:plain|html)/i.test(input);
  if (!hasPartHeaders) return null;

  const normalized = input.replace(/\\r\\n/g, "\r\n").replace(/\\n/g, "\n");
  return [
    "MIME-Version: 1.0",
    `Content-Type: multipart/alternative; boundary="${boundary}"`,
    "",
    normalized,
  ].join("\r\n");
}

// formatForwardedBlocks separates standard forwarded-message headers from the message body.
export function formatForwardedBlocks(input: string): string {
  const lines = input.replace(/\r\n/g, "\n").split("\n");
  const blocks: string[] = [];
  let bodyLines: string[] = [];
  let index = 0;

  while (index < lines.length) {
    if (/^\s*-{2,}\s*Forwarded message\s*-{2,}\s*$/i.test(lines[index])) {
      if (bodyLines.length) blocks.push(renderTextLines(bodyLines));
      bodyLines = [];
      const forwardedLines: string[] = [lines[index]];
      index += 1;

      while (index < lines.length && /^\s*(From|Date|Subject|To|Cc|Reply-To):/i.test(lines[index])) {
        forwardedLines.push(lines[index]);
        index += 1;
      }

      if (forwardedLines.length > 1) {
        blocks.push(`<aside class="forwarded-message"><div class="forwarded-message__title">Forwarded message</div>${forwardedLines.slice(1).map(renderForwardedHeader).join("")}</aside>`);
        while (index < lines.length && !lines[index].trim()) index += 1;
        continue;
      }
      bodyLines.push(forwardedLines[0]);
      continue;
    }

    bodyLines.push(lines[index]);
    index += 1;
  }

  if (bodyLines.length) blocks.push(renderTextLines(bodyLines));
  return blocks.join("");
}

// textToHtml formats forwarded blocks and escapes all ordinary message text.
function textToHtml(input: string): string {
  return formatForwardedBlocks(input);
}

// renderTextLines groups plain-text paragraphs and preserves blank-line spacing.
function renderTextLines(lines: string[]): string {
  const paragraphs: string[][] = [];
  let paragraph: string[] = [];

  for (const line of lines) {
    if (!line.trim()) {
      if (paragraph.length) paragraphs.push(paragraph);
      paragraph = [];
      continue;
    }
    paragraph.push(line);
  }
  if (paragraph.length) paragraphs.push(paragraph);
  return paragraphs.map((items) => `<p>${items.map(escapeHtml).join("<br>")}</p>`).join("");
}

// decodeWebEncodedText converts percent-encoded bytes and common HTML entities.
function decodeWebEncodedText(input: string): string {
  const percentDecoded = input.replace(/(?:%[\da-f]{2})+/gi, (chunk) => {
    try {
      return decodeURIComponent(chunk);
    } catch {
      return chunk;
    }
  });
  return decodeHtmlEntities(percentDecoded);
}

// decodeHtmlEntities decodes named and numeric entities in the common email text set.
function decodeHtmlEntities(input: string): string {
  const namedEntities: Record<string, string> = {
    amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ",
  };
  return input.replace(/&(#x[\da-f]+|#\d+|amp|lt|gt|quot|apos|nbsp);/gi, (entity, name: string) => {
    if (name[0] !== "#") return namedEntities[name.toLowerCase()] ?? entity;
    const codePoint = name[1]?.toLowerCase() === "x"
      ? Number.parseInt(name.slice(2), 16)
      : Number.parseInt(name.slice(1), 10);
    return Number.isFinite(codePoint) && codePoint >= 0 && codePoint <= 0x10ffff
      ? String.fromCodePoint(codePoint)
      : entity;
  });
}

// renderForwardedHeader gives each forwarded metadata line a compact label and value.
function renderForwardedHeader(line: string): string {
  const match = /^(From|Date|Subject|To|Cc|Reply-To):\s*(.*)$/i.exec(line);
  if (!match) return "";
  return `<div class="forwarded-message__row"><strong>${escapeHtml(match[1])}</strong><span>${escapeHtml(match[2])}</span></div>`;
}

// escapeHtml prevents plain text from being interpreted as markup.
function escapeHtml(input: string): string {
  return input.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character] ?? character);
}

// stripHtml creates readable text when a MIME message has only an HTML part.
function stripHtml(input: string): string {
  return input.replace(/<\/(p|div|br|li|tr|h[1-6])\s*>/gi, "\n").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}
