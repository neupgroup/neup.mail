'use server';

import { z } from 'zod';
import { sendMail } from '@/services/mail';
import { updateMailReadStatus as updateStoredMailReadStatus } from '@/services/mail-status';

const sendEmailSchema = z.object({
  to: z.string().email(),
  subject: z.string(),
  body: z.string(),
});

export async function sendEmail(input: z.infer<typeof sendEmailSchema>) {
  try {
    await sendMail(input);
    return { success: true };
  } catch (error) {
    console.error("Error sending email:", error);
    if (error instanceof Error) {
        return { success: false, error: error.message };
    }
    return { success: false, error: "An unknown error occurred." };
  }
}

const messageStatusSchema = z.object({
  id: z.string().min(1),
  read: z.boolean(),
});

// updateMessageReadStatus persists a mailbox message's read state.
export async function updateMessageReadStatus(input: z.infer<typeof messageStatusSchema>) {
  const parsed = messageStatusSchema.safeParse(input);
  if (!parsed.success) return { success: false };

  const result = await updateStoredMailReadStatus(parsed.data.id, parsed.data.read);
  return { success: result !== null };
}
