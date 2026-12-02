import Link from "next/link";
import { ArrowRight, Download, KeyRound, Settings, Upload, User } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/@neup/components/ui/card";

const settingsItems = [
  {
    title: "Accounts",
    description: "Review connected accounts and manage mailboxes.",
    href: "/settings/accounts",
    icon: Settings,
  },
  {
    title: "Security",
    description: "Manage password routing and SMTP authentication.",
    href: "/settings/security",
    icon: KeyRound,
  },
  {
    title: "Import",
    description: "Bring mailbox and message data into Neup.Mail.",
    href: "/settings/import",
    icon: Upload,
  },
  {
    title: "Export",
    description: "Prepare mailbox and message data exports.",
    href: "/settings/export",
    icon: Download,
  },
  {
    title: "Profile",
    description: "Review the active Neup.Mail account profile.",
    href: "/settings/profile",
    icon: User,
  },
];

export default function SettingsPage() {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-6 py-6">
      <header className="flex flex-col gap-3 border-b border-slate-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-normal text-slate-950">
            Settings
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage Neup.Mail account, security, data, and profile settings.
          </p>
        </div>
      </header>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {settingsItems.map((item) => {
          const Icon = item.icon;

          return (
            <Link key={item.href} href={item.href} className="group block">
              <Card className="h-full rounded-lg transition-colors group-hover:border-primary/60">
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-white">
                        <Icon className="h-4 w-4" />
                      </div>
                      <CardTitle className="text-lg">{item.title}</CardTitle>
                    </div>
                    <ArrowRight className="mt-1 h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription>{item.description}</CardDescription>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </section>
    </div>
  );
}
