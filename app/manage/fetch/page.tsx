import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { FetchStatus } from "@/app/manage/fetch/fetch-status";
import { fetchPendingMailsFromMailer } from "@/services/mail";

// ManageFetchPage checks the live mailer and shows fetch status with retry controls.
export default async function ManageFetchPage() {
  const result = await fetchPendingMailsFromMailer();

  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
      <Link href="/manage" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-950"><ArrowLeft className="h-4 w-4" />Manage</Link>
      <div className="mt-6 max-w-2xl">
        <p className="text-sm font-semibold text-primary">FETCH CONTROL</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Mailer fetch status</h1>
        <p className="mt-3 text-base leading-7 text-slate-500">Check whether pending messages can be fetched live and trigger another request whenever you need an updated result.</p>
      </div>
      <div className="mt-8"><FetchStatus initialResult={result} /></div>
    </main>
  );
}
