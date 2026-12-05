import { cookies } from "next/headers";
import { reviewEmail } from "@/app/actions";
import { getMailById } from "@/services/mail";
import { z } from "zod";

const reviewRequestSchema = z.object({
  subject: z.string().max(500),
  body: z.string().max(1_000_000),
  senderAddress: z.string().max(1000).optional(),
  recipientAddresses: z.array(z.string().max(1000)).max(100).optional(),
  sentAt: z.string().max(100).optional(),
});

// GET returns the saved summary, scores, and spam explanation state for an email.
export async function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  try {
    const mail = await getMailById(id);
    if (!mail) {
      return Response.json({ status: "failure", error: { code: "mailnotfound", description: "Email was not found." } }, { status: 404 });
    }
    const meta = mail.meta && typeof mail.meta === "object" ? mail.meta as Record<string, unknown> : {};
    const moreDetails = meta.moreDetails && typeof meta.moreDetails === "object" ? meta.moreDetails as Record<string, unknown> : {};
    return Response.json({
      status: "success",
      result: {
        summary: mail.summary ?? null,
        truthfulScore: mail.truthfulScore ?? null,
        spamScore: mail.spamScore ?? null,
        spamExplanationGenerated: moreDetails.spamExplanationGenerated === true,
      },
    });
  } catch (error) {
    console.error("Failed to load saved email review:", error);
    return Response.json({ status: "failure", error: { code: "reviewloadfailed", description: "Email review could not be loaded." } }, { status: 503 });
  }
}

// POST runs summary generation, scoring, and any needed spam explanation through the existing services.
export async function POST(request: Request, context: { params: Promise<{ id: string }> }) {
  const token = request.headers.get("x-auth-account")?.trim() || (await cookies()).get("auth")?.value?.trim();
  if (!token) {
    return Response.json({ status: "failure", error: { code: "unauthorized", description: "Sign in to review this email." } }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ status: "failure", error: { code: "invalidjson", description: "Request body must be valid JSON." } }, { status: 400 });
  }

  const parsed = reviewRequestSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ status: "failure", error: { code: "invalidmail", description: "Email content could not be read." } }, { status: 400 });
  }

  const { id } = await context.params;
  const result = await reviewEmail({ id, ...parsed.data }, token);
  if (!result.success) {
    const unauthorized = result.error.includes("signed in");
    return Response.json(
      { status: "failure", error: { code: unauthorized ? "unauthorized" : "reviewfailed", description: result.error } },
      { status: unauthorized ? 401 : 503 },
    );
  }
  return Response.json({ status: "success", result: {
    summary: result.summary,
    truthfulScore: result.truthfulScore,
    spamScore: result.spamScore,
    spamExplanationGenerated: result.spamExplanationGenerated,
  } });
}
