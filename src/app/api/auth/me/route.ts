// GET /api/auth/me: tài khoản đang đăng nhập (null nếu là khách), các cách đăng nhập đang bật, và có gửi được thư
// lấy lại mật khẩu không.

import type { NextRequest } from "next/server";
import { json, sessionOf } from "@/server/http";
import { enabledProviders } from "@/server/oauth";
import { accountStore, mailer } from "@/server/store";

export async function GET(request: NextRequest) {
  const store = accountStore();
  if (!store) return json({ enabled: false, account: null, providers: [], passwordReset: false });
  const id = sessionOf(request);
  const a = id ? await store.get(id) : null;
  return json({
    enabled: true,
    providers: enabledProviders(),
    passwordReset: mailer() !== null,
    account: a ? { id: a.id, name: a.name, username: a.username, email: a.email, providers: a.providers } : null,
  });
}
