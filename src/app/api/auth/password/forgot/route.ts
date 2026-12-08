// POST /api/auth/password/forgot {login}: gửi đường dẫn đặt lại mật khẩu tới email đã xác nhận của tài khoản (login
// là tên đăng nhập hoặc email). Luôn trả {ok: true} như nhau, có hay không có tài khoản; thư gửi sau khi đã trả lời.
// Riêng hộp thư giả (dev/e2e) thì trả đường dẫn để thử.

import type { NextRequest } from "next/server";
import { deliver, json, readJson, sameOrigin, siteOrigin, text } from "@/server/http";
import { requestPasswordReset } from "@/server/recovery";
import { accountStore, mailer } from "@/server/store";

export async function POST(request: NextRequest) {
  const store = accountStore();
  const mail = mailer();
  if (!store || !mail) return json({ error: "disabled" }, 404);
  if (!sameOrigin(request)) return json({ error: "forbidden" }, 403);
  const login = text(await readJson(request), "login").slice(0, 300);
  const devLink = await deliver(mail, await requestPasswordReset(store, { login }, Date.now(), siteOrigin(request)));
  return json(devLink ? { ok: true, devLink } : { ok: true });
}
