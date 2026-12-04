import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ContactRound } from "lucide-react";

import { prisma } from "@neup/core/database/prisma";
import { updateIdentityAction } from "@/app/manage/identities/actions";
import { IdentityForm } from "@/app/manage/identities/identity-form";

type IdentityDetailPageProps = { params: Promise<{ id: string }> };

// IdentityDetailPage displays and edits one identity record.
export default async function IdentityDetailPage({ params }: IdentityDetailPageProps) {
  const { id } = await params;
  if (!isUuid(id)) notFound();

  const [identity, organizations] = await Promise.all([
    prisma.identity.findUnique({ where: { id } }),
    prisma.organizationIdentity.findMany({ orderBy: { name: "asc" }, select: { id: true, name: true, domain: true } }),
  ]);
  if (!identity) notFound();

  const updateAction = updateIdentityAction.bind(null, identity.id);

  return (
    <main className="mx-auto w-full max-w-4xl px-5 py-10 sm:px-8 sm:py-14">
      <Link href="/manage/identities" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-950"><ArrowLeft className="h-4 w-4" />Identities</Link>
      <div className="mt-6">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary"><ContactRound className="h-5 w-5" /></div>
        <p className="mt-5 text-sm font-semibold text-primary">DIRECTORY</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Edit identity</h1>
        <p className="mt-3 text-base text-slate-500">Matching sender addresses will appear as {identity.name} in the mail list.</p>
      </div>
      <IdentityForm action={updateAction} initial={identity} organizations={organizations} submitLabel="Save changes" />
    </main>
  );
}

// isUuid avoids passing malformed identifiers to the database query.
function isUuid(value: string): boolean {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}
