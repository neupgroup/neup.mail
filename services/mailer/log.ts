import { prisma, type Prisma } from "@neup/core/database/prisma";
import { saveEmailMessage } from "@/services/mailer/email-messages";

export type MailerLogAttachment = Prisma.InputJsonValue;
export type MailerLogTag = Prisma.InputJsonValue;

// Payload persisted for an inbound email received by the Go mailer.
// Stored in email_messages with sender and recipient metadata.
export type LogReceiveInput = {
  mailboxEmail: string;
  from: string;
  to: string[];
  subject: string;
  body: string;
  envelopeFrom?: string;
  headers?: Record<string, string[]>;
  attachments?: MailerLogAttachment[];
  tags?: MailerLogTag[];
  receivedAt?: Date | null;
  status?: string;
  disposition?: "accept" | "quarrantine" | "reject" | "defer";
};

export type LogUnacceptedMailInput = {
  identifier: string;
  disposition: "quarrantine" | "reject";
  summary: string;
  body: string;
  from: string;
  to: string[];
  reason: string;
  receivedAt?: Date;
};

// logUnacceptedMail stores quarantined and rejected messages outside inbox mail.
export async function logUnacceptedMail(input: LogUnacceptedMailInput) {
  return prisma.emailMessageUnaccepted.upsert({
    where: { identifier: input.identifier },
    create: {
      identifier: input.identifier,
      disposition: input.disposition,
      summary: input.summary,
      body: input.body,
      fromAddress: input.from,
      to: input.to,
      reason: input.reason.slice(0, 128),
      receivedAt: input.receivedAt,
    },
    update: {
      disposition: input.disposition,
      summary: input.summary,
      body: input.body,
      fromAddress: input.from,
      to: input.to,
      reason: input.reason.slice(0, 128),
      receivedAt: input.receivedAt,
    },
  });
}

// Payload persisted for an email sent through the Next.js SMTP service.
// Stored as mailbody.direction="sent" and mailbody.folder="sent".
export type LogSendInput = {
  mailboxEmail: string;
  from: string;
  to: string[];
  cc?: string[];
  bcc?: string[];
  subject: string;
  body: string;
  attachments?: MailerLogAttachment[];
  tags?: MailerLogTag[];
  sentAt?: Date | null;
  status?: string;
};

// Payload persisted when the Next.js SMTP service fails a send attempt.
// Stored as mailbody.direction="cancelled" and mailbody.folder="cancelled".
export type LogCancelInput = {
  mailboxEmail: string;
  subject?: string;
  body?: string;
  reason: string;
  attachments?: MailerLogAttachment[];
  tags?: MailerLogTag[];
  canceledAt?: Date | null;
  status?: string;
};

export async function logReceivedMail(input: LogReceiveInput) {
  const returnPath = findHeader(input.headers, "return-path");
  return saveEmailMessage({
    subject: input.subject,
    body: input.body,
    attachments: input.attachments,
    senderMeta: { address: input.from },
    recipientMeta: { addresses: input.to },
    meta: {
      source: "smtp",
      disposition: input.disposition ?? "accept",
      headers: input.headers ?? {},
      smtpEnvelope: { from: input.envelopeFrom ?? "", to: input.to },
      ...(returnPath ? { returnPath } : {}),
    },
    receivedAt: input.receivedAt ?? new Date(),
    status: input.status,
    direction: "incoming",
  });
}

// findHeader reads one message header without depending on capitalization.
function findHeader(headers: Record<string, string[]> | undefined, name: string): string | undefined {
  const entry = Object.entries(headers ?? {}).find(([headerName]) => headerName.toLowerCase() === name);
  return entry?.[1][0];
}

export async function logSentMail(input: LogSendInput) {
  return saveEmailMessage({
    subject: input.subject || "No Subject",
    body: input.body,
    attachments: input.attachments,
    senderMeta: { address: input.from },
    recipientMeta: {
      addresses: [...input.to, ...(input.cc ?? []), ...(input.bcc ?? [])],
      to: input.to,
      cc: input.cc ?? [],
      bcc: input.bcc ?? [],
    },
    meta: { source: "smtp", tags: input.tags ?? [] },
    receivedAt: input.sentAt ?? new Date(),
    status: "opened",
    direction: "outgoing",
  });
}

export async function logCanceledMail(input: LogCancelInput) {
  const mailbox = await getOrCreateMailbox(input.mailboxEmail);

  return prisma.mailBody.create({
    data: {
      owner: mailbox.id,
      subject: input.subject || "Email cancelled",
      body: input.body || input.reason,
      attachments: input.attachments ?? [],
      direction: "cancelled",
      folder: "cancelled",
      tags: [
        ...baseTags("cancelled", input.tags),
        { name: "reason", value: input.reason },
      ],
      doneOn: input.canceledAt ?? new Date(),
      status: input.status ?? "cancelled",
    },
  });
}

async function getOrCreateMailbox(email: string) {
  const normalizedEmail = email.trim().toLowerCase();
  const existingMailbox = await prisma.mailbox.findFirst({
    where: {
      email: {
        equals: normalizedEmail,
        mode: "insensitive",
      },
    },
  });

  if (existingMailbox) {
    return existingMailbox;
  }

  return prisma.mailbox.create({
    data: {
      email: normalizedEmail,
      createdOn: new Date(),
      lastChecked: null,
    },
  });
}

function baseTags(kind: string, tags: MailerLogTag[] = []): MailerLogTag[] {
  return [{ name: "mailer-log", value: kind }, ...tags];
}
