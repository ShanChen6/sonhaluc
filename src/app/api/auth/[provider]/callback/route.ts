// GET /api/auth/:provider/callback: nhà cung cấp chuyển về. Thành công thì đặt cookie phiên và về /game?login=ok
// (màn chơi đồng bộ bản lưu ngay sau đó); hủy hoặc lỗi thì về trang đăng nhập báo lỗi (/dang-nhap?loi=oauth).

import { NextResponse, type NextRequest } from "next/server";
import { PENDING_COOKIE, sessionOf, setSession } from "@/server/http";
import { completeLogin, credentials, decodePending, isProvider, redirectUri } from "@/server/oauth";
import { newAccountId } from "@/server/session";
import { accountStore } from "@/server/store";

export async function GET(request: NextRequest, ctx: { params: Promise<{ provider: string }> }) {
  const { provider } = await ctx.params;
  const origin = request.nextUrl.origin;
  const store = accountStore();
  const creds = isProvider(provider) ? credentials(provider) : null;
  const accountId =
    store && creds && isProvider(provider)
      ? await completeLogin({
          provider,
          pending: decodePending(request.cookies.get(PENDING_COOKIE)?.value),
          code: request.nextUrl.searchParams.get("code"),
          state: request.nextUrl.searchParams.get("state"),
          current: sessionOf(request),
          creds,
          redirect: redirectUri(origin, provider),
          store,
          now: Date.now(),
          newId: newAccountId,
        })
      : null;
  const res = NextResponse.redirect(new URL(accountId ? "/game?login=ok" : "/dang-nhap?loi=oauth", origin));
  res.cookies.set(PENDING_COOKIE, "", { path: "/api/auth", maxAge: 0 });
  if (accountId) setSession(res, accountId);
  return res;
}
