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
    <div className="space-y-2 text-sm text-giay-cu/80" data-testid="account-badge">
      <p>{cloud.account ? `${cloud.account.name} · ${STATUS_TEXT[cloud.status]}` : STATUS_TEXT.guest}</p>
      <button className="btn-ghost w-64" onClick={onOpen} data-testid="open-account">
        {cloud.account ? "Tài khoản" : "Đăng nhập để lưu lên máy chủ"}
      </button>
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

const inputClass = "rounded border border-dam/50 bg-white/60 px-3 py-2 text-lg";

function PasswordForm({ mode, onDone }: { mode: "login" | "register"; onDone: () => void }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState<AuthError | null>(null);
  const [busy, setBusy] = useState(false);
  const register = mode === "register";
  return (
    <form
      className="flex flex-col gap-2"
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
      <label className="flex flex-col gap-1">
        <span className="font-semibold">Tên đăng nhập</span>
        <input className={inputClass} name="username" autoComplete="username" value={username} maxLength={20} onChange={(e) => setUsername(e.target.value)} required />
      </label>
      <label className="flex flex-col gap-1">
        <span className="font-semibold">Mật khẩu</span>
        <input
          className={inputClass}
          type="password"
          name="password"
          autoComplete={register ? "new-password" : "current-password"}
          value={password}
          maxLength={128}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </label>
      {register && (
        <label className="flex flex-col gap-1">
          <span className="font-semibold">Nhập lại mật khẩu</span>
          <input className={inputClass} type="password" name="confirm" autoComplete="new-password" value={confirm} maxLength={128} onChange={(e) => setConfirm(e.target.value)} required />
        </label>
      )}
      <p className={error ? "text-sm text-son" : "text-sm text-dam"} role={error ? "alert" : undefined}>
        {error ? ERROR_TEXT[error] : register ? "Chưa có cách lấy lại mật khẩu: hãy nhớ kỹ, hoặc liên kết thêm Google/GitHub." : " "}
      </p>
      <button type="submit" className="btn self-start" disabled={busy}>
        {register ? "Tạo tài khoản" : "Đăng nhập"}
      </button>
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
        <a key={p} className="btn-ghost" href={`/api/auth/${p}`}>
          {linked.length ? `Liên kết ${PROVIDER_NAME[p]}` : `Đăng nhập bằng ${PROVIDER_NAME[p]}`}
        </a>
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
    <main className="mx-auto flex min-h-dvh max-w-xl flex-col justify-center gap-6 px-6 py-12" data-testid="account-screen">
      <h1 className="text-3xl font-bold text-son">Tài khoản</h1>
      {a ? (
        <>
          <div className="space-y-1">
            <p className="text-lg font-semibold" data-testid="account-name">
              {a.name}
            </p>
            <p className="text-sm text-dam">
              Đăng nhập bằng: {[...a.providers.map((p) => PROVIDER_NAME[p]), ...(a.username ? [`tên đăng nhập ${a.username}`] : [])].join(", ")}
            </p>
            <p data-testid="cloud-status">{STATUS_TEXT[cloud.status]}</p>
          </div>
          <ProviderButtons providers={cloud.providers} linked={a.providers} />
          {!a.username && (
            <details className="space-y-2">
              <summary className="cursor-pointer font-semibold">Thêm tên đăng nhập + mật khẩu</summary>
              <PasswordForm mode="register" onDone={() => undefined} />
            </details>
          )}
          <div className="flex flex-wrap gap-2">
            <button className="btn" onClick={() => void syncNow()}>
              Đồng bộ ngay
            </button>
            <button className="btn-ghost" onClick={() => void logout()} data-testid="logout">
              Đăng xuất
            </button>
            <button className="btn-ghost" onClick={onBack}>
              Quay lại
            </button>
          </div>
        </>
      ) : (
        <>
          <p className="leading-relaxed">
            Đăng nhập để lưu tiến trình lên máy chủ và chơi tiếp trên máy khác. Lần đầu đăng nhập, bản đang chơi trên máy này được gắn vào tài khoản.
          </p>
          <ProviderButtons providers={cloud.providers} linked={[]} />
          <div className="flex gap-2" role="tablist">
            {(["login", "register"] as const).map((m) => (
              <button key={m} role="tab" aria-selected={mode === m} className={mode === m ? "btn" : "btn-ghost"} onClick={() => setMode(m)} data-testid={`tab-${m}`}>
                {m === "login" ? "Đăng nhập" : "Tạo tài khoản"}
              </button>
            ))}
          </div>
          <PasswordForm key={mode} mode={mode} onDone={onBack} />
          <button className="btn-ghost self-start" onClick={onBack}>
            Quay lại
          </button>
        </>
      )}
    </main>
  );
}

function summary(s: SaveData): string {
  const parts = new Set(Object.keys(s.cleared).map((id) => /^p(\d+)-/.exec(id)?.[1]));
  return `${s.playerName}: ${Object.keys(s.cleared).length} chương đã thắng, ${parts.size} phần đã chơi`;
}

/** Hộp hỏi khi hai bên cùng đổi (chơi trên hai máy, hoặc lần đầu đăng nhập vào tài khoản đã có bản lưu). */
export function ConflictDialog() {
  const { conflict } = useCloud();
  if (!conflict) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" role="dialog" aria-modal="true" aria-labelledby="conflict-title" data-testid="conflict">
      <div className="max-w-md space-y-4 rounded-lg bg-giay p-6 text-muc shadow-xl">
        <h2 id="conflict-title" className="text-xl font-bold text-son">
          Giữ bản lưu nào?
        </h2>
        <p>Bản trên máy này và bản trên tài khoản khác nhau. Bản không giữ sẽ bị thay.</p>
        <ul className="list-disc space-y-1 pl-5 text-sm">
          <li>Trên máy này: {summary(conflict.local)}</li>
          <li>Trên tài khoản: {summary(conflict.server)}</li>
        </ul>
        <div className="flex flex-wrap gap-2">
          <button className="btn" onClick={() => void resolveConflict("local")} data-testid="keep-local" autoFocus>
            Giữ bản trên máy này
          </button>
          <button className="btn-ghost" onClick={() => void resolveConflict("server")} data-testid="keep-server">
            Dùng bản trên tài khoản
          </button>
        </div>
      </div>
    </div>
  );
}
