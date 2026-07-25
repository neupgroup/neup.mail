
Object.defineProperty(exports, "__esModule", { value: true });

const {
  PrismaClientKnownRequestError,
  PrismaClientUnknownRequestError,
  PrismaClientRustPanicError,
  PrismaClientInitializationError,
  PrismaClientValidationError,
  NotFoundError,
  getPrismaClient,
  sqltag,
  empty,
  join,
  raw,
  skip,
  Decimal,
  Debug,
  objectEnumValues,
  makeStrictEnum,
  Extensions,
  warnOnce,
  defineDmmfProperty,
  Public,
  getRuntime
} = require('./runtime/wasm.js')


const Prisma = {}

exports.Prisma = Prisma
exports.$Enums = {}

/**
 * Prisma Client JS version: 5.22.0
 * Query Engine version: 605197351a3c8bdd595af2d2a9bc3025bca48ea2
 */
Prisma.prismaVersion = {
  client: "5.22.0",
  engine: "605197351a3c8bdd595af2d2a9bc3025bca48ea2"
}

Prisma.PrismaClientKnownRequestError = PrismaClientKnownRequestError;
Prisma.PrismaClientUnknownRequestError = PrismaClientUnknownRequestError
Prisma.PrismaClientRustPanicError = PrismaClientRustPanicError
Prisma.PrismaClientInitializationError = PrismaClientInitializationError
Prisma.PrismaClientValidationError = PrismaClientValidationError
Prisma.NotFoundError = NotFoundError
Prisma.Decimal = Decimal

/**
 * Re-export of sql-template-tag
 */
Prisma.sql = sqltag
Prisma.empty = empty
Prisma.join = join
Prisma.raw = raw
Prisma.validator = Public.validator

/**
* Extensions
*/
Prisma.getExtensionContext = Extensions.getExtensionContext
Prisma.defineExtension = Extensions.defineExtension

/**
 * Shorthand utilities for JSON filtering
 */
Prisma.DbNull = objectEnumValues.instances.DbNull
Prisma.JsonNull = objectEnumValues.instances.JsonNull
Prisma.AnyNull = objectEnumValues.instances.AnyNull

Prisma.NullTypes = {
  DbNull: objectEnumValues.classes.DbNull,
  JsonNull: objectEnumValues.classes.JsonNull,
  AnyNull: objectEnumValues.classes.AnyNull
}





/**
 * Enums
 */
exports.Prisma.TransactionIsolationLevel = makeStrictEnum({
  ReadUncommitted: 'ReadUncommitted',
  ReadCommitted: 'ReadCommitted',
  RepeatableRead: 'RepeatableRead',
  Serializable: 'Serializable'
});

exports.Prisma.AccountScalarFieldEnum = {
  id: 'id',
  connectionId: 'connectionId',
  neupid: 'neupid',
  displayName: 'displayName',
  displayImage: 'displayImage',
  lastActive: 'lastActive',
  lastSynced: 'lastSynced',
  status: 'status'
};

exports.Prisma.MailboxScalarFieldEnum = {
  id: 'id',
  email: 'email',
  createdOn: 'createdOn',
  lastChecked: 'lastChecked'
};

exports.Prisma.MailBodyScalarFieldEnum = {
  id: 'id',
  owner: 'owner',
  subject: 'subject',
  body: 'body',
  attachments: 'attachments',
  direction: 'direction',
  folder: 'folder',
  tags: 'tags',
  doneOn: 'doneOn',
  status: 'status'
};

exports.Prisma.SmtpAccountScalarFieldEnum = {
  id: 'id',
  accountId: 'accountId',
  mailboxId: 'mailboxId',
  passphrase: 'passphrase',
  expiresOn: 'expiresOn',
  status: 'status',
  createdOn: 'createdOn'
};

exports.Prisma.SortOrder = {
  asc: 'asc',
  desc: 'desc'
};

exports.Prisma.QueryMode = {
  default: 'default',
  insensitive: 'insensitive'
};

exports.Prisma.NullsOrder = {
  first: 'first',
  last: 'last'
};


exports.Prisma.ModelName = {
  Account: 'Account',
  Mailbox: 'Mailbox',
  MailBody: 'MailBody',
  SmtpAccount: 'SmtpAccount'
};
/**
 * Create the Client
 */
const config = {
  "generator": {
    "name": "client",
    "provider": {
      "fromEnvVar": null,
      "value": "prisma-client-js"
    },
    "output": {
      "value": "/Users/neupkishor/Code/neup.mail/prisma/client",
      "fromEnvVar": null
    },
    "config": {
      "engineType": "library"
    },
    "binaryTargets": [
      {
        "fromEnvVar": null,
        "value": "darwin-arm64",
        "native": true
      }
    ],
    "previewFeatures": [
      "driverAdapters"
    ],
    "sourceFilePath": "/Users/neupkishor/Code/neup.mail/prisma/schema.prisma",
    "isCustomOutput": true
  },
  "relativeEnvPaths": {
    "rootEnvPath": null,
    "schemaEnvPath": "../../.env"
  },
  "relativePath": "..",
  "clientVersion": "5.22.0",
  "engineVersion": "605197351a3c8bdd595af2d2a9bc3025bca48ea2",
  "datasourceNames": [
    "db"
  ],
  "activeProvider": "postgresql",
  "postinstall": false,
  "inlineDatasources": {
    "db": {
      "url": {
        "fromEnvVar": "DATABASE_URL",
        "value": null
      }
    }
  },
  "inlineSchema": "generator client {\n  provider        = \"prisma-client-js\"\n  output          = \"./client\"\n  previewFeatures = [\"driverAdapters\"]\n}\n\ndatasource db {\n  provider          = \"postgresql\"\n  url               = env(\"DATABASE_URL\")\n  shadowDatabaseUrl = env(\"SHADOW_DATABASE_URL\")\n}\n\nmodel Account {\n  id           String        @id @default(cuid())\n  connectionId String\n  neupid       String\n  displayName  String\n  displayImage String?\n  lastActive   DateTime?\n  lastSynced   DateTime?\n  status       String\n  smtpAccounts SmtpAccount[]\n\n  @@map(\"account\")\n}\n\nmodel Mailbox {\n  id           String        @id @default(cuid())\n  email        String\n  createdOn    DateTime\n  lastChecked  DateTime?\n  mailBodies   MailBody[]\n  smtpAccounts SmtpAccount[]\n\n  @@map(\"mailbox\")\n}\n\nmodel MailBody {\n  id          String    @id @default(cuid())\n  owner       String\n  mailbox     Mailbox   @relation(fields: [owner], references: [id])\n  subject     String\n  body        String\n  attachments Json[]\n  direction   String\n  folder      String\n  tags        Json[]\n  doneOn      DateTime?\n  status      String\n\n  @@map(\"mailbody\")\n}\n\nmodel SmtpAccount {\n  id         String    @id @default(cuid())\n  accountId  String\n  account    Account   @relation(fields: [accountId], references: [id])\n  mailboxId  String\n  mailbox    Mailbox   @relation(fields: [mailboxId], references: [id])\n  passphrase String\n  expiresOn  DateTime?\n  status     String\n  createdOn  DateTime\n\n  @@map(\"smtp_account\")\n}\n",
  "inlineSchemaHash": "f62d6d6ab05a19337ab19b86e0f012d84460e1de3d59a0e0c28c769c2a417f1d",
  "copyEngine": true
}
config.dirname = '/'

config.runtimeDataModel = JSON.parse("{\"models\":{\"Account\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"connectionId\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"neupid\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"displayName\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"displayImage\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"lastActive\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"lastSynced\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"status\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"smtpAccounts\",\"kind\":\"object\",\"type\":\"SmtpAccount\",\"relationName\":\"AccountToSmtpAccount\"}],\"dbName\":\"account\"},\"Mailbox\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"email\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"createdOn\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"lastChecked\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"mailBodies\",\"kind\":\"object\",\"type\":\"MailBody\",\"relationName\":\"MailBodyToMailbox\"},{\"name\":\"smtpAccounts\",\"kind\":\"object\",\"type\":\"SmtpAccount\",\"relationName\":\"MailboxToSmtpAccount\"}],\"dbName\":\"mailbox\"},\"MailBody\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"owner\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"mailbox\",\"kind\":\"object\",\"type\":\"Mailbox\",\"relationName\":\"MailBodyToMailbox\"},{\"name\":\"subject\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"body\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"attachments\",\"kind\":\"scalar\",\"type\":\"Json\"},{\"name\":\"direction\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"folder\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"tags\",\"kind\":\"scalar\",\"type\":\"Json\"},{\"name\":\"doneOn\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"status\",\"kind\":\"scalar\",\"type\":\"String\"}],\"dbName\":\"mailbody\"},\"SmtpAccount\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"accountId\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"account\",\"kind\":\"object\",\"type\":\"Account\",\"relationName\":\"AccountToSmtpAccount\"},{\"name\":\"mailboxId\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"mailbox\",\"kind\":\"object\",\"type\":\"Mailbox\",\"relationName\":\"MailboxToSmtpAccount\"},{\"name\":\"passphrase\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"expiresOn\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"status\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"createdOn\",\"kind\":\"scalar\",\"type\":\"DateTime\"}],\"dbName\":\"smtp_account\"}},\"enums\":{},\"types\":{}}")
defineDmmfProperty(exports.Prisma, config.runtimeDataModel)
config.engineWasm = {
  getRuntime: () => require('./query_engine_bg.js'),
  getQueryEngineWasmModule: async () => {
    const loader = (await import('#wasm-engine-loader')).default
    const engine = (await loader).default
    return engine 
  }
}

config.injectableEdgeEnv = () => ({
  parsed: {
    DATABASE_URL: typeof globalThis !== 'undefined' && globalThis['DATABASE_URL'] || typeof process !== 'undefined' && process.env && process.env.DATABASE_URL || undefined
  }
})

if (typeof globalThis !== 'undefined' && globalThis['DEBUG'] || typeof process !== 'undefined' && process.env && process.env.DEBUG || undefined) {
  Debug.enable(typeof globalThis !== 'undefined' && globalThis['DEBUG'] || typeof process !== 'undefined' && process.env && process.env.DEBUG || undefined)
}

const PrismaClient = getPrismaClient(config)
exports.PrismaClient = PrismaClient
Object.assign(exports, Prisma)

