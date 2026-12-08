// GET /api/auth/me: tài khoản đang đăng nhập (null nếu là khách) và các cách đăng nhập đang bật.

import type { NextRequest } from "next/server";
import { json, sessionOf } from "@/server/http";
import { enabledProviders } from "@/server/oauth";
import { accountStore } from "@/server/store";

export async function GET(request: NextRequest) {
  const store = accountStore();
  if (!store) return json({ enabled: false, account: null, providers: [] });
  const id = sessionOf(request);
  const a = id ? await store.get(id) : null;
  return json({
    enabled: true,
    providers: enabledProviders(),
    account: a ? { id: a.id, name: a.name, username: a.username, providers: a.providers } : null,
  });
}
