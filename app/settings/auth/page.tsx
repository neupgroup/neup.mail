import Link from "next/link";
import { ExternalLink, KeyRound, ShieldCheck } from "lucide-react";

import {
  CreateSmtpAccountForm,
  RegeneratePassphraseForm,
} from "@/app/settings/auth/smtp-authentication-forms";
import { getSmtpAuthSettings } from "@/services/smtp-auth";
import { Badge } from "@/@neup/components/ui/badge";
import { Button } from "@/@neup/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/@neup/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/@neup/components/ui/table";

export default async function SecuritySettingsPage() {
  const { accounts, mailboxes, smtpAccounts } = await getSmtpAuthSettings();

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-6 py-6">
      <header className="flex flex-col gap-3 border-b border-slate-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-normal text-slate-950">
            Security
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage account password routing and SMTP authentication credentials.
          </p>
        </div>
        <Badge variant="secondary">{smtpAccounts.length} SMTP authentications</Badge>
      </header>

      <section className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <Card className="rounded-lg">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-md bg-slate-900 text-white">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <div>
                <CardTitle className="text-lg">Account Password</CardTitle>
                <CardDescription>Change your account password from NeupID.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border border-slate-200 bg-white p-4">
              <div className="text-sm font-medium text-slate-950">
                Want to change password of your account?
              </div>
              <p className="mt-2 text-sm text-slate-500">
                Change your account password from NeupID.
              </p>
              <Button asChild className="mt-4 w-fit">
                <Link href="https://neupgroup.com/account/security/password" target="_blank">
                  <ExternalLink className="h-4 w-4" />
                  Open NeupID password settings
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-lg">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-white">
                <KeyRound className="h-4 w-4" />
              </div>
              <div>
                <CardTitle className="text-lg">SMTP Authentications</CardTitle>
                <CardDescription>
                  Generate passphrases for SMTP access. Passphrases are shown only once.
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <CreateSmtpAccountForm accounts={accounts} mailboxes={mailboxes} />
          </CardContent>
        </Card>
      </section>

      <Card className="rounded-lg">
        <CardHeader>
          <CardTitle className="text-lg">SMTP Accounts</CardTitle>
          <CardDescription>Existing SMTP authentication records.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Account</TableHead>
                <TableHead>Mailbox</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Created</TableHead>
                <TableHead>Expires</TableHead>
                <TableHead>Passphrase</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {smtpAccounts.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="h-20 text-center text-slate-500">
                    No SMTP authentications found.
                  </TableCell>
                </TableRow>
              ) : (
                smtpAccounts.map((smtpAccount) => (
                  <TableRow key={smtpAccount.id}>
                    <TableCell>
                      <div className="font-medium text-slate-950">
                        {smtpAccount.accountName}
                      </div>
                      <div className="text-xs text-slate-500">
                        {smtpAccount.accountNeupid}
                      </div>
                    </TableCell>
                    <TableCell>{smtpAccount.mailboxEmail}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{smtpAccount.status}</Badge>
                    </TableCell>
                    <TableCell>{formatDate(smtpAccount.createdOn)}</TableCell>
                    <TableCell>{formatDate(smtpAccount.expiresOn)}</TableCell>
                    <TableCell className="min-w-[260px]">
                      <RegeneratePassphraseForm smtpAccountId={smtpAccount.id} />
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

function formatDate(value: string | null) {
  if (!value) {
    return "Never";
  }

  return new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}
