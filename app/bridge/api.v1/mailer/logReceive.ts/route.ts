import { z } from "zod";

import { logReceivedMail } from "@/services/mailer/log";
import type { Prisma } from "@neup/core/database/prisma";

// POST /bridge/api.v1/mailer/logReceive.ts
// Called by the Go mailer after receiving an inbound message.
//
// Request JSON:
// {
//   "mailboxEmail": "inbox@example.com",
//   "from": "sender@example.com",
//   "to": ["inbox@example.com"],
//   "subject": "Hello",
//   "body": "Message body",
//   "attachments": [],
//   "tags": [],
//   "receivedAt": "2026-07-26T12:00:00.000Z",
//   "status": "unread"
// }
//
// Success response: 201
// { "emailMessageId": "email_message_uuid", "status": "logged" }
//
// Failure response: 400
// { "error": "invalid_json" }
const logReceiveSchema = z.object({
  mailboxEmail: z.string().trim().email("mailboxEmail must be a valid email address."),
  from: z.string().trim().min(1, "from is required."),
  envelopeFrom: z.string().optional(),
  to: z.array(z.string().trim().email()).default([]),
  headers: z.record(z.string(), z.array(z.string())).optional(),
  subject: z.string().trim().default("No Subject"),
  body: z.string().default(""),
  attachments: z.array(z.unknown()).default([]),
  tags: z.array(z.unknown()).default([]),
  receivedAt: z.coerce.date().optional(),
  status: z.string().trim().optional(),
});

export async function POST(request: Request) {
  const parsed = await parseJsonRequest(request, logReceiveSchema);
  if (!parsed.success) {
    return Response.json({ error: parsed.error }, { status: parsed.status });
  }

  const mail = await logReceivedMail({
    ...parsed.data,
    attachments: parsed.data.attachments as Prisma.InputJsonValue[],
    tags: parsed.data.tags as Prisma.InputJsonValue[],
    receivedAt: parsed.data.receivedAt ?? null,
  });

  return Response.json({ emailMessageId: mail.id, status: "logged" }, { status: 201 });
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
