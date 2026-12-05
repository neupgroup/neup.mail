import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { ArrowLeft, Mail, MessagesSquare, TrendingUp } from "lucide-react";

import { getSenderProfile } from "@/services/mail";
import { Avatar, AvatarFallback, AvatarImage } from "@neup/components/ui/avatar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@neup/components/ui/card";

type SenderProfilePageProps = { params: Promise<{ address: string }> };

// SenderProfilePage shows message history and subject trends for one sender.
export default async function SenderProfilePage({ params }: SenderProfilePageProps) {
  const { address } = await params;
  let decodedAddress: string;
  try {
    decodedAddress = decodeURIComponent(address);
  } catch {
    notFound();
  }

  const profile = await getSenderProfile(decodedAddress);
  if (profile.receivedCount === 0) notFound();

  return (
    <main className="mx-auto w-full max-w-5xl px-5 py-8 sm:px-8">
      <Link href="/" className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-950">
        <ArrowLeft className="h-4 w-4" /> Inbox
      </Link>

      <Card className="mt-6 rounded-xl">
        <CardHeader>
          <div className="flex items-center gap-4">
            <Avatar className="h-14 w-14">
              <AvatarImage src={profile.senderImage ?? undefined} alt={profile.name} />
              <AvatarFallback>{getInitials(profile.name)}</AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <CardTitle className="truncate text-xl">{profile.name}</CardTitle>
              <CardDescription className="mt-1 break-all">{profile.address}</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-2">
          <StatCard icon={<Mail className="h-4 w-4" />} label="Emails received" value={profile.receivedCount.toString()} />
          <StatCard icon={<MessagesSquare className="h-4 w-4" />} label="Most common subject topics" value={profile.topics[0]?.topic ?? "Not enough data"} />
        </CardContent>
      </Card>

      <section className="mt-6 grid gap-6 md:grid-cols-2">
        <Card className="rounded-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base"><TrendingUp className="h-4 w-4" />Subject topics</CardTitle>
            <CardDescription>Repeated words from this sender’s email subjects.</CardDescription>
          </CardHeader>
          <CardContent>
            {profile.topics.length ? (
              <ul className="space-y-3">
                {profile.topics.map(({ topic, count }) => (
                  <li key={topic} className="flex items-center justify-between gap-4 text-sm">
                    <span className="capitalize text-slate-700">{topic}</span>
                    <span className="text-slate-500">{count} {count === 1 ? "email" : "emails"}</span>
                  </li>
                ))}
              </ul>
            ) : <p className="text-sm text-slate-500">No subject topics yet.</p>}
          </CardContent>
        </Card>

        <Card className="rounded-xl">
          <CardHeader>
            <CardTitle className="text-base">Recent emails</CardTitle>
            <CardDescription>Latest messages received from this address.</CardDescription>
          </CardHeader>
          <CardContent>
            {profile.recentMessages.length ? (
              <ul className="divide-y divide-slate-100">
                {profile.recentMessages.map((message) => (
                  <li key={message.id} className="py-3 first:pt-0 last:pb-0">
                    <Link href={`/manage/emails/${encodeURIComponent(message.id)}`} className="font-medium text-slate-800 hover:text-primary">{message.subject}</Link>
                    <time className="mt-1 block text-xs text-slate-500" dateTime={message.date}>{formatDate(message.date)}</time>
                  </li>
                ))}
              </ul>
            ) : <p className="text-sm text-slate-500">No recent emails.</p>}
          </CardContent>
        </Card>
      </section>
    </main>
  );
}

// StatCard displays one compact sender metric.
function StatCard({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-lg border border-slate-200 p-4">
      <div className="flex items-center gap-2 text-xs font-medium text-slate-500">{icon}{label}</div>
      <p className="mt-2 truncate text-lg font-semibold text-slate-950">{value}</p>
    </div>
  );
}

// getInitials creates a short avatar fallback from a display name.
function getInitials(name: string) {
  return name.split(/\s+/).map((part) => part[0]).join("").slice(0, 2).toUpperCase();
}

// formatDate presents message dates consistently in the browser's locale.
function formatDate(value: string) {
  return new Intl.DateTimeFormat("en", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value));
}
