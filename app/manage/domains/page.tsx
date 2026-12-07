import Link from "next/link";
import { ArrowRight, Globe2, Mail } from "lucide-react";

import { prisma } from "@neup/core/database/prisma";

// ManageDomainsPage lists domains operated by this workspace.
export default async function ManageDomainsPage() {
  const domains = await prisma.domain.findMany({
    orderBy: { domainName: "asc" },
    include: { _count: { select: { emailAddresses: true } } },
  });

  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold text-primary">MAIL OPERATIONS</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Manage domains</h1>
        <p className="mt-3 text-base leading-7 text-slate-500">Enroll domains you own and configure them for sending and receiving mail.</p>
      </div>

      <section className="mt-9">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div><h2 className="text-lg font-semibold text-slate-950">Domains we operate</h2><p className="mt-1 text-sm text-slate-500">All domains configured for this mail workspace.</p></div>
          <Link href="/manage/domains/enroll" className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90">Enroll a domain<ArrowRight className="h-4 w-4" /></Link>
        </div>

        <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-white">
          {domains.length === 0 ? (
            <div className="flex flex-col items-center px-6 py-12 text-center"><div className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 text-slate-500"><Mail className="h-5 w-5" /></div><p className="mt-3 text-sm font-semibold text-slate-800">No domains found</p><p className="mt-1 max-w-sm text-sm leading-6 text-slate-500">Enroll a domain to start configuring mail for it.</p></div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {domains.map((domain) => (
                <li key={domain.id} className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                  <Link href={`/manage/domains/${domain.id}`} className="flex min-w-0 items-center gap-3 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-primary">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-500"><Globe2 className="h-4 w-4" /></div>
                    <div className="min-w-0"><p className="truncate text-sm font-semibold text-slate-900">{domain.domainName}</p><p className="mt-0.5 text-xs text-slate-500">{domain._count.emailAddresses} email {domain._count.emailAddresses === 1 ? "address" : "addresses"}</p></div>
                  </Link>
                  <span className={`inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${domain.status.toLowerCase() === "verified" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}><span className={`h-1.5 w-1.5 rounded-full ${domain.status.toLowerCase() === "verified" ? "bg-emerald-500" : "bg-amber-500"}`} />{domain.status}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </main>
  );
}
