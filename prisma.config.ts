import "dotenv/config";
import { defineConfig, env } from "prisma/config";

// Configures schema and connection URLs for Prisma CLI commands.
export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: env("DATABASE_URL"),
    shadowDatabaseUrl: process.env.SHADOW_DATABASE_URL,
  },
});
