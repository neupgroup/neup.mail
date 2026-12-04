import Link from "next/link";
import { Moon, Settings } from "lucide-react";

import { Button } from "@neup/components/ui/button";

const basePath = process.env.NEXT_PUBLIC_APP_BASEPATH ?? '';

export default function SettingsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className="flex h-screen flex-col overflow-hidden bg-slate-50">
      <header className="relative z-10 h-16 shrink-0 border-b border-border/80 bg-white px-6 shadow-md shadow-slate-200/70">
        <div className="mx-auto flex h-full w-full max-w-7xl items-center gap-4">
          <div className="flex min-w-0 flex-1 items-center gap-4">
            <Link href="/" className="flex shrink-0 items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-lg bg-white shadow-sm shadow-slate-200">
                <img src={`${basePath}/logo.png`} alt="Neup.Mail" className="h-full w-full object-contain" />
              </div>
              <div className="text-xl font-bold leading-none tracking-normal text-slate-950">
                Neup<span className="text-primary">.Mail</span>
              </div>
            </Link>
          </div>
          <div className="ml-auto flex items-center gap-2 text-slate-600">
            <Button asChild type="ghost" variant="tertiary" size="icon" className="h-10 w-10 rounded-full">
              <Link href="/settings">
                <Settings className="h-5 w-5" />
                <span className="sr-only">Settings</span>
              </Link>
            </Button>
            <Button type="ghost" variant="tertiary" size="icon" className="h-10 w-10 rounded-full">
              <Moon className="h-5 w-5" />
              <span className="sr-only">Toggle theme</span>
            </Button>
          </div>
        </div>
      </header>
      <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>
    </main>
  );
}
