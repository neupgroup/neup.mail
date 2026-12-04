"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { prisma } from "@neup/core/database/prisma";

const organizationSchema = z.object({
  name: z.string().trim().min(1, "Enter an organization name."),
  domain: z.string().trim().transform(normalizeDomain).refine(isValidDomain, "Enter a valid domain, such as gmail.com."),
  displayImage: z.string().trim().url("Enter a valid image URL.").or(z.literal("")),
});

// normalizeDomain removes a pasted scheme or leading at sign from the domain.
function normalizeDomain(value: string): string {
  return value.replace(/^https?:\/\//i, "").replace(/^@/, "").replace(/\/$/, "").toLowerCase();
}

// isValidDomain accepts a plain DNS domain name without a URL path.
function isValidDomain(value: string): boolean {
  return /^(?=.{1,253}$)(?:[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?\.)+[a-z]{2,63}$/i.test(value);
}

// createOrganizationIdentityAction saves an organization for identity matching.
export async function createOrganizationIdentityAction(formData: FormData) {
  const input = organizationSchema.parse(Object.fromEntries(formData));
  await prisma.organizationIdentity.create({
    data: {
      name: input.name,
      domain: input.domain,
      displayImage: input.displayImage || null,
    },
  });

  revalidatePath("/manage/identities/organization");
  revalidatePath("/manage/identities/new");
  revalidatePath("/manage/identities");
}
