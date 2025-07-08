import { collection, getDocs, addDoc, serverTimestamp, Timestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { Account, Mail } from '@/lib/types';

export async function getAccounts(): Promise<Account[]> {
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
