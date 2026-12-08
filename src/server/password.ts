// Đăng ký và đăng nhập bằng tên đăng nhập + mật khẩu. Mật khẩu băm bằng scrypt (có sẵn trong Node); sai liên
// tiếp nhiều lần thì khóa tên đó một lúc để chống dò. Email (tùy chọn) để lấy lại mật khẩu: ./reset.

import { randomBytes, scrypt as scryptCb, timingSafeEqual, type ScryptOptions } from "node:crypto";
import type { AccountStore } from "./accounts";

const scrypt = (password: string, salt: Buffer, keylen: number, options: ScryptOptions) =>
  new Promise<Buffer>((resolve, reject) => scryptCb(password, salt, keylen, options, (err, key) => (err ? reject(err) : resolve(key))));

/** 3–20 ký tự: chữ thường không dấu, số, dấu chấm, gạch dưới. Không phân biệt hoa thường. */
export const USERNAME_PATTERN = /^[a-z0-9_.]{3,20}$/;
export const PASSWORD_MIN = 8;
export const PASSWORD_MAX = 128;
export const MAX_FAILURES = 5;
export const LOCK_MS = 15 * 60 * 1000;

const PARAMS = { N: 16384, r: 8, p: 1 } as const;
const KEY_LEN = 32;

export const normalizeUsername = (raw: string): string => raw.trim().toLowerCase();

/** Kiểm thô (có @, có dấu chấm ở tên miền, không khoảng trắng): thư lấy lại mật khẩu mới là phép thử thật. */
export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const EMAIL_MAX = 254;

export const normalizeEmail = (raw: string): string => raw.trim().toLowerCase();

/** Email đã chuẩn hóa; chuỗi rỗng là không ghi email (null); sai dạng thì undefined. */
export function parseEmail(raw: string): string | null | undefined {
  const email = normalizeEmail(raw);
  if (!email) return null;
  return email.length <= EMAIL_MAX && EMAIL_PATTERN.test(email) ? email : undefined;
}

/** Dạng `scrypt$N$r$p$muối$khóa`: đổi tham số sau này vẫn kiểm được mật khẩu cũ. */
export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16);
  const key = await scrypt(password.normalize("NFC"), salt, KEY_LEN, PARAMS);
  return ["scrypt", PARAMS.N, PARAMS.r, PARAMS.p, salt.toString("base64url"), key.toString("base64url")].join("$");
}

export async function verifyPassword(password: string, stored: string): Promise<boolean> {
  const [algo, n, r, p, salt, key] = stored.split("$");
  if (algo !== "scrypt" || !salt || !key) return false;
  const expected = Buffer.from(key, "base64url");
  const actual = await scrypt(password.normalize("NFC"), Buffer.from(salt, "base64url"), expected.length, { N: Number(n), r: Number(r), p: Number(p) });
  return timingSafeEqual(actual, expected);
}

/** Băm sẵn một mật khẩu giả: tên không tồn tại cũng tốn thời gian như tên có thật. */
let dummy: Promise<string> | null = null;

export type PasswordError = "badUsername" | "badPassword" | "badEmail" | "mismatch" | "taken" | "hasPassword" | "wrong" | "locked";

export type PasswordResult = { readonly ok: true; readonly accountId: string } | { readonly ok: false; readonly error: PasswordError };

/**
 * Đăng ký: gắn tên đăng nhập vào tài khoản đang đăng nhập (đã có Google/GitHub), hoặc tạo tài khoản mới.
 * Mỗi tài khoản có tối đa một tên đăng nhập.
 */
export async function register(
  store: AccountStore,
  input: { username: string; password: string; confirm: string; email?: string },
  current: string | null,
  now: number,
  newId: () => string,
): Promise<PasswordResult> {
  const username = normalizeUsername(input.username);
  if (!USERNAME_PATTERN.test(username)) return { ok: false, error: "badUsername" };
  if (input.password.length < PASSWORD_MIN || input.password.length > PASSWORD_MAX) return { ok: false, error: "badPassword" };
  if (input.password !== input.confirm) return { ok: false, error: "mismatch" };
  const email = parseEmail(input.email ?? "");
  if (email === undefined) return { ok: false, error: "badEmail" };
  const existing = current ? await store.get(current) : null;
  if (existing?.username) return { ok: false, error: "hasPassword" };
  const accountId = existing?.id ?? newId();
  const ok = await store.createPassword(accountId, username, await hashPassword(input.password), now);
  if (!ok) return { ok: false, error: "taken" };
  if (email) await store.setEmail(accountId, email);
  return { ok: true, accountId };
}

export async function login(store: AccountStore, input: { username: string; password: string }, now: number): Promise<PasswordResult> {
  const username = normalizeUsername(input.username);
  const rec = USERNAME_PATTERN.test(username) ? await store.getPassword(username) : null;
  if (!rec) {
    await verifyPassword(input.password.slice(0, PASSWORD_MAX), await (dummy ??= hashPassword("khong-co-tai-khoan-nay")));
    return { ok: false, error: "wrong" };
  }
  if (rec.lockedUntil !== null && now < rec.lockedUntil) return { ok: false, error: "locked" };
  if (input.password.length <= PASSWORD_MAX && (await verifyPassword(input.password, rec.hash))) {
    if (rec.failedCount > 0 || rec.lockedUntil !== null) await store.updatePassword(username, { failedCount: 0, lockedUntil: null });
    return { ok: true, accountId: rec.accountId };
  }
  const failed = rec.failedCount + 1;
  if (failed >= MAX_FAILURES) {
    await store.updatePassword(username, { failedCount: 0, lockedUntil: now + LOCK_MS });
    return { ok: false, error: "locked" };
  }
  await store.updatePassword(username, { failedCount: failed });
  return { ok: false, error: "wrong" };
}

/**
 * Ghi, đổi hoặc xóa (chuỗi rỗng) email của tài khoản đang đăng nhập. Phải nhập lại mật khẩu: ai chỉ lấy được cookie
 * phiên thì không đổi được email sang của mình rồi lấy luôn mật khẩu.
 */
export async function changeEmail(store: AccountStore, accountId: string, input: { email: string; password: string }, now: number): Promise<PasswordResult> {
  const email = parseEmail(input.email);
  if (email === undefined) return { ok: false, error: "badEmail" };
  const account = await store.get(accountId);
  if (!account?.username) return { ok: false, error: "wrong" };
  const r = await login(store, { username: account.username, password: input.password }, now);
  if (!r.ok) return r;
  await store.setEmail(accountId, email);
  return { ok: true, accountId };
}
