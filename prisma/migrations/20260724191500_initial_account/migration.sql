CREATE TABLE "account" (
    "id" TEXT NOT NULL,
    "connectionId" TEXT NOT NULL,
    "neupid" TEXT NOT NULL,
    "displayName" TEXT NOT NULL,
    "displayImage" TEXT,
    "lastActive" TIMESTAMP(3),
    "status" TEXT NOT NULL,

    CONSTRAINT "account_pkey" PRIMARY KEY ("id")
);
