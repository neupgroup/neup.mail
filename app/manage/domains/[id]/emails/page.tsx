import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Mail } from "lucide-react";

import { prisma } from "@neup/core/database/prisma";

type DomainEmailsPageProps = { params: Promise<{ id: string }> };

// DomainEmailsPage lists email addresses configured for a domain.
export default async function DomainEmailsPage({ params }: DomainEmailsPageProps) {
  const { id } = await params;
  if (!isUuid(id)) notFound();

  const domain = await prisma.domain.findUnique({
    where: { id },
    include: {
      emailAddresses: {
        orderBy: { email: "asc" },
        select: { id: true, email: true, status: true },
      },
    },
  });
  if (!domain) notFound();

  return (
    <main className="mx-auto w-full max-w-5xl px-5 py-10 sm:px-8 sm:py-14">
      <Link href={`/manage/domains/${domain.id}`} className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-slate-950"><ArrowLeft className="h-4 w-4" />{domain.domainName}</Link>

      <div className="mt-7 flex items-end justify-between gap-4"><div><p className="text-xs font-bold tracking-[0.16em] text-primary">DOMAIN MANAGEMENT</p><h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">Email addresses</h1><p className="mt-3 text-base leading-7 text-slate-500">Addresses configured on {domain.domainName}.</p></div><span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">{domain.emailAddresses.length}</span></div>

      <section className="mt-7 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {domain.emailAddresses.length === 0 ? (
          <div className="flex flex-col items-center px-6 py-12 text-center"><div className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 text-slate-500"><Mail className="h-5 w-5" /></div><p className="mt-3 text-sm font-semibold text-slate-800">No email addresses</p><p className="mt-1 max-w-sm text-sm leading-6 text-slate-500">Email addresses associated with this domain will appear here when configured.</p></div>
        ) : (
          <ul className="divide-y divide-slate-100">
            {domain.emailAddresses.map((emailAddress) => (
              <li key={emailAddress.id} className="flex items-center justify-between gap-4 px-5 py-4 sm:px-6"><div className="flex min-w-0 items-center gap-3"><div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-500"><Mail className="h-4 w-4" /></div><p className="truncate text-sm font-medium text-slate-900">{emailAddress.email}</p></div><span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold capitalize text-slate-600">{emailAddress.status}</span></li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}

// isUuid rejects malformed route IDs before they reach Prisma.
function isUuid(value: string): boolean {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}
