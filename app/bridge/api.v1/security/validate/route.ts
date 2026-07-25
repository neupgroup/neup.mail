import { z } from "zod";

import {
  type ValidateSecurityFailurePayload,
  type ValidateSecuritySuccessPayload,
  validateSmtpSecurity,
} from "@/services/security/authentication/validate";

const validateSecuritySchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
  password: z.string().trim().min(1, "Password is required."),
});

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    const payload: ValidateSecurityFailurePayload = {
        valid: false,
        error: "invalid_json",
    };

    return Response.json(payload, { status: 400 });
  }

  const parsed = validateSecuritySchema.safeParse(body);
  if (!parsed.success) {
    const payload: ValidateSecurityFailurePayload = {
      valid: false,
      error: parsed.error.issues[0]?.message ?? "Invalid validation input.",
    };

    return Response.json(payload, { status: 400 });
  }

  const validation = await validateSmtpSecurity(parsed.data);
  if (!validation) {
    const payload: ValidateSecurityFailurePayload = {
      valid: false,
    };

    return Response.json(payload, { status: 401 });
  }

  const payload: ValidateSecuritySuccessPayload = {
    valid: true,
    accountId: validation.accountId,
    accountNeupid: validation.accountNeupid,
    mailboxId: validation.mailboxId,
    mailboxEmail: validation.mailboxEmail,
    smtpAccountId: validation.smtpAccountId,
  };

  return Response.json(payload, { status: 200 });
}
