import { createHash } from "node:crypto";

import { prisma, type Prisma } from "@neup/core/database/prisma";

export type SaveEmailMessageInput = {
  emailId?: string | null;
  subject: string;
  body: string;
  attachments?: Prisma.InputJsonValue[];
  senderMeta: Prisma.InputJsonValue;
  recipientMeta: Prisma.InputJsonValue;
  status?: "opened" | "unopened";
  receivedAt?: Date;
};

// saveEmailMessage stores one email and upserts retries by their stable content fingerprint.
export async function saveEmailMessage(input: SaveEmailMessageInput) {
  const receivedAt = input.receivedAt ?? new Date();
  const mailerIdentifier = createMessageFingerprint(input, receivedAt);
  const data = {
    emailId: input.emailId ?? null,
    subject: input.subject || "No Subject",
    body: input.body,
    attachments: input.attachments ?? [],
    senderMeta: input.senderMeta,
    recipientMeta: input.recipientMeta,
    status: input.status ?? "unopened",
    receivedAt,
  };

  return prisma.emailMessage.upsert({
    where: { mailerIdentifier },
    create: { ...data, mailerIdentifier },
    update: data,
  });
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
  });

  return createHash("sha256").update(source).digest("hex");
}
