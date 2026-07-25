import Link from "next/link";
import { Download, HelpCircle, KeyRound, Mail, Moon, Settings, Upload } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function SettingsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className="flex h-screen flex-col overflow-hidden bg-slate-50">
      <header className="relative z-10 flex h-16 shrink-0 items-center gap-4 border-b border-border/80 bg-white px-6 shadow-md shadow-slate-200/70">
        <div className="flex min-w-0 flex-1 items-center gap-4">
          <Link href="/" className="flex shrink-0 items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-lg bg-white shadow-sm shadow-slate-200">
              <img src="/logo.png" alt="Neup.Mail" className="h-full w-full object-contain" />
            </div>
            <div className="text-xl font-bold leading-none tracking-normal text-slate-950">
              Neup<span className="text-primary">.Mail</span>
            </div>
          </Link>
        </div>
        <div className="ml-auto flex items-center gap-2 text-slate-600">
          <Button asChild variant="ghost" size="icon" className="h-10 w-10 rounded-full">
            <Link href="/">
              <Mail className="h-5 w-5" />
              <span className="sr-only">Mail</span>
            </Link>
          </Button>
          <Button variant="ghost" size="icon" className="h-10 w-10 rounded-full">
            <HelpCircle className="h-5 w-5" />
            <span className="sr-only">Help</span>
          </Button>
          <Button asChild variant="ghost" size="icon" className="h-10 w-10 rounded-full">
            <Link href="/settings/accounts">
              <Settings className="h-5 w-5" />
              <span className="sr-only">Settings</span>
            </Link>
          </Button>
          <Button variant="ghost" size="icon" className="h-10 w-10 rounded-full">
            <Moon className="h-5 w-5" />
            <span className="sr-only">Toggle theme</span>
          </Button>
        </div>
      </header>
      <nav className="flex h-12 shrink-0 items-center gap-2 border-b border-slate-200 bg-white px-6">
        <Button asChild variant="ghost" size="sm">
          <Link href="/settings/accounts">
            <Settings className="h-4 w-4" />
            Accounts
          </Link>
        </Button>
        <Button asChild variant="ghost" size="sm">
          <Link href="/settings/auth">
            <KeyRound className="h-4 w-4" />
            Auth
          </Link>
        </Button>
        <Button asChild variant="ghost" size="sm">
          <Link href="/settings/import">
            <Upload className="h-4 w-4" />
            Import
          </Link>
        </Button>
        <Button asChild variant="ghost" size="sm">
          <Link href="/settings/export">
            <Download className="h-4 w-4" />
            Export
          </Link>
        </Button>
      </nav>
      <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>
    </main>
  );
}
