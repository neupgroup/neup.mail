import { prisma } from "@/core/database/prisma";
import { createIndividualConnection } from "@/logica/neupid/connections";
import { getNeupConnectionAccountInfo } from "@/logica/neupid";

export type ActiveAccount = {
  id: string;
  connectionId: string;
  neupid: string;
  displayName: string;
  displayImage: string | null;
};

type NeupIdTokenPayload = {
  aid?: string;
  accountId?: string;
  nid?: string;
  neupId?: string;
  neupid?: string;
  displayName?: string;
  name?: string;
  fullName?: string;
  workingProfileDisplayName?: string;
  displayImage?: string;
  image?: string;
  avatar?: string;
  avatarUrl?: string;
  [claim: string]: unknown;
};

type AccountIdentity = {
  authAccountToken: string;
  accountId: string;
  neupid: string;
  displayName: string;
  displayImage: string | null;
};

type RemoteAccount = {
  accountId: string;
  connectionId: string;
  displayName: string;
  displayImage: string | null;
};

function b64urlToBase64(input: string): string {
  const base64 = input.replace(/-/g, "+").replace(/_/g, "/");
  const pad = base64.length % 4;
  return pad ? base64 + "=".repeat(4 - pad) : base64;
}

function decodeNeupIdToken(token: string | null | undefined): NeupIdTokenPayload | null {
  const trimmed = token?.trim();
  if (!trimmed) return null;

  const parts = trimmed.split(".");
  if (parts.length !== 3) return null;

  try {
    return JSON.parse(atob(b64urlToBase64(parts[1]))) as NeupIdTokenPayload;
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

function getAccountIdentity(authAccountToken: string | null | undefined): AccountIdentity | null {
  const token = authAccountToken?.trim();
  if (!token) return null;

  const payload = decodeNeupIdToken(token);
  if (!payload) return null;

  const accountId = readStringClaim(payload, "aid", "accountId");
  if (!accountId) {
    throw new Error("Authenticated account token is missing an account id.");
  }

  const neupid = readStringClaim(payload, "nid", "neupId", "neupid") ?? accountId;
  const displayName =
    readStringClaim(payload, "displayName", "name", "fullName", "workingProfileDisplayName") ??
    neupid;
  const displayImage = readStringClaim(payload, "displayImage", "image", "avatar", "avatarUrl");

  return {
    authAccountToken: token,
    accountId,
    neupid,
    displayName,
    displayImage,
  };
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

function prepareRemoteAccountEnvironment(): void {
  const neupAuthUrl = resolveNeupAuthUrl();
  if (neupAuthUrl && !process.env.NEUP_AUTH_URL?.trim()) {
    process.env.NEUP_AUTH_URL = neupAuthUrl;
  }

  if (
    !process.env.NEUP_AUTH_URL?.trim() ||
    !process.env.NEUP_APP_ID?.trim() ||
    !process.env.NEUP_APP_SECRET?.trim()
  ) {
    throw new Error(
      "NEUP_AUTH_URL or AUTH_API_BASEPATH, plus NEUP_APP_ID and NEUP_APP_SECRET, are required before creating an account.",
    );
  }
}

function toActiveAccount(account: {
  id: string;
  connectionId: string;
  neupid: string;
  displayName: string;
  displayImage: string | null;
}): ActiveAccount {
  return {
    id: account.id,
    connectionId: account.connectionId,
    neupid: account.neupid,
    displayName: account.displayName,
    displayImage: account.displayImage,
  };
}

export async function checkAccountExistence(
  authAccountToken: string | null | undefined,
): Promise<ActiveAccount | null> {
  const identity = getAccountIdentity(authAccountToken);
  if (!identity) return null;

  const account = await prisma.account.findFirst({
    where: {
      OR: [
        { connectionId: identity.accountId },
        { neupid: identity.neupid },
      ],
    },
    orderBy: {
      lastActive: "desc",
    },
  });

  return account ? toActiveAccount(account) : null;
}

export async function createRemoteAccount(
  authAccountToken: string | null | undefined,
): Promise<RemoteAccount> {
  const identity = getAccountIdentity(authAccountToken);
  if (!identity) {
    throw new Error("Authenticated account token is required before creating a remote account.");
  }

  prepareRemoteAccountEnvironment();

  const response = await createIndividualConnection({
    accountId: identity.accountId,
    authAccountToken: identity.authAccountToken,
    appId: process.env.NEUP_APP_ID!,
    appSecret: process.env.NEUP_APP_SECRET!,
  });

  console.log("[account] createRemoteAccount logica response", {
    ok: response.ok,
    status: response.status,
    body: response.body,
  });

  if (!response.ok && response.status !== 409) {
    const bridgeError = response.body?.error ?? response.body?.error_description ?? `HTTP ${response.status}`;
    throw new Error(`Remote account creation failed: ${bridgeError}`);
  }

  const remoteInfo = await getNeupConnectionAccountInfo(identity.authAccountToken);

  console.log("[account] createRemoteAccount remote info", remoteInfo);

  return {
    accountId: remoteInfo.accountId,
    connectionId: remoteInfo.connectionId,
    displayName: remoteInfo.displayName,
    displayImage: remoteInfo.displayImage,
  };
}

export async function createLocalAccount(
  authAccountToken: string | null | undefined,
  remoteAccount: RemoteAccount,
): Promise<ActiveAccount> {
  const identity = getAccountIdentity(authAccountToken);
  if (!identity) {
    throw new Error("Authenticated account token is required before creating a local account.");
  }

  const existingAccount = await prisma.account.findFirst({
    where: {
      OR: [
        { connectionId: remoteAccount.connectionId },
        { neupid: identity.neupid },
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
        connectionId: remoteAccount.connectionId,
        neupid: identity.neupid,
        displayName: remoteAccount.displayName || identity.displayName,
        displayImage: remoteAccount.displayImage ?? identity.displayImage,
        lastActive: new Date(),
        lastSynced: new Date(),
        status: existingAccount.status || "active",
      },
    });

    return toActiveAccount(updatedAccount);
  }

  const account = await prisma.account.create({
    data: {
      connectionId: remoteAccount.connectionId,
      neupid: identity.neupid,
      displayName: remoteAccount.displayName || identity.displayName,
      displayImage: remoteAccount.displayImage ?? identity.displayImage,
      lastActive: new Date(),
      lastSynced: new Date(),
      status: "active",
    },
  });

  return toActiveAccount(account);
}

export async function useAccount(
  authAccountToken: string | null | undefined,
): Promise<ActiveAccount | null> {
  const identity = getAccountIdentity(authAccountToken);
  if (!identity) return null;

  const existingAccount = await checkAccountExistence(identity.authAccountToken);
  if (existingAccount) {
    const account = await prisma.account.update({
      where: {
        id: existingAccount.id,
      },
      data: {
        lastActive: new Date(),
      },
    });

    return toActiveAccount(account);
  }

  const remoteAccount = await createRemoteAccount(identity.authAccountToken);
  return createLocalAccount(identity.authAccountToken, remoteAccount);
}
