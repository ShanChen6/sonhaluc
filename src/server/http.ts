// Phần dùng chung của route handler tài khoản: cookie phiên, chặn request từ trang khác, trả JSON.

import { after, NextResponse, type NextRequest } from "next/server";
import { firstLink, MemoryMailer, type Mail, type Mailer } from "./mail";
import { SESSION_COOKIE, SESSION_MAX_AGE, signSession, verifySession } from "./session";

/** Cookie ngắn hạn giữ state và PKCE verifier trong lúc đăng nhập OAuth. */
export const PENDING_COOKIE = "shl_oauth";
export const PENDING_MAX_AGE = 10 * 60;

const secure = () => process.env.NODE_ENV === "production" && process.env.SHL_MEMORY_STORE !== "1";

export function setSession(res: NextResponse, accountId: string): void {
  res.cookies.set(SESSION_COOKIE, signSession(accountId), { httpOnly: true, sameSite: "lax", secure: secure(), path: "/", maxAge: SESSION_MAX_AGE });
}

export function clearSession(res: NextResponse): void {
  res.cookies.set(SESSION_COOKIE, "", { path: "/", maxAge: 0 });
}

export function setPending(res: NextResponse, value: string): void {
  // lax: cookie vẫn được gửi khi nhà cung cấp chuyển hướng (GET) về.
  res.cookies.set(PENDING_COOKIE, value, { httpOnly: true, sameSite: "lax", secure: secure(), path: "/api/auth", maxAge: PENDING_MAX_AGE });
}

export const sessionOf = (request: NextRequest): string | null => verifySession(request.cookies.get(SESSION_COOKIE)?.value);

/** Request ghi từ trang khác bị chặn: trình duyệt luôn gửi Origin với POST/PUT. */
export function sameOrigin(request: NextRequest): boolean {
  const origin = request.headers.get("origin");
  return origin !== null && origin === request.nextUrl.origin;
}

export async function readJson(request: NextRequest): Promise<Record<string, unknown>> {
  try {
    const v: unknown = await request.json();
    return typeof v === "object" && v !== null && !Array.isArray(v) ? (v as Record<string, unknown>) : {};
  } catch {
    return {};
  }
}

export const text = (body: Record<string, unknown>, key: string): string => {
  const v = body[key];
  return typeof v === "string" ? v : "";
};

export const json = (body: unknown, status = 200): NextResponse => NextResponse.json(body, { status, headers: { "cache-control": "no-store" } });

/**
 * Gốc trang cho đường dẫn gửi qua email. Production không tin header Host (kẻ xấu đổi Host thì đường dẫn trong thư
 * trỏ về trang của họ): dùng SITE_URL, hoặc tên miền production Vercel tự đặt.
 */
export function siteOrigin(request: NextRequest, env: Readonly<Record<string, string | undefined>> = process.env): string {
  if (env.SITE_URL) return env.SITE_URL.replace(/\/+$/, "");
  if (env.NODE_ENV === "production" && env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return request.nextUrl.origin;
}

/**
 * Gửi thư sau khi đã trả lời (thời gian trả lời không lộ có gửi hay không). Hộp thư giả (dev/e2e) thì gửi ngay và trả
 * đường dẫn trong thư để trang hiện ra cho người thử bấm; thư thật thì trả null.
 */
export async function deliver(mailer: Mailer, mail: Mail | null): Promise<string | null> {
  if (mailer instanceof MemoryMailer) {
    if (mail) await mailer.send(mail);
    return firstLink(mail);
  }
  if (mail)
    after(async () => {
      try {
        await mailer.send(mail);
      } catch (e) {
        console.error("mail failed", e);
      }
    });
  return null;
}
