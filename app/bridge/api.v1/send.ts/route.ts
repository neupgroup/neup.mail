import { z } from "zod";

import { sendMail } from "@/services/mail";

const sendSchema = z.object({
  to: z.union([z.string().trim().email(), z.array(z.string().trim().email()).min(1)]),
  subject: z.string().trim().min(1, "subject is required."),
  body: z.string().min(1, "body is required."),
});

export async function POST(request: Request) {
  const parsed = await parseJsonRequest(request);
  if (!parsed.success) {
    return Response.json({ error: parsed.error }, { status: parsed.status });
  }

  const recipients = Array.isArray(parsed.data.to) ? parsed.data.to : [parsed.data.to];

  try {
    await Promise.all(
      recipients.map((recipient) =>
        sendMail({
          to: recipient,
          subject: parsed.data.subject,
          body: parsed.data.body,
        }),
      ),
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Mailer failed to send email.";
    const status = message.includes("SMTP_ENDPOINT") || message.includes("SMTP_HOST") || message.includes("SMTP_USERNAME") || message.includes("SMTP_PASSWORD")
      ? 503
      : message.includes("Sign in before sending")
        ? 401
        : 502;

    return Response.json({ error: message }, { status });
  }

  return Response.json({ status: "queued", recipients }, { status: 202 });
}

async function parseJsonRequest(request: Request) {
  try {
    const body = await request.json();
    const parsed = sendSchema.safeParse(body);
    if (!parsed.success) {
      return {
        success: false as const,
        status: 400,
        error: parsed.error.issues[0]?.message ?? "Invalid request body.",
      };
    }

    return {
      success: true as const,
      data: parsed.data,
    };
  } catch {
    return {
      success: false as const,
      status: 400,
      error: "invalid_json",
    };
  }
}
