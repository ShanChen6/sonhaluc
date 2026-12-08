// Chọn nơi lưu: Postgres (Neon) khi có DATABASE_URL, còn không thì bộ nhớ của tiến trình (chỉ cho dev và
// e2e: trên Vercel mỗi instance có bộ nhớ riêng nên tài khoản tắt hẳn nếu thiếu database).

import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { MemoryAccountStore, type AccountStore } from "./accounts";
import { DrizzleAccountStore, type Db } from "./db/accounts";
import { DrizzleSaveStore } from "./db/saves";
import { MemoryMailer, realMailer, type Mailer } from "./mail";
import { MemorySaveStore, type SaveStore } from "./saves";

interface Stores {
  readonly accounts: AccountStore;
  readonly saves: SaveStore;
  /** null: chưa cấu hình gửi thư, không lấy lại được mật khẩu. */
  readonly mailer: Mailer | null;
}

let cached: Stores | null | undefined;

/** Tài khoản có bật không: có database, hoặc đang dev/e2e (SHL_MEMORY_STORE=1). */
export function accountsEnabled(env: Readonly<Record<string, string | undefined>> = process.env): boolean {
  return !!env.DATABASE_URL || env.NODE_ENV !== "production" || env.SHL_MEMORY_STORE === "1";
}

function stores(): Stores | null {
  if (cached !== undefined) return cached;
  const url = process.env.DATABASE_URL;
  if (url) {
    const db = drizzle(neon(url)) as unknown as Db;
    cached = { accounts: new DrizzleAccountStore(db), saves: new DrizzleSaveStore(db), mailer: realMailer() };
  } else {
    // Tài khoản trong bộ nhớ chỉ là thử: thư cũng vào hộp thư giả, trừ khi đã cấu hình gửi thật.
    cached = accountsEnabled() ? { accounts: new MemoryAccountStore(), saves: new MemorySaveStore(), mailer: realMailer() ?? new MemoryMailer() } : null;
  }
  return cached;
}

export const accountStore = (): AccountStore | null => stores()?.accounts ?? null;
export const saveStore = (): SaveStore | null => stores()?.saves ?? null;
export const mailer = (): Mailer | null => stores()?.mailer ?? null;
