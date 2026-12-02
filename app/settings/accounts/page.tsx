import { Mail, Plus } from "lucide-react";

import { createMailboxAction } from "@/app/settings/accounts/actions";
import { getAccountSettings } from "@/services/account-settings";
import { Badge } from "@/@neup/components/ui/badge";
import { Button } from "@/@neup/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/@neup/components/ui/card";
import { Input } from "@/@neup/components/ui/input";
import { Label } from "@/@neup/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/@neup/components/ui/table";

export default async function AccountsSettingsPage() {
  const { accounts, mailboxes } = await getAccountSettings();

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-6 py-6">
        <header className="flex flex-col gap-3 border-b border-slate-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-normal text-slate-950">
              Account Settings
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Manage automatically created accounts and database-backed mailboxes.
            </p>
          </div>
          <div className="flex gap-2 text-sm">
            <Badge variant="secondary">{accounts.length} accounts</Badge>
            <Badge variant="secondary">{mailboxes.length} mailboxes</Badge>
          </div>
        </header>

        <section className="grid gap-6 lg:grid-cols-2">
          <Card className="rounded-lg">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-white">
                  <Mail className="h-4 w-4" />
                </div>
                <div>
                  <CardTitle className="text-lg">Create Mailbox</CardTitle>
                  <CardDescription>
                    Add a mailbox that appears in the mail application.
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <form action={createMailboxAction} className="grid gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="email">Mailbox email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    defaultValue="hello@neupkishor.com"
                    required
                  />
                </div>
                <Button type="submit" className="mt-2 w-fit">
                  <Plus className="h-4 w-4" />
                  Create mailbox
                </Button>
              </form>
            </CardContent>
          </Card>
        </section>

        <section className="grid gap-6 xl:grid-cols-2">
          <Card className="rounded-lg">
            <CardHeader>
              <CardTitle className="text-lg">Accounts</CardTitle>
              <CardDescription>Records from the account table.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Neup ID</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Last active</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {accounts.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={4} className="h-20 text-center text-slate-500">
                        No accounts found.
                      </TableCell>
                    </TableRow>
                  ) : (
                    accounts.map((account) => (
                      <TableRow key={account.id}>
                        <TableCell>
                          <div className="font-medium text-slate-950">{account.displayName}</div>
                          <div className="text-xs text-slate-500">{account.connectionId}</div>
                        </TableCell>
                        <TableCell>{account.neupid}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{account.status}</Badge>
                        </TableCell>
                        <TableCell>{formatDate(account.lastActive)}</TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="rounded-lg">
            <CardHeader>
              <CardTitle className="text-lg">Mailboxes</CardTitle>
              <CardDescription>Records from the mailbox table.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Email</TableHead>
                    <TableHead>Messages</TableHead>
                    <TableHead>Created</TableHead>
                    <TableHead>Last checked</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mailboxes.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={4} className="h-20 text-center text-slate-500">
                        No mailboxes found.
                      </TableCell>
                    </TableRow>
                  ) : (
                    mailboxes.map((mailbox) => (
                      <TableRow key={mailbox.id}>
                        <TableCell className="font-medium text-slate-950">
                          {mailbox.email}
                        </TableCell>
                        <TableCell>{mailbox.mailCount}</TableCell>
                        <TableCell>{formatDate(mailbox.createdOn)}</TableCell>
                        <TableCell>{formatDate(mailbox.lastChecked)}</TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </section>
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
