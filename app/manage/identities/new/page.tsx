import Link from "next/link";
import { ArrowLeft, ContactRound } from "lucide-react";

import { createIdentityAction } from "@/app/manage/identities/actions";
import { IdentityForm } from "@/app/manage/identities/identity-form";
import { prisma } from "@neup/core/database/prisma";

// NewIdentityPage provides the form for creating a directory identity.
export default async function NewIdentityPage() {
  const organizations = await prisma.organizationIdentity.findMany({ orderBy: { name: "asc" }, select: { id: true, name: true, domain: true } });

  return (
    <main className="mx-auto w-full max-w-4xl px-5 py-10 sm:px-8 sm:py-14">
      <Link href="/manage/identities" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-950"><ArrowLeft className="h-4 w-4" />Identities</Link>
      <div className="mt-6">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary"><ContactRound className="h-5 w-5" /></div>
        <p className="mt-5 text-sm font-semibold text-primary">DIRECTORY</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">New identity</h1>
        <p className="mt-3 text-base text-slate-500">Add an email pattern and the name that should appear for matching senders.</p>
      </div>
      <IdentityForm action={createIdentityAction} organizations={organizations} submitLabel="Create identity" />
    </main>
  );
}
