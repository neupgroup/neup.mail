'use server';

import { z } from 'zod';
import { Resend } from 'resend';
import { addMail } from '@/services/mail';

const sendEmailSchema = z.object({
  to: z.string().email(),
  subject: z.string(),
  body: z.string(),
});

export async function sendEmail(input: z.infer<typeof sendEmailSchema>) {
  const resend = new Resend(process.env.RESEND_API_KEY);
  const fromEmail = process.env.FROM_EMAIL;

  if (!fromEmail) {
    return { success: false, error: "FROM_EMAIL environment variable is not set." };
  }

  try {
    await resend.emails.send({
      from: fromEmail,
      to: input.to,
      subject: input.subject,
      html: input.body.replace(/\n/g, '<br>'),
    });

    await addMail({
        name: `to: ${input.to}`,
        email: input.to,
        subject: input.subject,
        text: input.body.substring(0, 100),
        body: input.body,
        labels: ["sent"],
    });

    return { success: true };
  } catch (error) {
    console.error("Error sending email:", error);
    if (error instanceof Error) {
        return { success: false, error: error.message };
    }
    return { success: false, error: "An unknown error occurred." };
  }
}
