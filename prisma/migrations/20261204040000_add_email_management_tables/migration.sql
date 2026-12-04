CREATE TYPE "EmailMessageStatus" AS ENUM ('opened', 'unopened');

CREATE TABLE "accounts" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "display_name" TEXT NOT NULL,
    "display_image" TEXT,
    "neupid" TEXT NOT NULL,
    "status" TEXT NOT NULL,

    CONSTRAINT "accounts_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "domains" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "domain_name" TEXT NOT NULL,
    "status" TEXT NOT NULL,

    CONSTRAINT "domains_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "email_addresses" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "email" TEXT NOT NULL,
    "domain_id" UUID NOT NULL,
    "account_id" UUID,
    "status" TEXT NOT NULL,

    CONSTRAINT "email_addresses_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "email_messages" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "email_id" UUID,
    "subject" TEXT NOT NULL,
    "body" TEXT NOT NULL,
    "attachments" JSONB[] NOT NULL DEFAULT ARRAY[]::JSONB[],
    "sender_meta" JSONB NOT NULL DEFAULT '{}'::JSONB,
    "receipent_meta" JSONB NOT NULL DEFAULT '{}'::JSONB,
    "status" "EmailMessageStatus" NOT NULL DEFAULT 'unopened',
    "mailer_identifier" TEXT NOT NULL,
    "received_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "email_messages_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "email_addresses_domain_id_idx" ON "email_addresses"("domain_id");
CREATE INDEX "email_addresses_account_id_idx" ON "email_addresses"("account_id");
CREATE UNIQUE INDEX "email_messages_mailer_identifier_key" ON "email_messages"("mailer_identifier");
CREATE INDEX "email_messages_email_id_idx" ON "email_messages"("email_id");
CREATE INDEX "email_messages_received_at_idx" ON "email_messages"("received_at");

ALTER TABLE "email_addresses"
    ADD CONSTRAINT "email_addresses_domain_id_fkey"
    FOREIGN KEY ("domain_id") REFERENCES "domains"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "email_addresses"
    ADD CONSTRAINT "email_addresses_account_id_fkey"
    FOREIGN KEY ("account_id") REFERENCES "accounts"("id") ON DELETE SET NULL ON UPDATE CASCADE;

ALTER TABLE "email_messages"
    ADD CONSTRAINT "email_messages_email_id_fkey"
    FOREIGN KEY ("email_id") REFERENCES "email_addresses"("id") ON DELETE SET NULL ON UPDATE CASCADE;
