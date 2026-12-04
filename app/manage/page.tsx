import Link from "next/link";
import { ArrowRight, Inbox, RefreshCw } from "lucide-react";

import { getMails } from "@/services/mail";

// ManagePage summarizes mailbox data and links to fetch and email management.
export default async function ManagePage() {
  const mails = await getMails();

  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold text-primary">MAIL OPERATIONS</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Manage your mail</h1>
        <p className="mt-3 text-base leading-7 text-slate-500">Check the mailer connection, fetch pending messages, and review the emails available to this application.</p>
      </div>

      <section className="mt-9 grid gap-5 md:grid-cols-2">
        <ManageCard href="/manage/fetch" icon={RefreshCw} title="Fetch emails" description="Check when the mailer was last reached and request the latest pending messages again." action="Open fetch manager" />
        <ManageCard href="/manage/emails" icon={Inbox} title="Emails" description="Browse messages saved in the application and messages still pending in the mailer." action="View emails" />
      </section>

      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-medium text-slate-500">Messages currently available</p>
        <p className="mt-2 text-3xl font-bold">{mails.length}</p>
        <p className="mt-1 text-sm text-slate-500">Saved and pending messages combined</p>
      </div>
    </main>
  );
}

// ManageCard renders a link to one mail management area.
function ManageCard({ href, icon: Icon, title, description, action }: { href: string; icon: typeof RefreshCw; title: string; description: string; action: string }) {
  return (
    <Link href={href} className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary"><Icon className="h-5 w-5" /></div>
      <h2 className="mt-5 text-lg font-semibold">{title}</h2>
      <p className="mt-2 min-h-12 text-sm leading-6 text-slate-500">{description}</p>
      <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">{action}<ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
    </Link>
  );
}
