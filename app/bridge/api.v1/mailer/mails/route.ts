import { logReceivedMail } from "@/services/mailer/log";
import type { Prisma } from "@neup/core/database/prisma";
import { z } from "zod";

const inboundMailSchema = z.object({
  mailboxEmail: z.string().trim().email(),
  from: z.string().trim().min(1),
  envelopeFrom: z.string().optional(),
  to: z.array(z.string().trim().email()).min(1),
  headers: z.record(z.string(), z.array(z.string())).optional(),
  subject: z.string().trim().default("No Subject"),
  body: z.string().default(""),
  receivedAt: z.coerce.date().optional(),
  status: z.string().trim().optional(),
  disposition: z.enum(["accept", "quarrantine", "reject", "defer"]).default("accept"),
});

// POST /bridge/api.v1/mailer/mails stores one inbound message pushed by the Go mailer.
export async function POST(request: Request) {
  const expectedKey = process.env.MAILER_RECEIVE_PRIVATE_KEY;
  if (!expectedKey || request.headers.get("authorization") !== `Bearer ${expectedKey}`) {
    return Response.json(
      { status: "cancelled", error: { code: "unauthorized", description: "Invalid mailer credential." } },
      { status: 401 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { status: "cancelled", error: { code: "invalidjson", description: "Request body must be valid JSON." } },
      { status: 400 },
    );
  }

  const parsed = inboundMailSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      { status: "cancelled", error: { code: "invalidmail", description: parsed.error.issues[0]?.message ?? "Invalid email." } },
      { status: 400 },
    );
  }

  try {
    const saved = await logReceivedMail({
      ...parsed.data,
      attachments: [],
      tags: [] as Prisma.InputJsonValue[],
      receivedAt: parsed.data.receivedAt ?? null,
    });
    return Response.json({ status: "received", emailMessageId: saved.id }, { status: 201 });
  } catch (error) {
    console.error("Failed to persist mailer-pushed email:", error);
    return Response.json(
      { status: "pending", error: { code: "persistencefailed", description: "Email could not be saved; retry delivery." } },
      { status: 503 },
    );
  }
}
