'use server';

import { z } from 'zod';
import nodemailer from 'nodemailer';
import { addMail } from '@/services/mail';

const sendEmailSchema = z.object({
  to: z.string().email(),
  subject: z.string(),
  body: z.string(),
});

export async function sendEmail(input: z.infer<typeof sendEmailSchema>) {
  const fromEmail = process.env.SMTP_FROM_EMAIL;

  if (!fromEmail) {
    return { success: false, error: "SMTP_FROM_EMAIL environment variable is not set." };
  }
  
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT || '587', 10),
    secure: (process.env.SMTP_PORT || '587') === '465', // true for 465, false for other ports
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASSWORD,
    },
  });

  try {
    await transporter.sendMail({
      from: fromEmail,
      to: input.to,
      subject: input.subject,
      html: input.body.replace(/\n/g, '<br>'),
      text: input.body,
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
