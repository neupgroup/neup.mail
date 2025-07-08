import { collection, getDocs, addDoc, serverTimestamp, Timestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { Account, Mail } from '@/lib/types';
import { accounts as mockAccounts, mails as mockMails } from '@/lib/data';

// A check to see if the Firebase project ID is available in the environment variables.
const isFirestoreConfigured = !!process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;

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
  // If Firebase is not configured, return mock data.
  if (!isFirestoreConfigured) {
    console.log("Firebase not configured. Using mock mail data.");
    return mockMails;
  }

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
    console.error("Error fetching mails: ", error);
    return [];
  }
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
        read: false,
      });
    } catch (error) {
      console.error("Error adding mail: ", error);
      throw new Error("Could not save email to database.");
    }
}
