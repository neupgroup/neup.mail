import { prisma } from '@neup/core/database/prisma';
import { saveEmailMessage } from "@/services/mailer/email-messages";

const mailerBaseUrl = (process.env.MAILER_BASE_URL ?? "https://neupgroup.com/mail").replace(/\/+$/, "");
const mailerEmailsPath = "/bridge/api.v1/mailer/emails";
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
};

type MailerMessage = {
  id: string;
  from: string;
  to: string[];
  subject: string;
  body: string;
  receivedAt: string;
  status: string;
};

type MailerEmailResponse = {
  status: boolean;
  result?: MailerMessage[];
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

    const mappedMails = payload.result.map(mapMailerMessage);
    try {
      await Promise.all(payload.result.map(savePendingMailerMessage));
    } catch {
      return {
        mails: [],
        fetchedAt,
        ok: false,
        statusCode: response.status,
        error: "Fetched emails could not be saved.",
      };
    }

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
  const status = message.status.toLowerCase() === "read" ? "opened" : "unopened";

  return saveEmailMessage({
    subject: message.subject || "No Subject",
    body: message.body || "",
    attachments: [],
    senderMeta: { address: message.from },
    recipientMeta: { addresses: message.to },
    status,
    receivedAt: Number.isNaN(sentAt.getTime()) ? new Date() : sentAt,
  });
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
    } catch {
      return null;
    }

    return payload.result;
  } catch {
    return null;
  }
}

function mapMailerMessage(message: MailerMessage): Mail {
  const from = parseMailerFrom(message.from);

  return {
    id: message.id,
    name: from.name,
    email: from.email,
    subject: message.subject || "No Subject",
    text: message.body || "",
    body: message.body || "",
    date: message.receivedAt || new Date().toISOString(),
    read: message.status.toLowerCase() === "read",
    labels: ["pending"],
  };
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

  const [mailBodies, emailMessages] = await Promise.all([
    prisma.mailBody.findMany({
      include: { mailbox: true },
      orderBy: { doneOn: "desc" },
    }),
    prisma.emailMessage.findMany({ orderBy: { receivedAt: "desc" } }),
  ]);

  const legacyMails = mailBodies.map((mail) => {
    const labels = mail.tags
      .map((tag) => parseTagName(tag))
      .filter((tag): tag is string => Boolean(tag));

    return {
      id: mail.id,
      name: mail.mailbox.email,
      email: mail.mailbox.email,
      subject: mail.subject || "No Subject",
      text: mail.body,
      body: mail.body,
      date: (mail.doneOn ?? new Date()).toISOString(),
      read: mail.status.toLowerCase() === "read",
      labels,
    };
  });

  const savedEmails = emailMessages.map((email) => {
    const sender = readMetadataAddress(email.senderMeta);

    return {
      id: email.id,
      name: sender.name,
      email: sender.email,
      subject: email.subject || "No Subject",
      text: email.body,
      body: email.body,
      date: email.receivedAt.toISOString(),
      read: email.status === "opened",
      labels: [],
    };
  });

  return [...legacyMails, ...savedEmails].sort(
    (first, second) => Date.parse(second.date) - Date.parse(first.date),
  );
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
  if (!mailerBaseUrl) {
    throw new Error("MAILER_BASE_URL environment variable is not set.");
  }

  const response = await fetch(`${mailerBaseUrl}${mailerEmailsPath}`, {
    method: "POST",
    headers: {
      ...mailerHeaders(),
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      to: input.to,
      subject: input.subject,
      text: input.body,
      html: input.body.replace(/\n/g, "<br>"),
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(error || "Mailer failed to send email.");
  }
}
