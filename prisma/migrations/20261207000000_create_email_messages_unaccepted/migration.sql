CREATE TYPE "EmailMessageUnacceptedDisposition" AS ENUM ('quarrantine', 'reject');

CREATE TABLE "emails_messages_unaccepted" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "disposition" "EmailMessageUnacceptedDisposition" NOT NULL,
    "summary" TEXT NOT NULL,
    "body" TEXT NOT NULL,
    "from" TEXT NOT NULL,
    "to" TEXT[] NOT NULL,
    "reason" VARCHAR(128) NOT NULL,
    "identifier" TEXT NOT NULL,

    CONSTRAINT "emails_messages_unaccepted_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "emails_messages_unaccepted_identifier_key" ON "emails_messages_unaccepted"("identifier");
