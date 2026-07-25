"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import {
  createSmtpAccount,
  regenerateSmtpPassphrase,
} from "@/services/smtp-auth";

export type SmtpCredentialState = {
  passphrase?: string;
  error?: string;
};

const createSmtpAccountSchema = z.object({
  accountId: z.string().trim().min(1, "Account is required."),
  mailboxId: z.string().trim().min(1, "Mailbox is required."),
  expiresOn: z.string().trim().optional(),
});

export async function createSmtpAccountAction(
  _previousState: SmtpCredentialState,
  formData: FormData,
): Promise<SmtpCredentialState> {
  const parsed = createSmtpAccountSchema.safeParse(Object.fromEntries(formData));

  if (!parsed.success) {
    return {
      error: parsed.error.issues[0]?.message || "Invalid SMTP authentication input.",
    };
  }

  const expiresOn = parsed.data.expiresOn
    ? new Date(`${parsed.data.expiresOn}T23:59:59.999Z`)
    : null;

  const result = await createSmtpAccount({
    accountId: parsed.data.accountId,
    mailboxId: parsed.data.mailboxId,
    expiresOn,
  });

  revalidatePath("/settings/auth");
  revalidatePath("/settings/security");

  return {
    passphrase: result.passphrase,
  };
}

export async function regenerateSmtpPassphraseAction(
  _previousState: SmtpCredentialState,
  formData: FormData,
): Promise<SmtpCredentialState> {
  const smtpAccountId = z.string().trim().min(1).parse(formData.get("smtpAccountId"));
  const result = await regenerateSmtpPassphrase(smtpAccountId);

  revalidatePath("/settings/auth");
  revalidatePath("/settings/security");

  return {
    passphrase: result.passphrase,
  };
}
