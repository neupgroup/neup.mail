"use client";

import { useState, useTransition } from "react";
import { CheckCircle2, CircleAlert, LoaderCircle, RefreshCw } from "lucide-react";

import { fetchMailerEmailsAction } from "@/app/manage/fetch/actions";
import type { Mail } from "@/lib/types";
import { Button } from "@neup/components/ui/button";

type FetchResult = {
  mails: Mail[];
  fetchedAt: string;
  ok: boolean;
  statusCode: number | null;
  error: string | null;
};

type FetchStatusProps = {
  initialResult: FetchResult;
};

// FetchStatus displays the last live result and allows an immediate retry.
export function FetchStatus({ initialResult }: FetchStatusProps) {
  const [result, setResult] = useState(initialResult);
  const [isPending, startTransition] = useTransition();

  function fetchAgain() {
    startTransition(async () => {
      const nextResult = await fetchMailerEmailsAction();
      setResult(nextResult);
    });
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-4">
          <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${result.ok ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"}`}>
            {result.ok ? <CheckCircle2 className="h-6 w-6" /> : <CircleAlert className="h-6 w-6" />}
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Live mailer connection</p>
            <h2 className="mt-1 text-xl font-semibold text-slate-950">
              {isPending ? "Fetching emails…" : result.ok ? "Fetch completed" : "Fetch failed"}
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">
              {result.ok ? "The mailer responded successfully. These are the pending messages currently available to the application." : result.error || "The mailer could not be reached."}
            </p>
          </div>
        </div>
        <Button onClick={fetchAgain} disabled={isPending} className="shrink-0">
          {isPending ? <LoaderCircle className="mr-2 h-4 w-4 animate-spin" /> : <RefreshCw className="mr-2 h-4 w-4" />}
          {isPending ? "Fetching" : "Fetch again"}
        </Button>
      </div>

      <div className="mt-8 grid gap-4 border-t border-slate-100 pt-6 sm:grid-cols-3">
        <Metric label="Emails fetched" value={result.ok ? result.mails.length.toString() : "—"} />
        <Metric label="HTTP response" value={result.statusCode ? result.statusCode.toString() : "No response"} />
        <Metric label="Last fetched" value={new Date(result.fetchedAt).toLocaleString()} />
      </div>
    </section>
  );
}

// Metric renders one compact fetch detail.
function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-wide text-slate-400">{label}</p>
      <p className="mt-2 text-sm font-semibold text-slate-800">{value}</p>
    </div>
  );
}
