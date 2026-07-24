import { collection, getDocs, Timestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { Account, Mail } from '@/lib/types';
import { accounts as mockAccounts, mails as mockMails } from '@/lib/data';

const isFirestoreConfigured = !!process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
const mailerBaseUrl = process.env.MAILER_BASE_URL;
const mailerApiToken = process.env.MAILER_API_TOKEN;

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
  // If Firebase is not configured, return mock data to allow the app to run.
  if (!isFirestoreConfigured) {
    console.log("Firebase not configured. Using mock accounts.");
    return mockAccounts;
  }

  try {
    const accountsCollection = collection(db, 'accounts');
    const accountSnapshot = await getDocs(accountsCollection);
    const accountsList = accountSnapshot.docs.map(doc => ({
      ...doc.data(),
    } as Account));
    return accountsList;
  } catch (error) {
    console.error("Error fetching accounts: ", error);
    return [];
  }
}

export async function getMails(): Promise<Mail[]> {
  if (mailerBaseUrl) {
    return fetchMailsFromMailer();
  }

  if (isFirestoreConfigured) {
    console.log("Mailer not configured. Using Firestore for mail data.");
    try {
      const mailsCollection = collection(db, 'mails');
      const mailSnapshot = await getDocs(mailsCollection);
      const mailList = mailSnapshot.docs.map(doc => {
        const data = doc.data();
        const date = data.date instanceof Timestamp ? data.date.toDate().toISOString() : data.date;
        return {
          id: doc.id,
          ...data,
          date,
        } as Mail;
      });
      return mailList.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    } catch (error) {
      console.error("Error fetching mails from Firestore: ", error);
      return [];
    }
  }

  // If no mail service is configured, use mock data.
  console.log("No mail service configured. Using mock mail data.");
  return mockMails;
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
