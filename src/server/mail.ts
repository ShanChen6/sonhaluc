// Gửi thư (xác nhận email, đặt lại mật khẩu) qua SMTP bằng nodemailer, cấu hình bằng SMTP_* như Cờ Lau
// (docs/implementation/accounts.md mục 5). Gmail: SMTP_HOST=smtp.gmail.com, SMTP_USER = địa chỉ Gmail, SMTP_PASS = mật
// khẩu ứng dụng. Chưa cấu hình thì: dev/e2e (bộ nhớ) giữ thư trong hộp thư giả; production ẩn các form cần email.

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

/** Đường dẫn đầu tiên trong thư (để dev/e2e mở thẳng). */
export const firstLink = (mail: Mail | null): string | null => (mail ? (/https?:\/\/\S+/.exec(mail.text)?.[0] ?? null) : null);

class SmtpMailer implements Mailer {
  private readonly transport;
  constructor(
    env: Env,
    private readonly from: string,
  ) {
    const port = Number(env.SMTP_PORT ?? 587);
    this.transport = createTransport({
      host: env.SMTP_HOST,
      port,
      // Cổng 465 dùng TLS ngay từ đầu; 587 và 25 nâng lên TLS bằng STARTTLS.
      secure: env.SMTP_SECURE ? env.SMTP_SECURE === "true" : port === 465,
      // Mật khẩu ứng dụng Google hiện thành 4 nhóm cách nhau: bỏ khoảng trắng.
      auth: env.SMTP_USER ? { user: env.SMTP_USER, pass: (env.SMTP_PASS ?? "").replace(/\s+/g, "") } : undefined,
    });
  }
  async send(mail: Mail): Promise<void> {
    await this.transport.sendMail({ from: this.from, ...mail });
  }
}

/** Gửi thư thật qua SMTP, hoặc null nếu thiếu SMTP_HOST / SMTP_FROM. */
export function realMailer(env: Env = process.env): Mailer | null {
  return env.SMTP_HOST && env.SMTP_FROM ? new SmtpMailer(env, env.SMTP_FROM) : null;
}
