import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Globe2, Mail, Settings2 } from "lucide-react";

import { prisma } from "@neup/core/database/prisma";

type DomainDetailPageProps = { params: Promise<{ id: string }> };

// DomainDetailPage displays a domain and the email addresses connected to it.
export default async function DomainDetailPage({ params }: DomainDetailPageProps) {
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

  const isVerified = domain.status.toLowerCase() === "verified";

  return (
    <main className="mx-auto w-full max-w-5xl px-5 py-10 sm:px-8 sm:py-14">
      <Link href="/manage/domains" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-slate-950"><ArrowLeft className="h-4 w-4" />Domains</Link>

      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex min-w-0 items-center gap-4"><div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary"><Globe2 className="h-6 w-6" /></div><div className="min-w-0"><p className="text-xs font-bold tracking-[0.16em] text-primary">OPERATED DOMAIN</p><h1 className="mt-2 break-all text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">{domain.domainName}</h1></div></div>
          <span className={`inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${isVerified ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}><span className={`h-1.5 w-1.5 rounded-full ${isVerified ? "bg-emerald-500" : "bg-amber-500"}`} />{domain.status}</span>
        </div>
        <div className="mt-7 grid gap-4 border-t border-slate-100 pt-6 sm:grid-cols-2">
          <DomainSummary label="Email addresses" value={String(domain.emailAddresses.length)} />
          <DomainSummary label="Domain status" value={domain.status} />
        </div>
      </section>

      <section className="mt-6 grid gap-4 sm:grid-cols-2">
        <DomainSectionLink href={`/manage/domains/${domain.id}/config`} icon={Settings2} title="Domain configuration" description="Review domain status and operational details." />
        <DomainSectionLink href={`/manage/domains/${domain.id}/emails`} icon={Mail} title="Email addresses" description={`View the ${domain.emailAddresses.length} addresses configured on this domain.`} />
      </section>

      <section className="mt-8">
        <div className="flex items-end justify-between gap-4"><div><h2 className="text-lg font-semibold text-slate-950">Email addresses</h2><p className="mt-1 text-sm text-slate-500">Addresses configured on {domain.domainName}.</p></div><span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">{domain.emailAddresses.length}</span></div>
        <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-white">
          {domain.emailAddresses.length === 0 ? (
            <div className="flex flex-col items-center px-6 py-10 text-center"><div className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 text-slate-500"><Mail className="h-5 w-5" /></div><p className="mt-3 text-sm font-semibold text-slate-800">No email addresses</p><p className="mt-1 text-sm leading-6 text-slate-500">Email addresses for this domain will appear here when configured.</p></div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {domain.emailAddresses.map((emailAddress) => (
                <li key={emailAddress.id} className="flex items-center justify-between gap-4 px-5 py-4"><div className="flex min-w-0 items-center gap-3"><div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-500"><Mail className="h-4 w-4" /></div><p className="truncate text-sm font-medium text-slate-900">{emailAddress.email}</p></div><span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">{emailAddress.status}</span></li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </main>
  );
}

// DomainSummary renders one read-only domain property.
function DomainSummary({ label, value }: { label: string; value: string }) {
  return <div><p className="text-xs font-medium text-slate-500">{label}</p><p className="mt-1 text-sm font-semibold capitalize text-slate-900">{value}</p></div>;
}

// DomainSectionLink navigates to a domain management section.
function DomainSectionLink({ href, icon: Icon, title, description }: { href: string; icon: typeof Settings2; title: string; description: string }) {
  return <Link href={href} className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-primary/30 hover:shadow-md"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary"><Icon className="h-5 w-5" /></div><h2 className="mt-4 font-semibold text-slate-900">{title}</h2><p className="mt-1 text-sm leading-6 text-slate-500">{description}</p><span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">Open section<ArrowLeft className="h-4 w-4 rotate-180 transition group-hover:translate-x-1" /></span></Link>;
}

// isUuid rejects malformed route IDs before they reach Prisma.
function isUuid(value: string): boolean {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}
