import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { getMailById } from "@/services/mail";

type MailDetailPageProps = { params: Promise<{ id: string }> };

// MailDetailPage displays decoded message content and its sender details.
export default async function MailDetailPage({ params }: MailDetailPageProps) {
  const { id } = await params;
  const mail = await getMailById(id);
  if (!mail) notFound();

  return (
    <main className="mx-auto w-full max-w-4xl px-5 py-10 sm:px-8 sm:py-14">
      <Link href="/manage/emails" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-950">
        <ArrowLeft className="h-4 w-4" /> Inbox
      </Link>
      <article className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <header className="border-b border-slate-100 px-6 py-6">
          <h1 className="text-2xl font-bold tracking-tight text-slate-950">{mail.subject}</h1>
          <p className="mt-3 text-sm text-slate-600">{mail.name} &lt;{mail.email}&gt;</p>
          <time className="mt-1 block text-xs text-slate-400" dateTime={mail.date}>{formatDate(mail.date)}</time>
        </header>
        <div className="mail-body px-6 py-7" dangerouslySetInnerHTML={{ __html: mail.body }} />
      </article>
    </main>
  );
}

// formatDate presents message time in the user's local timezone.
function formatDate(value: string) {
  return new Intl.DateTimeFormat("en", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value));
}
