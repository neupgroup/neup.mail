import { cookies } from "next/headers";
import { User } from "lucide-react";

import { getOrCreateActiveAccount } from "@/services/account-settings";
import { Avatar, AvatarFallback, AvatarImage } from "@/@neup/components/ui/avatar";
import { Badge } from "@/@neup/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/@neup/components/ui/card";

export default async function ProfileSettingsPage() {
  const cookieStore = await cookies();
  const authAccount = cookieStore.get("auth_account");
  const account = await getOrCreateActiveAccount(authAccount?.value);

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-6 py-6">
      <header className="flex flex-col gap-3 border-b border-slate-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-normal text-slate-950">
            Profile
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Active Neup.Mail account profile.
          </p>
        </div>
        <Badge variant="secondary">{account ? "Connected" : "Not connected"}</Badge>
      </header>

      <Card className="rounded-lg">
        <CardHeader>
          <div className="flex items-center gap-3">
            <Avatar className="h-12 w-12">
              <AvatarImage src={account?.displayImage ?? undefined} alt={account?.displayName ?? "Profile"} />
              <AvatarFallback>
                <User className="h-5 w-5" />
              </AvatarFallback>
            </Avatar>
            <div>
              <CardTitle className="text-lg">{account?.displayName ?? "No active account"}</CardTitle>
              <CardDescription>{account?.neupid ?? "Sign in to view profile details."}</CardDescription>
            </div>
          </div>
        </CardHeader>
        {account && (
          <CardContent>
            <dl className="grid gap-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="font-medium text-slate-950">Connection ID</dt>
                <dd className="mt-1 text-slate-500">{account.connectionId}</dd>
              </div>
              <div>
                <dt className="font-medium text-slate-950">Account ID</dt>
                <dd className="mt-1 text-slate-500">{account.id}</dd>
              </div>
            </dl>
          </CardContent>
        )}
      </Card>
    </div>
  );
}
