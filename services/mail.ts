import { prisma } from '@neup/core/database/prisma';

const mailerBaseUrl = process.env.MAILER_BASE_URL;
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
  text: string;
  date: string;
  read: boolean;
  labels: string[];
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
  if (!mailerBaseUrl) {
    return [];
  }

  try {
    const response = await fetch(`${mailerBaseUrl}/v1/messages`, {
      headers: mailerHeaders(),
      cache: "no-store",
    });

    if (!response.ok) {
      console.error("Mailer failed to fetch messages:", response.status, await response.text());
      return [];
    }

    const messages = (await response.json()) as MailerMessage[];
    return messages.map(mapMailerMessage);
  } catch (error) {
    console.error("Failed to fetch messages from mailer:", error);
    return [];
  }
}

function mapMailerMessage(message: MailerMessage): Mail {
  const from = parseMailerFrom(message.from);

  return {
    id: message.id,
    name: from.name,
    email: from.email,
    subject: message.subject || "No Subject",
    text: message.text || "",
    body: message.text || "",
    date: message.date || new Date().toISOString(),
    read: message.read,
    labels: message.labels || [],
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
  const mails = await prisma.mailBody.findMany({
    include: {
      mailbox: true,
    },
    orderBy: {
      doneOn: "desc",
    },
  });

  return mails.map((mail) => {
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

  const response = await fetch(`${mailerBaseUrl}/v1/send`, {
    method: "POST",
    headers: {
      ...mailerHeaders(),
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      to: [input.to],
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
