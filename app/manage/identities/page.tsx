import Link from "next/link";
import { ArrowLeft, Building2, ContactRound, Mail, Plus } from "lucide-react";

import { prisma } from "@neup/core/database/prisma";

// ManageIdentitiesPage lists identity records stored in the application database.
export default async function ManageIdentitiesPage() {
  const identities = await prisma.identity.findMany({ orderBy: [{ name: "asc" }, { email: "asc" }] });

  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
      <Link href="/manage" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-950"><ArrowLeft className="h-4 w-4" />Manage</Link>
      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-primary">DIRECTORY</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Identities</h1>
          <p className="mt-3 text-base text-slate-500">Match sender email addresses to the people and organizations they belong to.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-500"><span className="font-semibold text-slate-950">{identities.length}</span> identities</div>
          <Link href="/manage/identities/organization" className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"><Building2 className="h-4 w-4" />Organizations</Link>
          <Link href="/manage/identities/new" className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-90"><Plus className="h-4 w-4" />New identity</Link>
        </div>
      </div>

      <section className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {identities.length === 0 ? (
          <div className="flex flex-col items-center px-6 py-16 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500"><ContactRound className="h-5 w-5" /></div>
            <h2 className="mt-4 text-lg font-semibold">No identities yet</h2>
            <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">Identity records will appear here when they are added to the database.</p>
          </div>
        ) : (
          <ul className="divide-y divide-slate-100">
            {identities.map((identity) => (
              <li key={identity.id}>
                <Link href={`/manage/identities/${identity.id}`} className="flex items-center gap-4 px-5 py-5 transition hover:bg-slate-50 sm:px-6">
                {identity.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={identity.image} alt="" className="h-12 w-12 rounded-full object-cover" />
                ) : (
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm font-semibold text-slate-600">{getInitials(identity.name)}</div>
                )}
                <div className="min-w-0">
                  <h2 className="truncate font-semibold text-slate-950">{identity.name}</h2>
                  <p className="mt-1 flex items-center gap-1.5 truncate text-sm text-slate-500"><Mail className="h-3.5 w-3.5 shrink-0" />{identity.email}</p>
                </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}

// getInitials creates a compact fallback avatar from an identity name.
function getInitials(name: string): string {
  return name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase() ?? "").join("") || "?";
}
