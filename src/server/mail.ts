// Gửi thư (hiện chỉ có thư lấy lại mật khẩu). Hai cách, chọn theo biến môi trường:
//   - Gmail: GMAIL_USER + GMAIL_APP_PASSWORD (mật khẩu ứng dụng của tài khoản Google có bật xác minh 2 bước).
//     Không cần tên miền riêng, khoảng 500 thư mỗi ngày.
//   - Resend: RESEND_API_KEY + MAIL_FROM. Cần tên miền riêng đã xác minh trên Resend.
// Không có cách nào thì: dev/e2e (bộ nhớ) giữ thư trong hộp thư giả; production tắt hẳn việc lấy lại mật khẩu.

import { createTransport } from "nodemailer";

export interface Mail {
  readonly to: string;
  readonly subject: string;
  readonly text: string;
  readonly html: string;
}

export interface Mailer {
  send(mail: Mail): Promise<void>;
}

type Env = Readonly<Record<string, string | undefined>>;

/** Hộp thư giả cho dev và e2e: thư không đi đâu cả. */
export class MemoryMailer implements Mailer {
  readonly outbox: Mail[] = [];
  async send(mail: Mail): Promise<void> {
    this.outbox.push(mail);
    if (this.outbox.length > 100) this.outbox.shift();
  }
}

class ResendMailer implements Mailer {
  constructor(
    private readonly key: string,
    private readonly from: string,
  ) {}
  async send(mail: Mail): Promise<void> {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { authorization: `Bearer ${this.key}`, "content-type": "application/json" },
      body: JSON.stringify({ from: this.from, to: [mail.to], subject: mail.subject, text: mail.text, html: mail.html }),
    });
    if (!res.ok) throw new Error(`Resend ${res.status}: ${(await res.text()).slice(0, 200)}`);
  }
}

class GmailMailer implements Mailer {
  private readonly transport;
  constructor(
    user: string,
    pass: string,
    private readonly from: string,
  ) {
    this.transport = createTransport({ service: "gmail", auth: { user, pass } });
  }
  async send(mail: Mail): Promise<void> {
    await this.transport.sendMail({ from: this.from, ...mail });
  }
}

/** Thư thật (Gmail hoặc Resend), hay null nếu chưa cấu hình. */
export function realMailer(env: Env = process.env): Mailer | null {
  if (env.GMAIL_USER && env.GMAIL_APP_PASSWORD) {
    // Gmail chỉ cho gửi dưới tên địa chỉ của chính tài khoản đó; MAIL_FROM chỉ đổi tên hiển thị.
    const from = env.MAIL_FROM?.includes(env.GMAIL_USER) ? env.MAIL_FROM : `Sơn Hà Lục <${env.GMAIL_USER}>`;
    return new GmailMailer(env.GMAIL_USER, env.GMAIL_APP_PASSWORD.replace(/\s+/g, ""), from);
  }
  if (env.RESEND_API_KEY && env.MAIL_FROM) return new ResendMailer(env.RESEND_API_KEY, env.MAIL_FROM);
  return null;
}
