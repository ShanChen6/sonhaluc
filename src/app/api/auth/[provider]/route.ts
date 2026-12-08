// GET /api/auth/:provider: bắt đầu đăng nhập Google hoặc GitHub.

import { NextResponse, type NextRequest } from "next/server";
import { json, setPending } from "@/server/http";
import { authorizationUrl, credentials, encodePending, isProvider, newPendingLogin, redirectUri } from "@/server/oauth";
import { accountStore } from "@/server/store";

export async function GET(request: NextRequest, ctx: { params: Promise<{ provider: string }> }) {
  const { provider } = await ctx.params;
  if (!isProvider(provider) || !accountStore()) return json({ error: "notFound" }, 404);
  const creds = credentials(provider);
  if (!creds) return json({ error: "providerDisabled" }, 404);
  const pending = newPendingLogin(provider);
  const res = NextResponse.redirect(authorizationUrl(pending, creds, redirectUri(request.nextUrl.origin, provider)));
  setPending(res, encodePending(pending));
  return res;
}
