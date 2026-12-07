"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

import { prisma } from "@neup/core/database/prisma";

const domainSchema = z.object({
  domainName: z.string().trim().transform(normalizeDomain).refine(isValidDomain, "Enter a valid domain, such as example.com."),
});

// normalizeDomain removes a pasted URL scheme, leading at sign, and trailing path.
function normalizeDomain(value: string): string {
  return value.replace(/^https?:\/\//i, "").replace(/^@/, "").split("/")[0].toLowerCase();
}

// isValidDomain accepts a plain DNS domain name without a URL path.
function isValidDomain(value: string): boolean {
  return /^(?=.{1,253}$)(?:[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?\.)+[a-z]{2,63}$/i.test(value);
}

// enrollDomainAction stores the domain in a pending state before DNS verification.
export async function enrollDomainAction(formData: FormData) {
  const input = domainSchema.parse({ domainName: formData.get("domainName") });
  const existingDomain = await prisma.domain.findFirst({ where: { domainName: input.domainName }, select: { id: true } });
  if (!existingDomain) {
    await prisma.domain.create({ data: { domainName: input.domainName, status: "pending" } });
  }

  revalidatePath("/manage/domains/enroll");
  redirect("/manage/domains/enroll");
}
