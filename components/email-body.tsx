"use client"

import { useEffect, useState } from "react"

interface EmailBodyProps {
  body: string
}

const htmlTagPattern = /<!doctype\s+html\b|<\/?[a-z][\w:-]*(?:\s[^<>]*)?\s*\/?>/i
const blockedElements = "script, iframe, frame, frameset, object, embed, form, input, button, textarea, select, option, link, meta, base, svg, math, video, audio, source"
const safeEmailCsp = "default-src 'none'; img-src data:; style-src 'unsafe-inline'; font-src data:;"

// isHtmlEmailBody identifies messages with markup suitable for the HTML email viewer.
function isHtmlEmailBody(body: string): boolean {
  return htmlTagPattern.test(body)
}

// sanitizeEmailHtml extracts safe message markup for a sandboxed document.
function sanitizeEmailHtml(body: string): string {
  const parsed = new DOMParser().parseFromString(body, "text/html")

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
        element.removeAttribute(attribute.name)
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

  return `<!doctype html><html><head><meta http-equiv="Content-Security-Policy" content="${safeEmailCsp}">${styles}<meta name="viewport" content="width=device-width, initial-scale=1"></head><body>${parsed.body.innerHTML}</body></html>`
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
    <iframe
      title="Email message content"
      className="my-6 h-[65vh] min-h-[420px] w-full max-w-4xl border border-slate-200 bg-white"
      sandbox=""
      referrerPolicy="no-referrer"
      srcDoc={sanitizedBody.body === body ? sanitizedBody.document : ""}
    />
  )
}
