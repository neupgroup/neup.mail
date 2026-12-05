import { createHash } from "node:crypto";

import { prisma, type Prisma } from "@neup/core/database/prisma";
import { renderInboundMailBody } from "@/lib/inbound-mail";

export type SaveEmailMessageInput = {
  emailId?: string | null;
  subject: string;
  body: string;
  attachments?: Prisma.InputJsonValue[];
  senderMeta: Prisma.InputJsonValue;
  recipientMeta: Prisma.InputJsonValue;
  meta?: Prisma.InputJsonValue;
  receivedAt?: Date;
  status?: string;
  mailerIdentifier?: string;
  direction?: "incoming" | "outgoing";
};

// saveEmailMessage stores one email and upserts retries by their stable content fingerprint.
export async function saveEmailMessage(input: SaveEmailMessageInput) {
  const receivedAt = input.receivedAt ?? new Date();
  const body = (await renderInboundMailBody(input.body)).html;
  const normalizedInput = { ...input, body };
  const mailerIdentifier = input.mailerIdentifier ?? createMessageFingerprint(normalizedInput, receivedAt);
  const data = {
    emailId: input.emailId ?? null,
    subject: input.subject || "No Subject",
    body,
    attachments: input.attachments ?? [],
    senderMeta: input.senderMeta,
    recipientMeta: input.recipientMeta,
    meta: input.meta ?? {},
    status: normalizeEmailMessageStatus(input.status),
    receivedAt,
    direction: input.direction ?? "incoming",
  };

  return prisma.emailMessage.upsert({
    where: { mailerIdentifier },
    create: { ...data, mailerIdentifier },
    update: data,
  });
}

// normalizeEmailMessageStatus maps upstream read states to the database enum.
export function normalizeEmailMessageStatus(status: unknown): "opened" | "unopened" {
  if (typeof status !== "string") return "unopened";

  return ["read", "opened", "seen"].includes(status.trim().toLowerCase())
    ? "opened"
    : "unopened";
}

// createMessageFingerprint produces a stable key shared by live fetches and inbound delivery retries.
function createMessageFingerprint(input: SaveEmailMessageInput, receivedAt: Date) {
  const source = JSON.stringify({
    receivedAt: receivedAt.toISOString(),
    subject: input.subject.trim(),
    body: input.body,
    attachments: input.attachments ?? [],
    senderMeta: input.senderMeta,
    recipientMeta: input.recipientMeta,
    meta: input.meta ?? {},
  });

  return createHash("sha256").update(source).digest("hex");
}
