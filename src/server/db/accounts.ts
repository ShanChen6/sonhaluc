// Tài khoản và danh tính trong Postgres. Neon HTTP không có transaction tương tác, nên mỗi bước là một câu lệnh
// tự đứng được: hai request song song gắn cùng danh tính thì người gắn trước thắng.

import { and, eq, gt, gte, isNull } from "drizzle-orm";
import type { PgDatabase, PgQueryResultHKT } from "drizzle-orm/pg-core";
import { PASSWORD_PROVIDER, type Account, type AccountStore, type OAuthProfile, type PasswordPatch, type PasswordRecord, type ProviderId, type ResetRecord } from "../accounts";
import { accounts, identities, passwordResets } from "./schema";

export type Db = PgDatabase<PgQueryResultHKT, Record<string, never>>;

export class DrizzleAccountStore implements AccountStore {
  constructor(private readonly db: Db) {}

  async owner(provider: ProviderId, subject: string): Promise<string | null> {
    const [row] = await this.db
      .select({ accountId: identities.accountId })
      .from(identities)
      .where(and(eq(identities.provider, provider), eq(identities.subject, subject)))
      .limit(1);
    return row?.accountId ?? null;
  }

  async link(accountId: string, p: OAuthProfile, now: number): Promise<string> {
    await this.db
      .insert(accounts)
      .values({ id: accountId, name: p.name, createdAt: now, lastLoginAt: now })
      .onConflictDoUpdate({ target: accounts.id, set: { name: p.name, lastLoginAt: now } });
    await this.db.insert(identities).values({ provider: p.provider, subject: p.subject, accountId, createdAt: now }).onConflictDoNothing();
    return (await this.owner(p.provider, p.subject)) ?? accountId;
  }

  async get(id: string): Promise<Account | null> {
    const [row] = await this.db.select().from(accounts).where(eq(accounts.id, id)).limit(1);
    if (!row) return null;
    const ids = await this.db.select({ provider: identities.provider, subject: identities.subject }).from(identities).where(eq(identities.accountId, id));
    const providers = [...new Set(ids.filter((i) => i.provider !== PASSWORD_PROVIDER).map((i) => i.provider as ProviderId))].sort();
    const username = ids.find((i) => i.provider === PASSWORD_PROVIDER)?.subject ?? null;
    return { id: row.id, name: row.name, providers, username, email: row.email, createdAt: row.createdAt };
  }

  async getPassword(username: string): Promise<PasswordRecord | null> {
    const [row] = await this.db
      .select()
      .from(identities)
      .where(and(eq(identities.provider, PASSWORD_PROVIDER), eq(identities.subject, username)))
      .limit(1);
    if (!row?.passwordHash) return null;
    return { accountId: row.accountId, hash: row.passwordHash, failedCount: row.failedCount, lockedUntil: row.lockedUntil };
  }

  async createPassword(accountId: string, username: string, hash: string, now: number): Promise<boolean> {
    await this.db.insert(accounts).values({ id: accountId, name: username, createdAt: now, lastLoginAt: now }).onConflictDoNothing();
    const rows = await this.db
      .insert(identities)
      .values({ provider: PASSWORD_PROVIDER, subject: username, accountId, createdAt: now, passwordHash: hash })
      .onConflictDoNothing()
      .returning({ accountId: identities.accountId });
    return rows.length > 0;
  }

  async updatePassword(username: string, patch: PasswordPatch): Promise<void> {
    await this.db
      .update(identities)
      .set({ passwordHash: patch.hash, failedCount: patch.failedCount, lockedUntil: patch.lockedUntil })
      .where(and(eq(identities.provider, PASSWORD_PROVIDER), eq(identities.subject, username)));
  }

  async setEmail(accountId: string, email: string | null): Promise<void> {
    await this.db.update(accounts).set({ email }).where(eq(accounts.id, accountId));
  }

  async usernamesByEmail(email: string, limit: number): Promise<string[]> {
    const rows = await this.db
      .select({ username: identities.subject })
      .from(identities)
      .innerJoin(accounts, eq(accounts.id, identities.accountId))
      .where(and(eq(identities.provider, PASSWORD_PROVIDER), eq(accounts.email, email)))
      .orderBy(identities.subject)
      .limit(limit);
    return rows.map((r) => r.username);
  }

  async addReset(reset: ResetRecord): Promise<void> {
    await this.db.insert(passwordResets).values(reset);
  }

  async countResets(username: string, since: number): Promise<number> {
    const rows = await this.db
      .select({ tokenHash: passwordResets.tokenHash })
      .from(passwordResets)
      .where(and(eq(passwordResets.username, username), gte(passwordResets.createdAt, since)));
    return rows.length;
  }

  /** Một câu UPDATE có điều kiện: hai request dùng cùng đường dẫn thì chỉ một bên thành. */
  async consumeReset(tokenHash: string, now: number): Promise<string | null> {
    const [row] = await this.db
      .update(passwordResets)
      .set({ usedAt: now })
      .where(and(eq(passwordResets.tokenHash, tokenHash), isNull(passwordResets.usedAt), gt(passwordResets.expiresAt, now)))
      .returning({ username: passwordResets.username });
    return row?.username ?? null;
  }

  async expireResets(username: string, now: number): Promise<void> {
    await this.db
      .update(passwordResets)
      .set({ usedAt: now })
      .where(and(eq(passwordResets.username, username), isNull(passwordResets.usedAt)));
  }
}
