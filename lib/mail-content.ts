const htmlElementPattern = /<!doctype\s+html\b|<\/?[a-z][\w:-]*(?:\s[^<>]*)?\s*\/?>/i

// getMailPreview converts a message body to readable text for compact mail previews.
export function getMailPreview(body: string): string {
  if (!htmlElementPattern.test(body)) {
    return body.replace(/\s+/g, " ").trim()
  }

  return body
    .replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, " ")
    .replace(/<\/?[^>]+>/g, " ")
    .replace(/&nbsp;|&#160;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/\s+/g, " ")
    .trim()
}
