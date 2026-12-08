"use client";

// Lấy lại mật khẩu (docs/implementation/accounts.md mục 1): /quen-mat-khau xin thư, /dat-lai-mat-khau?t=… đặt mật khẩu
// mới từ đường dẫn trong thư. Cùng thư cuộn giấy dó với trang đăng nhập.

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { requestPasswordReset, resetPasswordWithToken, startCloud, type AuthError } from "@/lib/cloud";
import { Button, ButtonLink, Callout, HangingScroll, Screen, TextField } from "@/components/ui";
import { LINK, useCloud } from "./AuthPages";
import { ERROR_TEXT } from "./PasswordForm";

function Frame({ testId, title, subtitle, children }: { testId: string; title: string; subtitle: string; children: React.ReactNode }) {
  useEffect(() => {
    void startCloud();
  }, []);
  return (
    <Screen width="normal" className="items-center gap-4 py-6 sm:py-10" data-testid={testId}>
      <HangingScroll title={title} subtitle={subtitle}>
        <div className="mt-5 flex flex-col gap-4">{children}</div>
      </HangingScroll>
      <ButtonLink href="/" variant="quiet" className="text-sm">
        Về trang đầu
      </ButtonLink>
    </Screen>
  );
}

const BackToLogin = () => (
  <p className="text-center text-sm">
    <Link href="/dang-nhap" className={LINK}>
      Về trang đăng nhập
    </Link>
  </p>
);

function ForgotBody() {
  const cloud = useCloud();
  const [login, setLogin] = useState("");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [devLink, setDevLink] = useState<string | null>(null);
  const [error, setError] = useState<AuthError | null>(null);

  if (cloud.status === "loading") return <p className="text-muted">Đang mở sổ…</p>;
  if (!cloud.passwordReset)
    return (
      <>
        <p>Máy chủ chưa gửi được thư nên chưa lấy lại mật khẩu được. Nếu tài khoản có liên kết Google/GitHub, hãy đăng nhập bằng đó.</p>
        <BackToLogin />
      </>
    );
  if (sent)
    return (
      <>
        <p role="status" data-testid="forgot-sent">
          Nếu tên hoặc email này có trong sổ và tài khoản đã ghi email, thư có đường dẫn đặt lại sẽ tới trong vài phút. Đường dẫn dùng được 30 phút. Xem cả hộp thư rác.
        </p>
        {devLink && (
          <Callout title="Hộp thư thử (chỉ khi chạy thử)">
            <a href={devLink} className={LINK} data-testid="dev-reset-link">
              Mở đường dẫn trong thư
            </a>
          </Callout>
        )}
        <BackToLogin />
      </>
    );
  return (
    <>
      <form
        className="flex flex-col gap-3"
        data-testid="forgot-form"
        onSubmit={async (e) => {
          e.preventDefault();
          setBusy(true);
          const r = await requestPasswordReset(login);
          setBusy(false);
          if (r.error) return setError(r.error);
          setDevLink(r.devLink ?? null);
          setSent(true);
        }}
      >
        <TextField
          label="Tên đăng nhập hoặc email"
          name="login"
          autoComplete="username"
          autoCapitalize="none"
          spellCheck={false}
          value={login}
          maxLength={254}
          onChange={(e) => setLogin(e.target.value)}
          hint="Thư gửi tới email bạn đã ghi cho tài khoản."
          required
        />
        {error && (
          <p className="text-sm font-semibold text-accent-text" role="alert">
            {ERROR_TEXT[error]}
          </p>
        )}
        <Button type="submit" size="lg" block disabled={busy}>
          {busy ? "Đang gửi…" : "Gửi thư đặt lại"}
        </Button>
      </form>
      <BackToLogin />
    </>
  );
}

export function ForgotPage() {
  return (
    <Frame testId="forgot-page" title="Quên mật khẩu" subtitle="Ghi tên đăng nhập hoặc email, Sơn Hà Lục gửi thư có đường dẫn để đặt mật khẩu mới.">
      <ForgotBody />
    </Frame>
  );
}

function ResetBody({ token }: { token: string }) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<AuthError | null>(null);

  if (!token)
    return (
      <>
        <Callout>Đường dẫn thiếu mã. Hãy mở đúng đường dẫn trong thư, hoặc xin thư mới.</Callout>
        <ButtonLink href="/quen-mat-khau" block>
          Xin thư mới
        </ButtonLink>
      </>
    );
  return (
    <form
      className="flex flex-col gap-3"
      data-testid="reset-form"
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true);
        const err = await resetPasswordWithToken(token, password, confirm);
        setBusy(false);
        if (err) setError(err);
        else router.replace("/game");
      }}
    >
      <TextField
        label="Mật khẩu mới"
        type="password"
        name="password"
        autoComplete="new-password"
        value={password}
        maxLength={128}
        onChange={(e) => setPassword(e.target.value)}
        hint="Từ 8 ký tự."
        required
      />
      <TextField label="Nhập lại mật khẩu mới" type="password" name="confirm" autoComplete="new-password" value={confirm} maxLength={128} onChange={(e) => setConfirm(e.target.value)} required />
      {error && (
        <p className="text-sm font-semibold text-accent-text" role="alert">
          {ERROR_TEXT[error]}
          {error === "expired" && (
            <>
              {" "}
              <Link href="/quen-mat-khau" className={LINK}>
                Xin thư mới
              </Link>
            </>
          )}
        </p>
      )}
      <Button type="submit" size="lg" block disabled={busy}>
        {busy ? "Đang gửi…" : "Đặt mật khẩu mới"}
      </Button>
    </form>
  );
}

export function ResetPage({ token }: { token: string }) {
  return (
    <Frame testId="reset-page" title="Đặt mật khẩu mới" subtitle="Đặt xong là vào game luôn. Mọi đường dẫn đặt lại khác của tài khoản này sẽ hết dùng được.">
      <ResetBody token={token} />
    </Frame>
  );
}
