// Phiên đăng nhập: id tài khoản lưu trong cookie có chữ ký HMAC (client không giả được id người khác).
// Chưa đăng nhập là khách: chơi bằng bản lưu trên máy, không có dòng nào trên server.
// Xem docs/implementation/accounts.md.

import { createHmac, randomUUID, timingSafeEqual } from "node:crypto";

export const SESSION_COOKIE = "shl_session";
/** Đăng nhập một lần giữ 1 năm. */
export const SESSION_MAX_AGE = 365 * 24 * 60 * 60;

const DEV_SECRET = "son-ha-luc-dev-secret-khong-dung-cho-production";

function secret(): string {
  const s = process.env.SESSION_SECRET;
  if (s) return s;
  if (process.env.NODE_ENV === "production" && process.env.SHL_MEMORY_STORE !== "1") throw new Error("Thiếu biến môi trường SESSION_SECRET");
  return DEV_SECRET;
}

const mac = (id: string, key: string) => createHmac("sha256", key).update(id).digest("base64url");

/** Giá trị cookie: `<id>.<chữ ký>`. */
export function signSession(id: string, key = secret()): string {
  return `${id}.${mac(id, key)}`;
}

/** Id tài khoản nếu cookie hợp lệ, ngược lại null. */
export function verifySession(value: string | undefined, key = secret()): string | null {
  if (!value) return null;
  const dot = value.lastIndexOf(".");
  if (dot <= 0) return null;
  const id = value.slice(0, dot);
  const given = Buffer.from(value.slice(dot + 1));
  const expected = Buffer.from(mac(id, key));
  return given.length === expected.length && timingSafeEqual(given, expected) ? id : null;
}

export const newAccountId = (): string => `a_${randomUUID()}`;
