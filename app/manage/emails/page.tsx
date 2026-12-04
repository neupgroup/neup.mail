import Link from "next/link";
import { ArrowLeft, Inbox } from "lucide-react";

import { getMails } from "@/services/mail";

// ManageEmailsPage lists messages currently available from persistence and the mailer queue.
export default async function ManageEmailsPage() {
  const mails = await getMails();

  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
      <Link href="/manage" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-950"><ArrowLeft className="h-4 w-4" />Manage</Link>
      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-primary">MAILBOX</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Emails</h1>
          <p className="mt-3 text-base text-slate-500">Saved messages and pending mailer messages available to this application.</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-500"><span className="font-semibold text-slate-950">{mails.length}</span> messages</div>
      </div>

      <section className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {mails.length === 0 ? (
          <div className="flex flex-col items-center px-6 py-16 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500"><Inbox className="h-5 w-5" /></div>
            <h2 className="mt-4 text-lg font-semibold">No emails available</h2>
            <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">When messages are saved or waiting in the mailer queue, they will appear here.</p>
          </div>
        ) : (
          <ul className="divide-y divide-slate-100">
            {mails.map((mail) => (
              <li key={`${mail.id}-${mail.date}`} className="flex flex-col gap-2 px-5 py-5 sm:flex-row sm:items-start sm:justify-between sm:px-6">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                  <h2 className="truncate font-semibold text-slate-950"><Link href={`/manage/emails/${encodeURIComponent(mail.id)}`} className="hover:text-primary">{mail.subject}</Link></h2>
                    {mail.labels.includes("pending") && <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-700">Pending</span>}
                  </div>
                  <p className="mt-1 truncate text-sm text-slate-500">{mail.name} &lt;{mail.email}&gt;</p>
                  <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-600">{mail.text || "(No message body)"}</p>
                </div>
                <time className="shrink-0 text-xs text-slate-400" dateTime={mail.date}>{formatDate(mail.date)}</time>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}

// formatDate presents a consistent local date and time for the message list.
function formatDate(value: string) {
  return new Intl.DateTimeFormat("en", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value));
}
