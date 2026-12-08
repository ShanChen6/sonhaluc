// Đồng bộ bản lưu trên máy với tài khoản (docs/implementation/accounts.md). Máy vẫn là nơi chơi: mọi lần ghi
// vào localStorage vẫn như cũ, phần này đẩy bản đó lên server khi đã đăng nhập, và lúc mở game hay vừa đăng nhập
// thì so hai bên để kéo về, đẩy lên, hoặc hỏi người chơi giữ bản nào.

import { LOCAL_SAVE_EVENT, type LocalSlot } from "./localEvents";
import { parseSave, SAVE_KEY, type SaveData } from "./save";
import { SUSPEND_KEY } from "./suspend";

export type Provider = "google" | "github";

export interface CloudAccount {
  readonly id: string;
  readonly name: string;
  readonly username: string | null;
  /** Email đã xác nhận (để lấy lại mật khẩu), nếu có. */
  readonly email: string | null;
  readonly providers: readonly Provider[];
}

/** Ghi nhớ trên máy: bản lưu ở đây đã khớp với revision nào trên tài khoản nào, và đã đổi từ đó chưa. */
interface Meta {
  accountId: string;
  rev: Partial<Record<LocalSlot, number>>;
  dirty: Partial<Record<LocalSlot, boolean>>;
}

const META_KEY = "sonhaluc.cloud";
const KEYS: Record<LocalSlot, string> = { campaign: SAVE_KEY, suspend: SUSPEND_KEY };
const SLOTS: readonly LocalSlot[] = ["campaign", "suspend"];
/** Trận dở ghi sau mỗi lệnh: gom lại rồi mới đẩy. */
const PUSH_DELAY: Record<LocalSlot, number> = { campaign: 800, suspend: 3000 };

interface ServerSave {
  readonly revision: number;
  readonly data: unknown;
}

export type SyncAction =
  | { readonly kind: "none" }
  | { readonly kind: "upload"; readonly base: number | null }
  | { readonly kind: "download" }
  | { readonly kind: "conflict" };

/** JSON với khóa xếp theo thứ tự: Postgres (jsonb) không giữ thứ tự khóa nên so chuỗi thô sẽ lệch. */
function canonical(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(canonical).join(",")}]`;
  if (value && typeof value === "object")
    return `{${Object.keys(value)
      .sort()
      .filter((k) => (value as Record<string, unknown>)[k] !== undefined)
      .map((k) => `${JSON.stringify(k)}:${canonical((value as Record<string, unknown>)[k])}`)
      .join(",")}}`;
  return JSON.stringify(value) ?? "null";
}

function canonicalText(text: string | null): string | null {
  if (text === null) return null;
  try {
    return canonical(JSON.parse(text));
  } catch {
    return text;
  }
}

/**
 * Quyết định cho một slot. `known` là revision máy này đã khớp lần cuối (undefined nếu bản trên máy chưa từng gắn
 * với tài khoản này, ví dụ bản chơi khách trước lần đăng nhập đầu).
 */
export function planSync(local: string | null, server: ServerSave | null, known: number | undefined, dirty: boolean): SyncAction {
  const serverText = server && server.data !== null ? canonical(server.data) : null;
  const base = server?.revision ?? null;
  if (canonicalText(local) === serverText) return { kind: "none" };
  if (serverText === null) return local === null ? { kind: "none" } : { kind: "upload", base };
  if (local === null) return known !== undefined && dirty ? { kind: "upload", base } : { kind: "download" };
  if (known === server!.revision) return dirty ? { kind: "upload", base } : { kind: "none" };
  if (known !== undefined && !dirty) return { kind: "download" };
  return { kind: "conflict" };
}

export interface Conflict {
  readonly local: SaveData;
  readonly server: SaveData;
  readonly serverRevision: number;
}

export type CloudStatus = "loading" | "off" | "guest" | "syncing" | "synced" | "offline" | "conflict";

export interface CloudState {
  readonly status: CloudStatus;
  readonly account: CloudAccount | null;
  readonly providers: readonly Provider[];
  /** Server gửi được thư (đã cấu hình SMTP): hiện ô email và lối "Quên mật khẩu?". */
  readonly passwordReset: boolean;
  readonly conflict: Conflict | null;
  /** Tăng mỗi lần bản lưu trên máy bị thay bằng bản từ tài khoản: màn chơi đọc lại. */
  readonly replaced: number;
}

let state: CloudState = { status: "loading", account: null, providers: [], passwordReset: false, conflict: null, replaced: 0 };
const listeners = new Set<() => void>();
const timers: Partial<Record<LocalSlot, ReturnType<typeof setTimeout>>> = {};
let started = false;

function set(patch: Partial<CloudState>): void {
  state = { ...state, ...patch };
  for (const l of listeners) l();
}

export const getCloudState = (): CloudState => state;

export function subscribeCloud(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function readLocal(slot: LocalSlot): string | null {
  try {
    return window.localStorage.getItem(KEYS[slot]);
  } catch {
    return null;
  }
}

/** Ghi thẳng localStorage, không báo sự kiện (không thì lại đẩy ngược lên). */
function writeLocal(slot: LocalSlot, text: string | null): void {
  try {
    if (text === null) window.localStorage.removeItem(KEYS[slot]);
    else window.localStorage.setItem(KEYS[slot], text);
  } catch {
    // Trình duyệt chặn lưu: chơi tiếp trong phiên này.
  }
}

function readMeta(accountId: string): Meta {
  try {
    const m = JSON.parse(window.localStorage.getItem(META_KEY) ?? "null") as Meta | null;
    if (m && m.accountId === accountId && typeof m.rev === "object" && typeof m.dirty === "object") return m;
  } catch {
    // hỏng thì coi như chưa gắn
  }
  return { accountId, rev: {}, dirty: {} };
}

function writeMeta(m: Meta | null): void {
  try {
    if (m) window.localStorage.setItem(META_KEY, JSON.stringify(m));
    else window.localStorage.removeItem(META_KEY);
  } catch {
    // bỏ qua
  }
}

function updateMeta(slot: LocalSlot, rev: number | undefined, dirty: boolean): void {
  const id = state.account?.id;
  if (!id) return;
  const m = readMeta(id);
  writeMeta({ ...m, rev: { ...m.rev, [slot]: rev }, dirty: { ...m.dirty, [slot]: dirty } });
}

async function api(path: string, init?: RequestInit): Promise<{ status: number; body: Record<string, unknown> }> {
  const res = await fetch(path, { ...init, headers: { "Content-Type": "application/json", ...init?.headers }, cache: "no-store" });
  const body = (await res.json().catch(() => ({}))) as Record<string, unknown>;
  return { status: res.status, body };
}

const asServerSave = (v: unknown): ServerSave | null =>
  typeof v === "object" && v !== null && typeof (v as ServerSave).revision === "number" ? { revision: (v as ServerSave).revision, data: (v as ServerSave).data ?? null } : null;

async function put(slot: LocalSlot, text: string | null, base: number | null): Promise<{ ok: true; revision: number } | { ok: false; current: ServerSave | null }> {
  const r = await api("/api/save", { method: "PUT", body: JSON.stringify({ slot, data: text === null ? null : JSON.parse(text), base }) });
  if (r.status === 200 && typeof r.body.revision === "number") return { ok: true, revision: r.body.revision };
  if (r.status === 409) return { ok: false, current: asServerSave(r.body.current) };
  throw new Error(`save ${r.status}`);
}

async function syncSlot(slot: LocalSlot): Promise<void> {
  const r = await api(`/api/save?slot=${slot}`);
  if (r.status !== 200) throw new Error(`save ${r.status}`);
  const server = asServerSave(r.body.save);
  const meta = readMeta(state.account!.id);
  const local = readLocal(slot);
  let action = planSync(local, server, meta.rev[slot], !!meta.dirty[slot]);
  // Trận dở chỉ có một ô và đổi sau mỗi lệnh: hai bên cùng đổi thì giữ bản trên máy đang mở.
  if (action.kind === "conflict" && slot === "suspend") action = { kind: "upload", base: server?.revision ?? null };
  if (action.kind === "upload") {
    const w = await put(slot, local, action.base);
    if (w.ok) updateMeta(slot, w.revision, false);
    else return syncSlot(slot);
  } else if (action.kind === "download") {
    const text = server && server.data !== null ? JSON.stringify(server.data) : null;
    writeLocal(slot, text);
    updateMeta(slot, server?.revision, false);
    set({ replaced: state.replaced + 1 });
  } else if (action.kind === "conflict") {
    const l = parseSave(local);
    const s = parseSave(JSON.stringify(server!.data));
    // Một bên không đọc được (hỏng, phiên bản lạ): giữ bên còn đọc được.
    if (!s) return void (await put(slot, local, server!.revision).then((w) => w.ok && updateMeta(slot, w.revision, false)));
    if (!l) {
      writeLocal(slot, JSON.stringify(server!.data));
      updateMeta(slot, server!.revision, false);
      return set({ replaced: state.replaced + 1 });
    }
    set({ conflict: { local: l, server: s, serverRevision: server!.revision } });
  } else {
    updateMeta(slot, server?.revision, false);
  }
}

/** So mọi slot với tài khoản. Gọi lúc mở game và sau khi đăng nhập. */
export async function syncNow(): Promise<void> {
  if (!state.account) return;
  set({ status: "syncing" });
  try {
    for (const slot of SLOTS) await syncSlot(slot);
    set({ status: state.conflict ? "conflict" : "synced" });
  } catch {
    set({ status: "offline" });
  }
}

async function push(slot: LocalSlot): Promise<void> {
  if (!state.account || state.conflict) return;
  const meta = readMeta(state.account.id);
  const local = readLocal(slot);
  set({ status: "syncing" });
  try {
    const w = await put(slot, local, meta.rev[slot] ?? null);
    if (w.ok) {
      updateMeta(slot, w.revision, false);
      set({ status: "synced" });
    } else {
      // Máy khác đã ghi trước: so lại cả hai bên (có thể phải hỏi người chơi).
      await syncNow();
    }
  } catch {
    set({ status: "offline" });
  }
}

function onLocalChange(e: Event): void {
  const slot = (e as CustomEvent<LocalSlot>).detail;
  if (!state.account || !SLOTS.includes(slot)) return;
  updateMeta(slot, readMeta(state.account.id).rev[slot], true);
  clearTimeout(timers[slot]);
  timers[slot] = setTimeout(() => void push(slot), PUSH_DELAY[slot]);
}

async function refreshMe(): Promise<void> {
  try {
    const r = await api("/api/auth/me");
    if (r.body.enabled !== true) return set({ status: "off", account: null, providers: [] });
    const account = (r.body.account as CloudAccount | null) ?? null;
    set({ account, providers: (r.body.providers as Provider[]) ?? [], passwordReset: r.body.passwordReset === true, status: account ? "syncing" : "guest" });
  } catch {
    set({ status: "off", account: null });
  }
}

/** Mở game: hỏi đang đăng nhập ai rồi đồng bộ. Gọi nhiều lần cũng chỉ chạy một lần. */
export async function startCloud(): Promise<void> {
  if (started) return;
  started = true;
  window.addEventListener(LOCAL_SAVE_EVENT, onLocalChange);
  await refreshMe();
  await syncNow();
}

/** Giữ một bên khi hai bên cùng đổi. */
export async function resolveConflict(keep: "local" | "server"): Promise<void> {
  const c = state.conflict;
  if (!c) return;
  set({ conflict: null });
  if (keep === "server") {
    writeLocal("campaign", JSON.stringify(c.server));
    updateMeta("campaign", c.serverRevision, false);
    set({ replaced: state.replaced + 1 });
  } else {
    updateMeta("campaign", c.serverRevision, true);
  }
  await syncNow();
}

export type AuthError = "badUsername" | "badPassword" | "badEmail" | "mismatch" | "taken" | "hasPassword" | "wrong" | "locked" | "expired" | "tooMany" | "noPassword" | "network";

async function afterLogin(): Promise<void> {
  await refreshMe();
  await syncNow();
}

export async function loginWithPassword(username: string, password: string): Promise<AuthError | null> {
  try {
    const r = await api("/api/auth/password/login", { method: "POST", body: JSON.stringify({ username, password }) });
    if (r.status !== 200) return (r.body.error as AuthError) ?? "network";
  } catch {
    return "network";
  }
  await afterLogin();
  return null;
}

/** Kết quả một lần xin gửi thư. `devLink` chỉ có khi server dùng hộp thư giả (dev/e2e). */
export interface MailSent {
  readonly sent: boolean;
  readonly devLink: string | null;
}

const mailSent = (body: Record<string, unknown>, key: string): MailSent => ({
  sent: body[key] === true,
  devLink: typeof body.devLink === "string" ? body.devLink : null,
});

/** Đăng ký; có email thì server gửi thư xác nhận (`sent`). */
export async function registerWithPassword(username: string, password: string, confirm: string, email = ""): Promise<{ error: AuthError } | MailSent> {
  let body: Record<string, unknown>;
  try {
    const r = await api("/api/auth/password/register", { method: "POST", body: JSON.stringify({ username, password, confirm, email }) });
    if (r.status !== 200) return { error: (r.body.error as AuthError) ?? "network" };
    body = r.body;
  } catch {
    return { error: "network" };
  }
  await afterLogin();
  return mailSent(body, "emailSent");
}

/** Thêm/đổi email (server gửi thư xác nhận, email chỉ lưu khi bấm đường dẫn) hoặc xóa email (chuỗi rỗng). */
export async function changeEmail(email: string, password: string): Promise<{ error: AuthError } | (MailSent & { removed: boolean })> {
  try {
    const r = await api("/api/auth/email", { method: "POST", body: JSON.stringify({ email, password }) });
    if (r.status !== 200) return { error: (r.body.error as AuthError) ?? "network" };
    // Chỉ đọc lại tài khoản (email), không đụng trạng thái đồng bộ.
    const me = await api("/api/auth/me");
    if (me.body.account) set({ account: me.body.account as CloudAccount });
    return { ...mailSent(r.body, "sent"), removed: r.body.removed === true };
  } catch {
    return { error: "network" };
  }
}

/**
 * Xin thư đặt lại mật khẩu. Server không cho biết tên/email có trong sổ không. `devLink` chỉ có khi server dùng hộp
 * thư giả (dev/e2e).
 */
export async function requestPasswordReset(login: string): Promise<{ error: AuthError | null; devLink?: string | null }> {
  try {
    const r = await api("/api/auth/password/forgot", { method: "POST", body: JSON.stringify({ login }) });
    if (r.status !== 200) return { error: "network" };
    return { error: null, devLink: typeof r.body.devLink === "string" ? r.body.devLink : null };
  } catch {
    return { error: "network" };
  }
}

/** Đặt mật khẩu mới bằng đường dẫn trong thư; thành công thì đã đăng nhập. */
export async function resetPasswordWithToken(token: string, password: string, confirm: string): Promise<AuthError | null> {
  try {
    const r = await api("/api/auth/password/reset", { method: "POST", body: JSON.stringify({ token, password, confirm }) });
    if (r.status !== 200) return (r.body.error as AuthError) ?? "network";
  } catch {
    return "network";
  }
  await afterLogin();
  return null;
}

/** Đăng xuất: bản lưu trên máy giữ nguyên để chơi tiếp như khách. */
export async function logout(): Promise<void> {
  for (const slot of SLOTS) clearTimeout(timers[slot]);
  try {
    await api("/api/auth/logout", { method: "POST" });
  } catch {
    // Không tới được server: cookie còn, lần sau mở game vẫn đăng nhập.
    return;
  }
  writeMeta(null);
  set({ account: null, conflict: null, status: "guest" });
}
