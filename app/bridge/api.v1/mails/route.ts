import { z } from "zod";

import { getInboxMails, sendMail } from "@/services/mail";

const sendMailSchema = z.object({
  to: z.union([z.string().trim().email(), z.array(z.string().trim().email()).min(1)]),
  subject: z.string().trim().min(1, "subject is required."),
  body: z.string().min(1, "body is required."),
});

// GET /bridge/api.v1/mails returns stored inbox items for provider clients.
export async function GET() {
  try {
    const mails = await getInboxMails();
    return Response.json({ status: "success", result: mails });
  } catch (error) {
    console.error("Failed to load inbox for API client:", error);
    return Response.json(
      { status: "failure", error: { code: "inboxloadfailed", description: "Inbox could not be loaded." } },
      { status: 503 },
    );
  }
}

// POST /bridge/api.v1/mails forwards a provider message through the Neup Mail send service.
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { status: "failure", error: { code: "invalidjson", description: "Request body must be valid JSON." } },
      { status: 400 },
    );
  }

  const parsed = sendMailSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      { status: "failure", error: { code: "invalidmail", description: parsed.error.issues[0]?.message ?? "Invalid email." } },
      { status: 400 },
    );
  }

  const recipients = Array.isArray(parsed.data.to) ? parsed.data.to : [parsed.data.to];
  try {
    await Promise.all(recipients.map((to) => sendMail({ to, subject: parsed.data.subject, body: parsed.data.body })));
    return Response.json({ status: "success", result: { queued: true, recipients } }, { status: 202 });
  } catch (error) {
    console.error("Provider API could not send mail:", error);
    const description = error instanceof Error ? error.message : "Email could not be queued for sending.";
    const status = description.includes("Sign in before sending") ? 401 : 502;
    return Response.json(
      { status: "failure", error: { code: "sendfailed", description } },
      { status },
    );
  }
}
