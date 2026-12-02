import { timingSafeEqual } from "node:crypto";

import { prisma } from "@neup/core/database/prisma";

export type ValidateSmtpSecurityInput = {
  email: string;
  password: string;
};

export type ValidateSecurityRequestPayload = ValidateSmtpSecurityInput;

export type ValidateSecuritySuccessPayload = {
  valid: true;
  accountId: string;
  accountNeupid: string;
  mailboxId: string;
  mailboxEmail: string;
  smtpAccountId: string;
};

export type ValidateSecurityFailurePayload = {
  valid: false;
  error?: string;
};

export type ValidateSecurityResponsePayload =
  | ValidateSecuritySuccessPayload
  | ValidateSecurityFailurePayload;

export async function validateSmtpSecurity(input: ValidateSmtpSecurityInput) {
  const email = input.email.trim().toLowerCase();
  const password = input.password.trim();

  if (!email || !password) {
    return null;
  }

  const now = new Date();
  const smtpAccounts = await prisma.smtpAccount.findMany({
    where: {
      status: "active",
      mailbox: {
        email: {
          equals: email,
          mode: "insensitive",
        },
      },
      OR: [
        {
          expiresOn: null,
        },
        {
          expiresOn: {
            gt: now,
          },
        },
      ],
    },
    include: {
      account: true,
      mailbox: true,
    },
  });

  const matchedAccount = smtpAccounts.find((smtpAccount) =>
    safeCompare(smtpAccount.passphrase, password),
  );

  if (!matchedAccount) {
    return null;
  }

  return {
    accountId: matchedAccount.accountId,
    accountNeupid: matchedAccount.account.neupid,
    mailboxId: matchedAccount.mailboxId,
    mailboxEmail: matchedAccount.mailbox.email,
    smtpAccountId: matchedAccount.id,
  } satisfies Omit<ValidateSecuritySuccessPayload, "valid">;
}

function safeCompare(left: string, right: string) {
  const leftBuffer = Buffer.from(left);
  const rightBuffer = Buffer.from(right);

  if (leftBuffer.length !== rightBuffer.length) {
    return false;
  }

  return timingSafeEqual(leftBuffer, rightBuffer);
}
