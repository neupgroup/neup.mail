CREATE TABLE "draft_email_messages" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "account_id" TEXT NOT NULL,
    "from" TEXT NOT NULL,
    "to" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
    "to_cc" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
    "to_bcc" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
    "reply_to" TEXT,
    "subject" TEXT NOT NULL DEFAULT '',
    "body" TEXT NOT NULL DEFAULT '',
    "attachments" JSONB NOT NULL DEFAULT '[]'::JSONB,

    CONSTRAINT "draft_email_messages_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "draft_email_messages_account_id_fkey"
      FOREIGN KEY ("account_id") REFERENCES "account"("id")
      ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE INDEX "draft_email_messages_account_id_idx" ON "draft_email_messages"("account_id");
