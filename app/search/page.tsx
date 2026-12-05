import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";

import { searchMails } from "@/services/mail";
import { getMailPreview } from "@/lib/mail-content";
import { Avatar, AvatarFallback } from "@neup/components/ui/avatar";
import { Badge } from "@neup/components/ui/badge";
import { Button } from "@neup/components/ui/button";
import { Input } from "@neup/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@neup/components/ui/card";

const basePath = process.env.NEXT_PUBLIC_APP_BASEPATH ?? '';

type SearchPageProps = {
  searchParams: Promise<{
    query?: string | string[];
  }>;
};

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const params = await searchParams;
  const query = readQuery(params.query);
  const results = await searchMails(query);

  return (
    <main className="min-h-screen bg-slate-50">
      <header className="border-b border-border/80 bg-white px-6 py-4 shadow-sm shadow-slate-200/70">
        <div className="mx-auto flex w-full max-w-7xl items-center gap-4">
          <Link href="/" className="flex shrink-0 items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-lg bg-white shadow-sm shadow-slate-200">
              <img src={`${basePath}/logo.png`} alt="Neup.Mail" className="h-full w-full object-contain" />
            </div>
            <div className="text-xl font-bold leading-none tracking-normal text-slate-950">
              Neup<span className="text-primary">.Mail</span>
            </div>
          </Link>
          <form action={`${basePath}/search`} className="ml-auto w-full max-w-xl">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
              <Input
                name="query"
                defaultValue={query}
                placeholder="Search emails..."
                className="h-11 rounded-xl border-border/80 bg-slate-50/80 pl-12 text-sm shadow-inner shadow-slate-200/40"
              />
            </div>
          </form>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-6 py-6">
        <div className="flex flex-col gap-3 border-b border-slate-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Button asChild type="ghost" variant="tertiary" size="sm" className="-ml-3 mb-3 w-fit">
              <Link href="/">
                <ArrowLeft className="h-4 w-4" />
                Mail
              </Link>
            </Button>
            <h1 className="text-2xl font-semibold tracking-normal text-slate-950">
              Search
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              {query ? `Results for "${query}"` : "Enter a search term to find messages."}
            </p>
          </div>
          {query && <Badge variant="secondary">{results.length} results</Badge>}
        </div>

        <section className="grid gap-3">
          {!query ? (
            <EmptySearch title="No search term" description="Use the search field above to find messages by sender, subject, body, or label." />
          ) : results.length === 0 ? (
            <EmptySearch title="No results found" description="Try a different sender, subject, label, or message keyword." />
          ) : (
            results.map((mail) => (
              <Card key={mail.id} className="rounded-lg">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <Avatar className="h-10 w-10 shrink-0">
                      <AvatarFallback className="bg-primary text-sm font-semibold text-white">
                        {getInitials(mail.name)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 flex-1">
                      <div className="flex min-w-0 flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                        <CardTitle className="min-w-0 break-words text-lg">{mail.subject}</CardTitle>
                        <div className="shrink-0 text-xs text-slate-500">{formatSearchDate(mail.date)}</div>
                      </div>
                      <CardDescription className="mt-1 break-words [overflow-wrap:anywhere]">
                        {mail.name} <span className="text-slate-400">&lt;{mail.email}&gt;</span>
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="whitespace-pre-wrap break-words text-sm leading-6 text-slate-600 [overflow-wrap:anywhere]">{getMailPreview(mail.text || mail.body)}</p>
                </CardContent>
              </Card>
            ))
          )}
        </section>
      </div>
    </main>
  );
}

function EmptySearch({ title, description }: { title: string; description: string }) {
  return (
    <Card className="rounded-lg">
      <CardHeader>
        <CardTitle className="text-lg">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
    </Card>
  );
}

function readQuery(query: string | string[] | undefined) {
  if (Array.isArray(query)) {
    return query[0]?.trim() ?? "";
  }

  return query?.trim() ?? "";
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((chunk) => chunk[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function formatSearchDate(date: string) {
  return new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(date));
}
