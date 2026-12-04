"use client"

import { useEffect, useState } from "react"

interface EmailBodyProps {
  body: string
}

const htmlTagPattern = /<!doctype\s+html\b|<\/?[a-z][\w:-]*(?:\s[^<>]*)?\s*\/?>/i
const blockedElements = "script, iframe, frame, frameset, object, embed, form, input, button, textarea, select, option, link, meta, base, svg, math, video, audio, source"
const safeEmailCsp = "default-src 'none'; img-src data:; style-src 'unsafe-inline'; font-src data:;"
const basePath = process.env.NEXT_PUBLIC_APP_BASEPATH ?? ''

// isHtmlEmailBody identifies messages with markup suitable for the HTML email viewer.
function isHtmlEmailBody(body: string): boolean {
  return htmlTagPattern.test(body)
}

// sanitizeEmailHtml extracts safe message markup for a sandboxed document.
function sanitizeEmailHtml(body: string): string {
  const decodedBody = decodeQuotedPrintableHtml(body)
  const parsed = new DOMParser().parseFromString(decodedBody, "text/html")

  parsed.querySelectorAll(blockedElements).forEach((element) => element.remove())
  parsed.querySelectorAll("*").forEach((element) => {
    Array.from(element.attributes).forEach((attribute) => {
      const name = attribute.name.toLowerCase()
      const value = attribute.value.trim()

      if (name.startsWith("on") || name === "srcset" || name === "formaction") {
        element.removeAttribute(attribute.name)
        return
      }

      if (name === "style") {
        element.setAttribute(
          attribute.name,
          value.replace(/@import\s+[^;]+;?|url\s*\([^)]*\)|expression\s*\([^)]*\)/gi, ""),
        )
        return
      }

      if (name === "src" && !/^data:image\//i.test(value)) {
        try {
          const imageUrl = new URL(value)
          if (imageUrl.protocol !== "https:") {
            element.removeAttribute(attribute.name)
          } else {
            element.setAttribute(attribute.name, `${basePath}/api/email-image?url=${encodeURIComponent(imageUrl.href)}`)
          }
        } catch {
          element.removeAttribute(attribute.name)
        }
        return
      }

      if ((name === "href" || name === "xlink:href") && !/^(https?:|mailto:|#)/i.test(value)) {
        element.removeAttribute(attribute.name)
      }
    })
  })

  const styles = Array.from(parsed.head.querySelectorAll("style"))
    .map((style) => style.textContent ?? "")
    .map((style) => style.replace(/@import\s+[^;]+;?|url\s*\([^)]*\)/gi, ""))
    .map((style) => `<style>${style}</style>`)
    .join("")

  return `<!doctype html><html><head><meta http-equiv="Content-Security-Policy" content="${safeEmailCsp}">${styles}<style>html,body{height:auto!important;min-height:0!important;overflow:hidden!important}body{margin:8px}</style><meta name="viewport" content="width=device-width, initial-scale=1"></head><body>${parsed.body.innerHTML}</body></html>`
}

// decodeQuotedPrintableHtml decodes quoted-printable markup and UTF-8 byte sequences.
function decodeQuotedPrintableHtml(input: string): string {
  const joinedLines = input.replace(/=\r?\n/g, "")
  return joinedLines.replace(/(?:=[\da-f]{2})+/gi, (encodedBytes) => {
    const percentEncoded = encodedBytes.replace(/=/g, "%")
    try {
      return decodeURIComponent(percentEncoded)
    } catch {
      return encodedBytes.replace(/=([\da-f]{2})/gi, (_, byte: string) => String.fromCharCode(Number.parseInt(byte, 16)))
    }
  })
}

// EmailBody renders plain text directly and HTML inside an isolated, script-disabled frame.
export function EmailBody({ body }: EmailBodyProps) {
  const [sanitizedBody, setSanitizedBody] = useState({ body: "", document: "" })
  const containsHtml = isHtmlEmailBody(body)

  useEffect(() => {
    setSanitizedBody({ body, document: containsHtml ? sanitizeEmailHtml(body) : "" })
  }, [body, containsHtml])

  if (!containsHtml) {
    return <div className="max-w-3xl whitespace-pre-wrap py-10 text-base leading-7 text-slate-950">{body}</div>
  }

  return (
    <div
      className="my-6 w-full rounded-lg border border-slate-200/70 bg-white p-2"
      dangerouslySetInnerHTML={{
        __html: sanitizedBody.body === body ? extractSanitizedBody(sanitizedBody.document) : "",
      }}
    />
  )
}

// extractSanitizedBody returns only the sanitized document body markup.
function extractSanitizedBody(document: string): string {
  const bodyStart = document.indexOf("<body>")
  const bodyEnd = document.lastIndexOf("</body>")
  if (bodyStart < 0 || bodyEnd < bodyStart) return ""
  return document.slice(bodyStart + "<body>".length, bodyEnd)
}
