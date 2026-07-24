CREATE TABLE "mailbox" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "createdOn" TIMESTAMP(3) NOT NULL,
    "lastChecked" TIMESTAMP(3),

    CONSTRAINT "mailbox_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "mailbody" (
    "id" TEXT NOT NULL,
    "owner" TEXT NOT NULL,
    "subject" TEXT NOT NULL,
    "body" TEXT NOT NULL,
    "attachments" JSONB[] NOT NULL,
    "direction" TEXT NOT NULL,
    "folder" TEXT NOT NULL,
    "tags" JSONB[] NOT NULL,
    "doneOn" TIMESTAMP(3),
    "status" TEXT NOT NULL,

    CONSTRAINT "mailbody_pkey" PRIMARY KEY ("id")
);

ALTER TABLE "mailbody" ADD CONSTRAINT "mailbody_owner_fkey" FOREIGN KEY ("owner") REFERENCES "mailbox"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
