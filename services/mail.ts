import { prisma } from '@neup/core/database/prisma';
import { cookies } from "next/headers";
import { getOrCreateActiveAccount } from "@/services/account-settings";
import { findIdentityForEmail } from "@/services/identity-matcher";
import { normalizeEmailMessageStatus, saveEmailMessage } from "@/services/mailer/email-messages";
import { logCanceledMail, logSentMail } from "@/services/mailer/log";
import { sendSmtpMail } from "@/services/mailer/smtp";
import { renderInboundMailBody } from "@/lib/inbound-mail";
import { getSpamAssessment, type SpamAssessment } from "@/lib/spam-likeliness";

const mailerBaseUrl = (process.env.MAILER_BASE_URL ?? "https://neupgroup.com/mail").replace(/\/+$/, "");
const mailerEmailsPath = "/bridge/api.v1/mailer/mails";
const mailerApiToken = process.env.MAILER_API_TOKEN;

type Account = {
  name: string;
  email: string;
  icon: string;
};

type Mail = {
  id: string;
  name: string;
  email: string;
  subject: string;
  text: string;
  date: string;
  read: boolean;
  labels: string[];
  body: string;
  attachments: unknown[];
  recipients: string[];
  summary?: string | null;
  spam?: SpamAssessment | null;
  direction?: "incoming" | "outgoing";
  folder?: "drafts" | "unaccepted";
  unacceptedDisposition?: "quarrantine" | "reject";
  unacceptedReason?: string;
  meta?: unknown;
  senderImage?: string | null;
};

export type MailDetail = Mail & { rawBody: string };

// getLegacyMailDirection maps historical mailbody folder values to current directions.
function getLegacyMailDirection(mail: { direction: string; folder: string }): "incoming" | "outgoing" {
  return mail.folder === "sent" || mail.direction === "sent" || mail.direction === "outgoing" ? "outgoing" : "incoming";
}

type MailerMessage = {
  id: string;
  from: string;
  envelopeFrom?: string;
  to: string[];
  headers?: Record<string, string[]>;
  subject: string;
  body: string;
  receivedAt: string;
  status: string;
  disposition?: "accept" | "quarrantine" | "reject" | "defer";
  attachments?: unknown[];
};

type MailerEmailResponse = {
  status: boolean;
  result?: MailerMessage[];
};

type MailerDeleteResponse = {
  status: boolean;
};

type SendMailInput = {
  to: string;
  subject: string;
  body: string;
};

function mailerHeaders(): HeadersInit {
  const headers: HeadersInit = {
    Accept: "application/json",
  };

  if (mailerApiToken) {
    headers.Authorization = `Bearer ${mailerApiToken}`;
  }

  return headers;
}

async function fetchMailsFromMailer(): Promise<Mail[]> {
  const result = await fetchPendingMailsFromMailer();
  return result.mails;
}

// fetchPendingMailsFromMailer returns pending emails and connection details for management views.
export async function fetchPendingMailsFromMailer(): Promise<{
  mails: Mail[];
  fetchedAt: string;
  ok: boolean;
  statusCode: number | null;
  error: string | null;
}> {
  const fetchedAt = new Date().toISOString();
  if (!mailerBaseUrl) {
    return { mails: [], fetchedAt, ok: false, statusCode: null, error: "Mailer URL is not configured." };
  }

  try {
    const response = await fetch(`${mailerBaseUrl}${mailerEmailsPath}`, {
      headers: mailerHeaders(),
      cache: "no-store",
    });

    if (!response.ok) {
      return {
        mails: [],
        fetchedAt,
        ok: false,
        statusCode: response.status,
        error: "Mailer is temporarily unavailable.",
      };
    }

    const payload = (await response.json()) as MailerEmailResponse;
    if (!payload.status || !Array.isArray(payload.result)) {
      return {
        mails: [],
        fetchedAt,
        ok: false,
        statusCode: response.status,
        error: "Mailer response could not be read.",
      };
    }

    try {
      for (const message of payload.result) {
        await savePendingMailerMessage(message);
        await deleteMailerEmail(message.id);
      }
    } catch {
      return {
        mails: [],
        fetchedAt,
        ok: false,
        statusCode: response.status,
        error: "Fetched emails could not be saved.",
      };
    }

    const mappedMails = await Promise.all(payload.result.map(mapMailerMessage));

    return {
      mails: mappedMails,
      fetchedAt,
      ok: true,
      statusCode: response.status,
      error: null,
    };
  } catch {
    return {
      mails: [],
      fetchedAt,
      ok: false,
      statusCode: null,
      error: "Mailer is temporarily unavailable.",
    };
  }
}

// savePendingMailerMessage persists one mailer message with an idempotency key.
async function savePendingMailerMessage(message: MailerMessage) {
  const sentAt = new Date(message.receivedAt);
  const returnPath = findHeader(message.headers, "return-path");
  return saveEmailMessage({
    subject: message.subject || "No Subject",
    body: message.body || "",
    attachments: [],
    senderMeta: { address: message.from },
    recipientMeta: { addresses: message.to },
    meta: {
      source: "smtp",
      disposition: message.disposition ?? "accept",
      headers: message.headers ?? {},
      smtpEnvelope: { from: message.envelopeFrom ?? "", to: message.to },
      ...(returnPath ? { returnPath } : {}),
    },
    receivedAt: Number.isNaN(sentAt.getTime()) ? new Date() : sentAt,
    status: message.status,
    mailerIdentifier: message.id,
    direction: "incoming",
  });
}

// deleteMailerEmail removes an upstream queue item after its database save succeeds.
async function deleteMailerEmail(identifier: string): Promise<void> {
  const response = await fetch(
    `${mailerBaseUrl}${mailerEmailsPath}/${encodeURIComponent(identifier)}`,
    { method: "DELETE", headers: mailerHeaders(), cache: "no-store" },
  );
  if (!response.ok) throw new Error("Fetched email could not be removed from the mailer queue.");
  const payload = (await response.json()) as MailerDeleteResponse;
  if (!payload.status) throw new Error("Mailer did not confirm email deletion.");
}

// fetchMailerEmail loads one pending message by its mailer identifier.
export async function fetchMailerEmail(identifier: string): Promise<MailerMessage | null> {
  if (!mailerBaseUrl) {
    return null;
  }

  try {
    const response = await fetch(
      `${mailerBaseUrl}${mailerEmailsPath}/${encodeURIComponent(identifier)}`,
      {
        headers: mailerHeaders(),
        cache: "no-store",
      },
    );

    if (response.status === 404) {
      return null;
    }

    if (!response.ok) {
      return null;
    }

    const payload = (await response.json()) as {
      status: boolean;
      result?: MailerMessage;
    };
    if (!payload.status || !payload.result) {
      return null;
    }

    try {
      await savePendingMailerMessage(payload.result);
      await deleteMailerEmail(payload.result.id);
    } catch {
      return null;
    }

    return payload.result;
  } catch {
    return null;
  }
}

async function mapMailerMessage(message: MailerMessage): Promise<Mail> {
  const from = parseMailerFrom(message.from);
  const body = await renderInboundMailBody(message.body || "");
  const returnPath = findHeader(message.headers, "return-path");

  return {
    id: message.id,
    name: from.name,
    email: from.email,
    subject: message.subject || "No Subject",
    text: body.text,
    body: body.html,
    date: message.receivedAt || new Date().toISOString(),
    read: normalizeEmailMessageStatus(message.status) === "opened",
    labels: ["pending"],
    attachments: message.attachments ?? [],
    recipients: message.to ?? [],
    meta: {
      source: "smtp",
      disposition: message.disposition ?? "accept",
      headers: message.headers ?? {},
      smtpEnvelope: { from: message.envelopeFrom ?? "", to: message.to ?? [] },
      ...(returnPath ? { returnPath } : {}),
    },
    senderImage: null,
  };
}

// findHeader returns the first matching message header regardless of its casing.
function findHeader(headers: Record<string, string[]> | undefined, name: string): string | undefined {
  const entry = Object.entries(headers ?? {}).find(([headerName]) => headerName.toLowerCase() === name);
  return entry?.[1][0];
}

function parseMailerFrom(from: string) {
  const match = from.match(/^(.*)<([^>]+)>$/);
  if (!match) {
    return {
      name: from || "No Sender",
      email: from || "no-sender@example.com",
    };
  }

  return {
    name: match[1].trim().replace(/^"|"$/g, "") || match[2].trim(),
    email: match[2].trim(),
  };
}

export async function getAccounts(): Promise<Account[]> {
  const mailboxes = await prisma.mailbox.findMany({
    orderBy: {
      createdOn: "asc",
    },
  });

  return mailboxes.map((mailbox) => ({
    name: mailbox.email,
    email: mailbox.email,
    icon: "",
  }));
}

export async function getMails(): Promise<Mail[]> {
  await fetchMailsFromMailer();
  const authToken = (await cookies()).get("auth")?.value;
  const activeAccount = await getOrCreateActiveAccount(authToken);

  const [mailBodies, emailMessages, identities, draftMessages, unacceptedMessages] = await Promise.all([
    prisma.mailBody.findMany({
      include: { mailbox: true },
      orderBy: { doneOn: "desc" },
    }),
    prisma.emailMessage.findMany({ orderBy: { receivedAt: "desc" } }),
    prisma.identity.findMany({ select: { email: true, name: true, image: true } }),
    activeAccount
      ? prisma.draftEmailMessage.findMany({ where: { accountId: activeAccount.id } })
      : Promise.resolve([]),
    prisma.emailMessageUnaccepted.findMany({ orderBy: { id: "desc" } }),
  ]);

  const legacyMails = await Promise.all(mailBodies.map(async (mail) => {
    const labels = mail.tags
      .map((tag) => parseTagName(tag))
      .filter((tag): tag is string => Boolean(tag));
    const body = await renderInboundMailBody(mail.body);

    return {
      id: mail.id,
      name: mail.mailbox.email,
      email: mail.mailbox.email,
      subject: mail.subject || "No Subject",
      text: body.text,
      body: body.html,
      date: (mail.doneOn ?? new Date()).toISOString(),
      read: normalizeEmailMessageStatus(mail.status) === "opened",
      labels,
      attachments: mail.attachments,
      recipients: getRecipientsFromTags(mail.tags),
      direction: getLegacyMailDirection(mail),
      senderImage: null,
    };
  }));

  const savedEmails = await Promise.all(emailMessages.map(async (email) => {
    const sender = readMetadataAddress(email.senderMeta);
    const body = await renderInboundMailBody(email.body);

    return {
      id: email.id,
      name: sender.name,
      email: sender.email,
      subject: email.subject || "No Subject",
      text: body.text,
      body: body.html,
      date: email.receivedAt.toISOString(),
      read: email.status === "opened",
      labels: [],
      attachments: email.attachments,
      recipients: readMetadataAddresses(email.recipientMeta),
      summary: email.summary,
      spam: getSpamAssessment(email.spamScore, email.truthfulScore),
      direction: email.direction,
      meta: email.meta,
      senderImage: readMetadataImage(email.senderMeta),
    };
  }));

  const drafts = await Promise.all(draftMessages.map(async (draft) => {
    const body = await renderInboundMailBody(draft.body);
    return {
      id: draft.id,
      name: draft.fromAddress,
      email: draft.fromAddress,
      subject: draft.subject || "No Subject",
      text: body.text,
      body: body.html,
      date: new Date().toISOString(),
      read: false,
      labels: ["draft"],
      attachments: Array.isArray(draft.attachments) ? draft.attachments : [],
      recipients: draft.to,
      direction: "outgoing" as const,
      folder: "drafts" as const,
      meta: { toCc: draft.toCc, toBcc: draft.toBcc, replyTo: draft.replyTo },
      senderImage: null,
    };
  }));

  const unacceptedMails = await Promise.all(unacceptedMessages.map(async (message) => {
    const body = await renderInboundMailBody(message.body);
    return {
      id: message.id,
      name: message.fromAddress,
      email: message.fromAddress,
      subject: message.summary || "Unaccepted email",
      text: body.text,
      body: body.html,
      date: message.receivedAt.toISOString(),
      read: true,
      labels: ["unaccepted", message.disposition === "reject" ? "rejected" : "quarantined"],
      attachments: [],
      recipients: message.to,
      direction: "incoming" as const,
      folder: "unaccepted" as const,
      unacceptedDisposition: message.disposition,
      unacceptedReason: message.reason,
      senderImage: null,
    };
  }));

  return [...legacyMails, ...savedEmails, ...drafts, ...unacceptedMails].map((mail) => applyIdentity(mail, identities)).sort(
    (first, second) => Date.parse(second.date) - Date.parse(first.date),
  );
}

// getInboxMails returns stored inbox messages without requesting another sync from the mailer.
export async function getInboxMails(): Promise<Mail[]> {
  const [mailBodies, emailMessages, identities] = await Promise.all([
    prisma.mailBody.findMany({
      where: { folder: "inbox" },
      include: { mailbox: true },
      orderBy: { doneOn: "desc" },
    }),
    prisma.emailMessage.findMany({ where: { direction: "incoming" }, orderBy: { receivedAt: "desc" } }),
    prisma.identity.findMany({ select: { email: true, name: true, image: true } }),
  ]);

  const legacyMails = await Promise.all(mailBodies.map(async (mail) => {
    const body = await renderInboundMailBody(mail.body);
    return {
      id: mail.id,
      name: mail.mailbox.email,
      email: mail.mailbox.email,
      subject: mail.subject || "No Subject",
      text: body.text,
      body: body.html,
      date: (mail.doneOn ?? new Date()).toISOString(),
      read: normalizeEmailMessageStatus(mail.status) === "opened",
      labels: mail.tags.map(parseTagName).filter((tag): tag is string => Boolean(tag)),
      attachments: mail.attachments,
      recipients: getRecipientsFromTags(mail.tags),
      direction: getLegacyMailDirection(mail),
      senderImage: null,
    };
  }));

  const inboxEmails = emailMessages.filter((email) => {
    const metadata = email.meta;
    return !metadata || typeof metadata !== "object" || Array.isArray(metadata) || !("disposition" in metadata) || metadata.disposition !== "quarrantine";
  });
  const savedEmails = await Promise.all(inboxEmails.map(async (email) => {
    const sender = readMetadataAddress(email.senderMeta);
    const body = await renderInboundMailBody(email.body);
    return {
      id: email.id,
      name: sender.name,
      email: sender.email,
      subject: email.subject || "No Subject",
      text: body.text,
      body: body.html,
      date: email.receivedAt.toISOString(),
      read: email.status === "opened",
      labels: [],
      attachments: email.attachments,
      recipients: readMetadataAddresses(email.recipientMeta),
      summary: email.summary,
      spam: getSpamAssessment(email.spamScore, email.truthfulScore),
      direction: email.direction,
      meta: email.meta,
      senderImage: readMetadataImage(email.senderMeta),
    };
  }));

  return [...legacyMails, ...savedEmails]
    .map((mail) => applyIdentity(mail, identities))
    .sort((first, second) => Date.parse(second.date) - Date.parse(first.date));
}

// getSenderProfile summarizes messages received from one email address.
export async function getSenderProfile(address: string) {
  const normalizedAddress = address.trim().toLowerCase();
  const messages = (await getInboxMails())
    .filter((mail) => mail.email.toLowerCase() === normalizedAddress)
    .sort((first, second) => Date.parse(second.date) - Date.parse(first.date));

  const topicCounts = new Map<string, number>();
  for (const message of messages) {
    for (const topic of extractSubjectTopics(message.subject)) {
      topicCounts.set(topic, (topicCounts.get(topic) ?? 0) + 1);
    }
  }

  const firstMessage = messages[0];
  return {
    address: normalizedAddress,
    name: firstMessage?.name ?? normalizedAddress,
    senderImage: firstMessage?.senderImage ?? null,
    receivedCount: messages.length,
    latestDate: firstMessage?.date ?? null,
    topics: [...topicCounts.entries()]
      .sort((first, second) => second[1] - first[1])
      .slice(0, 5)
      .map(([topic, count]) => ({ topic, count })),
    recentMessages: messages.slice(0, 10).map(({ id, subject, date }) => ({ id, subject, date })),
  };
}

// extractSubjectTopics returns useful repeated words from a message subject.
function extractSubjectTopics(subject: string) {
  const ignoredWords = new Set(["about", "after", "again", "from", "have", "hello", "regarding", "reply", "re", "the", "this", "with", "your"]);
  return [...new Set(subject.toLowerCase().match(/[a-z0-9]{3,}/g) ?? [])]
    .filter((word) => !ignoredWords.has(word));
}

// getMailById returns one stored message with its MIME-rendered body and raw source.
export async function getMailById(id: string): Promise<MailDetail | null> {
  const [legacyMail, savedEmail, unacceptedEmail, identities] = await Promise.all([
    prisma.mailBody.findUnique({ where: { id }, include: { mailbox: true } }),
    prisma.emailMessage.findUnique({ where: { id } }),
    prisma.emailMessageUnaccepted.findUnique({ where: { id } }),
    prisma.identity.findMany({ select: { email: true, name: true, image: true } }),
  ]);

  if (legacyMail) {
    const body = await renderInboundMailBody(legacyMail.body);
    const labels = legacyMail.tags.map(parseTagName).filter((tag): tag is string => Boolean(tag));
    return applyIdentity({
      id: legacyMail.id,
      name: legacyMail.mailbox.email,
      email: legacyMail.mailbox.email,
      subject: legacyMail.subject || "No Subject",
      text: body.text,
      body: body.html,
      rawBody: legacyMail.body,
      date: (legacyMail.doneOn ?? new Date()).toISOString(),
      read: normalizeEmailMessageStatus(legacyMail.status) === "opened",
      labels,
      attachments: legacyMail.attachments,
      recipients: getRecipientsFromTags(legacyMail.tags),
      senderImage: null,
    }, identities);
  }

  if (!savedEmail && unacceptedEmail) {
    const body = await renderInboundMailBody(unacceptedEmail.body);
    return applyIdentity({
      id: unacceptedEmail.id,
      name: unacceptedEmail.fromAddress,
      email: unacceptedEmail.fromAddress,
      subject: unacceptedEmail.summary || "Unaccepted email",
      text: body.text,
      body: body.html,
      rawBody: unacceptedEmail.body,
      date: unacceptedEmail.receivedAt.toISOString(),
      read: true,
      labels: ["unaccepted", unacceptedEmail.disposition === "reject" ? "rejected" : "quarantined"],
      attachments: [],
      recipients: unacceptedEmail.to,
      direction: "incoming" as const,
      folder: "unaccepted" as const,
      unacceptedDisposition: unacceptedEmail.disposition,
      unacceptedReason: unacceptedEmail.reason,
      senderImage: null,
    }, identities);
  }

  if (!savedEmail) return null;
  const sender = readMetadataAddress(savedEmail.senderMeta);
  const body = await renderInboundMailBody(savedEmail.body);
  return applyIdentity({
    id: savedEmail.id,
    name: sender.name,
    email: sender.email,
    subject: savedEmail.subject || "No Subject",
    text: body.text,
    body: body.html,
    rawBody: savedEmail.body,
    date: savedEmail.receivedAt.toISOString(),
    read: savedEmail.status === "opened",
    labels: [],
    attachments: savedEmail.attachments,
    recipients: readMetadataAddresses(savedEmail.recipientMeta),
    summary: savedEmail.summary,
    spam: getSpamAssessment(savedEmail.spamScore, savedEmail.truthfulScore),
    direction: savedEmail.direction,
    meta: savedEmail.meta,
    senderImage: readMetadataImage(savedEmail.senderMeta),
  }, identities);
}

// applyIdentity replaces the sender label and image when a stored pattern matches.
function applyIdentity<T extends { name: string; email: string; senderImage?: string | null }>(mail: T, identities: { email: string; name: string; image: string | null }[]): T {
  const identity = findIdentityForEmail(mail.email, identities);
  if (!identity) return mail;
  return { ...mail, name: identity.name, senderImage: identity.image ?? mail.senderImage };
}

// readMetadataAddress extracts display and address values from a JSON sender object.
function readMetadataAddress(metadata: unknown) {
  if (metadata && typeof metadata === "object" && "address" in metadata) {
    const address = (metadata as { address?: unknown }).address;
    if (typeof address === "string") {
      const parsed = parseMailerFrom(address);
      return { name: parsed.name || parsed.email, email: parsed.email };
    }
  }

  return { name: "Unknown Sender", email: "unknown@example.com" };
}

// readMetadataAddresses extracts recipient addresses from stored recipient metadata.
function readMetadataAddresses(metadata: unknown): string[] {
  if (!metadata || typeof metadata !== "object" || !("addresses" in metadata)) return [];
  const addresses = (metadata as { addresses?: unknown }).addresses;
  return Array.isArray(addresses) ? addresses.filter((address): address is string => typeof address === "string") : [];
}

// readMetadataImage extracts a sender avatar URL when the mail source provides one.
function readMetadataImage(metadata: unknown): string | null {
  if (!metadata || typeof metadata !== "object") return null;
  const record = metadata as Record<string, unknown>;
  for (const key of ["image", "avatar", "photo", "imageUrl", "avatarUrl"]) {
    const value = record[key];
    if (typeof value === "string" && /^https:\/\//i.test(value)) return value;
  }
  return null;
}

// getRecipientsFromTags reads recipient values from legacy mailbox tags.
function getRecipientsFromTags(tags: unknown[]): string[] {
  const recipientTag = tags.find((tag) => tag && typeof tag === "object" && "name" in tag && (tag as { name?: unknown }).name === "to");
  if (!recipientTag || typeof recipientTag !== "object" || !("value" in recipientTag)) return [];
  const value = (recipientTag as { value?: unknown }).value;
  if (typeof value === "string") return [value];
  return Array.isArray(value) ? value.filter((address): address is string => typeof address === "string") : [];
}

export async function searchMails(query: string): Promise<Mail[]> {
  const normalizedQuery = query.trim().toLowerCase();
  if (!normalizedQuery) {
    return [];
  }

  const mails = await getMails();

  return mails.filter((mail) => {
    const searchableText = [
      mail.name,
      mail.email,
      mail.subject,
      mail.text,
      mail.body,
      ...mail.labels,
    ]
      .join(" ")
      .toLowerCase();

    return searchableText.includes(normalizedQuery);
  });
}

function parseTagName(tag: unknown): string | null {
  if (typeof tag === "string") {
    return tag;
  }

  if (tag && typeof tag === "object" && "name" in tag) {
    const name = (tag as { name?: unknown }).name;
    return typeof name === "string" ? name : null;
  }

  return null;
}

export async function sendMail(input: SendMailInput): Promise<void> {
  const body = input.body;
  let mailboxEmail = "";

  try {
    mailboxEmail = await getLoggedInSenderAddress();
    const sent = await sendSmtpMail({
      from: mailboxEmail,
      to: input.to,
      subject: input.subject,
      text: body,
      html: body.replace(/\n/g, "<br>"),
    });
    try {
      await logSentMail({
        mailboxEmail: sent.from,
        from: sent.from,
        to: [input.to],
        subject: input.subject,
        body,
        sentAt: new Date(),
        status: "sent",
      });
    } catch (error) {
      console.error("Email sent but could not be recorded:", error);
    }
  } catch (error) {
    if (mailboxEmail) {
      try {
        await logCanceledMail({
          mailboxEmail,
          subject: input.subject,
          body,
          reason: error instanceof Error ? error.message : "SMTP delivery failed",
          canceledAt: new Date(),
          status: "cancelled",
        });
      } catch (logError) {
        console.error("Failed SMTP delivery could not be recorded:", logError);
      }
    }
    throw error;
  }
}

// getLoggedInSenderAddress maps the authenticated Neupid to its Neup Mail address.
async function getLoggedInSenderAddress(): Promise<string> {
  const authToken = (await cookies()).get("auth")?.value;
  const account = await getOrCreateActiveAccount(authToken);
  if (!account) throw new Error("Sign in before sending email.");

  const localPart = account.neupid.trim().replace(/^@/, "").toLowerCase();
  if (!/^[a-z0-9](?:[a-z0-9._+-]*[a-z0-9])?$/.test(localPart)) {
    throw new Error("Your Neupid cannot be used as an email address.");
  }

  return `${localPart}@neupmail.com`;
}
