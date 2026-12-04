CREATE TABLE "organizations_identity" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "name" VARCHAR NOT NULL,
    "domain" VARCHAR NOT NULL,
    "displayImage" VARCHAR,

    CONSTRAINT "organizations_identity_pkey" PRIMARY KEY ("id")
);

ALTER TABLE "identities"
    RENAME COLUMN "Organization" TO "organization_metadata";

ALTER TABLE "identities"
    ALTER COLUMN "organization_metadata" SET DEFAULT '{}'::jsonb;

ALTER TABLE "identities"
    ADD COLUMN "Organization" UUID;

ALTER TABLE "identities"
    ADD CONSTRAINT "identities_Organization_fkey"
    FOREIGN KEY ("Organization") REFERENCES "organizations_identity"("id")
    ON DELETE SET NULL ON UPDATE CASCADE;
