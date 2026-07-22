import { collection, getDocs, addDoc, serverTimestamp, Timestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { Account, Mail } from '@/lib/types';
import { accounts as mockAccounts, mails as mockMails } from '@/lib/data';
import imaps from 'imap-simple';
import { simpleParser } from 'mailparser';

// A check to see if services are configured.
const isFirestoreConfigured = !!process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
// Check if IMAP is configured and not using placeholder values.
const isImapConfigured = !!process.env.IMAP_HOST &&
                         process.env.IMAP_HOST !== 'your-imap-server.com' &&
                         !!process.env.IMAP_USER &&
                         !!process.env.IMAP_PASSWORD;

async function fetchMailsFromImap(): Promise<Mail[]> {
  console.log("Attempting to fetch emails from IMAP server...");
  const config = {
    imap: {
      user: process.env.IMAP_USER!,
      password: process.env.IMAP_PASSWORD!,
      host: process.env.IMAP_HOST!,
      port: parseInt(process.env.IMAP_PORT || '993', 10),
      tls: process.env.IMAP_TLS !== 'false',
      authTimeout: 5000,
    },
  };

  try {
    const connection = await imaps.connect(config);
    await connection.openBox('INBOX');

    const searchCriteria = ['ALL'];
    const fetchOptions = { bodies: [''] };
    const messages = await connection.search(searchCriteria, fetchOptions);
    
    const mails: Mail[] = [];
    for (const item of messages) {
      const all = item.parts.find(part => part.which === '');
      if (all) {
        const parsed = await simpleParser(all.body);
        mails.push({
          id: `imap-${item.attributes.uid}`,
          name: parsed.from?.text || 'No Sender',
          email: parsed.from?.value[0]?.address || 'no-sender@example.com',
          subject: parsed.subject || 'No Subject',
          text: parsed.text || '',
          body: parsed.html || parsed.textAsHtml || '',
          date: parsed.date?.toISOString() || new Date().toISOString(),
          read: item.attributes.flags.includes('\\Seen'),
          labels: item.attributes.flags.map(f => f.replace(/^\\/, '')).filter(f => f.toLowerCase() !== 'seen'),
        });
      }
    }

    connection.end();
    return mails.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  } catch (error) {
    console.error("Failed to fetch emails via IMAP:", error);
    return []; // Return empty array on failure
  }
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
  // If IMAP is configured, use it as the primary source for emails.
  if (isImapConfigured) {
    return fetchMailsFromImap();
  }

  // If IMAP is not configured, fall back to Firestore.
  if (isFirestoreConfigured) {
    console.log("IMAP not configured. Using Firestore for mail data.");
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

export async function addMail(mail: Omit<Mail, 'id' | 'date' | 'read'>): Promise<void> {
    // If Firebase is not configured, log and do not attempt to add the document.
    if (!isFirestoreConfigured) {
      console.log("Firebase not configured. Skipping addMail.");
      return;
    }
    try {
      const mailsCollection = collection(db, 'mails');
      await addDoc(mailsCollection, {
        ...mail,
        date: serverTimestamp(),
        read: true, // Sent mail is considered read
      });
    } catch (error) {
      console.error("Error adding mail: ", error);
      throw new Error("Could not save email to database.");
    }
}
