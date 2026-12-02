import { z } from "zod";

import { logSentMail } from "@/services/mailer/log";
import type { Prisma } from "@neup/core/database/prisma";

// POST /bridge/api.v1/mailer/logSend.ts
// Called by the Go mailer after an externally submitted email is accepted for sending.
//
// Request JSON:
// {
//   "mailboxEmail": "sender@example.com",
//   "from": "sender@example.com",
//   "to": ["recipient@example.com"],
//   "cc": [],
//   "bcc": [],
//   "subject": "Hello",
//   "body": "Message body",
//   "attachments": [],
//   "tags": [],
//   "sentAt": "2026-07-26T12:00:00.000Z",
//   "status": "sent"
// }
//
// Success response: 201
// { "mailBodyId": "mail_body_id", "status": "logged" }
//
// Failure response: 400
// { "error": "to is required." }
const logSendSchema = z.object({
  mailboxEmail: z.string().trim().email("mailboxEmail must be a valid email address."),
  from: z.string().trim().email("from must be a valid email address."),
  to: z.array(z.string().trim().email()).min(1, "to is required."),
  cc: z.array(z.string().trim().email()).default([]),
  bcc: z.array(z.string().trim().email()).default([]),
  subject: z.string().trim().default("No Subject"),
  body: z.string().default(""),
  attachments: z.array(z.unknown()).default([]),
  tags: z.array(z.unknown()).default([]),
  sentAt: z.coerce.date().optional(),
  status: z.string().trim().optional(),
});

export async function POST(request: Request) {
  const parsed = await parseJsonRequest(request, logSendSchema);
  if (!parsed.success) {
    return Response.json({ error: parsed.error }, { status: parsed.status });
  }

  const mail = await logSentMail({
    ...parsed.data,
    attachments: parsed.data.attachments as Prisma.InputJsonValue[],
    tags: parsed.data.tags as Prisma.InputJsonValue[],
    sentAt: parsed.data.sentAt ?? null,
  });

  return Response.json({ mailBodyId: mail.id, status: "logged" }, { status: 201 });
}

async function parseJsonRequest<T extends z.ZodTypeAny>(request: Request, schema: T) {
  try {
    const body = await request.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return {
        success: false as const,
        status: 400,
        error: parsed.error.issues[0]?.message ?? "Invalid request body.",
      };
    }

    return {
      success: true as const,
      data: parsed.data as z.infer<T>,
    };
  } catch {
    return {
      success: false as const,
      status: 400,
      error: "invalid_json",
    };
  }
}
