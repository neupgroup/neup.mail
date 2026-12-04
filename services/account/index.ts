import { prisma } from "@neup/core/database/prisma";
import { logica } from "@neup/logica";
import { getNeupBridgeEnvironment } from "@neup/logica/account/environment";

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

  const account = await prisma.connectedAccount.findFirst({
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

  const env = getNeupBridgeEnvironment();

  const response = await logica.account(identity.accountId).connection.create({
    authAccountToken: identity.authAccountToken,
    appId: env.appId,
    appSecret: env.appSecret,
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

  const remoteInfo = await logica.account.lookup.current.get(identity.authAccountToken, [
    "accountId",
    "connectionId",
    "displayName",
    "displayImage",
  ]);
  if (!remoteInfo.ok || !remoteInfo.body.success) {
    throw new Error(remoteInfo.body.error ?? "Unable to load the connected Neup account.");
  }

  return {
    accountId: remoteInfo.body.accountId ?? identity.accountId,
    connectionId: remoteInfo.body.connectionId ?? response.body?.connectionId ?? identity.accountId,
    displayName: remoteInfo.body.displayName ?? identity.displayName,
    displayImage: remoteInfo.body.displayImage ?? identity.displayImage,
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

  const existingAccount = await prisma.connectedAccount.findFirst({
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
    const updatedAccount = await prisma.connectedAccount.update({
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

  const account = await prisma.connectedAccount.create({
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
    const account = await prisma.connectedAccount.update({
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
