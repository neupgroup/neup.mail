import { Download, FileArchive, Mailbox } from "lucide-react";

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

export default function ExportSettingsPage() {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-6 py-6">
      <header className="flex flex-col gap-3 border-b border-slate-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-normal text-slate-950">
            Export
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Prepare mailbox and message data exports.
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
                <CardTitle className="text-lg">Mailbox Export</CardTitle>
                <CardDescription>Mailbox records in JSON or CSV.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <form className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="mailbox-format">Format</Label>
                <Input id="mailbox-format" name="mailboxFormat" defaultValue="json" />
              </div>
              <Button type="submit" className="mt-2 w-fit">
                <Download className="h-4 w-4" />
                Export mailboxes
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card className="rounded-lg">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-md bg-slate-900 text-white">
                <FileArchive className="h-4 w-4" />
              </div>
              <div>
                <CardTitle className="text-lg">Mail Export</CardTitle>
                <CardDescription>Messages and attachments in an archive.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <form className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="mail-format">Format</Label>
                <Input id="mail-format" name="mailFormat" defaultValue="json" />
              </div>
              <Button type="submit" className="mt-2 w-fit">
                <Download className="h-4 w-4" />
                Export mail
              </Button>
            </form>
          </CardContent>
        </Card>
      </section>

      <Card className="rounded-lg">
        <CardHeader>
          <CardTitle className="text-lg">Export History</CardTitle>
          <CardDescription>Recent export files.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Created</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell colSpan={4} className="h-20 text-center text-slate-500">
                  No exports found.
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
