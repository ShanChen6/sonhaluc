"use client";

// Tài khoản và lưu lên máy chủ: dòng trạng thái ở màn đầu, màn đăng nhập/đăng ký, hộp hỏi giữ bản nào khi bản
// trên máy và bản trên tài khoản cùng đổi. Logic đồng bộ ở src/lib/cloud.ts.

import { useState, useSyncExternalStore } from "react";
import {
  getCloudState,
  loginWithPassword,
  logout,
  registerWithPassword,
  resolveConflict,
  subscribeCloud,
  syncNow,
  type AuthError,
  type CloudState,
  type Provider,
} from "@/lib/cloud";
import type { SaveData } from "@/lib/save";
import { Actions, Button, ButtonAnchor, Dialog, Screen, ScreenHeader, Tabs, TextField } from "@/components/ui";

export const useCloud = (): CloudState => useSyncExternalStore(subscribeCloud, getCloudState, getCloudState);

const PROVIDER_NAME: Record<Provider, string> = { google: "Google", github: "GitHub" };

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
      <Button variant="secondary" className="w-64" onClick={onOpen} data-testid="open-account">
        {cloud.account ? "Tài khoản" : "Đăng nhập để lưu lên máy chủ"}
      </Button>
    </div>
  );
}

const ERROR_TEXT: Record<AuthError, string> = {
  badUsername: "Tên đăng nhập 3–20 ký tự: chữ thường không dấu, số, dấu chấm hoặc gạch dưới.",
  badPassword: "Mật khẩu từ 8 đến 128 ký tự.",
  mismatch: "Hai lần nhập mật khẩu không khớp.",
  taken: "Tên đăng nhập này đã có người dùng.",
  hasPassword: "Tài khoản này đã có tên đăng nhập.",
  wrong: "Sai tên đăng nhập hoặc mật khẩu.",
  locked: "Sai quá nhiều lần. Hãy thử lại sau 15 phút.",
  network: "Không tới được máy chủ. Hãy thử lại.",
};

function PasswordForm({ mode, onDone }: { mode: "login" | "register"; onDone: () => void }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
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
        const err = register ? await registerWithPassword(username, password, confirm) : await loginWithPassword(username, password);
        setBusy(false);
        if (err) setError(err);
        else onDone();
      }}
    >
      <TextField label="Tên đăng nhập" name="username" autoComplete="username" value={username} maxLength={20} onChange={(e) => setUsername(e.target.value)} required />
      <TextField
        label="Mật khẩu"
        type="password"
        name="password"
        autoComplete={register ? "new-password" : "current-password"}
        value={password}
        maxLength={128}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      {register && (
        <TextField label="Nhập lại mật khẩu" type="password" name="confirm" autoComplete="new-password" value={confirm} maxLength={128} onChange={(e) => setConfirm(e.target.value)} required />
      )}
      <p className={error ? "text-sm text-accent-text" : "text-sm text-muted"} role={error ? "alert" : undefined}>
        {error ? ERROR_TEXT[error] : register ? "Chưa có cách lấy lại mật khẩu: hãy nhớ kỹ, hoặc liên kết thêm Google/GitHub." : " "}
      </p>
      <Button type="submit" className="self-start" disabled={busy}>
        {register ? "Tạo tài khoản" : "Đăng nhập"}
      </Button>
    </form>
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

/** Màn tài khoản: khách thì đăng nhập/đăng ký; đã đăng nhập thì xem trạng thái lưu, liên kết thêm, đăng xuất. */
export function AccountScreen({ onBack }: { onBack: () => void }) {
  const cloud = useCloud();
  const [mode, setMode] = useState<"login" | "register">("login");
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
            <p data-testid="cloud-status">{STATUS_TEXT[cloud.status]}</p>
          </div>
          <ProviderButtons providers={cloud.providers} linked={a.providers} />
          {!a.username && (
            <details className="space-y-2">
              <summary className="min-h-11 cursor-pointer py-2 font-semibold">Thêm tên đăng nhập + mật khẩu</summary>
              <PasswordForm mode="register" onDone={() => undefined} />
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
          <p className="leading-relaxed">
            Đăng nhập để lưu tiến trình lên máy chủ và chơi tiếp trên máy khác. Lần đầu đăng nhập, bản đang chơi trên máy này được gắn vào tài khoản.
          </p>
          <ProviderButtons providers={cloud.providers} linked={[]} />
          <Tabs
            label="Cách vào tài khoản"
            value={mode}
            onChange={setMode}
            tabs={[
              { value: "login", label: "Đăng nhập", testId: "tab-login" },
              { value: "register", label: "Tạo tài khoản", testId: "tab-register" },
            ]}
          >
            <PasswordForm key={mode} mode={mode} onDone={onBack} />
          </Tabs>
          <Button variant="secondary" className="self-start" onClick={onBack}>
            Quay lại
          </Button>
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
