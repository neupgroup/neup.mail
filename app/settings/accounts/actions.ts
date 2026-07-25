"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { createMailbox } from "@/services/account-settings";

const mailboxSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
});

export async function createMailboxAction(formData: FormData) {
  const input = mailboxSchema.parse(Object.fromEntries(formData));

  await createMailbox(input);

  revalidatePath("/settings/accounts");
  revalidatePath("/");
}
