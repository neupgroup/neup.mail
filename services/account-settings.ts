import { prisma } from "@/core/database/prisma";
import { getNeupConnectionAccountInfo } from "@/logica/neupid";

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

export type ActiveAccount = {
  id: string;
  connectionId: string;
  neupid: string;
  displayName: string;
  displayImage: string | null;
};

type NeupIdTokenPayload = {
  aid?: string;
  sid?: string;
  skey?: string;
  nid?: string;
  guest?: boolean | number;
  iat?: number;
  exp?: number;
  [claim: string]: unknown;
};

function b64urlToBase64(input: string): string {
  const base64 = input.replace(/-/g, "+").replace(/_/g, "/");
  const pad = base64.length % 4;
  return pad ? base64 + "=".repeat(4 - pad) : base64;
}

function b64urlDecode(input: string): string {
  return atob(b64urlToBase64(input));
}

function decodeNeupIdToken(token: string | null | undefined): NeupIdTokenPayload | null {
  const trimmed = token?.trim();
  if (!trimmed) return null;

  const parts = trimmed.split(".");
  if (parts.length !== 3) return null;

  try {
    return JSON.parse(b64urlDecode(parts[1])) as NeupIdTokenPayload;
  } catch {
    return null;
  }
}

function readStringClaim(payload: NeupIdTokenPayload, ...keys: string[]): string | null {
  for (const key of keys) {
    const value = payload[key];
    if (typeof value !== "string") continue;

    const trimmed = value.trim();
    if (trimmed) return trimmed;
  }

  return null;
}

function buildDisplayName(payload: NeupIdTokenPayload, neupid: string, connectionId: string): string {
  return readStringClaim(payload, "displayName", "name", "fullName", "workingProfileDisplayName")
    ?? neupid
    ?? connectionId;
}

function canNotifyNeupAccount(): boolean {
  const neupAuthUrl = resolveNeupAuthUrl();
  if (neupAuthUrl && !process.env.NEUP_AUTH_URL?.trim()) {
    process.env.NEUP_AUTH_URL = neupAuthUrl;
  }

  return Boolean(
    neupAuthUrl
      && process.env.NEUP_APP_ID?.trim()
      && process.env.NEUP_APP_SECRET?.trim()
  );
}

function resolveNeupAuthUrl(): string | null {
  const configuredUrl = process.env.NEUP_AUTH_URL?.trim();
  if (configuredUrl) return configuredUrl;

  const authApiBasePath = process.env.AUTH_API_BASEPATH?.trim();
  if (!authApiBasePath) return null;

  try {
    const url = new URL(authApiBasePath);
    url.pathname = url.pathname.replace(/\/bridge\/?$/, "") || "/";
    url.search = "";
    url.hash = "";
    return url.toString();
  } catch {
    return null;
  }
}

export async function getAccountSettings() {
  const [accounts, mailboxes] = await Promise.all([
    prisma.account.findMany({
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
  return prisma.account.create({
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
  const token = authAccountToken?.trim();
  if (!token) return null;

  const payload = decodeNeupIdToken(authAccountToken);
  if (!payload) return null;

  const bridgeAccount = canNotifyNeupAccount()
    ? await getNeupConnectionAccountInfo(token)
    : null;

  const connectionId = bridgeAccount?.connectionId ?? readStringClaim(payload, "aid", "accountId");
  if (!connectionId) {
    throw new Error("Authenticated account token is missing an account id.");
  }

  const neupid = readStringClaim(payload, "nid", "neupId", "neupid") ?? bridgeAccount?.accountId ?? connectionId;
  const displayName = bridgeAccount?.displayName ?? buildDisplayName(payload, neupid, connectionId);
  const displayImage = bridgeAccount?.displayImage ?? readStringClaim(payload, "displayImage", "image", "avatar", "avatarUrl");
  const syncedAt = bridgeAccount ? new Date() : null;

  const existingAccount = await prisma.account.findFirst({
    where: {
      OR: [
        { connectionId },
        { neupid },
      ],
    },
    orderBy: {
      lastActive: "desc",
    },
  });

  if (existingAccount) {
    const updatedAccount = await prisma.account.update({
      where: {
        id: existingAccount.id,
      },
      data: {
        connectionId,
        neupid,
        displayName,
        displayImage,
        lastActive: new Date(),
        ...(syncedAt ? { lastSynced: syncedAt } : {}),
        status: existingAccount.status || "active",
      },
    });

    return {
      id: updatedAccount.id,
      connectionId: updatedAccount.connectionId,
      neupid: updatedAccount.neupid,
      displayName: updatedAccount.displayName,
      displayImage: updatedAccount.displayImage,
    };
  }

  if (!bridgeAccount) {
    throw new Error("NEUP_AUTH_URL or AUTH_API_BASEPATH, plus NEUP_APP_ID and NEUP_APP_SECRET, are required before creating a local account.");
  }

  const account = await prisma.account.create({
    data: {
      connectionId,
      neupid,
      displayName,
      displayImage,
      lastActive: new Date(),
      lastSynced: syncedAt,
      status: "active",
    },
  });

  return {
    id: account.id,
    connectionId: account.connectionId,
    neupid: account.neupid,
    displayName: account.displayName,
    displayImage: account.displayImage,
  };
}
