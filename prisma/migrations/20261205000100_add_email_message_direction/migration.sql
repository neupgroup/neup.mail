CREATE TYPE "EmailMessageDirection" AS ENUM ('incoming', 'outgoing');

ALTER TABLE "email_messages"
ADD COLUMN "direction" "EmailMessageDirection" NOT NULL DEFAULT 'incoming';
