import fs from "node:fs";
import path from "node:path";

const rootDir = process.cwd();
const envPath = path.join(rootDir, ".env");
const templatePath = path.join(rootDir, "prisma", "schema.template.prisma");
const schemaPath = path.join(rootDir, "prisma", "schema.prisma");

function readEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return {};

  const content = fs.readFileSync(filePath, "utf8");
  const result = {};

  for (const line of content.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#") || trimmed.startsWith("//")) continue;

    const match = trimmed.match(/^([A-Z0-9_]+)=(.*)$/i);
    if (!match) continue;

    const key = match[1];
    let value = match[2].trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    result[key] = value;
  }

  return result;
}

const env = { ...readEnvFile(envPath), ...process.env };
const provider = (env.DATABASE_PROVIDER || "postgresql").trim();

if (!provider) {
  throw new Error("DATABASE_PROVIDER is required");
}

const template = fs.readFileSync(templatePath, "utf8");
const schema = template.replace('provider          = "postgresql"', `provider          = "${provider}"`);

fs.writeFileSync(schemaPath, schema);
