import { z } from "zod";

import { logCanceledMail } from "@/services/mailer/log";
import type { Prisma } from "@neup/core/database/prisma";

// POST /bridge/api.v1/mailer/logCancel.ts
// Called by the Go mailer when a send attempt is cancelled or fails before completion.
//
// Request JSON:
// {
//   "mailboxEmail": "sender@example.com",
//   "subject": "Hello",
//   "body": "Message body",
//   "reason": "SMTP delivery failed",
//   "attachments": [],
//   "tags": [],
//   "canceledAt": "2026-07-26T12:00:00.000Z",
//   "status": "cancelled"
// }
//
// Success response: 201
// { "mailBodyId": "mail_body_id", "status": "logged" }
//
// Failure response: 400
// { "error": "reason is required." }
const logCancelSchema = z.object({
  mailboxEmail: z.string().trim().email("mailboxEmail must be a valid email address."),
  subject: z.string().trim().optional(),
  body: z.string().optional(),
  reason: z.string().trim().min(1, "reason is required."),
  attachments: z.array(z.unknown()).default([]),
  tags: z.array(z.unknown()).default([]),
  canceledAt: z.coerce.date().optional(),
  status: z.string().trim().optional(),
});

export async function POST(request: Request) {
  const parsed = await parseJsonRequest(request, logCancelSchema);
  if (!parsed.success) {
    return Response.json({ error: parsed.error }, { status: parsed.status });
  }

  const mail = await logCanceledMail({
    ...parsed.data,
    attachments: parsed.data.attachments as Prisma.InputJsonValue[],
    tags: parsed.data.tags as Prisma.InputJsonValue[],
    canceledAt: parsed.data.canceledAt ?? null,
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
