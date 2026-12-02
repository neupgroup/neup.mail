"use client";

import { useFormState, useFormStatus } from "react-dom";
import { Copy, KeyRound, RefreshCw } from "lucide-react";

import {
  createSmtpAccountAction,
  regenerateSmtpPassphraseAction,
  type SmtpCredentialState,
} from "@/app/settings/auth/actions";
import { Button } from "@neup/components/ui/button";
import { Input } from "@neup/components/ui/input";
import { Label } from "@neup/components/ui/label";
import type {
  SmtpAuthAccountOption,
  SmtpAuthMailboxOption,
} from "@/services/smtp-auth";

type CreateSmtpAccountFormProps = {
  accounts: SmtpAuthAccountOption[];
  mailboxes: SmtpAuthMailboxOption[];
};

const initialState: SmtpCredentialState = {};

export function CreateSmtpAccountForm({
  accounts,
  mailboxes,
}: CreateSmtpAccountFormProps) {
  const [state, action] = useFormState(createSmtpAccountAction, initialState);
  const isDisabled = accounts.length === 0 || mailboxes.length === 0;

  return (
    <form action={action} className="grid gap-4">
      <div className="grid gap-2">
        <Label htmlFor="accountId">Account</Label>
        <select
          id="accountId"
          name="accountId"
          required
          disabled={isDisabled}
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <option value="">Select account</option>
          {accounts.map((account) => (
            <option key={account.id} value={account.id}>
              {account.displayName} ({account.neupid})
            </option>
          ))}
        </select>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="mailboxId">Mailbox</Label>
        <select
          id="mailboxId"
          name="mailboxId"
          required
          disabled={isDisabled}
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <option value="">Select mailbox</option>
          {mailboxes.map((mailbox) => (
            <option key={mailbox.id} value={mailbox.id}>
              {mailbox.email}
            </option>
          ))}
        </select>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="expiresOn">Expires on</Label>
        <Input id="expiresOn" name="expiresOn" type="date" />
      </div>
      <SubmitButton disabled={isDisabled} label="Generate SMTP passphrase" />
      <PassphraseResult state={state} />
    </form>
  );
}

export function RegeneratePassphraseForm({
  smtpAccountId,
}: {
  smtpAccountId: string;
}) {
  const [state, action] = useFormState(regenerateSmtpPassphraseAction, initialState);

  return (
    <form action={action} className="grid gap-3">
      <input type="hidden" name="smtpAccountId" value={smtpAccountId} />
      <SubmitButton label="Regenerate" appearance="outline" />
      <PassphraseResult state={state} />
    </form>
  );
}

function SubmitButton({
  disabled,
  label,
  appearance = "default",
}: {
  disabled?: boolean;
  label: string;
  appearance?: "default" | "outline";
}) {
  const { pending } = useFormStatus();

  return (
    <Button htmlType="submit" disabled={disabled || pending} type={appearance === "outline" ? "outlined" : "solid"} variant="primary" className="w-fit">
      {appearance === "outline" ? (
        <RefreshCw className="h-4 w-4" />
      ) : (
        <KeyRound className="h-4 w-4" />
      )}
      {pending ? "Working..." : label}
    </Button>
  );
}

function PassphraseResult({ state }: { state: SmtpCredentialState }) {
  if (state.error) {
    return (
      <div className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
        {state.error}
      </div>
    );
  }

  if (!state.passphrase) {
    return null;
  }

  return (
    <div className="rounded-md border border-amber-200 bg-amber-50 p-3">
      <div className="text-sm font-medium text-amber-950">Passphrase visible once</div>
      <div className="mt-2 flex items-center gap-2">
        <code className="min-w-0 flex-1 overflow-x-auto rounded-md bg-white px-3 py-2 text-sm text-slate-950">
          {state.passphrase}
        </code>
        <Button
          htmlType="button"
          type="outlined"
          variant="primary"
          size="icon"
          onClick={() => navigator.clipboard.writeText(state.passphrase || "")}
        >
          <Copy className="h-4 w-4" />
          <span className="sr-only">Copy passphrase</span>
        </Button>
      </div>
    </div>
  );
}
