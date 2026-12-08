"use client";

// Tài khoản và lưu lên máy chủ: dòng trạng thái ở màn đầu, màn tài khoản (đã đăng nhập), hộp hỏi giữ bản nào khi bản
// trên máy và bản trên tài khoản cùng đổi. Đăng nhập, đăng ký là trang riêng /dang-nhap, /dang-ky (src/components/auth).
// Logic đồng bộ ở src/lib/cloud.ts.

import { useState, useSyncExternalStore } from "react";
import { changeEmail, getCloudState, logout, resolveConflict, subscribeCloud, syncNow, type AuthError, type CloudState, type Provider } from "@/lib/cloud";
import type { SaveData } from "@/lib/save";
import { DevLink } from "@/components/auth/AuthPages";
import { ERROR_TEXT, PasswordForm } from "@/components/auth/PasswordForm";
import { PROVIDER_NAME } from "@/components/auth/ProviderLogo";
import { Actions, Button, ButtonAnchor, ButtonLink, Dialog, Screen, ScreenHeader, TextField } from "@/components/ui";

export const useCloud = (): CloudState => useSyncExternalStore(subscribeCloud, getCloudState, getCloudState);

const STATUS_TEXT: Record<CloudState["status"], string> = {
  loading: "Đang kiểm tra tài khoản…",
  off: "Bản lưu chỉ nằm trên máy này.",
  guest: "Đang chơi khách: bản lưu chỉ nằm trên máy này.",
  syncing: "Đang lưu lên máy chủ…",
  synced: "Đã lưu lên máy chủ.",
  offline: "Chưa tới được máy chủ, bản lưu vẫn giữ trên máy. Sẽ thử lại lần lưu sau.",
  conflict: "Bản trên máy và bản trên tài khoản khác nhau.",
};

/** Dòng nhỏ ở màn đầu: đang là khách hay đã đăng nhập, và nút mở màn tài khoản. */
export function AccountBadge({ onOpen }: { onOpen: () => void }) {
  const cloud = useCloud();
  if (cloud.status === "off" || cloud.status === "loading") return null;
  return (
    <div className="space-y-2 text-sm text-muted" data-testid="account-badge">
      <p>{cloud.account ? `${cloud.account.name} · ${STATUS_TEXT[cloud.status]}` : STATUS_TEXT.guest}</p>
      {cloud.account ? (
        <Button variant="secondary" className="w-64" onClick={onOpen} data-testid="open-account">
          Tài khoản
        </Button>
      ) : (
        <ButtonLink href="/dang-nhap" variant="secondary" className="w-64" data-testid="open-login">
          Đăng nhập để lưu lên máy chủ
        </ButtonLink>
      )}
    </div>
  );
}

function ProviderButtons({ providers, linked }: { providers: readonly Provider[]; linked: readonly Provider[] }) {
  const left = providers.filter((p) => !linked.includes(p));
  if (!left.length) return null;
  return (
    <div className="flex flex-wrap gap-2">
      {left.map((p) => (
        // Chuyển hẳn trang sang nhà cung cấp; quay về /game?login=ok.
        <ButtonAnchor key={p} variant="secondary" href={`/api/auth/${p}`}>
          {linked.length ? `Liên kết ${PROVIDER_NAME[p]}` : `Đăng nhập bằng ${PROVIDER_NAME[p]}`}
        </ButtonAnchor>
      ))}
    </div>
  );
}

/**
 * Thêm, đổi hoặc xóa email lấy lại mật khẩu (phải nhập lại mật khẩu). Thêm/đổi thì server gửi thư xác nhận; email chỉ
 * được lưu khi bấm đường dẫn trong thư. Chỉ cho tài khoản có tên đăng nhập.
 */
function EmailForm({ current }: { current: string | null }) {
  const [email, setEmail] = useState(current ?? "");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<AuthError | null>(null);
  const [done, setDone] = useState<{ text: string; devLink: string | null } | null>(null);
  return (
    <details className="space-y-2" data-testid="email-section">
      <summary className="min-h-11 cursor-pointer py-2 font-semibold">{current ? "Đổi email lấy lại mật khẩu" : "Thêm email để lấy lại mật khẩu"}</summary>
      <form
        className="flex flex-col gap-3"
        data-testid="email-form"
        onSubmit={async (e) => {
          e.preventDefault();
          setBusy(true);
          setDone(null);
          const r = await changeEmail(email, password);
          setBusy(false);
          if ("error" in r) return setError(r.error);
          setError(null);
          setPassword("");
          setDone({
            text: r.removed
              ? "Đã xóa email."
              : r.sent
                ? `Đã gửi thư xác nhận tới ${email.trim()}. Bấm đường dẫn trong thư (dùng được 24 giờ) thì email mới được lưu.`
                : "Email này đã được xác nhận rồi.",
            devLink: r.devLink,
          });
        }}
      >
        <TextField
          label="Email"
          type="email"
          name="email"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          value={email}
          maxLength={254}
          onChange={(e) => setEmail(e.target.value)}
          hint="Để trống rồi lưu là xóa email."
        />
        <TextField label="Mật khẩu hiện tại" type="password" name="password" autoComplete="current-password" value={password} maxLength={128} onChange={(e) => setPassword(e.target.value)} required />
        {error && (
          <p className="text-sm font-semibold text-accent-text" role="alert">
            {ERROR_TEXT[error]}
          </p>
        )}
        {done && (
          <div className="space-y-2 text-sm" role="status" data-testid="email-status">
            <p>{done.text}</p>
            {done.devLink && <DevLink href={done.devLink} />}
          </div>
        )}
        <Button type="submit" className="self-start" disabled={busy}>
          {busy ? "Đang gửi…" : email.trim() ? "Gửi thư xác nhận" : "Xóa email"}
        </Button>
      </form>
    </details>
  );
}

/** Màn tài khoản: xem trạng thái lưu, liên kết thêm, đăng xuất. Vừa đăng xuất thì mời sang trang đăng nhập. */
export function AccountScreen({ onBack }: { onBack: () => void }) {
  const cloud = useCloud();
  const a = cloud.account;
  return (
    <Screen width="narrow" centered data-testid="account-screen">
      <ScreenHeader title="Tài khoản" />
      {a ? (
        <>
          <div className="space-y-1">
            <p className="text-lg font-semibold" data-testid="account-name">
              {a.name}
            </p>
            <p className="text-sm text-muted">
              Đăng nhập bằng: {[...a.providers.map((p) => PROVIDER_NAME[p]), ...(a.username ? [`tên đăng nhập ${a.username}`] : [])].join(", ")}
            </p>
            {a.username && (
              <p className="text-sm text-muted" data-testid="account-email">
                Email lấy lại mật khẩu: {a.email ?? "chưa có"}
              </p>
            )}
            <p data-testid="cloud-status">{STATUS_TEXT[cloud.status]}</p>
          </div>
          <ProviderButtons providers={cloud.providers} linked={a.providers} />
          {a.username && cloud.passwordReset && <EmailForm key={a.email ?? ""} current={a.email} />}
          {!a.username && (
            <details className="space-y-2">
              <summary className="min-h-11 cursor-pointer py-2 font-semibold">Thêm tên đăng nhập + mật khẩu</summary>
              <PasswordForm mode="register" withEmail={cloud.passwordReset} onDone={() => undefined} />
            </details>
          )}
          <Actions>
            <Button onClick={() => void syncNow()}>Đồng bộ ngay</Button>
            <Button variant="secondary" onClick={() => void logout()} data-testid="logout">
              Đăng xuất
            </Button>
            <Button variant="secondary" onClick={onBack}>
              Quay lại
            </Button>
          </Actions>
        </>
      ) : (
        <>
          <p className="leading-relaxed" data-testid="cloud-status">
            {STATUS_TEXT.guest} Đăng nhập để lưu tiến trình lên máy chủ và chơi tiếp trên máy khác.
          </p>
          <Actions>
            <ButtonLink href="/dang-nhap">Đăng nhập</ButtonLink>
            <ButtonLink href="/dang-ky" variant="secondary">
              Đăng ký
            </ButtonLink>
            <Button variant="secondary" onClick={onBack}>
              Quay lại
            </Button>
          </Actions>
        </>
      )}
    </Screen>
  );
}

function summary(s: SaveData): string {
  const parts = new Set(Object.keys(s.cleared).map((id) => /^p(\d+)-/.exec(id)?.[1]));
  return `${s.playerName}: ${Object.keys(s.cleared).length} chương đã thắng, ${parts.size} phần đã chơi`;
}

/** Hộp hỏi khi hai bên cùng đổi (chơi trên hai máy, hoặc lần đầu đăng nhập vào tài khoản đã có bản lưu). */
export function ConflictDialog() {
  const { conflict } = useCloud();
  return (
    <Dialog
      open={!!conflict}
      dismissible={false}
      title="Giữ bản lưu nào?"
      data-testid="conflict"
      actions={
        <>
          <Button onClick={() => void resolveConflict("local")} data-testid="keep-local" autoFocus>
            Giữ bản trên máy này
          </Button>
          <Button variant="secondary" onClick={() => void resolveConflict("server")} data-testid="keep-server">
            Dùng bản trên tài khoản
          </Button>
        </>
      }
    >
      {conflict && (
        <>
          <p>Bản trên máy này và bản trên tài khoản khác nhau. Bản không giữ sẽ bị thay.</p>
          <ul className="list-disc space-y-1 pl-5 text-sm">
            <li>Trên máy này: {summary(conflict.local)}</li>
            <li>Trên tài khoản: {summary(conflict.server)}</li>
          </ul>
        </>
      )}
    </Dialog>
  );
}
