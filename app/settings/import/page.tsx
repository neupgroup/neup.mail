import { FileUp, Inbox, Mailbox, Upload } from "lucide-react";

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

export default function ImportSettingsPage() {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-6 py-6">
      <header className="flex flex-col gap-3 border-b border-slate-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-normal text-slate-950">
            Import
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Bring mailboxes and mail data into Neup.Mail.
          </p>
        </div>
      </header>

      <section className="grid gap-6 lg:grid-cols-2">
        <Card className="rounded-lg">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-white">
                <Mailbox className="h-4 w-4" />
              </div>
              <div>
                <CardTitle className="text-lg">Mailbox Import</CardTitle>
                <CardDescription>CSV or JSON mailbox records.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <form className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="mailbox-file">Mailbox file</Label>
                <Input id="mailbox-file" name="mailboxFile" type="file" accept=".csv,.json" />
              </div>
              <Button type="submit" className="mt-2 w-fit">
                <Upload className="h-4 w-4" />
                Import mailboxes
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card className="rounded-lg">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-md bg-slate-900 text-white">
                <Inbox className="h-4 w-4" />
              </div>
              <div>
                <CardTitle className="text-lg">Mail Import</CardTitle>
                <CardDescription>EML, MBOX, CSV, or JSON message data.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <form className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="mail-file">Mail file</Label>
                <Input id="mail-file" name="mailFile" type="file" accept=".eml,.mbox,.csv,.json" />
              </div>
              <Button type="submit" className="mt-2 w-fit">
                <FileUp className="h-4 w-4" />
                Import mail
              </Button>
            </form>
          </CardContent>
        </Card>
      </section>

      <Card className="rounded-lg">
        <CardHeader>
          <CardTitle className="text-lg">Import History</CardTitle>
          <CardDescription>Recent import jobs.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Source</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Imported</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell colSpan={4} className="h-20 text-center text-slate-500">
                  No imports found.
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
