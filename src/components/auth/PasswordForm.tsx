"use client";

// Form tên đăng nhập + mật khẩu, dùng ở trang /dang-nhap, /dang-ky và ở màn tài khoản trong game (thêm tên đăng nhập
// cho tài khoản Google/GitHub). Đăng ký có thêm ô email (tùy chọn, chỉ khi server gửi được thư): server gửi thư xác
// nhận, email chỉ lưu khi bấm đường dẫn. Gọi src/lib/cloud.ts; xong thì `onDone` (kèm kết quả gửi thư khi đăng ký).

import { useState } from "react";
import { loginWithPassword, registerWithPassword, type AuthError, type MailSent } from "@/lib/cloud";
import { Button, TextField } from "@/components/ui";

export const ERROR_TEXT: Record<AuthError, string> = {
  badUsername: "Tên đăng nhập 3–20 ký tự: chữ thường không dấu, số, dấu chấm hoặc gạch dưới.",
  badPassword: "Mật khẩu từ 8 đến 128 ký tự.",
  badEmail: "Email chưa đúng dạng (ví dụ ten@gmail.com).",
  tooMany: "Đã gửi nhiều thư quá. Hãy thử lại sau một giờ.",
  noPassword: "Tài khoản này chưa có tên đăng nhập + mật khẩu.",
  mismatch: "Hai lần nhập mật khẩu không khớp.",
  taken: "Tên đăng nhập này đã có người dùng.",
  hasPassword: "Tài khoản này đã có tên đăng nhập.",
  wrong: "Sai tên đăng nhập hoặc mật khẩu.",
  locked: "Sai quá nhiều lần. Hãy thử lại sau 15 phút.",
  expired: "Đường dẫn đã hết hạn hoặc đã dùng rồi. Hãy xin thư mới.",
  network: "Không tới được máy chủ. Hãy thử lại.",
};

export function PasswordForm({
  mode,
  onDone,
  submitLabel,
  block = false,
  withEmail = false,
}: {
  mode: "login" | "register";
  onDone: (mail?: MailSent) => void;
  submitLabel?: string;
  /** Nút gửi giãn hết bề ngang (trên thư cuộn). */
  block?: boolean;
  /** Hiện ô email khi đăng ký (server gửi được thư). */
  withEmail?: boolean;
}) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState<AuthError | null>(null);
  const [busy, setBusy] = useState(false);
  const register = mode === "register";
  return (
    <form
      className="flex flex-col gap-3"
      data-testid={`${mode}-form`}
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true);
        if (register) {
          const r = await registerWithPassword(username, password, confirm, withEmail ? email : "");
          setBusy(false);
          if ("error" in r) setError(r.error);
          else onDone(r);
          return;
        }
        const err = await loginWithPassword(username, password);
        setBusy(false);
        if (err) setError(err);
        else onDone();
      }}
    >
      <TextField
        label="Tên đăng nhập"
        name="username"
        autoComplete="username"
        autoCapitalize="none"
        spellCheck={false}
        value={username}
        maxLength={20}
        onChange={(e) => setUsername(e.target.value)}
        hint={register ? "3–20 ký tự: chữ thường không dấu, số, dấu chấm hoặc gạch dưới." : undefined}
        required
      />
      <TextField
        label="Mật khẩu"
        type="password"
        name="password"
        autoComplete={register ? "new-password" : "current-password"}
        value={password}
        maxLength={128}
        onChange={(e) => setPassword(e.target.value)}
        hint={register ? "Từ 8 ký tự." : undefined}
        required
      />
      {register && (
        <>
          <TextField label="Nhập lại mật khẩu" type="password" name="confirm" autoComplete="new-password" value={confirm} maxLength={128} onChange={(e) => setConfirm(e.target.value)} required />
          {withEmail && (
          <TextField
            label="Email (không bắt buộc)"
            type="email"
            name="email"
            autoComplete="email"
            autoCapitalize="none"
            spellCheck={false}
            value={email}
            maxLength={254}
            onChange={(e) => setEmail(e.target.value)}
            hint="Sẽ có thư xác nhận gửi tới email này. Xác nhận xong thì quên mật khẩu vẫn lấy lại được."
          />
          )}
        </>
      )}
      {error && (
        <p className="text-sm font-semibold text-accent-text" role="alert">
          {ERROR_TEXT[error]}
        </p>
      )}
      <Button type="submit" size={block ? "lg" : "md"} block={block} className={block ? undefined : "self-start"} disabled={busy}>
        {busy ? "Đang gửi…" : (submitLabel ?? (register ? "Tạo tài khoản" : "Đăng nhập"))}
      </Button>
    </form>
  );
}
