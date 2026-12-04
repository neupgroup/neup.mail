import Link from "next/link";
import { Home, Settings } from "lucide-react";

import { Button } from "@neup/components/ui/button";

const basePath = process.env.NEXT_PUBLIC_APP_BASEPATH ?? '';

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6 py-12">
      <div className="flex w-full max-w-md flex-col items-center text-center">
        <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-xl bg-white shadow-sm shadow-slate-200">
          <img src={`${basePath}/logo.png`} alt="Neup.Mail" className="h-full w-full object-contain" />
        </div>
        <div className="mt-8 text-sm font-medium text-primary">404</div>
        <h1 className="mt-2 text-3xl font-semibold tracking-normal text-slate-950">
          Page not found
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-500">
          The page you are looking for does not exist or has been moved.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild>
            <Link href="/">
              <Home className="h-4 w-4" />
              Mail
            </Link>
          </Button>
          <Button asChild type="outlined" variant="primary">
            <Link href="/settings">
              <Settings className="h-4 w-4" />
              Settings
            </Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
