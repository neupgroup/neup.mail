"use server";

import { fetchPendingMailsFromMailer } from "@/services/mail";

// fetchMailerEmailsAction requests the latest pending emails from the Go mailer.
export async function fetchMailerEmailsAction() {
  return fetchPendingMailsFromMailer();
}
