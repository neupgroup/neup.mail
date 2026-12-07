import Link from "next/link";
import { ContactRound, Globe2, Inbox, RefreshCw, Settings2 } from "lucide-react";

const manageLinks = [
  { href: "/manage", label: "Overview", icon: Settings2 },
  { href: "/manage/fetch", label: "Fetch", icon: RefreshCw },
  { href: "/manage/emails", label: "Emails", icon: Inbox },
  { href: "/manage/domains", label: "Domains", icon: Globe2 },
  { href: "/manage/identities", label: "Identities", icon: ContactRound },
];

// ManageLayout provides shared navigation for mail management pages.
export default function ManageLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-950">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <Link href="/manage" className="text-lg font-bold tracking-tight">Neup<span className="text-primary">.Mail</span><span className="ml-2 text-sm font-medium text-slate-400">Manage</span></Link>
          <nav className="flex items-center gap-1 rounded-xl bg-slate-100 p-1">
            {manageLinks.map(({ href, label, icon: Icon }) => (
              <Link key={href} href={href} className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-white hover:text-slate-950">
                <Icon className="h-4 w-4" />{label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      {children}
    </div>
  );
}
