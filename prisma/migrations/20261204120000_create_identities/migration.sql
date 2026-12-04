CREATE TABLE "identities" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "email" VARCHAR NOT NULL,
    "name" VARCHAR NOT NULL,
    "Organization" JSONB NOT NULL DEFAULT '{}'::jsonb,
    "image" VARCHAR,
    "details" JSONB NOT NULL DEFAULT '{}'::jsonb,

    CONSTRAINT "identities_pkey" PRIMARY KEY ("id")
);
