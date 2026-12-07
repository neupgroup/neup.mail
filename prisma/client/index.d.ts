
/**
 * Client
**/

import * as runtime from './runtime/client.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model ConnectedAccount
 *
 */
export type ConnectedAccount = $Result.DefaultSelection<Prisma.$ConnectedAccountPayload>
/**
 * Model Account
 *
 */
export type Account = $Result.DefaultSelection<Prisma.$AccountPayload>
/**
 * Model Identity
 *
 */
export type Identity = $Result.DefaultSelection<Prisma.$IdentityPayload>
/**
 * Model OrganizationIdentity
 *
 */
export type OrganizationIdentity = $Result.DefaultSelection<Prisma.$OrganizationIdentityPayload>
/**
 * Model Domain
 *
 */
export type Domain = $Result.DefaultSelection<Prisma.$DomainPayload>
/**
 * Model EmailAddress
 *
 */
export type EmailAddress = $Result.DefaultSelection<Prisma.$EmailAddressPayload>
/**
 * Model EmailMessage
 *
 */
export type EmailMessage = $Result.DefaultSelection<Prisma.$EmailMessagePayload>
/**
 * Model DraftEmailMessage
 *
 */
export type DraftEmailMessage = $Result.DefaultSelection<Prisma.$DraftEmailMessagePayload>
/**
 * Model EmailMessageUnaccepted
 *
 */
export type EmailMessageUnaccepted = $Result.DefaultSelection<Prisma.$EmailMessageUnacceptedPayload>
/**
 * Model Mailbox
 *
 */
export type Mailbox = $Result.DefaultSelection<Prisma.$MailboxPayload>
/**
 * Model MailBody
 *
 */
export type MailBody = $Result.DefaultSelection<Prisma.$MailBodyPayload>
/**
 * Model SmtpAccount
 *
 */
export type SmtpAccount = $Result.DefaultSelection<Prisma.$SmtpAccountPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const EmailMessageStatus: {
  opened: 'opened',
  unopened: 'unopened'
};

export type EmailMessageStatus = (typeof EmailMessageStatus)[keyof typeof EmailMessageStatus]


export const EmailMessageDirection: {
  incoming: 'incoming',
  outgoing: 'outgoing'
};

export type EmailMessageDirection = (typeof EmailMessageDirection)[keyof typeof EmailMessageDirection]


export const EmailMessageUnacceptedDisposition: {
  quarrantine: 'quarrantine',
  reject: 'reject'
};

export type EmailMessageUnacceptedDisposition = (typeof EmailMessageUnacceptedDisposition)[keyof typeof EmailMessageUnacceptedDisposition]

}

export type EmailMessageStatus = $Enums.EmailMessageStatus

export const EmailMessageStatus: typeof $Enums.EmailMessageStatus

export type EmailMessageDirection = $Enums.EmailMessageDirection

export const EmailMessageDirection: typeof $Enums.EmailMessageDirection

export type EmailMessageUnacceptedDisposition = $Enums.EmailMessageUnacceptedDisposition

export const EmailMessageUnacceptedDisposition: typeof $Enums.EmailMessageUnacceptedDisposition

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient({
 *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
 * })
 * // Fetch zero or more ConnectedAccounts
 * const connectedAccounts = await prisma.connectedAccount.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://pris.ly/d/client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient({
   *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
   * })
   * // Fetch zero or more ConnectedAccounts
   * const connectedAccounts = await prisma.connectedAccount.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://pris.ly/d/client).
   */

  constructor(optionsArg ?: Prisma.PrismaClientConstructorArgs<ClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/orm/prisma-client/queries/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>

  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.connectedAccount`: Exposes CRUD operations for the **ConnectedAccount** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ConnectedAccounts
    * const connectedAccounts = await prisma.connectedAccount.findMany()
    * ```
    */
  get connectedAccount(): Prisma.ConnectedAccountDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.account`: Exposes CRUD operations for the **Account** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Accounts
    * const accounts = await prisma.account.findMany()
    * ```
    */
  get account(): Prisma.AccountDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.identity`: Exposes CRUD operations for the **Identity** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Identities
    * const identities = await prisma.identity.findMany()
    * ```
    */
  get identity(): Prisma.IdentityDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.organizationIdentity`: Exposes CRUD operations for the **OrganizationIdentity** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more OrganizationIdentities
    * const organizationIdentities = await prisma.organizationIdentity.findMany()
    * ```
    */
  get organizationIdentity(): Prisma.OrganizationIdentityDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.domain`: Exposes CRUD operations for the **Domain** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Domains
    * const domains = await prisma.domain.findMany()
    * ```
    */
  get domain(): Prisma.DomainDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.emailAddress`: Exposes CRUD operations for the **EmailAddress** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more EmailAddresses
    * const emailAddresses = await prisma.emailAddress.findMany()
    * ```
    */
  get emailAddress(): Prisma.EmailAddressDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.emailMessage`: Exposes CRUD operations for the **EmailMessage** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more EmailMessages
    * const emailMessages = await prisma.emailMessage.findMany()
    * ```
    */
  get emailMessage(): Prisma.EmailMessageDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.draftEmailMessage`: Exposes CRUD operations for the **DraftEmailMessage** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more DraftEmailMessages
    * const draftEmailMessages = await prisma.draftEmailMessage.findMany()
    * ```
    */
  get draftEmailMessage(): Prisma.DraftEmailMessageDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.emailMessageUnaccepted`: Exposes CRUD operations for the **EmailMessageUnaccepted** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more EmailMessageUnaccepteds
    * const emailMessageUnaccepteds = await prisma.emailMessageUnaccepted.findMany()
    * ```
    */
  get emailMessageUnaccepted(): Prisma.EmailMessageUnacceptedDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.mailbox`: Exposes CRUD operations for the **Mailbox** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Mailboxes
    * const mailboxes = await prisma.mailbox.findMany()
    * ```
    */
  get mailbox(): Prisma.MailboxDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.mailBody`: Exposes CRUD operations for the **MailBody** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more MailBodies
    * const mailBodies = await prisma.mailBody.findMany()
    * ```
    */
  get mailBody(): Prisma.MailBodyDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.smtpAccount`: Exposes CRUD operations for the **SmtpAccount** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more SmtpAccounts
    * const smtpAccounts = await prisma.smtpAccount.findMany()
    * ```
    */
  get smtpAccount(): Prisma.SmtpAccountDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 7.10.1
   * Query Engine version: d1b3f377ca835d73fd50954a5e22128b9ebdd6b8
   */
  export type PrismaVersion = {
    client: string
    engine: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * Resolved type of the argument passed to the `PrismaClient` constructor.
   *
   * When called without a narrower options type (the common case), this resolves
   * to `PrismaClientOptions` directly, which produces a clear TypeScript error
   * message (`not assignable to parameter of type 'PrismaClientOptions'`) when
   * the argument is missing or incomplete. When the user supplies a narrower
   * options type (e.g. via a literal), it falls back to `Subset` to keep
   * filtering out unknown properties.
   */
  export type PrismaClientConstructorArgs<Options extends PrismaClientOptions> =
    [PrismaClientOptions] extends [Options] ? PrismaClientOptions : Subset<Options, PrismaClientOptions>;

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      ((Without<T, U> & U) | (Without<U, T> & T)) & object
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    ConnectedAccount: 'ConnectedAccount',
    Account: 'Account',
    Identity: 'Identity',
    OrganizationIdentity: 'OrganizationIdentity',
    Domain: 'Domain',
    EmailAddress: 'EmailAddress',
    EmailMessage: 'EmailMessage',
    DraftEmailMessage: 'DraftEmailMessage',
    EmailMessageUnaccepted: 'EmailMessageUnaccepted',
    Mailbox: 'Mailbox',
    MailBody: 'MailBody',
    SmtpAccount: 'SmtpAccount'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]



  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "connectedAccount" | "account" | "identity" | "organizationIdentity" | "domain" | "emailAddress" | "emailMessage" | "draftEmailMessage" | "emailMessageUnaccepted" | "mailbox" | "mailBody" | "smtpAccount"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      ConnectedAccount: {
        payload: Prisma.$ConnectedAccountPayload<ExtArgs>
        fields: Prisma.ConnectedAccountFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ConnectedAccountFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConnectedAccountPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ConnectedAccountFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConnectedAccountPayload>
          }
          findFirst: {
            args: Prisma.ConnectedAccountFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConnectedAccountPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ConnectedAccountFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConnectedAccountPayload>
          }
          findMany: {
            args: Prisma.ConnectedAccountFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConnectedAccountPayload>[]
          }
          create: {
            args: Prisma.ConnectedAccountCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConnectedAccountPayload>
          }
          createMany: {
            args: Prisma.ConnectedAccountCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ConnectedAccountCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConnectedAccountPayload>[]
          }
          delete: {
            args: Prisma.ConnectedAccountDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConnectedAccountPayload>
          }
          update: {
            args: Prisma.ConnectedAccountUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConnectedAccountPayload>
          }
          deleteMany: {
            args: Prisma.ConnectedAccountDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ConnectedAccountUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ConnectedAccountUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConnectedAccountPayload>[]
          }
          upsert: {
            args: Prisma.ConnectedAccountUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConnectedAccountPayload>
          }
          aggregate: {
            args: Prisma.ConnectedAccountAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateConnectedAccount>
          }
          groupBy: {
            args: Prisma.ConnectedAccountGroupByArgs<ExtArgs>
            result: $Utils.Optional<ConnectedAccountGroupByOutputType>[]
          }
          count: {
            args: Prisma.ConnectedAccountCountArgs<ExtArgs>
            result: $Utils.Optional<ConnectedAccountCountAggregateOutputType> | number
          }
        }
      }
      Account: {
        payload: Prisma.$AccountPayload<ExtArgs>
        fields: Prisma.AccountFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AccountFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AccountFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload>
          }
          findFirst: {
            args: Prisma.AccountFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AccountFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload>
          }
          findMany: {
            args: Prisma.AccountFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload>[]
          }
          create: {
            args: Prisma.AccountCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload>
          }
          createMany: {
            args: Prisma.AccountCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AccountCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload>[]
          }
          delete: {
            args: Prisma.AccountDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload>
          }
          update: {
            args: Prisma.AccountUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload>
          }
          deleteMany: {
            args: Prisma.AccountDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AccountUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AccountUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload>[]
          }
          upsert: {
            args: Prisma.AccountUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload>
          }
          aggregate: {
            args: Prisma.AccountAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAccount>
          }
          groupBy: {
            args: Prisma.AccountGroupByArgs<ExtArgs>
            result: $Utils.Optional<AccountGroupByOutputType>[]
          }
          count: {
            args: Prisma.AccountCountArgs<ExtArgs>
            result: $Utils.Optional<AccountCountAggregateOutputType> | number
          }
        }
      }
      Identity: {
        payload: Prisma.$IdentityPayload<ExtArgs>
        fields: Prisma.IdentityFieldRefs
        operations: {
          findUnique: {
            args: Prisma.IdentityFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IdentityPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.IdentityFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IdentityPayload>
          }
          findFirst: {
            args: Prisma.IdentityFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IdentityPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.IdentityFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IdentityPayload>
          }
          findMany: {
            args: Prisma.IdentityFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IdentityPayload>[]
          }
          create: {
            args: Prisma.IdentityCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IdentityPayload>
          }
          createMany: {
            args: Prisma.IdentityCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.IdentityCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IdentityPayload>[]
          }
          delete: {
            args: Prisma.IdentityDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IdentityPayload>
          }
          update: {
            args: Prisma.IdentityUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IdentityPayload>
          }
          deleteMany: {
            args: Prisma.IdentityDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.IdentityUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.IdentityUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IdentityPayload>[]
          }
          upsert: {
            args: Prisma.IdentityUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IdentityPayload>
          }
          aggregate: {
            args: Prisma.IdentityAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateIdentity>
          }
          groupBy: {
            args: Prisma.IdentityGroupByArgs<ExtArgs>
            result: $Utils.Optional<IdentityGroupByOutputType>[]
          }
          count: {
            args: Prisma.IdentityCountArgs<ExtArgs>
            result: $Utils.Optional<IdentityCountAggregateOutputType> | number
          }
        }
      }
      OrganizationIdentity: {
        payload: Prisma.$OrganizationIdentityPayload<ExtArgs>
        fields: Prisma.OrganizationIdentityFieldRefs
        operations: {
          findUnique: {
            args: Prisma.OrganizationIdentityFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizationIdentityPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.OrganizationIdentityFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizationIdentityPayload>
          }
          findFirst: {
            args: Prisma.OrganizationIdentityFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizationIdentityPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.OrganizationIdentityFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizationIdentityPayload>
          }
          findMany: {
            args: Prisma.OrganizationIdentityFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizationIdentityPayload>[]
          }
          create: {
            args: Prisma.OrganizationIdentityCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizationIdentityPayload>
          }
          createMany: {
            args: Prisma.OrganizationIdentityCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.OrganizationIdentityCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizationIdentityPayload>[]
          }
          delete: {
            args: Prisma.OrganizationIdentityDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizationIdentityPayload>
          }
          update: {
            args: Prisma.OrganizationIdentityUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizationIdentityPayload>
          }
          deleteMany: {
            args: Prisma.OrganizationIdentityDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.OrganizationIdentityUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.OrganizationIdentityUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizationIdentityPayload>[]
          }
          upsert: {
            args: Prisma.OrganizationIdentityUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrganizationIdentityPayload>
          }
          aggregate: {
            args: Prisma.OrganizationIdentityAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateOrganizationIdentity>
          }
          groupBy: {
            args: Prisma.OrganizationIdentityGroupByArgs<ExtArgs>
            result: $Utils.Optional<OrganizationIdentityGroupByOutputType>[]
          }
          count: {
            args: Prisma.OrganizationIdentityCountArgs<ExtArgs>
            result: $Utils.Optional<OrganizationIdentityCountAggregateOutputType> | number
          }
        }
      }
      Domain: {
        payload: Prisma.$DomainPayload<ExtArgs>
        fields: Prisma.DomainFieldRefs
        operations: {
          findUnique: {
            args: Prisma.DomainFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DomainPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.DomainFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DomainPayload>
          }
          findFirst: {
            args: Prisma.DomainFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DomainPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.DomainFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DomainPayload>
          }
          findMany: {
            args: Prisma.DomainFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DomainPayload>[]
          }
          create: {
            args: Prisma.DomainCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DomainPayload>
          }
          createMany: {
            args: Prisma.DomainCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.DomainCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DomainPayload>[]
          }
          delete: {
            args: Prisma.DomainDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DomainPayload>
          }
          update: {
            args: Prisma.DomainUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DomainPayload>
          }
          deleteMany: {
            args: Prisma.DomainDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.DomainUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.DomainUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DomainPayload>[]
          }
          upsert: {
            args: Prisma.DomainUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DomainPayload>
          }
          aggregate: {
            args: Prisma.DomainAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDomain>
          }
          groupBy: {
            args: Prisma.DomainGroupByArgs<ExtArgs>
            result: $Utils.Optional<DomainGroupByOutputType>[]
          }
          count: {
            args: Prisma.DomainCountArgs<ExtArgs>
            result: $Utils.Optional<DomainCountAggregateOutputType> | number
          }
        }
      }
      EmailAddress: {
        payload: Prisma.$EmailAddressPayload<ExtArgs>
        fields: Prisma.EmailAddressFieldRefs
        operations: {
          findUnique: {
            args: Prisma.EmailAddressFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmailAddressPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.EmailAddressFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmailAddressPayload>
          }
          findFirst: {
            args: Prisma.EmailAddressFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmailAddressPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.EmailAddressFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmailAddressPayload>
          }
          findMany: {
            args: Prisma.EmailAddressFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmailAddressPayload>[]
          }
          create: {
            args: Prisma.EmailAddressCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmailAddressPayload>
          }
          createMany: {
            args: Prisma.EmailAddressCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.EmailAddressCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmailAddressPayload>[]
          }
          delete: {
            args: Prisma.EmailAddressDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmailAddressPayload>
          }
          update: {
            args: Prisma.EmailAddressUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmailAddressPayload>
          }
          deleteMany: {
            args: Prisma.EmailAddressDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.EmailAddressUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.EmailAddressUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmailAddressPayload>[]
          }
          upsert: {
            args: Prisma.EmailAddressUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmailAddressPayload>
          }
          aggregate: {
            args: Prisma.EmailAddressAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateEmailAddress>
          }
          groupBy: {
            args: Prisma.EmailAddressGroupByArgs<ExtArgs>
            result: $Utils.Optional<EmailAddressGroupByOutputType>[]
          }
          count: {
            args: Prisma.EmailAddressCountArgs<ExtArgs>
            result: $Utils.Optional<EmailAddressCountAggregateOutputType> | number
          }
        }
      }
      EmailMessage: {
        payload: Prisma.$EmailMessagePayload<ExtArgs>
        fields: Prisma.EmailMessageFieldRefs
        operations: {
          findUnique: {
            args: Prisma.EmailMessageFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmailMessagePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.EmailMessageFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmailMessagePayload>
          }
          findFirst: {
            args: Prisma.EmailMessageFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmailMessagePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.EmailMessageFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmailMessagePayload>
          }
          findMany: {
            args: Prisma.EmailMessageFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmailMessagePayload>[]
          }
          create: {
            args: Prisma.EmailMessageCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmailMessagePayload>
          }
          createMany: {
            args: Prisma.EmailMessageCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.EmailMessageCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmailMessagePayload>[]
          }
          delete: {
            args: Prisma.EmailMessageDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmailMessagePayload>
          }
          update: {
            args: Prisma.EmailMessageUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmailMessagePayload>
          }
          deleteMany: {
            args: Prisma.EmailMessageDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.EmailMessageUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.EmailMessageUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmailMessagePayload>[]
          }
          upsert: {
            args: Prisma.EmailMessageUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmailMessagePayload>
          }
          aggregate: {
            args: Prisma.EmailMessageAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateEmailMessage>
          }
          groupBy: {
            args: Prisma.EmailMessageGroupByArgs<ExtArgs>
            result: $Utils.Optional<EmailMessageGroupByOutputType>[]
          }
          count: {
            args: Prisma.EmailMessageCountArgs<ExtArgs>
            result: $Utils.Optional<EmailMessageCountAggregateOutputType> | number
          }
        }
      }
      DraftEmailMessage: {
        payload: Prisma.$DraftEmailMessagePayload<ExtArgs>
        fields: Prisma.DraftEmailMessageFieldRefs
        operations: {
          findUnique: {
            args: Prisma.DraftEmailMessageFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DraftEmailMessagePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.DraftEmailMessageFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DraftEmailMessagePayload>
          }
          findFirst: {
            args: Prisma.DraftEmailMessageFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DraftEmailMessagePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.DraftEmailMessageFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DraftEmailMessagePayload>
          }
          findMany: {
            args: Prisma.DraftEmailMessageFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DraftEmailMessagePayload>[]
          }
          create: {
            args: Prisma.DraftEmailMessageCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DraftEmailMessagePayload>
          }
          createMany: {
            args: Prisma.DraftEmailMessageCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.DraftEmailMessageCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DraftEmailMessagePayload>[]
          }
          delete: {
            args: Prisma.DraftEmailMessageDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DraftEmailMessagePayload>
          }
          update: {
            args: Prisma.DraftEmailMessageUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DraftEmailMessagePayload>
          }
          deleteMany: {
            args: Prisma.DraftEmailMessageDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.DraftEmailMessageUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.DraftEmailMessageUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DraftEmailMessagePayload>[]
          }
          upsert: {
            args: Prisma.DraftEmailMessageUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DraftEmailMessagePayload>
          }
          aggregate: {
            args: Prisma.DraftEmailMessageAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDraftEmailMessage>
          }
          groupBy: {
            args: Prisma.DraftEmailMessageGroupByArgs<ExtArgs>
            result: $Utils.Optional<DraftEmailMessageGroupByOutputType>[]
          }
          count: {
            args: Prisma.DraftEmailMessageCountArgs<ExtArgs>
            result: $Utils.Optional<DraftEmailMessageCountAggregateOutputType> | number
          }
        }
      }
      EmailMessageUnaccepted: {
        payload: Prisma.$EmailMessageUnacceptedPayload<ExtArgs>
        fields: Prisma.EmailMessageUnacceptedFieldRefs
        operations: {
          findUnique: {
            args: Prisma.EmailMessageUnacceptedFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmailMessageUnacceptedPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.EmailMessageUnacceptedFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmailMessageUnacceptedPayload>
          }
          findFirst: {
            args: Prisma.EmailMessageUnacceptedFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmailMessageUnacceptedPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.EmailMessageUnacceptedFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmailMessageUnacceptedPayload>
          }
          findMany: {
            args: Prisma.EmailMessageUnacceptedFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmailMessageUnacceptedPayload>[]
          }
          create: {
            args: Prisma.EmailMessageUnacceptedCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmailMessageUnacceptedPayload>
          }
          createMany: {
            args: Prisma.EmailMessageUnacceptedCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.EmailMessageUnacceptedCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmailMessageUnacceptedPayload>[]
          }
          delete: {
            args: Prisma.EmailMessageUnacceptedDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmailMessageUnacceptedPayload>
          }
          update: {
            args: Prisma.EmailMessageUnacceptedUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmailMessageUnacceptedPayload>
          }
          deleteMany: {
            args: Prisma.EmailMessageUnacceptedDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.EmailMessageUnacceptedUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.EmailMessageUnacceptedUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmailMessageUnacceptedPayload>[]
          }
          upsert: {
            args: Prisma.EmailMessageUnacceptedUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmailMessageUnacceptedPayload>
          }
          aggregate: {
            args: Prisma.EmailMessageUnacceptedAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateEmailMessageUnaccepted>
          }
          groupBy: {
            args: Prisma.EmailMessageUnacceptedGroupByArgs<ExtArgs>
            result: $Utils.Optional<EmailMessageUnacceptedGroupByOutputType>[]
          }
          count: {
            args: Prisma.EmailMessageUnacceptedCountArgs<ExtArgs>
            result: $Utils.Optional<EmailMessageUnacceptedCountAggregateOutputType> | number
          }
        }
      }
      Mailbox: {
        payload: Prisma.$MailboxPayload<ExtArgs>
        fields: Prisma.MailboxFieldRefs
        operations: {
          findUnique: {
            args: Prisma.MailboxFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MailboxPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.MailboxFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MailboxPayload>
          }
          findFirst: {
            args: Prisma.MailboxFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MailboxPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.MailboxFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MailboxPayload>
          }
          findMany: {
            args: Prisma.MailboxFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MailboxPayload>[]
          }
          create: {
            args: Prisma.MailboxCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MailboxPayload>
          }
          createMany: {
            args: Prisma.MailboxCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.MailboxCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MailboxPayload>[]
          }
          delete: {
            args: Prisma.MailboxDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MailboxPayload>
          }
          update: {
            args: Prisma.MailboxUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MailboxPayload>
          }
          deleteMany: {
            args: Prisma.MailboxDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.MailboxUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.MailboxUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MailboxPayload>[]
          }
          upsert: {
            args: Prisma.MailboxUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MailboxPayload>
          }
          aggregate: {
            args: Prisma.MailboxAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateMailbox>
          }
          groupBy: {
            args: Prisma.MailboxGroupByArgs<ExtArgs>
            result: $Utils.Optional<MailboxGroupByOutputType>[]
          }
          count: {
            args: Prisma.MailboxCountArgs<ExtArgs>
            result: $Utils.Optional<MailboxCountAggregateOutputType> | number
          }
        }
      }
      MailBody: {
        payload: Prisma.$MailBodyPayload<ExtArgs>
        fields: Prisma.MailBodyFieldRefs
        operations: {
          findUnique: {
            args: Prisma.MailBodyFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MailBodyPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.MailBodyFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MailBodyPayload>
          }
          findFirst: {
            args: Prisma.MailBodyFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MailBodyPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.MailBodyFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MailBodyPayload>
          }
          findMany: {
            args: Prisma.MailBodyFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MailBodyPayload>[]
          }
          create: {
            args: Prisma.MailBodyCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MailBodyPayload>
          }
          createMany: {
            args: Prisma.MailBodyCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.MailBodyCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MailBodyPayload>[]
          }
          delete: {
            args: Prisma.MailBodyDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MailBodyPayload>
          }
          update: {
            args: Prisma.MailBodyUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MailBodyPayload>
          }
          deleteMany: {
            args: Prisma.MailBodyDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.MailBodyUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.MailBodyUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MailBodyPayload>[]
          }
          upsert: {
            args: Prisma.MailBodyUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MailBodyPayload>
          }
          aggregate: {
            args: Prisma.MailBodyAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateMailBody>
          }
          groupBy: {
            args: Prisma.MailBodyGroupByArgs<ExtArgs>
            result: $Utils.Optional<MailBodyGroupByOutputType>[]
          }
          count: {
            args: Prisma.MailBodyCountArgs<ExtArgs>
            result: $Utils.Optional<MailBodyCountAggregateOutputType> | number
          }
        }
      }
      SmtpAccount: {
        payload: Prisma.$SmtpAccountPayload<ExtArgs>
        fields: Prisma.SmtpAccountFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SmtpAccountFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SmtpAccountPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SmtpAccountFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SmtpAccountPayload>
          }
          findFirst: {
            args: Prisma.SmtpAccountFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SmtpAccountPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SmtpAccountFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SmtpAccountPayload>
          }
          findMany: {
            args: Prisma.SmtpAccountFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SmtpAccountPayload>[]
          }
          create: {
            args: Prisma.SmtpAccountCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SmtpAccountPayload>
          }
          createMany: {
            args: Prisma.SmtpAccountCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SmtpAccountCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SmtpAccountPayload>[]
          }
          delete: {
            args: Prisma.SmtpAccountDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SmtpAccountPayload>
          }
          update: {
            args: Prisma.SmtpAccountUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SmtpAccountPayload>
          }
          deleteMany: {
            args: Prisma.SmtpAccountDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SmtpAccountUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SmtpAccountUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SmtpAccountPayload>[]
          }
          upsert: {
            args: Prisma.SmtpAccountUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SmtpAccountPayload>
          }
          aggregate: {
            args: Prisma.SmtpAccountAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSmtpAccount>
          }
          groupBy: {
            args: Prisma.SmtpAccountGroupByArgs<ExtArgs>
            result: $Utils.Optional<SmtpAccountGroupByOutputType>[]
          }
          count: {
            args: Prisma.SmtpAccountCountArgs<ExtArgs>
            result: $Utils.Optional<SmtpAccountCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     *
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     *
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     *
     * ```
     * Read more in our [docs](https://pris.ly/d/logging).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * A driver adapter that PrismaClient uses to connect to your database, such as the ones provided by `@prisma/adapter-pg`, `@prisma/adapter-libsql`, `@prisma/adapter-planetscale`, etc.
     *
     * A driver adapter is **required** unless you connect to your database through Prisma Accelerate (in which case use `accelerateUrl` instead).
     *
     * Learn more: https://pris.ly/d/driver-adapters
     *
     * @example
     * ```ts
     * import { PrismaPg } from '@prisma/adapter-pg'
     * import { PrismaClient } from './generated/prisma/client'
     *
     * const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL })
     * const prisma = new PrismaClient({ adapter })
     * ```
     */
    adapter?: runtime.SqlDriverAdapterFactory
    /**
     * The Prisma Accelerate connection URL. Use this option to connect to your database through Prisma Accelerate instead of using a driver adapter to connect directly.
     *
     * Learn more: https://pris.ly/d/accelerate
     */
    accelerateUrl?: string
    /**
     * Global configuration for omitting model fields by default.
     *
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
    /**
     * SQL commenter plugins that add metadata to SQL queries as comments.
     * Comments follow the sqlcommenter format: https://google.github.io/sqlcommenter/
     *
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   adapter,
     *   comments: [
     *     traceContext(),
     *     queryInsights(),
     *   ],
     * })
     * ```
     */
    comments?: runtime.SqlCommenterPlugin[]
  }
  export type GlobalOmitConfig = {
    connectedAccount?: ConnectedAccountOmit
    account?: AccountOmit
    identity?: IdentityOmit
    organizationIdentity?: OrganizationIdentityOmit
    domain?: DomainOmit
    emailAddress?: EmailAddressOmit
    emailMessage?: EmailMessageOmit
    draftEmailMessage?: DraftEmailMessageOmit
    emailMessageUnaccepted?: EmailMessageUnacceptedOmit
    mailbox?: MailboxOmit
    mailBody?: MailBodyOmit
    smtpAccount?: SmtpAccountOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type ConnectedAccountCountOutputType
   */

  export type ConnectedAccountCountOutputType = {
    smtpAccounts: number
    draftEmailMessages: number
  }

  export type ConnectedAccountCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    smtpAccounts?: boolean | ConnectedAccountCountOutputTypeCountSmtpAccountsArgs
    draftEmailMessages?: boolean | ConnectedAccountCountOutputTypeCountDraftEmailMessagesArgs
  }

  // Custom InputTypes
  /**
   * ConnectedAccountCountOutputType without action
   */
  export type ConnectedAccountCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConnectedAccountCountOutputType
     */
    select?: ConnectedAccountCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ConnectedAccountCountOutputType without action
   */
  export type ConnectedAccountCountOutputTypeCountSmtpAccountsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SmtpAccountWhereInput
  }

  /**
   * ConnectedAccountCountOutputType without action
   */
  export type ConnectedAccountCountOutputTypeCountDraftEmailMessagesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DraftEmailMessageWhereInput
  }


  /**
   * Count Type AccountCountOutputType
   */

  export type AccountCountOutputType = {
    emailAddresses: number
  }

  export type AccountCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    emailAddresses?: boolean | AccountCountOutputTypeCountEmailAddressesArgs
  }

  // Custom InputTypes
  /**
   * AccountCountOutputType without action
   */
  export type AccountCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AccountCountOutputType
     */
    select?: AccountCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * AccountCountOutputType without action
   */
  export type AccountCountOutputTypeCountEmailAddressesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: EmailAddressWhereInput
  }


  /**
   * Count Type OrganizationIdentityCountOutputType
   */

  export type OrganizationIdentityCountOutputType = {
    identities: number
  }

  export type OrganizationIdentityCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    identities?: boolean | OrganizationIdentityCountOutputTypeCountIdentitiesArgs
  }

  // Custom InputTypes
  /**
   * OrganizationIdentityCountOutputType without action
   */
  export type OrganizationIdentityCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrganizationIdentityCountOutputType
     */
    select?: OrganizationIdentityCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * OrganizationIdentityCountOutputType without action
   */
  export type OrganizationIdentityCountOutputTypeCountIdentitiesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: IdentityWhereInput
  }


  /**
   * Count Type DomainCountOutputType
   */

  export type DomainCountOutputType = {
    emailAddresses: number
  }

  export type DomainCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    emailAddresses?: boolean | DomainCountOutputTypeCountEmailAddressesArgs
  }

  // Custom InputTypes
  /**
   * DomainCountOutputType without action
   */
  export type DomainCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DomainCountOutputType
     */
    select?: DomainCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * DomainCountOutputType without action
   */
  export type DomainCountOutputTypeCountEmailAddressesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: EmailAddressWhereInput
  }


  /**
   * Count Type EmailAddressCountOutputType
   */

  export type EmailAddressCountOutputType = {
    emailMessages: number
  }

  export type EmailAddressCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    emailMessages?: boolean | EmailAddressCountOutputTypeCountEmailMessagesArgs
  }

  // Custom InputTypes
  /**
   * EmailAddressCountOutputType without action
   */
  export type EmailAddressCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmailAddressCountOutputType
     */
    select?: EmailAddressCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * EmailAddressCountOutputType without action
   */
  export type EmailAddressCountOutputTypeCountEmailMessagesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: EmailMessageWhereInput
  }


  /**
   * Count Type MailboxCountOutputType
   */

  export type MailboxCountOutputType = {
    mailBodies: number
    smtpAccounts: number
  }

  export type MailboxCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    mailBodies?: boolean | MailboxCountOutputTypeCountMailBodiesArgs
    smtpAccounts?: boolean | MailboxCountOutputTypeCountSmtpAccountsArgs
  }

  // Custom InputTypes
  /**
   * MailboxCountOutputType without action
   */
  export type MailboxCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailboxCountOutputType
     */
    select?: MailboxCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * MailboxCountOutputType without action
   */
  export type MailboxCountOutputTypeCountMailBodiesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MailBodyWhereInput
  }

  /**
   * MailboxCountOutputType without action
   */
  export type MailboxCountOutputTypeCountSmtpAccountsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SmtpAccountWhereInput
  }


  /**
   * Models
   */

  /**
   * Model ConnectedAccount
   */

  export type AggregateConnectedAccount = {
    _count: ConnectedAccountCountAggregateOutputType | null
    _min: ConnectedAccountMinAggregateOutputType | null
    _max: ConnectedAccountMaxAggregateOutputType | null
  }

  export type ConnectedAccountMinAggregateOutputType = {
    id: string | null
    connectionId: string | null
    neupid: string | null
    displayName: string | null
    displayImage: string | null
    lastActive: Date | null
    lastSynced: Date | null
    status: string | null
  }

  export type ConnectedAccountMaxAggregateOutputType = {
    id: string | null
    connectionId: string | null
    neupid: string | null
    displayName: string | null
    displayImage: string | null
    lastActive: Date | null
    lastSynced: Date | null
    status: string | null
  }

  export type ConnectedAccountCountAggregateOutputType = {
    id: number
    connectionId: number
    neupid: number
    displayName: number
    displayImage: number
    lastActive: number
    lastSynced: number
    status: number
    _all: number
  }


  export type ConnectedAccountMinAggregateInputType = {
    id?: true
    connectionId?: true
    neupid?: true
    displayName?: true
    displayImage?: true
    lastActive?: true
    lastSynced?: true
    status?: true
  }

  export type ConnectedAccountMaxAggregateInputType = {
    id?: true
    connectionId?: true
    neupid?: true
    displayName?: true
    displayImage?: true
    lastActive?: true
    lastSynced?: true
    status?: true
  }

  export type ConnectedAccountCountAggregateInputType = {
    id?: true
    connectionId?: true
    neupid?: true
    displayName?: true
    displayImage?: true
    lastActive?: true
    lastSynced?: true
    status?: true
    _all?: true
  }

  export type ConnectedAccountAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ConnectedAccount to aggregate.
     */
    where?: ConnectedAccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ConnectedAccounts to fetch.
     */
    orderBy?: ConnectedAccountOrderByWithRelationInput | ConnectedAccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: ConnectedAccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ConnectedAccounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ConnectedAccounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned ConnectedAccounts
    **/
    _count?: true | ConnectedAccountCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: ConnectedAccountMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: ConnectedAccountMaxAggregateInputType
  }

  export type GetConnectedAccountAggregateType<T extends ConnectedAccountAggregateArgs> = {
        [P in keyof T & keyof AggregateConnectedAccount]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateConnectedAccount[P]>
      : GetScalarType<T[P], AggregateConnectedAccount[P]>
  }




  export type ConnectedAccountGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ConnectedAccountWhereInput
    orderBy?: ConnectedAccountOrderByWithAggregationInput | ConnectedAccountOrderByWithAggregationInput[]
    by: ConnectedAccountScalarFieldEnum[] | ConnectedAccountScalarFieldEnum
    having?: ConnectedAccountScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ConnectedAccountCountAggregateInputType | true
    _min?: ConnectedAccountMinAggregateInputType
    _max?: ConnectedAccountMaxAggregateInputType
  }

  export type ConnectedAccountGroupByOutputType = {
    id: string
    connectionId: string
    neupid: string
    displayName: string
    displayImage: string | null
    lastActive: Date | null
    lastSynced: Date | null
    status: string
    _count: ConnectedAccountCountAggregateOutputType | null
    _min: ConnectedAccountMinAggregateOutputType | null
    _max: ConnectedAccountMaxAggregateOutputType | null
  }

  type GetConnectedAccountGroupByPayload<T extends ConnectedAccountGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ConnectedAccountGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ConnectedAccountGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ConnectedAccountGroupByOutputType[P]>
            : GetScalarType<T[P], ConnectedAccountGroupByOutputType[P]>
        }
      >
    >


  export type ConnectedAccountSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    connectionId?: boolean
    neupid?: boolean
    displayName?: boolean
    displayImage?: boolean
    lastActive?: boolean
    lastSynced?: boolean
    status?: boolean
    smtpAccounts?: boolean | ConnectedAccount$smtpAccountsArgs<ExtArgs>
    draftEmailMessages?: boolean | ConnectedAccount$draftEmailMessagesArgs<ExtArgs>
    _count?: boolean | ConnectedAccountCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["connectedAccount"]>

  export type ConnectedAccountSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    connectionId?: boolean
    neupid?: boolean
    displayName?: boolean
    displayImage?: boolean
    lastActive?: boolean
    lastSynced?: boolean
    status?: boolean
  }, ExtArgs["result"]["connectedAccount"]>

  export type ConnectedAccountSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    connectionId?: boolean
    neupid?: boolean
    displayName?: boolean
    displayImage?: boolean
    lastActive?: boolean
    lastSynced?: boolean
    status?: boolean
  }, ExtArgs["result"]["connectedAccount"]>

  export type ConnectedAccountSelectScalar = {
    id?: boolean
    connectionId?: boolean
    neupid?: boolean
    displayName?: boolean
    displayImage?: boolean
    lastActive?: boolean
    lastSynced?: boolean
    status?: boolean
  }

  export type ConnectedAccountOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "connectionId" | "neupid" | "displayName" | "displayImage" | "lastActive" | "lastSynced" | "status", ExtArgs["result"]["connectedAccount"]>
  export type ConnectedAccountInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    smtpAccounts?: boolean | ConnectedAccount$smtpAccountsArgs<ExtArgs>
    draftEmailMessages?: boolean | ConnectedAccount$draftEmailMessagesArgs<ExtArgs>
    _count?: boolean | ConnectedAccountCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ConnectedAccountIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type ConnectedAccountIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $ConnectedAccountPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ConnectedAccount"
    objects: {
      smtpAccounts: Prisma.$SmtpAccountPayload<ExtArgs>[]
      draftEmailMessages: Prisma.$DraftEmailMessagePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      connectionId: string
      neupid: string
      displayName: string
      displayImage: string | null
      lastActive: Date | null
      lastSynced: Date | null
      status: string
    }, ExtArgs["result"]["connectedAccount"]>
    composites: {}
  }

  type ConnectedAccountGetPayload<S extends boolean | null | undefined | ConnectedAccountDefaultArgs> = $Result.GetResult<Prisma.$ConnectedAccountPayload, S>

  type ConnectedAccountCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ConnectedAccountFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ConnectedAccountCountAggregateInputType | true
    }

  export interface ConnectedAccountDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ConnectedAccount'], meta: { name: 'ConnectedAccount' } }
    /**
     * Find zero or one ConnectedAccount that matches the filter.
     * @param {ConnectedAccountFindUniqueArgs} args - Arguments to find a ConnectedAccount
     * @example
     * // Get one ConnectedAccount
     * const connectedAccount = await prisma.connectedAccount.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ConnectedAccountFindUniqueArgs>(args: SelectSubset<T, ConnectedAccountFindUniqueArgs<ExtArgs>>): Prisma__ConnectedAccountClient<$Result.GetResult<Prisma.$ConnectedAccountPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ConnectedAccount that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ConnectedAccountFindUniqueOrThrowArgs} args - Arguments to find a ConnectedAccount
     * @example
     * // Get one ConnectedAccount
     * const connectedAccount = await prisma.connectedAccount.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ConnectedAccountFindUniqueOrThrowArgs>(args: SelectSubset<T, ConnectedAccountFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ConnectedAccountClient<$Result.GetResult<Prisma.$ConnectedAccountPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ConnectedAccount that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConnectedAccountFindFirstArgs} args - Arguments to find a ConnectedAccount
     * @example
     * // Get one ConnectedAccount
     * const connectedAccount = await prisma.connectedAccount.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ConnectedAccountFindFirstArgs>(args?: SelectSubset<T, ConnectedAccountFindFirstArgs<ExtArgs>>): Prisma__ConnectedAccountClient<$Result.GetResult<Prisma.$ConnectedAccountPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ConnectedAccount that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConnectedAccountFindFirstOrThrowArgs} args - Arguments to find a ConnectedAccount
     * @example
     * // Get one ConnectedAccount
     * const connectedAccount = await prisma.connectedAccount.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ConnectedAccountFindFirstOrThrowArgs>(args?: SelectSubset<T, ConnectedAccountFindFirstOrThrowArgs<ExtArgs>>): Prisma__ConnectedAccountClient<$Result.GetResult<Prisma.$ConnectedAccountPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ConnectedAccounts that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConnectedAccountFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ConnectedAccounts
     * const connectedAccounts = await prisma.connectedAccount.findMany()
     *
     * // Get first 10 ConnectedAccounts
     * const connectedAccounts = await prisma.connectedAccount.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const connectedAccountWithIdOnly = await prisma.connectedAccount.findMany({ select: { id: true } })
     *
     */
    findMany<T extends ConnectedAccountFindManyArgs>(args?: SelectSubset<T, ConnectedAccountFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ConnectedAccountPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ConnectedAccount.
     * @param {ConnectedAccountCreateArgs} args - Arguments to create a ConnectedAccount.
     * @example
     * // Create one ConnectedAccount
     * const ConnectedAccount = await prisma.connectedAccount.create({
     *   data: {
     *     // ... data to create a ConnectedAccount
     *   }
     * })
     *
     */
    create<T extends ConnectedAccountCreateArgs>(args: SelectSubset<T, ConnectedAccountCreateArgs<ExtArgs>>): Prisma__ConnectedAccountClient<$Result.GetResult<Prisma.$ConnectedAccountPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ConnectedAccounts.
     * @param {ConnectedAccountCreateManyArgs} args - Arguments to create many ConnectedAccounts.
     * @example
     * // Create many ConnectedAccounts
     * const connectedAccount = await prisma.connectedAccount.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends ConnectedAccountCreateManyArgs>(args?: SelectSubset<T, ConnectedAccountCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ConnectedAccounts and returns the data saved in the database.
     * @param {ConnectedAccountCreateManyAndReturnArgs} args - Arguments to create many ConnectedAccounts.
     * @example
     * // Create many ConnectedAccounts
     * const connectedAccount = await prisma.connectedAccount.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many ConnectedAccounts and only return the `id`
     * const connectedAccountWithIdOnly = await prisma.connectedAccount.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends ConnectedAccountCreateManyAndReturnArgs>(args?: SelectSubset<T, ConnectedAccountCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ConnectedAccountPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ConnectedAccount.
     * @param {ConnectedAccountDeleteArgs} args - Arguments to delete one ConnectedAccount.
     * @example
     * // Delete one ConnectedAccount
     * const ConnectedAccount = await prisma.connectedAccount.delete({
     *   where: {
     *     // ... filter to delete one ConnectedAccount
     *   }
     * })
     *
     */
    delete<T extends ConnectedAccountDeleteArgs>(args: SelectSubset<T, ConnectedAccountDeleteArgs<ExtArgs>>): Prisma__ConnectedAccountClient<$Result.GetResult<Prisma.$ConnectedAccountPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ConnectedAccount.
     * @param {ConnectedAccountUpdateArgs} args - Arguments to update one ConnectedAccount.
     * @example
     * // Update one ConnectedAccount
     * const connectedAccount = await prisma.connectedAccount.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends ConnectedAccountUpdateArgs>(args: SelectSubset<T, ConnectedAccountUpdateArgs<ExtArgs>>): Prisma__ConnectedAccountClient<$Result.GetResult<Prisma.$ConnectedAccountPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ConnectedAccounts.
     * @param {ConnectedAccountDeleteManyArgs} args - Arguments to filter ConnectedAccounts to delete.
     * @example
     * // Delete a few ConnectedAccounts
     * const { count } = await prisma.connectedAccount.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends ConnectedAccountDeleteManyArgs>(args?: SelectSubset<T, ConnectedAccountDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ConnectedAccounts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConnectedAccountUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ConnectedAccounts
     * const connectedAccount = await prisma.connectedAccount.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends ConnectedAccountUpdateManyArgs>(args: SelectSubset<T, ConnectedAccountUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ConnectedAccounts and returns the data updated in the database.
     * @param {ConnectedAccountUpdateManyAndReturnArgs} args - Arguments to update many ConnectedAccounts.
     * @example
     * // Update many ConnectedAccounts
     * const connectedAccount = await prisma.connectedAccount.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more ConnectedAccounts and only return the `id`
     * const connectedAccountWithIdOnly = await prisma.connectedAccount.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    updateManyAndReturn<T extends ConnectedAccountUpdateManyAndReturnArgs>(args: SelectSubset<T, ConnectedAccountUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ConnectedAccountPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ConnectedAccount.
     * @param {ConnectedAccountUpsertArgs} args - Arguments to update or create a ConnectedAccount.
     * @example
     * // Update or create a ConnectedAccount
     * const connectedAccount = await prisma.connectedAccount.upsert({
     *   create: {
     *     // ... data to create a ConnectedAccount
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ConnectedAccount we want to update
     *   }
     * })
     */
    upsert<T extends ConnectedAccountUpsertArgs>(args: SelectSubset<T, ConnectedAccountUpsertArgs<ExtArgs>>): Prisma__ConnectedAccountClient<$Result.GetResult<Prisma.$ConnectedAccountPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ConnectedAccounts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConnectedAccountCountArgs} args - Arguments to filter ConnectedAccounts to count.
     * @example
     * // Count the number of ConnectedAccounts
     * const count = await prisma.connectedAccount.count({
     *   where: {
     *     // ... the filter for the ConnectedAccounts we want to count
     *   }
     * })
    **/
    count<T extends ConnectedAccountCountArgs>(
      args?: Subset<T, ConnectedAccountCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ConnectedAccountCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ConnectedAccount.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConnectedAccountAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ConnectedAccountAggregateArgs>(args: Subset<T, ConnectedAccountAggregateArgs>): Prisma.PrismaPromise<GetConnectedAccountAggregateType<T>>

    /**
     * Group by ConnectedAccount.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConnectedAccountGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     *
    **/
    groupBy<
      T extends ConnectedAccountGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ConnectedAccountGroupByArgs['orderBy'] }
        : { orderBy?: ConnectedAccountGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ConnectedAccountGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetConnectedAccountGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ConnectedAccount model
   */
  readonly fields: ConnectedAccountFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ConnectedAccount.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ConnectedAccountClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    smtpAccounts<T extends ConnectedAccount$smtpAccountsArgs<ExtArgs> = {}>(args?: Subset<T, ConnectedAccount$smtpAccountsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SmtpAccountPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    draftEmailMessages<T extends ConnectedAccount$draftEmailMessagesArgs<ExtArgs> = {}>(args?: Subset<T, ConnectedAccount$draftEmailMessagesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DraftEmailMessagePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ConnectedAccount model
   */
  interface ConnectedAccountFieldRefs {
    readonly id: FieldRef<"ConnectedAccount", 'String'>
    readonly connectionId: FieldRef<"ConnectedAccount", 'String'>
    readonly neupid: FieldRef<"ConnectedAccount", 'String'>
    readonly displayName: FieldRef<"ConnectedAccount", 'String'>
    readonly displayImage: FieldRef<"ConnectedAccount", 'String'>
    readonly lastActive: FieldRef<"ConnectedAccount", 'DateTime'>
    readonly lastSynced: FieldRef<"ConnectedAccount", 'DateTime'>
    readonly status: FieldRef<"ConnectedAccount", 'String'>
  }


  // Custom InputTypes
  /**
   * ConnectedAccount findUnique
   */
  export type ConnectedAccountFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConnectedAccount
     */
    select?: ConnectedAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConnectedAccount
     */
    omit?: ConnectedAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConnectedAccountInclude<ExtArgs> | null
    /**
     * Filter, which ConnectedAccount to fetch.
     */
    where: ConnectedAccountWhereUniqueInput
  }

  /**
   * ConnectedAccount findUniqueOrThrow
   */
  export type ConnectedAccountFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConnectedAccount
     */
    select?: ConnectedAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConnectedAccount
     */
    omit?: ConnectedAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConnectedAccountInclude<ExtArgs> | null
    /**
     * Filter, which ConnectedAccount to fetch.
     */
    where: ConnectedAccountWhereUniqueInput
  }

  /**
   * ConnectedAccount findFirst
   */
  export type ConnectedAccountFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConnectedAccount
     */
    select?: ConnectedAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConnectedAccount
     */
    omit?: ConnectedAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConnectedAccountInclude<ExtArgs> | null
    /**
     * Filter, which ConnectedAccount to fetch.
     */
    where?: ConnectedAccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ConnectedAccounts to fetch.
     */
    orderBy?: ConnectedAccountOrderByWithRelationInput | ConnectedAccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for ConnectedAccounts.
     */
    cursor?: ConnectedAccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ConnectedAccounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ConnectedAccounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of ConnectedAccounts.
     */
    distinct?: ConnectedAccountScalarFieldEnum | ConnectedAccountScalarFieldEnum[]
  }

  /**
   * ConnectedAccount findFirstOrThrow
   */
  export type ConnectedAccountFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConnectedAccount
     */
    select?: ConnectedAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConnectedAccount
     */
    omit?: ConnectedAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConnectedAccountInclude<ExtArgs> | null
    /**
     * Filter, which ConnectedAccount to fetch.
     */
    where?: ConnectedAccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ConnectedAccounts to fetch.
     */
    orderBy?: ConnectedAccountOrderByWithRelationInput | ConnectedAccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for ConnectedAccounts.
     */
    cursor?: ConnectedAccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ConnectedAccounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ConnectedAccounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of ConnectedAccounts.
     */
    distinct?: ConnectedAccountScalarFieldEnum | ConnectedAccountScalarFieldEnum[]
  }

  /**
   * ConnectedAccount findMany
   */
  export type ConnectedAccountFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConnectedAccount
     */
    select?: ConnectedAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConnectedAccount
     */
    omit?: ConnectedAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConnectedAccountInclude<ExtArgs> | null
    /**
     * Filter, which ConnectedAccounts to fetch.
     */
    where?: ConnectedAccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ConnectedAccounts to fetch.
     */
    orderBy?: ConnectedAccountOrderByWithRelationInput | ConnectedAccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing ConnectedAccounts.
     */
    cursor?: ConnectedAccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ConnectedAccounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ConnectedAccounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of ConnectedAccounts.
     */
    distinct?: ConnectedAccountScalarFieldEnum | ConnectedAccountScalarFieldEnum[]
  }

  /**
   * ConnectedAccount create
   */
  export type ConnectedAccountCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConnectedAccount
     */
    select?: ConnectedAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConnectedAccount
     */
    omit?: ConnectedAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConnectedAccountInclude<ExtArgs> | null
    /**
     * The data needed to create a ConnectedAccount.
     */
    data: XOR<ConnectedAccountCreateInput, ConnectedAccountUncheckedCreateInput>
  }

  /**
   * ConnectedAccount createMany
   */
  export type ConnectedAccountCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ConnectedAccounts.
     */
    data: ConnectedAccountCreateManyInput | ConnectedAccountCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ConnectedAccount createManyAndReturn
   */
  export type ConnectedAccountCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConnectedAccount
     */
    select?: ConnectedAccountSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ConnectedAccount
     */
    omit?: ConnectedAccountOmit<ExtArgs> | null
    /**
     * The data used to create many ConnectedAccounts.
     */
    data: ConnectedAccountCreateManyInput | ConnectedAccountCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ConnectedAccount update
   */
  export type ConnectedAccountUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConnectedAccount
     */
    select?: ConnectedAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConnectedAccount
     */
    omit?: ConnectedAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConnectedAccountInclude<ExtArgs> | null
    /**
     * The data needed to update a ConnectedAccount.
     */
    data: XOR<ConnectedAccountUpdateInput, ConnectedAccountUncheckedUpdateInput>
    /**
     * Choose, which ConnectedAccount to update.
     */
    where: ConnectedAccountWhereUniqueInput
  }

  /**
   * ConnectedAccount updateMany
   */
  export type ConnectedAccountUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ConnectedAccounts.
     */
    data: XOR<ConnectedAccountUpdateManyMutationInput, ConnectedAccountUncheckedUpdateManyInput>
    /**
     * Filter which ConnectedAccounts to update
     */
    where?: ConnectedAccountWhereInput
    /**
     * Limit how many ConnectedAccounts to update.
     */
    limit?: number
  }

  /**
   * ConnectedAccount updateManyAndReturn
   */
  export type ConnectedAccountUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConnectedAccount
     */
    select?: ConnectedAccountSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ConnectedAccount
     */
    omit?: ConnectedAccountOmit<ExtArgs> | null
    /**
     * The data used to update ConnectedAccounts.
     */
    data: XOR<ConnectedAccountUpdateManyMutationInput, ConnectedAccountUncheckedUpdateManyInput>
    /**
     * Filter which ConnectedAccounts to update
     */
    where?: ConnectedAccountWhereInput
    /**
     * Limit how many ConnectedAccounts to update.
     */
    limit?: number
  }

  /**
   * ConnectedAccount upsert
   */
  export type ConnectedAccountUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConnectedAccount
     */
    select?: ConnectedAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConnectedAccount
     */
    omit?: ConnectedAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConnectedAccountInclude<ExtArgs> | null
    /**
     * The filter to search for the ConnectedAccount to update in case it exists.
     */
    where: ConnectedAccountWhereUniqueInput
    /**
     * In case the ConnectedAccount found by the `where` argument doesn't exist, create a new ConnectedAccount with this data.
     */
    create: XOR<ConnectedAccountCreateInput, ConnectedAccountUncheckedCreateInput>
    /**
     * In case the ConnectedAccount was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ConnectedAccountUpdateInput, ConnectedAccountUncheckedUpdateInput>
  }

  /**
   * ConnectedAccount delete
   */
  export type ConnectedAccountDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConnectedAccount
     */
    select?: ConnectedAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConnectedAccount
     */
    omit?: ConnectedAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConnectedAccountInclude<ExtArgs> | null
    /**
     * Filter which ConnectedAccount to delete.
     */
    where: ConnectedAccountWhereUniqueInput
  }

  /**
   * ConnectedAccount deleteMany
   */
  export type ConnectedAccountDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ConnectedAccounts to delete
     */
    where?: ConnectedAccountWhereInput
    /**
     * Limit how many ConnectedAccounts to delete.
     */
    limit?: number
  }

  /**
   * ConnectedAccount.smtpAccounts
   */
  export type ConnectedAccount$smtpAccountsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SmtpAccount
     */
    select?: SmtpAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SmtpAccount
     */
    omit?: SmtpAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SmtpAccountInclude<ExtArgs> | null
    where?: SmtpAccountWhereInput
    orderBy?: SmtpAccountOrderByWithRelationInput | SmtpAccountOrderByWithRelationInput[]
    cursor?: SmtpAccountWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SmtpAccountScalarFieldEnum | SmtpAccountScalarFieldEnum[]
  }

  /**
   * ConnectedAccount.draftEmailMessages
   */
  export type ConnectedAccount$draftEmailMessagesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DraftEmailMessage
     */
    select?: DraftEmailMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DraftEmailMessage
     */
    omit?: DraftEmailMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DraftEmailMessageInclude<ExtArgs> | null
    where?: DraftEmailMessageWhereInput
    orderBy?: DraftEmailMessageOrderByWithRelationInput | DraftEmailMessageOrderByWithRelationInput[]
    cursor?: DraftEmailMessageWhereUniqueInput
    take?: number
    skip?: number
    distinct?: DraftEmailMessageScalarFieldEnum | DraftEmailMessageScalarFieldEnum[]
  }

  /**
   * ConnectedAccount without action
   */
  export type ConnectedAccountDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConnectedAccount
     */
    select?: ConnectedAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConnectedAccount
     */
    omit?: ConnectedAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConnectedAccountInclude<ExtArgs> | null
  }


  /**
   * Model Account
   */

  export type AggregateAccount = {
    _count: AccountCountAggregateOutputType | null
    _min: AccountMinAggregateOutputType | null
    _max: AccountMaxAggregateOutputType | null
  }

  export type AccountMinAggregateOutputType = {
    id: string | null
    displayName: string | null
    displayImage: string | null
    neupid: string | null
    status: string | null
  }

  export type AccountMaxAggregateOutputType = {
    id: string | null
    displayName: string | null
    displayImage: string | null
    neupid: string | null
    status: string | null
  }

  export type AccountCountAggregateOutputType = {
    id: number
    displayName: number
    displayImage: number
    neupid: number
    status: number
    _all: number
  }


  export type AccountMinAggregateInputType = {
    id?: true
    displayName?: true
    displayImage?: true
    neupid?: true
    status?: true
  }

  export type AccountMaxAggregateInputType = {
    id?: true
    displayName?: true
    displayImage?: true
    neupid?: true
    status?: true
  }

  export type AccountCountAggregateInputType = {
    id?: true
    displayName?: true
    displayImage?: true
    neupid?: true
    status?: true
    _all?: true
  }

  export type AccountAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Account to aggregate.
     */
    where?: AccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Accounts to fetch.
     */
    orderBy?: AccountOrderByWithRelationInput | AccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: AccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Accounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Accounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned Accounts
    **/
    _count?: true | AccountCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: AccountMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: AccountMaxAggregateInputType
  }

  export type GetAccountAggregateType<T extends AccountAggregateArgs> = {
        [P in keyof T & keyof AggregateAccount]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAccount[P]>
      : GetScalarType<T[P], AggregateAccount[P]>
  }




  export type AccountGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AccountWhereInput
    orderBy?: AccountOrderByWithAggregationInput | AccountOrderByWithAggregationInput[]
    by: AccountScalarFieldEnum[] | AccountScalarFieldEnum
    having?: AccountScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AccountCountAggregateInputType | true
    _min?: AccountMinAggregateInputType
    _max?: AccountMaxAggregateInputType
  }

  export type AccountGroupByOutputType = {
    id: string
    displayName: string
    displayImage: string | null
    neupid: string
    status: string
    _count: AccountCountAggregateOutputType | null
    _min: AccountMinAggregateOutputType | null
    _max: AccountMaxAggregateOutputType | null
  }

  type GetAccountGroupByPayload<T extends AccountGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AccountGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AccountGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AccountGroupByOutputType[P]>
            : GetScalarType<T[P], AccountGroupByOutputType[P]>
        }
      >
    >


  export type AccountSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    displayName?: boolean
    displayImage?: boolean
    neupid?: boolean
    status?: boolean
    emailAddresses?: boolean | Account$emailAddressesArgs<ExtArgs>
    _count?: boolean | AccountCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["account"]>

  export type AccountSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    displayName?: boolean
    displayImage?: boolean
    neupid?: boolean
    status?: boolean
  }, ExtArgs["result"]["account"]>

  export type AccountSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    displayName?: boolean
    displayImage?: boolean
    neupid?: boolean
    status?: boolean
  }, ExtArgs["result"]["account"]>

  export type AccountSelectScalar = {
    id?: boolean
    displayName?: boolean
    displayImage?: boolean
    neupid?: boolean
    status?: boolean
  }

  export type AccountOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "displayName" | "displayImage" | "neupid" | "status", ExtArgs["result"]["account"]>
  export type AccountInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    emailAddresses?: boolean | Account$emailAddressesArgs<ExtArgs>
    _count?: boolean | AccountCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type AccountIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type AccountIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $AccountPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Account"
    objects: {
      emailAddresses: Prisma.$EmailAddressPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      displayName: string
      displayImage: string | null
      neupid: string
      status: string
    }, ExtArgs["result"]["account"]>
    composites: {}
  }

  type AccountGetPayload<S extends boolean | null | undefined | AccountDefaultArgs> = $Result.GetResult<Prisma.$AccountPayload, S>

  type AccountCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AccountFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AccountCountAggregateInputType | true
    }

  export interface AccountDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Account'], meta: { name: 'Account' } }
    /**
     * Find zero or one Account that matches the filter.
     * @param {AccountFindUniqueArgs} args - Arguments to find a Account
     * @example
     * // Get one Account
     * const account = await prisma.account.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AccountFindUniqueArgs>(args: SelectSubset<T, AccountFindUniqueArgs<ExtArgs>>): Prisma__AccountClient<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Account that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AccountFindUniqueOrThrowArgs} args - Arguments to find a Account
     * @example
     * // Get one Account
     * const account = await prisma.account.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AccountFindUniqueOrThrowArgs>(args: SelectSubset<T, AccountFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AccountClient<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Account that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AccountFindFirstArgs} args - Arguments to find a Account
     * @example
     * // Get one Account
     * const account = await prisma.account.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AccountFindFirstArgs>(args?: SelectSubset<T, AccountFindFirstArgs<ExtArgs>>): Prisma__AccountClient<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Account that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AccountFindFirstOrThrowArgs} args - Arguments to find a Account
     * @example
     * // Get one Account
     * const account = await prisma.account.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AccountFindFirstOrThrowArgs>(args?: SelectSubset<T, AccountFindFirstOrThrowArgs<ExtArgs>>): Prisma__AccountClient<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Accounts that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AccountFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Accounts
     * const accounts = await prisma.account.findMany()
     *
     * // Get first 10 Accounts
     * const accounts = await prisma.account.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const accountWithIdOnly = await prisma.account.findMany({ select: { id: true } })
     *
     */
    findMany<T extends AccountFindManyArgs>(args?: SelectSubset<T, AccountFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Account.
     * @param {AccountCreateArgs} args - Arguments to create a Account.
     * @example
     * // Create one Account
     * const Account = await prisma.account.create({
     *   data: {
     *     // ... data to create a Account
     *   }
     * })
     *
     */
    create<T extends AccountCreateArgs>(args: SelectSubset<T, AccountCreateArgs<ExtArgs>>): Prisma__AccountClient<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Accounts.
     * @param {AccountCreateManyArgs} args - Arguments to create many Accounts.
     * @example
     * // Create many Accounts
     * const account = await prisma.account.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends AccountCreateManyArgs>(args?: SelectSubset<T, AccountCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Accounts and returns the data saved in the database.
     * @param {AccountCreateManyAndReturnArgs} args - Arguments to create many Accounts.
     * @example
     * // Create many Accounts
     * const account = await prisma.account.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Accounts and only return the `id`
     * const accountWithIdOnly = await prisma.account.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends AccountCreateManyAndReturnArgs>(args?: SelectSubset<T, AccountCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Account.
     * @param {AccountDeleteArgs} args - Arguments to delete one Account.
     * @example
     * // Delete one Account
     * const Account = await prisma.account.delete({
     *   where: {
     *     // ... filter to delete one Account
     *   }
     * })
     *
     */
    delete<T extends AccountDeleteArgs>(args: SelectSubset<T, AccountDeleteArgs<ExtArgs>>): Prisma__AccountClient<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Account.
     * @param {AccountUpdateArgs} args - Arguments to update one Account.
     * @example
     * // Update one Account
     * const account = await prisma.account.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends AccountUpdateArgs>(args: SelectSubset<T, AccountUpdateArgs<ExtArgs>>): Prisma__AccountClient<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Accounts.
     * @param {AccountDeleteManyArgs} args - Arguments to filter Accounts to delete.
     * @example
     * // Delete a few Accounts
     * const { count } = await prisma.account.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends AccountDeleteManyArgs>(args?: SelectSubset<T, AccountDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Accounts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AccountUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Accounts
     * const account = await prisma.account.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends AccountUpdateManyArgs>(args: SelectSubset<T, AccountUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Accounts and returns the data updated in the database.
     * @param {AccountUpdateManyAndReturnArgs} args - Arguments to update many Accounts.
     * @example
     * // Update many Accounts
     * const account = await prisma.account.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Accounts and only return the `id`
     * const accountWithIdOnly = await prisma.account.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    updateManyAndReturn<T extends AccountUpdateManyAndReturnArgs>(args: SelectSubset<T, AccountUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Account.
     * @param {AccountUpsertArgs} args - Arguments to update or create a Account.
     * @example
     * // Update or create a Account
     * const account = await prisma.account.upsert({
     *   create: {
     *     // ... data to create a Account
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Account we want to update
     *   }
     * })
     */
    upsert<T extends AccountUpsertArgs>(args: SelectSubset<T, AccountUpsertArgs<ExtArgs>>): Prisma__AccountClient<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Accounts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AccountCountArgs} args - Arguments to filter Accounts to count.
     * @example
     * // Count the number of Accounts
     * const count = await prisma.account.count({
     *   where: {
     *     // ... the filter for the Accounts we want to count
     *   }
     * })
    **/
    count<T extends AccountCountArgs>(
      args?: Subset<T, AccountCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AccountCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Account.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AccountAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AccountAggregateArgs>(args: Subset<T, AccountAggregateArgs>): Prisma.PrismaPromise<GetAccountAggregateType<T>>

    /**
     * Group by Account.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AccountGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     *
    **/
    groupBy<
      T extends AccountGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AccountGroupByArgs['orderBy'] }
        : { orderBy?: AccountGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AccountGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAccountGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Account model
   */
  readonly fields: AccountFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Account.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AccountClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    emailAddresses<T extends Account$emailAddressesArgs<ExtArgs> = {}>(args?: Subset<T, Account$emailAddressesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EmailAddressPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Account model
   */
  interface AccountFieldRefs {
    readonly id: FieldRef<"Account", 'String'>
    readonly displayName: FieldRef<"Account", 'String'>
    readonly displayImage: FieldRef<"Account", 'String'>
    readonly neupid: FieldRef<"Account", 'String'>
    readonly status: FieldRef<"Account", 'String'>
  }


  // Custom InputTypes
  /**
   * Account findUnique
   */
  export type AccountFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
    /**
     * Filter, which Account to fetch.
     */
    where: AccountWhereUniqueInput
  }

  /**
   * Account findUniqueOrThrow
   */
  export type AccountFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
    /**
     * Filter, which Account to fetch.
     */
    where: AccountWhereUniqueInput
  }

  /**
   * Account findFirst
   */
  export type AccountFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
    /**
     * Filter, which Account to fetch.
     */
    where?: AccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Accounts to fetch.
     */
    orderBy?: AccountOrderByWithRelationInput | AccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Accounts.
     */
    cursor?: AccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Accounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Accounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Accounts.
     */
    distinct?: AccountScalarFieldEnum | AccountScalarFieldEnum[]
  }

  /**
   * Account findFirstOrThrow
   */
  export type AccountFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
    /**
     * Filter, which Account to fetch.
     */
    where?: AccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Accounts to fetch.
     */
    orderBy?: AccountOrderByWithRelationInput | AccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Accounts.
     */
    cursor?: AccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Accounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Accounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Accounts.
     */
    distinct?: AccountScalarFieldEnum | AccountScalarFieldEnum[]
  }

  /**
   * Account findMany
   */
  export type AccountFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
    /**
     * Filter, which Accounts to fetch.
     */
    where?: AccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Accounts to fetch.
     */
    orderBy?: AccountOrderByWithRelationInput | AccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing Accounts.
     */
    cursor?: AccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Accounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Accounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Accounts.
     */
    distinct?: AccountScalarFieldEnum | AccountScalarFieldEnum[]
  }

  /**
   * Account create
   */
  export type AccountCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
    /**
     * The data needed to create a Account.
     */
    data: XOR<AccountCreateInput, AccountUncheckedCreateInput>
  }

  /**
   * Account createMany
   */
  export type AccountCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Accounts.
     */
    data: AccountCreateManyInput | AccountCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Account createManyAndReturn
   */
  export type AccountCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * The data used to create many Accounts.
     */
    data: AccountCreateManyInput | AccountCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Account update
   */
  export type AccountUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
    /**
     * The data needed to update a Account.
     */
    data: XOR<AccountUpdateInput, AccountUncheckedUpdateInput>
    /**
     * Choose, which Account to update.
     */
    where: AccountWhereUniqueInput
  }

  /**
   * Account updateMany
   */
  export type AccountUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Accounts.
     */
    data: XOR<AccountUpdateManyMutationInput, AccountUncheckedUpdateManyInput>
    /**
     * Filter which Accounts to update
     */
    where?: AccountWhereInput
    /**
     * Limit how many Accounts to update.
     */
    limit?: number
  }

  /**
   * Account updateManyAndReturn
   */
  export type AccountUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * The data used to update Accounts.
     */
    data: XOR<AccountUpdateManyMutationInput, AccountUncheckedUpdateManyInput>
    /**
     * Filter which Accounts to update
     */
    where?: AccountWhereInput
    /**
     * Limit how many Accounts to update.
     */
    limit?: number
  }

  /**
   * Account upsert
   */
  export type AccountUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
    /**
     * The filter to search for the Account to update in case it exists.
     */
    where: AccountWhereUniqueInput
    /**
     * In case the Account found by the `where` argument doesn't exist, create a new Account with this data.
     */
    create: XOR<AccountCreateInput, AccountUncheckedCreateInput>
    /**
     * In case the Account was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AccountUpdateInput, AccountUncheckedUpdateInput>
  }

  /**
   * Account delete
   */
  export type AccountDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
    /**
     * Filter which Account to delete.
     */
    where: AccountWhereUniqueInput
  }

  /**
   * Account deleteMany
   */
  export type AccountDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Accounts to delete
     */
    where?: AccountWhereInput
    /**
     * Limit how many Accounts to delete.
     */
    limit?: number
  }

  /**
   * Account.emailAddresses
   */
  export type Account$emailAddressesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmailAddress
     */
    select?: EmailAddressSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmailAddress
     */
    omit?: EmailAddressOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmailAddressInclude<ExtArgs> | null
    where?: EmailAddressWhereInput
    orderBy?: EmailAddressOrderByWithRelationInput | EmailAddressOrderByWithRelationInput[]
    cursor?: EmailAddressWhereUniqueInput
    take?: number
    skip?: number
    distinct?: EmailAddressScalarFieldEnum | EmailAddressScalarFieldEnum[]
  }

  /**
   * Account without action
   */
  export type AccountDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
  }


  /**
   * Model Identity
   */

  export type AggregateIdentity = {
    _count: IdentityCountAggregateOutputType | null
    _min: IdentityMinAggregateOutputType | null
    _max: IdentityMaxAggregateOutputType | null
  }

  export type IdentityMinAggregateOutputType = {
    id: string | null
    email: string | null
    name: string | null
    organizationId: string | null
    image: string | null
  }

  export type IdentityMaxAggregateOutputType = {
    id: string | null
    email: string | null
    name: string | null
    organizationId: string | null
    image: string | null
  }

  export type IdentityCountAggregateOutputType = {
    id: number
    email: number
    name: number
    organizationId: number
    organizationMetadata: number
    image: number
    details: number
    _all: number
  }


  export type IdentityMinAggregateInputType = {
    id?: true
    email?: true
    name?: true
    organizationId?: true
    image?: true
  }

  export type IdentityMaxAggregateInputType = {
    id?: true
    email?: true
    name?: true
    organizationId?: true
    image?: true
  }

  export type IdentityCountAggregateInputType = {
    id?: true
    email?: true
    name?: true
    organizationId?: true
    organizationMetadata?: true
    image?: true
    details?: true
    _all?: true
  }

  export type IdentityAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Identity to aggregate.
     */
    where?: IdentityWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Identities to fetch.
     */
    orderBy?: IdentityOrderByWithRelationInput | IdentityOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: IdentityWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Identities from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Identities.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned Identities
    **/
    _count?: true | IdentityCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: IdentityMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: IdentityMaxAggregateInputType
  }

  export type GetIdentityAggregateType<T extends IdentityAggregateArgs> = {
        [P in keyof T & keyof AggregateIdentity]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateIdentity[P]>
      : GetScalarType<T[P], AggregateIdentity[P]>
  }




  export type IdentityGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: IdentityWhereInput
    orderBy?: IdentityOrderByWithAggregationInput | IdentityOrderByWithAggregationInput[]
    by: IdentityScalarFieldEnum[] | IdentityScalarFieldEnum
    having?: IdentityScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: IdentityCountAggregateInputType | true
    _min?: IdentityMinAggregateInputType
    _max?: IdentityMaxAggregateInputType
  }

  export type IdentityGroupByOutputType = {
    id: string
    email: string
    name: string
    organizationId: string | null
    organizationMetadata: JsonValue
    image: string | null
    details: JsonValue
    _count: IdentityCountAggregateOutputType | null
    _min: IdentityMinAggregateOutputType | null
    _max: IdentityMaxAggregateOutputType | null
  }

  type GetIdentityGroupByPayload<T extends IdentityGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<IdentityGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof IdentityGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], IdentityGroupByOutputType[P]>
            : GetScalarType<T[P], IdentityGroupByOutputType[P]>
        }
      >
    >


  export type IdentitySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    name?: boolean
    organizationId?: boolean
    organizationMetadata?: boolean
    image?: boolean
    details?: boolean
    organization?: boolean | Identity$organizationArgs<ExtArgs>
  }, ExtArgs["result"]["identity"]>

  export type IdentitySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    name?: boolean
    organizationId?: boolean
    organizationMetadata?: boolean
    image?: boolean
    details?: boolean
    organization?: boolean | Identity$organizationArgs<ExtArgs>
  }, ExtArgs["result"]["identity"]>

  export type IdentitySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    name?: boolean
    organizationId?: boolean
    organizationMetadata?: boolean
    image?: boolean
    details?: boolean
    organization?: boolean | Identity$organizationArgs<ExtArgs>
  }, ExtArgs["result"]["identity"]>

  export type IdentitySelectScalar = {
    id?: boolean
    email?: boolean
    name?: boolean
    organizationId?: boolean
    organizationMetadata?: boolean
    image?: boolean
    details?: boolean
  }

  export type IdentityOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "email" | "name" | "organizationId" | "organizationMetadata" | "image" | "details", ExtArgs["result"]["identity"]>
  export type IdentityInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    organization?: boolean | Identity$organizationArgs<ExtArgs>
  }
  export type IdentityIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    organization?: boolean | Identity$organizationArgs<ExtArgs>
  }
  export type IdentityIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    organization?: boolean | Identity$organizationArgs<ExtArgs>
  }

  export type $IdentityPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Identity"
    objects: {
      organization: Prisma.$OrganizationIdentityPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      email: string
      name: string
      organizationId: string | null
      organizationMetadata: Prisma.JsonValue
      image: string | null
      details: Prisma.JsonValue
    }, ExtArgs["result"]["identity"]>
    composites: {}
  }

  type IdentityGetPayload<S extends boolean | null | undefined | IdentityDefaultArgs> = $Result.GetResult<Prisma.$IdentityPayload, S>

  type IdentityCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<IdentityFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: IdentityCountAggregateInputType | true
    }

  export interface IdentityDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Identity'], meta: { name: 'Identity' } }
    /**
     * Find zero or one Identity that matches the filter.
     * @param {IdentityFindUniqueArgs} args - Arguments to find a Identity
     * @example
     * // Get one Identity
     * const identity = await prisma.identity.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends IdentityFindUniqueArgs>(args: SelectSubset<T, IdentityFindUniqueArgs<ExtArgs>>): Prisma__IdentityClient<$Result.GetResult<Prisma.$IdentityPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Identity that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {IdentityFindUniqueOrThrowArgs} args - Arguments to find a Identity
     * @example
     * // Get one Identity
     * const identity = await prisma.identity.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends IdentityFindUniqueOrThrowArgs>(args: SelectSubset<T, IdentityFindUniqueOrThrowArgs<ExtArgs>>): Prisma__IdentityClient<$Result.GetResult<Prisma.$IdentityPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Identity that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IdentityFindFirstArgs} args - Arguments to find a Identity
     * @example
     * // Get one Identity
     * const identity = await prisma.identity.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends IdentityFindFirstArgs>(args?: SelectSubset<T, IdentityFindFirstArgs<ExtArgs>>): Prisma__IdentityClient<$Result.GetResult<Prisma.$IdentityPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Identity that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IdentityFindFirstOrThrowArgs} args - Arguments to find a Identity
     * @example
     * // Get one Identity
     * const identity = await prisma.identity.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends IdentityFindFirstOrThrowArgs>(args?: SelectSubset<T, IdentityFindFirstOrThrowArgs<ExtArgs>>): Prisma__IdentityClient<$Result.GetResult<Prisma.$IdentityPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Identities that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IdentityFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Identities
     * const identities = await prisma.identity.findMany()
     *
     * // Get first 10 Identities
     * const identities = await prisma.identity.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const identityWithIdOnly = await prisma.identity.findMany({ select: { id: true } })
     *
     */
    findMany<T extends IdentityFindManyArgs>(args?: SelectSubset<T, IdentityFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$IdentityPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Identity.
     * @param {IdentityCreateArgs} args - Arguments to create a Identity.
     * @example
     * // Create one Identity
     * const Identity = await prisma.identity.create({
     *   data: {
     *     // ... data to create a Identity
     *   }
     * })
     *
     */
    create<T extends IdentityCreateArgs>(args: SelectSubset<T, IdentityCreateArgs<ExtArgs>>): Prisma__IdentityClient<$Result.GetResult<Prisma.$IdentityPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Identities.
     * @param {IdentityCreateManyArgs} args - Arguments to create many Identities.
     * @example
     * // Create many Identities
     * const identity = await prisma.identity.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends IdentityCreateManyArgs>(args?: SelectSubset<T, IdentityCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Identities and returns the data saved in the database.
     * @param {IdentityCreateManyAndReturnArgs} args - Arguments to create many Identities.
     * @example
     * // Create many Identities
     * const identity = await prisma.identity.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Identities and only return the `id`
     * const identityWithIdOnly = await prisma.identity.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends IdentityCreateManyAndReturnArgs>(args?: SelectSubset<T, IdentityCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$IdentityPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Identity.
     * @param {IdentityDeleteArgs} args - Arguments to delete one Identity.
     * @example
     * // Delete one Identity
     * const Identity = await prisma.identity.delete({
     *   where: {
     *     // ... filter to delete one Identity
     *   }
     * })
     *
     */
    delete<T extends IdentityDeleteArgs>(args: SelectSubset<T, IdentityDeleteArgs<ExtArgs>>): Prisma__IdentityClient<$Result.GetResult<Prisma.$IdentityPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Identity.
     * @param {IdentityUpdateArgs} args - Arguments to update one Identity.
     * @example
     * // Update one Identity
     * const identity = await prisma.identity.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends IdentityUpdateArgs>(args: SelectSubset<T, IdentityUpdateArgs<ExtArgs>>): Prisma__IdentityClient<$Result.GetResult<Prisma.$IdentityPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Identities.
     * @param {IdentityDeleteManyArgs} args - Arguments to filter Identities to delete.
     * @example
     * // Delete a few Identities
     * const { count } = await prisma.identity.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends IdentityDeleteManyArgs>(args?: SelectSubset<T, IdentityDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Identities.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IdentityUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Identities
     * const identity = await prisma.identity.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends IdentityUpdateManyArgs>(args: SelectSubset<T, IdentityUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Identities and returns the data updated in the database.
     * @param {IdentityUpdateManyAndReturnArgs} args - Arguments to update many Identities.
     * @example
     * // Update many Identities
     * const identity = await prisma.identity.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Identities and only return the `id`
     * const identityWithIdOnly = await prisma.identity.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    updateManyAndReturn<T extends IdentityUpdateManyAndReturnArgs>(args: SelectSubset<T, IdentityUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$IdentityPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Identity.
     * @param {IdentityUpsertArgs} args - Arguments to update or create a Identity.
     * @example
     * // Update or create a Identity
     * const identity = await prisma.identity.upsert({
     *   create: {
     *     // ... data to create a Identity
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Identity we want to update
     *   }
     * })
     */
    upsert<T extends IdentityUpsertArgs>(args: SelectSubset<T, IdentityUpsertArgs<ExtArgs>>): Prisma__IdentityClient<$Result.GetResult<Prisma.$IdentityPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Identities.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IdentityCountArgs} args - Arguments to filter Identities to count.
     * @example
     * // Count the number of Identities
     * const count = await prisma.identity.count({
     *   where: {
     *     // ... the filter for the Identities we want to count
     *   }
     * })
    **/
    count<T extends IdentityCountArgs>(
      args?: Subset<T, IdentityCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], IdentityCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Identity.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IdentityAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends IdentityAggregateArgs>(args: Subset<T, IdentityAggregateArgs>): Prisma.PrismaPromise<GetIdentityAggregateType<T>>

    /**
     * Group by Identity.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IdentityGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     *
    **/
    groupBy<
      T extends IdentityGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: IdentityGroupByArgs['orderBy'] }
        : { orderBy?: IdentityGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, IdentityGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetIdentityGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Identity model
   */
  readonly fields: IdentityFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Identity.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__IdentityClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    organization<T extends Identity$organizationArgs<ExtArgs> = {}>(args?: Subset<T, Identity$organizationArgs<ExtArgs>>): Prisma__OrganizationIdentityClient<$Result.GetResult<Prisma.$OrganizationIdentityPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Identity model
   */
  interface IdentityFieldRefs {
    readonly id: FieldRef<"Identity", 'String'>
    readonly email: FieldRef<"Identity", 'String'>
    readonly name: FieldRef<"Identity", 'String'>
    readonly organizationId: FieldRef<"Identity", 'String'>
    readonly organizationMetadata: FieldRef<"Identity", 'Json'>
    readonly image: FieldRef<"Identity", 'String'>
    readonly details: FieldRef<"Identity", 'Json'>
  }


  // Custom InputTypes
  /**
   * Identity findUnique
   */
  export type IdentityFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Identity
     */
    select?: IdentitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Identity
     */
    omit?: IdentityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IdentityInclude<ExtArgs> | null
    /**
     * Filter, which Identity to fetch.
     */
    where: IdentityWhereUniqueInput
  }

  /**
   * Identity findUniqueOrThrow
   */
  export type IdentityFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Identity
     */
    select?: IdentitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Identity
     */
    omit?: IdentityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IdentityInclude<ExtArgs> | null
    /**
     * Filter, which Identity to fetch.
     */
    where: IdentityWhereUniqueInput
  }

  /**
   * Identity findFirst
   */
  export type IdentityFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Identity
     */
    select?: IdentitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Identity
     */
    omit?: IdentityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IdentityInclude<ExtArgs> | null
    /**
     * Filter, which Identity to fetch.
     */
    where?: IdentityWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Identities to fetch.
     */
    orderBy?: IdentityOrderByWithRelationInput | IdentityOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Identities.
     */
    cursor?: IdentityWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Identities from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Identities.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Identities.
     */
    distinct?: IdentityScalarFieldEnum | IdentityScalarFieldEnum[]
  }

  /**
   * Identity findFirstOrThrow
   */
  export type IdentityFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Identity
     */
    select?: IdentitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Identity
     */
    omit?: IdentityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IdentityInclude<ExtArgs> | null
    /**
     * Filter, which Identity to fetch.
     */
    where?: IdentityWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Identities to fetch.
     */
    orderBy?: IdentityOrderByWithRelationInput | IdentityOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Identities.
     */
    cursor?: IdentityWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Identities from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Identities.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Identities.
     */
    distinct?: IdentityScalarFieldEnum | IdentityScalarFieldEnum[]
  }

  /**
   * Identity findMany
   */
  export type IdentityFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Identity
     */
    select?: IdentitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Identity
     */
    omit?: IdentityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IdentityInclude<ExtArgs> | null
    /**
     * Filter, which Identities to fetch.
     */
    where?: IdentityWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Identities to fetch.
     */
    orderBy?: IdentityOrderByWithRelationInput | IdentityOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing Identities.
     */
    cursor?: IdentityWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Identities from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Identities.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Identities.
     */
    distinct?: IdentityScalarFieldEnum | IdentityScalarFieldEnum[]
  }

  /**
   * Identity create
   */
  export type IdentityCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Identity
     */
    select?: IdentitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Identity
     */
    omit?: IdentityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IdentityInclude<ExtArgs> | null
    /**
     * The data needed to create a Identity.
     */
    data: XOR<IdentityCreateInput, IdentityUncheckedCreateInput>
  }

  /**
   * Identity createMany
   */
  export type IdentityCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Identities.
     */
    data: IdentityCreateManyInput | IdentityCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Identity createManyAndReturn
   */
  export type IdentityCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Identity
     */
    select?: IdentitySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Identity
     */
    omit?: IdentityOmit<ExtArgs> | null
    /**
     * The data used to create many Identities.
     */
    data: IdentityCreateManyInput | IdentityCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IdentityIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Identity update
   */
  export type IdentityUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Identity
     */
    select?: IdentitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Identity
     */
    omit?: IdentityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IdentityInclude<ExtArgs> | null
    /**
     * The data needed to update a Identity.
     */
    data: XOR<IdentityUpdateInput, IdentityUncheckedUpdateInput>
    /**
     * Choose, which Identity to update.
     */
    where: IdentityWhereUniqueInput
  }

  /**
   * Identity updateMany
   */
  export type IdentityUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Identities.
     */
    data: XOR<IdentityUpdateManyMutationInput, IdentityUncheckedUpdateManyInput>
    /**
     * Filter which Identities to update
     */
    where?: IdentityWhereInput
    /**
     * Limit how many Identities to update.
     */
    limit?: number
  }

  /**
   * Identity updateManyAndReturn
   */
  export type IdentityUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Identity
     */
    select?: IdentitySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Identity
     */
    omit?: IdentityOmit<ExtArgs> | null
    /**
     * The data used to update Identities.
     */
    data: XOR<IdentityUpdateManyMutationInput, IdentityUncheckedUpdateManyInput>
    /**
     * Filter which Identities to update
     */
    where?: IdentityWhereInput
    /**
     * Limit how many Identities to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IdentityIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Identity upsert
   */
  export type IdentityUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Identity
     */
    select?: IdentitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Identity
     */
    omit?: IdentityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IdentityInclude<ExtArgs> | null
    /**
     * The filter to search for the Identity to update in case it exists.
     */
    where: IdentityWhereUniqueInput
    /**
     * In case the Identity found by the `where` argument doesn't exist, create a new Identity with this data.
     */
    create: XOR<IdentityCreateInput, IdentityUncheckedCreateInput>
    /**
     * In case the Identity was found with the provided `where` argument, update it with this data.
     */
    update: XOR<IdentityUpdateInput, IdentityUncheckedUpdateInput>
  }

  /**
   * Identity delete
   */
  export type IdentityDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Identity
     */
    select?: IdentitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Identity
     */
    omit?: IdentityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IdentityInclude<ExtArgs> | null
    /**
     * Filter which Identity to delete.
     */
    where: IdentityWhereUniqueInput
  }

  /**
   * Identity deleteMany
   */
  export type IdentityDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Identities to delete
     */
    where?: IdentityWhereInput
    /**
     * Limit how many Identities to delete.
     */
    limit?: number
  }

  /**
   * Identity.organization
   */
  export type Identity$organizationArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrganizationIdentity
     */
    select?: OrganizationIdentitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrganizationIdentity
     */
    omit?: OrganizationIdentityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizationIdentityInclude<ExtArgs> | null
    where?: OrganizationIdentityWhereInput
  }

  /**
   * Identity without action
   */
  export type IdentityDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Identity
     */
    select?: IdentitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Identity
     */
    omit?: IdentityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IdentityInclude<ExtArgs> | null
  }


  /**
   * Model OrganizationIdentity
   */

  export type AggregateOrganizationIdentity = {
    _count: OrganizationIdentityCountAggregateOutputType | null
    _min: OrganizationIdentityMinAggregateOutputType | null
    _max: OrganizationIdentityMaxAggregateOutputType | null
  }

  export type OrganizationIdentityMinAggregateOutputType = {
    id: string | null
    name: string | null
    domain: string | null
    displayImage: string | null
  }

  export type OrganizationIdentityMaxAggregateOutputType = {
    id: string | null
    name: string | null
    domain: string | null
    displayImage: string | null
  }

  export type OrganizationIdentityCountAggregateOutputType = {
    id: number
    name: number
    domain: number
    displayImage: number
    _all: number
  }


  export type OrganizationIdentityMinAggregateInputType = {
    id?: true
    name?: true
    domain?: true
    displayImage?: true
  }

  export type OrganizationIdentityMaxAggregateInputType = {
    id?: true
    name?: true
    domain?: true
    displayImage?: true
  }

  export type OrganizationIdentityCountAggregateInputType = {
    id?: true
    name?: true
    domain?: true
    displayImage?: true
    _all?: true
  }

  export type OrganizationIdentityAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which OrganizationIdentity to aggregate.
     */
    where?: OrganizationIdentityWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of OrganizationIdentities to fetch.
     */
    orderBy?: OrganizationIdentityOrderByWithRelationInput | OrganizationIdentityOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: OrganizationIdentityWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` OrganizationIdentities from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` OrganizationIdentities.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned OrganizationIdentities
    **/
    _count?: true | OrganizationIdentityCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: OrganizationIdentityMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: OrganizationIdentityMaxAggregateInputType
  }

  export type GetOrganizationIdentityAggregateType<T extends OrganizationIdentityAggregateArgs> = {
        [P in keyof T & keyof AggregateOrganizationIdentity]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateOrganizationIdentity[P]>
      : GetScalarType<T[P], AggregateOrganizationIdentity[P]>
  }




  export type OrganizationIdentityGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OrganizationIdentityWhereInput
    orderBy?: OrganizationIdentityOrderByWithAggregationInput | OrganizationIdentityOrderByWithAggregationInput[]
    by: OrganizationIdentityScalarFieldEnum[] | OrganizationIdentityScalarFieldEnum
    having?: OrganizationIdentityScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: OrganizationIdentityCountAggregateInputType | true
    _min?: OrganizationIdentityMinAggregateInputType
    _max?: OrganizationIdentityMaxAggregateInputType
  }

  export type OrganizationIdentityGroupByOutputType = {
    id: string
    name: string
    domain: string
    displayImage: string | null
    _count: OrganizationIdentityCountAggregateOutputType | null
    _min: OrganizationIdentityMinAggregateOutputType | null
    _max: OrganizationIdentityMaxAggregateOutputType | null
  }

  type GetOrganizationIdentityGroupByPayload<T extends OrganizationIdentityGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<OrganizationIdentityGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof OrganizationIdentityGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], OrganizationIdentityGroupByOutputType[P]>
            : GetScalarType<T[P], OrganizationIdentityGroupByOutputType[P]>
        }
      >
    >


  export type OrganizationIdentitySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    domain?: boolean
    displayImage?: boolean
    identities?: boolean | OrganizationIdentity$identitiesArgs<ExtArgs>
    _count?: boolean | OrganizationIdentityCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["organizationIdentity"]>

  export type OrganizationIdentitySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    domain?: boolean
    displayImage?: boolean
  }, ExtArgs["result"]["organizationIdentity"]>

  export type OrganizationIdentitySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    domain?: boolean
    displayImage?: boolean
  }, ExtArgs["result"]["organizationIdentity"]>

  export type OrganizationIdentitySelectScalar = {
    id?: boolean
    name?: boolean
    domain?: boolean
    displayImage?: boolean
  }

  export type OrganizationIdentityOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "domain" | "displayImage", ExtArgs["result"]["organizationIdentity"]>
  export type OrganizationIdentityInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    identities?: boolean | OrganizationIdentity$identitiesArgs<ExtArgs>
    _count?: boolean | OrganizationIdentityCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type OrganizationIdentityIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type OrganizationIdentityIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $OrganizationIdentityPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "OrganizationIdentity"
    objects: {
      identities: Prisma.$IdentityPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      domain: string
      displayImage: string | null
    }, ExtArgs["result"]["organizationIdentity"]>
    composites: {}
  }

  type OrganizationIdentityGetPayload<S extends boolean | null | undefined | OrganizationIdentityDefaultArgs> = $Result.GetResult<Prisma.$OrganizationIdentityPayload, S>

  type OrganizationIdentityCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<OrganizationIdentityFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: OrganizationIdentityCountAggregateInputType | true
    }

  export interface OrganizationIdentityDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['OrganizationIdentity'], meta: { name: 'OrganizationIdentity' } }
    /**
     * Find zero or one OrganizationIdentity that matches the filter.
     * @param {OrganizationIdentityFindUniqueArgs} args - Arguments to find a OrganizationIdentity
     * @example
     * // Get one OrganizationIdentity
     * const organizationIdentity = await prisma.organizationIdentity.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends OrganizationIdentityFindUniqueArgs>(args: SelectSubset<T, OrganizationIdentityFindUniqueArgs<ExtArgs>>): Prisma__OrganizationIdentityClient<$Result.GetResult<Prisma.$OrganizationIdentityPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one OrganizationIdentity that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {OrganizationIdentityFindUniqueOrThrowArgs} args - Arguments to find a OrganizationIdentity
     * @example
     * // Get one OrganizationIdentity
     * const organizationIdentity = await prisma.organizationIdentity.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends OrganizationIdentityFindUniqueOrThrowArgs>(args: SelectSubset<T, OrganizationIdentityFindUniqueOrThrowArgs<ExtArgs>>): Prisma__OrganizationIdentityClient<$Result.GetResult<Prisma.$OrganizationIdentityPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first OrganizationIdentity that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrganizationIdentityFindFirstArgs} args - Arguments to find a OrganizationIdentity
     * @example
     * // Get one OrganizationIdentity
     * const organizationIdentity = await prisma.organizationIdentity.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends OrganizationIdentityFindFirstArgs>(args?: SelectSubset<T, OrganizationIdentityFindFirstArgs<ExtArgs>>): Prisma__OrganizationIdentityClient<$Result.GetResult<Prisma.$OrganizationIdentityPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first OrganizationIdentity that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrganizationIdentityFindFirstOrThrowArgs} args - Arguments to find a OrganizationIdentity
     * @example
     * // Get one OrganizationIdentity
     * const organizationIdentity = await prisma.organizationIdentity.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends OrganizationIdentityFindFirstOrThrowArgs>(args?: SelectSubset<T, OrganizationIdentityFindFirstOrThrowArgs<ExtArgs>>): Prisma__OrganizationIdentityClient<$Result.GetResult<Prisma.$OrganizationIdentityPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more OrganizationIdentities that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrganizationIdentityFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all OrganizationIdentities
     * const organizationIdentities = await prisma.organizationIdentity.findMany()
     *
     * // Get first 10 OrganizationIdentities
     * const organizationIdentities = await prisma.organizationIdentity.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const organizationIdentityWithIdOnly = await prisma.organizationIdentity.findMany({ select: { id: true } })
     *
     */
    findMany<T extends OrganizationIdentityFindManyArgs>(args?: SelectSubset<T, OrganizationIdentityFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrganizationIdentityPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a OrganizationIdentity.
     * @param {OrganizationIdentityCreateArgs} args - Arguments to create a OrganizationIdentity.
     * @example
     * // Create one OrganizationIdentity
     * const OrganizationIdentity = await prisma.organizationIdentity.create({
     *   data: {
     *     // ... data to create a OrganizationIdentity
     *   }
     * })
     *
     */
    create<T extends OrganizationIdentityCreateArgs>(args: SelectSubset<T, OrganizationIdentityCreateArgs<ExtArgs>>): Prisma__OrganizationIdentityClient<$Result.GetResult<Prisma.$OrganizationIdentityPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many OrganizationIdentities.
     * @param {OrganizationIdentityCreateManyArgs} args - Arguments to create many OrganizationIdentities.
     * @example
     * // Create many OrganizationIdentities
     * const organizationIdentity = await prisma.organizationIdentity.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends OrganizationIdentityCreateManyArgs>(args?: SelectSubset<T, OrganizationIdentityCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many OrganizationIdentities and returns the data saved in the database.
     * @param {OrganizationIdentityCreateManyAndReturnArgs} args - Arguments to create many OrganizationIdentities.
     * @example
     * // Create many OrganizationIdentities
     * const organizationIdentity = await prisma.organizationIdentity.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many OrganizationIdentities and only return the `id`
     * const organizationIdentityWithIdOnly = await prisma.organizationIdentity.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends OrganizationIdentityCreateManyAndReturnArgs>(args?: SelectSubset<T, OrganizationIdentityCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrganizationIdentityPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a OrganizationIdentity.
     * @param {OrganizationIdentityDeleteArgs} args - Arguments to delete one OrganizationIdentity.
     * @example
     * // Delete one OrganizationIdentity
     * const OrganizationIdentity = await prisma.organizationIdentity.delete({
     *   where: {
     *     // ... filter to delete one OrganizationIdentity
     *   }
     * })
     *
     */
    delete<T extends OrganizationIdentityDeleteArgs>(args: SelectSubset<T, OrganizationIdentityDeleteArgs<ExtArgs>>): Prisma__OrganizationIdentityClient<$Result.GetResult<Prisma.$OrganizationIdentityPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one OrganizationIdentity.
     * @param {OrganizationIdentityUpdateArgs} args - Arguments to update one OrganizationIdentity.
     * @example
     * // Update one OrganizationIdentity
     * const organizationIdentity = await prisma.organizationIdentity.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends OrganizationIdentityUpdateArgs>(args: SelectSubset<T, OrganizationIdentityUpdateArgs<ExtArgs>>): Prisma__OrganizationIdentityClient<$Result.GetResult<Prisma.$OrganizationIdentityPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more OrganizationIdentities.
     * @param {OrganizationIdentityDeleteManyArgs} args - Arguments to filter OrganizationIdentities to delete.
     * @example
     * // Delete a few OrganizationIdentities
     * const { count } = await prisma.organizationIdentity.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends OrganizationIdentityDeleteManyArgs>(args?: SelectSubset<T, OrganizationIdentityDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more OrganizationIdentities.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrganizationIdentityUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many OrganizationIdentities
     * const organizationIdentity = await prisma.organizationIdentity.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends OrganizationIdentityUpdateManyArgs>(args: SelectSubset<T, OrganizationIdentityUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more OrganizationIdentities and returns the data updated in the database.
     * @param {OrganizationIdentityUpdateManyAndReturnArgs} args - Arguments to update many OrganizationIdentities.
     * @example
     * // Update many OrganizationIdentities
     * const organizationIdentity = await prisma.organizationIdentity.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more OrganizationIdentities and only return the `id`
     * const organizationIdentityWithIdOnly = await prisma.organizationIdentity.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    updateManyAndReturn<T extends OrganizationIdentityUpdateManyAndReturnArgs>(args: SelectSubset<T, OrganizationIdentityUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrganizationIdentityPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one OrganizationIdentity.
     * @param {OrganizationIdentityUpsertArgs} args - Arguments to update or create a OrganizationIdentity.
     * @example
     * // Update or create a OrganizationIdentity
     * const organizationIdentity = await prisma.organizationIdentity.upsert({
     *   create: {
     *     // ... data to create a OrganizationIdentity
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the OrganizationIdentity we want to update
     *   }
     * })
     */
    upsert<T extends OrganizationIdentityUpsertArgs>(args: SelectSubset<T, OrganizationIdentityUpsertArgs<ExtArgs>>): Prisma__OrganizationIdentityClient<$Result.GetResult<Prisma.$OrganizationIdentityPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of OrganizationIdentities.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrganizationIdentityCountArgs} args - Arguments to filter OrganizationIdentities to count.
     * @example
     * // Count the number of OrganizationIdentities
     * const count = await prisma.organizationIdentity.count({
     *   where: {
     *     // ... the filter for the OrganizationIdentities we want to count
     *   }
     * })
    **/
    count<T extends OrganizationIdentityCountArgs>(
      args?: Subset<T, OrganizationIdentityCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], OrganizationIdentityCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a OrganizationIdentity.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrganizationIdentityAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends OrganizationIdentityAggregateArgs>(args: Subset<T, OrganizationIdentityAggregateArgs>): Prisma.PrismaPromise<GetOrganizationIdentityAggregateType<T>>

    /**
     * Group by OrganizationIdentity.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrganizationIdentityGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     *
    **/
    groupBy<
      T extends OrganizationIdentityGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: OrganizationIdentityGroupByArgs['orderBy'] }
        : { orderBy?: OrganizationIdentityGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, OrganizationIdentityGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetOrganizationIdentityGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the OrganizationIdentity model
   */
  readonly fields: OrganizationIdentityFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for OrganizationIdentity.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__OrganizationIdentityClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    identities<T extends OrganizationIdentity$identitiesArgs<ExtArgs> = {}>(args?: Subset<T, OrganizationIdentity$identitiesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$IdentityPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the OrganizationIdentity model
   */
  interface OrganizationIdentityFieldRefs {
    readonly id: FieldRef<"OrganizationIdentity", 'String'>
    readonly name: FieldRef<"OrganizationIdentity", 'String'>
    readonly domain: FieldRef<"OrganizationIdentity", 'String'>
    readonly displayImage: FieldRef<"OrganizationIdentity", 'String'>
  }


  // Custom InputTypes
  /**
   * OrganizationIdentity findUnique
   */
  export type OrganizationIdentityFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrganizationIdentity
     */
    select?: OrganizationIdentitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrganizationIdentity
     */
    omit?: OrganizationIdentityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizationIdentityInclude<ExtArgs> | null
    /**
     * Filter, which OrganizationIdentity to fetch.
     */
    where: OrganizationIdentityWhereUniqueInput
  }

  /**
   * OrganizationIdentity findUniqueOrThrow
   */
  export type OrganizationIdentityFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrganizationIdentity
     */
    select?: OrganizationIdentitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrganizationIdentity
     */
    omit?: OrganizationIdentityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizationIdentityInclude<ExtArgs> | null
    /**
     * Filter, which OrganizationIdentity to fetch.
     */
    where: OrganizationIdentityWhereUniqueInput
  }

  /**
   * OrganizationIdentity findFirst
   */
  export type OrganizationIdentityFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrganizationIdentity
     */
    select?: OrganizationIdentitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrganizationIdentity
     */
    omit?: OrganizationIdentityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizationIdentityInclude<ExtArgs> | null
    /**
     * Filter, which OrganizationIdentity to fetch.
     */
    where?: OrganizationIdentityWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of OrganizationIdentities to fetch.
     */
    orderBy?: OrganizationIdentityOrderByWithRelationInput | OrganizationIdentityOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for OrganizationIdentities.
     */
    cursor?: OrganizationIdentityWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` OrganizationIdentities from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` OrganizationIdentities.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of OrganizationIdentities.
     */
    distinct?: OrganizationIdentityScalarFieldEnum | OrganizationIdentityScalarFieldEnum[]
  }

  /**
   * OrganizationIdentity findFirstOrThrow
   */
  export type OrganizationIdentityFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrganizationIdentity
     */
    select?: OrganizationIdentitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrganizationIdentity
     */
    omit?: OrganizationIdentityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizationIdentityInclude<ExtArgs> | null
    /**
     * Filter, which OrganizationIdentity to fetch.
     */
    where?: OrganizationIdentityWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of OrganizationIdentities to fetch.
     */
    orderBy?: OrganizationIdentityOrderByWithRelationInput | OrganizationIdentityOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for OrganizationIdentities.
     */
    cursor?: OrganizationIdentityWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` OrganizationIdentities from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` OrganizationIdentities.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of OrganizationIdentities.
     */
    distinct?: OrganizationIdentityScalarFieldEnum | OrganizationIdentityScalarFieldEnum[]
  }

  /**
   * OrganizationIdentity findMany
   */
  export type OrganizationIdentityFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrganizationIdentity
     */
    select?: OrganizationIdentitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrganizationIdentity
     */
    omit?: OrganizationIdentityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizationIdentityInclude<ExtArgs> | null
    /**
     * Filter, which OrganizationIdentities to fetch.
     */
    where?: OrganizationIdentityWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of OrganizationIdentities to fetch.
     */
    orderBy?: OrganizationIdentityOrderByWithRelationInput | OrganizationIdentityOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing OrganizationIdentities.
     */
    cursor?: OrganizationIdentityWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` OrganizationIdentities from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` OrganizationIdentities.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of OrganizationIdentities.
     */
    distinct?: OrganizationIdentityScalarFieldEnum | OrganizationIdentityScalarFieldEnum[]
  }

  /**
   * OrganizationIdentity create
   */
  export type OrganizationIdentityCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrganizationIdentity
     */
    select?: OrganizationIdentitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrganizationIdentity
     */
    omit?: OrganizationIdentityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizationIdentityInclude<ExtArgs> | null
    /**
     * The data needed to create a OrganizationIdentity.
     */
    data: XOR<OrganizationIdentityCreateInput, OrganizationIdentityUncheckedCreateInput>
  }

  /**
   * OrganizationIdentity createMany
   */
  export type OrganizationIdentityCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many OrganizationIdentities.
     */
    data: OrganizationIdentityCreateManyInput | OrganizationIdentityCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * OrganizationIdentity createManyAndReturn
   */
  export type OrganizationIdentityCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrganizationIdentity
     */
    select?: OrganizationIdentitySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the OrganizationIdentity
     */
    omit?: OrganizationIdentityOmit<ExtArgs> | null
    /**
     * The data used to create many OrganizationIdentities.
     */
    data: OrganizationIdentityCreateManyInput | OrganizationIdentityCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * OrganizationIdentity update
   */
  export type OrganizationIdentityUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrganizationIdentity
     */
    select?: OrganizationIdentitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrganizationIdentity
     */
    omit?: OrganizationIdentityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizationIdentityInclude<ExtArgs> | null
    /**
     * The data needed to update a OrganizationIdentity.
     */
    data: XOR<OrganizationIdentityUpdateInput, OrganizationIdentityUncheckedUpdateInput>
    /**
     * Choose, which OrganizationIdentity to update.
     */
    where: OrganizationIdentityWhereUniqueInput
  }

  /**
   * OrganizationIdentity updateMany
   */
  export type OrganizationIdentityUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update OrganizationIdentities.
     */
    data: XOR<OrganizationIdentityUpdateManyMutationInput, OrganizationIdentityUncheckedUpdateManyInput>
    /**
     * Filter which OrganizationIdentities to update
     */
    where?: OrganizationIdentityWhereInput
    /**
     * Limit how many OrganizationIdentities to update.
     */
    limit?: number
  }

  /**
   * OrganizationIdentity updateManyAndReturn
   */
  export type OrganizationIdentityUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrganizationIdentity
     */
    select?: OrganizationIdentitySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the OrganizationIdentity
     */
    omit?: OrganizationIdentityOmit<ExtArgs> | null
    /**
     * The data used to update OrganizationIdentities.
     */
    data: XOR<OrganizationIdentityUpdateManyMutationInput, OrganizationIdentityUncheckedUpdateManyInput>
    /**
     * Filter which OrganizationIdentities to update
     */
    where?: OrganizationIdentityWhereInput
    /**
     * Limit how many OrganizationIdentities to update.
     */
    limit?: number
  }

  /**
   * OrganizationIdentity upsert
   */
  export type OrganizationIdentityUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrganizationIdentity
     */
    select?: OrganizationIdentitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrganizationIdentity
     */
    omit?: OrganizationIdentityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizationIdentityInclude<ExtArgs> | null
    /**
     * The filter to search for the OrganizationIdentity to update in case it exists.
     */
    where: OrganizationIdentityWhereUniqueInput
    /**
     * In case the OrganizationIdentity found by the `where` argument doesn't exist, create a new OrganizationIdentity with this data.
     */
    create: XOR<OrganizationIdentityCreateInput, OrganizationIdentityUncheckedCreateInput>
    /**
     * In case the OrganizationIdentity was found with the provided `where` argument, update it with this data.
     */
    update: XOR<OrganizationIdentityUpdateInput, OrganizationIdentityUncheckedUpdateInput>
  }

  /**
   * OrganizationIdentity delete
   */
  export type OrganizationIdentityDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrganizationIdentity
     */
    select?: OrganizationIdentitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrganizationIdentity
     */
    omit?: OrganizationIdentityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizationIdentityInclude<ExtArgs> | null
    /**
     * Filter which OrganizationIdentity to delete.
     */
    where: OrganizationIdentityWhereUniqueInput
  }

  /**
   * OrganizationIdentity deleteMany
   */
  export type OrganizationIdentityDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which OrganizationIdentities to delete
     */
    where?: OrganizationIdentityWhereInput
    /**
     * Limit how many OrganizationIdentities to delete.
     */
    limit?: number
  }

  /**
   * OrganizationIdentity.identities
   */
  export type OrganizationIdentity$identitiesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Identity
     */
    select?: IdentitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Identity
     */
    omit?: IdentityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IdentityInclude<ExtArgs> | null
    where?: IdentityWhereInput
    orderBy?: IdentityOrderByWithRelationInput | IdentityOrderByWithRelationInput[]
    cursor?: IdentityWhereUniqueInput
    take?: number
    skip?: number
    distinct?: IdentityScalarFieldEnum | IdentityScalarFieldEnum[]
  }

  /**
   * OrganizationIdentity without action
   */
  export type OrganizationIdentityDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrganizationIdentity
     */
    select?: OrganizationIdentitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrganizationIdentity
     */
    omit?: OrganizationIdentityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrganizationIdentityInclude<ExtArgs> | null
  }


  /**
   * Model Domain
   */

  export type AggregateDomain = {
    _count: DomainCountAggregateOutputType | null
    _min: DomainMinAggregateOutputType | null
    _max: DomainMaxAggregateOutputType | null
  }

  export type DomainMinAggregateOutputType = {
    id: string | null
    domainName: string | null
    status: string | null
  }

  export type DomainMaxAggregateOutputType = {
    id: string | null
    domainName: string | null
    status: string | null
  }

  export type DomainCountAggregateOutputType = {
    id: number
    domainName: number
    status: number
    _all: number
  }


  export type DomainMinAggregateInputType = {
    id?: true
    domainName?: true
    status?: true
  }

  export type DomainMaxAggregateInputType = {
    id?: true
    domainName?: true
    status?: true
  }

  export type DomainCountAggregateInputType = {
    id?: true
    domainName?: true
    status?: true
    _all?: true
  }

  export type DomainAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Domain to aggregate.
     */
    where?: DomainWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Domains to fetch.
     */
    orderBy?: DomainOrderByWithRelationInput | DomainOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: DomainWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Domains from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Domains.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned Domains
    **/
    _count?: true | DomainCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: DomainMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: DomainMaxAggregateInputType
  }

  export type GetDomainAggregateType<T extends DomainAggregateArgs> = {
        [P in keyof T & keyof AggregateDomain]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDomain[P]>
      : GetScalarType<T[P], AggregateDomain[P]>
  }




  export type DomainGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DomainWhereInput
    orderBy?: DomainOrderByWithAggregationInput | DomainOrderByWithAggregationInput[]
    by: DomainScalarFieldEnum[] | DomainScalarFieldEnum
    having?: DomainScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: DomainCountAggregateInputType | true
    _min?: DomainMinAggregateInputType
    _max?: DomainMaxAggregateInputType
  }

  export type DomainGroupByOutputType = {
    id: string
    domainName: string
    status: string
    _count: DomainCountAggregateOutputType | null
    _min: DomainMinAggregateOutputType | null
    _max: DomainMaxAggregateOutputType | null
  }

  type GetDomainGroupByPayload<T extends DomainGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<DomainGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof DomainGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], DomainGroupByOutputType[P]>
            : GetScalarType<T[P], DomainGroupByOutputType[P]>
        }
      >
    >


  export type DomainSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    domainName?: boolean
    status?: boolean
    emailAddresses?: boolean | Domain$emailAddressesArgs<ExtArgs>
    _count?: boolean | DomainCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["domain"]>

  export type DomainSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    domainName?: boolean
    status?: boolean
  }, ExtArgs["result"]["domain"]>

  export type DomainSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    domainName?: boolean
    status?: boolean
  }, ExtArgs["result"]["domain"]>

  export type DomainSelectScalar = {
    id?: boolean
    domainName?: boolean
    status?: boolean
  }

  export type DomainOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "domainName" | "status", ExtArgs["result"]["domain"]>
  export type DomainInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    emailAddresses?: boolean | Domain$emailAddressesArgs<ExtArgs>
    _count?: boolean | DomainCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type DomainIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type DomainIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $DomainPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Domain"
    objects: {
      emailAddresses: Prisma.$EmailAddressPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      domainName: string
      status: string
    }, ExtArgs["result"]["domain"]>
    composites: {}
  }

  type DomainGetPayload<S extends boolean | null | undefined | DomainDefaultArgs> = $Result.GetResult<Prisma.$DomainPayload, S>

  type DomainCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<DomainFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: DomainCountAggregateInputType | true
    }

  export interface DomainDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Domain'], meta: { name: 'Domain' } }
    /**
     * Find zero or one Domain that matches the filter.
     * @param {DomainFindUniqueArgs} args - Arguments to find a Domain
     * @example
     * // Get one Domain
     * const domain = await prisma.domain.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DomainFindUniqueArgs>(args: SelectSubset<T, DomainFindUniqueArgs<ExtArgs>>): Prisma__DomainClient<$Result.GetResult<Prisma.$DomainPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Domain that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {DomainFindUniqueOrThrowArgs} args - Arguments to find a Domain
     * @example
     * // Get one Domain
     * const domain = await prisma.domain.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DomainFindUniqueOrThrowArgs>(args: SelectSubset<T, DomainFindUniqueOrThrowArgs<ExtArgs>>): Prisma__DomainClient<$Result.GetResult<Prisma.$DomainPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Domain that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DomainFindFirstArgs} args - Arguments to find a Domain
     * @example
     * // Get one Domain
     * const domain = await prisma.domain.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DomainFindFirstArgs>(args?: SelectSubset<T, DomainFindFirstArgs<ExtArgs>>): Prisma__DomainClient<$Result.GetResult<Prisma.$DomainPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Domain that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DomainFindFirstOrThrowArgs} args - Arguments to find a Domain
     * @example
     * // Get one Domain
     * const domain = await prisma.domain.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DomainFindFirstOrThrowArgs>(args?: SelectSubset<T, DomainFindFirstOrThrowArgs<ExtArgs>>): Prisma__DomainClient<$Result.GetResult<Prisma.$DomainPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Domains that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DomainFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Domains
     * const domains = await prisma.domain.findMany()
     *
     * // Get first 10 Domains
     * const domains = await prisma.domain.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const domainWithIdOnly = await prisma.domain.findMany({ select: { id: true } })
     *
     */
    findMany<T extends DomainFindManyArgs>(args?: SelectSubset<T, DomainFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DomainPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Domain.
     * @param {DomainCreateArgs} args - Arguments to create a Domain.
     * @example
     * // Create one Domain
     * const Domain = await prisma.domain.create({
     *   data: {
     *     // ... data to create a Domain
     *   }
     * })
     *
     */
    create<T extends DomainCreateArgs>(args: SelectSubset<T, DomainCreateArgs<ExtArgs>>): Prisma__DomainClient<$Result.GetResult<Prisma.$DomainPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Domains.
     * @param {DomainCreateManyArgs} args - Arguments to create many Domains.
     * @example
     * // Create many Domains
     * const domain = await prisma.domain.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends DomainCreateManyArgs>(args?: SelectSubset<T, DomainCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Domains and returns the data saved in the database.
     * @param {DomainCreateManyAndReturnArgs} args - Arguments to create many Domains.
     * @example
     * // Create many Domains
     * const domain = await prisma.domain.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Domains and only return the `id`
     * const domainWithIdOnly = await prisma.domain.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends DomainCreateManyAndReturnArgs>(args?: SelectSubset<T, DomainCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DomainPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Domain.
     * @param {DomainDeleteArgs} args - Arguments to delete one Domain.
     * @example
     * // Delete one Domain
     * const Domain = await prisma.domain.delete({
     *   where: {
     *     // ... filter to delete one Domain
     *   }
     * })
     *
     */
    delete<T extends DomainDeleteArgs>(args: SelectSubset<T, DomainDeleteArgs<ExtArgs>>): Prisma__DomainClient<$Result.GetResult<Prisma.$DomainPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Domain.
     * @param {DomainUpdateArgs} args - Arguments to update one Domain.
     * @example
     * // Update one Domain
     * const domain = await prisma.domain.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends DomainUpdateArgs>(args: SelectSubset<T, DomainUpdateArgs<ExtArgs>>): Prisma__DomainClient<$Result.GetResult<Prisma.$DomainPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Domains.
     * @param {DomainDeleteManyArgs} args - Arguments to filter Domains to delete.
     * @example
     * // Delete a few Domains
     * const { count } = await prisma.domain.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends DomainDeleteManyArgs>(args?: SelectSubset<T, DomainDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Domains.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DomainUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Domains
     * const domain = await prisma.domain.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends DomainUpdateManyArgs>(args: SelectSubset<T, DomainUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Domains and returns the data updated in the database.
     * @param {DomainUpdateManyAndReturnArgs} args - Arguments to update many Domains.
     * @example
     * // Update many Domains
     * const domain = await prisma.domain.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Domains and only return the `id`
     * const domainWithIdOnly = await prisma.domain.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    updateManyAndReturn<T extends DomainUpdateManyAndReturnArgs>(args: SelectSubset<T, DomainUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DomainPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Domain.
     * @param {DomainUpsertArgs} args - Arguments to update or create a Domain.
     * @example
     * // Update or create a Domain
     * const domain = await prisma.domain.upsert({
     *   create: {
     *     // ... data to create a Domain
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Domain we want to update
     *   }
     * })
     */
    upsert<T extends DomainUpsertArgs>(args: SelectSubset<T, DomainUpsertArgs<ExtArgs>>): Prisma__DomainClient<$Result.GetResult<Prisma.$DomainPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Domains.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DomainCountArgs} args - Arguments to filter Domains to count.
     * @example
     * // Count the number of Domains
     * const count = await prisma.domain.count({
     *   where: {
     *     // ... the filter for the Domains we want to count
     *   }
     * })
    **/
    count<T extends DomainCountArgs>(
      args?: Subset<T, DomainCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], DomainCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Domain.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DomainAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends DomainAggregateArgs>(args: Subset<T, DomainAggregateArgs>): Prisma.PrismaPromise<GetDomainAggregateType<T>>

    /**
     * Group by Domain.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DomainGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     *
    **/
    groupBy<
      T extends DomainGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: DomainGroupByArgs['orderBy'] }
        : { orderBy?: DomainGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, DomainGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDomainGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Domain model
   */
  readonly fields: DomainFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Domain.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__DomainClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    emailAddresses<T extends Domain$emailAddressesArgs<ExtArgs> = {}>(args?: Subset<T, Domain$emailAddressesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EmailAddressPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Domain model
   */
  interface DomainFieldRefs {
    readonly id: FieldRef<"Domain", 'String'>
    readonly domainName: FieldRef<"Domain", 'String'>
    readonly status: FieldRef<"Domain", 'String'>
  }


  // Custom InputTypes
  /**
   * Domain findUnique
   */
  export type DomainFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Domain
     */
    select?: DomainSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Domain
     */
    omit?: DomainOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DomainInclude<ExtArgs> | null
    /**
     * Filter, which Domain to fetch.
     */
    where: DomainWhereUniqueInput
  }

  /**
   * Domain findUniqueOrThrow
   */
  export type DomainFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Domain
     */
    select?: DomainSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Domain
     */
    omit?: DomainOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DomainInclude<ExtArgs> | null
    /**
     * Filter, which Domain to fetch.
     */
    where: DomainWhereUniqueInput
  }

  /**
   * Domain findFirst
   */
  export type DomainFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Domain
     */
    select?: DomainSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Domain
     */
    omit?: DomainOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DomainInclude<ExtArgs> | null
    /**
     * Filter, which Domain to fetch.
     */
    where?: DomainWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Domains to fetch.
     */
    orderBy?: DomainOrderByWithRelationInput | DomainOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Domains.
     */
    cursor?: DomainWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Domains from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Domains.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Domains.
     */
    distinct?: DomainScalarFieldEnum | DomainScalarFieldEnum[]
  }

  /**
   * Domain findFirstOrThrow
   */
  export type DomainFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Domain
     */
    select?: DomainSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Domain
     */
    omit?: DomainOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DomainInclude<ExtArgs> | null
    /**
     * Filter, which Domain to fetch.
     */
    where?: DomainWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Domains to fetch.
     */
    orderBy?: DomainOrderByWithRelationInput | DomainOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Domains.
     */
    cursor?: DomainWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Domains from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Domains.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Domains.
     */
    distinct?: DomainScalarFieldEnum | DomainScalarFieldEnum[]
  }

  /**
   * Domain findMany
   */
  export type DomainFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Domain
     */
    select?: DomainSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Domain
     */
    omit?: DomainOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DomainInclude<ExtArgs> | null
    /**
     * Filter, which Domains to fetch.
     */
    where?: DomainWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Domains to fetch.
     */
    orderBy?: DomainOrderByWithRelationInput | DomainOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing Domains.
     */
    cursor?: DomainWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Domains from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Domains.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Domains.
     */
    distinct?: DomainScalarFieldEnum | DomainScalarFieldEnum[]
  }

  /**
   * Domain create
   */
  export type DomainCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Domain
     */
    select?: DomainSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Domain
     */
    omit?: DomainOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DomainInclude<ExtArgs> | null
    /**
     * The data needed to create a Domain.
     */
    data: XOR<DomainCreateInput, DomainUncheckedCreateInput>
  }

  /**
   * Domain createMany
   */
  export type DomainCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Domains.
     */
    data: DomainCreateManyInput | DomainCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Domain createManyAndReturn
   */
  export type DomainCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Domain
     */
    select?: DomainSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Domain
     */
    omit?: DomainOmit<ExtArgs> | null
    /**
     * The data used to create many Domains.
     */
    data: DomainCreateManyInput | DomainCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Domain update
   */
  export type DomainUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Domain
     */
    select?: DomainSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Domain
     */
    omit?: DomainOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DomainInclude<ExtArgs> | null
    /**
     * The data needed to update a Domain.
     */
    data: XOR<DomainUpdateInput, DomainUncheckedUpdateInput>
    /**
     * Choose, which Domain to update.
     */
    where: DomainWhereUniqueInput
  }

  /**
   * Domain updateMany
   */
  export type DomainUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Domains.
     */
    data: XOR<DomainUpdateManyMutationInput, DomainUncheckedUpdateManyInput>
    /**
     * Filter which Domains to update
     */
    where?: DomainWhereInput
    /**
     * Limit how many Domains to update.
     */
    limit?: number
  }

  /**
   * Domain updateManyAndReturn
   */
  export type DomainUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Domain
     */
    select?: DomainSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Domain
     */
    omit?: DomainOmit<ExtArgs> | null
    /**
     * The data used to update Domains.
     */
    data: XOR<DomainUpdateManyMutationInput, DomainUncheckedUpdateManyInput>
    /**
     * Filter which Domains to update
     */
    where?: DomainWhereInput
    /**
     * Limit how many Domains to update.
     */
    limit?: number
  }

  /**
   * Domain upsert
   */
  export type DomainUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Domain
     */
    select?: DomainSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Domain
     */
    omit?: DomainOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DomainInclude<ExtArgs> | null
    /**
     * The filter to search for the Domain to update in case it exists.
     */
    where: DomainWhereUniqueInput
    /**
     * In case the Domain found by the `where` argument doesn't exist, create a new Domain with this data.
     */
    create: XOR<DomainCreateInput, DomainUncheckedCreateInput>
    /**
     * In case the Domain was found with the provided `where` argument, update it with this data.
     */
    update: XOR<DomainUpdateInput, DomainUncheckedUpdateInput>
  }

  /**
   * Domain delete
   */
  export type DomainDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Domain
     */
    select?: DomainSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Domain
     */
    omit?: DomainOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DomainInclude<ExtArgs> | null
    /**
     * Filter which Domain to delete.
     */
    where: DomainWhereUniqueInput
  }

  /**
   * Domain deleteMany
   */
  export type DomainDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Domains to delete
     */
    where?: DomainWhereInput
    /**
     * Limit how many Domains to delete.
     */
    limit?: number
  }

  /**
   * Domain.emailAddresses
   */
  export type Domain$emailAddressesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmailAddress
     */
    select?: EmailAddressSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmailAddress
     */
    omit?: EmailAddressOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmailAddressInclude<ExtArgs> | null
    where?: EmailAddressWhereInput
    orderBy?: EmailAddressOrderByWithRelationInput | EmailAddressOrderByWithRelationInput[]
    cursor?: EmailAddressWhereUniqueInput
    take?: number
    skip?: number
    distinct?: EmailAddressScalarFieldEnum | EmailAddressScalarFieldEnum[]
  }

  /**
   * Domain without action
   */
  export type DomainDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Domain
     */
    select?: DomainSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Domain
     */
    omit?: DomainOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DomainInclude<ExtArgs> | null
  }


  /**
   * Model EmailAddress
   */

  export type AggregateEmailAddress = {
    _count: EmailAddressCountAggregateOutputType | null
    _min: EmailAddressMinAggregateOutputType | null
    _max: EmailAddressMaxAggregateOutputType | null
  }

  export type EmailAddressMinAggregateOutputType = {
    id: string | null
    email: string | null
    domainId: string | null
    accountId: string | null
    status: string | null
  }

  export type EmailAddressMaxAggregateOutputType = {
    id: string | null
    email: string | null
    domainId: string | null
    accountId: string | null
    status: string | null
  }

  export type EmailAddressCountAggregateOutputType = {
    id: number
    email: number
    domainId: number
    accountId: number
    status: number
    _all: number
  }


  export type EmailAddressMinAggregateInputType = {
    id?: true
    email?: true
    domainId?: true
    accountId?: true
    status?: true
  }

  export type EmailAddressMaxAggregateInputType = {
    id?: true
    email?: true
    domainId?: true
    accountId?: true
    status?: true
  }

  export type EmailAddressCountAggregateInputType = {
    id?: true
    email?: true
    domainId?: true
    accountId?: true
    status?: true
    _all?: true
  }

  export type EmailAddressAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which EmailAddress to aggregate.
     */
    where?: EmailAddressWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of EmailAddresses to fetch.
     */
    orderBy?: EmailAddressOrderByWithRelationInput | EmailAddressOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: EmailAddressWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` EmailAddresses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` EmailAddresses.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned EmailAddresses
    **/
    _count?: true | EmailAddressCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: EmailAddressMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: EmailAddressMaxAggregateInputType
  }

  export type GetEmailAddressAggregateType<T extends EmailAddressAggregateArgs> = {
        [P in keyof T & keyof AggregateEmailAddress]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateEmailAddress[P]>
      : GetScalarType<T[P], AggregateEmailAddress[P]>
  }




  export type EmailAddressGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: EmailAddressWhereInput
    orderBy?: EmailAddressOrderByWithAggregationInput | EmailAddressOrderByWithAggregationInput[]
    by: EmailAddressScalarFieldEnum[] | EmailAddressScalarFieldEnum
    having?: EmailAddressScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: EmailAddressCountAggregateInputType | true
    _min?: EmailAddressMinAggregateInputType
    _max?: EmailAddressMaxAggregateInputType
  }

  export type EmailAddressGroupByOutputType = {
    id: string
    email: string
    domainId: string
    accountId: string | null
    status: string
    _count: EmailAddressCountAggregateOutputType | null
    _min: EmailAddressMinAggregateOutputType | null
    _max: EmailAddressMaxAggregateOutputType | null
  }

  type GetEmailAddressGroupByPayload<T extends EmailAddressGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<EmailAddressGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof EmailAddressGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], EmailAddressGroupByOutputType[P]>
            : GetScalarType<T[P], EmailAddressGroupByOutputType[P]>
        }
      >
    >


  export type EmailAddressSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    domainId?: boolean
    accountId?: boolean
    status?: boolean
    domain?: boolean | DomainDefaultArgs<ExtArgs>
    account?: boolean | EmailAddress$accountArgs<ExtArgs>
    emailMessages?: boolean | EmailAddress$emailMessagesArgs<ExtArgs>
    _count?: boolean | EmailAddressCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["emailAddress"]>

  export type EmailAddressSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    domainId?: boolean
    accountId?: boolean
    status?: boolean
    domain?: boolean | DomainDefaultArgs<ExtArgs>
    account?: boolean | EmailAddress$accountArgs<ExtArgs>
  }, ExtArgs["result"]["emailAddress"]>

  export type EmailAddressSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    domainId?: boolean
    accountId?: boolean
    status?: boolean
    domain?: boolean | DomainDefaultArgs<ExtArgs>
    account?: boolean | EmailAddress$accountArgs<ExtArgs>
  }, ExtArgs["result"]["emailAddress"]>

  export type EmailAddressSelectScalar = {
    id?: boolean
    email?: boolean
    domainId?: boolean
    accountId?: boolean
    status?: boolean
  }

  export type EmailAddressOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "email" | "domainId" | "accountId" | "status", ExtArgs["result"]["emailAddress"]>
  export type EmailAddressInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    domain?: boolean | DomainDefaultArgs<ExtArgs>
    account?: boolean | EmailAddress$accountArgs<ExtArgs>
    emailMessages?: boolean | EmailAddress$emailMessagesArgs<ExtArgs>
    _count?: boolean | EmailAddressCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type EmailAddressIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    domain?: boolean | DomainDefaultArgs<ExtArgs>
    account?: boolean | EmailAddress$accountArgs<ExtArgs>
  }
  export type EmailAddressIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    domain?: boolean | DomainDefaultArgs<ExtArgs>
    account?: boolean | EmailAddress$accountArgs<ExtArgs>
  }

  export type $EmailAddressPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "EmailAddress"
    objects: {
      domain: Prisma.$DomainPayload<ExtArgs>
      account: Prisma.$AccountPayload<ExtArgs> | null
      emailMessages: Prisma.$EmailMessagePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      email: string
      domainId: string
      accountId: string | null
      status: string
    }, ExtArgs["result"]["emailAddress"]>
    composites: {}
  }

  type EmailAddressGetPayload<S extends boolean | null | undefined | EmailAddressDefaultArgs> = $Result.GetResult<Prisma.$EmailAddressPayload, S>

  type EmailAddressCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<EmailAddressFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: EmailAddressCountAggregateInputType | true
    }

  export interface EmailAddressDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['EmailAddress'], meta: { name: 'EmailAddress' } }
    /**
     * Find zero or one EmailAddress that matches the filter.
     * @param {EmailAddressFindUniqueArgs} args - Arguments to find a EmailAddress
     * @example
     * // Get one EmailAddress
     * const emailAddress = await prisma.emailAddress.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends EmailAddressFindUniqueArgs>(args: SelectSubset<T, EmailAddressFindUniqueArgs<ExtArgs>>): Prisma__EmailAddressClient<$Result.GetResult<Prisma.$EmailAddressPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one EmailAddress that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {EmailAddressFindUniqueOrThrowArgs} args - Arguments to find a EmailAddress
     * @example
     * // Get one EmailAddress
     * const emailAddress = await prisma.emailAddress.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends EmailAddressFindUniqueOrThrowArgs>(args: SelectSubset<T, EmailAddressFindUniqueOrThrowArgs<ExtArgs>>): Prisma__EmailAddressClient<$Result.GetResult<Prisma.$EmailAddressPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first EmailAddress that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmailAddressFindFirstArgs} args - Arguments to find a EmailAddress
     * @example
     * // Get one EmailAddress
     * const emailAddress = await prisma.emailAddress.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends EmailAddressFindFirstArgs>(args?: SelectSubset<T, EmailAddressFindFirstArgs<ExtArgs>>): Prisma__EmailAddressClient<$Result.GetResult<Prisma.$EmailAddressPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first EmailAddress that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmailAddressFindFirstOrThrowArgs} args - Arguments to find a EmailAddress
     * @example
     * // Get one EmailAddress
     * const emailAddress = await prisma.emailAddress.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends EmailAddressFindFirstOrThrowArgs>(args?: SelectSubset<T, EmailAddressFindFirstOrThrowArgs<ExtArgs>>): Prisma__EmailAddressClient<$Result.GetResult<Prisma.$EmailAddressPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more EmailAddresses that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmailAddressFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all EmailAddresses
     * const emailAddresses = await prisma.emailAddress.findMany()
     *
     * // Get first 10 EmailAddresses
     * const emailAddresses = await prisma.emailAddress.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const emailAddressWithIdOnly = await prisma.emailAddress.findMany({ select: { id: true } })
     *
     */
    findMany<T extends EmailAddressFindManyArgs>(args?: SelectSubset<T, EmailAddressFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EmailAddressPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a EmailAddress.
     * @param {EmailAddressCreateArgs} args - Arguments to create a EmailAddress.
     * @example
     * // Create one EmailAddress
     * const EmailAddress = await prisma.emailAddress.create({
     *   data: {
     *     // ... data to create a EmailAddress
     *   }
     * })
     *
     */
    create<T extends EmailAddressCreateArgs>(args: SelectSubset<T, EmailAddressCreateArgs<ExtArgs>>): Prisma__EmailAddressClient<$Result.GetResult<Prisma.$EmailAddressPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many EmailAddresses.
     * @param {EmailAddressCreateManyArgs} args - Arguments to create many EmailAddresses.
     * @example
     * // Create many EmailAddresses
     * const emailAddress = await prisma.emailAddress.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends EmailAddressCreateManyArgs>(args?: SelectSubset<T, EmailAddressCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many EmailAddresses and returns the data saved in the database.
     * @param {EmailAddressCreateManyAndReturnArgs} args - Arguments to create many EmailAddresses.
     * @example
     * // Create many EmailAddresses
     * const emailAddress = await prisma.emailAddress.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many EmailAddresses and only return the `id`
     * const emailAddressWithIdOnly = await prisma.emailAddress.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends EmailAddressCreateManyAndReturnArgs>(args?: SelectSubset<T, EmailAddressCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EmailAddressPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a EmailAddress.
     * @param {EmailAddressDeleteArgs} args - Arguments to delete one EmailAddress.
     * @example
     * // Delete one EmailAddress
     * const EmailAddress = await prisma.emailAddress.delete({
     *   where: {
     *     // ... filter to delete one EmailAddress
     *   }
     * })
     *
     */
    delete<T extends EmailAddressDeleteArgs>(args: SelectSubset<T, EmailAddressDeleteArgs<ExtArgs>>): Prisma__EmailAddressClient<$Result.GetResult<Prisma.$EmailAddressPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one EmailAddress.
     * @param {EmailAddressUpdateArgs} args - Arguments to update one EmailAddress.
     * @example
     * // Update one EmailAddress
     * const emailAddress = await prisma.emailAddress.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends EmailAddressUpdateArgs>(args: SelectSubset<T, EmailAddressUpdateArgs<ExtArgs>>): Prisma__EmailAddressClient<$Result.GetResult<Prisma.$EmailAddressPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more EmailAddresses.
     * @param {EmailAddressDeleteManyArgs} args - Arguments to filter EmailAddresses to delete.
     * @example
     * // Delete a few EmailAddresses
     * const { count } = await prisma.emailAddress.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends EmailAddressDeleteManyArgs>(args?: SelectSubset<T, EmailAddressDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more EmailAddresses.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmailAddressUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many EmailAddresses
     * const emailAddress = await prisma.emailAddress.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends EmailAddressUpdateManyArgs>(args: SelectSubset<T, EmailAddressUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more EmailAddresses and returns the data updated in the database.
     * @param {EmailAddressUpdateManyAndReturnArgs} args - Arguments to update many EmailAddresses.
     * @example
     * // Update many EmailAddresses
     * const emailAddress = await prisma.emailAddress.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more EmailAddresses and only return the `id`
     * const emailAddressWithIdOnly = await prisma.emailAddress.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    updateManyAndReturn<T extends EmailAddressUpdateManyAndReturnArgs>(args: SelectSubset<T, EmailAddressUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EmailAddressPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one EmailAddress.
     * @param {EmailAddressUpsertArgs} args - Arguments to update or create a EmailAddress.
     * @example
     * // Update or create a EmailAddress
     * const emailAddress = await prisma.emailAddress.upsert({
     *   create: {
     *     // ... data to create a EmailAddress
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the EmailAddress we want to update
     *   }
     * })
     */
    upsert<T extends EmailAddressUpsertArgs>(args: SelectSubset<T, EmailAddressUpsertArgs<ExtArgs>>): Prisma__EmailAddressClient<$Result.GetResult<Prisma.$EmailAddressPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of EmailAddresses.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmailAddressCountArgs} args - Arguments to filter EmailAddresses to count.
     * @example
     * // Count the number of EmailAddresses
     * const count = await prisma.emailAddress.count({
     *   where: {
     *     // ... the filter for the EmailAddresses we want to count
     *   }
     * })
    **/
    count<T extends EmailAddressCountArgs>(
      args?: Subset<T, EmailAddressCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], EmailAddressCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a EmailAddress.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmailAddressAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends EmailAddressAggregateArgs>(args: Subset<T, EmailAddressAggregateArgs>): Prisma.PrismaPromise<GetEmailAddressAggregateType<T>>

    /**
     * Group by EmailAddress.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmailAddressGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     *
    **/
    groupBy<
      T extends EmailAddressGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: EmailAddressGroupByArgs['orderBy'] }
        : { orderBy?: EmailAddressGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, EmailAddressGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetEmailAddressGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the EmailAddress model
   */
  readonly fields: EmailAddressFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for EmailAddress.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__EmailAddressClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    domain<T extends DomainDefaultArgs<ExtArgs> = {}>(args?: Subset<T, DomainDefaultArgs<ExtArgs>>): Prisma__DomainClient<$Result.GetResult<Prisma.$DomainPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    account<T extends EmailAddress$accountArgs<ExtArgs> = {}>(args?: Subset<T, EmailAddress$accountArgs<ExtArgs>>): Prisma__AccountClient<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    emailMessages<T extends EmailAddress$emailMessagesArgs<ExtArgs> = {}>(args?: Subset<T, EmailAddress$emailMessagesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EmailMessagePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the EmailAddress model
   */
  interface EmailAddressFieldRefs {
    readonly id: FieldRef<"EmailAddress", 'String'>
    readonly email: FieldRef<"EmailAddress", 'String'>
    readonly domainId: FieldRef<"EmailAddress", 'String'>
    readonly accountId: FieldRef<"EmailAddress", 'String'>
    readonly status: FieldRef<"EmailAddress", 'String'>
  }


  // Custom InputTypes
  /**
   * EmailAddress findUnique
   */
  export type EmailAddressFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmailAddress
     */
    select?: EmailAddressSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmailAddress
     */
    omit?: EmailAddressOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmailAddressInclude<ExtArgs> | null
    /**
     * Filter, which EmailAddress to fetch.
     */
    where: EmailAddressWhereUniqueInput
  }

  /**
   * EmailAddress findUniqueOrThrow
   */
  export type EmailAddressFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmailAddress
     */
    select?: EmailAddressSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmailAddress
     */
    omit?: EmailAddressOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmailAddressInclude<ExtArgs> | null
    /**
     * Filter, which EmailAddress to fetch.
     */
    where: EmailAddressWhereUniqueInput
  }

  /**
   * EmailAddress findFirst
   */
  export type EmailAddressFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmailAddress
     */
    select?: EmailAddressSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmailAddress
     */
    omit?: EmailAddressOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmailAddressInclude<ExtArgs> | null
    /**
     * Filter, which EmailAddress to fetch.
     */
    where?: EmailAddressWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of EmailAddresses to fetch.
     */
    orderBy?: EmailAddressOrderByWithRelationInput | EmailAddressOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for EmailAddresses.
     */
    cursor?: EmailAddressWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` EmailAddresses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` EmailAddresses.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of EmailAddresses.
     */
    distinct?: EmailAddressScalarFieldEnum | EmailAddressScalarFieldEnum[]
  }

  /**
   * EmailAddress findFirstOrThrow
   */
  export type EmailAddressFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmailAddress
     */
    select?: EmailAddressSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmailAddress
     */
    omit?: EmailAddressOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmailAddressInclude<ExtArgs> | null
    /**
     * Filter, which EmailAddress to fetch.
     */
    where?: EmailAddressWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of EmailAddresses to fetch.
     */
    orderBy?: EmailAddressOrderByWithRelationInput | EmailAddressOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for EmailAddresses.
     */
    cursor?: EmailAddressWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` EmailAddresses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` EmailAddresses.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of EmailAddresses.
     */
    distinct?: EmailAddressScalarFieldEnum | EmailAddressScalarFieldEnum[]
  }

  /**
   * EmailAddress findMany
   */
  export type EmailAddressFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmailAddress
     */
    select?: EmailAddressSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmailAddress
     */
    omit?: EmailAddressOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmailAddressInclude<ExtArgs> | null
    /**
     * Filter, which EmailAddresses to fetch.
     */
    where?: EmailAddressWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of EmailAddresses to fetch.
     */
    orderBy?: EmailAddressOrderByWithRelationInput | EmailAddressOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing EmailAddresses.
     */
    cursor?: EmailAddressWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` EmailAddresses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` EmailAddresses.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of EmailAddresses.
     */
    distinct?: EmailAddressScalarFieldEnum | EmailAddressScalarFieldEnum[]
  }

  /**
   * EmailAddress create
   */
  export type EmailAddressCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmailAddress
     */
    select?: EmailAddressSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmailAddress
     */
    omit?: EmailAddressOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmailAddressInclude<ExtArgs> | null
    /**
     * The data needed to create a EmailAddress.
     */
    data: XOR<EmailAddressCreateInput, EmailAddressUncheckedCreateInput>
  }

  /**
   * EmailAddress createMany
   */
  export type EmailAddressCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many EmailAddresses.
     */
    data: EmailAddressCreateManyInput | EmailAddressCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * EmailAddress createManyAndReturn
   */
  export type EmailAddressCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmailAddress
     */
    select?: EmailAddressSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the EmailAddress
     */
    omit?: EmailAddressOmit<ExtArgs> | null
    /**
     * The data used to create many EmailAddresses.
     */
    data: EmailAddressCreateManyInput | EmailAddressCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmailAddressIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * EmailAddress update
   */
  export type EmailAddressUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmailAddress
     */
    select?: EmailAddressSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmailAddress
     */
    omit?: EmailAddressOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmailAddressInclude<ExtArgs> | null
    /**
     * The data needed to update a EmailAddress.
     */
    data: XOR<EmailAddressUpdateInput, EmailAddressUncheckedUpdateInput>
    /**
     * Choose, which EmailAddress to update.
     */
    where: EmailAddressWhereUniqueInput
  }

  /**
   * EmailAddress updateMany
   */
  export type EmailAddressUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update EmailAddresses.
     */
    data: XOR<EmailAddressUpdateManyMutationInput, EmailAddressUncheckedUpdateManyInput>
    /**
     * Filter which EmailAddresses to update
     */
    where?: EmailAddressWhereInput
    /**
     * Limit how many EmailAddresses to update.
     */
    limit?: number
  }

  /**
   * EmailAddress updateManyAndReturn
   */
  export type EmailAddressUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmailAddress
     */
    select?: EmailAddressSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the EmailAddress
     */
    omit?: EmailAddressOmit<ExtArgs> | null
    /**
     * The data used to update EmailAddresses.
     */
    data: XOR<EmailAddressUpdateManyMutationInput, EmailAddressUncheckedUpdateManyInput>
    /**
     * Filter which EmailAddresses to update
     */
    where?: EmailAddressWhereInput
    /**
     * Limit how many EmailAddresses to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmailAddressIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * EmailAddress upsert
   */
  export type EmailAddressUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmailAddress
     */
    select?: EmailAddressSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmailAddress
     */
    omit?: EmailAddressOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmailAddressInclude<ExtArgs> | null
    /**
     * The filter to search for the EmailAddress to update in case it exists.
     */
    where: EmailAddressWhereUniqueInput
    /**
     * In case the EmailAddress found by the `where` argument doesn't exist, create a new EmailAddress with this data.
     */
    create: XOR<EmailAddressCreateInput, EmailAddressUncheckedCreateInput>
    /**
     * In case the EmailAddress was found with the provided `where` argument, update it with this data.
     */
    update: XOR<EmailAddressUpdateInput, EmailAddressUncheckedUpdateInput>
  }

  /**
   * EmailAddress delete
   */
  export type EmailAddressDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmailAddress
     */
    select?: EmailAddressSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmailAddress
     */
    omit?: EmailAddressOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmailAddressInclude<ExtArgs> | null
    /**
     * Filter which EmailAddress to delete.
     */
    where: EmailAddressWhereUniqueInput
  }

  /**
   * EmailAddress deleteMany
   */
  export type EmailAddressDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which EmailAddresses to delete
     */
    where?: EmailAddressWhereInput
    /**
     * Limit how many EmailAddresses to delete.
     */
    limit?: number
  }

  /**
   * EmailAddress.account
   */
  export type EmailAddress$accountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
    where?: AccountWhereInput
  }

  /**
   * EmailAddress.emailMessages
   */
  export type EmailAddress$emailMessagesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmailMessage
     */
    select?: EmailMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmailMessage
     */
    omit?: EmailMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmailMessageInclude<ExtArgs> | null
    where?: EmailMessageWhereInput
    orderBy?: EmailMessageOrderByWithRelationInput | EmailMessageOrderByWithRelationInput[]
    cursor?: EmailMessageWhereUniqueInput
    take?: number
    skip?: number
    distinct?: EmailMessageScalarFieldEnum | EmailMessageScalarFieldEnum[]
  }

  /**
   * EmailAddress without action
   */
  export type EmailAddressDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmailAddress
     */
    select?: EmailAddressSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmailAddress
     */
    omit?: EmailAddressOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmailAddressInclude<ExtArgs> | null
  }


  /**
   * Model EmailMessage
   */

  export type AggregateEmailMessage = {
    _count: EmailMessageCountAggregateOutputType | null
    _avg: EmailMessageAvgAggregateOutputType | null
    _sum: EmailMessageSumAggregateOutputType | null
    _min: EmailMessageMinAggregateOutputType | null
    _max: EmailMessageMaxAggregateOutputType | null
  }

  export type EmailMessageAvgAggregateOutputType = {
    truthfulScore: number | null
    spamScore: number | null
  }

  export type EmailMessageSumAggregateOutputType = {
    truthfulScore: number | null
    spamScore: number | null
  }

  export type EmailMessageMinAggregateOutputType = {
    id: string | null
    emailId: string | null
    subject: string | null
    body: string | null
    summary: string | null
    truthfulScore: number | null
    spamScore: number | null
    direction: $Enums.EmailMessageDirection | null
    status: $Enums.EmailMessageStatus | null
    mailerIdentifier: string | null
    receivedAt: Date | null
  }

  export type EmailMessageMaxAggregateOutputType = {
    id: string | null
    emailId: string | null
    subject: string | null
    body: string | null
    summary: string | null
    truthfulScore: number | null
    spamScore: number | null
    direction: $Enums.EmailMessageDirection | null
    status: $Enums.EmailMessageStatus | null
    mailerIdentifier: string | null
    receivedAt: Date | null
  }

  export type EmailMessageCountAggregateOutputType = {
    id: number
    emailId: number
    subject: number
    body: number
    attachments: number
    senderMeta: number
    recipientMeta: number
    meta: number
    summary: number
    truthfulScore: number
    spamScore: number
    direction: number
    status: number
    mailerIdentifier: number
    receivedAt: number
    _all: number
  }


  export type EmailMessageAvgAggregateInputType = {
    truthfulScore?: true
    spamScore?: true
  }

  export type EmailMessageSumAggregateInputType = {
    truthfulScore?: true
    spamScore?: true
  }

  export type EmailMessageMinAggregateInputType = {
    id?: true
    emailId?: true
    subject?: true
    body?: true
    summary?: true
    truthfulScore?: true
    spamScore?: true
    direction?: true
    status?: true
    mailerIdentifier?: true
    receivedAt?: true
  }

  export type EmailMessageMaxAggregateInputType = {
    id?: true
    emailId?: true
    subject?: true
    body?: true
    summary?: true
    truthfulScore?: true
    spamScore?: true
    direction?: true
    status?: true
    mailerIdentifier?: true
    receivedAt?: true
  }

  export type EmailMessageCountAggregateInputType = {
    id?: true
    emailId?: true
    subject?: true
    body?: true
    attachments?: true
    senderMeta?: true
    recipientMeta?: true
    meta?: true
    summary?: true
    truthfulScore?: true
    spamScore?: true
    direction?: true
    status?: true
    mailerIdentifier?: true
    receivedAt?: true
    _all?: true
  }

  export type EmailMessageAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which EmailMessage to aggregate.
     */
    where?: EmailMessageWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of EmailMessages to fetch.
     */
    orderBy?: EmailMessageOrderByWithRelationInput | EmailMessageOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: EmailMessageWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` EmailMessages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` EmailMessages.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned EmailMessages
    **/
    _count?: true | EmailMessageCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: EmailMessageAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: EmailMessageSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: EmailMessageMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: EmailMessageMaxAggregateInputType
  }

  export type GetEmailMessageAggregateType<T extends EmailMessageAggregateArgs> = {
        [P in keyof T & keyof AggregateEmailMessage]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateEmailMessage[P]>
      : GetScalarType<T[P], AggregateEmailMessage[P]>
  }




  export type EmailMessageGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: EmailMessageWhereInput
    orderBy?: EmailMessageOrderByWithAggregationInput | EmailMessageOrderByWithAggregationInput[]
    by: EmailMessageScalarFieldEnum[] | EmailMessageScalarFieldEnum
    having?: EmailMessageScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: EmailMessageCountAggregateInputType | true
    _avg?: EmailMessageAvgAggregateInputType
    _sum?: EmailMessageSumAggregateInputType
    _min?: EmailMessageMinAggregateInputType
    _max?: EmailMessageMaxAggregateInputType
  }

  export type EmailMessageGroupByOutputType = {
    id: string
    emailId: string | null
    subject: string
    body: string
    attachments: JsonValue[]
    senderMeta: JsonValue
    recipientMeta: JsonValue
    meta: JsonValue
    summary: string | null
    truthfulScore: number | null
    spamScore: number | null
    direction: $Enums.EmailMessageDirection
    status: $Enums.EmailMessageStatus
    mailerIdentifier: string
    receivedAt: Date
    _count: EmailMessageCountAggregateOutputType | null
    _avg: EmailMessageAvgAggregateOutputType | null
    _sum: EmailMessageSumAggregateOutputType | null
    _min: EmailMessageMinAggregateOutputType | null
    _max: EmailMessageMaxAggregateOutputType | null
  }

  type GetEmailMessageGroupByPayload<T extends EmailMessageGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<EmailMessageGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof EmailMessageGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], EmailMessageGroupByOutputType[P]>
            : GetScalarType<T[P], EmailMessageGroupByOutputType[P]>
        }
      >
    >


  export type EmailMessageSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    emailId?: boolean
    subject?: boolean
    body?: boolean
    attachments?: boolean
    senderMeta?: boolean
    recipientMeta?: boolean
    meta?: boolean
    summary?: boolean
    truthfulScore?: boolean
    spamScore?: boolean
    direction?: boolean
    status?: boolean
    mailerIdentifier?: boolean
    receivedAt?: boolean
    emailAddress?: boolean | EmailMessage$emailAddressArgs<ExtArgs>
  }, ExtArgs["result"]["emailMessage"]>

  export type EmailMessageSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    emailId?: boolean
    subject?: boolean
    body?: boolean
    attachments?: boolean
    senderMeta?: boolean
    recipientMeta?: boolean
    meta?: boolean
    summary?: boolean
    truthfulScore?: boolean
    spamScore?: boolean
    direction?: boolean
    status?: boolean
    mailerIdentifier?: boolean
    receivedAt?: boolean
    emailAddress?: boolean | EmailMessage$emailAddressArgs<ExtArgs>
  }, ExtArgs["result"]["emailMessage"]>

  export type EmailMessageSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    emailId?: boolean
    subject?: boolean
    body?: boolean
    attachments?: boolean
    senderMeta?: boolean
    recipientMeta?: boolean
    meta?: boolean
    summary?: boolean
    truthfulScore?: boolean
    spamScore?: boolean
    direction?: boolean
    status?: boolean
    mailerIdentifier?: boolean
    receivedAt?: boolean
    emailAddress?: boolean | EmailMessage$emailAddressArgs<ExtArgs>
  }, ExtArgs["result"]["emailMessage"]>

  export type EmailMessageSelectScalar = {
    id?: boolean
    emailId?: boolean
    subject?: boolean
    body?: boolean
    attachments?: boolean
    senderMeta?: boolean
    recipientMeta?: boolean
    meta?: boolean
    summary?: boolean
    truthfulScore?: boolean
    spamScore?: boolean
    direction?: boolean
    status?: boolean
    mailerIdentifier?: boolean
    receivedAt?: boolean
  }

  export type EmailMessageOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "emailId" | "subject" | "body" | "attachments" | "senderMeta" | "recipientMeta" | "meta" | "summary" | "truthfulScore" | "spamScore" | "direction" | "status" | "mailerIdentifier" | "receivedAt", ExtArgs["result"]["emailMessage"]>
  export type EmailMessageInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    emailAddress?: boolean | EmailMessage$emailAddressArgs<ExtArgs>
  }
  export type EmailMessageIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    emailAddress?: boolean | EmailMessage$emailAddressArgs<ExtArgs>
  }
  export type EmailMessageIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    emailAddress?: boolean | EmailMessage$emailAddressArgs<ExtArgs>
  }

  export type $EmailMessagePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "EmailMessage"
    objects: {
      emailAddress: Prisma.$EmailAddressPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      emailId: string | null
      subject: string
      body: string
      attachments: Prisma.JsonValue[]
      senderMeta: Prisma.JsonValue
      recipientMeta: Prisma.JsonValue
      meta: Prisma.JsonValue
      summary: string | null
      truthfulScore: number | null
      spamScore: number | null
      direction: $Enums.EmailMessageDirection
      status: $Enums.EmailMessageStatus
      mailerIdentifier: string
      receivedAt: Date
    }, ExtArgs["result"]["emailMessage"]>
    composites: {}
  }

  type EmailMessageGetPayload<S extends boolean | null | undefined | EmailMessageDefaultArgs> = $Result.GetResult<Prisma.$EmailMessagePayload, S>

  type EmailMessageCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<EmailMessageFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: EmailMessageCountAggregateInputType | true
    }

  export interface EmailMessageDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['EmailMessage'], meta: { name: 'EmailMessage' } }
    /**
     * Find zero or one EmailMessage that matches the filter.
     * @param {EmailMessageFindUniqueArgs} args - Arguments to find a EmailMessage
     * @example
     * // Get one EmailMessage
     * const emailMessage = await prisma.emailMessage.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends EmailMessageFindUniqueArgs>(args: SelectSubset<T, EmailMessageFindUniqueArgs<ExtArgs>>): Prisma__EmailMessageClient<$Result.GetResult<Prisma.$EmailMessagePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one EmailMessage that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {EmailMessageFindUniqueOrThrowArgs} args - Arguments to find a EmailMessage
     * @example
     * // Get one EmailMessage
     * const emailMessage = await prisma.emailMessage.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends EmailMessageFindUniqueOrThrowArgs>(args: SelectSubset<T, EmailMessageFindUniqueOrThrowArgs<ExtArgs>>): Prisma__EmailMessageClient<$Result.GetResult<Prisma.$EmailMessagePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first EmailMessage that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmailMessageFindFirstArgs} args - Arguments to find a EmailMessage
     * @example
     * // Get one EmailMessage
     * const emailMessage = await prisma.emailMessage.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends EmailMessageFindFirstArgs>(args?: SelectSubset<T, EmailMessageFindFirstArgs<ExtArgs>>): Prisma__EmailMessageClient<$Result.GetResult<Prisma.$EmailMessagePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first EmailMessage that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmailMessageFindFirstOrThrowArgs} args - Arguments to find a EmailMessage
     * @example
     * // Get one EmailMessage
     * const emailMessage = await prisma.emailMessage.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends EmailMessageFindFirstOrThrowArgs>(args?: SelectSubset<T, EmailMessageFindFirstOrThrowArgs<ExtArgs>>): Prisma__EmailMessageClient<$Result.GetResult<Prisma.$EmailMessagePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more EmailMessages that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmailMessageFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all EmailMessages
     * const emailMessages = await prisma.emailMessage.findMany()
     *
     * // Get first 10 EmailMessages
     * const emailMessages = await prisma.emailMessage.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const emailMessageWithIdOnly = await prisma.emailMessage.findMany({ select: { id: true } })
     *
     */
    findMany<T extends EmailMessageFindManyArgs>(args?: SelectSubset<T, EmailMessageFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EmailMessagePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a EmailMessage.
     * @param {EmailMessageCreateArgs} args - Arguments to create a EmailMessage.
     * @example
     * // Create one EmailMessage
     * const EmailMessage = await prisma.emailMessage.create({
     *   data: {
     *     // ... data to create a EmailMessage
     *   }
     * })
     *
     */
    create<T extends EmailMessageCreateArgs>(args: SelectSubset<T, EmailMessageCreateArgs<ExtArgs>>): Prisma__EmailMessageClient<$Result.GetResult<Prisma.$EmailMessagePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many EmailMessages.
     * @param {EmailMessageCreateManyArgs} args - Arguments to create many EmailMessages.
     * @example
     * // Create many EmailMessages
     * const emailMessage = await prisma.emailMessage.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends EmailMessageCreateManyArgs>(args?: SelectSubset<T, EmailMessageCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many EmailMessages and returns the data saved in the database.
     * @param {EmailMessageCreateManyAndReturnArgs} args - Arguments to create many EmailMessages.
     * @example
     * // Create many EmailMessages
     * const emailMessage = await prisma.emailMessage.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many EmailMessages and only return the `id`
     * const emailMessageWithIdOnly = await prisma.emailMessage.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends EmailMessageCreateManyAndReturnArgs>(args?: SelectSubset<T, EmailMessageCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EmailMessagePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a EmailMessage.
     * @param {EmailMessageDeleteArgs} args - Arguments to delete one EmailMessage.
     * @example
     * // Delete one EmailMessage
     * const EmailMessage = await prisma.emailMessage.delete({
     *   where: {
     *     // ... filter to delete one EmailMessage
     *   }
     * })
     *
     */
    delete<T extends EmailMessageDeleteArgs>(args: SelectSubset<T, EmailMessageDeleteArgs<ExtArgs>>): Prisma__EmailMessageClient<$Result.GetResult<Prisma.$EmailMessagePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one EmailMessage.
     * @param {EmailMessageUpdateArgs} args - Arguments to update one EmailMessage.
     * @example
     * // Update one EmailMessage
     * const emailMessage = await prisma.emailMessage.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends EmailMessageUpdateArgs>(args: SelectSubset<T, EmailMessageUpdateArgs<ExtArgs>>): Prisma__EmailMessageClient<$Result.GetResult<Prisma.$EmailMessagePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more EmailMessages.
     * @param {EmailMessageDeleteManyArgs} args - Arguments to filter EmailMessages to delete.
     * @example
     * // Delete a few EmailMessages
     * const { count } = await prisma.emailMessage.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends EmailMessageDeleteManyArgs>(args?: SelectSubset<T, EmailMessageDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more EmailMessages.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmailMessageUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many EmailMessages
     * const emailMessage = await prisma.emailMessage.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends EmailMessageUpdateManyArgs>(args: SelectSubset<T, EmailMessageUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more EmailMessages and returns the data updated in the database.
     * @param {EmailMessageUpdateManyAndReturnArgs} args - Arguments to update many EmailMessages.
     * @example
     * // Update many EmailMessages
     * const emailMessage = await prisma.emailMessage.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more EmailMessages and only return the `id`
     * const emailMessageWithIdOnly = await prisma.emailMessage.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    updateManyAndReturn<T extends EmailMessageUpdateManyAndReturnArgs>(args: SelectSubset<T, EmailMessageUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EmailMessagePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one EmailMessage.
     * @param {EmailMessageUpsertArgs} args - Arguments to update or create a EmailMessage.
     * @example
     * // Update or create a EmailMessage
     * const emailMessage = await prisma.emailMessage.upsert({
     *   create: {
     *     // ... data to create a EmailMessage
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the EmailMessage we want to update
     *   }
     * })
     */
    upsert<T extends EmailMessageUpsertArgs>(args: SelectSubset<T, EmailMessageUpsertArgs<ExtArgs>>): Prisma__EmailMessageClient<$Result.GetResult<Prisma.$EmailMessagePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of EmailMessages.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmailMessageCountArgs} args - Arguments to filter EmailMessages to count.
     * @example
     * // Count the number of EmailMessages
     * const count = await prisma.emailMessage.count({
     *   where: {
     *     // ... the filter for the EmailMessages we want to count
     *   }
     * })
    **/
    count<T extends EmailMessageCountArgs>(
      args?: Subset<T, EmailMessageCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], EmailMessageCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a EmailMessage.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmailMessageAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends EmailMessageAggregateArgs>(args: Subset<T, EmailMessageAggregateArgs>): Prisma.PrismaPromise<GetEmailMessageAggregateType<T>>

    /**
     * Group by EmailMessage.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmailMessageGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     *
    **/
    groupBy<
      T extends EmailMessageGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: EmailMessageGroupByArgs['orderBy'] }
        : { orderBy?: EmailMessageGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, EmailMessageGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetEmailMessageGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the EmailMessage model
   */
  readonly fields: EmailMessageFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for EmailMessage.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__EmailMessageClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    emailAddress<T extends EmailMessage$emailAddressArgs<ExtArgs> = {}>(args?: Subset<T, EmailMessage$emailAddressArgs<ExtArgs>>): Prisma__EmailAddressClient<$Result.GetResult<Prisma.$EmailAddressPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the EmailMessage model
   */
  interface EmailMessageFieldRefs {
    readonly id: FieldRef<"EmailMessage", 'String'>
    readonly emailId: FieldRef<"EmailMessage", 'String'>
    readonly subject: FieldRef<"EmailMessage", 'String'>
    readonly body: FieldRef<"EmailMessage", 'String'>
    readonly attachments: FieldRef<"EmailMessage", 'Json[]'>
    readonly senderMeta: FieldRef<"EmailMessage", 'Json'>
    readonly recipientMeta: FieldRef<"EmailMessage", 'Json'>
    readonly meta: FieldRef<"EmailMessage", 'Json'>
    readonly summary: FieldRef<"EmailMessage", 'String'>
    readonly truthfulScore: FieldRef<"EmailMessage", 'Int'>
    readonly spamScore: FieldRef<"EmailMessage", 'Int'>
    readonly direction: FieldRef<"EmailMessage", 'EmailMessageDirection'>
    readonly status: FieldRef<"EmailMessage", 'EmailMessageStatus'>
    readonly mailerIdentifier: FieldRef<"EmailMessage", 'String'>
    readonly receivedAt: FieldRef<"EmailMessage", 'DateTime'>
  }


  // Custom InputTypes
  /**
   * EmailMessage findUnique
   */
  export type EmailMessageFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmailMessage
     */
    select?: EmailMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmailMessage
     */
    omit?: EmailMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmailMessageInclude<ExtArgs> | null
    /**
     * Filter, which EmailMessage to fetch.
     */
    where: EmailMessageWhereUniqueInput
  }

  /**
   * EmailMessage findUniqueOrThrow
   */
  export type EmailMessageFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmailMessage
     */
    select?: EmailMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmailMessage
     */
    omit?: EmailMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmailMessageInclude<ExtArgs> | null
    /**
     * Filter, which EmailMessage to fetch.
     */
    where: EmailMessageWhereUniqueInput
  }

  /**
   * EmailMessage findFirst
   */
  export type EmailMessageFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmailMessage
     */
    select?: EmailMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmailMessage
     */
    omit?: EmailMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmailMessageInclude<ExtArgs> | null
    /**
     * Filter, which EmailMessage to fetch.
     */
    where?: EmailMessageWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of EmailMessages to fetch.
     */
    orderBy?: EmailMessageOrderByWithRelationInput | EmailMessageOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for EmailMessages.
     */
    cursor?: EmailMessageWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` EmailMessages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` EmailMessages.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of EmailMessages.
     */
    distinct?: EmailMessageScalarFieldEnum | EmailMessageScalarFieldEnum[]
  }

  /**
   * EmailMessage findFirstOrThrow
   */
  export type EmailMessageFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmailMessage
     */
    select?: EmailMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmailMessage
     */
    omit?: EmailMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmailMessageInclude<ExtArgs> | null
    /**
     * Filter, which EmailMessage to fetch.
     */
    where?: EmailMessageWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of EmailMessages to fetch.
     */
    orderBy?: EmailMessageOrderByWithRelationInput | EmailMessageOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for EmailMessages.
     */
    cursor?: EmailMessageWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` EmailMessages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` EmailMessages.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of EmailMessages.
     */
    distinct?: EmailMessageScalarFieldEnum | EmailMessageScalarFieldEnum[]
  }

  /**
   * EmailMessage findMany
   */
  export type EmailMessageFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmailMessage
     */
    select?: EmailMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmailMessage
     */
    omit?: EmailMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmailMessageInclude<ExtArgs> | null
    /**
     * Filter, which EmailMessages to fetch.
     */
    where?: EmailMessageWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of EmailMessages to fetch.
     */
    orderBy?: EmailMessageOrderByWithRelationInput | EmailMessageOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing EmailMessages.
     */
    cursor?: EmailMessageWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` EmailMessages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` EmailMessages.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of EmailMessages.
     */
    distinct?: EmailMessageScalarFieldEnum | EmailMessageScalarFieldEnum[]
  }

  /**
   * EmailMessage create
   */
  export type EmailMessageCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmailMessage
     */
    select?: EmailMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmailMessage
     */
    omit?: EmailMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmailMessageInclude<ExtArgs> | null
    /**
     * The data needed to create a EmailMessage.
     */
    data: XOR<EmailMessageCreateInput, EmailMessageUncheckedCreateInput>
  }

  /**
   * EmailMessage createMany
   */
  export type EmailMessageCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many EmailMessages.
     */
    data: EmailMessageCreateManyInput | EmailMessageCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * EmailMessage createManyAndReturn
   */
  export type EmailMessageCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmailMessage
     */
    select?: EmailMessageSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the EmailMessage
     */
    omit?: EmailMessageOmit<ExtArgs> | null
    /**
     * The data used to create many EmailMessages.
     */
    data: EmailMessageCreateManyInput | EmailMessageCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmailMessageIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * EmailMessage update
   */
  export type EmailMessageUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmailMessage
     */
    select?: EmailMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmailMessage
     */
    omit?: EmailMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmailMessageInclude<ExtArgs> | null
    /**
     * The data needed to update a EmailMessage.
     */
    data: XOR<EmailMessageUpdateInput, EmailMessageUncheckedUpdateInput>
    /**
     * Choose, which EmailMessage to update.
     */
    where: EmailMessageWhereUniqueInput
  }

  /**
   * EmailMessage updateMany
   */
  export type EmailMessageUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update EmailMessages.
     */
    data: XOR<EmailMessageUpdateManyMutationInput, EmailMessageUncheckedUpdateManyInput>
    /**
     * Filter which EmailMessages to update
     */
    where?: EmailMessageWhereInput
    /**
     * Limit how many EmailMessages to update.
     */
    limit?: number
  }

  /**
   * EmailMessage updateManyAndReturn
   */
  export type EmailMessageUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmailMessage
     */
    select?: EmailMessageSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the EmailMessage
     */
    omit?: EmailMessageOmit<ExtArgs> | null
    /**
     * The data used to update EmailMessages.
     */
    data: XOR<EmailMessageUpdateManyMutationInput, EmailMessageUncheckedUpdateManyInput>
    /**
     * Filter which EmailMessages to update
     */
    where?: EmailMessageWhereInput
    /**
     * Limit how many EmailMessages to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmailMessageIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * EmailMessage upsert
   */
  export type EmailMessageUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmailMessage
     */
    select?: EmailMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmailMessage
     */
    omit?: EmailMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmailMessageInclude<ExtArgs> | null
    /**
     * The filter to search for the EmailMessage to update in case it exists.
     */
    where: EmailMessageWhereUniqueInput
    /**
     * In case the EmailMessage found by the `where` argument doesn't exist, create a new EmailMessage with this data.
     */
    create: XOR<EmailMessageCreateInput, EmailMessageUncheckedCreateInput>
    /**
     * In case the EmailMessage was found with the provided `where` argument, update it with this data.
     */
    update: XOR<EmailMessageUpdateInput, EmailMessageUncheckedUpdateInput>
  }

  /**
   * EmailMessage delete
   */
  export type EmailMessageDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmailMessage
     */
    select?: EmailMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmailMessage
     */
    omit?: EmailMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmailMessageInclude<ExtArgs> | null
    /**
     * Filter which EmailMessage to delete.
     */
    where: EmailMessageWhereUniqueInput
  }

  /**
   * EmailMessage deleteMany
   */
  export type EmailMessageDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which EmailMessages to delete
     */
    where?: EmailMessageWhereInput
    /**
     * Limit how many EmailMessages to delete.
     */
    limit?: number
  }

  /**
   * EmailMessage.emailAddress
   */
  export type EmailMessage$emailAddressArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmailAddress
     */
    select?: EmailAddressSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmailAddress
     */
    omit?: EmailAddressOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmailAddressInclude<ExtArgs> | null
    where?: EmailAddressWhereInput
  }

  /**
   * EmailMessage without action
   */
  export type EmailMessageDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmailMessage
     */
    select?: EmailMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmailMessage
     */
    omit?: EmailMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmailMessageInclude<ExtArgs> | null
  }


  /**
   * Model DraftEmailMessage
   */

  export type AggregateDraftEmailMessage = {
    _count: DraftEmailMessageCountAggregateOutputType | null
    _min: DraftEmailMessageMinAggregateOutputType | null
    _max: DraftEmailMessageMaxAggregateOutputType | null
  }

  export type DraftEmailMessageMinAggregateOutputType = {
    id: string | null
    accountId: string | null
    fromAddress: string | null
    replyTo: string | null
    subject: string | null
    body: string | null
  }

  export type DraftEmailMessageMaxAggregateOutputType = {
    id: string | null
    accountId: string | null
    fromAddress: string | null
    replyTo: string | null
    subject: string | null
    body: string | null
  }

  export type DraftEmailMessageCountAggregateOutputType = {
    id: number
    accountId: number
    fromAddress: number
    to: number
    toCc: number
    toBcc: number
    replyTo: number
    subject: number
    body: number
    attachments: number
    _all: number
  }


  export type DraftEmailMessageMinAggregateInputType = {
    id?: true
    accountId?: true
    fromAddress?: true
    replyTo?: true
    subject?: true
    body?: true
  }

  export type DraftEmailMessageMaxAggregateInputType = {
    id?: true
    accountId?: true
    fromAddress?: true
    replyTo?: true
    subject?: true
    body?: true
  }

  export type DraftEmailMessageCountAggregateInputType = {
    id?: true
    accountId?: true
    fromAddress?: true
    to?: true
    toCc?: true
    toBcc?: true
    replyTo?: true
    subject?: true
    body?: true
    attachments?: true
    _all?: true
  }

  export type DraftEmailMessageAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DraftEmailMessage to aggregate.
     */
    where?: DraftEmailMessageWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of DraftEmailMessages to fetch.
     */
    orderBy?: DraftEmailMessageOrderByWithRelationInput | DraftEmailMessageOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: DraftEmailMessageWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` DraftEmailMessages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` DraftEmailMessages.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned DraftEmailMessages
    **/
    _count?: true | DraftEmailMessageCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: DraftEmailMessageMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: DraftEmailMessageMaxAggregateInputType
  }

  export type GetDraftEmailMessageAggregateType<T extends DraftEmailMessageAggregateArgs> = {
        [P in keyof T & keyof AggregateDraftEmailMessage]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDraftEmailMessage[P]>
      : GetScalarType<T[P], AggregateDraftEmailMessage[P]>
  }




  export type DraftEmailMessageGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DraftEmailMessageWhereInput
    orderBy?: DraftEmailMessageOrderByWithAggregationInput | DraftEmailMessageOrderByWithAggregationInput[]
    by: DraftEmailMessageScalarFieldEnum[] | DraftEmailMessageScalarFieldEnum
    having?: DraftEmailMessageScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: DraftEmailMessageCountAggregateInputType | true
    _min?: DraftEmailMessageMinAggregateInputType
    _max?: DraftEmailMessageMaxAggregateInputType
  }

  export type DraftEmailMessageGroupByOutputType = {
    id: string
    accountId: string
    fromAddress: string
    to: string[]
    toCc: string[]
    toBcc: string[]
    replyTo: string | null
    subject: string
    body: string
    attachments: JsonValue
    _count: DraftEmailMessageCountAggregateOutputType | null
    _min: DraftEmailMessageMinAggregateOutputType | null
    _max: DraftEmailMessageMaxAggregateOutputType | null
  }

  type GetDraftEmailMessageGroupByPayload<T extends DraftEmailMessageGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<DraftEmailMessageGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof DraftEmailMessageGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], DraftEmailMessageGroupByOutputType[P]>
            : GetScalarType<T[P], DraftEmailMessageGroupByOutputType[P]>
        }
      >
    >


  export type DraftEmailMessageSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    accountId?: boolean
    fromAddress?: boolean
    to?: boolean
    toCc?: boolean
    toBcc?: boolean
    replyTo?: boolean
    subject?: boolean
    body?: boolean
    attachments?: boolean
    account?: boolean | ConnectedAccountDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["draftEmailMessage"]>

  export type DraftEmailMessageSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    accountId?: boolean
    fromAddress?: boolean
    to?: boolean
    toCc?: boolean
    toBcc?: boolean
    replyTo?: boolean
    subject?: boolean
    body?: boolean
    attachments?: boolean
    account?: boolean | ConnectedAccountDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["draftEmailMessage"]>

  export type DraftEmailMessageSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    accountId?: boolean
    fromAddress?: boolean
    to?: boolean
    toCc?: boolean
    toBcc?: boolean
    replyTo?: boolean
    subject?: boolean
    body?: boolean
    attachments?: boolean
    account?: boolean | ConnectedAccountDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["draftEmailMessage"]>

  export type DraftEmailMessageSelectScalar = {
    id?: boolean
    accountId?: boolean
    fromAddress?: boolean
    to?: boolean
    toCc?: boolean
    toBcc?: boolean
    replyTo?: boolean
    subject?: boolean
    body?: boolean
    attachments?: boolean
  }

  export type DraftEmailMessageOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "accountId" | "fromAddress" | "to" | "toCc" | "toBcc" | "replyTo" | "subject" | "body" | "attachments", ExtArgs["result"]["draftEmailMessage"]>
  export type DraftEmailMessageInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    account?: boolean | ConnectedAccountDefaultArgs<ExtArgs>
  }
  export type DraftEmailMessageIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    account?: boolean | ConnectedAccountDefaultArgs<ExtArgs>
  }
  export type DraftEmailMessageIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    account?: boolean | ConnectedAccountDefaultArgs<ExtArgs>
  }

  export type $DraftEmailMessagePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "DraftEmailMessage"
    objects: {
      account: Prisma.$ConnectedAccountPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      accountId: string
      fromAddress: string
      to: string[]
      toCc: string[]
      toBcc: string[]
      replyTo: string | null
      subject: string
      body: string
      attachments: Prisma.JsonValue
    }, ExtArgs["result"]["draftEmailMessage"]>
    composites: {}
  }

  type DraftEmailMessageGetPayload<S extends boolean | null | undefined | DraftEmailMessageDefaultArgs> = $Result.GetResult<Prisma.$DraftEmailMessagePayload, S>

  type DraftEmailMessageCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<DraftEmailMessageFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: DraftEmailMessageCountAggregateInputType | true
    }

  export interface DraftEmailMessageDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['DraftEmailMessage'], meta: { name: 'DraftEmailMessage' } }
    /**
     * Find zero or one DraftEmailMessage that matches the filter.
     * @param {DraftEmailMessageFindUniqueArgs} args - Arguments to find a DraftEmailMessage
     * @example
     * // Get one DraftEmailMessage
     * const draftEmailMessage = await prisma.draftEmailMessage.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DraftEmailMessageFindUniqueArgs>(args: SelectSubset<T, DraftEmailMessageFindUniqueArgs<ExtArgs>>): Prisma__DraftEmailMessageClient<$Result.GetResult<Prisma.$DraftEmailMessagePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one DraftEmailMessage that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {DraftEmailMessageFindUniqueOrThrowArgs} args - Arguments to find a DraftEmailMessage
     * @example
     * // Get one DraftEmailMessage
     * const draftEmailMessage = await prisma.draftEmailMessage.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DraftEmailMessageFindUniqueOrThrowArgs>(args: SelectSubset<T, DraftEmailMessageFindUniqueOrThrowArgs<ExtArgs>>): Prisma__DraftEmailMessageClient<$Result.GetResult<Prisma.$DraftEmailMessagePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DraftEmailMessage that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DraftEmailMessageFindFirstArgs} args - Arguments to find a DraftEmailMessage
     * @example
     * // Get one DraftEmailMessage
     * const draftEmailMessage = await prisma.draftEmailMessage.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DraftEmailMessageFindFirstArgs>(args?: SelectSubset<T, DraftEmailMessageFindFirstArgs<ExtArgs>>): Prisma__DraftEmailMessageClient<$Result.GetResult<Prisma.$DraftEmailMessagePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DraftEmailMessage that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DraftEmailMessageFindFirstOrThrowArgs} args - Arguments to find a DraftEmailMessage
     * @example
     * // Get one DraftEmailMessage
     * const draftEmailMessage = await prisma.draftEmailMessage.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DraftEmailMessageFindFirstOrThrowArgs>(args?: SelectSubset<T, DraftEmailMessageFindFirstOrThrowArgs<ExtArgs>>): Prisma__DraftEmailMessageClient<$Result.GetResult<Prisma.$DraftEmailMessagePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more DraftEmailMessages that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DraftEmailMessageFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all DraftEmailMessages
     * const draftEmailMessages = await prisma.draftEmailMessage.findMany()
     *
     * // Get first 10 DraftEmailMessages
     * const draftEmailMessages = await prisma.draftEmailMessage.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const draftEmailMessageWithIdOnly = await prisma.draftEmailMessage.findMany({ select: { id: true } })
     *
     */
    findMany<T extends DraftEmailMessageFindManyArgs>(args?: SelectSubset<T, DraftEmailMessageFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DraftEmailMessagePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a DraftEmailMessage.
     * @param {DraftEmailMessageCreateArgs} args - Arguments to create a DraftEmailMessage.
     * @example
     * // Create one DraftEmailMessage
     * const DraftEmailMessage = await prisma.draftEmailMessage.create({
     *   data: {
     *     // ... data to create a DraftEmailMessage
     *   }
     * })
     *
     */
    create<T extends DraftEmailMessageCreateArgs>(args: SelectSubset<T, DraftEmailMessageCreateArgs<ExtArgs>>): Prisma__DraftEmailMessageClient<$Result.GetResult<Prisma.$DraftEmailMessagePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many DraftEmailMessages.
     * @param {DraftEmailMessageCreateManyArgs} args - Arguments to create many DraftEmailMessages.
     * @example
     * // Create many DraftEmailMessages
     * const draftEmailMessage = await prisma.draftEmailMessage.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends DraftEmailMessageCreateManyArgs>(args?: SelectSubset<T, DraftEmailMessageCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many DraftEmailMessages and returns the data saved in the database.
     * @param {DraftEmailMessageCreateManyAndReturnArgs} args - Arguments to create many DraftEmailMessages.
     * @example
     * // Create many DraftEmailMessages
     * const draftEmailMessage = await prisma.draftEmailMessage.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many DraftEmailMessages and only return the `id`
     * const draftEmailMessageWithIdOnly = await prisma.draftEmailMessage.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends DraftEmailMessageCreateManyAndReturnArgs>(args?: SelectSubset<T, DraftEmailMessageCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DraftEmailMessagePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a DraftEmailMessage.
     * @param {DraftEmailMessageDeleteArgs} args - Arguments to delete one DraftEmailMessage.
     * @example
     * // Delete one DraftEmailMessage
     * const DraftEmailMessage = await prisma.draftEmailMessage.delete({
     *   where: {
     *     // ... filter to delete one DraftEmailMessage
     *   }
     * })
     *
     */
    delete<T extends DraftEmailMessageDeleteArgs>(args: SelectSubset<T, DraftEmailMessageDeleteArgs<ExtArgs>>): Prisma__DraftEmailMessageClient<$Result.GetResult<Prisma.$DraftEmailMessagePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one DraftEmailMessage.
     * @param {DraftEmailMessageUpdateArgs} args - Arguments to update one DraftEmailMessage.
     * @example
     * // Update one DraftEmailMessage
     * const draftEmailMessage = await prisma.draftEmailMessage.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends DraftEmailMessageUpdateArgs>(args: SelectSubset<T, DraftEmailMessageUpdateArgs<ExtArgs>>): Prisma__DraftEmailMessageClient<$Result.GetResult<Prisma.$DraftEmailMessagePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more DraftEmailMessages.
     * @param {DraftEmailMessageDeleteManyArgs} args - Arguments to filter DraftEmailMessages to delete.
     * @example
     * // Delete a few DraftEmailMessages
     * const { count } = await prisma.draftEmailMessage.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends DraftEmailMessageDeleteManyArgs>(args?: SelectSubset<T, DraftEmailMessageDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DraftEmailMessages.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DraftEmailMessageUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many DraftEmailMessages
     * const draftEmailMessage = await prisma.draftEmailMessage.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends DraftEmailMessageUpdateManyArgs>(args: SelectSubset<T, DraftEmailMessageUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DraftEmailMessages and returns the data updated in the database.
     * @param {DraftEmailMessageUpdateManyAndReturnArgs} args - Arguments to update many DraftEmailMessages.
     * @example
     * // Update many DraftEmailMessages
     * const draftEmailMessage = await prisma.draftEmailMessage.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more DraftEmailMessages and only return the `id`
     * const draftEmailMessageWithIdOnly = await prisma.draftEmailMessage.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    updateManyAndReturn<T extends DraftEmailMessageUpdateManyAndReturnArgs>(args: SelectSubset<T, DraftEmailMessageUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DraftEmailMessagePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one DraftEmailMessage.
     * @param {DraftEmailMessageUpsertArgs} args - Arguments to update or create a DraftEmailMessage.
     * @example
     * // Update or create a DraftEmailMessage
     * const draftEmailMessage = await prisma.draftEmailMessage.upsert({
     *   create: {
     *     // ... data to create a DraftEmailMessage
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the DraftEmailMessage we want to update
     *   }
     * })
     */
    upsert<T extends DraftEmailMessageUpsertArgs>(args: SelectSubset<T, DraftEmailMessageUpsertArgs<ExtArgs>>): Prisma__DraftEmailMessageClient<$Result.GetResult<Prisma.$DraftEmailMessagePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of DraftEmailMessages.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DraftEmailMessageCountArgs} args - Arguments to filter DraftEmailMessages to count.
     * @example
     * // Count the number of DraftEmailMessages
     * const count = await prisma.draftEmailMessage.count({
     *   where: {
     *     // ... the filter for the DraftEmailMessages we want to count
     *   }
     * })
    **/
    count<T extends DraftEmailMessageCountArgs>(
      args?: Subset<T, DraftEmailMessageCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], DraftEmailMessageCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a DraftEmailMessage.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DraftEmailMessageAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends DraftEmailMessageAggregateArgs>(args: Subset<T, DraftEmailMessageAggregateArgs>): Prisma.PrismaPromise<GetDraftEmailMessageAggregateType<T>>

    /**
     * Group by DraftEmailMessage.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DraftEmailMessageGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     *
    **/
    groupBy<
      T extends DraftEmailMessageGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: DraftEmailMessageGroupByArgs['orderBy'] }
        : { orderBy?: DraftEmailMessageGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, DraftEmailMessageGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDraftEmailMessageGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the DraftEmailMessage model
   */
  readonly fields: DraftEmailMessageFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for DraftEmailMessage.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__DraftEmailMessageClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    account<T extends ConnectedAccountDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ConnectedAccountDefaultArgs<ExtArgs>>): Prisma__ConnectedAccountClient<$Result.GetResult<Prisma.$ConnectedAccountPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the DraftEmailMessage model
   */
  interface DraftEmailMessageFieldRefs {
    readonly id: FieldRef<"DraftEmailMessage", 'String'>
    readonly accountId: FieldRef<"DraftEmailMessage", 'String'>
    readonly fromAddress: FieldRef<"DraftEmailMessage", 'String'>
    readonly to: FieldRef<"DraftEmailMessage", 'String[]'>
    readonly toCc: FieldRef<"DraftEmailMessage", 'String[]'>
    readonly toBcc: FieldRef<"DraftEmailMessage", 'String[]'>
    readonly replyTo: FieldRef<"DraftEmailMessage", 'String'>
    readonly subject: FieldRef<"DraftEmailMessage", 'String'>
    readonly body: FieldRef<"DraftEmailMessage", 'String'>
    readonly attachments: FieldRef<"DraftEmailMessage", 'Json'>
  }


  // Custom InputTypes
  /**
   * DraftEmailMessage findUnique
   */
  export type DraftEmailMessageFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DraftEmailMessage
     */
    select?: DraftEmailMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DraftEmailMessage
     */
    omit?: DraftEmailMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DraftEmailMessageInclude<ExtArgs> | null
    /**
     * Filter, which DraftEmailMessage to fetch.
     */
    where: DraftEmailMessageWhereUniqueInput
  }

  /**
   * DraftEmailMessage findUniqueOrThrow
   */
  export type DraftEmailMessageFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DraftEmailMessage
     */
    select?: DraftEmailMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DraftEmailMessage
     */
    omit?: DraftEmailMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DraftEmailMessageInclude<ExtArgs> | null
    /**
     * Filter, which DraftEmailMessage to fetch.
     */
    where: DraftEmailMessageWhereUniqueInput
  }

  /**
   * DraftEmailMessage findFirst
   */
  export type DraftEmailMessageFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DraftEmailMessage
     */
    select?: DraftEmailMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DraftEmailMessage
     */
    omit?: DraftEmailMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DraftEmailMessageInclude<ExtArgs> | null
    /**
     * Filter, which DraftEmailMessage to fetch.
     */
    where?: DraftEmailMessageWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of DraftEmailMessages to fetch.
     */
    orderBy?: DraftEmailMessageOrderByWithRelationInput | DraftEmailMessageOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for DraftEmailMessages.
     */
    cursor?: DraftEmailMessageWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` DraftEmailMessages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` DraftEmailMessages.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of DraftEmailMessages.
     */
    distinct?: DraftEmailMessageScalarFieldEnum | DraftEmailMessageScalarFieldEnum[]
  }

  /**
   * DraftEmailMessage findFirstOrThrow
   */
  export type DraftEmailMessageFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DraftEmailMessage
     */
    select?: DraftEmailMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DraftEmailMessage
     */
    omit?: DraftEmailMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DraftEmailMessageInclude<ExtArgs> | null
    /**
     * Filter, which DraftEmailMessage to fetch.
     */
    where?: DraftEmailMessageWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of DraftEmailMessages to fetch.
     */
    orderBy?: DraftEmailMessageOrderByWithRelationInput | DraftEmailMessageOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for DraftEmailMessages.
     */
    cursor?: DraftEmailMessageWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` DraftEmailMessages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` DraftEmailMessages.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of DraftEmailMessages.
     */
    distinct?: DraftEmailMessageScalarFieldEnum | DraftEmailMessageScalarFieldEnum[]
  }

  /**
   * DraftEmailMessage findMany
   */
  export type DraftEmailMessageFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DraftEmailMessage
     */
    select?: DraftEmailMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DraftEmailMessage
     */
    omit?: DraftEmailMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DraftEmailMessageInclude<ExtArgs> | null
    /**
     * Filter, which DraftEmailMessages to fetch.
     */
    where?: DraftEmailMessageWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of DraftEmailMessages to fetch.
     */
    orderBy?: DraftEmailMessageOrderByWithRelationInput | DraftEmailMessageOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing DraftEmailMessages.
     */
    cursor?: DraftEmailMessageWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` DraftEmailMessages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` DraftEmailMessages.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of DraftEmailMessages.
     */
    distinct?: DraftEmailMessageScalarFieldEnum | DraftEmailMessageScalarFieldEnum[]
  }

  /**
   * DraftEmailMessage create
   */
  export type DraftEmailMessageCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DraftEmailMessage
     */
    select?: DraftEmailMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DraftEmailMessage
     */
    omit?: DraftEmailMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DraftEmailMessageInclude<ExtArgs> | null
    /**
     * The data needed to create a DraftEmailMessage.
     */
    data: XOR<DraftEmailMessageCreateInput, DraftEmailMessageUncheckedCreateInput>
  }

  /**
   * DraftEmailMessage createMany
   */
  export type DraftEmailMessageCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many DraftEmailMessages.
     */
    data: DraftEmailMessageCreateManyInput | DraftEmailMessageCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * DraftEmailMessage createManyAndReturn
   */
  export type DraftEmailMessageCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DraftEmailMessage
     */
    select?: DraftEmailMessageSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the DraftEmailMessage
     */
    omit?: DraftEmailMessageOmit<ExtArgs> | null
    /**
     * The data used to create many DraftEmailMessages.
     */
    data: DraftEmailMessageCreateManyInput | DraftEmailMessageCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DraftEmailMessageIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * DraftEmailMessage update
   */
  export type DraftEmailMessageUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DraftEmailMessage
     */
    select?: DraftEmailMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DraftEmailMessage
     */
    omit?: DraftEmailMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DraftEmailMessageInclude<ExtArgs> | null
    /**
     * The data needed to update a DraftEmailMessage.
     */
    data: XOR<DraftEmailMessageUpdateInput, DraftEmailMessageUncheckedUpdateInput>
    /**
     * Choose, which DraftEmailMessage to update.
     */
    where: DraftEmailMessageWhereUniqueInput
  }

  /**
   * DraftEmailMessage updateMany
   */
  export type DraftEmailMessageUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update DraftEmailMessages.
     */
    data: XOR<DraftEmailMessageUpdateManyMutationInput, DraftEmailMessageUncheckedUpdateManyInput>
    /**
     * Filter which DraftEmailMessages to update
     */
    where?: DraftEmailMessageWhereInput
    /**
     * Limit how many DraftEmailMessages to update.
     */
    limit?: number
  }

  /**
   * DraftEmailMessage updateManyAndReturn
   */
  export type DraftEmailMessageUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DraftEmailMessage
     */
    select?: DraftEmailMessageSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the DraftEmailMessage
     */
    omit?: DraftEmailMessageOmit<ExtArgs> | null
    /**
     * The data used to update DraftEmailMessages.
     */
    data: XOR<DraftEmailMessageUpdateManyMutationInput, DraftEmailMessageUncheckedUpdateManyInput>
    /**
     * Filter which DraftEmailMessages to update
     */
    where?: DraftEmailMessageWhereInput
    /**
     * Limit how many DraftEmailMessages to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DraftEmailMessageIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * DraftEmailMessage upsert
   */
  export type DraftEmailMessageUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DraftEmailMessage
     */
    select?: DraftEmailMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DraftEmailMessage
     */
    omit?: DraftEmailMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DraftEmailMessageInclude<ExtArgs> | null
    /**
     * The filter to search for the DraftEmailMessage to update in case it exists.
     */
    where: DraftEmailMessageWhereUniqueInput
    /**
     * In case the DraftEmailMessage found by the `where` argument doesn't exist, create a new DraftEmailMessage with this data.
     */
    create: XOR<DraftEmailMessageCreateInput, DraftEmailMessageUncheckedCreateInput>
    /**
     * In case the DraftEmailMessage was found with the provided `where` argument, update it with this data.
     */
    update: XOR<DraftEmailMessageUpdateInput, DraftEmailMessageUncheckedUpdateInput>
  }

  /**
   * DraftEmailMessage delete
   */
  export type DraftEmailMessageDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DraftEmailMessage
     */
    select?: DraftEmailMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DraftEmailMessage
     */
    omit?: DraftEmailMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DraftEmailMessageInclude<ExtArgs> | null
    /**
     * Filter which DraftEmailMessage to delete.
     */
    where: DraftEmailMessageWhereUniqueInput
  }

  /**
   * DraftEmailMessage deleteMany
   */
  export type DraftEmailMessageDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DraftEmailMessages to delete
     */
    where?: DraftEmailMessageWhereInput
    /**
     * Limit how many DraftEmailMessages to delete.
     */
    limit?: number
  }

  /**
   * DraftEmailMessage without action
   */
  export type DraftEmailMessageDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DraftEmailMessage
     */
    select?: DraftEmailMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DraftEmailMessage
     */
    omit?: DraftEmailMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DraftEmailMessageInclude<ExtArgs> | null
  }


  /**
   * Model EmailMessageUnaccepted
   */

  export type AggregateEmailMessageUnaccepted = {
    _count: EmailMessageUnacceptedCountAggregateOutputType | null
    _min: EmailMessageUnacceptedMinAggregateOutputType | null
    _max: EmailMessageUnacceptedMaxAggregateOutputType | null
  }

  export type EmailMessageUnacceptedMinAggregateOutputType = {
    id: string | null
    disposition: $Enums.EmailMessageUnacceptedDisposition | null
    summary: string | null
    body: string | null
    fromAddress: string | null
    reason: string | null
    identifier: string | null
    receivedAt: Date | null
  }

  export type EmailMessageUnacceptedMaxAggregateOutputType = {
    id: string | null
    disposition: $Enums.EmailMessageUnacceptedDisposition | null
    summary: string | null
    body: string | null
    fromAddress: string | null
    reason: string | null
    identifier: string | null
    receivedAt: Date | null
  }

  export type EmailMessageUnacceptedCountAggregateOutputType = {
    id: number
    disposition: number
    summary: number
    body: number
    fromAddress: number
    to: number
    reason: number
    identifier: number
    receivedAt: number
    _all: number
  }


  export type EmailMessageUnacceptedMinAggregateInputType = {
    id?: true
    disposition?: true
    summary?: true
    body?: true
    fromAddress?: true
    reason?: true
    identifier?: true
    receivedAt?: true
  }

  export type EmailMessageUnacceptedMaxAggregateInputType = {
    id?: true
    disposition?: true
    summary?: true
    body?: true
    fromAddress?: true
    reason?: true
    identifier?: true
    receivedAt?: true
  }

  export type EmailMessageUnacceptedCountAggregateInputType = {
    id?: true
    disposition?: true
    summary?: true
    body?: true
    fromAddress?: true
    to?: true
    reason?: true
    identifier?: true
    receivedAt?: true
    _all?: true
  }

  export type EmailMessageUnacceptedAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which EmailMessageUnaccepted to aggregate.
     */
    where?: EmailMessageUnacceptedWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of EmailMessageUnaccepteds to fetch.
     */
    orderBy?: EmailMessageUnacceptedOrderByWithRelationInput | EmailMessageUnacceptedOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: EmailMessageUnacceptedWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` EmailMessageUnaccepteds from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` EmailMessageUnaccepteds.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned EmailMessageUnaccepteds
    **/
    _count?: true | EmailMessageUnacceptedCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: EmailMessageUnacceptedMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: EmailMessageUnacceptedMaxAggregateInputType
  }

  export type GetEmailMessageUnacceptedAggregateType<T extends EmailMessageUnacceptedAggregateArgs> = {
        [P in keyof T & keyof AggregateEmailMessageUnaccepted]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateEmailMessageUnaccepted[P]>
      : GetScalarType<T[P], AggregateEmailMessageUnaccepted[P]>
  }




  export type EmailMessageUnacceptedGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: EmailMessageUnacceptedWhereInput
    orderBy?: EmailMessageUnacceptedOrderByWithAggregationInput | EmailMessageUnacceptedOrderByWithAggregationInput[]
    by: EmailMessageUnacceptedScalarFieldEnum[] | EmailMessageUnacceptedScalarFieldEnum
    having?: EmailMessageUnacceptedScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: EmailMessageUnacceptedCountAggregateInputType | true
    _min?: EmailMessageUnacceptedMinAggregateInputType
    _max?: EmailMessageUnacceptedMaxAggregateInputType
  }

  export type EmailMessageUnacceptedGroupByOutputType = {
    id: string
    disposition: $Enums.EmailMessageUnacceptedDisposition
    summary: string
    body: string
    fromAddress: string
    to: string[]
    reason: string
    identifier: string
    receivedAt: Date
    _count: EmailMessageUnacceptedCountAggregateOutputType | null
    _min: EmailMessageUnacceptedMinAggregateOutputType | null
    _max: EmailMessageUnacceptedMaxAggregateOutputType | null
  }

  type GetEmailMessageUnacceptedGroupByPayload<T extends EmailMessageUnacceptedGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<EmailMessageUnacceptedGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof EmailMessageUnacceptedGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], EmailMessageUnacceptedGroupByOutputType[P]>
            : GetScalarType<T[P], EmailMessageUnacceptedGroupByOutputType[P]>
        }
      >
    >


  export type EmailMessageUnacceptedSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    disposition?: boolean
    summary?: boolean
    body?: boolean
    fromAddress?: boolean
    to?: boolean
    reason?: boolean
    identifier?: boolean
    receivedAt?: boolean
  }, ExtArgs["result"]["emailMessageUnaccepted"]>

  export type EmailMessageUnacceptedSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    disposition?: boolean
    summary?: boolean
    body?: boolean
    fromAddress?: boolean
    to?: boolean
    reason?: boolean
    identifier?: boolean
    receivedAt?: boolean
  }, ExtArgs["result"]["emailMessageUnaccepted"]>

  export type EmailMessageUnacceptedSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    disposition?: boolean
    summary?: boolean
    body?: boolean
    fromAddress?: boolean
    to?: boolean
    reason?: boolean
    identifier?: boolean
    receivedAt?: boolean
  }, ExtArgs["result"]["emailMessageUnaccepted"]>

  export type EmailMessageUnacceptedSelectScalar = {
    id?: boolean
    disposition?: boolean
    summary?: boolean
    body?: boolean
    fromAddress?: boolean
    to?: boolean
    reason?: boolean
    identifier?: boolean
    receivedAt?: boolean
  }

  export type EmailMessageUnacceptedOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "disposition" | "summary" | "body" | "fromAddress" | "to" | "reason" | "identifier" | "receivedAt", ExtArgs["result"]["emailMessageUnaccepted"]>

  export type $EmailMessageUnacceptedPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "EmailMessageUnaccepted"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      disposition: $Enums.EmailMessageUnacceptedDisposition
      summary: string
      body: string
      fromAddress: string
      to: string[]
      reason: string
      identifier: string
      receivedAt: Date
    }, ExtArgs["result"]["emailMessageUnaccepted"]>
    composites: {}
  }

  type EmailMessageUnacceptedGetPayload<S extends boolean | null | undefined | EmailMessageUnacceptedDefaultArgs> = $Result.GetResult<Prisma.$EmailMessageUnacceptedPayload, S>

  type EmailMessageUnacceptedCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<EmailMessageUnacceptedFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: EmailMessageUnacceptedCountAggregateInputType | true
    }

  export interface EmailMessageUnacceptedDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['EmailMessageUnaccepted'], meta: { name: 'EmailMessageUnaccepted' } }
    /**
     * Find zero or one EmailMessageUnaccepted that matches the filter.
     * @param {EmailMessageUnacceptedFindUniqueArgs} args - Arguments to find a EmailMessageUnaccepted
     * @example
     * // Get one EmailMessageUnaccepted
     * const emailMessageUnaccepted = await prisma.emailMessageUnaccepted.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends EmailMessageUnacceptedFindUniqueArgs>(args: SelectSubset<T, EmailMessageUnacceptedFindUniqueArgs<ExtArgs>>): Prisma__EmailMessageUnacceptedClient<$Result.GetResult<Prisma.$EmailMessageUnacceptedPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one EmailMessageUnaccepted that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {EmailMessageUnacceptedFindUniqueOrThrowArgs} args - Arguments to find a EmailMessageUnaccepted
     * @example
     * // Get one EmailMessageUnaccepted
     * const emailMessageUnaccepted = await prisma.emailMessageUnaccepted.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends EmailMessageUnacceptedFindUniqueOrThrowArgs>(args: SelectSubset<T, EmailMessageUnacceptedFindUniqueOrThrowArgs<ExtArgs>>): Prisma__EmailMessageUnacceptedClient<$Result.GetResult<Prisma.$EmailMessageUnacceptedPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first EmailMessageUnaccepted that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmailMessageUnacceptedFindFirstArgs} args - Arguments to find a EmailMessageUnaccepted
     * @example
     * // Get one EmailMessageUnaccepted
     * const emailMessageUnaccepted = await prisma.emailMessageUnaccepted.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends EmailMessageUnacceptedFindFirstArgs>(args?: SelectSubset<T, EmailMessageUnacceptedFindFirstArgs<ExtArgs>>): Prisma__EmailMessageUnacceptedClient<$Result.GetResult<Prisma.$EmailMessageUnacceptedPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first EmailMessageUnaccepted that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmailMessageUnacceptedFindFirstOrThrowArgs} args - Arguments to find a EmailMessageUnaccepted
     * @example
     * // Get one EmailMessageUnaccepted
     * const emailMessageUnaccepted = await prisma.emailMessageUnaccepted.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends EmailMessageUnacceptedFindFirstOrThrowArgs>(args?: SelectSubset<T, EmailMessageUnacceptedFindFirstOrThrowArgs<ExtArgs>>): Prisma__EmailMessageUnacceptedClient<$Result.GetResult<Prisma.$EmailMessageUnacceptedPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more EmailMessageUnaccepteds that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmailMessageUnacceptedFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all EmailMessageUnaccepteds
     * const emailMessageUnaccepteds = await prisma.emailMessageUnaccepted.findMany()
     *
     * // Get first 10 EmailMessageUnaccepteds
     * const emailMessageUnaccepteds = await prisma.emailMessageUnaccepted.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const emailMessageUnacceptedWithIdOnly = await prisma.emailMessageUnaccepted.findMany({ select: { id: true } })
     *
     */
    findMany<T extends EmailMessageUnacceptedFindManyArgs>(args?: SelectSubset<T, EmailMessageUnacceptedFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EmailMessageUnacceptedPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a EmailMessageUnaccepted.
     * @param {EmailMessageUnacceptedCreateArgs} args - Arguments to create a EmailMessageUnaccepted.
     * @example
     * // Create one EmailMessageUnaccepted
     * const EmailMessageUnaccepted = await prisma.emailMessageUnaccepted.create({
     *   data: {
     *     // ... data to create a EmailMessageUnaccepted
     *   }
     * })
     *
     */
    create<T extends EmailMessageUnacceptedCreateArgs>(args: SelectSubset<T, EmailMessageUnacceptedCreateArgs<ExtArgs>>): Prisma__EmailMessageUnacceptedClient<$Result.GetResult<Prisma.$EmailMessageUnacceptedPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many EmailMessageUnaccepteds.
     * @param {EmailMessageUnacceptedCreateManyArgs} args - Arguments to create many EmailMessageUnaccepteds.
     * @example
     * // Create many EmailMessageUnaccepteds
     * const emailMessageUnaccepted = await prisma.emailMessageUnaccepted.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends EmailMessageUnacceptedCreateManyArgs>(args?: SelectSubset<T, EmailMessageUnacceptedCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many EmailMessageUnaccepteds and returns the data saved in the database.
     * @param {EmailMessageUnacceptedCreateManyAndReturnArgs} args - Arguments to create many EmailMessageUnaccepteds.
     * @example
     * // Create many EmailMessageUnaccepteds
     * const emailMessageUnaccepted = await prisma.emailMessageUnaccepted.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many EmailMessageUnaccepteds and only return the `id`
     * const emailMessageUnacceptedWithIdOnly = await prisma.emailMessageUnaccepted.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends EmailMessageUnacceptedCreateManyAndReturnArgs>(args?: SelectSubset<T, EmailMessageUnacceptedCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EmailMessageUnacceptedPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a EmailMessageUnaccepted.
     * @param {EmailMessageUnacceptedDeleteArgs} args - Arguments to delete one EmailMessageUnaccepted.
     * @example
     * // Delete one EmailMessageUnaccepted
     * const EmailMessageUnaccepted = await prisma.emailMessageUnaccepted.delete({
     *   where: {
     *     // ... filter to delete one EmailMessageUnaccepted
     *   }
     * })
     *
     */
    delete<T extends EmailMessageUnacceptedDeleteArgs>(args: SelectSubset<T, EmailMessageUnacceptedDeleteArgs<ExtArgs>>): Prisma__EmailMessageUnacceptedClient<$Result.GetResult<Prisma.$EmailMessageUnacceptedPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one EmailMessageUnaccepted.
     * @param {EmailMessageUnacceptedUpdateArgs} args - Arguments to update one EmailMessageUnaccepted.
     * @example
     * // Update one EmailMessageUnaccepted
     * const emailMessageUnaccepted = await prisma.emailMessageUnaccepted.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends EmailMessageUnacceptedUpdateArgs>(args: SelectSubset<T, EmailMessageUnacceptedUpdateArgs<ExtArgs>>): Prisma__EmailMessageUnacceptedClient<$Result.GetResult<Prisma.$EmailMessageUnacceptedPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more EmailMessageUnaccepteds.
     * @param {EmailMessageUnacceptedDeleteManyArgs} args - Arguments to filter EmailMessageUnaccepteds to delete.
     * @example
     * // Delete a few EmailMessageUnaccepteds
     * const { count } = await prisma.emailMessageUnaccepted.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends EmailMessageUnacceptedDeleteManyArgs>(args?: SelectSubset<T, EmailMessageUnacceptedDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more EmailMessageUnaccepteds.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmailMessageUnacceptedUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many EmailMessageUnaccepteds
     * const emailMessageUnaccepted = await prisma.emailMessageUnaccepted.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends EmailMessageUnacceptedUpdateManyArgs>(args: SelectSubset<T, EmailMessageUnacceptedUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more EmailMessageUnaccepteds and returns the data updated in the database.
     * @param {EmailMessageUnacceptedUpdateManyAndReturnArgs} args - Arguments to update many EmailMessageUnaccepteds.
     * @example
     * // Update many EmailMessageUnaccepteds
     * const emailMessageUnaccepted = await prisma.emailMessageUnaccepted.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more EmailMessageUnaccepteds and only return the `id`
     * const emailMessageUnacceptedWithIdOnly = await prisma.emailMessageUnaccepted.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    updateManyAndReturn<T extends EmailMessageUnacceptedUpdateManyAndReturnArgs>(args: SelectSubset<T, EmailMessageUnacceptedUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EmailMessageUnacceptedPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one EmailMessageUnaccepted.
     * @param {EmailMessageUnacceptedUpsertArgs} args - Arguments to update or create a EmailMessageUnaccepted.
     * @example
     * // Update or create a EmailMessageUnaccepted
     * const emailMessageUnaccepted = await prisma.emailMessageUnaccepted.upsert({
     *   create: {
     *     // ... data to create a EmailMessageUnaccepted
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the EmailMessageUnaccepted we want to update
     *   }
     * })
     */
    upsert<T extends EmailMessageUnacceptedUpsertArgs>(args: SelectSubset<T, EmailMessageUnacceptedUpsertArgs<ExtArgs>>): Prisma__EmailMessageUnacceptedClient<$Result.GetResult<Prisma.$EmailMessageUnacceptedPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of EmailMessageUnaccepteds.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmailMessageUnacceptedCountArgs} args - Arguments to filter EmailMessageUnaccepteds to count.
     * @example
     * // Count the number of EmailMessageUnaccepteds
     * const count = await prisma.emailMessageUnaccepted.count({
     *   where: {
     *     // ... the filter for the EmailMessageUnaccepteds we want to count
     *   }
     * })
    **/
    count<T extends EmailMessageUnacceptedCountArgs>(
      args?: Subset<T, EmailMessageUnacceptedCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], EmailMessageUnacceptedCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a EmailMessageUnaccepted.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmailMessageUnacceptedAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends EmailMessageUnacceptedAggregateArgs>(args: Subset<T, EmailMessageUnacceptedAggregateArgs>): Prisma.PrismaPromise<GetEmailMessageUnacceptedAggregateType<T>>

    /**
     * Group by EmailMessageUnaccepted.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmailMessageUnacceptedGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     *
    **/
    groupBy<
      T extends EmailMessageUnacceptedGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: EmailMessageUnacceptedGroupByArgs['orderBy'] }
        : { orderBy?: EmailMessageUnacceptedGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, EmailMessageUnacceptedGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetEmailMessageUnacceptedGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the EmailMessageUnaccepted model
   */
  readonly fields: EmailMessageUnacceptedFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for EmailMessageUnaccepted.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__EmailMessageUnacceptedClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the EmailMessageUnaccepted model
   */
  interface EmailMessageUnacceptedFieldRefs {
    readonly id: FieldRef<"EmailMessageUnaccepted", 'String'>
    readonly disposition: FieldRef<"EmailMessageUnaccepted", 'EmailMessageUnacceptedDisposition'>
    readonly summary: FieldRef<"EmailMessageUnaccepted", 'String'>
    readonly body: FieldRef<"EmailMessageUnaccepted", 'String'>
    readonly fromAddress: FieldRef<"EmailMessageUnaccepted", 'String'>
    readonly to: FieldRef<"EmailMessageUnaccepted", 'String[]'>
    readonly reason: FieldRef<"EmailMessageUnaccepted", 'String'>
    readonly identifier: FieldRef<"EmailMessageUnaccepted", 'String'>
    readonly receivedAt: FieldRef<"EmailMessageUnaccepted", 'DateTime'>
  }


  // Custom InputTypes
  /**
   * EmailMessageUnaccepted findUnique
   */
  export type EmailMessageUnacceptedFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmailMessageUnaccepted
     */
    select?: EmailMessageUnacceptedSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmailMessageUnaccepted
     */
    omit?: EmailMessageUnacceptedOmit<ExtArgs> | null
    /**
     * Filter, which EmailMessageUnaccepted to fetch.
     */
    where: EmailMessageUnacceptedWhereUniqueInput
  }

  /**
   * EmailMessageUnaccepted findUniqueOrThrow
   */
  export type EmailMessageUnacceptedFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmailMessageUnaccepted
     */
    select?: EmailMessageUnacceptedSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmailMessageUnaccepted
     */
    omit?: EmailMessageUnacceptedOmit<ExtArgs> | null
    /**
     * Filter, which EmailMessageUnaccepted to fetch.
     */
    where: EmailMessageUnacceptedWhereUniqueInput
  }

  /**
   * EmailMessageUnaccepted findFirst
   */
  export type EmailMessageUnacceptedFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmailMessageUnaccepted
     */
    select?: EmailMessageUnacceptedSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmailMessageUnaccepted
     */
    omit?: EmailMessageUnacceptedOmit<ExtArgs> | null
    /**
     * Filter, which EmailMessageUnaccepted to fetch.
     */
    where?: EmailMessageUnacceptedWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of EmailMessageUnaccepteds to fetch.
     */
    orderBy?: EmailMessageUnacceptedOrderByWithRelationInput | EmailMessageUnacceptedOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for EmailMessageUnaccepteds.
     */
    cursor?: EmailMessageUnacceptedWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` EmailMessageUnaccepteds from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` EmailMessageUnaccepteds.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of EmailMessageUnaccepteds.
     */
    distinct?: EmailMessageUnacceptedScalarFieldEnum | EmailMessageUnacceptedScalarFieldEnum[]
  }

  /**
   * EmailMessageUnaccepted findFirstOrThrow
   */
  export type EmailMessageUnacceptedFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmailMessageUnaccepted
     */
    select?: EmailMessageUnacceptedSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmailMessageUnaccepted
     */
    omit?: EmailMessageUnacceptedOmit<ExtArgs> | null
    /**
     * Filter, which EmailMessageUnaccepted to fetch.
     */
    where?: EmailMessageUnacceptedWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of EmailMessageUnaccepteds to fetch.
     */
    orderBy?: EmailMessageUnacceptedOrderByWithRelationInput | EmailMessageUnacceptedOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for EmailMessageUnaccepteds.
     */
    cursor?: EmailMessageUnacceptedWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` EmailMessageUnaccepteds from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` EmailMessageUnaccepteds.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of EmailMessageUnaccepteds.
     */
    distinct?: EmailMessageUnacceptedScalarFieldEnum | EmailMessageUnacceptedScalarFieldEnum[]
  }

  /**
   * EmailMessageUnaccepted findMany
   */
  export type EmailMessageUnacceptedFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmailMessageUnaccepted
     */
    select?: EmailMessageUnacceptedSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmailMessageUnaccepted
     */
    omit?: EmailMessageUnacceptedOmit<ExtArgs> | null
    /**
     * Filter, which EmailMessageUnaccepteds to fetch.
     */
    where?: EmailMessageUnacceptedWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of EmailMessageUnaccepteds to fetch.
     */
    orderBy?: EmailMessageUnacceptedOrderByWithRelationInput | EmailMessageUnacceptedOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing EmailMessageUnaccepteds.
     */
    cursor?: EmailMessageUnacceptedWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` EmailMessageUnaccepteds from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` EmailMessageUnaccepteds.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of EmailMessageUnaccepteds.
     */
    distinct?: EmailMessageUnacceptedScalarFieldEnum | EmailMessageUnacceptedScalarFieldEnum[]
  }

  /**
   * EmailMessageUnaccepted create
   */
  export type EmailMessageUnacceptedCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmailMessageUnaccepted
     */
    select?: EmailMessageUnacceptedSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmailMessageUnaccepted
     */
    omit?: EmailMessageUnacceptedOmit<ExtArgs> | null
    /**
     * The data needed to create a EmailMessageUnaccepted.
     */
    data: XOR<EmailMessageUnacceptedCreateInput, EmailMessageUnacceptedUncheckedCreateInput>
  }

  /**
   * EmailMessageUnaccepted createMany
   */
  export type EmailMessageUnacceptedCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many EmailMessageUnaccepteds.
     */
    data: EmailMessageUnacceptedCreateManyInput | EmailMessageUnacceptedCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * EmailMessageUnaccepted createManyAndReturn
   */
  export type EmailMessageUnacceptedCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmailMessageUnaccepted
     */
    select?: EmailMessageUnacceptedSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the EmailMessageUnaccepted
     */
    omit?: EmailMessageUnacceptedOmit<ExtArgs> | null
    /**
     * The data used to create many EmailMessageUnaccepteds.
     */
    data: EmailMessageUnacceptedCreateManyInput | EmailMessageUnacceptedCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * EmailMessageUnaccepted update
   */
  export type EmailMessageUnacceptedUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmailMessageUnaccepted
     */
    select?: EmailMessageUnacceptedSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmailMessageUnaccepted
     */
    omit?: EmailMessageUnacceptedOmit<ExtArgs> | null
    /**
     * The data needed to update a EmailMessageUnaccepted.
     */
    data: XOR<EmailMessageUnacceptedUpdateInput, EmailMessageUnacceptedUncheckedUpdateInput>
    /**
     * Choose, which EmailMessageUnaccepted to update.
     */
    where: EmailMessageUnacceptedWhereUniqueInput
  }

  /**
   * EmailMessageUnaccepted updateMany
   */
  export type EmailMessageUnacceptedUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update EmailMessageUnaccepteds.
     */
    data: XOR<EmailMessageUnacceptedUpdateManyMutationInput, EmailMessageUnacceptedUncheckedUpdateManyInput>
    /**
     * Filter which EmailMessageUnaccepteds to update
     */
    where?: EmailMessageUnacceptedWhereInput
    /**
     * Limit how many EmailMessageUnaccepteds to update.
     */
    limit?: number
  }

  /**
   * EmailMessageUnaccepted updateManyAndReturn
   */
  export type EmailMessageUnacceptedUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmailMessageUnaccepted
     */
    select?: EmailMessageUnacceptedSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the EmailMessageUnaccepted
     */
    omit?: EmailMessageUnacceptedOmit<ExtArgs> | null
    /**
     * The data used to update EmailMessageUnaccepteds.
     */
    data: XOR<EmailMessageUnacceptedUpdateManyMutationInput, EmailMessageUnacceptedUncheckedUpdateManyInput>
    /**
     * Filter which EmailMessageUnaccepteds to update
     */
    where?: EmailMessageUnacceptedWhereInput
    /**
     * Limit how many EmailMessageUnaccepteds to update.
     */
    limit?: number
  }

  /**
   * EmailMessageUnaccepted upsert
   */
  export type EmailMessageUnacceptedUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmailMessageUnaccepted
     */
    select?: EmailMessageUnacceptedSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmailMessageUnaccepted
     */
    omit?: EmailMessageUnacceptedOmit<ExtArgs> | null
    /**
     * The filter to search for the EmailMessageUnaccepted to update in case it exists.
     */
    where: EmailMessageUnacceptedWhereUniqueInput
    /**
     * In case the EmailMessageUnaccepted found by the `where` argument doesn't exist, create a new EmailMessageUnaccepted with this data.
     */
    create: XOR<EmailMessageUnacceptedCreateInput, EmailMessageUnacceptedUncheckedCreateInput>
    /**
     * In case the EmailMessageUnaccepted was found with the provided `where` argument, update it with this data.
     */
    update: XOR<EmailMessageUnacceptedUpdateInput, EmailMessageUnacceptedUncheckedUpdateInput>
  }

  /**
   * EmailMessageUnaccepted delete
   */
  export type EmailMessageUnacceptedDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmailMessageUnaccepted
     */
    select?: EmailMessageUnacceptedSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmailMessageUnaccepted
     */
    omit?: EmailMessageUnacceptedOmit<ExtArgs> | null
    /**
     * Filter which EmailMessageUnaccepted to delete.
     */
    where: EmailMessageUnacceptedWhereUniqueInput
  }

  /**
   * EmailMessageUnaccepted deleteMany
   */
  export type EmailMessageUnacceptedDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which EmailMessageUnaccepteds to delete
     */
    where?: EmailMessageUnacceptedWhereInput
    /**
     * Limit how many EmailMessageUnaccepteds to delete.
     */
    limit?: number
  }

  /**
   * EmailMessageUnaccepted without action
   */
  export type EmailMessageUnacceptedDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmailMessageUnaccepted
     */
    select?: EmailMessageUnacceptedSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmailMessageUnaccepted
     */
    omit?: EmailMessageUnacceptedOmit<ExtArgs> | null
  }


  /**
   * Model Mailbox
   */

  export type AggregateMailbox = {
    _count: MailboxCountAggregateOutputType | null
    _min: MailboxMinAggregateOutputType | null
    _max: MailboxMaxAggregateOutputType | null
  }

  export type MailboxMinAggregateOutputType = {
    id: string | null
    email: string | null
    createdOn: Date | null
    lastChecked: Date | null
  }

  export type MailboxMaxAggregateOutputType = {
    id: string | null
    email: string | null
    createdOn: Date | null
    lastChecked: Date | null
  }

  export type MailboxCountAggregateOutputType = {
    id: number
    email: number
    createdOn: number
    lastChecked: number
    _all: number
  }


  export type MailboxMinAggregateInputType = {
    id?: true
    email?: true
    createdOn?: true
    lastChecked?: true
  }

  export type MailboxMaxAggregateInputType = {
    id?: true
    email?: true
    createdOn?: true
    lastChecked?: true
  }

  export type MailboxCountAggregateInputType = {
    id?: true
    email?: true
    createdOn?: true
    lastChecked?: true
    _all?: true
  }

  export type MailboxAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Mailbox to aggregate.
     */
    where?: MailboxWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Mailboxes to fetch.
     */
    orderBy?: MailboxOrderByWithRelationInput | MailboxOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: MailboxWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Mailboxes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Mailboxes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned Mailboxes
    **/
    _count?: true | MailboxCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: MailboxMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: MailboxMaxAggregateInputType
  }

  export type GetMailboxAggregateType<T extends MailboxAggregateArgs> = {
        [P in keyof T & keyof AggregateMailbox]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateMailbox[P]>
      : GetScalarType<T[P], AggregateMailbox[P]>
  }




  export type MailboxGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MailboxWhereInput
    orderBy?: MailboxOrderByWithAggregationInput | MailboxOrderByWithAggregationInput[]
    by: MailboxScalarFieldEnum[] | MailboxScalarFieldEnum
    having?: MailboxScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: MailboxCountAggregateInputType | true
    _min?: MailboxMinAggregateInputType
    _max?: MailboxMaxAggregateInputType
  }

  export type MailboxGroupByOutputType = {
    id: string
    email: string
    createdOn: Date
    lastChecked: Date | null
    _count: MailboxCountAggregateOutputType | null
    _min: MailboxMinAggregateOutputType | null
    _max: MailboxMaxAggregateOutputType | null
  }

  type GetMailboxGroupByPayload<T extends MailboxGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<MailboxGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof MailboxGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], MailboxGroupByOutputType[P]>
            : GetScalarType<T[P], MailboxGroupByOutputType[P]>
        }
      >
    >


  export type MailboxSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    createdOn?: boolean
    lastChecked?: boolean
    mailBodies?: boolean | Mailbox$mailBodiesArgs<ExtArgs>
    smtpAccounts?: boolean | Mailbox$smtpAccountsArgs<ExtArgs>
    _count?: boolean | MailboxCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["mailbox"]>

  export type MailboxSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    createdOn?: boolean
    lastChecked?: boolean
  }, ExtArgs["result"]["mailbox"]>

  export type MailboxSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    createdOn?: boolean
    lastChecked?: boolean
  }, ExtArgs["result"]["mailbox"]>

  export type MailboxSelectScalar = {
    id?: boolean
    email?: boolean
    createdOn?: boolean
    lastChecked?: boolean
  }

  export type MailboxOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "email" | "createdOn" | "lastChecked", ExtArgs["result"]["mailbox"]>
  export type MailboxInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    mailBodies?: boolean | Mailbox$mailBodiesArgs<ExtArgs>
    smtpAccounts?: boolean | Mailbox$smtpAccountsArgs<ExtArgs>
    _count?: boolean | MailboxCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type MailboxIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type MailboxIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $MailboxPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Mailbox"
    objects: {
      mailBodies: Prisma.$MailBodyPayload<ExtArgs>[]
      smtpAccounts: Prisma.$SmtpAccountPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      email: string
      createdOn: Date
      lastChecked: Date | null
    }, ExtArgs["result"]["mailbox"]>
    composites: {}
  }

  type MailboxGetPayload<S extends boolean | null | undefined | MailboxDefaultArgs> = $Result.GetResult<Prisma.$MailboxPayload, S>

  type MailboxCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<MailboxFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: MailboxCountAggregateInputType | true
    }

  export interface MailboxDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Mailbox'], meta: { name: 'Mailbox' } }
    /**
     * Find zero or one Mailbox that matches the filter.
     * @param {MailboxFindUniqueArgs} args - Arguments to find a Mailbox
     * @example
     * // Get one Mailbox
     * const mailbox = await prisma.mailbox.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MailboxFindUniqueArgs>(args: SelectSubset<T, MailboxFindUniqueArgs<ExtArgs>>): Prisma__MailboxClient<$Result.GetResult<Prisma.$MailboxPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Mailbox that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {MailboxFindUniqueOrThrowArgs} args - Arguments to find a Mailbox
     * @example
     * // Get one Mailbox
     * const mailbox = await prisma.mailbox.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MailboxFindUniqueOrThrowArgs>(args: SelectSubset<T, MailboxFindUniqueOrThrowArgs<ExtArgs>>): Prisma__MailboxClient<$Result.GetResult<Prisma.$MailboxPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Mailbox that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MailboxFindFirstArgs} args - Arguments to find a Mailbox
     * @example
     * // Get one Mailbox
     * const mailbox = await prisma.mailbox.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MailboxFindFirstArgs>(args?: SelectSubset<T, MailboxFindFirstArgs<ExtArgs>>): Prisma__MailboxClient<$Result.GetResult<Prisma.$MailboxPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Mailbox that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MailboxFindFirstOrThrowArgs} args - Arguments to find a Mailbox
     * @example
     * // Get one Mailbox
     * const mailbox = await prisma.mailbox.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MailboxFindFirstOrThrowArgs>(args?: SelectSubset<T, MailboxFindFirstOrThrowArgs<ExtArgs>>): Prisma__MailboxClient<$Result.GetResult<Prisma.$MailboxPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Mailboxes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MailboxFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Mailboxes
     * const mailboxes = await prisma.mailbox.findMany()
     *
     * // Get first 10 Mailboxes
     * const mailboxes = await prisma.mailbox.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const mailboxWithIdOnly = await prisma.mailbox.findMany({ select: { id: true } })
     *
     */
    findMany<T extends MailboxFindManyArgs>(args?: SelectSubset<T, MailboxFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MailboxPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Mailbox.
     * @param {MailboxCreateArgs} args - Arguments to create a Mailbox.
     * @example
     * // Create one Mailbox
     * const Mailbox = await prisma.mailbox.create({
     *   data: {
     *     // ... data to create a Mailbox
     *   }
     * })
     *
     */
    create<T extends MailboxCreateArgs>(args: SelectSubset<T, MailboxCreateArgs<ExtArgs>>): Prisma__MailboxClient<$Result.GetResult<Prisma.$MailboxPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Mailboxes.
     * @param {MailboxCreateManyArgs} args - Arguments to create many Mailboxes.
     * @example
     * // Create many Mailboxes
     * const mailbox = await prisma.mailbox.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends MailboxCreateManyArgs>(args?: SelectSubset<T, MailboxCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Mailboxes and returns the data saved in the database.
     * @param {MailboxCreateManyAndReturnArgs} args - Arguments to create many Mailboxes.
     * @example
     * // Create many Mailboxes
     * const mailbox = await prisma.mailbox.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Mailboxes and only return the `id`
     * const mailboxWithIdOnly = await prisma.mailbox.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends MailboxCreateManyAndReturnArgs>(args?: SelectSubset<T, MailboxCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MailboxPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Mailbox.
     * @param {MailboxDeleteArgs} args - Arguments to delete one Mailbox.
     * @example
     * // Delete one Mailbox
     * const Mailbox = await prisma.mailbox.delete({
     *   where: {
     *     // ... filter to delete one Mailbox
     *   }
     * })
     *
     */
    delete<T extends MailboxDeleteArgs>(args: SelectSubset<T, MailboxDeleteArgs<ExtArgs>>): Prisma__MailboxClient<$Result.GetResult<Prisma.$MailboxPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Mailbox.
     * @param {MailboxUpdateArgs} args - Arguments to update one Mailbox.
     * @example
     * // Update one Mailbox
     * const mailbox = await prisma.mailbox.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends MailboxUpdateArgs>(args: SelectSubset<T, MailboxUpdateArgs<ExtArgs>>): Prisma__MailboxClient<$Result.GetResult<Prisma.$MailboxPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Mailboxes.
     * @param {MailboxDeleteManyArgs} args - Arguments to filter Mailboxes to delete.
     * @example
     * // Delete a few Mailboxes
     * const { count } = await prisma.mailbox.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends MailboxDeleteManyArgs>(args?: SelectSubset<T, MailboxDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Mailboxes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MailboxUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Mailboxes
     * const mailbox = await prisma.mailbox.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends MailboxUpdateManyArgs>(args: SelectSubset<T, MailboxUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Mailboxes and returns the data updated in the database.
     * @param {MailboxUpdateManyAndReturnArgs} args - Arguments to update many Mailboxes.
     * @example
     * // Update many Mailboxes
     * const mailbox = await prisma.mailbox.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Mailboxes and only return the `id`
     * const mailboxWithIdOnly = await prisma.mailbox.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    updateManyAndReturn<T extends MailboxUpdateManyAndReturnArgs>(args: SelectSubset<T, MailboxUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MailboxPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Mailbox.
     * @param {MailboxUpsertArgs} args - Arguments to update or create a Mailbox.
     * @example
     * // Update or create a Mailbox
     * const mailbox = await prisma.mailbox.upsert({
     *   create: {
     *     // ... data to create a Mailbox
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Mailbox we want to update
     *   }
     * })
     */
    upsert<T extends MailboxUpsertArgs>(args: SelectSubset<T, MailboxUpsertArgs<ExtArgs>>): Prisma__MailboxClient<$Result.GetResult<Prisma.$MailboxPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Mailboxes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MailboxCountArgs} args - Arguments to filter Mailboxes to count.
     * @example
     * // Count the number of Mailboxes
     * const count = await prisma.mailbox.count({
     *   where: {
     *     // ... the filter for the Mailboxes we want to count
     *   }
     * })
    **/
    count<T extends MailboxCountArgs>(
      args?: Subset<T, MailboxCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], MailboxCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Mailbox.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MailboxAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends MailboxAggregateArgs>(args: Subset<T, MailboxAggregateArgs>): Prisma.PrismaPromise<GetMailboxAggregateType<T>>

    /**
     * Group by Mailbox.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MailboxGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     *
    **/
    groupBy<
      T extends MailboxGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: MailboxGroupByArgs['orderBy'] }
        : { orderBy?: MailboxGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, MailboxGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMailboxGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Mailbox model
   */
  readonly fields: MailboxFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Mailbox.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__MailboxClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    mailBodies<T extends Mailbox$mailBodiesArgs<ExtArgs> = {}>(args?: Subset<T, Mailbox$mailBodiesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MailBodyPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    smtpAccounts<T extends Mailbox$smtpAccountsArgs<ExtArgs> = {}>(args?: Subset<T, Mailbox$smtpAccountsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SmtpAccountPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Mailbox model
   */
  interface MailboxFieldRefs {
    readonly id: FieldRef<"Mailbox", 'String'>
    readonly email: FieldRef<"Mailbox", 'String'>
    readonly createdOn: FieldRef<"Mailbox", 'DateTime'>
    readonly lastChecked: FieldRef<"Mailbox", 'DateTime'>
  }


  // Custom InputTypes
  /**
   * Mailbox findUnique
   */
  export type MailboxFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mailbox
     */
    select?: MailboxSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Mailbox
     */
    omit?: MailboxOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MailboxInclude<ExtArgs> | null
    /**
     * Filter, which Mailbox to fetch.
     */
    where: MailboxWhereUniqueInput
  }

  /**
   * Mailbox findUniqueOrThrow
   */
  export type MailboxFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mailbox
     */
    select?: MailboxSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Mailbox
     */
    omit?: MailboxOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MailboxInclude<ExtArgs> | null
    /**
     * Filter, which Mailbox to fetch.
     */
    where: MailboxWhereUniqueInput
  }

  /**
   * Mailbox findFirst
   */
  export type MailboxFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mailbox
     */
    select?: MailboxSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Mailbox
     */
    omit?: MailboxOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MailboxInclude<ExtArgs> | null
    /**
     * Filter, which Mailbox to fetch.
     */
    where?: MailboxWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Mailboxes to fetch.
     */
    orderBy?: MailboxOrderByWithRelationInput | MailboxOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Mailboxes.
     */
    cursor?: MailboxWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Mailboxes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Mailboxes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Mailboxes.
     */
    distinct?: MailboxScalarFieldEnum | MailboxScalarFieldEnum[]
  }

  /**
   * Mailbox findFirstOrThrow
   */
  export type MailboxFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mailbox
     */
    select?: MailboxSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Mailbox
     */
    omit?: MailboxOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MailboxInclude<ExtArgs> | null
    /**
     * Filter, which Mailbox to fetch.
     */
    where?: MailboxWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Mailboxes to fetch.
     */
    orderBy?: MailboxOrderByWithRelationInput | MailboxOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Mailboxes.
     */
    cursor?: MailboxWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Mailboxes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Mailboxes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Mailboxes.
     */
    distinct?: MailboxScalarFieldEnum | MailboxScalarFieldEnum[]
  }

  /**
   * Mailbox findMany
   */
  export type MailboxFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mailbox
     */
    select?: MailboxSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Mailbox
     */
    omit?: MailboxOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MailboxInclude<ExtArgs> | null
    /**
     * Filter, which Mailboxes to fetch.
     */
    where?: MailboxWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Mailboxes to fetch.
     */
    orderBy?: MailboxOrderByWithRelationInput | MailboxOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing Mailboxes.
     */
    cursor?: MailboxWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Mailboxes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Mailboxes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Mailboxes.
     */
    distinct?: MailboxScalarFieldEnum | MailboxScalarFieldEnum[]
  }

  /**
   * Mailbox create
   */
  export type MailboxCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mailbox
     */
    select?: MailboxSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Mailbox
     */
    omit?: MailboxOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MailboxInclude<ExtArgs> | null
    /**
     * The data needed to create a Mailbox.
     */
    data: XOR<MailboxCreateInput, MailboxUncheckedCreateInput>
  }

  /**
   * Mailbox createMany
   */
  export type MailboxCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Mailboxes.
     */
    data: MailboxCreateManyInput | MailboxCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Mailbox createManyAndReturn
   */
  export type MailboxCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mailbox
     */
    select?: MailboxSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Mailbox
     */
    omit?: MailboxOmit<ExtArgs> | null
    /**
     * The data used to create many Mailboxes.
     */
    data: MailboxCreateManyInput | MailboxCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Mailbox update
   */
  export type MailboxUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mailbox
     */
    select?: MailboxSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Mailbox
     */
    omit?: MailboxOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MailboxInclude<ExtArgs> | null
    /**
     * The data needed to update a Mailbox.
     */
    data: XOR<MailboxUpdateInput, MailboxUncheckedUpdateInput>
    /**
     * Choose, which Mailbox to update.
     */
    where: MailboxWhereUniqueInput
  }

  /**
   * Mailbox updateMany
   */
  export type MailboxUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Mailboxes.
     */
    data: XOR<MailboxUpdateManyMutationInput, MailboxUncheckedUpdateManyInput>
    /**
     * Filter which Mailboxes to update
     */
    where?: MailboxWhereInput
    /**
     * Limit how many Mailboxes to update.
     */
    limit?: number
  }

  /**
   * Mailbox updateManyAndReturn
   */
  export type MailboxUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mailbox
     */
    select?: MailboxSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Mailbox
     */
    omit?: MailboxOmit<ExtArgs> | null
    /**
     * The data used to update Mailboxes.
     */
    data: XOR<MailboxUpdateManyMutationInput, MailboxUncheckedUpdateManyInput>
    /**
     * Filter which Mailboxes to update
     */
    where?: MailboxWhereInput
    /**
     * Limit how many Mailboxes to update.
     */
    limit?: number
  }

  /**
   * Mailbox upsert
   */
  export type MailboxUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mailbox
     */
    select?: MailboxSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Mailbox
     */
    omit?: MailboxOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MailboxInclude<ExtArgs> | null
    /**
     * The filter to search for the Mailbox to update in case it exists.
     */
    where: MailboxWhereUniqueInput
    /**
     * In case the Mailbox found by the `where` argument doesn't exist, create a new Mailbox with this data.
     */
    create: XOR<MailboxCreateInput, MailboxUncheckedCreateInput>
    /**
     * In case the Mailbox was found with the provided `where` argument, update it with this data.
     */
    update: XOR<MailboxUpdateInput, MailboxUncheckedUpdateInput>
  }

  /**
   * Mailbox delete
   */
  export type MailboxDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mailbox
     */
    select?: MailboxSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Mailbox
     */
    omit?: MailboxOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MailboxInclude<ExtArgs> | null
    /**
     * Filter which Mailbox to delete.
     */
    where: MailboxWhereUniqueInput
  }

  /**
   * Mailbox deleteMany
   */
  export type MailboxDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Mailboxes to delete
     */
    where?: MailboxWhereInput
    /**
     * Limit how many Mailboxes to delete.
     */
    limit?: number
  }

  /**
   * Mailbox.mailBodies
   */
  export type Mailbox$mailBodiesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailBody
     */
    select?: MailBodySelect<ExtArgs> | null
    /**
     * Omit specific fields from the MailBody
     */
    omit?: MailBodyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MailBodyInclude<ExtArgs> | null
    where?: MailBodyWhereInput
    orderBy?: MailBodyOrderByWithRelationInput | MailBodyOrderByWithRelationInput[]
    cursor?: MailBodyWhereUniqueInput
    take?: number
    skip?: number
    distinct?: MailBodyScalarFieldEnum | MailBodyScalarFieldEnum[]
  }

  /**
   * Mailbox.smtpAccounts
   */
  export type Mailbox$smtpAccountsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SmtpAccount
     */
    select?: SmtpAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SmtpAccount
     */
    omit?: SmtpAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SmtpAccountInclude<ExtArgs> | null
    where?: SmtpAccountWhereInput
    orderBy?: SmtpAccountOrderByWithRelationInput | SmtpAccountOrderByWithRelationInput[]
    cursor?: SmtpAccountWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SmtpAccountScalarFieldEnum | SmtpAccountScalarFieldEnum[]
  }

  /**
   * Mailbox without action
   */
  export type MailboxDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mailbox
     */
    select?: MailboxSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Mailbox
     */
    omit?: MailboxOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MailboxInclude<ExtArgs> | null
  }


  /**
   * Model MailBody
   */

  export type AggregateMailBody = {
    _count: MailBodyCountAggregateOutputType | null
    _min: MailBodyMinAggregateOutputType | null
    _max: MailBodyMaxAggregateOutputType | null
  }

  export type MailBodyMinAggregateOutputType = {
    id: string | null
    owner: string | null
    subject: string | null
    body: string | null
    direction: string | null
    folder: string | null
    doneOn: Date | null
    status: string | null
  }

  export type MailBodyMaxAggregateOutputType = {
    id: string | null
    owner: string | null
    subject: string | null
    body: string | null
    direction: string | null
    folder: string | null
    doneOn: Date | null
    status: string | null
  }

  export type MailBodyCountAggregateOutputType = {
    id: number
    owner: number
    subject: number
    body: number
    attachments: number
    direction: number
    folder: number
    tags: number
    doneOn: number
    status: number
    _all: number
  }


  export type MailBodyMinAggregateInputType = {
    id?: true
    owner?: true
    subject?: true
    body?: true
    direction?: true
    folder?: true
    doneOn?: true
    status?: true
  }

  export type MailBodyMaxAggregateInputType = {
    id?: true
    owner?: true
    subject?: true
    body?: true
    direction?: true
    folder?: true
    doneOn?: true
    status?: true
  }

  export type MailBodyCountAggregateInputType = {
    id?: true
    owner?: true
    subject?: true
    body?: true
    attachments?: true
    direction?: true
    folder?: true
    tags?: true
    doneOn?: true
    status?: true
    _all?: true
  }

  export type MailBodyAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which MailBody to aggregate.
     */
    where?: MailBodyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MailBodies to fetch.
     */
    orderBy?: MailBodyOrderByWithRelationInput | MailBodyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: MailBodyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MailBodies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MailBodies.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned MailBodies
    **/
    _count?: true | MailBodyCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: MailBodyMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: MailBodyMaxAggregateInputType
  }

  export type GetMailBodyAggregateType<T extends MailBodyAggregateArgs> = {
        [P in keyof T & keyof AggregateMailBody]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateMailBody[P]>
      : GetScalarType<T[P], AggregateMailBody[P]>
  }




  export type MailBodyGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MailBodyWhereInput
    orderBy?: MailBodyOrderByWithAggregationInput | MailBodyOrderByWithAggregationInput[]
    by: MailBodyScalarFieldEnum[] | MailBodyScalarFieldEnum
    having?: MailBodyScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: MailBodyCountAggregateInputType | true
    _min?: MailBodyMinAggregateInputType
    _max?: MailBodyMaxAggregateInputType
  }

  export type MailBodyGroupByOutputType = {
    id: string
    owner: string
    subject: string
    body: string
    attachments: JsonValue[]
    direction: string
    folder: string
    tags: JsonValue[]
    doneOn: Date | null
    status: string
    _count: MailBodyCountAggregateOutputType | null
    _min: MailBodyMinAggregateOutputType | null
    _max: MailBodyMaxAggregateOutputType | null
  }

  type GetMailBodyGroupByPayload<T extends MailBodyGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<MailBodyGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof MailBodyGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], MailBodyGroupByOutputType[P]>
            : GetScalarType<T[P], MailBodyGroupByOutputType[P]>
        }
      >
    >


  export type MailBodySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    owner?: boolean
    subject?: boolean
    body?: boolean
    attachments?: boolean
    direction?: boolean
    folder?: boolean
    tags?: boolean
    doneOn?: boolean
    status?: boolean
    mailbox?: boolean | MailboxDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["mailBody"]>

  export type MailBodySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    owner?: boolean
    subject?: boolean
    body?: boolean
    attachments?: boolean
    direction?: boolean
    folder?: boolean
    tags?: boolean
    doneOn?: boolean
    status?: boolean
    mailbox?: boolean | MailboxDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["mailBody"]>

  export type MailBodySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    owner?: boolean
    subject?: boolean
    body?: boolean
    attachments?: boolean
    direction?: boolean
    folder?: boolean
    tags?: boolean
    doneOn?: boolean
    status?: boolean
    mailbox?: boolean | MailboxDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["mailBody"]>

  export type MailBodySelectScalar = {
    id?: boolean
    owner?: boolean
    subject?: boolean
    body?: boolean
    attachments?: boolean
    direction?: boolean
    folder?: boolean
    tags?: boolean
    doneOn?: boolean
    status?: boolean
  }

  export type MailBodyOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "owner" | "subject" | "body" | "attachments" | "direction" | "folder" | "tags" | "doneOn" | "status", ExtArgs["result"]["mailBody"]>
  export type MailBodyInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    mailbox?: boolean | MailboxDefaultArgs<ExtArgs>
  }
  export type MailBodyIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    mailbox?: boolean | MailboxDefaultArgs<ExtArgs>
  }
  export type MailBodyIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    mailbox?: boolean | MailboxDefaultArgs<ExtArgs>
  }

  export type $MailBodyPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "MailBody"
    objects: {
      mailbox: Prisma.$MailboxPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      owner: string
      subject: string
      body: string
      attachments: Prisma.JsonValue[]
      direction: string
      folder: string
      tags: Prisma.JsonValue[]
      doneOn: Date | null
      status: string
    }, ExtArgs["result"]["mailBody"]>
    composites: {}
  }

  type MailBodyGetPayload<S extends boolean | null | undefined | MailBodyDefaultArgs> = $Result.GetResult<Prisma.$MailBodyPayload, S>

  type MailBodyCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<MailBodyFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: MailBodyCountAggregateInputType | true
    }

  export interface MailBodyDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['MailBody'], meta: { name: 'MailBody' } }
    /**
     * Find zero or one MailBody that matches the filter.
     * @param {MailBodyFindUniqueArgs} args - Arguments to find a MailBody
     * @example
     * // Get one MailBody
     * const mailBody = await prisma.mailBody.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MailBodyFindUniqueArgs>(args: SelectSubset<T, MailBodyFindUniqueArgs<ExtArgs>>): Prisma__MailBodyClient<$Result.GetResult<Prisma.$MailBodyPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one MailBody that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {MailBodyFindUniqueOrThrowArgs} args - Arguments to find a MailBody
     * @example
     * // Get one MailBody
     * const mailBody = await prisma.mailBody.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MailBodyFindUniqueOrThrowArgs>(args: SelectSubset<T, MailBodyFindUniqueOrThrowArgs<ExtArgs>>): Prisma__MailBodyClient<$Result.GetResult<Prisma.$MailBodyPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first MailBody that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MailBodyFindFirstArgs} args - Arguments to find a MailBody
     * @example
     * // Get one MailBody
     * const mailBody = await prisma.mailBody.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MailBodyFindFirstArgs>(args?: SelectSubset<T, MailBodyFindFirstArgs<ExtArgs>>): Prisma__MailBodyClient<$Result.GetResult<Prisma.$MailBodyPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first MailBody that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MailBodyFindFirstOrThrowArgs} args - Arguments to find a MailBody
     * @example
     * // Get one MailBody
     * const mailBody = await prisma.mailBody.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MailBodyFindFirstOrThrowArgs>(args?: SelectSubset<T, MailBodyFindFirstOrThrowArgs<ExtArgs>>): Prisma__MailBodyClient<$Result.GetResult<Prisma.$MailBodyPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more MailBodies that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MailBodyFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all MailBodies
     * const mailBodies = await prisma.mailBody.findMany()
     *
     * // Get first 10 MailBodies
     * const mailBodies = await prisma.mailBody.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const mailBodyWithIdOnly = await prisma.mailBody.findMany({ select: { id: true } })
     *
     */
    findMany<T extends MailBodyFindManyArgs>(args?: SelectSubset<T, MailBodyFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MailBodyPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a MailBody.
     * @param {MailBodyCreateArgs} args - Arguments to create a MailBody.
     * @example
     * // Create one MailBody
     * const MailBody = await prisma.mailBody.create({
     *   data: {
     *     // ... data to create a MailBody
     *   }
     * })
     *
     */
    create<T extends MailBodyCreateArgs>(args: SelectSubset<T, MailBodyCreateArgs<ExtArgs>>): Prisma__MailBodyClient<$Result.GetResult<Prisma.$MailBodyPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many MailBodies.
     * @param {MailBodyCreateManyArgs} args - Arguments to create many MailBodies.
     * @example
     * // Create many MailBodies
     * const mailBody = await prisma.mailBody.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends MailBodyCreateManyArgs>(args?: SelectSubset<T, MailBodyCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many MailBodies and returns the data saved in the database.
     * @param {MailBodyCreateManyAndReturnArgs} args - Arguments to create many MailBodies.
     * @example
     * // Create many MailBodies
     * const mailBody = await prisma.mailBody.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many MailBodies and only return the `id`
     * const mailBodyWithIdOnly = await prisma.mailBody.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends MailBodyCreateManyAndReturnArgs>(args?: SelectSubset<T, MailBodyCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MailBodyPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a MailBody.
     * @param {MailBodyDeleteArgs} args - Arguments to delete one MailBody.
     * @example
     * // Delete one MailBody
     * const MailBody = await prisma.mailBody.delete({
     *   where: {
     *     // ... filter to delete one MailBody
     *   }
     * })
     *
     */
    delete<T extends MailBodyDeleteArgs>(args: SelectSubset<T, MailBodyDeleteArgs<ExtArgs>>): Prisma__MailBodyClient<$Result.GetResult<Prisma.$MailBodyPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one MailBody.
     * @param {MailBodyUpdateArgs} args - Arguments to update one MailBody.
     * @example
     * // Update one MailBody
     * const mailBody = await prisma.mailBody.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends MailBodyUpdateArgs>(args: SelectSubset<T, MailBodyUpdateArgs<ExtArgs>>): Prisma__MailBodyClient<$Result.GetResult<Prisma.$MailBodyPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more MailBodies.
     * @param {MailBodyDeleteManyArgs} args - Arguments to filter MailBodies to delete.
     * @example
     * // Delete a few MailBodies
     * const { count } = await prisma.mailBody.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends MailBodyDeleteManyArgs>(args?: SelectSubset<T, MailBodyDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more MailBodies.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MailBodyUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many MailBodies
     * const mailBody = await prisma.mailBody.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends MailBodyUpdateManyArgs>(args: SelectSubset<T, MailBodyUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more MailBodies and returns the data updated in the database.
     * @param {MailBodyUpdateManyAndReturnArgs} args - Arguments to update many MailBodies.
     * @example
     * // Update many MailBodies
     * const mailBody = await prisma.mailBody.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more MailBodies and only return the `id`
     * const mailBodyWithIdOnly = await prisma.mailBody.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    updateManyAndReturn<T extends MailBodyUpdateManyAndReturnArgs>(args: SelectSubset<T, MailBodyUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MailBodyPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one MailBody.
     * @param {MailBodyUpsertArgs} args - Arguments to update or create a MailBody.
     * @example
     * // Update or create a MailBody
     * const mailBody = await prisma.mailBody.upsert({
     *   create: {
     *     // ... data to create a MailBody
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the MailBody we want to update
     *   }
     * })
     */
    upsert<T extends MailBodyUpsertArgs>(args: SelectSubset<T, MailBodyUpsertArgs<ExtArgs>>): Prisma__MailBodyClient<$Result.GetResult<Prisma.$MailBodyPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of MailBodies.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MailBodyCountArgs} args - Arguments to filter MailBodies to count.
     * @example
     * // Count the number of MailBodies
     * const count = await prisma.mailBody.count({
     *   where: {
     *     // ... the filter for the MailBodies we want to count
     *   }
     * })
    **/
    count<T extends MailBodyCountArgs>(
      args?: Subset<T, MailBodyCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], MailBodyCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a MailBody.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MailBodyAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends MailBodyAggregateArgs>(args: Subset<T, MailBodyAggregateArgs>): Prisma.PrismaPromise<GetMailBodyAggregateType<T>>

    /**
     * Group by MailBody.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MailBodyGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     *
    **/
    groupBy<
      T extends MailBodyGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: MailBodyGroupByArgs['orderBy'] }
        : { orderBy?: MailBodyGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, MailBodyGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMailBodyGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the MailBody model
   */
  readonly fields: MailBodyFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for MailBody.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__MailBodyClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    mailbox<T extends MailboxDefaultArgs<ExtArgs> = {}>(args?: Subset<T, MailboxDefaultArgs<ExtArgs>>): Prisma__MailboxClient<$Result.GetResult<Prisma.$MailboxPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the MailBody model
   */
  interface MailBodyFieldRefs {
    readonly id: FieldRef<"MailBody", 'String'>
    readonly owner: FieldRef<"MailBody", 'String'>
    readonly subject: FieldRef<"MailBody", 'String'>
    readonly body: FieldRef<"MailBody", 'String'>
    readonly attachments: FieldRef<"MailBody", 'Json[]'>
    readonly direction: FieldRef<"MailBody", 'String'>
    readonly folder: FieldRef<"MailBody", 'String'>
    readonly tags: FieldRef<"MailBody", 'Json[]'>
    readonly doneOn: FieldRef<"MailBody", 'DateTime'>
    readonly status: FieldRef<"MailBody", 'String'>
  }


  // Custom InputTypes
  /**
   * MailBody findUnique
   */
  export type MailBodyFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailBody
     */
    select?: MailBodySelect<ExtArgs> | null
    /**
     * Omit specific fields from the MailBody
     */
    omit?: MailBodyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MailBodyInclude<ExtArgs> | null
    /**
     * Filter, which MailBody to fetch.
     */
    where: MailBodyWhereUniqueInput
  }

  /**
   * MailBody findUniqueOrThrow
   */
  export type MailBodyFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailBody
     */
    select?: MailBodySelect<ExtArgs> | null
    /**
     * Omit specific fields from the MailBody
     */
    omit?: MailBodyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MailBodyInclude<ExtArgs> | null
    /**
     * Filter, which MailBody to fetch.
     */
    where: MailBodyWhereUniqueInput
  }

  /**
   * MailBody findFirst
   */
  export type MailBodyFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailBody
     */
    select?: MailBodySelect<ExtArgs> | null
    /**
     * Omit specific fields from the MailBody
     */
    omit?: MailBodyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MailBodyInclude<ExtArgs> | null
    /**
     * Filter, which MailBody to fetch.
     */
    where?: MailBodyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MailBodies to fetch.
     */
    orderBy?: MailBodyOrderByWithRelationInput | MailBodyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for MailBodies.
     */
    cursor?: MailBodyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MailBodies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MailBodies.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of MailBodies.
     */
    distinct?: MailBodyScalarFieldEnum | MailBodyScalarFieldEnum[]
  }

  /**
   * MailBody findFirstOrThrow
   */
  export type MailBodyFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailBody
     */
    select?: MailBodySelect<ExtArgs> | null
    /**
     * Omit specific fields from the MailBody
     */
    omit?: MailBodyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MailBodyInclude<ExtArgs> | null
    /**
     * Filter, which MailBody to fetch.
     */
    where?: MailBodyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MailBodies to fetch.
     */
    orderBy?: MailBodyOrderByWithRelationInput | MailBodyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for MailBodies.
     */
    cursor?: MailBodyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MailBodies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MailBodies.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of MailBodies.
     */
    distinct?: MailBodyScalarFieldEnum | MailBodyScalarFieldEnum[]
  }

  /**
   * MailBody findMany
   */
  export type MailBodyFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailBody
     */
    select?: MailBodySelect<ExtArgs> | null
    /**
     * Omit specific fields from the MailBody
     */
    omit?: MailBodyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MailBodyInclude<ExtArgs> | null
    /**
     * Filter, which MailBodies to fetch.
     */
    where?: MailBodyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MailBodies to fetch.
     */
    orderBy?: MailBodyOrderByWithRelationInput | MailBodyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing MailBodies.
     */
    cursor?: MailBodyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MailBodies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MailBodies.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of MailBodies.
     */
    distinct?: MailBodyScalarFieldEnum | MailBodyScalarFieldEnum[]
  }

  /**
   * MailBody create
   */
  export type MailBodyCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailBody
     */
    select?: MailBodySelect<ExtArgs> | null
    /**
     * Omit specific fields from the MailBody
     */
    omit?: MailBodyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MailBodyInclude<ExtArgs> | null
    /**
     * The data needed to create a MailBody.
     */
    data: XOR<MailBodyCreateInput, MailBodyUncheckedCreateInput>
  }

  /**
   * MailBody createMany
   */
  export type MailBodyCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many MailBodies.
     */
    data: MailBodyCreateManyInput | MailBodyCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * MailBody createManyAndReturn
   */
  export type MailBodyCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailBody
     */
    select?: MailBodySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the MailBody
     */
    omit?: MailBodyOmit<ExtArgs> | null
    /**
     * The data used to create many MailBodies.
     */
    data: MailBodyCreateManyInput | MailBodyCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MailBodyIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * MailBody update
   */
  export type MailBodyUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailBody
     */
    select?: MailBodySelect<ExtArgs> | null
    /**
     * Omit specific fields from the MailBody
     */
    omit?: MailBodyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MailBodyInclude<ExtArgs> | null
    /**
     * The data needed to update a MailBody.
     */
    data: XOR<MailBodyUpdateInput, MailBodyUncheckedUpdateInput>
    /**
     * Choose, which MailBody to update.
     */
    where: MailBodyWhereUniqueInput
  }

  /**
   * MailBody updateMany
   */
  export type MailBodyUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update MailBodies.
     */
    data: XOR<MailBodyUpdateManyMutationInput, MailBodyUncheckedUpdateManyInput>
    /**
     * Filter which MailBodies to update
     */
    where?: MailBodyWhereInput
    /**
     * Limit how many MailBodies to update.
     */
    limit?: number
  }

  /**
   * MailBody updateManyAndReturn
   */
  export type MailBodyUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailBody
     */
    select?: MailBodySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the MailBody
     */
    omit?: MailBodyOmit<ExtArgs> | null
    /**
     * The data used to update MailBodies.
     */
    data: XOR<MailBodyUpdateManyMutationInput, MailBodyUncheckedUpdateManyInput>
    /**
     * Filter which MailBodies to update
     */
    where?: MailBodyWhereInput
    /**
     * Limit how many MailBodies to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MailBodyIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * MailBody upsert
   */
  export type MailBodyUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailBody
     */
    select?: MailBodySelect<ExtArgs> | null
    /**
     * Omit specific fields from the MailBody
     */
    omit?: MailBodyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MailBodyInclude<ExtArgs> | null
    /**
     * The filter to search for the MailBody to update in case it exists.
     */
    where: MailBodyWhereUniqueInput
    /**
     * In case the MailBody found by the `where` argument doesn't exist, create a new MailBody with this data.
     */
    create: XOR<MailBodyCreateInput, MailBodyUncheckedCreateInput>
    /**
     * In case the MailBody was found with the provided `where` argument, update it with this data.
     */
    update: XOR<MailBodyUpdateInput, MailBodyUncheckedUpdateInput>
  }

  /**
   * MailBody delete
   */
  export type MailBodyDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailBody
     */
    select?: MailBodySelect<ExtArgs> | null
    /**
     * Omit specific fields from the MailBody
     */
    omit?: MailBodyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MailBodyInclude<ExtArgs> | null
    /**
     * Filter which MailBody to delete.
     */
    where: MailBodyWhereUniqueInput
  }

  /**
   * MailBody deleteMany
   */
  export type MailBodyDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which MailBodies to delete
     */
    where?: MailBodyWhereInput
    /**
     * Limit how many MailBodies to delete.
     */
    limit?: number
  }

  /**
   * MailBody without action
   */
  export type MailBodyDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MailBody
     */
    select?: MailBodySelect<ExtArgs> | null
    /**
     * Omit specific fields from the MailBody
     */
    omit?: MailBodyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MailBodyInclude<ExtArgs> | null
  }


  /**
   * Model SmtpAccount
   */

  export type AggregateSmtpAccount = {
    _count: SmtpAccountCountAggregateOutputType | null
    _min: SmtpAccountMinAggregateOutputType | null
    _max: SmtpAccountMaxAggregateOutputType | null
  }

  export type SmtpAccountMinAggregateOutputType = {
    id: string | null
    accountId: string | null
    mailboxId: string | null
    passphrase: string | null
    expiresOn: Date | null
    status: string | null
    createdOn: Date | null
  }

  export type SmtpAccountMaxAggregateOutputType = {
    id: string | null
    accountId: string | null
    mailboxId: string | null
    passphrase: string | null
    expiresOn: Date | null
    status: string | null
    createdOn: Date | null
  }

  export type SmtpAccountCountAggregateOutputType = {
    id: number
    accountId: number
    mailboxId: number
    passphrase: number
    expiresOn: number
    status: number
    createdOn: number
    _all: number
  }


  export type SmtpAccountMinAggregateInputType = {
    id?: true
    accountId?: true
    mailboxId?: true
    passphrase?: true
    expiresOn?: true
    status?: true
    createdOn?: true
  }

  export type SmtpAccountMaxAggregateInputType = {
    id?: true
    accountId?: true
    mailboxId?: true
    passphrase?: true
    expiresOn?: true
    status?: true
    createdOn?: true
  }

  export type SmtpAccountCountAggregateInputType = {
    id?: true
    accountId?: true
    mailboxId?: true
    passphrase?: true
    expiresOn?: true
    status?: true
    createdOn?: true
    _all?: true
  }

  export type SmtpAccountAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SmtpAccount to aggregate.
     */
    where?: SmtpAccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of SmtpAccounts to fetch.
     */
    orderBy?: SmtpAccountOrderByWithRelationInput | SmtpAccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: SmtpAccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` SmtpAccounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` SmtpAccounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned SmtpAccounts
    **/
    _count?: true | SmtpAccountCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: SmtpAccountMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: SmtpAccountMaxAggregateInputType
  }

  export type GetSmtpAccountAggregateType<T extends SmtpAccountAggregateArgs> = {
        [P in keyof T & keyof AggregateSmtpAccount]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSmtpAccount[P]>
      : GetScalarType<T[P], AggregateSmtpAccount[P]>
  }




  export type SmtpAccountGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SmtpAccountWhereInput
    orderBy?: SmtpAccountOrderByWithAggregationInput | SmtpAccountOrderByWithAggregationInput[]
    by: SmtpAccountScalarFieldEnum[] | SmtpAccountScalarFieldEnum
    having?: SmtpAccountScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SmtpAccountCountAggregateInputType | true
    _min?: SmtpAccountMinAggregateInputType
    _max?: SmtpAccountMaxAggregateInputType
  }

  export type SmtpAccountGroupByOutputType = {
    id: string
    accountId: string
    mailboxId: string
    passphrase: string
    expiresOn: Date | null
    status: string
    createdOn: Date
    _count: SmtpAccountCountAggregateOutputType | null
    _min: SmtpAccountMinAggregateOutputType | null
    _max: SmtpAccountMaxAggregateOutputType | null
  }

  type GetSmtpAccountGroupByPayload<T extends SmtpAccountGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SmtpAccountGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SmtpAccountGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SmtpAccountGroupByOutputType[P]>
            : GetScalarType<T[P], SmtpAccountGroupByOutputType[P]>
        }
      >
    >


  export type SmtpAccountSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    accountId?: boolean
    mailboxId?: boolean
    passphrase?: boolean
    expiresOn?: boolean
    status?: boolean
    createdOn?: boolean
    account?: boolean | ConnectedAccountDefaultArgs<ExtArgs>
    mailbox?: boolean | MailboxDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["smtpAccount"]>

  export type SmtpAccountSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    accountId?: boolean
    mailboxId?: boolean
    passphrase?: boolean
    expiresOn?: boolean
    status?: boolean
    createdOn?: boolean
    account?: boolean | ConnectedAccountDefaultArgs<ExtArgs>
    mailbox?: boolean | MailboxDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["smtpAccount"]>

  export type SmtpAccountSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    accountId?: boolean
    mailboxId?: boolean
    passphrase?: boolean
    expiresOn?: boolean
    status?: boolean
    createdOn?: boolean
    account?: boolean | ConnectedAccountDefaultArgs<ExtArgs>
    mailbox?: boolean | MailboxDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["smtpAccount"]>

  export type SmtpAccountSelectScalar = {
    id?: boolean
    accountId?: boolean
    mailboxId?: boolean
    passphrase?: boolean
    expiresOn?: boolean
    status?: boolean
    createdOn?: boolean
  }

  export type SmtpAccountOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "accountId" | "mailboxId" | "passphrase" | "expiresOn" | "status" | "createdOn", ExtArgs["result"]["smtpAccount"]>
  export type SmtpAccountInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    account?: boolean | ConnectedAccountDefaultArgs<ExtArgs>
    mailbox?: boolean | MailboxDefaultArgs<ExtArgs>
  }
  export type SmtpAccountIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    account?: boolean | ConnectedAccountDefaultArgs<ExtArgs>
    mailbox?: boolean | MailboxDefaultArgs<ExtArgs>
  }
  export type SmtpAccountIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    account?: boolean | ConnectedAccountDefaultArgs<ExtArgs>
    mailbox?: boolean | MailboxDefaultArgs<ExtArgs>
  }

  export type $SmtpAccountPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "SmtpAccount"
    objects: {
      account: Prisma.$ConnectedAccountPayload<ExtArgs>
      mailbox: Prisma.$MailboxPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      accountId: string
      mailboxId: string
      passphrase: string
      expiresOn: Date | null
      status: string
      createdOn: Date
    }, ExtArgs["result"]["smtpAccount"]>
    composites: {}
  }

  type SmtpAccountGetPayload<S extends boolean | null | undefined | SmtpAccountDefaultArgs> = $Result.GetResult<Prisma.$SmtpAccountPayload, S>

  type SmtpAccountCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SmtpAccountFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SmtpAccountCountAggregateInputType | true
    }

  export interface SmtpAccountDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['SmtpAccount'], meta: { name: 'SmtpAccount' } }
    /**
     * Find zero or one SmtpAccount that matches the filter.
     * @param {SmtpAccountFindUniqueArgs} args - Arguments to find a SmtpAccount
     * @example
     * // Get one SmtpAccount
     * const smtpAccount = await prisma.smtpAccount.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SmtpAccountFindUniqueArgs>(args: SelectSubset<T, SmtpAccountFindUniqueArgs<ExtArgs>>): Prisma__SmtpAccountClient<$Result.GetResult<Prisma.$SmtpAccountPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one SmtpAccount that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SmtpAccountFindUniqueOrThrowArgs} args - Arguments to find a SmtpAccount
     * @example
     * // Get one SmtpAccount
     * const smtpAccount = await prisma.smtpAccount.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SmtpAccountFindUniqueOrThrowArgs>(args: SelectSubset<T, SmtpAccountFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SmtpAccountClient<$Result.GetResult<Prisma.$SmtpAccountPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SmtpAccount that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SmtpAccountFindFirstArgs} args - Arguments to find a SmtpAccount
     * @example
     * // Get one SmtpAccount
     * const smtpAccount = await prisma.smtpAccount.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SmtpAccountFindFirstArgs>(args?: SelectSubset<T, SmtpAccountFindFirstArgs<ExtArgs>>): Prisma__SmtpAccountClient<$Result.GetResult<Prisma.$SmtpAccountPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SmtpAccount that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SmtpAccountFindFirstOrThrowArgs} args - Arguments to find a SmtpAccount
     * @example
     * // Get one SmtpAccount
     * const smtpAccount = await prisma.smtpAccount.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SmtpAccountFindFirstOrThrowArgs>(args?: SelectSubset<T, SmtpAccountFindFirstOrThrowArgs<ExtArgs>>): Prisma__SmtpAccountClient<$Result.GetResult<Prisma.$SmtpAccountPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more SmtpAccounts that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SmtpAccountFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all SmtpAccounts
     * const smtpAccounts = await prisma.smtpAccount.findMany()
     *
     * // Get first 10 SmtpAccounts
     * const smtpAccounts = await prisma.smtpAccount.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const smtpAccountWithIdOnly = await prisma.smtpAccount.findMany({ select: { id: true } })
     *
     */
    findMany<T extends SmtpAccountFindManyArgs>(args?: SelectSubset<T, SmtpAccountFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SmtpAccountPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a SmtpAccount.
     * @param {SmtpAccountCreateArgs} args - Arguments to create a SmtpAccount.
     * @example
     * // Create one SmtpAccount
     * const SmtpAccount = await prisma.smtpAccount.create({
     *   data: {
     *     // ... data to create a SmtpAccount
     *   }
     * })
     *
     */
    create<T extends SmtpAccountCreateArgs>(args: SelectSubset<T, SmtpAccountCreateArgs<ExtArgs>>): Prisma__SmtpAccountClient<$Result.GetResult<Prisma.$SmtpAccountPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many SmtpAccounts.
     * @param {SmtpAccountCreateManyArgs} args - Arguments to create many SmtpAccounts.
     * @example
     * // Create many SmtpAccounts
     * const smtpAccount = await prisma.smtpAccount.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends SmtpAccountCreateManyArgs>(args?: SelectSubset<T, SmtpAccountCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many SmtpAccounts and returns the data saved in the database.
     * @param {SmtpAccountCreateManyAndReturnArgs} args - Arguments to create many SmtpAccounts.
     * @example
     * // Create many SmtpAccounts
     * const smtpAccount = await prisma.smtpAccount.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many SmtpAccounts and only return the `id`
     * const smtpAccountWithIdOnly = await prisma.smtpAccount.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends SmtpAccountCreateManyAndReturnArgs>(args?: SelectSubset<T, SmtpAccountCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SmtpAccountPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a SmtpAccount.
     * @param {SmtpAccountDeleteArgs} args - Arguments to delete one SmtpAccount.
     * @example
     * // Delete one SmtpAccount
     * const SmtpAccount = await prisma.smtpAccount.delete({
     *   where: {
     *     // ... filter to delete one SmtpAccount
     *   }
     * })
     *
     */
    delete<T extends SmtpAccountDeleteArgs>(args: SelectSubset<T, SmtpAccountDeleteArgs<ExtArgs>>): Prisma__SmtpAccountClient<$Result.GetResult<Prisma.$SmtpAccountPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one SmtpAccount.
     * @param {SmtpAccountUpdateArgs} args - Arguments to update one SmtpAccount.
     * @example
     * // Update one SmtpAccount
     * const smtpAccount = await prisma.smtpAccount.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends SmtpAccountUpdateArgs>(args: SelectSubset<T, SmtpAccountUpdateArgs<ExtArgs>>): Prisma__SmtpAccountClient<$Result.GetResult<Prisma.$SmtpAccountPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more SmtpAccounts.
     * @param {SmtpAccountDeleteManyArgs} args - Arguments to filter SmtpAccounts to delete.
     * @example
     * // Delete a few SmtpAccounts
     * const { count } = await prisma.smtpAccount.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends SmtpAccountDeleteManyArgs>(args?: SelectSubset<T, SmtpAccountDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SmtpAccounts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SmtpAccountUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many SmtpAccounts
     * const smtpAccount = await prisma.smtpAccount.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends SmtpAccountUpdateManyArgs>(args: SelectSubset<T, SmtpAccountUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SmtpAccounts and returns the data updated in the database.
     * @param {SmtpAccountUpdateManyAndReturnArgs} args - Arguments to update many SmtpAccounts.
     * @example
     * // Update many SmtpAccounts
     * const smtpAccount = await prisma.smtpAccount.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more SmtpAccounts and only return the `id`
     * const smtpAccountWithIdOnly = await prisma.smtpAccount.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    updateManyAndReturn<T extends SmtpAccountUpdateManyAndReturnArgs>(args: SelectSubset<T, SmtpAccountUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SmtpAccountPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one SmtpAccount.
     * @param {SmtpAccountUpsertArgs} args - Arguments to update or create a SmtpAccount.
     * @example
     * // Update or create a SmtpAccount
     * const smtpAccount = await prisma.smtpAccount.upsert({
     *   create: {
     *     // ... data to create a SmtpAccount
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the SmtpAccount we want to update
     *   }
     * })
     */
    upsert<T extends SmtpAccountUpsertArgs>(args: SelectSubset<T, SmtpAccountUpsertArgs<ExtArgs>>): Prisma__SmtpAccountClient<$Result.GetResult<Prisma.$SmtpAccountPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of SmtpAccounts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SmtpAccountCountArgs} args - Arguments to filter SmtpAccounts to count.
     * @example
     * // Count the number of SmtpAccounts
     * const count = await prisma.smtpAccount.count({
     *   where: {
     *     // ... the filter for the SmtpAccounts we want to count
     *   }
     * })
    **/
    count<T extends SmtpAccountCountArgs>(
      args?: Subset<T, SmtpAccountCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SmtpAccountCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a SmtpAccount.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SmtpAccountAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SmtpAccountAggregateArgs>(args: Subset<T, SmtpAccountAggregateArgs>): Prisma.PrismaPromise<GetSmtpAccountAggregateType<T>>

    /**
     * Group by SmtpAccount.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SmtpAccountGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     *
    **/
    groupBy<
      T extends SmtpAccountGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SmtpAccountGroupByArgs['orderBy'] }
        : { orderBy?: SmtpAccountGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, SmtpAccountGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSmtpAccountGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the SmtpAccount model
   */
  readonly fields: SmtpAccountFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for SmtpAccount.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SmtpAccountClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    account<T extends ConnectedAccountDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ConnectedAccountDefaultArgs<ExtArgs>>): Prisma__ConnectedAccountClient<$Result.GetResult<Prisma.$ConnectedAccountPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    mailbox<T extends MailboxDefaultArgs<ExtArgs> = {}>(args?: Subset<T, MailboxDefaultArgs<ExtArgs>>): Prisma__MailboxClient<$Result.GetResult<Prisma.$MailboxPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the SmtpAccount model
   */
  interface SmtpAccountFieldRefs {
    readonly id: FieldRef<"SmtpAccount", 'String'>
    readonly accountId: FieldRef<"SmtpAccount", 'String'>
    readonly mailboxId: FieldRef<"SmtpAccount", 'String'>
    readonly passphrase: FieldRef<"SmtpAccount", 'String'>
    readonly expiresOn: FieldRef<"SmtpAccount", 'DateTime'>
    readonly status: FieldRef<"SmtpAccount", 'String'>
    readonly createdOn: FieldRef<"SmtpAccount", 'DateTime'>
  }


  // Custom InputTypes
  /**
   * SmtpAccount findUnique
   */
  export type SmtpAccountFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SmtpAccount
     */
    select?: SmtpAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SmtpAccount
     */
    omit?: SmtpAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SmtpAccountInclude<ExtArgs> | null
    /**
     * Filter, which SmtpAccount to fetch.
     */
    where: SmtpAccountWhereUniqueInput
  }

  /**
   * SmtpAccount findUniqueOrThrow
   */
  export type SmtpAccountFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SmtpAccount
     */
    select?: SmtpAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SmtpAccount
     */
    omit?: SmtpAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SmtpAccountInclude<ExtArgs> | null
    /**
     * Filter, which SmtpAccount to fetch.
     */
    where: SmtpAccountWhereUniqueInput
  }

  /**
   * SmtpAccount findFirst
   */
  export type SmtpAccountFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SmtpAccount
     */
    select?: SmtpAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SmtpAccount
     */
    omit?: SmtpAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SmtpAccountInclude<ExtArgs> | null
    /**
     * Filter, which SmtpAccount to fetch.
     */
    where?: SmtpAccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of SmtpAccounts to fetch.
     */
    orderBy?: SmtpAccountOrderByWithRelationInput | SmtpAccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for SmtpAccounts.
     */
    cursor?: SmtpAccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` SmtpAccounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` SmtpAccounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of SmtpAccounts.
     */
    distinct?: SmtpAccountScalarFieldEnum | SmtpAccountScalarFieldEnum[]
  }

  /**
   * SmtpAccount findFirstOrThrow
   */
  export type SmtpAccountFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SmtpAccount
     */
    select?: SmtpAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SmtpAccount
     */
    omit?: SmtpAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SmtpAccountInclude<ExtArgs> | null
    /**
     * Filter, which SmtpAccount to fetch.
     */
    where?: SmtpAccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of SmtpAccounts to fetch.
     */
    orderBy?: SmtpAccountOrderByWithRelationInput | SmtpAccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for SmtpAccounts.
     */
    cursor?: SmtpAccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` SmtpAccounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` SmtpAccounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of SmtpAccounts.
     */
    distinct?: SmtpAccountScalarFieldEnum | SmtpAccountScalarFieldEnum[]
  }

  /**
   * SmtpAccount findMany
   */
  export type SmtpAccountFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SmtpAccount
     */
    select?: SmtpAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SmtpAccount
     */
    omit?: SmtpAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SmtpAccountInclude<ExtArgs> | null
    /**
     * Filter, which SmtpAccounts to fetch.
     */
    where?: SmtpAccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of SmtpAccounts to fetch.
     */
    orderBy?: SmtpAccountOrderByWithRelationInput | SmtpAccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing SmtpAccounts.
     */
    cursor?: SmtpAccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` SmtpAccounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` SmtpAccounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of SmtpAccounts.
     */
    distinct?: SmtpAccountScalarFieldEnum | SmtpAccountScalarFieldEnum[]
  }

  /**
   * SmtpAccount create
   */
  export type SmtpAccountCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SmtpAccount
     */
    select?: SmtpAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SmtpAccount
     */
    omit?: SmtpAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SmtpAccountInclude<ExtArgs> | null
    /**
     * The data needed to create a SmtpAccount.
     */
    data: XOR<SmtpAccountCreateInput, SmtpAccountUncheckedCreateInput>
  }

  /**
   * SmtpAccount createMany
   */
  export type SmtpAccountCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many SmtpAccounts.
     */
    data: SmtpAccountCreateManyInput | SmtpAccountCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * SmtpAccount createManyAndReturn
   */
  export type SmtpAccountCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SmtpAccount
     */
    select?: SmtpAccountSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SmtpAccount
     */
    omit?: SmtpAccountOmit<ExtArgs> | null
    /**
     * The data used to create many SmtpAccounts.
     */
    data: SmtpAccountCreateManyInput | SmtpAccountCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SmtpAccountIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * SmtpAccount update
   */
  export type SmtpAccountUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SmtpAccount
     */
    select?: SmtpAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SmtpAccount
     */
    omit?: SmtpAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SmtpAccountInclude<ExtArgs> | null
    /**
     * The data needed to update a SmtpAccount.
     */
    data: XOR<SmtpAccountUpdateInput, SmtpAccountUncheckedUpdateInput>
    /**
     * Choose, which SmtpAccount to update.
     */
    where: SmtpAccountWhereUniqueInput
  }

  /**
   * SmtpAccount updateMany
   */
  export type SmtpAccountUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update SmtpAccounts.
     */
    data: XOR<SmtpAccountUpdateManyMutationInput, SmtpAccountUncheckedUpdateManyInput>
    /**
     * Filter which SmtpAccounts to update
     */
    where?: SmtpAccountWhereInput
    /**
     * Limit how many SmtpAccounts to update.
     */
    limit?: number
  }

  /**
   * SmtpAccount updateManyAndReturn
   */
  export type SmtpAccountUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SmtpAccount
     */
    select?: SmtpAccountSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SmtpAccount
     */
    omit?: SmtpAccountOmit<ExtArgs> | null
    /**
     * The data used to update SmtpAccounts.
     */
    data: XOR<SmtpAccountUpdateManyMutationInput, SmtpAccountUncheckedUpdateManyInput>
    /**
     * Filter which SmtpAccounts to update
     */
    where?: SmtpAccountWhereInput
    /**
     * Limit how many SmtpAccounts to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SmtpAccountIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * SmtpAccount upsert
   */
  export type SmtpAccountUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SmtpAccount
     */
    select?: SmtpAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SmtpAccount
     */
    omit?: SmtpAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SmtpAccountInclude<ExtArgs> | null
    /**
     * The filter to search for the SmtpAccount to update in case it exists.
     */
    where: SmtpAccountWhereUniqueInput
    /**
     * In case the SmtpAccount found by the `where` argument doesn't exist, create a new SmtpAccount with this data.
     */
    create: XOR<SmtpAccountCreateInput, SmtpAccountUncheckedCreateInput>
    /**
     * In case the SmtpAccount was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SmtpAccountUpdateInput, SmtpAccountUncheckedUpdateInput>
  }

  /**
   * SmtpAccount delete
   */
  export type SmtpAccountDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SmtpAccount
     */
    select?: SmtpAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SmtpAccount
     */
    omit?: SmtpAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SmtpAccountInclude<ExtArgs> | null
    /**
     * Filter which SmtpAccount to delete.
     */
    where: SmtpAccountWhereUniqueInput
  }

  /**
   * SmtpAccount deleteMany
   */
  export type SmtpAccountDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SmtpAccounts to delete
     */
    where?: SmtpAccountWhereInput
    /**
     * Limit how many SmtpAccounts to delete.
     */
    limit?: number
  }

  /**
   * SmtpAccount without action
   */
  export type SmtpAccountDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SmtpAccount
     */
    select?: SmtpAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SmtpAccount
     */
    omit?: SmtpAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SmtpAccountInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const ConnectedAccountScalarFieldEnum: {
    id: 'id',
    connectionId: 'connectionId',
    neupid: 'neupid',
    displayName: 'displayName',
    displayImage: 'displayImage',
    lastActive: 'lastActive',
    lastSynced: 'lastSynced',
    status: 'status'
  };

  export type ConnectedAccountScalarFieldEnum = (typeof ConnectedAccountScalarFieldEnum)[keyof typeof ConnectedAccountScalarFieldEnum]


  export const AccountScalarFieldEnum: {
    id: 'id',
    displayName: 'displayName',
    displayImage: 'displayImage',
    neupid: 'neupid',
    status: 'status'
  };

  export type AccountScalarFieldEnum = (typeof AccountScalarFieldEnum)[keyof typeof AccountScalarFieldEnum]


  export const IdentityScalarFieldEnum: {
    id: 'id',
    email: 'email',
    name: 'name',
    organizationId: 'organizationId',
    organizationMetadata: 'organizationMetadata',
    image: 'image',
    details: 'details'
  };

  export type IdentityScalarFieldEnum = (typeof IdentityScalarFieldEnum)[keyof typeof IdentityScalarFieldEnum]


  export const OrganizationIdentityScalarFieldEnum: {
    id: 'id',
    name: 'name',
    domain: 'domain',
    displayImage: 'displayImage'
  };

  export type OrganizationIdentityScalarFieldEnum = (typeof OrganizationIdentityScalarFieldEnum)[keyof typeof OrganizationIdentityScalarFieldEnum]


  export const DomainScalarFieldEnum: {
    id: 'id',
    domainName: 'domainName',
    status: 'status'
  };

  export type DomainScalarFieldEnum = (typeof DomainScalarFieldEnum)[keyof typeof DomainScalarFieldEnum]


  export const EmailAddressScalarFieldEnum: {
    id: 'id',
    email: 'email',
    domainId: 'domainId',
    accountId: 'accountId',
    status: 'status'
  };

  export type EmailAddressScalarFieldEnum = (typeof EmailAddressScalarFieldEnum)[keyof typeof EmailAddressScalarFieldEnum]


  export const EmailMessageScalarFieldEnum: {
    id: 'id',
    emailId: 'emailId',
    subject: 'subject',
    body: 'body',
    attachments: 'attachments',
    senderMeta: 'senderMeta',
    recipientMeta: 'recipientMeta',
    meta: 'meta',
    summary: 'summary',
    truthfulScore: 'truthfulScore',
    spamScore: 'spamScore',
    direction: 'direction',
    status: 'status',
    mailerIdentifier: 'mailerIdentifier',
    receivedAt: 'receivedAt'
  };

  export type EmailMessageScalarFieldEnum = (typeof EmailMessageScalarFieldEnum)[keyof typeof EmailMessageScalarFieldEnum]


  export const DraftEmailMessageScalarFieldEnum: {
    id: 'id',
    accountId: 'accountId',
    fromAddress: 'fromAddress',
    to: 'to',
    toCc: 'toCc',
    toBcc: 'toBcc',
    replyTo: 'replyTo',
    subject: 'subject',
    body: 'body',
    attachments: 'attachments'
  };

  export type DraftEmailMessageScalarFieldEnum = (typeof DraftEmailMessageScalarFieldEnum)[keyof typeof DraftEmailMessageScalarFieldEnum]


  export const EmailMessageUnacceptedScalarFieldEnum: {
    id: 'id',
    disposition: 'disposition',
    summary: 'summary',
    body: 'body',
    fromAddress: 'fromAddress',
    to: 'to',
    reason: 'reason',
    identifier: 'identifier',
    receivedAt: 'receivedAt'
  };

  export type EmailMessageUnacceptedScalarFieldEnum = (typeof EmailMessageUnacceptedScalarFieldEnum)[keyof typeof EmailMessageUnacceptedScalarFieldEnum]


  export const MailboxScalarFieldEnum: {
    id: 'id',
    email: 'email',
    createdOn: 'createdOn',
    lastChecked: 'lastChecked'
  };

  export type MailboxScalarFieldEnum = (typeof MailboxScalarFieldEnum)[keyof typeof MailboxScalarFieldEnum]


  export const MailBodyScalarFieldEnum: {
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

  export type MailBodyScalarFieldEnum = (typeof MailBodyScalarFieldEnum)[keyof typeof MailBodyScalarFieldEnum]


  export const SmtpAccountScalarFieldEnum: {
    id: 'id',
    accountId: 'accountId',
    mailboxId: 'mailboxId',
    passphrase: 'passphrase',
    expiresOn: 'expiresOn',
    status: 'status',
    createdOn: 'createdOn'
  };

  export type SmtpAccountScalarFieldEnum = (typeof SmtpAccountScalarFieldEnum)[keyof typeof SmtpAccountScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const JsonNullValueInput: {
    JsonNull: typeof JsonNull
  };

  export type JsonNullValueInput = (typeof JsonNullValueInput)[keyof typeof JsonNullValueInput]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  export const JsonNullValueFilter: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull,
    AnyNull: typeof AnyNull
  };

  export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>



  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>



  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>



  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>



  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>



  /**
   * Reference to a field of type 'QueryMode'
   */
  export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>



  /**
   * Reference to a field of type 'Json[]'
   */
  export type ListJsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json[]'>



  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>



  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>



  /**
   * Reference to a field of type 'EmailMessageDirection'
   */
  export type EnumEmailMessageDirectionFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'EmailMessageDirection'>



  /**
   * Reference to a field of type 'EmailMessageDirection[]'
   */
  export type ListEnumEmailMessageDirectionFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'EmailMessageDirection[]'>



  /**
   * Reference to a field of type 'EmailMessageStatus'
   */
  export type EnumEmailMessageStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'EmailMessageStatus'>



  /**
   * Reference to a field of type 'EmailMessageStatus[]'
   */
  export type ListEnumEmailMessageStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'EmailMessageStatus[]'>



  /**
   * Reference to a field of type 'EmailMessageUnacceptedDisposition'
   */
  export type EnumEmailMessageUnacceptedDispositionFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'EmailMessageUnacceptedDisposition'>



  /**
   * Reference to a field of type 'EmailMessageUnacceptedDisposition[]'
   */
  export type ListEnumEmailMessageUnacceptedDispositionFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'EmailMessageUnacceptedDisposition[]'>



  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>



  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>

  /**
   * Deep Input Types
   */


  export type ConnectedAccountWhereInput = {
    AND?: ConnectedAccountWhereInput | ConnectedAccountWhereInput[]
    OR?: ConnectedAccountWhereInput[]
    NOT?: ConnectedAccountWhereInput | ConnectedAccountWhereInput[]
    id?: StringFilter<"ConnectedAccount"> | string
    connectionId?: StringFilter<"ConnectedAccount"> | string
    neupid?: StringFilter<"ConnectedAccount"> | string
    displayName?: StringFilter<"ConnectedAccount"> | string
    displayImage?: StringNullableFilter<"ConnectedAccount"> | string | null
    lastActive?: DateTimeNullableFilter<"ConnectedAccount"> | Date | string | null
    lastSynced?: DateTimeNullableFilter<"ConnectedAccount"> | Date | string | null
    status?: StringFilter<"ConnectedAccount"> | string
    smtpAccounts?: SmtpAccountListRelationFilter
    draftEmailMessages?: DraftEmailMessageListRelationFilter
  }

  export type ConnectedAccountOrderByWithRelationInput = {
    id?: SortOrder
    connectionId?: SortOrder
    neupid?: SortOrder
    displayName?: SortOrder
    displayImage?: SortOrderInput | SortOrder
    lastActive?: SortOrderInput | SortOrder
    lastSynced?: SortOrderInput | SortOrder
    status?: SortOrder
    smtpAccounts?: SmtpAccountOrderByRelationAggregateInput
    draftEmailMessages?: DraftEmailMessageOrderByRelationAggregateInput
  }

  export type ConnectedAccountWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ConnectedAccountWhereInput | ConnectedAccountWhereInput[]
    OR?: ConnectedAccountWhereInput[]
    NOT?: ConnectedAccountWhereInput | ConnectedAccountWhereInput[]
    connectionId?: StringFilter<"ConnectedAccount"> | string
    neupid?: StringFilter<"ConnectedAccount"> | string
    displayName?: StringFilter<"ConnectedAccount"> | string
    displayImage?: StringNullableFilter<"ConnectedAccount"> | string | null
    lastActive?: DateTimeNullableFilter<"ConnectedAccount"> | Date | string | null
    lastSynced?: DateTimeNullableFilter<"ConnectedAccount"> | Date | string | null
    status?: StringFilter<"ConnectedAccount"> | string
    smtpAccounts?: SmtpAccountListRelationFilter
    draftEmailMessages?: DraftEmailMessageListRelationFilter
  }, "id">

  export type ConnectedAccountOrderByWithAggregationInput = {
    id?: SortOrder
    connectionId?: SortOrder
    neupid?: SortOrder
    displayName?: SortOrder
    displayImage?: SortOrderInput | SortOrder
    lastActive?: SortOrderInput | SortOrder
    lastSynced?: SortOrderInput | SortOrder
    status?: SortOrder
    _count?: ConnectedAccountCountOrderByAggregateInput
    _max?: ConnectedAccountMaxOrderByAggregateInput
    _min?: ConnectedAccountMinOrderByAggregateInput
  }

  export type ConnectedAccountScalarWhereWithAggregatesInput = {
    AND?: ConnectedAccountScalarWhereWithAggregatesInput | ConnectedAccountScalarWhereWithAggregatesInput[]
    OR?: ConnectedAccountScalarWhereWithAggregatesInput[]
    NOT?: ConnectedAccountScalarWhereWithAggregatesInput | ConnectedAccountScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ConnectedAccount"> | string
    connectionId?: StringWithAggregatesFilter<"ConnectedAccount"> | string
    neupid?: StringWithAggregatesFilter<"ConnectedAccount"> | string
    displayName?: StringWithAggregatesFilter<"ConnectedAccount"> | string
    displayImage?: StringNullableWithAggregatesFilter<"ConnectedAccount"> | string | null
    lastActive?: DateTimeNullableWithAggregatesFilter<"ConnectedAccount"> | Date | string | null
    lastSynced?: DateTimeNullableWithAggregatesFilter<"ConnectedAccount"> | Date | string | null
    status?: StringWithAggregatesFilter<"ConnectedAccount"> | string
  }

  export type AccountWhereInput = {
    AND?: AccountWhereInput | AccountWhereInput[]
    OR?: AccountWhereInput[]
    NOT?: AccountWhereInput | AccountWhereInput[]
    id?: UuidFilter<"Account"> | string
    displayName?: StringFilter<"Account"> | string
    displayImage?: StringNullableFilter<"Account"> | string | null
    neupid?: StringFilter<"Account"> | string
    status?: StringFilter<"Account"> | string
    emailAddresses?: EmailAddressListRelationFilter
  }

  export type AccountOrderByWithRelationInput = {
    id?: SortOrder
    displayName?: SortOrder
    displayImage?: SortOrderInput | SortOrder
    neupid?: SortOrder
    status?: SortOrder
    emailAddresses?: EmailAddressOrderByRelationAggregateInput
  }

  export type AccountWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: AccountWhereInput | AccountWhereInput[]
    OR?: AccountWhereInput[]
    NOT?: AccountWhereInput | AccountWhereInput[]
    displayName?: StringFilter<"Account"> | string
    displayImage?: StringNullableFilter<"Account"> | string | null
    neupid?: StringFilter<"Account"> | string
    status?: StringFilter<"Account"> | string
    emailAddresses?: EmailAddressListRelationFilter
  }, "id">

  export type AccountOrderByWithAggregationInput = {
    id?: SortOrder
    displayName?: SortOrder
    displayImage?: SortOrderInput | SortOrder
    neupid?: SortOrder
    status?: SortOrder
    _count?: AccountCountOrderByAggregateInput
    _max?: AccountMaxOrderByAggregateInput
    _min?: AccountMinOrderByAggregateInput
  }

  export type AccountScalarWhereWithAggregatesInput = {
    AND?: AccountScalarWhereWithAggregatesInput | AccountScalarWhereWithAggregatesInput[]
    OR?: AccountScalarWhereWithAggregatesInput[]
    NOT?: AccountScalarWhereWithAggregatesInput | AccountScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"Account"> | string
    displayName?: StringWithAggregatesFilter<"Account"> | string
    displayImage?: StringNullableWithAggregatesFilter<"Account"> | string | null
    neupid?: StringWithAggregatesFilter<"Account"> | string
    status?: StringWithAggregatesFilter<"Account"> | string
  }

  export type IdentityWhereInput = {
    AND?: IdentityWhereInput | IdentityWhereInput[]
    OR?: IdentityWhereInput[]
    NOT?: IdentityWhereInput | IdentityWhereInput[]
    id?: UuidFilter<"Identity"> | string
    email?: StringFilter<"Identity"> | string
    name?: StringFilter<"Identity"> | string
    organizationId?: UuidNullableFilter<"Identity"> | string | null
    organizationMetadata?: JsonFilter<"Identity">
    image?: StringNullableFilter<"Identity"> | string | null
    details?: JsonFilter<"Identity">
    organization?: XOR<OrganizationIdentityNullableScalarRelationFilter, OrganizationIdentityWhereInput> | null
  }

  export type IdentityOrderByWithRelationInput = {
    id?: SortOrder
    email?: SortOrder
    name?: SortOrder
    organizationId?: SortOrderInput | SortOrder
    organizationMetadata?: SortOrder
    image?: SortOrderInput | SortOrder
    details?: SortOrder
    organization?: OrganizationIdentityOrderByWithRelationInput
  }

  export type IdentityWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: IdentityWhereInput | IdentityWhereInput[]
    OR?: IdentityWhereInput[]
    NOT?: IdentityWhereInput | IdentityWhereInput[]
    email?: StringFilter<"Identity"> | string
    name?: StringFilter<"Identity"> | string
    organizationId?: UuidNullableFilter<"Identity"> | string | null
    organizationMetadata?: JsonFilter<"Identity">
    image?: StringNullableFilter<"Identity"> | string | null
    details?: JsonFilter<"Identity">
    organization?: XOR<OrganizationIdentityNullableScalarRelationFilter, OrganizationIdentityWhereInput> | null
  }, "id">

  export type IdentityOrderByWithAggregationInput = {
    id?: SortOrder
    email?: SortOrder
    name?: SortOrder
    organizationId?: SortOrderInput | SortOrder
    organizationMetadata?: SortOrder
    image?: SortOrderInput | SortOrder
    details?: SortOrder
    _count?: IdentityCountOrderByAggregateInput
    _max?: IdentityMaxOrderByAggregateInput
    _min?: IdentityMinOrderByAggregateInput
  }

  export type IdentityScalarWhereWithAggregatesInput = {
    AND?: IdentityScalarWhereWithAggregatesInput | IdentityScalarWhereWithAggregatesInput[]
    OR?: IdentityScalarWhereWithAggregatesInput[]
    NOT?: IdentityScalarWhereWithAggregatesInput | IdentityScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"Identity"> | string
    email?: StringWithAggregatesFilter<"Identity"> | string
    name?: StringWithAggregatesFilter<"Identity"> | string
    organizationId?: UuidNullableWithAggregatesFilter<"Identity"> | string | null
    organizationMetadata?: JsonWithAggregatesFilter<"Identity">
    image?: StringNullableWithAggregatesFilter<"Identity"> | string | null
    details?: JsonWithAggregatesFilter<"Identity">
  }

  export type OrganizationIdentityWhereInput = {
    AND?: OrganizationIdentityWhereInput | OrganizationIdentityWhereInput[]
    OR?: OrganizationIdentityWhereInput[]
    NOT?: OrganizationIdentityWhereInput | OrganizationIdentityWhereInput[]
    id?: UuidFilter<"OrganizationIdentity"> | string
    name?: StringFilter<"OrganizationIdentity"> | string
    domain?: StringFilter<"OrganizationIdentity"> | string
    displayImage?: StringNullableFilter<"OrganizationIdentity"> | string | null
    identities?: IdentityListRelationFilter
  }

  export type OrganizationIdentityOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    domain?: SortOrder
    displayImage?: SortOrderInput | SortOrder
    identities?: IdentityOrderByRelationAggregateInput
  }

  export type OrganizationIdentityWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: OrganizationIdentityWhereInput | OrganizationIdentityWhereInput[]
    OR?: OrganizationIdentityWhereInput[]
    NOT?: OrganizationIdentityWhereInput | OrganizationIdentityWhereInput[]
    name?: StringFilter<"OrganizationIdentity"> | string
    domain?: StringFilter<"OrganizationIdentity"> | string
    displayImage?: StringNullableFilter<"OrganizationIdentity"> | string | null
    identities?: IdentityListRelationFilter
  }, "id">

  export type OrganizationIdentityOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    domain?: SortOrder
    displayImage?: SortOrderInput | SortOrder
    _count?: OrganizationIdentityCountOrderByAggregateInput
    _max?: OrganizationIdentityMaxOrderByAggregateInput
    _min?: OrganizationIdentityMinOrderByAggregateInput
  }

  export type OrganizationIdentityScalarWhereWithAggregatesInput = {
    AND?: OrganizationIdentityScalarWhereWithAggregatesInput | OrganizationIdentityScalarWhereWithAggregatesInput[]
    OR?: OrganizationIdentityScalarWhereWithAggregatesInput[]
    NOT?: OrganizationIdentityScalarWhereWithAggregatesInput | OrganizationIdentityScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"OrganizationIdentity"> | string
    name?: StringWithAggregatesFilter<"OrganizationIdentity"> | string
    domain?: StringWithAggregatesFilter<"OrganizationIdentity"> | string
    displayImage?: StringNullableWithAggregatesFilter<"OrganizationIdentity"> | string | null
  }

  export type DomainWhereInput = {
    AND?: DomainWhereInput | DomainWhereInput[]
    OR?: DomainWhereInput[]
    NOT?: DomainWhereInput | DomainWhereInput[]
    id?: UuidFilter<"Domain"> | string
    domainName?: StringFilter<"Domain"> | string
    status?: StringFilter<"Domain"> | string
    emailAddresses?: EmailAddressListRelationFilter
  }

  export type DomainOrderByWithRelationInput = {
    id?: SortOrder
    domainName?: SortOrder
    status?: SortOrder
    emailAddresses?: EmailAddressOrderByRelationAggregateInput
  }

  export type DomainWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: DomainWhereInput | DomainWhereInput[]
    OR?: DomainWhereInput[]
    NOT?: DomainWhereInput | DomainWhereInput[]
    domainName?: StringFilter<"Domain"> | string
    status?: StringFilter<"Domain"> | string
    emailAddresses?: EmailAddressListRelationFilter
  }, "id">

  export type DomainOrderByWithAggregationInput = {
    id?: SortOrder
    domainName?: SortOrder
    status?: SortOrder
    _count?: DomainCountOrderByAggregateInput
    _max?: DomainMaxOrderByAggregateInput
    _min?: DomainMinOrderByAggregateInput
  }

  export type DomainScalarWhereWithAggregatesInput = {
    AND?: DomainScalarWhereWithAggregatesInput | DomainScalarWhereWithAggregatesInput[]
    OR?: DomainScalarWhereWithAggregatesInput[]
    NOT?: DomainScalarWhereWithAggregatesInput | DomainScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"Domain"> | string
    domainName?: StringWithAggregatesFilter<"Domain"> | string
    status?: StringWithAggregatesFilter<"Domain"> | string
  }

  export type EmailAddressWhereInput = {
    AND?: EmailAddressWhereInput | EmailAddressWhereInput[]
    OR?: EmailAddressWhereInput[]
    NOT?: EmailAddressWhereInput | EmailAddressWhereInput[]
    id?: UuidFilter<"EmailAddress"> | string
    email?: StringFilter<"EmailAddress"> | string
    domainId?: UuidFilter<"EmailAddress"> | string
    accountId?: UuidNullableFilter<"EmailAddress"> | string | null
    status?: StringFilter<"EmailAddress"> | string
    domain?: XOR<DomainScalarRelationFilter, DomainWhereInput>
    account?: XOR<AccountNullableScalarRelationFilter, AccountWhereInput> | null
    emailMessages?: EmailMessageListRelationFilter
  }

  export type EmailAddressOrderByWithRelationInput = {
    id?: SortOrder
    email?: SortOrder
    domainId?: SortOrder
    accountId?: SortOrderInput | SortOrder
    status?: SortOrder
    domain?: DomainOrderByWithRelationInput
    account?: AccountOrderByWithRelationInput
    emailMessages?: EmailMessageOrderByRelationAggregateInput
  }

  export type EmailAddressWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: EmailAddressWhereInput | EmailAddressWhereInput[]
    OR?: EmailAddressWhereInput[]
    NOT?: EmailAddressWhereInput | EmailAddressWhereInput[]
    email?: StringFilter<"EmailAddress"> | string
    domainId?: UuidFilter<"EmailAddress"> | string
    accountId?: UuidNullableFilter<"EmailAddress"> | string | null
    status?: StringFilter<"EmailAddress"> | string
    domain?: XOR<DomainScalarRelationFilter, DomainWhereInput>
    account?: XOR<AccountNullableScalarRelationFilter, AccountWhereInput> | null
    emailMessages?: EmailMessageListRelationFilter
  }, "id">

  export type EmailAddressOrderByWithAggregationInput = {
    id?: SortOrder
    email?: SortOrder
    domainId?: SortOrder
    accountId?: SortOrderInput | SortOrder
    status?: SortOrder
    _count?: EmailAddressCountOrderByAggregateInput
    _max?: EmailAddressMaxOrderByAggregateInput
    _min?: EmailAddressMinOrderByAggregateInput
  }

  export type EmailAddressScalarWhereWithAggregatesInput = {
    AND?: EmailAddressScalarWhereWithAggregatesInput | EmailAddressScalarWhereWithAggregatesInput[]
    OR?: EmailAddressScalarWhereWithAggregatesInput[]
    NOT?: EmailAddressScalarWhereWithAggregatesInput | EmailAddressScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"EmailAddress"> | string
    email?: StringWithAggregatesFilter<"EmailAddress"> | string
    domainId?: UuidWithAggregatesFilter<"EmailAddress"> | string
    accountId?: UuidNullableWithAggregatesFilter<"EmailAddress"> | string | null
    status?: StringWithAggregatesFilter<"EmailAddress"> | string
  }

  export type EmailMessageWhereInput = {
    AND?: EmailMessageWhereInput | EmailMessageWhereInput[]
    OR?: EmailMessageWhereInput[]
    NOT?: EmailMessageWhereInput | EmailMessageWhereInput[]
    id?: UuidFilter<"EmailMessage"> | string
    emailId?: UuidNullableFilter<"EmailMessage"> | string | null
    subject?: StringFilter<"EmailMessage"> | string
    body?: StringFilter<"EmailMessage"> | string
    attachments?: JsonNullableListFilter<"EmailMessage">
    senderMeta?: JsonFilter<"EmailMessage">
    recipientMeta?: JsonFilter<"EmailMessage">
    meta?: JsonFilter<"EmailMessage">
    summary?: StringNullableFilter<"EmailMessage"> | string | null
    truthfulScore?: IntNullableFilter<"EmailMessage"> | number | null
    spamScore?: IntNullableFilter<"EmailMessage"> | number | null
    direction?: EnumEmailMessageDirectionFilter<"EmailMessage"> | $Enums.EmailMessageDirection
    status?: EnumEmailMessageStatusFilter<"EmailMessage"> | $Enums.EmailMessageStatus
    mailerIdentifier?: StringFilter<"EmailMessage"> | string
    receivedAt?: DateTimeFilter<"EmailMessage"> | Date | string
    emailAddress?: XOR<EmailAddressNullableScalarRelationFilter, EmailAddressWhereInput> | null
  }

  export type EmailMessageOrderByWithRelationInput = {
    id?: SortOrder
    emailId?: SortOrderInput | SortOrder
    subject?: SortOrder
    body?: SortOrder
    attachments?: SortOrder
    senderMeta?: SortOrder
    recipientMeta?: SortOrder
    meta?: SortOrder
    summary?: SortOrderInput | SortOrder
    truthfulScore?: SortOrderInput | SortOrder
    spamScore?: SortOrderInput | SortOrder
    direction?: SortOrder
    status?: SortOrder
    mailerIdentifier?: SortOrder
    receivedAt?: SortOrder
    emailAddress?: EmailAddressOrderByWithRelationInput
  }

  export type EmailMessageWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    mailerIdentifier?: string
    AND?: EmailMessageWhereInput | EmailMessageWhereInput[]
    OR?: EmailMessageWhereInput[]
    NOT?: EmailMessageWhereInput | EmailMessageWhereInput[]
    emailId?: UuidNullableFilter<"EmailMessage"> | string | null
    subject?: StringFilter<"EmailMessage"> | string
    body?: StringFilter<"EmailMessage"> | string
    attachments?: JsonNullableListFilter<"EmailMessage">
    senderMeta?: JsonFilter<"EmailMessage">
    recipientMeta?: JsonFilter<"EmailMessage">
    meta?: JsonFilter<"EmailMessage">
    summary?: StringNullableFilter<"EmailMessage"> | string | null
    truthfulScore?: IntNullableFilter<"EmailMessage"> | number | null
    spamScore?: IntNullableFilter<"EmailMessage"> | number | null
    direction?: EnumEmailMessageDirectionFilter<"EmailMessage"> | $Enums.EmailMessageDirection
    status?: EnumEmailMessageStatusFilter<"EmailMessage"> | $Enums.EmailMessageStatus
    receivedAt?: DateTimeFilter<"EmailMessage"> | Date | string
    emailAddress?: XOR<EmailAddressNullableScalarRelationFilter, EmailAddressWhereInput> | null
  }, "id" | "mailerIdentifier">

  export type EmailMessageOrderByWithAggregationInput = {
    id?: SortOrder
    emailId?: SortOrderInput | SortOrder
    subject?: SortOrder
    body?: SortOrder
    attachments?: SortOrder
    senderMeta?: SortOrder
    recipientMeta?: SortOrder
    meta?: SortOrder
    summary?: SortOrderInput | SortOrder
    truthfulScore?: SortOrderInput | SortOrder
    spamScore?: SortOrderInput | SortOrder
    direction?: SortOrder
    status?: SortOrder
    mailerIdentifier?: SortOrder
    receivedAt?: SortOrder
    _count?: EmailMessageCountOrderByAggregateInput
    _avg?: EmailMessageAvgOrderByAggregateInput
    _max?: EmailMessageMaxOrderByAggregateInput
    _min?: EmailMessageMinOrderByAggregateInput
    _sum?: EmailMessageSumOrderByAggregateInput
  }

  export type EmailMessageScalarWhereWithAggregatesInput = {
    AND?: EmailMessageScalarWhereWithAggregatesInput | EmailMessageScalarWhereWithAggregatesInput[]
    OR?: EmailMessageScalarWhereWithAggregatesInput[]
    NOT?: EmailMessageScalarWhereWithAggregatesInput | EmailMessageScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"EmailMessage"> | string
    emailId?: UuidNullableWithAggregatesFilter<"EmailMessage"> | string | null
    subject?: StringWithAggregatesFilter<"EmailMessage"> | string
    body?: StringWithAggregatesFilter<"EmailMessage"> | string
    attachments?: JsonNullableListFilter<"EmailMessage">
    senderMeta?: JsonWithAggregatesFilter<"EmailMessage">
    recipientMeta?: JsonWithAggregatesFilter<"EmailMessage">
    meta?: JsonWithAggregatesFilter<"EmailMessage">
    summary?: StringNullableWithAggregatesFilter<"EmailMessage"> | string | null
    truthfulScore?: IntNullableWithAggregatesFilter<"EmailMessage"> | number | null
    spamScore?: IntNullableWithAggregatesFilter<"EmailMessage"> | number | null
    direction?: EnumEmailMessageDirectionWithAggregatesFilter<"EmailMessage"> | $Enums.EmailMessageDirection
    status?: EnumEmailMessageStatusWithAggregatesFilter<"EmailMessage"> | $Enums.EmailMessageStatus
    mailerIdentifier?: StringWithAggregatesFilter<"EmailMessage"> | string
    receivedAt?: DateTimeWithAggregatesFilter<"EmailMessage"> | Date | string
  }

  export type DraftEmailMessageWhereInput = {
    AND?: DraftEmailMessageWhereInput | DraftEmailMessageWhereInput[]
    OR?: DraftEmailMessageWhereInput[]
    NOT?: DraftEmailMessageWhereInput | DraftEmailMessageWhereInput[]
    id?: UuidFilter<"DraftEmailMessage"> | string
    accountId?: StringFilter<"DraftEmailMessage"> | string
    fromAddress?: StringFilter<"DraftEmailMessage"> | string
    to?: StringNullableListFilter<"DraftEmailMessage">
    toCc?: StringNullableListFilter<"DraftEmailMessage">
    toBcc?: StringNullableListFilter<"DraftEmailMessage">
    replyTo?: StringNullableFilter<"DraftEmailMessage"> | string | null
    subject?: StringFilter<"DraftEmailMessage"> | string
    body?: StringFilter<"DraftEmailMessage"> | string
    attachments?: JsonFilter<"DraftEmailMessage">
    account?: XOR<ConnectedAccountScalarRelationFilter, ConnectedAccountWhereInput>
  }

  export type DraftEmailMessageOrderByWithRelationInput = {
    id?: SortOrder
    accountId?: SortOrder
    fromAddress?: SortOrder
    to?: SortOrder
    toCc?: SortOrder
    toBcc?: SortOrder
    replyTo?: SortOrderInput | SortOrder
    subject?: SortOrder
    body?: SortOrder
    attachments?: SortOrder
    account?: ConnectedAccountOrderByWithRelationInput
  }

  export type DraftEmailMessageWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: DraftEmailMessageWhereInput | DraftEmailMessageWhereInput[]
    OR?: DraftEmailMessageWhereInput[]
    NOT?: DraftEmailMessageWhereInput | DraftEmailMessageWhereInput[]
    accountId?: StringFilter<"DraftEmailMessage"> | string
    fromAddress?: StringFilter<"DraftEmailMessage"> | string
    to?: StringNullableListFilter<"DraftEmailMessage">
    toCc?: StringNullableListFilter<"DraftEmailMessage">
    toBcc?: StringNullableListFilter<"DraftEmailMessage">
    replyTo?: StringNullableFilter<"DraftEmailMessage"> | string | null
    subject?: StringFilter<"DraftEmailMessage"> | string
    body?: StringFilter<"DraftEmailMessage"> | string
    attachments?: JsonFilter<"DraftEmailMessage">
    account?: XOR<ConnectedAccountScalarRelationFilter, ConnectedAccountWhereInput>
  }, "id">

  export type DraftEmailMessageOrderByWithAggregationInput = {
    id?: SortOrder
    accountId?: SortOrder
    fromAddress?: SortOrder
    to?: SortOrder
    toCc?: SortOrder
    toBcc?: SortOrder
    replyTo?: SortOrderInput | SortOrder
    subject?: SortOrder
    body?: SortOrder
    attachments?: SortOrder
    _count?: DraftEmailMessageCountOrderByAggregateInput
    _max?: DraftEmailMessageMaxOrderByAggregateInput
    _min?: DraftEmailMessageMinOrderByAggregateInput
  }

  export type DraftEmailMessageScalarWhereWithAggregatesInput = {
    AND?: DraftEmailMessageScalarWhereWithAggregatesInput | DraftEmailMessageScalarWhereWithAggregatesInput[]
    OR?: DraftEmailMessageScalarWhereWithAggregatesInput[]
    NOT?: DraftEmailMessageScalarWhereWithAggregatesInput | DraftEmailMessageScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"DraftEmailMessage"> | string
    accountId?: StringWithAggregatesFilter<"DraftEmailMessage"> | string
    fromAddress?: StringWithAggregatesFilter<"DraftEmailMessage"> | string
    to?: StringNullableListFilter<"DraftEmailMessage">
    toCc?: StringNullableListFilter<"DraftEmailMessage">
    toBcc?: StringNullableListFilter<"DraftEmailMessage">
    replyTo?: StringNullableWithAggregatesFilter<"DraftEmailMessage"> | string | null
    subject?: StringWithAggregatesFilter<"DraftEmailMessage"> | string
    body?: StringWithAggregatesFilter<"DraftEmailMessage"> | string
    attachments?: JsonWithAggregatesFilter<"DraftEmailMessage">
  }

  export type EmailMessageUnacceptedWhereInput = {
    AND?: EmailMessageUnacceptedWhereInput | EmailMessageUnacceptedWhereInput[]
    OR?: EmailMessageUnacceptedWhereInput[]
    NOT?: EmailMessageUnacceptedWhereInput | EmailMessageUnacceptedWhereInput[]
    id?: UuidFilter<"EmailMessageUnaccepted"> | string
    disposition?: EnumEmailMessageUnacceptedDispositionFilter<"EmailMessageUnaccepted"> | $Enums.EmailMessageUnacceptedDisposition
    summary?: StringFilter<"EmailMessageUnaccepted"> | string
    body?: StringFilter<"EmailMessageUnaccepted"> | string
    fromAddress?: StringFilter<"EmailMessageUnaccepted"> | string
    to?: StringNullableListFilter<"EmailMessageUnaccepted">
    reason?: StringFilter<"EmailMessageUnaccepted"> | string
    identifier?: StringFilter<"EmailMessageUnaccepted"> | string
    receivedAt?: DateTimeFilter<"EmailMessageUnaccepted"> | Date | string
  }

  export type EmailMessageUnacceptedOrderByWithRelationInput = {
    id?: SortOrder
    disposition?: SortOrder
    summary?: SortOrder
    body?: SortOrder
    fromAddress?: SortOrder
    to?: SortOrder
    reason?: SortOrder
    identifier?: SortOrder
    receivedAt?: SortOrder
  }

  export type EmailMessageUnacceptedWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    identifier?: string
    AND?: EmailMessageUnacceptedWhereInput | EmailMessageUnacceptedWhereInput[]
    OR?: EmailMessageUnacceptedWhereInput[]
    NOT?: EmailMessageUnacceptedWhereInput | EmailMessageUnacceptedWhereInput[]
    disposition?: EnumEmailMessageUnacceptedDispositionFilter<"EmailMessageUnaccepted"> | $Enums.EmailMessageUnacceptedDisposition
    summary?: StringFilter<"EmailMessageUnaccepted"> | string
    body?: StringFilter<"EmailMessageUnaccepted"> | string
    fromAddress?: StringFilter<"EmailMessageUnaccepted"> | string
    to?: StringNullableListFilter<"EmailMessageUnaccepted">
    reason?: StringFilter<"EmailMessageUnaccepted"> | string
    receivedAt?: DateTimeFilter<"EmailMessageUnaccepted"> | Date | string
  }, "id" | "identifier">

  export type EmailMessageUnacceptedOrderByWithAggregationInput = {
    id?: SortOrder
    disposition?: SortOrder
    summary?: SortOrder
    body?: SortOrder
    fromAddress?: SortOrder
    to?: SortOrder
    reason?: SortOrder
    identifier?: SortOrder
    receivedAt?: SortOrder
    _count?: EmailMessageUnacceptedCountOrderByAggregateInput
    _max?: EmailMessageUnacceptedMaxOrderByAggregateInput
    _min?: EmailMessageUnacceptedMinOrderByAggregateInput
  }

  export type EmailMessageUnacceptedScalarWhereWithAggregatesInput = {
    AND?: EmailMessageUnacceptedScalarWhereWithAggregatesInput | EmailMessageUnacceptedScalarWhereWithAggregatesInput[]
    OR?: EmailMessageUnacceptedScalarWhereWithAggregatesInput[]
    NOT?: EmailMessageUnacceptedScalarWhereWithAggregatesInput | EmailMessageUnacceptedScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"EmailMessageUnaccepted"> | string
    disposition?: EnumEmailMessageUnacceptedDispositionWithAggregatesFilter<"EmailMessageUnaccepted"> | $Enums.EmailMessageUnacceptedDisposition
    summary?: StringWithAggregatesFilter<"EmailMessageUnaccepted"> | string
    body?: StringWithAggregatesFilter<"EmailMessageUnaccepted"> | string
    fromAddress?: StringWithAggregatesFilter<"EmailMessageUnaccepted"> | string
    to?: StringNullableListFilter<"EmailMessageUnaccepted">
    reason?: StringWithAggregatesFilter<"EmailMessageUnaccepted"> | string
    identifier?: StringWithAggregatesFilter<"EmailMessageUnaccepted"> | string
    receivedAt?: DateTimeWithAggregatesFilter<"EmailMessageUnaccepted"> | Date | string
  }

  export type MailboxWhereInput = {
    AND?: MailboxWhereInput | MailboxWhereInput[]
    OR?: MailboxWhereInput[]
    NOT?: MailboxWhereInput | MailboxWhereInput[]
    id?: StringFilter<"Mailbox"> | string
    email?: StringFilter<"Mailbox"> | string
    createdOn?: DateTimeFilter<"Mailbox"> | Date | string
    lastChecked?: DateTimeNullableFilter<"Mailbox"> | Date | string | null
    mailBodies?: MailBodyListRelationFilter
    smtpAccounts?: SmtpAccountListRelationFilter
  }

  export type MailboxOrderByWithRelationInput = {
    id?: SortOrder
    email?: SortOrder
    createdOn?: SortOrder
    lastChecked?: SortOrderInput | SortOrder
    mailBodies?: MailBodyOrderByRelationAggregateInput
    smtpAccounts?: SmtpAccountOrderByRelationAggregateInput
  }

  export type MailboxWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: MailboxWhereInput | MailboxWhereInput[]
    OR?: MailboxWhereInput[]
    NOT?: MailboxWhereInput | MailboxWhereInput[]
    email?: StringFilter<"Mailbox"> | string
    createdOn?: DateTimeFilter<"Mailbox"> | Date | string
    lastChecked?: DateTimeNullableFilter<"Mailbox"> | Date | string | null
    mailBodies?: MailBodyListRelationFilter
    smtpAccounts?: SmtpAccountListRelationFilter
  }, "id">

  export type MailboxOrderByWithAggregationInput = {
    id?: SortOrder
    email?: SortOrder
    createdOn?: SortOrder
    lastChecked?: SortOrderInput | SortOrder
    _count?: MailboxCountOrderByAggregateInput
    _max?: MailboxMaxOrderByAggregateInput
    _min?: MailboxMinOrderByAggregateInput
  }

  export type MailboxScalarWhereWithAggregatesInput = {
    AND?: MailboxScalarWhereWithAggregatesInput | MailboxScalarWhereWithAggregatesInput[]
    OR?: MailboxScalarWhereWithAggregatesInput[]
    NOT?: MailboxScalarWhereWithAggregatesInput | MailboxScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Mailbox"> | string
    email?: StringWithAggregatesFilter<"Mailbox"> | string
    createdOn?: DateTimeWithAggregatesFilter<"Mailbox"> | Date | string
    lastChecked?: DateTimeNullableWithAggregatesFilter<"Mailbox"> | Date | string | null
  }

  export type MailBodyWhereInput = {
    AND?: MailBodyWhereInput | MailBodyWhereInput[]
    OR?: MailBodyWhereInput[]
    NOT?: MailBodyWhereInput | MailBodyWhereInput[]
    id?: StringFilter<"MailBody"> | string
    owner?: StringFilter<"MailBody"> | string
    subject?: StringFilter<"MailBody"> | string
    body?: StringFilter<"MailBody"> | string
    attachments?: JsonNullableListFilter<"MailBody">
    direction?: StringFilter<"MailBody"> | string
    folder?: StringFilter<"MailBody"> | string
    tags?: JsonNullableListFilter<"MailBody">
    doneOn?: DateTimeNullableFilter<"MailBody"> | Date | string | null
    status?: StringFilter<"MailBody"> | string
    mailbox?: XOR<MailboxScalarRelationFilter, MailboxWhereInput>
  }

  export type MailBodyOrderByWithRelationInput = {
    id?: SortOrder
    owner?: SortOrder
    subject?: SortOrder
    body?: SortOrder
    attachments?: SortOrder
    direction?: SortOrder
    folder?: SortOrder
    tags?: SortOrder
    doneOn?: SortOrderInput | SortOrder
    status?: SortOrder
    mailbox?: MailboxOrderByWithRelationInput
  }

  export type MailBodyWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: MailBodyWhereInput | MailBodyWhereInput[]
    OR?: MailBodyWhereInput[]
    NOT?: MailBodyWhereInput | MailBodyWhereInput[]
    owner?: StringFilter<"MailBody"> | string
    subject?: StringFilter<"MailBody"> | string
    body?: StringFilter<"MailBody"> | string
    attachments?: JsonNullableListFilter<"MailBody">
    direction?: StringFilter<"MailBody"> | string
    folder?: StringFilter<"MailBody"> | string
    tags?: JsonNullableListFilter<"MailBody">
    doneOn?: DateTimeNullableFilter<"MailBody"> | Date | string | null
    status?: StringFilter<"MailBody"> | string
    mailbox?: XOR<MailboxScalarRelationFilter, MailboxWhereInput>
  }, "id">

  export type MailBodyOrderByWithAggregationInput = {
    id?: SortOrder
    owner?: SortOrder
    subject?: SortOrder
    body?: SortOrder
    attachments?: SortOrder
    direction?: SortOrder
    folder?: SortOrder
    tags?: SortOrder
    doneOn?: SortOrderInput | SortOrder
    status?: SortOrder
    _count?: MailBodyCountOrderByAggregateInput
    _max?: MailBodyMaxOrderByAggregateInput
    _min?: MailBodyMinOrderByAggregateInput
  }

  export type MailBodyScalarWhereWithAggregatesInput = {
    AND?: MailBodyScalarWhereWithAggregatesInput | MailBodyScalarWhereWithAggregatesInput[]
    OR?: MailBodyScalarWhereWithAggregatesInput[]
    NOT?: MailBodyScalarWhereWithAggregatesInput | MailBodyScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"MailBody"> | string
    owner?: StringWithAggregatesFilter<"MailBody"> | string
    subject?: StringWithAggregatesFilter<"MailBody"> | string
    body?: StringWithAggregatesFilter<"MailBody"> | string
    attachments?: JsonNullableListFilter<"MailBody">
    direction?: StringWithAggregatesFilter<"MailBody"> | string
    folder?: StringWithAggregatesFilter<"MailBody"> | string
    tags?: JsonNullableListFilter<"MailBody">
    doneOn?: DateTimeNullableWithAggregatesFilter<"MailBody"> | Date | string | null
    status?: StringWithAggregatesFilter<"MailBody"> | string
  }

  export type SmtpAccountWhereInput = {
    AND?: SmtpAccountWhereInput | SmtpAccountWhereInput[]
    OR?: SmtpAccountWhereInput[]
    NOT?: SmtpAccountWhereInput | SmtpAccountWhereInput[]
    id?: StringFilter<"SmtpAccount"> | string
    accountId?: StringFilter<"SmtpAccount"> | string
    mailboxId?: StringFilter<"SmtpAccount"> | string
    passphrase?: StringFilter<"SmtpAccount"> | string
    expiresOn?: DateTimeNullableFilter<"SmtpAccount"> | Date | string | null
    status?: StringFilter<"SmtpAccount"> | string
    createdOn?: DateTimeFilter<"SmtpAccount"> | Date | string
    account?: XOR<ConnectedAccountScalarRelationFilter, ConnectedAccountWhereInput>
    mailbox?: XOR<MailboxScalarRelationFilter, MailboxWhereInput>
  }

  export type SmtpAccountOrderByWithRelationInput = {
    id?: SortOrder
    accountId?: SortOrder
    mailboxId?: SortOrder
    passphrase?: SortOrder
    expiresOn?: SortOrderInput | SortOrder
    status?: SortOrder
    createdOn?: SortOrder
    account?: ConnectedAccountOrderByWithRelationInput
    mailbox?: MailboxOrderByWithRelationInput
  }

  export type SmtpAccountWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: SmtpAccountWhereInput | SmtpAccountWhereInput[]
    OR?: SmtpAccountWhereInput[]
    NOT?: SmtpAccountWhereInput | SmtpAccountWhereInput[]
    accountId?: StringFilter<"SmtpAccount"> | string
    mailboxId?: StringFilter<"SmtpAccount"> | string
    passphrase?: StringFilter<"SmtpAccount"> | string
    expiresOn?: DateTimeNullableFilter<"SmtpAccount"> | Date | string | null
    status?: StringFilter<"SmtpAccount"> | string
    createdOn?: DateTimeFilter<"SmtpAccount"> | Date | string
    account?: XOR<ConnectedAccountScalarRelationFilter, ConnectedAccountWhereInput>
    mailbox?: XOR<MailboxScalarRelationFilter, MailboxWhereInput>
  }, "id">

  export type SmtpAccountOrderByWithAggregationInput = {
    id?: SortOrder
    accountId?: SortOrder
    mailboxId?: SortOrder
    passphrase?: SortOrder
    expiresOn?: SortOrderInput | SortOrder
    status?: SortOrder
    createdOn?: SortOrder
    _count?: SmtpAccountCountOrderByAggregateInput
    _max?: SmtpAccountMaxOrderByAggregateInput
    _min?: SmtpAccountMinOrderByAggregateInput
  }

  export type SmtpAccountScalarWhereWithAggregatesInput = {
    AND?: SmtpAccountScalarWhereWithAggregatesInput | SmtpAccountScalarWhereWithAggregatesInput[]
    OR?: SmtpAccountScalarWhereWithAggregatesInput[]
    NOT?: SmtpAccountScalarWhereWithAggregatesInput | SmtpAccountScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"SmtpAccount"> | string
    accountId?: StringWithAggregatesFilter<"SmtpAccount"> | string
    mailboxId?: StringWithAggregatesFilter<"SmtpAccount"> | string
    passphrase?: StringWithAggregatesFilter<"SmtpAccount"> | string
    expiresOn?: DateTimeNullableWithAggregatesFilter<"SmtpAccount"> | Date | string | null
    status?: StringWithAggregatesFilter<"SmtpAccount"> | string
    createdOn?: DateTimeWithAggregatesFilter<"SmtpAccount"> | Date | string
  }

  export type ConnectedAccountCreateInput = {
    id?: string
    connectionId: string
    neupid: string
    displayName: string
    displayImage?: string | null
    lastActive?: Date | string | null
    lastSynced?: Date | string | null
    status: string
    smtpAccounts?: SmtpAccountCreateNestedManyWithoutAccountInput
    draftEmailMessages?: DraftEmailMessageCreateNestedManyWithoutAccountInput
  }

  export type ConnectedAccountUncheckedCreateInput = {
    id?: string
    connectionId: string
    neupid: string
    displayName: string
    displayImage?: string | null
    lastActive?: Date | string | null
    lastSynced?: Date | string | null
    status: string
    smtpAccounts?: SmtpAccountUncheckedCreateNestedManyWithoutAccountInput
    draftEmailMessages?: DraftEmailMessageUncheckedCreateNestedManyWithoutAccountInput
  }

  export type ConnectedAccountUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    connectionId?: StringFieldUpdateOperationsInput | string
    neupid?: StringFieldUpdateOperationsInput | string
    displayName?: StringFieldUpdateOperationsInput | string
    displayImage?: NullableStringFieldUpdateOperationsInput | string | null
    lastActive?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastSynced?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: StringFieldUpdateOperationsInput | string
    smtpAccounts?: SmtpAccountUpdateManyWithoutAccountNestedInput
    draftEmailMessages?: DraftEmailMessageUpdateManyWithoutAccountNestedInput
  }

  export type ConnectedAccountUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    connectionId?: StringFieldUpdateOperationsInput | string
    neupid?: StringFieldUpdateOperationsInput | string
    displayName?: StringFieldUpdateOperationsInput | string
    displayImage?: NullableStringFieldUpdateOperationsInput | string | null
    lastActive?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastSynced?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: StringFieldUpdateOperationsInput | string
    smtpAccounts?: SmtpAccountUncheckedUpdateManyWithoutAccountNestedInput
    draftEmailMessages?: DraftEmailMessageUncheckedUpdateManyWithoutAccountNestedInput
  }

  export type ConnectedAccountCreateManyInput = {
    id?: string
    connectionId: string
    neupid: string
    displayName: string
    displayImage?: string | null
    lastActive?: Date | string | null
    lastSynced?: Date | string | null
    status: string
  }

  export type ConnectedAccountUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    connectionId?: StringFieldUpdateOperationsInput | string
    neupid?: StringFieldUpdateOperationsInput | string
    displayName?: StringFieldUpdateOperationsInput | string
    displayImage?: NullableStringFieldUpdateOperationsInput | string | null
    lastActive?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastSynced?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: StringFieldUpdateOperationsInput | string
  }

  export type ConnectedAccountUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    connectionId?: StringFieldUpdateOperationsInput | string
    neupid?: StringFieldUpdateOperationsInput | string
    displayName?: StringFieldUpdateOperationsInput | string
    displayImage?: NullableStringFieldUpdateOperationsInput | string | null
    lastActive?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastSynced?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: StringFieldUpdateOperationsInput | string
  }

  export type AccountCreateInput = {
    id?: string
    displayName: string
    displayImage?: string | null
    neupid: string
    status: string
    emailAddresses?: EmailAddressCreateNestedManyWithoutAccountInput
  }

  export type AccountUncheckedCreateInput = {
    id?: string
    displayName: string
    displayImage?: string | null
    neupid: string
    status: string
    emailAddresses?: EmailAddressUncheckedCreateNestedManyWithoutAccountInput
  }

  export type AccountUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    displayName?: StringFieldUpdateOperationsInput | string
    displayImage?: NullableStringFieldUpdateOperationsInput | string | null
    neupid?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    emailAddresses?: EmailAddressUpdateManyWithoutAccountNestedInput
  }

  export type AccountUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    displayName?: StringFieldUpdateOperationsInput | string
    displayImage?: NullableStringFieldUpdateOperationsInput | string | null
    neupid?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    emailAddresses?: EmailAddressUncheckedUpdateManyWithoutAccountNestedInput
  }

  export type AccountCreateManyInput = {
    id?: string
    displayName: string
    displayImage?: string | null
    neupid: string
    status: string
  }

  export type AccountUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    displayName?: StringFieldUpdateOperationsInput | string
    displayImage?: NullableStringFieldUpdateOperationsInput | string | null
    neupid?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
  }

  export type AccountUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    displayName?: StringFieldUpdateOperationsInput | string
    displayImage?: NullableStringFieldUpdateOperationsInput | string | null
    neupid?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
  }

  export type IdentityCreateInput = {
    id?: string
    email: string
    name: string
    organizationMetadata?: JsonNullValueInput | InputJsonValue
    image?: string | null
    details?: JsonNullValueInput | InputJsonValue
    organization?: OrganizationIdentityCreateNestedOneWithoutIdentitiesInput
  }

  export type IdentityUncheckedCreateInput = {
    id?: string
    email: string
    name: string
    organizationId?: string | null
    organizationMetadata?: JsonNullValueInput | InputJsonValue
    image?: string | null
    details?: JsonNullValueInput | InputJsonValue
  }

  export type IdentityUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    organizationMetadata?: JsonNullValueInput | InputJsonValue
    image?: NullableStringFieldUpdateOperationsInput | string | null
    details?: JsonNullValueInput | InputJsonValue
    organization?: OrganizationIdentityUpdateOneWithoutIdentitiesNestedInput
  }

  export type IdentityUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    organizationId?: NullableStringFieldUpdateOperationsInput | string | null
    organizationMetadata?: JsonNullValueInput | InputJsonValue
    image?: NullableStringFieldUpdateOperationsInput | string | null
    details?: JsonNullValueInput | InputJsonValue
  }

  export type IdentityCreateManyInput = {
    id?: string
    email: string
    name: string
    organizationId?: string | null
    organizationMetadata?: JsonNullValueInput | InputJsonValue
    image?: string | null
    details?: JsonNullValueInput | InputJsonValue
  }

  export type IdentityUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    organizationMetadata?: JsonNullValueInput | InputJsonValue
    image?: NullableStringFieldUpdateOperationsInput | string | null
    details?: JsonNullValueInput | InputJsonValue
  }

  export type IdentityUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    organizationId?: NullableStringFieldUpdateOperationsInput | string | null
    organizationMetadata?: JsonNullValueInput | InputJsonValue
    image?: NullableStringFieldUpdateOperationsInput | string | null
    details?: JsonNullValueInput | InputJsonValue
  }

  export type OrganizationIdentityCreateInput = {
    id?: string
    name: string
    domain: string
    displayImage?: string | null
    identities?: IdentityCreateNestedManyWithoutOrganizationInput
  }

  export type OrganizationIdentityUncheckedCreateInput = {
    id?: string
    name: string
    domain: string
    displayImage?: string | null
    identities?: IdentityUncheckedCreateNestedManyWithoutOrganizationInput
  }

  export type OrganizationIdentityUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    domain?: StringFieldUpdateOperationsInput | string
    displayImage?: NullableStringFieldUpdateOperationsInput | string | null
    identities?: IdentityUpdateManyWithoutOrganizationNestedInput
  }

  export type OrganizationIdentityUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    domain?: StringFieldUpdateOperationsInput | string
    displayImage?: NullableStringFieldUpdateOperationsInput | string | null
    identities?: IdentityUncheckedUpdateManyWithoutOrganizationNestedInput
  }

  export type OrganizationIdentityCreateManyInput = {
    id?: string
    name: string
    domain: string
    displayImage?: string | null
  }

  export type OrganizationIdentityUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    domain?: StringFieldUpdateOperationsInput | string
    displayImage?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type OrganizationIdentityUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    domain?: StringFieldUpdateOperationsInput | string
    displayImage?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type DomainCreateInput = {
    id?: string
    domainName: string
    status: string
    emailAddresses?: EmailAddressCreateNestedManyWithoutDomainInput
  }

  export type DomainUncheckedCreateInput = {
    id?: string
    domainName: string
    status: string
    emailAddresses?: EmailAddressUncheckedCreateNestedManyWithoutDomainInput
  }

  export type DomainUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    domainName?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    emailAddresses?: EmailAddressUpdateManyWithoutDomainNestedInput
  }

  export type DomainUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    domainName?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    emailAddresses?: EmailAddressUncheckedUpdateManyWithoutDomainNestedInput
  }

  export type DomainCreateManyInput = {
    id?: string
    domainName: string
    status: string
  }

  export type DomainUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    domainName?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
  }

  export type DomainUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    domainName?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
  }

  export type EmailAddressCreateInput = {
    id?: string
    email: string
    status: string
    domain: DomainCreateNestedOneWithoutEmailAddressesInput
    account?: AccountCreateNestedOneWithoutEmailAddressesInput
    emailMessages?: EmailMessageCreateNestedManyWithoutEmailAddressInput
  }

  export type EmailAddressUncheckedCreateInput = {
    id?: string
    email: string
    domainId: string
    accountId?: string | null
    status: string
    emailMessages?: EmailMessageUncheckedCreateNestedManyWithoutEmailAddressInput
  }

  export type EmailAddressUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    domain?: DomainUpdateOneRequiredWithoutEmailAddressesNestedInput
    account?: AccountUpdateOneWithoutEmailAddressesNestedInput
    emailMessages?: EmailMessageUpdateManyWithoutEmailAddressNestedInput
  }

  export type EmailAddressUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    domainId?: StringFieldUpdateOperationsInput | string
    accountId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    emailMessages?: EmailMessageUncheckedUpdateManyWithoutEmailAddressNestedInput
  }

  export type EmailAddressCreateManyInput = {
    id?: string
    email: string
    domainId: string
    accountId?: string | null
    status: string
  }

  export type EmailAddressUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
  }

  export type EmailAddressUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    domainId?: StringFieldUpdateOperationsInput | string
    accountId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
  }

  export type EmailMessageCreateInput = {
    id?: string
    subject: string
    body: string
    attachments?: EmailMessageCreateattachmentsInput | InputJsonValue[]
    senderMeta?: JsonNullValueInput | InputJsonValue
    recipientMeta?: JsonNullValueInput | InputJsonValue
    meta?: JsonNullValueInput | InputJsonValue
    summary?: string | null
    truthfulScore?: number | null
    spamScore?: number | null
    direction?: $Enums.EmailMessageDirection
    status?: $Enums.EmailMessageStatus
    mailerIdentifier: string
    receivedAt?: Date | string
    emailAddress?: EmailAddressCreateNestedOneWithoutEmailMessagesInput
  }

  export type EmailMessageUncheckedCreateInput = {
    id?: string
    emailId?: string | null
    subject: string
    body: string
    attachments?: EmailMessageCreateattachmentsInput | InputJsonValue[]
    senderMeta?: JsonNullValueInput | InputJsonValue
    recipientMeta?: JsonNullValueInput | InputJsonValue
    meta?: JsonNullValueInput | InputJsonValue
    summary?: string | null
    truthfulScore?: number | null
    spamScore?: number | null
    direction?: $Enums.EmailMessageDirection
    status?: $Enums.EmailMessageStatus
    mailerIdentifier: string
    receivedAt?: Date | string
  }

  export type EmailMessageUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    subject?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    attachments?: EmailMessageUpdateattachmentsInput | InputJsonValue[]
    senderMeta?: JsonNullValueInput | InputJsonValue
    recipientMeta?: JsonNullValueInput | InputJsonValue
    meta?: JsonNullValueInput | InputJsonValue
    summary?: NullableStringFieldUpdateOperationsInput | string | null
    truthfulScore?: NullableIntFieldUpdateOperationsInput | number | null
    spamScore?: NullableIntFieldUpdateOperationsInput | number | null
    direction?: EnumEmailMessageDirectionFieldUpdateOperationsInput | $Enums.EmailMessageDirection
    status?: EnumEmailMessageStatusFieldUpdateOperationsInput | $Enums.EmailMessageStatus
    mailerIdentifier?: StringFieldUpdateOperationsInput | string
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    emailAddress?: EmailAddressUpdateOneWithoutEmailMessagesNestedInput
  }

  export type EmailMessageUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    emailId?: NullableStringFieldUpdateOperationsInput | string | null
    subject?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    attachments?: EmailMessageUpdateattachmentsInput | InputJsonValue[]
    senderMeta?: JsonNullValueInput | InputJsonValue
    recipientMeta?: JsonNullValueInput | InputJsonValue
    meta?: JsonNullValueInput | InputJsonValue
    summary?: NullableStringFieldUpdateOperationsInput | string | null
    truthfulScore?: NullableIntFieldUpdateOperationsInput | number | null
    spamScore?: NullableIntFieldUpdateOperationsInput | number | null
    direction?: EnumEmailMessageDirectionFieldUpdateOperationsInput | $Enums.EmailMessageDirection
    status?: EnumEmailMessageStatusFieldUpdateOperationsInput | $Enums.EmailMessageStatus
    mailerIdentifier?: StringFieldUpdateOperationsInput | string
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type EmailMessageCreateManyInput = {
    id?: string
    emailId?: string | null
    subject: string
    body: string
    attachments?: EmailMessageCreateattachmentsInput | InputJsonValue[]
    senderMeta?: JsonNullValueInput | InputJsonValue
    recipientMeta?: JsonNullValueInput | InputJsonValue
    meta?: JsonNullValueInput | InputJsonValue
    summary?: string | null
    truthfulScore?: number | null
    spamScore?: number | null
    direction?: $Enums.EmailMessageDirection
    status?: $Enums.EmailMessageStatus
    mailerIdentifier: string
    receivedAt?: Date | string
  }

  export type EmailMessageUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    subject?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    attachments?: EmailMessageUpdateattachmentsInput | InputJsonValue[]
    senderMeta?: JsonNullValueInput | InputJsonValue
    recipientMeta?: JsonNullValueInput | InputJsonValue
    meta?: JsonNullValueInput | InputJsonValue
    summary?: NullableStringFieldUpdateOperationsInput | string | null
    truthfulScore?: NullableIntFieldUpdateOperationsInput | number | null
    spamScore?: NullableIntFieldUpdateOperationsInput | number | null
    direction?: EnumEmailMessageDirectionFieldUpdateOperationsInput | $Enums.EmailMessageDirection
    status?: EnumEmailMessageStatusFieldUpdateOperationsInput | $Enums.EmailMessageStatus
    mailerIdentifier?: StringFieldUpdateOperationsInput | string
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type EmailMessageUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    emailId?: NullableStringFieldUpdateOperationsInput | string | null
    subject?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    attachments?: EmailMessageUpdateattachmentsInput | InputJsonValue[]
    senderMeta?: JsonNullValueInput | InputJsonValue
    recipientMeta?: JsonNullValueInput | InputJsonValue
    meta?: JsonNullValueInput | InputJsonValue
    summary?: NullableStringFieldUpdateOperationsInput | string | null
    truthfulScore?: NullableIntFieldUpdateOperationsInput | number | null
    spamScore?: NullableIntFieldUpdateOperationsInput | number | null
    direction?: EnumEmailMessageDirectionFieldUpdateOperationsInput | $Enums.EmailMessageDirection
    status?: EnumEmailMessageStatusFieldUpdateOperationsInput | $Enums.EmailMessageStatus
    mailerIdentifier?: StringFieldUpdateOperationsInput | string
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DraftEmailMessageCreateInput = {
    id?: string
    fromAddress: string
    to?: DraftEmailMessageCreatetoInput | string[]
    toCc?: DraftEmailMessageCreatetoCcInput | string[]
    toBcc?: DraftEmailMessageCreatetoBccInput | string[]
    replyTo?: string | null
    subject?: string
    body?: string
    attachments?: JsonNullValueInput | InputJsonValue
    account: ConnectedAccountCreateNestedOneWithoutDraftEmailMessagesInput
  }

  export type DraftEmailMessageUncheckedCreateInput = {
    id?: string
    accountId: string
    fromAddress: string
    to?: DraftEmailMessageCreatetoInput | string[]
    toCc?: DraftEmailMessageCreatetoCcInput | string[]
    toBcc?: DraftEmailMessageCreatetoBccInput | string[]
    replyTo?: string | null
    subject?: string
    body?: string
    attachments?: JsonNullValueInput | InputJsonValue
  }

  export type DraftEmailMessageUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    fromAddress?: StringFieldUpdateOperationsInput | string
    to?: DraftEmailMessageUpdatetoInput | string[]
    toCc?: DraftEmailMessageUpdatetoCcInput | string[]
    toBcc?: DraftEmailMessageUpdatetoBccInput | string[]
    replyTo?: NullableStringFieldUpdateOperationsInput | string | null
    subject?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    attachments?: JsonNullValueInput | InputJsonValue
    account?: ConnectedAccountUpdateOneRequiredWithoutDraftEmailMessagesNestedInput
  }

  export type DraftEmailMessageUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    accountId?: StringFieldUpdateOperationsInput | string
    fromAddress?: StringFieldUpdateOperationsInput | string
    to?: DraftEmailMessageUpdatetoInput | string[]
    toCc?: DraftEmailMessageUpdatetoCcInput | string[]
    toBcc?: DraftEmailMessageUpdatetoBccInput | string[]
    replyTo?: NullableStringFieldUpdateOperationsInput | string | null
    subject?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    attachments?: JsonNullValueInput | InputJsonValue
  }

  export type DraftEmailMessageCreateManyInput = {
    id?: string
    accountId: string
    fromAddress: string
    to?: DraftEmailMessageCreatetoInput | string[]
    toCc?: DraftEmailMessageCreatetoCcInput | string[]
    toBcc?: DraftEmailMessageCreatetoBccInput | string[]
    replyTo?: string | null
    subject?: string
    body?: string
    attachments?: JsonNullValueInput | InputJsonValue
  }

  export type DraftEmailMessageUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    fromAddress?: StringFieldUpdateOperationsInput | string
    to?: DraftEmailMessageUpdatetoInput | string[]
    toCc?: DraftEmailMessageUpdatetoCcInput | string[]
    toBcc?: DraftEmailMessageUpdatetoBccInput | string[]
    replyTo?: NullableStringFieldUpdateOperationsInput | string | null
    subject?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    attachments?: JsonNullValueInput | InputJsonValue
  }

  export type DraftEmailMessageUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    accountId?: StringFieldUpdateOperationsInput | string
    fromAddress?: StringFieldUpdateOperationsInput | string
    to?: DraftEmailMessageUpdatetoInput | string[]
    toCc?: DraftEmailMessageUpdatetoCcInput | string[]
    toBcc?: DraftEmailMessageUpdatetoBccInput | string[]
    replyTo?: NullableStringFieldUpdateOperationsInput | string | null
    subject?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    attachments?: JsonNullValueInput | InputJsonValue
  }

  export type EmailMessageUnacceptedCreateInput = {
    id?: string
    disposition: $Enums.EmailMessageUnacceptedDisposition
    summary: string
    body: string
    fromAddress: string
    to?: EmailMessageUnacceptedCreatetoInput | string[]
    reason: string
    identifier: string
    receivedAt?: Date | string
  }

  export type EmailMessageUnacceptedUncheckedCreateInput = {
    id?: string
    disposition: $Enums.EmailMessageUnacceptedDisposition
    summary: string
    body: string
    fromAddress: string
    to?: EmailMessageUnacceptedCreatetoInput | string[]
    reason: string
    identifier: string
    receivedAt?: Date | string
  }

  export type EmailMessageUnacceptedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    disposition?: EnumEmailMessageUnacceptedDispositionFieldUpdateOperationsInput | $Enums.EmailMessageUnacceptedDisposition
    summary?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    fromAddress?: StringFieldUpdateOperationsInput | string
    to?: EmailMessageUnacceptedUpdatetoInput | string[]
    reason?: StringFieldUpdateOperationsInput | string
    identifier?: StringFieldUpdateOperationsInput | string
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type EmailMessageUnacceptedUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    disposition?: EnumEmailMessageUnacceptedDispositionFieldUpdateOperationsInput | $Enums.EmailMessageUnacceptedDisposition
    summary?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    fromAddress?: StringFieldUpdateOperationsInput | string
    to?: EmailMessageUnacceptedUpdatetoInput | string[]
    reason?: StringFieldUpdateOperationsInput | string
    identifier?: StringFieldUpdateOperationsInput | string
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type EmailMessageUnacceptedCreateManyInput = {
    id?: string
    disposition: $Enums.EmailMessageUnacceptedDisposition
    summary: string
    body: string
    fromAddress: string
    to?: EmailMessageUnacceptedCreatetoInput | string[]
    reason: string
    identifier: string
    receivedAt?: Date | string
  }

  export type EmailMessageUnacceptedUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    disposition?: EnumEmailMessageUnacceptedDispositionFieldUpdateOperationsInput | $Enums.EmailMessageUnacceptedDisposition
    summary?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    fromAddress?: StringFieldUpdateOperationsInput | string
    to?: EmailMessageUnacceptedUpdatetoInput | string[]
    reason?: StringFieldUpdateOperationsInput | string
    identifier?: StringFieldUpdateOperationsInput | string
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type EmailMessageUnacceptedUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    disposition?: EnumEmailMessageUnacceptedDispositionFieldUpdateOperationsInput | $Enums.EmailMessageUnacceptedDisposition
    summary?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    fromAddress?: StringFieldUpdateOperationsInput | string
    to?: EmailMessageUnacceptedUpdatetoInput | string[]
    reason?: StringFieldUpdateOperationsInput | string
    identifier?: StringFieldUpdateOperationsInput | string
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MailboxCreateInput = {
    id?: string
    email: string
    createdOn: Date | string
    lastChecked?: Date | string | null
    mailBodies?: MailBodyCreateNestedManyWithoutMailboxInput
    smtpAccounts?: SmtpAccountCreateNestedManyWithoutMailboxInput
  }

  export type MailboxUncheckedCreateInput = {
    id?: string
    email: string
    createdOn: Date | string
    lastChecked?: Date | string | null
    mailBodies?: MailBodyUncheckedCreateNestedManyWithoutMailboxInput
    smtpAccounts?: SmtpAccountUncheckedCreateNestedManyWithoutMailboxInput
  }

  export type MailboxUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    createdOn?: DateTimeFieldUpdateOperationsInput | Date | string
    lastChecked?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    mailBodies?: MailBodyUpdateManyWithoutMailboxNestedInput
    smtpAccounts?: SmtpAccountUpdateManyWithoutMailboxNestedInput
  }

  export type MailboxUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    createdOn?: DateTimeFieldUpdateOperationsInput | Date | string
    lastChecked?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    mailBodies?: MailBodyUncheckedUpdateManyWithoutMailboxNestedInput
    smtpAccounts?: SmtpAccountUncheckedUpdateManyWithoutMailboxNestedInput
  }

  export type MailboxCreateManyInput = {
    id?: string
    email: string
    createdOn: Date | string
    lastChecked?: Date | string | null
  }

  export type MailboxUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    createdOn?: DateTimeFieldUpdateOperationsInput | Date | string
    lastChecked?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type MailboxUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    createdOn?: DateTimeFieldUpdateOperationsInput | Date | string
    lastChecked?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type MailBodyCreateInput = {
    id?: string
    subject: string
    body: string
    attachments?: MailBodyCreateattachmentsInput | InputJsonValue[]
    direction: string
    folder: string
    tags?: MailBodyCreatetagsInput | InputJsonValue[]
    doneOn?: Date | string | null
    status: string
    mailbox: MailboxCreateNestedOneWithoutMailBodiesInput
  }

  export type MailBodyUncheckedCreateInput = {
    id?: string
    owner: string
    subject: string
    body: string
    attachments?: MailBodyCreateattachmentsInput | InputJsonValue[]
    direction: string
    folder: string
    tags?: MailBodyCreatetagsInput | InputJsonValue[]
    doneOn?: Date | string | null
    status: string
  }

  export type MailBodyUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    subject?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    attachments?: MailBodyUpdateattachmentsInput | InputJsonValue[]
    direction?: StringFieldUpdateOperationsInput | string
    folder?: StringFieldUpdateOperationsInput | string
    tags?: MailBodyUpdatetagsInput | InputJsonValue[]
    doneOn?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: StringFieldUpdateOperationsInput | string
    mailbox?: MailboxUpdateOneRequiredWithoutMailBodiesNestedInput
  }

  export type MailBodyUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    owner?: StringFieldUpdateOperationsInput | string
    subject?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    attachments?: MailBodyUpdateattachmentsInput | InputJsonValue[]
    direction?: StringFieldUpdateOperationsInput | string
    folder?: StringFieldUpdateOperationsInput | string
    tags?: MailBodyUpdatetagsInput | InputJsonValue[]
    doneOn?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: StringFieldUpdateOperationsInput | string
  }

  export type MailBodyCreateManyInput = {
    id?: string
    owner: string
    subject: string
    body: string
    attachments?: MailBodyCreateattachmentsInput | InputJsonValue[]
    direction: string
    folder: string
    tags?: MailBodyCreatetagsInput | InputJsonValue[]
    doneOn?: Date | string | null
    status: string
  }

  export type MailBodyUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    subject?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    attachments?: MailBodyUpdateattachmentsInput | InputJsonValue[]
    direction?: StringFieldUpdateOperationsInput | string
    folder?: StringFieldUpdateOperationsInput | string
    tags?: MailBodyUpdatetagsInput | InputJsonValue[]
    doneOn?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: StringFieldUpdateOperationsInput | string
  }

  export type MailBodyUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    owner?: StringFieldUpdateOperationsInput | string
    subject?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    attachments?: MailBodyUpdateattachmentsInput | InputJsonValue[]
    direction?: StringFieldUpdateOperationsInput | string
    folder?: StringFieldUpdateOperationsInput | string
    tags?: MailBodyUpdatetagsInput | InputJsonValue[]
    doneOn?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: StringFieldUpdateOperationsInput | string
  }

  export type SmtpAccountCreateInput = {
    id?: string
    passphrase: string
    expiresOn?: Date | string | null
    status: string
    createdOn: Date | string
    account: ConnectedAccountCreateNestedOneWithoutSmtpAccountsInput
    mailbox: MailboxCreateNestedOneWithoutSmtpAccountsInput
  }

  export type SmtpAccountUncheckedCreateInput = {
    id?: string
    accountId: string
    mailboxId: string
    passphrase: string
    expiresOn?: Date | string | null
    status: string
    createdOn: Date | string
  }

  export type SmtpAccountUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    passphrase?: StringFieldUpdateOperationsInput | string
    expiresOn?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: StringFieldUpdateOperationsInput | string
    createdOn?: DateTimeFieldUpdateOperationsInput | Date | string
    account?: ConnectedAccountUpdateOneRequiredWithoutSmtpAccountsNestedInput
    mailbox?: MailboxUpdateOneRequiredWithoutSmtpAccountsNestedInput
  }

  export type SmtpAccountUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    accountId?: StringFieldUpdateOperationsInput | string
    mailboxId?: StringFieldUpdateOperationsInput | string
    passphrase?: StringFieldUpdateOperationsInput | string
    expiresOn?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: StringFieldUpdateOperationsInput | string
    createdOn?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SmtpAccountCreateManyInput = {
    id?: string
    accountId: string
    mailboxId: string
    passphrase: string
    expiresOn?: Date | string | null
    status: string
    createdOn: Date | string
  }

  export type SmtpAccountUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    passphrase?: StringFieldUpdateOperationsInput | string
    expiresOn?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: StringFieldUpdateOperationsInput | string
    createdOn?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SmtpAccountUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    accountId?: StringFieldUpdateOperationsInput | string
    mailboxId?: StringFieldUpdateOperationsInput | string
    passphrase?: StringFieldUpdateOperationsInput | string
    expiresOn?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: StringFieldUpdateOperationsInput | string
    createdOn?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type SmtpAccountListRelationFilter = {
    every?: SmtpAccountWhereInput
    some?: SmtpAccountWhereInput
    none?: SmtpAccountWhereInput
  }

  export type DraftEmailMessageListRelationFilter = {
    every?: DraftEmailMessageWhereInput
    some?: DraftEmailMessageWhereInput
    none?: DraftEmailMessageWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type SmtpAccountOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type DraftEmailMessageOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ConnectedAccountCountOrderByAggregateInput = {
    id?: SortOrder
    connectionId?: SortOrder
    neupid?: SortOrder
    displayName?: SortOrder
    displayImage?: SortOrder
    lastActive?: SortOrder
    lastSynced?: SortOrder
    status?: SortOrder
  }

  export type ConnectedAccountMaxOrderByAggregateInput = {
    id?: SortOrder
    connectionId?: SortOrder
    neupid?: SortOrder
    displayName?: SortOrder
    displayImage?: SortOrder
    lastActive?: SortOrder
    lastSynced?: SortOrder
    status?: SortOrder
  }

  export type ConnectedAccountMinOrderByAggregateInput = {
    id?: SortOrder
    connectionId?: SortOrder
    neupid?: SortOrder
    displayName?: SortOrder
    displayImage?: SortOrder
    lastActive?: SortOrder
    lastSynced?: SortOrder
    status?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type UuidFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidFilter<$PrismaModel> | string
  }

  export type EmailAddressListRelationFilter = {
    every?: EmailAddressWhereInput
    some?: EmailAddressWhereInput
    none?: EmailAddressWhereInput
  }

  export type EmailAddressOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type AccountCountOrderByAggregateInput = {
    id?: SortOrder
    displayName?: SortOrder
    displayImage?: SortOrder
    neupid?: SortOrder
    status?: SortOrder
  }

  export type AccountMaxOrderByAggregateInput = {
    id?: SortOrder
    displayName?: SortOrder
    displayImage?: SortOrder
    neupid?: SortOrder
    status?: SortOrder
  }

  export type AccountMinOrderByAggregateInput = {
    id?: SortOrder
    displayName?: SortOrder
    displayImage?: SortOrder
    neupid?: SortOrder
    status?: SortOrder
  }

  export type UuidWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type UuidNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidNullableFilter<$PrismaModel> | string | null
  }
  export type JsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonFilterBase<$PrismaModel>>, 'path'>>

  export type JsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type OrganizationIdentityNullableScalarRelationFilter = {
    is?: OrganizationIdentityWhereInput | null
    isNot?: OrganizationIdentityWhereInput | null
  }

  export type IdentityCountOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    name?: SortOrder
    organizationId?: SortOrder
    organizationMetadata?: SortOrder
    image?: SortOrder
    details?: SortOrder
  }

  export type IdentityMaxOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    name?: SortOrder
    organizationId?: SortOrder
    image?: SortOrder
  }

  export type IdentityMinOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    name?: SortOrder
    organizationId?: SortOrder
    image?: SortOrder
  }

  export type UuidNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }
  export type JsonWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedJsonFilter<$PrismaModel>
    _max?: NestedJsonFilter<$PrismaModel>
  }

  export type IdentityListRelationFilter = {
    every?: IdentityWhereInput
    some?: IdentityWhereInput
    none?: IdentityWhereInput
  }

  export type IdentityOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type OrganizationIdentityCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    domain?: SortOrder
    displayImage?: SortOrder
  }

  export type OrganizationIdentityMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    domain?: SortOrder
    displayImage?: SortOrder
  }

  export type OrganizationIdentityMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    domain?: SortOrder
    displayImage?: SortOrder
  }

  export type DomainCountOrderByAggregateInput = {
    id?: SortOrder
    domainName?: SortOrder
    status?: SortOrder
  }

  export type DomainMaxOrderByAggregateInput = {
    id?: SortOrder
    domainName?: SortOrder
    status?: SortOrder
  }

  export type DomainMinOrderByAggregateInput = {
    id?: SortOrder
    domainName?: SortOrder
    status?: SortOrder
  }

  export type DomainScalarRelationFilter = {
    is?: DomainWhereInput
    isNot?: DomainWhereInput
  }

  export type AccountNullableScalarRelationFilter = {
    is?: AccountWhereInput | null
    isNot?: AccountWhereInput | null
  }

  export type EmailMessageListRelationFilter = {
    every?: EmailMessageWhereInput
    some?: EmailMessageWhereInput
    none?: EmailMessageWhereInput
  }

  export type EmailMessageOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type EmailAddressCountOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    domainId?: SortOrder
    accountId?: SortOrder
    status?: SortOrder
  }

  export type EmailAddressMaxOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    domainId?: SortOrder
    accountId?: SortOrder
    status?: SortOrder
  }

  export type EmailAddressMinOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    domainId?: SortOrder
    accountId?: SortOrder
    status?: SortOrder
  }
  export type JsonNullableListFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableListFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableListFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableListFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableListFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableListFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue[] | ListJsonFieldRefInput<$PrismaModel> | null
    has?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    hasEvery?: InputJsonValue[] | ListJsonFieldRefInput<$PrismaModel>
    hasSome?: InputJsonValue[] | ListJsonFieldRefInput<$PrismaModel>
    isEmpty?: boolean
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type EnumEmailMessageDirectionFilter<$PrismaModel = never> = {
    equals?: $Enums.EmailMessageDirection | EnumEmailMessageDirectionFieldRefInput<$PrismaModel>
    in?: $Enums.EmailMessageDirection[] | ListEnumEmailMessageDirectionFieldRefInput<$PrismaModel>
    notIn?: $Enums.EmailMessageDirection[] | ListEnumEmailMessageDirectionFieldRefInput<$PrismaModel>
    not?: NestedEnumEmailMessageDirectionFilter<$PrismaModel> | $Enums.EmailMessageDirection
  }

  export type EnumEmailMessageStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.EmailMessageStatus | EnumEmailMessageStatusFieldRefInput<$PrismaModel>
    in?: $Enums.EmailMessageStatus[] | ListEnumEmailMessageStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.EmailMessageStatus[] | ListEnumEmailMessageStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumEmailMessageStatusFilter<$PrismaModel> | $Enums.EmailMessageStatus
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type EmailAddressNullableScalarRelationFilter = {
    is?: EmailAddressWhereInput | null
    isNot?: EmailAddressWhereInput | null
  }

  export type EmailMessageCountOrderByAggregateInput = {
    id?: SortOrder
    emailId?: SortOrder
    subject?: SortOrder
    body?: SortOrder
    attachments?: SortOrder
    senderMeta?: SortOrder
    recipientMeta?: SortOrder
    meta?: SortOrder
    summary?: SortOrder
    truthfulScore?: SortOrder
    spamScore?: SortOrder
    direction?: SortOrder
    status?: SortOrder
    mailerIdentifier?: SortOrder
    receivedAt?: SortOrder
  }

  export type EmailMessageAvgOrderByAggregateInput = {
    truthfulScore?: SortOrder
    spamScore?: SortOrder
  }

  export type EmailMessageMaxOrderByAggregateInput = {
    id?: SortOrder
    emailId?: SortOrder
    subject?: SortOrder
    body?: SortOrder
    summary?: SortOrder
    truthfulScore?: SortOrder
    spamScore?: SortOrder
    direction?: SortOrder
    status?: SortOrder
    mailerIdentifier?: SortOrder
    receivedAt?: SortOrder
  }

  export type EmailMessageMinOrderByAggregateInput = {
    id?: SortOrder
    emailId?: SortOrder
    subject?: SortOrder
    body?: SortOrder
    summary?: SortOrder
    truthfulScore?: SortOrder
    spamScore?: SortOrder
    direction?: SortOrder
    status?: SortOrder
    mailerIdentifier?: SortOrder
    receivedAt?: SortOrder
  }

  export type EmailMessageSumOrderByAggregateInput = {
    truthfulScore?: SortOrder
    spamScore?: SortOrder
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type EnumEmailMessageDirectionWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.EmailMessageDirection | EnumEmailMessageDirectionFieldRefInput<$PrismaModel>
    in?: $Enums.EmailMessageDirection[] | ListEnumEmailMessageDirectionFieldRefInput<$PrismaModel>
    notIn?: $Enums.EmailMessageDirection[] | ListEnumEmailMessageDirectionFieldRefInput<$PrismaModel>
    not?: NestedEnumEmailMessageDirectionWithAggregatesFilter<$PrismaModel> | $Enums.EmailMessageDirection
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumEmailMessageDirectionFilter<$PrismaModel>
    _max?: NestedEnumEmailMessageDirectionFilter<$PrismaModel>
  }

  export type EnumEmailMessageStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.EmailMessageStatus | EnumEmailMessageStatusFieldRefInput<$PrismaModel>
    in?: $Enums.EmailMessageStatus[] | ListEnumEmailMessageStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.EmailMessageStatus[] | ListEnumEmailMessageStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumEmailMessageStatusWithAggregatesFilter<$PrismaModel> | $Enums.EmailMessageStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumEmailMessageStatusFilter<$PrismaModel>
    _max?: NestedEnumEmailMessageStatusFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type StringNullableListFilter<$PrismaModel = never> = {
    equals?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    has?: string | StringFieldRefInput<$PrismaModel> | null
    hasEvery?: string[] | ListStringFieldRefInput<$PrismaModel>
    hasSome?: string[] | ListStringFieldRefInput<$PrismaModel>
    isEmpty?: boolean
  }

  export type ConnectedAccountScalarRelationFilter = {
    is?: ConnectedAccountWhereInput
    isNot?: ConnectedAccountWhereInput
  }

  export type DraftEmailMessageCountOrderByAggregateInput = {
    id?: SortOrder
    accountId?: SortOrder
    fromAddress?: SortOrder
    to?: SortOrder
    toCc?: SortOrder
    toBcc?: SortOrder
    replyTo?: SortOrder
    subject?: SortOrder
    body?: SortOrder
    attachments?: SortOrder
  }

  export type DraftEmailMessageMaxOrderByAggregateInput = {
    id?: SortOrder
    accountId?: SortOrder
    fromAddress?: SortOrder
    replyTo?: SortOrder
    subject?: SortOrder
    body?: SortOrder
  }

  export type DraftEmailMessageMinOrderByAggregateInput = {
    id?: SortOrder
    accountId?: SortOrder
    fromAddress?: SortOrder
    replyTo?: SortOrder
    subject?: SortOrder
    body?: SortOrder
  }

  export type EnumEmailMessageUnacceptedDispositionFilter<$PrismaModel = never> = {
    equals?: $Enums.EmailMessageUnacceptedDisposition | EnumEmailMessageUnacceptedDispositionFieldRefInput<$PrismaModel>
    in?: $Enums.EmailMessageUnacceptedDisposition[] | ListEnumEmailMessageUnacceptedDispositionFieldRefInput<$PrismaModel>
    notIn?: $Enums.EmailMessageUnacceptedDisposition[] | ListEnumEmailMessageUnacceptedDispositionFieldRefInput<$PrismaModel>
    not?: NestedEnumEmailMessageUnacceptedDispositionFilter<$PrismaModel> | $Enums.EmailMessageUnacceptedDisposition
  }

  export type EmailMessageUnacceptedCountOrderByAggregateInput = {
    id?: SortOrder
    disposition?: SortOrder
    summary?: SortOrder
    body?: SortOrder
    fromAddress?: SortOrder
    to?: SortOrder
    reason?: SortOrder
    identifier?: SortOrder
    receivedAt?: SortOrder
  }

  export type EmailMessageUnacceptedMaxOrderByAggregateInput = {
    id?: SortOrder
    disposition?: SortOrder
    summary?: SortOrder
    body?: SortOrder
    fromAddress?: SortOrder
    reason?: SortOrder
    identifier?: SortOrder
    receivedAt?: SortOrder
  }

  export type EmailMessageUnacceptedMinOrderByAggregateInput = {
    id?: SortOrder
    disposition?: SortOrder
    summary?: SortOrder
    body?: SortOrder
    fromAddress?: SortOrder
    reason?: SortOrder
    identifier?: SortOrder
    receivedAt?: SortOrder
  }

  export type EnumEmailMessageUnacceptedDispositionWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.EmailMessageUnacceptedDisposition | EnumEmailMessageUnacceptedDispositionFieldRefInput<$PrismaModel>
    in?: $Enums.EmailMessageUnacceptedDisposition[] | ListEnumEmailMessageUnacceptedDispositionFieldRefInput<$PrismaModel>
    notIn?: $Enums.EmailMessageUnacceptedDisposition[] | ListEnumEmailMessageUnacceptedDispositionFieldRefInput<$PrismaModel>
    not?: NestedEnumEmailMessageUnacceptedDispositionWithAggregatesFilter<$PrismaModel> | $Enums.EmailMessageUnacceptedDisposition
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumEmailMessageUnacceptedDispositionFilter<$PrismaModel>
    _max?: NestedEnumEmailMessageUnacceptedDispositionFilter<$PrismaModel>
  }

  export type MailBodyListRelationFilter = {
    every?: MailBodyWhereInput
    some?: MailBodyWhereInput
    none?: MailBodyWhereInput
  }

  export type MailBodyOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type MailboxCountOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    createdOn?: SortOrder
    lastChecked?: SortOrder
  }

  export type MailboxMaxOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    createdOn?: SortOrder
    lastChecked?: SortOrder
  }

  export type MailboxMinOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    createdOn?: SortOrder
    lastChecked?: SortOrder
  }

  export type MailboxScalarRelationFilter = {
    is?: MailboxWhereInput
    isNot?: MailboxWhereInput
  }

  export type MailBodyCountOrderByAggregateInput = {
    id?: SortOrder
    owner?: SortOrder
    subject?: SortOrder
    body?: SortOrder
    attachments?: SortOrder
    direction?: SortOrder
    folder?: SortOrder
    tags?: SortOrder
    doneOn?: SortOrder
    status?: SortOrder
  }

  export type MailBodyMaxOrderByAggregateInput = {
    id?: SortOrder
    owner?: SortOrder
    subject?: SortOrder
    body?: SortOrder
    direction?: SortOrder
    folder?: SortOrder
    doneOn?: SortOrder
    status?: SortOrder
  }

  export type MailBodyMinOrderByAggregateInput = {
    id?: SortOrder
    owner?: SortOrder
    subject?: SortOrder
    body?: SortOrder
    direction?: SortOrder
    folder?: SortOrder
    doneOn?: SortOrder
    status?: SortOrder
  }

  export type SmtpAccountCountOrderByAggregateInput = {
    id?: SortOrder
    accountId?: SortOrder
    mailboxId?: SortOrder
    passphrase?: SortOrder
    expiresOn?: SortOrder
    status?: SortOrder
    createdOn?: SortOrder
  }

  export type SmtpAccountMaxOrderByAggregateInput = {
    id?: SortOrder
    accountId?: SortOrder
    mailboxId?: SortOrder
    passphrase?: SortOrder
    expiresOn?: SortOrder
    status?: SortOrder
    createdOn?: SortOrder
  }

  export type SmtpAccountMinOrderByAggregateInput = {
    id?: SortOrder
    accountId?: SortOrder
    mailboxId?: SortOrder
    passphrase?: SortOrder
    expiresOn?: SortOrder
    status?: SortOrder
    createdOn?: SortOrder
  }

  export type SmtpAccountCreateNestedManyWithoutAccountInput = {
    create?: XOR<SmtpAccountCreateWithoutAccountInput, SmtpAccountUncheckedCreateWithoutAccountInput> | SmtpAccountCreateWithoutAccountInput[] | SmtpAccountUncheckedCreateWithoutAccountInput[]
    connectOrCreate?: SmtpAccountCreateOrConnectWithoutAccountInput | SmtpAccountCreateOrConnectWithoutAccountInput[]
    createMany?: SmtpAccountCreateManyAccountInputEnvelope
    connect?: SmtpAccountWhereUniqueInput | SmtpAccountWhereUniqueInput[]
  }

  export type DraftEmailMessageCreateNestedManyWithoutAccountInput = {
    create?: XOR<DraftEmailMessageCreateWithoutAccountInput, DraftEmailMessageUncheckedCreateWithoutAccountInput> | DraftEmailMessageCreateWithoutAccountInput[] | DraftEmailMessageUncheckedCreateWithoutAccountInput[]
    connectOrCreate?: DraftEmailMessageCreateOrConnectWithoutAccountInput | DraftEmailMessageCreateOrConnectWithoutAccountInput[]
    createMany?: DraftEmailMessageCreateManyAccountInputEnvelope
    connect?: DraftEmailMessageWhereUniqueInput | DraftEmailMessageWhereUniqueInput[]
  }

  export type SmtpAccountUncheckedCreateNestedManyWithoutAccountInput = {
    create?: XOR<SmtpAccountCreateWithoutAccountInput, SmtpAccountUncheckedCreateWithoutAccountInput> | SmtpAccountCreateWithoutAccountInput[] | SmtpAccountUncheckedCreateWithoutAccountInput[]
    connectOrCreate?: SmtpAccountCreateOrConnectWithoutAccountInput | SmtpAccountCreateOrConnectWithoutAccountInput[]
    createMany?: SmtpAccountCreateManyAccountInputEnvelope
    connect?: SmtpAccountWhereUniqueInput | SmtpAccountWhereUniqueInput[]
  }

  export type DraftEmailMessageUncheckedCreateNestedManyWithoutAccountInput = {
    create?: XOR<DraftEmailMessageCreateWithoutAccountInput, DraftEmailMessageUncheckedCreateWithoutAccountInput> | DraftEmailMessageCreateWithoutAccountInput[] | DraftEmailMessageUncheckedCreateWithoutAccountInput[]
    connectOrCreate?: DraftEmailMessageCreateOrConnectWithoutAccountInput | DraftEmailMessageCreateOrConnectWithoutAccountInput[]
    createMany?: DraftEmailMessageCreateManyAccountInputEnvelope
    connect?: DraftEmailMessageWhereUniqueInput | DraftEmailMessageWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type SmtpAccountUpdateManyWithoutAccountNestedInput = {
    create?: XOR<SmtpAccountCreateWithoutAccountInput, SmtpAccountUncheckedCreateWithoutAccountInput> | SmtpAccountCreateWithoutAccountInput[] | SmtpAccountUncheckedCreateWithoutAccountInput[]
    connectOrCreate?: SmtpAccountCreateOrConnectWithoutAccountInput | SmtpAccountCreateOrConnectWithoutAccountInput[]
    upsert?: SmtpAccountUpsertWithWhereUniqueWithoutAccountInput | SmtpAccountUpsertWithWhereUniqueWithoutAccountInput[]
    createMany?: SmtpAccountCreateManyAccountInputEnvelope
    set?: SmtpAccountWhereUniqueInput | SmtpAccountWhereUniqueInput[]
    disconnect?: SmtpAccountWhereUniqueInput | SmtpAccountWhereUniqueInput[]
    delete?: SmtpAccountWhereUniqueInput | SmtpAccountWhereUniqueInput[]
    connect?: SmtpAccountWhereUniqueInput | SmtpAccountWhereUniqueInput[]
    update?: SmtpAccountUpdateWithWhereUniqueWithoutAccountInput | SmtpAccountUpdateWithWhereUniqueWithoutAccountInput[]
    updateMany?: SmtpAccountUpdateManyWithWhereWithoutAccountInput | SmtpAccountUpdateManyWithWhereWithoutAccountInput[]
    deleteMany?: SmtpAccountScalarWhereInput | SmtpAccountScalarWhereInput[]
  }

  export type DraftEmailMessageUpdateManyWithoutAccountNestedInput = {
    create?: XOR<DraftEmailMessageCreateWithoutAccountInput, DraftEmailMessageUncheckedCreateWithoutAccountInput> | DraftEmailMessageCreateWithoutAccountInput[] | DraftEmailMessageUncheckedCreateWithoutAccountInput[]
    connectOrCreate?: DraftEmailMessageCreateOrConnectWithoutAccountInput | DraftEmailMessageCreateOrConnectWithoutAccountInput[]
    upsert?: DraftEmailMessageUpsertWithWhereUniqueWithoutAccountInput | DraftEmailMessageUpsertWithWhereUniqueWithoutAccountInput[]
    createMany?: DraftEmailMessageCreateManyAccountInputEnvelope
    set?: DraftEmailMessageWhereUniqueInput | DraftEmailMessageWhereUniqueInput[]
    disconnect?: DraftEmailMessageWhereUniqueInput | DraftEmailMessageWhereUniqueInput[]
    delete?: DraftEmailMessageWhereUniqueInput | DraftEmailMessageWhereUniqueInput[]
    connect?: DraftEmailMessageWhereUniqueInput | DraftEmailMessageWhereUniqueInput[]
    update?: DraftEmailMessageUpdateWithWhereUniqueWithoutAccountInput | DraftEmailMessageUpdateWithWhereUniqueWithoutAccountInput[]
    updateMany?: DraftEmailMessageUpdateManyWithWhereWithoutAccountInput | DraftEmailMessageUpdateManyWithWhereWithoutAccountInput[]
    deleteMany?: DraftEmailMessageScalarWhereInput | DraftEmailMessageScalarWhereInput[]
  }

  export type SmtpAccountUncheckedUpdateManyWithoutAccountNestedInput = {
    create?: XOR<SmtpAccountCreateWithoutAccountInput, SmtpAccountUncheckedCreateWithoutAccountInput> | SmtpAccountCreateWithoutAccountInput[] | SmtpAccountUncheckedCreateWithoutAccountInput[]
    connectOrCreate?: SmtpAccountCreateOrConnectWithoutAccountInput | SmtpAccountCreateOrConnectWithoutAccountInput[]
    upsert?: SmtpAccountUpsertWithWhereUniqueWithoutAccountInput | SmtpAccountUpsertWithWhereUniqueWithoutAccountInput[]
    createMany?: SmtpAccountCreateManyAccountInputEnvelope
    set?: SmtpAccountWhereUniqueInput | SmtpAccountWhereUniqueInput[]
    disconnect?: SmtpAccountWhereUniqueInput | SmtpAccountWhereUniqueInput[]
    delete?: SmtpAccountWhereUniqueInput | SmtpAccountWhereUniqueInput[]
    connect?: SmtpAccountWhereUniqueInput | SmtpAccountWhereUniqueInput[]
    update?: SmtpAccountUpdateWithWhereUniqueWithoutAccountInput | SmtpAccountUpdateWithWhereUniqueWithoutAccountInput[]
    updateMany?: SmtpAccountUpdateManyWithWhereWithoutAccountInput | SmtpAccountUpdateManyWithWhereWithoutAccountInput[]
    deleteMany?: SmtpAccountScalarWhereInput | SmtpAccountScalarWhereInput[]
  }

  export type DraftEmailMessageUncheckedUpdateManyWithoutAccountNestedInput = {
    create?: XOR<DraftEmailMessageCreateWithoutAccountInput, DraftEmailMessageUncheckedCreateWithoutAccountInput> | DraftEmailMessageCreateWithoutAccountInput[] | DraftEmailMessageUncheckedCreateWithoutAccountInput[]
    connectOrCreate?: DraftEmailMessageCreateOrConnectWithoutAccountInput | DraftEmailMessageCreateOrConnectWithoutAccountInput[]
    upsert?: DraftEmailMessageUpsertWithWhereUniqueWithoutAccountInput | DraftEmailMessageUpsertWithWhereUniqueWithoutAccountInput[]
    createMany?: DraftEmailMessageCreateManyAccountInputEnvelope
    set?: DraftEmailMessageWhereUniqueInput | DraftEmailMessageWhereUniqueInput[]
    disconnect?: DraftEmailMessageWhereUniqueInput | DraftEmailMessageWhereUniqueInput[]
    delete?: DraftEmailMessageWhereUniqueInput | DraftEmailMessageWhereUniqueInput[]
    connect?: DraftEmailMessageWhereUniqueInput | DraftEmailMessageWhereUniqueInput[]
    update?: DraftEmailMessageUpdateWithWhereUniqueWithoutAccountInput | DraftEmailMessageUpdateWithWhereUniqueWithoutAccountInput[]
    updateMany?: DraftEmailMessageUpdateManyWithWhereWithoutAccountInput | DraftEmailMessageUpdateManyWithWhereWithoutAccountInput[]
    deleteMany?: DraftEmailMessageScalarWhereInput | DraftEmailMessageScalarWhereInput[]
  }

  export type EmailAddressCreateNestedManyWithoutAccountInput = {
    create?: XOR<EmailAddressCreateWithoutAccountInput, EmailAddressUncheckedCreateWithoutAccountInput> | EmailAddressCreateWithoutAccountInput[] | EmailAddressUncheckedCreateWithoutAccountInput[]
    connectOrCreate?: EmailAddressCreateOrConnectWithoutAccountInput | EmailAddressCreateOrConnectWithoutAccountInput[]
    createMany?: EmailAddressCreateManyAccountInputEnvelope
    connect?: EmailAddressWhereUniqueInput | EmailAddressWhereUniqueInput[]
  }

  export type EmailAddressUncheckedCreateNestedManyWithoutAccountInput = {
    create?: XOR<EmailAddressCreateWithoutAccountInput, EmailAddressUncheckedCreateWithoutAccountInput> | EmailAddressCreateWithoutAccountInput[] | EmailAddressUncheckedCreateWithoutAccountInput[]
    connectOrCreate?: EmailAddressCreateOrConnectWithoutAccountInput | EmailAddressCreateOrConnectWithoutAccountInput[]
    createMany?: EmailAddressCreateManyAccountInputEnvelope
    connect?: EmailAddressWhereUniqueInput | EmailAddressWhereUniqueInput[]
  }

  export type EmailAddressUpdateManyWithoutAccountNestedInput = {
    create?: XOR<EmailAddressCreateWithoutAccountInput, EmailAddressUncheckedCreateWithoutAccountInput> | EmailAddressCreateWithoutAccountInput[] | EmailAddressUncheckedCreateWithoutAccountInput[]
    connectOrCreate?: EmailAddressCreateOrConnectWithoutAccountInput | EmailAddressCreateOrConnectWithoutAccountInput[]
    upsert?: EmailAddressUpsertWithWhereUniqueWithoutAccountInput | EmailAddressUpsertWithWhereUniqueWithoutAccountInput[]
    createMany?: EmailAddressCreateManyAccountInputEnvelope
    set?: EmailAddressWhereUniqueInput | EmailAddressWhereUniqueInput[]
    disconnect?: EmailAddressWhereUniqueInput | EmailAddressWhereUniqueInput[]
    delete?: EmailAddressWhereUniqueInput | EmailAddressWhereUniqueInput[]
    connect?: EmailAddressWhereUniqueInput | EmailAddressWhereUniqueInput[]
    update?: EmailAddressUpdateWithWhereUniqueWithoutAccountInput | EmailAddressUpdateWithWhereUniqueWithoutAccountInput[]
    updateMany?: EmailAddressUpdateManyWithWhereWithoutAccountInput | EmailAddressUpdateManyWithWhereWithoutAccountInput[]
    deleteMany?: EmailAddressScalarWhereInput | EmailAddressScalarWhereInput[]
  }

  export type EmailAddressUncheckedUpdateManyWithoutAccountNestedInput = {
    create?: XOR<EmailAddressCreateWithoutAccountInput, EmailAddressUncheckedCreateWithoutAccountInput> | EmailAddressCreateWithoutAccountInput[] | EmailAddressUncheckedCreateWithoutAccountInput[]
    connectOrCreate?: EmailAddressCreateOrConnectWithoutAccountInput | EmailAddressCreateOrConnectWithoutAccountInput[]
    upsert?: EmailAddressUpsertWithWhereUniqueWithoutAccountInput | EmailAddressUpsertWithWhereUniqueWithoutAccountInput[]
    createMany?: EmailAddressCreateManyAccountInputEnvelope
    set?: EmailAddressWhereUniqueInput | EmailAddressWhereUniqueInput[]
    disconnect?: EmailAddressWhereUniqueInput | EmailAddressWhereUniqueInput[]
    delete?: EmailAddressWhereUniqueInput | EmailAddressWhereUniqueInput[]
    connect?: EmailAddressWhereUniqueInput | EmailAddressWhereUniqueInput[]
    update?: EmailAddressUpdateWithWhereUniqueWithoutAccountInput | EmailAddressUpdateWithWhereUniqueWithoutAccountInput[]
    updateMany?: EmailAddressUpdateManyWithWhereWithoutAccountInput | EmailAddressUpdateManyWithWhereWithoutAccountInput[]
    deleteMany?: EmailAddressScalarWhereInput | EmailAddressScalarWhereInput[]
  }

  export type OrganizationIdentityCreateNestedOneWithoutIdentitiesInput = {
    create?: XOR<OrganizationIdentityCreateWithoutIdentitiesInput, OrganizationIdentityUncheckedCreateWithoutIdentitiesInput>
    connectOrCreate?: OrganizationIdentityCreateOrConnectWithoutIdentitiesInput
    connect?: OrganizationIdentityWhereUniqueInput
  }

  export type OrganizationIdentityUpdateOneWithoutIdentitiesNestedInput = {
    create?: XOR<OrganizationIdentityCreateWithoutIdentitiesInput, OrganizationIdentityUncheckedCreateWithoutIdentitiesInput>
    connectOrCreate?: OrganizationIdentityCreateOrConnectWithoutIdentitiesInput
    upsert?: OrganizationIdentityUpsertWithoutIdentitiesInput
    disconnect?: OrganizationIdentityWhereInput | boolean
    delete?: OrganizationIdentityWhereInput | boolean
    connect?: OrganizationIdentityWhereUniqueInput
    update?: XOR<XOR<OrganizationIdentityUpdateToOneWithWhereWithoutIdentitiesInput, OrganizationIdentityUpdateWithoutIdentitiesInput>, OrganizationIdentityUncheckedUpdateWithoutIdentitiesInput>
  }

  export type IdentityCreateNestedManyWithoutOrganizationInput = {
    create?: XOR<IdentityCreateWithoutOrganizationInput, IdentityUncheckedCreateWithoutOrganizationInput> | IdentityCreateWithoutOrganizationInput[] | IdentityUncheckedCreateWithoutOrganizationInput[]
    connectOrCreate?: IdentityCreateOrConnectWithoutOrganizationInput | IdentityCreateOrConnectWithoutOrganizationInput[]
    createMany?: IdentityCreateManyOrganizationInputEnvelope
    connect?: IdentityWhereUniqueInput | IdentityWhereUniqueInput[]
  }

  export type IdentityUncheckedCreateNestedManyWithoutOrganizationInput = {
    create?: XOR<IdentityCreateWithoutOrganizationInput, IdentityUncheckedCreateWithoutOrganizationInput> | IdentityCreateWithoutOrganizationInput[] | IdentityUncheckedCreateWithoutOrganizationInput[]
    connectOrCreate?: IdentityCreateOrConnectWithoutOrganizationInput | IdentityCreateOrConnectWithoutOrganizationInput[]
    createMany?: IdentityCreateManyOrganizationInputEnvelope
    connect?: IdentityWhereUniqueInput | IdentityWhereUniqueInput[]
  }

  export type IdentityUpdateManyWithoutOrganizationNestedInput = {
    create?: XOR<IdentityCreateWithoutOrganizationInput, IdentityUncheckedCreateWithoutOrganizationInput> | IdentityCreateWithoutOrganizationInput[] | IdentityUncheckedCreateWithoutOrganizationInput[]
    connectOrCreate?: IdentityCreateOrConnectWithoutOrganizationInput | IdentityCreateOrConnectWithoutOrganizationInput[]
    upsert?: IdentityUpsertWithWhereUniqueWithoutOrganizationInput | IdentityUpsertWithWhereUniqueWithoutOrganizationInput[]
    createMany?: IdentityCreateManyOrganizationInputEnvelope
    set?: IdentityWhereUniqueInput | IdentityWhereUniqueInput[]
    disconnect?: IdentityWhereUniqueInput | IdentityWhereUniqueInput[]
    delete?: IdentityWhereUniqueInput | IdentityWhereUniqueInput[]
    connect?: IdentityWhereUniqueInput | IdentityWhereUniqueInput[]
    update?: IdentityUpdateWithWhereUniqueWithoutOrganizationInput | IdentityUpdateWithWhereUniqueWithoutOrganizationInput[]
    updateMany?: IdentityUpdateManyWithWhereWithoutOrganizationInput | IdentityUpdateManyWithWhereWithoutOrganizationInput[]
    deleteMany?: IdentityScalarWhereInput | IdentityScalarWhereInput[]
  }

  export type IdentityUncheckedUpdateManyWithoutOrganizationNestedInput = {
    create?: XOR<IdentityCreateWithoutOrganizationInput, IdentityUncheckedCreateWithoutOrganizationInput> | IdentityCreateWithoutOrganizationInput[] | IdentityUncheckedCreateWithoutOrganizationInput[]
    connectOrCreate?: IdentityCreateOrConnectWithoutOrganizationInput | IdentityCreateOrConnectWithoutOrganizationInput[]
    upsert?: IdentityUpsertWithWhereUniqueWithoutOrganizationInput | IdentityUpsertWithWhereUniqueWithoutOrganizationInput[]
    createMany?: IdentityCreateManyOrganizationInputEnvelope
    set?: IdentityWhereUniqueInput | IdentityWhereUniqueInput[]
    disconnect?: IdentityWhereUniqueInput | IdentityWhereUniqueInput[]
    delete?: IdentityWhereUniqueInput | IdentityWhereUniqueInput[]
    connect?: IdentityWhereUniqueInput | IdentityWhereUniqueInput[]
    update?: IdentityUpdateWithWhereUniqueWithoutOrganizationInput | IdentityUpdateWithWhereUniqueWithoutOrganizationInput[]
    updateMany?: IdentityUpdateManyWithWhereWithoutOrganizationInput | IdentityUpdateManyWithWhereWithoutOrganizationInput[]
    deleteMany?: IdentityScalarWhereInput | IdentityScalarWhereInput[]
  }

  export type EmailAddressCreateNestedManyWithoutDomainInput = {
    create?: XOR<EmailAddressCreateWithoutDomainInput, EmailAddressUncheckedCreateWithoutDomainInput> | EmailAddressCreateWithoutDomainInput[] | EmailAddressUncheckedCreateWithoutDomainInput[]
    connectOrCreate?: EmailAddressCreateOrConnectWithoutDomainInput | EmailAddressCreateOrConnectWithoutDomainInput[]
    createMany?: EmailAddressCreateManyDomainInputEnvelope
    connect?: EmailAddressWhereUniqueInput | EmailAddressWhereUniqueInput[]
  }

  export type EmailAddressUncheckedCreateNestedManyWithoutDomainInput = {
    create?: XOR<EmailAddressCreateWithoutDomainInput, EmailAddressUncheckedCreateWithoutDomainInput> | EmailAddressCreateWithoutDomainInput[] | EmailAddressUncheckedCreateWithoutDomainInput[]
    connectOrCreate?: EmailAddressCreateOrConnectWithoutDomainInput | EmailAddressCreateOrConnectWithoutDomainInput[]
    createMany?: EmailAddressCreateManyDomainInputEnvelope
    connect?: EmailAddressWhereUniqueInput | EmailAddressWhereUniqueInput[]
  }

  export type EmailAddressUpdateManyWithoutDomainNestedInput = {
    create?: XOR<EmailAddressCreateWithoutDomainInput, EmailAddressUncheckedCreateWithoutDomainInput> | EmailAddressCreateWithoutDomainInput[] | EmailAddressUncheckedCreateWithoutDomainInput[]
    connectOrCreate?: EmailAddressCreateOrConnectWithoutDomainInput | EmailAddressCreateOrConnectWithoutDomainInput[]
    upsert?: EmailAddressUpsertWithWhereUniqueWithoutDomainInput | EmailAddressUpsertWithWhereUniqueWithoutDomainInput[]
    createMany?: EmailAddressCreateManyDomainInputEnvelope
    set?: EmailAddressWhereUniqueInput | EmailAddressWhereUniqueInput[]
    disconnect?: EmailAddressWhereUniqueInput | EmailAddressWhereUniqueInput[]
    delete?: EmailAddressWhereUniqueInput | EmailAddressWhereUniqueInput[]
    connect?: EmailAddressWhereUniqueInput | EmailAddressWhereUniqueInput[]
    update?: EmailAddressUpdateWithWhereUniqueWithoutDomainInput | EmailAddressUpdateWithWhereUniqueWithoutDomainInput[]
    updateMany?: EmailAddressUpdateManyWithWhereWithoutDomainInput | EmailAddressUpdateManyWithWhereWithoutDomainInput[]
    deleteMany?: EmailAddressScalarWhereInput | EmailAddressScalarWhereInput[]
  }

  export type EmailAddressUncheckedUpdateManyWithoutDomainNestedInput = {
    create?: XOR<EmailAddressCreateWithoutDomainInput, EmailAddressUncheckedCreateWithoutDomainInput> | EmailAddressCreateWithoutDomainInput[] | EmailAddressUncheckedCreateWithoutDomainInput[]
    connectOrCreate?: EmailAddressCreateOrConnectWithoutDomainInput | EmailAddressCreateOrConnectWithoutDomainInput[]
    upsert?: EmailAddressUpsertWithWhereUniqueWithoutDomainInput | EmailAddressUpsertWithWhereUniqueWithoutDomainInput[]
    createMany?: EmailAddressCreateManyDomainInputEnvelope
    set?: EmailAddressWhereUniqueInput | EmailAddressWhereUniqueInput[]
    disconnect?: EmailAddressWhereUniqueInput | EmailAddressWhereUniqueInput[]
    delete?: EmailAddressWhereUniqueInput | EmailAddressWhereUniqueInput[]
    connect?: EmailAddressWhereUniqueInput | EmailAddressWhereUniqueInput[]
    update?: EmailAddressUpdateWithWhereUniqueWithoutDomainInput | EmailAddressUpdateWithWhereUniqueWithoutDomainInput[]
    updateMany?: EmailAddressUpdateManyWithWhereWithoutDomainInput | EmailAddressUpdateManyWithWhereWithoutDomainInput[]
    deleteMany?: EmailAddressScalarWhereInput | EmailAddressScalarWhereInput[]
  }

  export type DomainCreateNestedOneWithoutEmailAddressesInput = {
    create?: XOR<DomainCreateWithoutEmailAddressesInput, DomainUncheckedCreateWithoutEmailAddressesInput>
    connectOrCreate?: DomainCreateOrConnectWithoutEmailAddressesInput
    connect?: DomainWhereUniqueInput
  }

  export type AccountCreateNestedOneWithoutEmailAddressesInput = {
    create?: XOR<AccountCreateWithoutEmailAddressesInput, AccountUncheckedCreateWithoutEmailAddressesInput>
    connectOrCreate?: AccountCreateOrConnectWithoutEmailAddressesInput
    connect?: AccountWhereUniqueInput
  }

  export type EmailMessageCreateNestedManyWithoutEmailAddressInput = {
    create?: XOR<EmailMessageCreateWithoutEmailAddressInput, EmailMessageUncheckedCreateWithoutEmailAddressInput> | EmailMessageCreateWithoutEmailAddressInput[] | EmailMessageUncheckedCreateWithoutEmailAddressInput[]
    connectOrCreate?: EmailMessageCreateOrConnectWithoutEmailAddressInput | EmailMessageCreateOrConnectWithoutEmailAddressInput[]
    createMany?: EmailMessageCreateManyEmailAddressInputEnvelope
    connect?: EmailMessageWhereUniqueInput | EmailMessageWhereUniqueInput[]
  }

  export type EmailMessageUncheckedCreateNestedManyWithoutEmailAddressInput = {
    create?: XOR<EmailMessageCreateWithoutEmailAddressInput, EmailMessageUncheckedCreateWithoutEmailAddressInput> | EmailMessageCreateWithoutEmailAddressInput[] | EmailMessageUncheckedCreateWithoutEmailAddressInput[]
    connectOrCreate?: EmailMessageCreateOrConnectWithoutEmailAddressInput | EmailMessageCreateOrConnectWithoutEmailAddressInput[]
    createMany?: EmailMessageCreateManyEmailAddressInputEnvelope
    connect?: EmailMessageWhereUniqueInput | EmailMessageWhereUniqueInput[]
  }

  export type DomainUpdateOneRequiredWithoutEmailAddressesNestedInput = {
    create?: XOR<DomainCreateWithoutEmailAddressesInput, DomainUncheckedCreateWithoutEmailAddressesInput>
    connectOrCreate?: DomainCreateOrConnectWithoutEmailAddressesInput
    upsert?: DomainUpsertWithoutEmailAddressesInput
    connect?: DomainWhereUniqueInput
    update?: XOR<XOR<DomainUpdateToOneWithWhereWithoutEmailAddressesInput, DomainUpdateWithoutEmailAddressesInput>, DomainUncheckedUpdateWithoutEmailAddressesInput>
  }

  export type AccountUpdateOneWithoutEmailAddressesNestedInput = {
    create?: XOR<AccountCreateWithoutEmailAddressesInput, AccountUncheckedCreateWithoutEmailAddressesInput>
    connectOrCreate?: AccountCreateOrConnectWithoutEmailAddressesInput
    upsert?: AccountUpsertWithoutEmailAddressesInput
    disconnect?: AccountWhereInput | boolean
    delete?: AccountWhereInput | boolean
    connect?: AccountWhereUniqueInput
    update?: XOR<XOR<AccountUpdateToOneWithWhereWithoutEmailAddressesInput, AccountUpdateWithoutEmailAddressesInput>, AccountUncheckedUpdateWithoutEmailAddressesInput>
  }

  export type EmailMessageUpdateManyWithoutEmailAddressNestedInput = {
    create?: XOR<EmailMessageCreateWithoutEmailAddressInput, EmailMessageUncheckedCreateWithoutEmailAddressInput> | EmailMessageCreateWithoutEmailAddressInput[] | EmailMessageUncheckedCreateWithoutEmailAddressInput[]
    connectOrCreate?: EmailMessageCreateOrConnectWithoutEmailAddressInput | EmailMessageCreateOrConnectWithoutEmailAddressInput[]
    upsert?: EmailMessageUpsertWithWhereUniqueWithoutEmailAddressInput | EmailMessageUpsertWithWhereUniqueWithoutEmailAddressInput[]
    createMany?: EmailMessageCreateManyEmailAddressInputEnvelope
    set?: EmailMessageWhereUniqueInput | EmailMessageWhereUniqueInput[]
    disconnect?: EmailMessageWhereUniqueInput | EmailMessageWhereUniqueInput[]
    delete?: EmailMessageWhereUniqueInput | EmailMessageWhereUniqueInput[]
    connect?: EmailMessageWhereUniqueInput | EmailMessageWhereUniqueInput[]
    update?: EmailMessageUpdateWithWhereUniqueWithoutEmailAddressInput | EmailMessageUpdateWithWhereUniqueWithoutEmailAddressInput[]
    updateMany?: EmailMessageUpdateManyWithWhereWithoutEmailAddressInput | EmailMessageUpdateManyWithWhereWithoutEmailAddressInput[]
    deleteMany?: EmailMessageScalarWhereInput | EmailMessageScalarWhereInput[]
  }

  export type EmailMessageUncheckedUpdateManyWithoutEmailAddressNestedInput = {
    create?: XOR<EmailMessageCreateWithoutEmailAddressInput, EmailMessageUncheckedCreateWithoutEmailAddressInput> | EmailMessageCreateWithoutEmailAddressInput[] | EmailMessageUncheckedCreateWithoutEmailAddressInput[]
    connectOrCreate?: EmailMessageCreateOrConnectWithoutEmailAddressInput | EmailMessageCreateOrConnectWithoutEmailAddressInput[]
    upsert?: EmailMessageUpsertWithWhereUniqueWithoutEmailAddressInput | EmailMessageUpsertWithWhereUniqueWithoutEmailAddressInput[]
    createMany?: EmailMessageCreateManyEmailAddressInputEnvelope
    set?: EmailMessageWhereUniqueInput | EmailMessageWhereUniqueInput[]
    disconnect?: EmailMessageWhereUniqueInput | EmailMessageWhereUniqueInput[]
    delete?: EmailMessageWhereUniqueInput | EmailMessageWhereUniqueInput[]
    connect?: EmailMessageWhereUniqueInput | EmailMessageWhereUniqueInput[]
    update?: EmailMessageUpdateWithWhereUniqueWithoutEmailAddressInput | EmailMessageUpdateWithWhereUniqueWithoutEmailAddressInput[]
    updateMany?: EmailMessageUpdateManyWithWhereWithoutEmailAddressInput | EmailMessageUpdateManyWithWhereWithoutEmailAddressInput[]
    deleteMany?: EmailMessageScalarWhereInput | EmailMessageScalarWhereInput[]
  }

  export type EmailMessageCreateattachmentsInput = {
    set: InputJsonValue[]
  }

  export type EmailAddressCreateNestedOneWithoutEmailMessagesInput = {
    create?: XOR<EmailAddressCreateWithoutEmailMessagesInput, EmailAddressUncheckedCreateWithoutEmailMessagesInput>
    connectOrCreate?: EmailAddressCreateOrConnectWithoutEmailMessagesInput
    connect?: EmailAddressWhereUniqueInput
  }

  export type EmailMessageUpdateattachmentsInput = {
    set?: InputJsonValue[]
    push?: InputJsonValue | InputJsonValue[]
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type EnumEmailMessageDirectionFieldUpdateOperationsInput = {
    set?: $Enums.EmailMessageDirection
  }

  export type EnumEmailMessageStatusFieldUpdateOperationsInput = {
    set?: $Enums.EmailMessageStatus
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type EmailAddressUpdateOneWithoutEmailMessagesNestedInput = {
    create?: XOR<EmailAddressCreateWithoutEmailMessagesInput, EmailAddressUncheckedCreateWithoutEmailMessagesInput>
    connectOrCreate?: EmailAddressCreateOrConnectWithoutEmailMessagesInput
    upsert?: EmailAddressUpsertWithoutEmailMessagesInput
    disconnect?: EmailAddressWhereInput | boolean
    delete?: EmailAddressWhereInput | boolean
    connect?: EmailAddressWhereUniqueInput
    update?: XOR<XOR<EmailAddressUpdateToOneWithWhereWithoutEmailMessagesInput, EmailAddressUpdateWithoutEmailMessagesInput>, EmailAddressUncheckedUpdateWithoutEmailMessagesInput>
  }

  export type DraftEmailMessageCreatetoInput = {
    set: string[]
  }

  export type DraftEmailMessageCreatetoCcInput = {
    set: string[]
  }

  export type DraftEmailMessageCreatetoBccInput = {
    set: string[]
  }

  export type ConnectedAccountCreateNestedOneWithoutDraftEmailMessagesInput = {
    create?: XOR<ConnectedAccountCreateWithoutDraftEmailMessagesInput, ConnectedAccountUncheckedCreateWithoutDraftEmailMessagesInput>
    connectOrCreate?: ConnectedAccountCreateOrConnectWithoutDraftEmailMessagesInput
    connect?: ConnectedAccountWhereUniqueInput
  }

  export type DraftEmailMessageUpdatetoInput = {
    set?: string[]
    push?: string | string[]
  }

  export type DraftEmailMessageUpdatetoCcInput = {
    set?: string[]
    push?: string | string[]
  }

  export type DraftEmailMessageUpdatetoBccInput = {
    set?: string[]
    push?: string | string[]
  }

  export type ConnectedAccountUpdateOneRequiredWithoutDraftEmailMessagesNestedInput = {
    create?: XOR<ConnectedAccountCreateWithoutDraftEmailMessagesInput, ConnectedAccountUncheckedCreateWithoutDraftEmailMessagesInput>
    connectOrCreate?: ConnectedAccountCreateOrConnectWithoutDraftEmailMessagesInput
    upsert?: ConnectedAccountUpsertWithoutDraftEmailMessagesInput
    connect?: ConnectedAccountWhereUniqueInput
    update?: XOR<XOR<ConnectedAccountUpdateToOneWithWhereWithoutDraftEmailMessagesInput, ConnectedAccountUpdateWithoutDraftEmailMessagesInput>, ConnectedAccountUncheckedUpdateWithoutDraftEmailMessagesInput>
  }

  export type EmailMessageUnacceptedCreatetoInput = {
    set: string[]
  }

  export type EnumEmailMessageUnacceptedDispositionFieldUpdateOperationsInput = {
    set?: $Enums.EmailMessageUnacceptedDisposition
  }

  export type EmailMessageUnacceptedUpdatetoInput = {
    set?: string[]
    push?: string | string[]
  }

  export type MailBodyCreateNestedManyWithoutMailboxInput = {
    create?: XOR<MailBodyCreateWithoutMailboxInput, MailBodyUncheckedCreateWithoutMailboxInput> | MailBodyCreateWithoutMailboxInput[] | MailBodyUncheckedCreateWithoutMailboxInput[]
    connectOrCreate?: MailBodyCreateOrConnectWithoutMailboxInput | MailBodyCreateOrConnectWithoutMailboxInput[]
    createMany?: MailBodyCreateManyMailboxInputEnvelope
    connect?: MailBodyWhereUniqueInput | MailBodyWhereUniqueInput[]
  }

  export type SmtpAccountCreateNestedManyWithoutMailboxInput = {
    create?: XOR<SmtpAccountCreateWithoutMailboxInput, SmtpAccountUncheckedCreateWithoutMailboxInput> | SmtpAccountCreateWithoutMailboxInput[] | SmtpAccountUncheckedCreateWithoutMailboxInput[]
    connectOrCreate?: SmtpAccountCreateOrConnectWithoutMailboxInput | SmtpAccountCreateOrConnectWithoutMailboxInput[]
    createMany?: SmtpAccountCreateManyMailboxInputEnvelope
    connect?: SmtpAccountWhereUniqueInput | SmtpAccountWhereUniqueInput[]
  }

  export type MailBodyUncheckedCreateNestedManyWithoutMailboxInput = {
    create?: XOR<MailBodyCreateWithoutMailboxInput, MailBodyUncheckedCreateWithoutMailboxInput> | MailBodyCreateWithoutMailboxInput[] | MailBodyUncheckedCreateWithoutMailboxInput[]
    connectOrCreate?: MailBodyCreateOrConnectWithoutMailboxInput | MailBodyCreateOrConnectWithoutMailboxInput[]
    createMany?: MailBodyCreateManyMailboxInputEnvelope
    connect?: MailBodyWhereUniqueInput | MailBodyWhereUniqueInput[]
  }

  export type SmtpAccountUncheckedCreateNestedManyWithoutMailboxInput = {
    create?: XOR<SmtpAccountCreateWithoutMailboxInput, SmtpAccountUncheckedCreateWithoutMailboxInput> | SmtpAccountCreateWithoutMailboxInput[] | SmtpAccountUncheckedCreateWithoutMailboxInput[]
    connectOrCreate?: SmtpAccountCreateOrConnectWithoutMailboxInput | SmtpAccountCreateOrConnectWithoutMailboxInput[]
    createMany?: SmtpAccountCreateManyMailboxInputEnvelope
    connect?: SmtpAccountWhereUniqueInput | SmtpAccountWhereUniqueInput[]
  }

  export type MailBodyUpdateManyWithoutMailboxNestedInput = {
    create?: XOR<MailBodyCreateWithoutMailboxInput, MailBodyUncheckedCreateWithoutMailboxInput> | MailBodyCreateWithoutMailboxInput[] | MailBodyUncheckedCreateWithoutMailboxInput[]
    connectOrCreate?: MailBodyCreateOrConnectWithoutMailboxInput | MailBodyCreateOrConnectWithoutMailboxInput[]
    upsert?: MailBodyUpsertWithWhereUniqueWithoutMailboxInput | MailBodyUpsertWithWhereUniqueWithoutMailboxInput[]
    createMany?: MailBodyCreateManyMailboxInputEnvelope
    set?: MailBodyWhereUniqueInput | MailBodyWhereUniqueInput[]
    disconnect?: MailBodyWhereUniqueInput | MailBodyWhereUniqueInput[]
    delete?: MailBodyWhereUniqueInput | MailBodyWhereUniqueInput[]
    connect?: MailBodyWhereUniqueInput | MailBodyWhereUniqueInput[]
    update?: MailBodyUpdateWithWhereUniqueWithoutMailboxInput | MailBodyUpdateWithWhereUniqueWithoutMailboxInput[]
    updateMany?: MailBodyUpdateManyWithWhereWithoutMailboxInput | MailBodyUpdateManyWithWhereWithoutMailboxInput[]
    deleteMany?: MailBodyScalarWhereInput | MailBodyScalarWhereInput[]
  }

  export type SmtpAccountUpdateManyWithoutMailboxNestedInput = {
    create?: XOR<SmtpAccountCreateWithoutMailboxInput, SmtpAccountUncheckedCreateWithoutMailboxInput> | SmtpAccountCreateWithoutMailboxInput[] | SmtpAccountUncheckedCreateWithoutMailboxInput[]
    connectOrCreate?: SmtpAccountCreateOrConnectWithoutMailboxInput | SmtpAccountCreateOrConnectWithoutMailboxInput[]
    upsert?: SmtpAccountUpsertWithWhereUniqueWithoutMailboxInput | SmtpAccountUpsertWithWhereUniqueWithoutMailboxInput[]
    createMany?: SmtpAccountCreateManyMailboxInputEnvelope
    set?: SmtpAccountWhereUniqueInput | SmtpAccountWhereUniqueInput[]
    disconnect?: SmtpAccountWhereUniqueInput | SmtpAccountWhereUniqueInput[]
    delete?: SmtpAccountWhereUniqueInput | SmtpAccountWhereUniqueInput[]
    connect?: SmtpAccountWhereUniqueInput | SmtpAccountWhereUniqueInput[]
    update?: SmtpAccountUpdateWithWhereUniqueWithoutMailboxInput | SmtpAccountUpdateWithWhereUniqueWithoutMailboxInput[]
    updateMany?: SmtpAccountUpdateManyWithWhereWithoutMailboxInput | SmtpAccountUpdateManyWithWhereWithoutMailboxInput[]
    deleteMany?: SmtpAccountScalarWhereInput | SmtpAccountScalarWhereInput[]
  }

  export type MailBodyUncheckedUpdateManyWithoutMailboxNestedInput = {
    create?: XOR<MailBodyCreateWithoutMailboxInput, MailBodyUncheckedCreateWithoutMailboxInput> | MailBodyCreateWithoutMailboxInput[] | MailBodyUncheckedCreateWithoutMailboxInput[]
    connectOrCreate?: MailBodyCreateOrConnectWithoutMailboxInput | MailBodyCreateOrConnectWithoutMailboxInput[]
    upsert?: MailBodyUpsertWithWhereUniqueWithoutMailboxInput | MailBodyUpsertWithWhereUniqueWithoutMailboxInput[]
    createMany?: MailBodyCreateManyMailboxInputEnvelope
    set?: MailBodyWhereUniqueInput | MailBodyWhereUniqueInput[]
    disconnect?: MailBodyWhereUniqueInput | MailBodyWhereUniqueInput[]
    delete?: MailBodyWhereUniqueInput | MailBodyWhereUniqueInput[]
    connect?: MailBodyWhereUniqueInput | MailBodyWhereUniqueInput[]
    update?: MailBodyUpdateWithWhereUniqueWithoutMailboxInput | MailBodyUpdateWithWhereUniqueWithoutMailboxInput[]
    updateMany?: MailBodyUpdateManyWithWhereWithoutMailboxInput | MailBodyUpdateManyWithWhereWithoutMailboxInput[]
    deleteMany?: MailBodyScalarWhereInput | MailBodyScalarWhereInput[]
  }

  export type SmtpAccountUncheckedUpdateManyWithoutMailboxNestedInput = {
    create?: XOR<SmtpAccountCreateWithoutMailboxInput, SmtpAccountUncheckedCreateWithoutMailboxInput> | SmtpAccountCreateWithoutMailboxInput[] | SmtpAccountUncheckedCreateWithoutMailboxInput[]
    connectOrCreate?: SmtpAccountCreateOrConnectWithoutMailboxInput | SmtpAccountCreateOrConnectWithoutMailboxInput[]
    upsert?: SmtpAccountUpsertWithWhereUniqueWithoutMailboxInput | SmtpAccountUpsertWithWhereUniqueWithoutMailboxInput[]
    createMany?: SmtpAccountCreateManyMailboxInputEnvelope
    set?: SmtpAccountWhereUniqueInput | SmtpAccountWhereUniqueInput[]
    disconnect?: SmtpAccountWhereUniqueInput | SmtpAccountWhereUniqueInput[]
    delete?: SmtpAccountWhereUniqueInput | SmtpAccountWhereUniqueInput[]
    connect?: SmtpAccountWhereUniqueInput | SmtpAccountWhereUniqueInput[]
    update?: SmtpAccountUpdateWithWhereUniqueWithoutMailboxInput | SmtpAccountUpdateWithWhereUniqueWithoutMailboxInput[]
    updateMany?: SmtpAccountUpdateManyWithWhereWithoutMailboxInput | SmtpAccountUpdateManyWithWhereWithoutMailboxInput[]
    deleteMany?: SmtpAccountScalarWhereInput | SmtpAccountScalarWhereInput[]
  }

  export type MailBodyCreateattachmentsInput = {
    set: InputJsonValue[]
  }

  export type MailBodyCreatetagsInput = {
    set: InputJsonValue[]
  }

  export type MailboxCreateNestedOneWithoutMailBodiesInput = {
    create?: XOR<MailboxCreateWithoutMailBodiesInput, MailboxUncheckedCreateWithoutMailBodiesInput>
    connectOrCreate?: MailboxCreateOrConnectWithoutMailBodiesInput
    connect?: MailboxWhereUniqueInput
  }

  export type MailBodyUpdateattachmentsInput = {
    set?: InputJsonValue[]
    push?: InputJsonValue | InputJsonValue[]
  }

  export type MailBodyUpdatetagsInput = {
    set?: InputJsonValue[]
    push?: InputJsonValue | InputJsonValue[]
  }

  export type MailboxUpdateOneRequiredWithoutMailBodiesNestedInput = {
    create?: XOR<MailboxCreateWithoutMailBodiesInput, MailboxUncheckedCreateWithoutMailBodiesInput>
    connectOrCreate?: MailboxCreateOrConnectWithoutMailBodiesInput
    upsert?: MailboxUpsertWithoutMailBodiesInput
    connect?: MailboxWhereUniqueInput
    update?: XOR<XOR<MailboxUpdateToOneWithWhereWithoutMailBodiesInput, MailboxUpdateWithoutMailBodiesInput>, MailboxUncheckedUpdateWithoutMailBodiesInput>
  }

  export type ConnectedAccountCreateNestedOneWithoutSmtpAccountsInput = {
    create?: XOR<ConnectedAccountCreateWithoutSmtpAccountsInput, ConnectedAccountUncheckedCreateWithoutSmtpAccountsInput>
    connectOrCreate?: ConnectedAccountCreateOrConnectWithoutSmtpAccountsInput
    connect?: ConnectedAccountWhereUniqueInput
  }

  export type MailboxCreateNestedOneWithoutSmtpAccountsInput = {
    create?: XOR<MailboxCreateWithoutSmtpAccountsInput, MailboxUncheckedCreateWithoutSmtpAccountsInput>
    connectOrCreate?: MailboxCreateOrConnectWithoutSmtpAccountsInput
    connect?: MailboxWhereUniqueInput
  }

  export type ConnectedAccountUpdateOneRequiredWithoutSmtpAccountsNestedInput = {
    create?: XOR<ConnectedAccountCreateWithoutSmtpAccountsInput, ConnectedAccountUncheckedCreateWithoutSmtpAccountsInput>
    connectOrCreate?: ConnectedAccountCreateOrConnectWithoutSmtpAccountsInput
    upsert?: ConnectedAccountUpsertWithoutSmtpAccountsInput
    connect?: ConnectedAccountWhereUniqueInput
    update?: XOR<XOR<ConnectedAccountUpdateToOneWithWhereWithoutSmtpAccountsInput, ConnectedAccountUpdateWithoutSmtpAccountsInput>, ConnectedAccountUncheckedUpdateWithoutSmtpAccountsInput>
  }

  export type MailboxUpdateOneRequiredWithoutSmtpAccountsNestedInput = {
    create?: XOR<MailboxCreateWithoutSmtpAccountsInput, MailboxUncheckedCreateWithoutSmtpAccountsInput>
    connectOrCreate?: MailboxCreateOrConnectWithoutSmtpAccountsInput
    upsert?: MailboxUpsertWithoutSmtpAccountsInput
    connect?: MailboxWhereUniqueInput
    update?: XOR<XOR<MailboxUpdateToOneWithWhereWithoutSmtpAccountsInput, MailboxUpdateWithoutSmtpAccountsInput>, MailboxUncheckedUpdateWithoutSmtpAccountsInput>
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedUuidFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidFilter<$PrismaModel> | string
  }

  export type NestedUuidWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedUuidNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidNullableFilter<$PrismaModel> | string | null
  }

  export type NestedUuidNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }
  export type NestedJsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type NestedEnumEmailMessageDirectionFilter<$PrismaModel = never> = {
    equals?: $Enums.EmailMessageDirection | EnumEmailMessageDirectionFieldRefInput<$PrismaModel>
    in?: $Enums.EmailMessageDirection[] | ListEnumEmailMessageDirectionFieldRefInput<$PrismaModel>
    notIn?: $Enums.EmailMessageDirection[] | ListEnumEmailMessageDirectionFieldRefInput<$PrismaModel>
    not?: NestedEnumEmailMessageDirectionFilter<$PrismaModel> | $Enums.EmailMessageDirection
  }

  export type NestedEnumEmailMessageStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.EmailMessageStatus | EnumEmailMessageStatusFieldRefInput<$PrismaModel>
    in?: $Enums.EmailMessageStatus[] | ListEnumEmailMessageStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.EmailMessageStatus[] | ListEnumEmailMessageStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumEmailMessageStatusFilter<$PrismaModel> | $Enums.EmailMessageStatus
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedEnumEmailMessageDirectionWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.EmailMessageDirection | EnumEmailMessageDirectionFieldRefInput<$PrismaModel>
    in?: $Enums.EmailMessageDirection[] | ListEnumEmailMessageDirectionFieldRefInput<$PrismaModel>
    notIn?: $Enums.EmailMessageDirection[] | ListEnumEmailMessageDirectionFieldRefInput<$PrismaModel>
    not?: NestedEnumEmailMessageDirectionWithAggregatesFilter<$PrismaModel> | $Enums.EmailMessageDirection
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumEmailMessageDirectionFilter<$PrismaModel>
    _max?: NestedEnumEmailMessageDirectionFilter<$PrismaModel>
  }

  export type NestedEnumEmailMessageStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.EmailMessageStatus | EnumEmailMessageStatusFieldRefInput<$PrismaModel>
    in?: $Enums.EmailMessageStatus[] | ListEnumEmailMessageStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.EmailMessageStatus[] | ListEnumEmailMessageStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumEmailMessageStatusWithAggregatesFilter<$PrismaModel> | $Enums.EmailMessageStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumEmailMessageStatusFilter<$PrismaModel>
    _max?: NestedEnumEmailMessageStatusFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedEnumEmailMessageUnacceptedDispositionFilter<$PrismaModel = never> = {
    equals?: $Enums.EmailMessageUnacceptedDisposition | EnumEmailMessageUnacceptedDispositionFieldRefInput<$PrismaModel>
    in?: $Enums.EmailMessageUnacceptedDisposition[] | ListEnumEmailMessageUnacceptedDispositionFieldRefInput<$PrismaModel>
    notIn?: $Enums.EmailMessageUnacceptedDisposition[] | ListEnumEmailMessageUnacceptedDispositionFieldRefInput<$PrismaModel>
    not?: NestedEnumEmailMessageUnacceptedDispositionFilter<$PrismaModel> | $Enums.EmailMessageUnacceptedDisposition
  }

  export type NestedEnumEmailMessageUnacceptedDispositionWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.EmailMessageUnacceptedDisposition | EnumEmailMessageUnacceptedDispositionFieldRefInput<$PrismaModel>
    in?: $Enums.EmailMessageUnacceptedDisposition[] | ListEnumEmailMessageUnacceptedDispositionFieldRefInput<$PrismaModel>
    notIn?: $Enums.EmailMessageUnacceptedDisposition[] | ListEnumEmailMessageUnacceptedDispositionFieldRefInput<$PrismaModel>
    not?: NestedEnumEmailMessageUnacceptedDispositionWithAggregatesFilter<$PrismaModel> | $Enums.EmailMessageUnacceptedDisposition
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumEmailMessageUnacceptedDispositionFilter<$PrismaModel>
    _max?: NestedEnumEmailMessageUnacceptedDispositionFilter<$PrismaModel>
  }

  export type SmtpAccountCreateWithoutAccountInput = {
    id?: string
    passphrase: string
    expiresOn?: Date | string | null
    status: string
    createdOn: Date | string
    mailbox: MailboxCreateNestedOneWithoutSmtpAccountsInput
  }

  export type SmtpAccountUncheckedCreateWithoutAccountInput = {
    id?: string
    mailboxId: string
    passphrase: string
    expiresOn?: Date | string | null
    status: string
    createdOn: Date | string
  }

  export type SmtpAccountCreateOrConnectWithoutAccountInput = {
    where: SmtpAccountWhereUniqueInput
    create: XOR<SmtpAccountCreateWithoutAccountInput, SmtpAccountUncheckedCreateWithoutAccountInput>
  }

  export type SmtpAccountCreateManyAccountInputEnvelope = {
    data: SmtpAccountCreateManyAccountInput | SmtpAccountCreateManyAccountInput[]
    skipDuplicates?: boolean
  }

  export type DraftEmailMessageCreateWithoutAccountInput = {
    id?: string
    fromAddress: string
    to?: DraftEmailMessageCreatetoInput | string[]
    toCc?: DraftEmailMessageCreatetoCcInput | string[]
    toBcc?: DraftEmailMessageCreatetoBccInput | string[]
    replyTo?: string | null
    subject?: string
    body?: string
    attachments?: JsonNullValueInput | InputJsonValue
  }

  export type DraftEmailMessageUncheckedCreateWithoutAccountInput = {
    id?: string
    fromAddress: string
    to?: DraftEmailMessageCreatetoInput | string[]
    toCc?: DraftEmailMessageCreatetoCcInput | string[]
    toBcc?: DraftEmailMessageCreatetoBccInput | string[]
    replyTo?: string | null
    subject?: string
    body?: string
    attachments?: JsonNullValueInput | InputJsonValue
  }

  export type DraftEmailMessageCreateOrConnectWithoutAccountInput = {
    where: DraftEmailMessageWhereUniqueInput
    create: XOR<DraftEmailMessageCreateWithoutAccountInput, DraftEmailMessageUncheckedCreateWithoutAccountInput>
  }

  export type DraftEmailMessageCreateManyAccountInputEnvelope = {
    data: DraftEmailMessageCreateManyAccountInput | DraftEmailMessageCreateManyAccountInput[]
    skipDuplicates?: boolean
  }

  export type SmtpAccountUpsertWithWhereUniqueWithoutAccountInput = {
    where: SmtpAccountWhereUniqueInput
    update: XOR<SmtpAccountUpdateWithoutAccountInput, SmtpAccountUncheckedUpdateWithoutAccountInput>
    create: XOR<SmtpAccountCreateWithoutAccountInput, SmtpAccountUncheckedCreateWithoutAccountInput>
  }

  export type SmtpAccountUpdateWithWhereUniqueWithoutAccountInput = {
    where: SmtpAccountWhereUniqueInput
    data: XOR<SmtpAccountUpdateWithoutAccountInput, SmtpAccountUncheckedUpdateWithoutAccountInput>
  }

  export type SmtpAccountUpdateManyWithWhereWithoutAccountInput = {
    where: SmtpAccountScalarWhereInput
    data: XOR<SmtpAccountUpdateManyMutationInput, SmtpAccountUncheckedUpdateManyWithoutAccountInput>
  }

  export type SmtpAccountScalarWhereInput = {
    AND?: SmtpAccountScalarWhereInput | SmtpAccountScalarWhereInput[]
    OR?: SmtpAccountScalarWhereInput[]
    NOT?: SmtpAccountScalarWhereInput | SmtpAccountScalarWhereInput[]
    id?: StringFilter<"SmtpAccount"> | string
    accountId?: StringFilter<"SmtpAccount"> | string
    mailboxId?: StringFilter<"SmtpAccount"> | string
    passphrase?: StringFilter<"SmtpAccount"> | string
    expiresOn?: DateTimeNullableFilter<"SmtpAccount"> | Date | string | null
    status?: StringFilter<"SmtpAccount"> | string
    createdOn?: DateTimeFilter<"SmtpAccount"> | Date | string
  }

  export type DraftEmailMessageUpsertWithWhereUniqueWithoutAccountInput = {
    where: DraftEmailMessageWhereUniqueInput
    update: XOR<DraftEmailMessageUpdateWithoutAccountInput, DraftEmailMessageUncheckedUpdateWithoutAccountInput>
    create: XOR<DraftEmailMessageCreateWithoutAccountInput, DraftEmailMessageUncheckedCreateWithoutAccountInput>
  }

  export type DraftEmailMessageUpdateWithWhereUniqueWithoutAccountInput = {
    where: DraftEmailMessageWhereUniqueInput
    data: XOR<DraftEmailMessageUpdateWithoutAccountInput, DraftEmailMessageUncheckedUpdateWithoutAccountInput>
  }

  export type DraftEmailMessageUpdateManyWithWhereWithoutAccountInput = {
    where: DraftEmailMessageScalarWhereInput
    data: XOR<DraftEmailMessageUpdateManyMutationInput, DraftEmailMessageUncheckedUpdateManyWithoutAccountInput>
  }

  export type DraftEmailMessageScalarWhereInput = {
    AND?: DraftEmailMessageScalarWhereInput | DraftEmailMessageScalarWhereInput[]
    OR?: DraftEmailMessageScalarWhereInput[]
    NOT?: DraftEmailMessageScalarWhereInput | DraftEmailMessageScalarWhereInput[]
    id?: UuidFilter<"DraftEmailMessage"> | string
    accountId?: StringFilter<"DraftEmailMessage"> | string
    fromAddress?: StringFilter<"DraftEmailMessage"> | string
    to?: StringNullableListFilter<"DraftEmailMessage">
    toCc?: StringNullableListFilter<"DraftEmailMessage">
    toBcc?: StringNullableListFilter<"DraftEmailMessage">
    replyTo?: StringNullableFilter<"DraftEmailMessage"> | string | null
    subject?: StringFilter<"DraftEmailMessage"> | string
    body?: StringFilter<"DraftEmailMessage"> | string
    attachments?: JsonFilter<"DraftEmailMessage">
  }

  export type EmailAddressCreateWithoutAccountInput = {
    id?: string
    email: string
    status: string
    domain: DomainCreateNestedOneWithoutEmailAddressesInput
    emailMessages?: EmailMessageCreateNestedManyWithoutEmailAddressInput
  }

  export type EmailAddressUncheckedCreateWithoutAccountInput = {
    id?: string
    email: string
    domainId: string
    status: string
    emailMessages?: EmailMessageUncheckedCreateNestedManyWithoutEmailAddressInput
  }

  export type EmailAddressCreateOrConnectWithoutAccountInput = {
    where: EmailAddressWhereUniqueInput
    create: XOR<EmailAddressCreateWithoutAccountInput, EmailAddressUncheckedCreateWithoutAccountInput>
  }

  export type EmailAddressCreateManyAccountInputEnvelope = {
    data: EmailAddressCreateManyAccountInput | EmailAddressCreateManyAccountInput[]
    skipDuplicates?: boolean
  }

  export type EmailAddressUpsertWithWhereUniqueWithoutAccountInput = {
    where: EmailAddressWhereUniqueInput
    update: XOR<EmailAddressUpdateWithoutAccountInput, EmailAddressUncheckedUpdateWithoutAccountInput>
    create: XOR<EmailAddressCreateWithoutAccountInput, EmailAddressUncheckedCreateWithoutAccountInput>
  }

  export type EmailAddressUpdateWithWhereUniqueWithoutAccountInput = {
    where: EmailAddressWhereUniqueInput
    data: XOR<EmailAddressUpdateWithoutAccountInput, EmailAddressUncheckedUpdateWithoutAccountInput>
  }

  export type EmailAddressUpdateManyWithWhereWithoutAccountInput = {
    where: EmailAddressScalarWhereInput
    data: XOR<EmailAddressUpdateManyMutationInput, EmailAddressUncheckedUpdateManyWithoutAccountInput>
  }

  export type EmailAddressScalarWhereInput = {
    AND?: EmailAddressScalarWhereInput | EmailAddressScalarWhereInput[]
    OR?: EmailAddressScalarWhereInput[]
    NOT?: EmailAddressScalarWhereInput | EmailAddressScalarWhereInput[]
    id?: UuidFilter<"EmailAddress"> | string
    email?: StringFilter<"EmailAddress"> | string
    domainId?: UuidFilter<"EmailAddress"> | string
    accountId?: UuidNullableFilter<"EmailAddress"> | string | null
    status?: StringFilter<"EmailAddress"> | string
  }

  export type OrganizationIdentityCreateWithoutIdentitiesInput = {
    id?: string
    name: string
    domain: string
    displayImage?: string | null
  }

  export type OrganizationIdentityUncheckedCreateWithoutIdentitiesInput = {
    id?: string
    name: string
    domain: string
    displayImage?: string | null
  }

  export type OrganizationIdentityCreateOrConnectWithoutIdentitiesInput = {
    where: OrganizationIdentityWhereUniqueInput
    create: XOR<OrganizationIdentityCreateWithoutIdentitiesInput, OrganizationIdentityUncheckedCreateWithoutIdentitiesInput>
  }

  export type OrganizationIdentityUpsertWithoutIdentitiesInput = {
    update: XOR<OrganizationIdentityUpdateWithoutIdentitiesInput, OrganizationIdentityUncheckedUpdateWithoutIdentitiesInput>
    create: XOR<OrganizationIdentityCreateWithoutIdentitiesInput, OrganizationIdentityUncheckedCreateWithoutIdentitiesInput>
    where?: OrganizationIdentityWhereInput
  }

  export type OrganizationIdentityUpdateToOneWithWhereWithoutIdentitiesInput = {
    where?: OrganizationIdentityWhereInput
    data: XOR<OrganizationIdentityUpdateWithoutIdentitiesInput, OrganizationIdentityUncheckedUpdateWithoutIdentitiesInput>
  }

  export type OrganizationIdentityUpdateWithoutIdentitiesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    domain?: StringFieldUpdateOperationsInput | string
    displayImage?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type OrganizationIdentityUncheckedUpdateWithoutIdentitiesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    domain?: StringFieldUpdateOperationsInput | string
    displayImage?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type IdentityCreateWithoutOrganizationInput = {
    id?: string
    email: string
    name: string
    organizationMetadata?: JsonNullValueInput | InputJsonValue
    image?: string | null
    details?: JsonNullValueInput | InputJsonValue
  }

  export type IdentityUncheckedCreateWithoutOrganizationInput = {
    id?: string
    email: string
    name: string
    organizationMetadata?: JsonNullValueInput | InputJsonValue
    image?: string | null
    details?: JsonNullValueInput | InputJsonValue
  }

  export type IdentityCreateOrConnectWithoutOrganizationInput = {
    where: IdentityWhereUniqueInput
    create: XOR<IdentityCreateWithoutOrganizationInput, IdentityUncheckedCreateWithoutOrganizationInput>
  }

  export type IdentityCreateManyOrganizationInputEnvelope = {
    data: IdentityCreateManyOrganizationInput | IdentityCreateManyOrganizationInput[]
    skipDuplicates?: boolean
  }

  export type IdentityUpsertWithWhereUniqueWithoutOrganizationInput = {
    where: IdentityWhereUniqueInput
    update: XOR<IdentityUpdateWithoutOrganizationInput, IdentityUncheckedUpdateWithoutOrganizationInput>
    create: XOR<IdentityCreateWithoutOrganizationInput, IdentityUncheckedCreateWithoutOrganizationInput>
  }

  export type IdentityUpdateWithWhereUniqueWithoutOrganizationInput = {
    where: IdentityWhereUniqueInput
    data: XOR<IdentityUpdateWithoutOrganizationInput, IdentityUncheckedUpdateWithoutOrganizationInput>
  }

  export type IdentityUpdateManyWithWhereWithoutOrganizationInput = {
    where: IdentityScalarWhereInput
    data: XOR<IdentityUpdateManyMutationInput, IdentityUncheckedUpdateManyWithoutOrganizationInput>
  }

  export type IdentityScalarWhereInput = {
    AND?: IdentityScalarWhereInput | IdentityScalarWhereInput[]
    OR?: IdentityScalarWhereInput[]
    NOT?: IdentityScalarWhereInput | IdentityScalarWhereInput[]
    id?: UuidFilter<"Identity"> | string
    email?: StringFilter<"Identity"> | string
    name?: StringFilter<"Identity"> | string
    organizationId?: UuidNullableFilter<"Identity"> | string | null
    organizationMetadata?: JsonFilter<"Identity">
    image?: StringNullableFilter<"Identity"> | string | null
    details?: JsonFilter<"Identity">
  }

  export type EmailAddressCreateWithoutDomainInput = {
    id?: string
    email: string
    status: string
    account?: AccountCreateNestedOneWithoutEmailAddressesInput
    emailMessages?: EmailMessageCreateNestedManyWithoutEmailAddressInput
  }

  export type EmailAddressUncheckedCreateWithoutDomainInput = {
    id?: string
    email: string
    accountId?: string | null
    status: string
    emailMessages?: EmailMessageUncheckedCreateNestedManyWithoutEmailAddressInput
  }

  export type EmailAddressCreateOrConnectWithoutDomainInput = {
    where: EmailAddressWhereUniqueInput
    create: XOR<EmailAddressCreateWithoutDomainInput, EmailAddressUncheckedCreateWithoutDomainInput>
  }

  export type EmailAddressCreateManyDomainInputEnvelope = {
    data: EmailAddressCreateManyDomainInput | EmailAddressCreateManyDomainInput[]
    skipDuplicates?: boolean
  }

  export type EmailAddressUpsertWithWhereUniqueWithoutDomainInput = {
    where: EmailAddressWhereUniqueInput
    update: XOR<EmailAddressUpdateWithoutDomainInput, EmailAddressUncheckedUpdateWithoutDomainInput>
    create: XOR<EmailAddressCreateWithoutDomainInput, EmailAddressUncheckedCreateWithoutDomainInput>
  }

  export type EmailAddressUpdateWithWhereUniqueWithoutDomainInput = {
    where: EmailAddressWhereUniqueInput
    data: XOR<EmailAddressUpdateWithoutDomainInput, EmailAddressUncheckedUpdateWithoutDomainInput>
  }

  export type EmailAddressUpdateManyWithWhereWithoutDomainInput = {
    where: EmailAddressScalarWhereInput
    data: XOR<EmailAddressUpdateManyMutationInput, EmailAddressUncheckedUpdateManyWithoutDomainInput>
  }

  export type DomainCreateWithoutEmailAddressesInput = {
    id?: string
    domainName: string
    status: string
  }

  export type DomainUncheckedCreateWithoutEmailAddressesInput = {
    id?: string
    domainName: string
    status: string
  }

  export type DomainCreateOrConnectWithoutEmailAddressesInput = {
    where: DomainWhereUniqueInput
    create: XOR<DomainCreateWithoutEmailAddressesInput, DomainUncheckedCreateWithoutEmailAddressesInput>
  }

  export type AccountCreateWithoutEmailAddressesInput = {
    id?: string
    displayName: string
    displayImage?: string | null
    neupid: string
    status: string
  }

  export type AccountUncheckedCreateWithoutEmailAddressesInput = {
    id?: string
    displayName: string
    displayImage?: string | null
    neupid: string
    status: string
  }

  export type AccountCreateOrConnectWithoutEmailAddressesInput = {
    where: AccountWhereUniqueInput
    create: XOR<AccountCreateWithoutEmailAddressesInput, AccountUncheckedCreateWithoutEmailAddressesInput>
  }

  export type EmailMessageCreateWithoutEmailAddressInput = {
    id?: string
    subject: string
    body: string
    attachments?: EmailMessageCreateattachmentsInput | InputJsonValue[]
    senderMeta?: JsonNullValueInput | InputJsonValue
    recipientMeta?: JsonNullValueInput | InputJsonValue
    meta?: JsonNullValueInput | InputJsonValue
    summary?: string | null
    truthfulScore?: number | null
    spamScore?: number | null
    direction?: $Enums.EmailMessageDirection
    status?: $Enums.EmailMessageStatus
    mailerIdentifier: string
    receivedAt?: Date | string
  }

  export type EmailMessageUncheckedCreateWithoutEmailAddressInput = {
    id?: string
    subject: string
    body: string
    attachments?: EmailMessageCreateattachmentsInput | InputJsonValue[]
    senderMeta?: JsonNullValueInput | InputJsonValue
    recipientMeta?: JsonNullValueInput | InputJsonValue
    meta?: JsonNullValueInput | InputJsonValue
    summary?: string | null
    truthfulScore?: number | null
    spamScore?: number | null
    direction?: $Enums.EmailMessageDirection
    status?: $Enums.EmailMessageStatus
    mailerIdentifier: string
    receivedAt?: Date | string
  }

  export type EmailMessageCreateOrConnectWithoutEmailAddressInput = {
    where: EmailMessageWhereUniqueInput
    create: XOR<EmailMessageCreateWithoutEmailAddressInput, EmailMessageUncheckedCreateWithoutEmailAddressInput>
  }

  export type EmailMessageCreateManyEmailAddressInputEnvelope = {
    data: EmailMessageCreateManyEmailAddressInput | EmailMessageCreateManyEmailAddressInput[]
    skipDuplicates?: boolean
  }

  export type DomainUpsertWithoutEmailAddressesInput = {
    update: XOR<DomainUpdateWithoutEmailAddressesInput, DomainUncheckedUpdateWithoutEmailAddressesInput>
    create: XOR<DomainCreateWithoutEmailAddressesInput, DomainUncheckedCreateWithoutEmailAddressesInput>
    where?: DomainWhereInput
  }

  export type DomainUpdateToOneWithWhereWithoutEmailAddressesInput = {
    where?: DomainWhereInput
    data: XOR<DomainUpdateWithoutEmailAddressesInput, DomainUncheckedUpdateWithoutEmailAddressesInput>
  }

  export type DomainUpdateWithoutEmailAddressesInput = {
    id?: StringFieldUpdateOperationsInput | string
    domainName?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
  }

  export type DomainUncheckedUpdateWithoutEmailAddressesInput = {
    id?: StringFieldUpdateOperationsInput | string
    domainName?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
  }

  export type AccountUpsertWithoutEmailAddressesInput = {
    update: XOR<AccountUpdateWithoutEmailAddressesInput, AccountUncheckedUpdateWithoutEmailAddressesInput>
    create: XOR<AccountCreateWithoutEmailAddressesInput, AccountUncheckedCreateWithoutEmailAddressesInput>
    where?: AccountWhereInput
  }

  export type AccountUpdateToOneWithWhereWithoutEmailAddressesInput = {
    where?: AccountWhereInput
    data: XOR<AccountUpdateWithoutEmailAddressesInput, AccountUncheckedUpdateWithoutEmailAddressesInput>
  }

  export type AccountUpdateWithoutEmailAddressesInput = {
    id?: StringFieldUpdateOperationsInput | string
    displayName?: StringFieldUpdateOperationsInput | string
    displayImage?: NullableStringFieldUpdateOperationsInput | string | null
    neupid?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
  }

  export type AccountUncheckedUpdateWithoutEmailAddressesInput = {
    id?: StringFieldUpdateOperationsInput | string
    displayName?: StringFieldUpdateOperationsInput | string
    displayImage?: NullableStringFieldUpdateOperationsInput | string | null
    neupid?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
  }

  export type EmailMessageUpsertWithWhereUniqueWithoutEmailAddressInput = {
    where: EmailMessageWhereUniqueInput
    update: XOR<EmailMessageUpdateWithoutEmailAddressInput, EmailMessageUncheckedUpdateWithoutEmailAddressInput>
    create: XOR<EmailMessageCreateWithoutEmailAddressInput, EmailMessageUncheckedCreateWithoutEmailAddressInput>
  }

  export type EmailMessageUpdateWithWhereUniqueWithoutEmailAddressInput = {
    where: EmailMessageWhereUniqueInput
    data: XOR<EmailMessageUpdateWithoutEmailAddressInput, EmailMessageUncheckedUpdateWithoutEmailAddressInput>
  }

  export type EmailMessageUpdateManyWithWhereWithoutEmailAddressInput = {
    where: EmailMessageScalarWhereInput
    data: XOR<EmailMessageUpdateManyMutationInput, EmailMessageUncheckedUpdateManyWithoutEmailAddressInput>
  }

  export type EmailMessageScalarWhereInput = {
    AND?: EmailMessageScalarWhereInput | EmailMessageScalarWhereInput[]
    OR?: EmailMessageScalarWhereInput[]
    NOT?: EmailMessageScalarWhereInput | EmailMessageScalarWhereInput[]
    id?: UuidFilter<"EmailMessage"> | string
    emailId?: UuidNullableFilter<"EmailMessage"> | string | null
    subject?: StringFilter<"EmailMessage"> | string
    body?: StringFilter<"EmailMessage"> | string
    attachments?: JsonNullableListFilter<"EmailMessage">
    senderMeta?: JsonFilter<"EmailMessage">
    recipientMeta?: JsonFilter<"EmailMessage">
    meta?: JsonFilter<"EmailMessage">
    summary?: StringNullableFilter<"EmailMessage"> | string | null
    truthfulScore?: IntNullableFilter<"EmailMessage"> | number | null
    spamScore?: IntNullableFilter<"EmailMessage"> | number | null
    direction?: EnumEmailMessageDirectionFilter<"EmailMessage"> | $Enums.EmailMessageDirection
    status?: EnumEmailMessageStatusFilter<"EmailMessage"> | $Enums.EmailMessageStatus
    mailerIdentifier?: StringFilter<"EmailMessage"> | string
    receivedAt?: DateTimeFilter<"EmailMessage"> | Date | string
  }

  export type EmailAddressCreateWithoutEmailMessagesInput = {
    id?: string
    email: string
    status: string
    domain: DomainCreateNestedOneWithoutEmailAddressesInput
    account?: AccountCreateNestedOneWithoutEmailAddressesInput
  }

  export type EmailAddressUncheckedCreateWithoutEmailMessagesInput = {
    id?: string
    email: string
    domainId: string
    accountId?: string | null
    status: string
  }

  export type EmailAddressCreateOrConnectWithoutEmailMessagesInput = {
    where: EmailAddressWhereUniqueInput
    create: XOR<EmailAddressCreateWithoutEmailMessagesInput, EmailAddressUncheckedCreateWithoutEmailMessagesInput>
  }

  export type EmailAddressUpsertWithoutEmailMessagesInput = {
    update: XOR<EmailAddressUpdateWithoutEmailMessagesInput, EmailAddressUncheckedUpdateWithoutEmailMessagesInput>
    create: XOR<EmailAddressCreateWithoutEmailMessagesInput, EmailAddressUncheckedCreateWithoutEmailMessagesInput>
    where?: EmailAddressWhereInput
  }

  export type EmailAddressUpdateToOneWithWhereWithoutEmailMessagesInput = {
    where?: EmailAddressWhereInput
    data: XOR<EmailAddressUpdateWithoutEmailMessagesInput, EmailAddressUncheckedUpdateWithoutEmailMessagesInput>
  }

  export type EmailAddressUpdateWithoutEmailMessagesInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    domain?: DomainUpdateOneRequiredWithoutEmailAddressesNestedInput
    account?: AccountUpdateOneWithoutEmailAddressesNestedInput
  }

  export type EmailAddressUncheckedUpdateWithoutEmailMessagesInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    domainId?: StringFieldUpdateOperationsInput | string
    accountId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
  }

  export type ConnectedAccountCreateWithoutDraftEmailMessagesInput = {
    id?: string
    connectionId: string
    neupid: string
    displayName: string
    displayImage?: string | null
    lastActive?: Date | string | null
    lastSynced?: Date | string | null
    status: string
    smtpAccounts?: SmtpAccountCreateNestedManyWithoutAccountInput
  }

  export type ConnectedAccountUncheckedCreateWithoutDraftEmailMessagesInput = {
    id?: string
    connectionId: string
    neupid: string
    displayName: string
    displayImage?: string | null
    lastActive?: Date | string | null
    lastSynced?: Date | string | null
    status: string
    smtpAccounts?: SmtpAccountUncheckedCreateNestedManyWithoutAccountInput
  }

  export type ConnectedAccountCreateOrConnectWithoutDraftEmailMessagesInput = {
    where: ConnectedAccountWhereUniqueInput
    create: XOR<ConnectedAccountCreateWithoutDraftEmailMessagesInput, ConnectedAccountUncheckedCreateWithoutDraftEmailMessagesInput>
  }

  export type ConnectedAccountUpsertWithoutDraftEmailMessagesInput = {
    update: XOR<ConnectedAccountUpdateWithoutDraftEmailMessagesInput, ConnectedAccountUncheckedUpdateWithoutDraftEmailMessagesInput>
    create: XOR<ConnectedAccountCreateWithoutDraftEmailMessagesInput, ConnectedAccountUncheckedCreateWithoutDraftEmailMessagesInput>
    where?: ConnectedAccountWhereInput
  }

  export type ConnectedAccountUpdateToOneWithWhereWithoutDraftEmailMessagesInput = {
    where?: ConnectedAccountWhereInput
    data: XOR<ConnectedAccountUpdateWithoutDraftEmailMessagesInput, ConnectedAccountUncheckedUpdateWithoutDraftEmailMessagesInput>
  }

  export type ConnectedAccountUpdateWithoutDraftEmailMessagesInput = {
    id?: StringFieldUpdateOperationsInput | string
    connectionId?: StringFieldUpdateOperationsInput | string
    neupid?: StringFieldUpdateOperationsInput | string
    displayName?: StringFieldUpdateOperationsInput | string
    displayImage?: NullableStringFieldUpdateOperationsInput | string | null
    lastActive?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastSynced?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: StringFieldUpdateOperationsInput | string
    smtpAccounts?: SmtpAccountUpdateManyWithoutAccountNestedInput
  }

  export type ConnectedAccountUncheckedUpdateWithoutDraftEmailMessagesInput = {
    id?: StringFieldUpdateOperationsInput | string
    connectionId?: StringFieldUpdateOperationsInput | string
    neupid?: StringFieldUpdateOperationsInput | string
    displayName?: StringFieldUpdateOperationsInput | string
    displayImage?: NullableStringFieldUpdateOperationsInput | string | null
    lastActive?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastSynced?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: StringFieldUpdateOperationsInput | string
    smtpAccounts?: SmtpAccountUncheckedUpdateManyWithoutAccountNestedInput
  }

  export type MailBodyCreateWithoutMailboxInput = {
    id?: string
    subject: string
    body: string
    attachments?: MailBodyCreateattachmentsInput | InputJsonValue[]
    direction: string
    folder: string
    tags?: MailBodyCreatetagsInput | InputJsonValue[]
    doneOn?: Date | string | null
    status: string
  }

  export type MailBodyUncheckedCreateWithoutMailboxInput = {
    id?: string
    subject: string
    body: string
    attachments?: MailBodyCreateattachmentsInput | InputJsonValue[]
    direction: string
    folder: string
    tags?: MailBodyCreatetagsInput | InputJsonValue[]
    doneOn?: Date | string | null
    status: string
  }

  export type MailBodyCreateOrConnectWithoutMailboxInput = {
    where: MailBodyWhereUniqueInput
    create: XOR<MailBodyCreateWithoutMailboxInput, MailBodyUncheckedCreateWithoutMailboxInput>
  }

  export type MailBodyCreateManyMailboxInputEnvelope = {
    data: MailBodyCreateManyMailboxInput | MailBodyCreateManyMailboxInput[]
    skipDuplicates?: boolean
  }

  export type SmtpAccountCreateWithoutMailboxInput = {
    id?: string
    passphrase: string
    expiresOn?: Date | string | null
    status: string
    createdOn: Date | string
    account: ConnectedAccountCreateNestedOneWithoutSmtpAccountsInput
  }

  export type SmtpAccountUncheckedCreateWithoutMailboxInput = {
    id?: string
    accountId: string
    passphrase: string
    expiresOn?: Date | string | null
    status: string
    createdOn: Date | string
  }

  export type SmtpAccountCreateOrConnectWithoutMailboxInput = {
    where: SmtpAccountWhereUniqueInput
    create: XOR<SmtpAccountCreateWithoutMailboxInput, SmtpAccountUncheckedCreateWithoutMailboxInput>
  }

  export type SmtpAccountCreateManyMailboxInputEnvelope = {
    data: SmtpAccountCreateManyMailboxInput | SmtpAccountCreateManyMailboxInput[]
    skipDuplicates?: boolean
  }

  export type MailBodyUpsertWithWhereUniqueWithoutMailboxInput = {
    where: MailBodyWhereUniqueInput
    update: XOR<MailBodyUpdateWithoutMailboxInput, MailBodyUncheckedUpdateWithoutMailboxInput>
    create: XOR<MailBodyCreateWithoutMailboxInput, MailBodyUncheckedCreateWithoutMailboxInput>
  }

  export type MailBodyUpdateWithWhereUniqueWithoutMailboxInput = {
    where: MailBodyWhereUniqueInput
    data: XOR<MailBodyUpdateWithoutMailboxInput, MailBodyUncheckedUpdateWithoutMailboxInput>
  }

  export type MailBodyUpdateManyWithWhereWithoutMailboxInput = {
    where: MailBodyScalarWhereInput
    data: XOR<MailBodyUpdateManyMutationInput, MailBodyUncheckedUpdateManyWithoutMailboxInput>
  }

  export type MailBodyScalarWhereInput = {
    AND?: MailBodyScalarWhereInput | MailBodyScalarWhereInput[]
    OR?: MailBodyScalarWhereInput[]
    NOT?: MailBodyScalarWhereInput | MailBodyScalarWhereInput[]
    id?: StringFilter<"MailBody"> | string
    owner?: StringFilter<"MailBody"> | string
    subject?: StringFilter<"MailBody"> | string
    body?: StringFilter<"MailBody"> | string
    attachments?: JsonNullableListFilter<"MailBody">
    direction?: StringFilter<"MailBody"> | string
    folder?: StringFilter<"MailBody"> | string
    tags?: JsonNullableListFilter<"MailBody">
    doneOn?: DateTimeNullableFilter<"MailBody"> | Date | string | null
    status?: StringFilter<"MailBody"> | string
  }

  export type SmtpAccountUpsertWithWhereUniqueWithoutMailboxInput = {
    where: SmtpAccountWhereUniqueInput
    update: XOR<SmtpAccountUpdateWithoutMailboxInput, SmtpAccountUncheckedUpdateWithoutMailboxInput>
    create: XOR<SmtpAccountCreateWithoutMailboxInput, SmtpAccountUncheckedCreateWithoutMailboxInput>
  }

  export type SmtpAccountUpdateWithWhereUniqueWithoutMailboxInput = {
    where: SmtpAccountWhereUniqueInput
    data: XOR<SmtpAccountUpdateWithoutMailboxInput, SmtpAccountUncheckedUpdateWithoutMailboxInput>
  }

  export type SmtpAccountUpdateManyWithWhereWithoutMailboxInput = {
    where: SmtpAccountScalarWhereInput
    data: XOR<SmtpAccountUpdateManyMutationInput, SmtpAccountUncheckedUpdateManyWithoutMailboxInput>
  }

  export type MailboxCreateWithoutMailBodiesInput = {
    id?: string
    email: string
    createdOn: Date | string
    lastChecked?: Date | string | null
    smtpAccounts?: SmtpAccountCreateNestedManyWithoutMailboxInput
  }

  export type MailboxUncheckedCreateWithoutMailBodiesInput = {
    id?: string
    email: string
    createdOn: Date | string
    lastChecked?: Date | string | null
    smtpAccounts?: SmtpAccountUncheckedCreateNestedManyWithoutMailboxInput
  }

  export type MailboxCreateOrConnectWithoutMailBodiesInput = {
    where: MailboxWhereUniqueInput
    create: XOR<MailboxCreateWithoutMailBodiesInput, MailboxUncheckedCreateWithoutMailBodiesInput>
  }

  export type MailboxUpsertWithoutMailBodiesInput = {
    update: XOR<MailboxUpdateWithoutMailBodiesInput, MailboxUncheckedUpdateWithoutMailBodiesInput>
    create: XOR<MailboxCreateWithoutMailBodiesInput, MailboxUncheckedCreateWithoutMailBodiesInput>
    where?: MailboxWhereInput
  }

  export type MailboxUpdateToOneWithWhereWithoutMailBodiesInput = {
    where?: MailboxWhereInput
    data: XOR<MailboxUpdateWithoutMailBodiesInput, MailboxUncheckedUpdateWithoutMailBodiesInput>
  }

  export type MailboxUpdateWithoutMailBodiesInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    createdOn?: DateTimeFieldUpdateOperationsInput | Date | string
    lastChecked?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    smtpAccounts?: SmtpAccountUpdateManyWithoutMailboxNestedInput
  }

  export type MailboxUncheckedUpdateWithoutMailBodiesInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    createdOn?: DateTimeFieldUpdateOperationsInput | Date | string
    lastChecked?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    smtpAccounts?: SmtpAccountUncheckedUpdateManyWithoutMailboxNestedInput
  }

  export type ConnectedAccountCreateWithoutSmtpAccountsInput = {
    id?: string
    connectionId: string
    neupid: string
    displayName: string
    displayImage?: string | null
    lastActive?: Date | string | null
    lastSynced?: Date | string | null
    status: string
    draftEmailMessages?: DraftEmailMessageCreateNestedManyWithoutAccountInput
  }

  export type ConnectedAccountUncheckedCreateWithoutSmtpAccountsInput = {
    id?: string
    connectionId: string
    neupid: string
    displayName: string
    displayImage?: string | null
    lastActive?: Date | string | null
    lastSynced?: Date | string | null
    status: string
    draftEmailMessages?: DraftEmailMessageUncheckedCreateNestedManyWithoutAccountInput
  }

  export type ConnectedAccountCreateOrConnectWithoutSmtpAccountsInput = {
    where: ConnectedAccountWhereUniqueInput
    create: XOR<ConnectedAccountCreateWithoutSmtpAccountsInput, ConnectedAccountUncheckedCreateWithoutSmtpAccountsInput>
  }

  export type MailboxCreateWithoutSmtpAccountsInput = {
    id?: string
    email: string
    createdOn: Date | string
    lastChecked?: Date | string | null
    mailBodies?: MailBodyCreateNestedManyWithoutMailboxInput
  }

  export type MailboxUncheckedCreateWithoutSmtpAccountsInput = {
    id?: string
    email: string
    createdOn: Date | string
    lastChecked?: Date | string | null
    mailBodies?: MailBodyUncheckedCreateNestedManyWithoutMailboxInput
  }

  export type MailboxCreateOrConnectWithoutSmtpAccountsInput = {
    where: MailboxWhereUniqueInput
    create: XOR<MailboxCreateWithoutSmtpAccountsInput, MailboxUncheckedCreateWithoutSmtpAccountsInput>
  }

  export type ConnectedAccountUpsertWithoutSmtpAccountsInput = {
    update: XOR<ConnectedAccountUpdateWithoutSmtpAccountsInput, ConnectedAccountUncheckedUpdateWithoutSmtpAccountsInput>
    create: XOR<ConnectedAccountCreateWithoutSmtpAccountsInput, ConnectedAccountUncheckedCreateWithoutSmtpAccountsInput>
    where?: ConnectedAccountWhereInput
  }

  export type ConnectedAccountUpdateToOneWithWhereWithoutSmtpAccountsInput = {
    where?: ConnectedAccountWhereInput
    data: XOR<ConnectedAccountUpdateWithoutSmtpAccountsInput, ConnectedAccountUncheckedUpdateWithoutSmtpAccountsInput>
  }

  export type ConnectedAccountUpdateWithoutSmtpAccountsInput = {
    id?: StringFieldUpdateOperationsInput | string
    connectionId?: StringFieldUpdateOperationsInput | string
    neupid?: StringFieldUpdateOperationsInput | string
    displayName?: StringFieldUpdateOperationsInput | string
    displayImage?: NullableStringFieldUpdateOperationsInput | string | null
    lastActive?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastSynced?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: StringFieldUpdateOperationsInput | string
    draftEmailMessages?: DraftEmailMessageUpdateManyWithoutAccountNestedInput
  }

  export type ConnectedAccountUncheckedUpdateWithoutSmtpAccountsInput = {
    id?: StringFieldUpdateOperationsInput | string
    connectionId?: StringFieldUpdateOperationsInput | string
    neupid?: StringFieldUpdateOperationsInput | string
    displayName?: StringFieldUpdateOperationsInput | string
    displayImage?: NullableStringFieldUpdateOperationsInput | string | null
    lastActive?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastSynced?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: StringFieldUpdateOperationsInput | string
    draftEmailMessages?: DraftEmailMessageUncheckedUpdateManyWithoutAccountNestedInput
  }

  export type MailboxUpsertWithoutSmtpAccountsInput = {
    update: XOR<MailboxUpdateWithoutSmtpAccountsInput, MailboxUncheckedUpdateWithoutSmtpAccountsInput>
    create: XOR<MailboxCreateWithoutSmtpAccountsInput, MailboxUncheckedCreateWithoutSmtpAccountsInput>
    where?: MailboxWhereInput
  }

  export type MailboxUpdateToOneWithWhereWithoutSmtpAccountsInput = {
    where?: MailboxWhereInput
    data: XOR<MailboxUpdateWithoutSmtpAccountsInput, MailboxUncheckedUpdateWithoutSmtpAccountsInput>
  }

  export type MailboxUpdateWithoutSmtpAccountsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    createdOn?: DateTimeFieldUpdateOperationsInput | Date | string
    lastChecked?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    mailBodies?: MailBodyUpdateManyWithoutMailboxNestedInput
  }

  export type MailboxUncheckedUpdateWithoutSmtpAccountsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    createdOn?: DateTimeFieldUpdateOperationsInput | Date | string
    lastChecked?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    mailBodies?: MailBodyUncheckedUpdateManyWithoutMailboxNestedInput
  }

  export type SmtpAccountCreateManyAccountInput = {
    id?: string
    mailboxId: string
    passphrase: string
    expiresOn?: Date | string | null
    status: string
    createdOn: Date | string
  }

  export type DraftEmailMessageCreateManyAccountInput = {
    id?: string
    fromAddress: string
    to?: DraftEmailMessageCreatetoInput | string[]
    toCc?: DraftEmailMessageCreatetoCcInput | string[]
    toBcc?: DraftEmailMessageCreatetoBccInput | string[]
    replyTo?: string | null
    subject?: string
    body?: string
    attachments?: JsonNullValueInput | InputJsonValue
  }

  export type SmtpAccountUpdateWithoutAccountInput = {
    id?: StringFieldUpdateOperationsInput | string
    passphrase?: StringFieldUpdateOperationsInput | string
    expiresOn?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: StringFieldUpdateOperationsInput | string
    createdOn?: DateTimeFieldUpdateOperationsInput | Date | string
    mailbox?: MailboxUpdateOneRequiredWithoutSmtpAccountsNestedInput
  }

  export type SmtpAccountUncheckedUpdateWithoutAccountInput = {
    id?: StringFieldUpdateOperationsInput | string
    mailboxId?: StringFieldUpdateOperationsInput | string
    passphrase?: StringFieldUpdateOperationsInput | string
    expiresOn?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: StringFieldUpdateOperationsInput | string
    createdOn?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SmtpAccountUncheckedUpdateManyWithoutAccountInput = {
    id?: StringFieldUpdateOperationsInput | string
    mailboxId?: StringFieldUpdateOperationsInput | string
    passphrase?: StringFieldUpdateOperationsInput | string
    expiresOn?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: StringFieldUpdateOperationsInput | string
    createdOn?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DraftEmailMessageUpdateWithoutAccountInput = {
    id?: StringFieldUpdateOperationsInput | string
    fromAddress?: StringFieldUpdateOperationsInput | string
    to?: DraftEmailMessageUpdatetoInput | string[]
    toCc?: DraftEmailMessageUpdatetoCcInput | string[]
    toBcc?: DraftEmailMessageUpdatetoBccInput | string[]
    replyTo?: NullableStringFieldUpdateOperationsInput | string | null
    subject?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    attachments?: JsonNullValueInput | InputJsonValue
  }

  export type DraftEmailMessageUncheckedUpdateWithoutAccountInput = {
    id?: StringFieldUpdateOperationsInput | string
    fromAddress?: StringFieldUpdateOperationsInput | string
    to?: DraftEmailMessageUpdatetoInput | string[]
    toCc?: DraftEmailMessageUpdatetoCcInput | string[]
    toBcc?: DraftEmailMessageUpdatetoBccInput | string[]
    replyTo?: NullableStringFieldUpdateOperationsInput | string | null
    subject?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    attachments?: JsonNullValueInput | InputJsonValue
  }

  export type DraftEmailMessageUncheckedUpdateManyWithoutAccountInput = {
    id?: StringFieldUpdateOperationsInput | string
    fromAddress?: StringFieldUpdateOperationsInput | string
    to?: DraftEmailMessageUpdatetoInput | string[]
    toCc?: DraftEmailMessageUpdatetoCcInput | string[]
    toBcc?: DraftEmailMessageUpdatetoBccInput | string[]
    replyTo?: NullableStringFieldUpdateOperationsInput | string | null
    subject?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    attachments?: JsonNullValueInput | InputJsonValue
  }

  export type EmailAddressCreateManyAccountInput = {
    id?: string
    email: string
    domainId: string
    status: string
  }

  export type EmailAddressUpdateWithoutAccountInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    domain?: DomainUpdateOneRequiredWithoutEmailAddressesNestedInput
    emailMessages?: EmailMessageUpdateManyWithoutEmailAddressNestedInput
  }

  export type EmailAddressUncheckedUpdateWithoutAccountInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    domainId?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    emailMessages?: EmailMessageUncheckedUpdateManyWithoutEmailAddressNestedInput
  }

  export type EmailAddressUncheckedUpdateManyWithoutAccountInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    domainId?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
  }

  export type IdentityCreateManyOrganizationInput = {
    id?: string
    email: string
    name: string
    organizationMetadata?: JsonNullValueInput | InputJsonValue
    image?: string | null
    details?: JsonNullValueInput | InputJsonValue
  }

  export type IdentityUpdateWithoutOrganizationInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    organizationMetadata?: JsonNullValueInput | InputJsonValue
    image?: NullableStringFieldUpdateOperationsInput | string | null
    details?: JsonNullValueInput | InputJsonValue
  }

  export type IdentityUncheckedUpdateWithoutOrganizationInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    organizationMetadata?: JsonNullValueInput | InputJsonValue
    image?: NullableStringFieldUpdateOperationsInput | string | null
    details?: JsonNullValueInput | InputJsonValue
  }

  export type IdentityUncheckedUpdateManyWithoutOrganizationInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    organizationMetadata?: JsonNullValueInput | InputJsonValue
    image?: NullableStringFieldUpdateOperationsInput | string | null
    details?: JsonNullValueInput | InputJsonValue
  }

  export type EmailAddressCreateManyDomainInput = {
    id?: string
    email: string
    accountId?: string | null
    status: string
  }

  export type EmailAddressUpdateWithoutDomainInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    account?: AccountUpdateOneWithoutEmailAddressesNestedInput
    emailMessages?: EmailMessageUpdateManyWithoutEmailAddressNestedInput
  }

  export type EmailAddressUncheckedUpdateWithoutDomainInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    accountId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    emailMessages?: EmailMessageUncheckedUpdateManyWithoutEmailAddressNestedInput
  }

  export type EmailAddressUncheckedUpdateManyWithoutDomainInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    accountId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
  }

  export type EmailMessageCreateManyEmailAddressInput = {
    id?: string
    subject: string
    body: string
    attachments?: EmailMessageCreateattachmentsInput | InputJsonValue[]
    senderMeta?: JsonNullValueInput | InputJsonValue
    recipientMeta?: JsonNullValueInput | InputJsonValue
    meta?: JsonNullValueInput | InputJsonValue
    summary?: string | null
    truthfulScore?: number | null
    spamScore?: number | null
    direction?: $Enums.EmailMessageDirection
    status?: $Enums.EmailMessageStatus
    mailerIdentifier: string
    receivedAt?: Date | string
  }

  export type EmailMessageUpdateWithoutEmailAddressInput = {
    id?: StringFieldUpdateOperationsInput | string
    subject?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    attachments?: EmailMessageUpdateattachmentsInput | InputJsonValue[]
    senderMeta?: JsonNullValueInput | InputJsonValue
    recipientMeta?: JsonNullValueInput | InputJsonValue
    meta?: JsonNullValueInput | InputJsonValue
    summary?: NullableStringFieldUpdateOperationsInput | string | null
    truthfulScore?: NullableIntFieldUpdateOperationsInput | number | null
    spamScore?: NullableIntFieldUpdateOperationsInput | number | null
    direction?: EnumEmailMessageDirectionFieldUpdateOperationsInput | $Enums.EmailMessageDirection
    status?: EnumEmailMessageStatusFieldUpdateOperationsInput | $Enums.EmailMessageStatus
    mailerIdentifier?: StringFieldUpdateOperationsInput | string
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type EmailMessageUncheckedUpdateWithoutEmailAddressInput = {
    id?: StringFieldUpdateOperationsInput | string
    subject?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    attachments?: EmailMessageUpdateattachmentsInput | InputJsonValue[]
    senderMeta?: JsonNullValueInput | InputJsonValue
    recipientMeta?: JsonNullValueInput | InputJsonValue
    meta?: JsonNullValueInput | InputJsonValue
    summary?: NullableStringFieldUpdateOperationsInput | string | null
    truthfulScore?: NullableIntFieldUpdateOperationsInput | number | null
    spamScore?: NullableIntFieldUpdateOperationsInput | number | null
    direction?: EnumEmailMessageDirectionFieldUpdateOperationsInput | $Enums.EmailMessageDirection
    status?: EnumEmailMessageStatusFieldUpdateOperationsInput | $Enums.EmailMessageStatus
    mailerIdentifier?: StringFieldUpdateOperationsInput | string
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type EmailMessageUncheckedUpdateManyWithoutEmailAddressInput = {
    id?: StringFieldUpdateOperationsInput | string
    subject?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    attachments?: EmailMessageUpdateattachmentsInput | InputJsonValue[]
    senderMeta?: JsonNullValueInput | InputJsonValue
    recipientMeta?: JsonNullValueInput | InputJsonValue
    meta?: JsonNullValueInput | InputJsonValue
    summary?: NullableStringFieldUpdateOperationsInput | string | null
    truthfulScore?: NullableIntFieldUpdateOperationsInput | number | null
    spamScore?: NullableIntFieldUpdateOperationsInput | number | null
    direction?: EnumEmailMessageDirectionFieldUpdateOperationsInput | $Enums.EmailMessageDirection
    status?: EnumEmailMessageStatusFieldUpdateOperationsInput | $Enums.EmailMessageStatus
    mailerIdentifier?: StringFieldUpdateOperationsInput | string
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MailBodyCreateManyMailboxInput = {
    id?: string
    subject: string
    body: string
    attachments?: MailBodyCreateattachmentsInput | InputJsonValue[]
    direction: string
    folder: string
    tags?: MailBodyCreatetagsInput | InputJsonValue[]
    doneOn?: Date | string | null
    status: string
  }

  export type SmtpAccountCreateManyMailboxInput = {
    id?: string
    accountId: string
    passphrase: string
    expiresOn?: Date | string | null
    status: string
    createdOn: Date | string
  }

  export type MailBodyUpdateWithoutMailboxInput = {
    id?: StringFieldUpdateOperationsInput | string
    subject?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    attachments?: MailBodyUpdateattachmentsInput | InputJsonValue[]
    direction?: StringFieldUpdateOperationsInput | string
    folder?: StringFieldUpdateOperationsInput | string
    tags?: MailBodyUpdatetagsInput | InputJsonValue[]
    doneOn?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: StringFieldUpdateOperationsInput | string
  }

  export type MailBodyUncheckedUpdateWithoutMailboxInput = {
    id?: StringFieldUpdateOperationsInput | string
    subject?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    attachments?: MailBodyUpdateattachmentsInput | InputJsonValue[]
    direction?: StringFieldUpdateOperationsInput | string
    folder?: StringFieldUpdateOperationsInput | string
    tags?: MailBodyUpdatetagsInput | InputJsonValue[]
    doneOn?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: StringFieldUpdateOperationsInput | string
  }

  export type MailBodyUncheckedUpdateManyWithoutMailboxInput = {
    id?: StringFieldUpdateOperationsInput | string
    subject?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    attachments?: MailBodyUpdateattachmentsInput | InputJsonValue[]
    direction?: StringFieldUpdateOperationsInput | string
    folder?: StringFieldUpdateOperationsInput | string
    tags?: MailBodyUpdatetagsInput | InputJsonValue[]
    doneOn?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: StringFieldUpdateOperationsInput | string
  }

  export type SmtpAccountUpdateWithoutMailboxInput = {
    id?: StringFieldUpdateOperationsInput | string
    passphrase?: StringFieldUpdateOperationsInput | string
    expiresOn?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: StringFieldUpdateOperationsInput | string
    createdOn?: DateTimeFieldUpdateOperationsInput | Date | string
    account?: ConnectedAccountUpdateOneRequiredWithoutSmtpAccountsNestedInput
  }

  export type SmtpAccountUncheckedUpdateWithoutMailboxInput = {
    id?: StringFieldUpdateOperationsInput | string
    accountId?: StringFieldUpdateOperationsInput | string
    passphrase?: StringFieldUpdateOperationsInput | string
    expiresOn?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: StringFieldUpdateOperationsInput | string
    createdOn?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SmtpAccountUncheckedUpdateManyWithoutMailboxInput = {
    id?: StringFieldUpdateOperationsInput | string
    accountId?: StringFieldUpdateOperationsInput | string
    passphrase?: StringFieldUpdateOperationsInput | string
    expiresOn?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: StringFieldUpdateOperationsInput | string
    createdOn?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}
