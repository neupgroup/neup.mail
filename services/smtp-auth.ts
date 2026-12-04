import { randomBytes } from "node:crypto";

import { prisma } from "@neup/core/database/prisma";

export type SmtpAuthAccountOption = {
  id: string;
  displayName: string;
  neupid: string;
};

export type SmtpAuthMailboxOption = {
  id: string;
  email: string;
};

export type SmtpAuthRecord = {
  id: string;
  accountName: string;
  accountNeupid: string;
  mailboxEmail: string;
  expiresOn: string | null;
  status: string;
  createdOn: string;
};

export type CreateSmtpAccountInput = {
  accountId: string;
  mailboxId: string;
  expiresOn?: Date | null;
};

export async function getSmtpAuthSettings() {
  const [accounts, mailboxes, smtpAccounts] = await Promise.all([
    prisma.connectedAccount.findMany({
      orderBy: {
        displayName: "asc",
      },
    }),
    prisma.mailbox.findMany({
      orderBy: {
        email: "asc",
      },
    }),
    prisma.smtpAccount.findMany({
      include: {
        account: true,
        mailbox: true,
      },
      orderBy: {
        createdOn: "desc",
      },
    }),
  ]);

  return {
    accounts: accounts.map<SmtpAuthAccountOption>((account) => ({
      id: account.id,
      displayName: account.displayName,
      neupid: account.neupid,
    })),
    mailboxes: mailboxes.map<SmtpAuthMailboxOption>((mailbox) => ({
      id: mailbox.id,
      email: mailbox.email,
    })),
    smtpAccounts: smtpAccounts.map<SmtpAuthRecord>((smtpAccount) => ({
      id: smtpAccount.id,
      accountName: smtpAccount.account.displayName,
      accountNeupid: smtpAccount.account.neupid,
      mailboxEmail: smtpAccount.mailbox.email,
      expiresOn: smtpAccount.expiresOn?.toISOString() ?? null,
      status: smtpAccount.status,
      createdOn: smtpAccount.createdOn.toISOString(),
    })),
  };
}

export async function createSmtpAccount(input: CreateSmtpAccountInput) {
  const passphrase = generatePassphrase();
  const smtpAccount = await prisma.smtpAccount.create({
    data: {
      accountId: input.accountId,
      mailboxId: input.mailboxId,
      passphrase,
      expiresOn: input.expiresOn ?? null,
      status: "active",
      createdOn: new Date(),
    },
  });

  return {
    smtpAccountId: smtpAccount.id,
    passphrase,
  };
}

export async function regenerateSmtpPassphrase(smtpAccountId: string) {
  const passphrase = generatePassphrase();

  await prisma.smtpAccount.update({
    where: {
      id: smtpAccountId,
    },
    data: {
      passphrase,
      status: "active",
    },
  });

  return {
    smtpAccountId,
    passphrase,
  };
}

function generatePassphrase() {
  return `smtp_${randomBytes(24).toString("base64url")}`;
}
