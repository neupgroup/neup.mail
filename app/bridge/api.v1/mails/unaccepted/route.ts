import { logUnacceptedMail } from "@/services/mailer/log";
import { z } from "zod";

const unacceptedMailSchema = z.object({
  identifier: z.string().trim().min(1),
  disposition: z.enum(["quarrantine", "reject"]),
  summary: z.string().trim().default(""),
  body: z.string().default(""),
  from: z.string().trim().min(1),
  to: z.array(z.string().trim().min(1)),
  reason: z.string().trim().min(1).max(128),
});

// POST /bridge/api.v1/mails/unaccepted stores unaccepted mail outside user mail folders.
export async function POST(request: Request) {
  const expectedKey = process.env.MAILER_RECEIVE_PRIVATE_KEY;
  if (!expectedKey || request.headers.get("authorization") !== `Bearer ${expectedKey}`) {
    return Response.json(
      { status: "cancelled", error: { code: "unauthorized", description: "Invalid mailer credential." } },
      { status: 401 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { status: "cancelled", error: { code: "invalidjson", description: "Request body must be valid JSON." } },
      { status: 400 },
    );
  }

  const parsed = unacceptedMailSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      { status: "cancelled", error: { code: "invalidmail", description: parsed.error.issues[0]?.message ?? "Invalid email." } },
      { status: 400 },
    );
  }

  try {
    await logUnacceptedMail(parsed.data);
    return Response.json({ status: "success", result: { saved: true } }, { status: 201 });
  } catch (error) {
    console.error("Failed to persist unaccepted mail:", error);
    return Response.json(
      { status: "failure", error: { code: "persistencefailed", description: "Email could not be saved; retry delivery." } },
      { status: 503 },
    );
  }
}
