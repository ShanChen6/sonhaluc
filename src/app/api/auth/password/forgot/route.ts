// POST /api/auth/password/forgot {login}: gửi đường dẫn đặt lại mật khẩu tới email của tài khoản (login là tên đăng
// nhập hoặc email). Luôn trả {ok: true} như nhau, có hay không có tài khoản: thư gửi sau khi đã trả lời, nên thời
// gian trả lời cũng không lộ gì. Riêng hộp thư giả (dev/e2e) thì chờ gửi xong và trả đường dẫn để thử.

import { after, type NextRequest } from "next/server";
import { json, readJson, sameOrigin, siteOrigin, text } from "@/server/http";
import { MemoryMailer } from "@/server/mail";
import { requestReset } from "@/server/reset";
import { accountStore, mailer } from "@/server/store";

export async function POST(request: NextRequest) {
  const store = accountStore();
  const mail = mailer();
  if (!store || !mail) return json({ error: "disabled" }, 404);
  if (!sameOrigin(request)) return json({ error: "forbidden" }, 403);
  const login = text(await readJson(request), "login").slice(0, 300);
  const origin = siteOrigin(request);
  if (mail instanceof MemoryMailer) {
    const sent = await requestReset(store, mail, { login }, Date.now(), origin);
    return json({ ok: true, devLink: sent ? /https?:\/\/\S+/.exec(sent.text)?.[0] : null });
  }
  const now = Date.now();
  after(async () => {
    try {
      await requestReset(store, mail, { login }, now, origin);
    } catch (e) {
      console.error("password reset mail failed", e);
    }
  });
  return json({ ok: true });
}
