CREATE TABLE "smtp_account" (
    "id" TEXT NOT NULL,
    "accountId" TEXT NOT NULL,
    "mailboxId" TEXT NOT NULL,
    "passphrase" TEXT NOT NULL,
    "expiresOn" TIMESTAMP(3),
    "status" TEXT NOT NULL,
    "createdOn" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "smtp_account_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "smtp_account_accountId_idx" ON "smtp_account"("accountId");

CREATE INDEX "smtp_account_mailboxId_idx" ON "smtp_account"("mailboxId");

ALTER TABLE "smtp_account" ADD CONSTRAINT "smtp_account_accountId_fkey" FOREIGN KEY ("accountId") REFERENCES "account"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "smtp_account" ADD CONSTRAINT "smtp_account_mailboxId_fkey" FOREIGN KEY ("mailboxId") REFERENCES "mailbox"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
