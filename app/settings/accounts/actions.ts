"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import {
  createAccount,
  createMailbox,
} from "@/services/account-settings";

const accountSchema = z.object({
  connectionId: z.string().trim().min(1, "Connection ID is required."),
  neupid: z.string().trim().min(1, "Neup ID is required."),
  displayName: z.string().trim().min(1, "Display name is required."),
  displayImage: z.string().trim().optional(),
  status: z.string().trim().min(1, "Status is required."),
});

const mailboxSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
});

export async function createAccountAction(formData: FormData) {
  const input = accountSchema.parse(Object.fromEntries(formData));

  await createAccount({
    ...input,
    displayImage: input.displayImage || null,
  });

  revalidatePath("/settings/accounts");
}

export async function createMailboxAction(formData: FormData) {
  const input = mailboxSchema.parse(Object.fromEntries(formData));

  await createMailbox(input);

  revalidatePath("/settings/accounts");
  revalidatePath("/");
}
