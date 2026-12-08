// Email của tài khoản và lấy lại mật khẩu qua email, theo cách Cờ Lau làm (Shan 08/12/2026: "làm giống Cờ Lau").
// - Email chỉ được lưu sau khi người chơi bấm đường dẫn xác nhận gửi tới chính email đó (24 giờ). Mỗi email thuộc
//   tối đa một tài khoản; trùng thì báo ở bước xác nhận, cho người đọc được thư.
// - Quên mật khẩu: nhập tên đăng nhập hoặc email; thư mang đường dẫn đặt lại dùng một lần, sống 30 phút. Trang luôn
//   báo "nếu đúng thì đã gửi" để không dò được tên hay email nào có thật.
// Hàm ở đây chỉ soạn thư; route gửi sau khi đã trả lời (thời gian trả lời không lộ gì). docs/implementation/accounts.md mục 1a.

import { createHash, randomBytes } from "node:crypto";
import type { AccountStore, TokenPurpose } from "./accounts";
import type { Mail } from "./mail";
import { hashPassword, login, normalizeUsername, PASSWORD_MAX, PASSWORD_MIN, type PasswordError } from "./password";

export const EMAIL_MAX = 254;
/** Kiểm thô (có @, có dấu chấm ở tên miền, không khoảng trắng): thư xác nhận mới là phép thử thật. */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const RESET_TTL_MS = 30 * 60 * 1000;
export const VERIFY_TTL_MS = 24 * 60 * 60 * 1000;
/** Mỗi tài khoản nhận tối đa ngần này thư mỗi loại trong một giờ (chống dùng form để gửi thư rác). */
export const MAX_MAILS_PER_HOUR = 3;
const HOUR_MS = 60 * 60 * 1000;

export const RESET_PATH = "/dat-lai-mat-khau";
export const VERIFY_PATH = "/api/auth/email/verify";

/** Email đã chuẩn hóa (bỏ khoảng trắng, chữ thường), hoặc null nếu sai dạng. */
export function normalizeEmail(raw: string): string | null {
  const email = raw.trim().toLowerCase();
  return email.length <= EMAIL_MAX && EMAIL_PATTERN.test(email) ? email : null;
}

export const hashToken = (token: string): string => createHash("sha256").update(token).digest("base64url");

async function issue(store: AccountStore, purpose: TokenPurpose, accountId: string, email: string, now: number, ttl: number): Promise<string | null> {
  if ((await store.countTokens(accountId, purpose, now - HOUR_MS)) >= MAX_MAILS_PER_HOUR) return null;
  const token = randomBytes(32).toString("base64url");
  await store.addToken({ tokenHash: hashToken(token), purpose, accountId, email, createdAt: now, expiresAt: now + ttl });
  return token;
}

export type EmailError = "badEmail" | "tooMany" | "noPassword";

export type EmailRequestResult = { readonly ok: true; readonly mail: Mail | null } | { readonly ok: false; readonly error: EmailError };

/**
 * Thêm hoặc đổi email: soạn thư xác nhận gửi tới email mới; email cũ (nếu có) giữ nguyên tới khi xác nhận. Không
 * báo email đã thuộc người khác ở bước này. Email trùng email đang có thì không gửi gì.
 */
export async function requestEmailVerify(store: AccountStore, accountId: string, raw: string, now: number, origin: string): Promise<EmailRequestResult> {
  const email = normalizeEmail(raw);
  if (!email) return { ok: false, error: "badEmail" };
  const account = await store.get(accountId);
  if (!account?.username) return { ok: false, error: "noPassword" };
  if (account.email === email) return { ok: true, mail: null };
  const token = await issue(store, "verify", accountId, email, now, VERIFY_TTL_MS);
  if (!token) return { ok: false, error: "tooMany" };
  return { ok: true, mail: verifyMail(email, account.username, `${origin}${VERIFY_PATH}?t=${token}`, VERIFY_TTL_MS / HOUR_MS) };
}

export type ChangeEmailResult =
  | { readonly ok: true; readonly mail: Mail | null; readonly removed: boolean }
  | { readonly ok: false; readonly error: EmailError | PasswordError };

/**
 * Màn Tài khoản: thêm/đổi email (gửi thư xác nhận) hoặc xóa email (chuỗi rỗng). Khác Cờ Lau một chút: phải nhập lại
 * mật khẩu, để ai chỉ trộm được cookie phiên không gắn email của mình vào rồi lấy luôn tài khoản.
 */
export async function changeEmail(store: AccountStore, accountId: string, input: { email: string; password: string }, now: number, origin: string): Promise<ChangeEmailResult> {
  const removing = input.email.trim() === "";
  if (!removing && !normalizeEmail(input.email)) return { ok: false, error: "badEmail" };
  const account = await store.get(accountId);
  if (!account?.username) return { ok: false, error: "noPassword" };
  const r = await login(store, { username: account.username, password: input.password }, now);
  if (!r.ok) return r;
  if (removing) {
    await store.setEmail(accountId, null);
    await store.deleteTokens(accountId, "verify");
    return { ok: true, mail: null, removed: true };
  }
  const v = await requestEmailVerify(store, accountId, input.email, now, origin);
  return v.ok ? { ok: true, mail: v.mail, removed: false } : v;
}

export type ConfirmResult = { readonly ok: true; readonly accountId: string } | { readonly ok: false; readonly error: "badToken" | "emailTaken" };

/** Bấm đường dẫn xác nhận: lưu email vào tài khoản. */
export async function confirmEmail(store: AccountStore, token: string, now: number): Promise<ConfirmResult> {
  const t = token ? await store.takeToken(hashToken(token), "verify", now) : null;
  if (!t) return { ok: false, error: "badToken" };
  if (!(await store.setEmail(t.accountId, t.email))) return { ok: false, error: "emailTaken" };
  // Email đổi thì các đường dẫn đặt lại đã gửi tới email cũ hết dùng được (resetPassword cũng kiểm).
  await store.deleteTokens(t.accountId, "reset");
  return { ok: true, accountId: t.accountId };
}

/**
 * Quên mật khẩu: `login` là tên đăng nhập hoặc email. Chỉ soạn thư khi tài khoản có cả tên đăng nhập lẫn email đã
 * xác nhận (và chưa vượt giới hạn thư); mọi trường hợp khác trả null, người gửi không phân biệt được.
 */
export async function requestPasswordReset(store: AccountStore, input: { login: string }, now: number, origin: string): Promise<Mail | null> {
  const raw = input.login.trim();
  let accountId: string | null;
  if (raw.includes("@")) {
    const email = normalizeEmail(raw);
    accountId = email ? await store.accountByEmail(email) : null;
  } else {
    accountId = (await store.getPassword(normalizeUsername(raw)))?.accountId ?? null;
  }
  const account = accountId ? await store.get(accountId) : null;
  if (!account?.username || !account.email) return null;
  const token = await issue(store, "reset", account.id, account.email, now, RESET_TTL_MS);
  if (!token) return null;
  return resetMail(account.email, account.username, `${origin}${RESET_PATH}?t=${token}`, RESET_TTL_MS / 60_000);
}

export type ResetError = "badPassword" | "mismatch" | "expired";

export type ResetResult = { readonly ok: true; readonly accountId: string } | { readonly ok: false; readonly error: ResetError };

/**
 * Đặt mật khẩu mới bằng mã trong thư. Kiểm mật khẩu trước (gõ sai thì đường dẫn vẫn còn). Xong thì mọi mã đặt lại
 * khác hỏng theo, tên đang bị khóa vì sai nhiều lần được mở. Mã gửi tới email cũ không dùng được sau khi đổi email.
 */
export async function resetPassword(store: AccountStore, input: { token: string; password: string; confirm: string }, now: number): Promise<ResetResult> {
  if (input.password.length < PASSWORD_MIN || input.password.length > PASSWORD_MAX) return { ok: false, error: "badPassword" };
  if (input.password !== input.confirm) return { ok: false, error: "mismatch" };
  const t = input.token ? await store.takeToken(hashToken(input.token), "reset", now) : null;
  const account = t ? await store.get(t.accountId) : null;
  if (!t || !account?.username || account.email !== t.email) return { ok: false, error: "expired" };
  await store.updatePassword(account.username, { hash: await hashPassword(input.password), failedCount: 0, lockedUntil: null });
  await store.deleteTokens(account.id, "reset");
  return { ok: true, accountId: account.id };
}

// Thư: tên đăng nhập chỉ có [a-z0-9_.], đường dẫn là base64url và email đã qua kiểm dạng không có khoảng trắng; vẫn
// thoát HTML cho chắc.
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function layout(lines: readonly string[], url: string, button: string): string {
  const body = lines.map((l) => `<p style="margin:0 0 12px">${esc(l)}</p>`).join("");
  const link = esc(url);
  return `<div style="font-family:Georgia,serif;max-width:480px;color:#1f1a14;line-height:1.6">
<h2 style="color:#8a2b1d;margin:0 0 16px">Sơn Hà Lục</h2>${body}
<p style="margin:20px 0"><a href="${link}" style="background:#9b2c1f;color:#fff;padding:10px 18px;border-radius:6px;text-decoration:none;font-weight:bold">${esc(button)}</a></p>
<p style="font-size:12px;color:#6b5a48">Nút không bấm được thì mở đường dẫn này: <a href="${link}">${link}</a></p></div>`;
}

function verifyMail(to: string, username: string, url: string, hours: number): Mail {
  const lines = [
    `Bạn vừa ghi email này cho tài khoản Sơn Hà Lục “${username}”. Bấm nút dưới đây để xác nhận; sau đó dùng được email này để lấy lại mật khẩu khi quên.`,
    `Đường dẫn dùng được một lần trong ${hours} giờ. Nếu không phải bạn thì cứ bỏ qua thư này.`,
  ];
  return { to, subject: "Xác nhận email cho tài khoản Sơn Hà Lục", text: `${lines.join("\n\n")}\n\n${url}\n`, html: layout(lines, url, "Xác nhận email") };
}

function resetMail(to: string, username: string, url: string, minutes: number): Mail {
  const lines = [
    `Có người (chắc là bạn) vừa xin đặt lại mật khẩu cho tên đăng nhập “${username}” trên Sơn Hà Lục. Bấm nút dưới đây để đặt mật khẩu mới.`,
    `Đường dẫn dùng được một lần trong ${minutes} phút. Nếu không phải bạn thì cứ bỏ qua thư này, mật khẩu cũ vẫn giữ nguyên.`,
  ];
  return { to, subject: "Đặt lại mật khẩu Sơn Hà Lục", text: `${lines.join("\n\n")}\n\n${url}\n`, html: layout(lines, url, "Đặt mật khẩu mới") };
}
