import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, CircleHelp, Globe2, LockKeyhole, Mail, ShieldCheck } from "lucide-react";

import { prisma } from "@neup/core/database/prisma";
import { enrollDomainAction } from "@/app/manage/domains/enroll/actions";

const inputClassName = "mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/10";

// EnrollDomainPage lets an administrator add a sending domain and review setup status.
export default async function EnrollDomainPage() {
  const domains = await prisma.domain.findMany({ orderBy: { domainName: "asc" }, include: { _count: { select: { emailAddresses: true } } } });

  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-8 sm:px-8 sm:py-12">
      <Link href="/manage/domains" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-slate-950"><ArrowLeft className="h-4 w-4" />Domains</Link>

      <div className="mt-7 grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start">
        <section>
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary"><Globe2 className="h-6 w-6" /></div>
          <p className="mt-6 text-xs font-bold tracking-[0.16em] text-primary">DOMAIN SETUP</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">Enroll a domain</h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-slate-500">Connect a domain you own to send and receive mail with Neup.Mail. Add the domain first, then verify it by adding the DNS records shown by your provider.</p>

          <form action={enrollDomainAction} className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600"><Globe2 className="h-4 w-4" /></div>
              <div><h2 className="font-semibold text-slate-950">Your domain</h2><p className="mt-1 text-sm leading-6 text-slate-500">Enter the root domain you control. You can add subdomains later.</p></div>
            </div>
            <label className="mt-6 block text-sm font-medium text-slate-700" htmlFor="domainName">Domain name</label>
            <div className="relative mt-2">
              <input id="domainName" name="domainName" required className={`${inputClassName} mt-0 pr-12`} placeholder="yourcompany.com" autoComplete="off" spellCheck={false} />
              <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-slate-400"><ArrowRight className="h-4 w-4" /></span>
            </div>
            <p className="mt-2 text-xs text-slate-500">Enter a domain only, without <code className="rounded bg-slate-100 px-1 py-0.5">https://</code> or an email address.</p>
            <button type="submit" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-90 sm:w-auto">Continue setup<ArrowRight className="h-4 w-4" /></button>
          </form>

          <div className="mt-8">
            <div className="flex items-end justify-between gap-4"><div><h2 className="text-lg font-semibold text-slate-950">Enrolled domains</h2><p className="mt-1 text-sm text-slate-500">Domains connected to this mail workspace.</p></div><span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">{domains.length}</span></div>
            <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-white">
              {domains.length === 0 ? <div className="flex flex-col items-center px-6 py-10 text-center"><div className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 text-slate-500"><Mail className="h-5 w-5" /></div><p className="mt-3 text-sm font-semibold text-slate-800">No domains enrolled</p><p className="mt-1 max-w-sm text-sm leading-6 text-slate-500">Your domains will appear here after you start setup.</p></div> : <ul className="divide-y divide-slate-100">{domains.map((domain) => <li key={domain.id} className="flex items-center justify-between gap-4 px-5 py-4"><div className="flex min-w-0 items-center gap-3"><div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-500"><Globe2 className="h-4 w-4" /></div><div className="min-w-0"><p className="truncate text-sm font-semibold text-slate-900">{domain.domainName}</p><p className="mt-0.5 text-xs text-slate-500">{domain._count.emailAddresses} email {domain._count.emailAddresses === 1 ? "address" : "addresses"}</p></div></div><span className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${domain.status.toLowerCase() === "verified" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}><span className={`h-1.5 w-1.5 rounded-full ${domain.status.toLowerCase() === "verified" ? "bg-emerald-500" : "bg-amber-500"}`} />{domain.status}</span></li>)}</ul>}
            </div>
          </div>
        </section>

        <aside className="space-y-4 lg:pt-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-base font-semibold text-slate-950">How enrollment works</h2>
            <ol className="mt-5 space-y-5">
              <SetupStep number="1" title="Add your domain" description="Enter the domain you own to start a setup." active />
              <SetupStep number="2" title="Verify ownership" description="Add a verification record in your DNS provider." />
              <SetupStep number="3" title="Configure mail" description="Add the mail records so delivery can be enabled." />
            </ol>
          </div>
          <div className="rounded-2xl border border-primary/15 bg-primary/[0.04] p-5">
            <div className="flex items-start gap-3"><ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" /><div><h2 className="text-sm font-semibold text-slate-900">Keep your domain secure</h2><p className="mt-1.5 text-sm leading-6 text-slate-600">We’ll guide you through verification and email authentication before the domain is ready to use.</p></div></div>
            <div className="mt-4 flex items-center gap-2 border-t border-primary/10 pt-4 text-xs font-medium text-slate-500"><LockKeyhole className="h-3.5 w-3.5" />DNS changes stay with your provider</div>
          </div>
          <Link href="mailto:support@neupgroup.com" className="flex items-center gap-2 px-1 text-sm font-medium text-slate-500 transition hover:text-primary"><CircleHelp className="h-4 w-4" />Need help with DNS setup?</Link>
        </aside>
      </div>
    </main>
  );
}

// SetupStep shows one stage in the domain enrollment flow.
function SetupStep({ number, title, description, active = false }: { number: string; title: string; description: string; active?: boolean }) {
  return <li className="flex gap-3"><div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${active ? "bg-primary text-white" : "bg-slate-100 text-slate-500"}`}>{active ? <Check className="h-3.5 w-3.5" /> : number}</div><div className="pt-0.5"><p className="text-sm font-semibold text-slate-800">{title}</p><p className="mt-1 text-xs leading-5 text-slate-500">{description}</p></div></li>;
}
