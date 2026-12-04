import { prisma } from "@neup/core/database/prisma";
import { useAccount, type ActiveAccount } from "@/services/account";

export type AccountSettingsAccount = {
  id: string;
  connectionId: string;
  neupid: string;
  displayName: string;
  displayImage: string | null;
  lastActive: string | null;
  lastSynced: string | null;
  status: string;
};

export type AccountSettingsMailbox = {
  id: string;
  email: string;
  createdOn: string;
  lastChecked: string | null;
  mailCount: number;
};

export type CreateAccountInput = {
  connectionId: string;
  neupid: string;
  displayName: string;
  displayImage?: string | null;
  status: string;
};

export type CreateMailboxInput = {
  email: string;
};

export async function getAccountSettings() {
  const [accounts, mailboxes] = await Promise.all([
    prisma.connectedAccount.findMany({
      orderBy: {
        displayName: "asc",
      },
    }),
    prisma.mailbox.findMany({
      include: {
        _count: {
          select: {
            mailBodies: true,
          },
        },
      },
      orderBy: {
        createdOn: "desc",
      },
    }),
  ]);

  return {
    accounts: accounts.map<AccountSettingsAccount>((account) => ({
      id: account.id,
      connectionId: account.connectionId,
      neupid: account.neupid,
      displayName: account.displayName,
      displayImage: account.displayImage,
      lastActive: account.lastActive?.toISOString() ?? null,
      lastSynced: account.lastSynced?.toISOString() ?? null,
      status: account.status,
    })),
    mailboxes: mailboxes.map<AccountSettingsMailbox>((mailbox) => ({
      id: mailbox.id,
      email: mailbox.email,
      createdOn: mailbox.createdOn.toISOString(),
      lastChecked: mailbox.lastChecked?.toISOString() ?? null,
      mailCount: mailbox._count.mailBodies,
    })),
  };
}

export async function createAccount(input: CreateAccountInput) {
  return prisma.connectedAccount.create({
    data: {
      connectionId: input.connectionId,
      neupid: input.neupid,
      displayName: input.displayName,
      displayImage: input.displayImage || null,
      lastActive: null,
      lastSynced: null,
      status: input.status,
    },
  });
}

export async function createMailbox(input: CreateMailboxInput) {
  const existingMailbox = await prisma.mailbox.findFirst({
    where: {
      email: input.email,
    },
  });

  if (existingMailbox) {
    return existingMailbox;
  }

  return prisma.mailbox.create({
    data: {
      email: input.email,
      createdOn: new Date(),
      lastChecked: null,
    },
  });
}

export async function getOrCreateActiveAccount(authAccountToken: string | null | undefined): Promise<ActiveAccount | null> {
  return useAccount(authAccountToken);
}
