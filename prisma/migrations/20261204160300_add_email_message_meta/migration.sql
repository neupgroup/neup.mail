ALTER TABLE "email_messages"
ADD COLUMN "meta" JSONB NOT NULL DEFAULT '{}'::jsonb;
