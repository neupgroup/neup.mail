"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

import { prisma } from "@neup/core/database/prisma";

const basePath = process.env.NEXT_PUBLIC_APP_BASEPATH ?? '';

const identitySchema = z.object({
  name: z.string().trim().min(1, "Enter a name."),
  email: z.string().trim().min(3, "Enter an email match pattern.").refine(isValidEmailPattern, "Use an exact email or [local-part regex]@domain.com."),
  image: z.string().trim().url("Enter a valid image URL.").or(z.literal("")).optional(),
  organizationId: z.string().uuid().or(z.literal("")),
});

// isValidEmailPattern accepts an exact email or a bracketed local-part regex.
function isValidEmailPattern(value: string): boolean {
  const atIndex = value.lastIndexOf("@");
  if (atIndex <= 0 || atIndex === value.length - 1 || value.indexOf("@") !== atIndex) return false;

  const localPart = value.slice(0, atIndex);
  const domain = value.slice(atIndex + 1);
  if (!/^(?=.{1,253}$)(?:[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?\.)+[a-z]{2,63}$/i.test(domain)) return false;

  if (localPart.startsWith("[") && localPart.endsWith("]")) {
    try {
      new RegExp(`^(?:${localPart.slice(1, -1)})$`, "i");
      return localPart.length > 2;
    } catch {
      return false;
    }
  }

  return /^[a-z\d.!#$%&'*+/=?^_`{|}~-]+$/i.test(localPart);
}

// readIdentityForm validates and normalizes the submitted identity fields.
function readIdentityForm(formData: FormData) {
  return identitySchema.parse(Object.fromEntries(formData));
}

// createIdentityAction stores an identity and opens its detail page.
export async function createIdentityAction(formData: FormData) {
  const input = readIdentityForm(formData);
  const identity = await prisma.identity.create({
    data: {
      name: input.name,
      email: input.email,
      image: input.image || null,
      organizationId: input.organizationId || null,
    },
  });

  revalidateIdentityPages();
  redirect(`${basePath}/manage/identities/${identity.id}`);
}

// updateIdentityAction updates an existing identity by its UUID.
export async function updateIdentityAction(id: string, formData: FormData) {
  const input = readIdentityForm(formData);
  await prisma.identity.update({
    where: { id },
    data: {
      name: input.name,
      email: input.email,
      image: input.image || null,
      organizationId: input.organizationId || null,
    },
  });

  revalidateIdentityPages();
  redirect(`${basePath}/manage/identities/${id}`);
}

// revalidateIdentityPages refreshes the list and detail views after a save.
function revalidateIdentityPages() {
  revalidatePath("/manage/identities");
}
