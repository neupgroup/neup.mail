'use server';

import { z } from 'zod';
import { prisma } from '@neup/core/database/prisma';
import { sendMail } from '@/services/mail';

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

  const status = parsed.data.read ? "opened" : "unopened";
  const emailMessage = await prisma.emailMessage.updateMany({
    where: { id: parsed.data.id },
    data: { status },
  });

  if (emailMessage.count > 0) return { success: true };

  const legacyMail = await prisma.mailBody.updateMany({
    where: { id: parsed.data.id },
    data: { status: parsed.data.read ? "read" : "unread" },
  });

  return { success: legacyMail.count > 0 };
}
