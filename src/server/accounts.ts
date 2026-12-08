// Tài khoản: danh tính OAuth (Google/GitHub) hoặc tên đăng nhập + mật khẩu, nhiều danh tính gắn vào một tài
// khoản. Bản lưu nằm ở bảng riêng (./saves), không dính vào bảng tài khoản, để sau này chuyển sang tài khoản
// chung ShanVerse chỉ cần đổi phần này. Postgres ở ./db/accounts; bản trong bộ nhớ cho dev và test.

export type ProviderId = "google" | "github";

/** Danh tính tên đăng nhập + mật khẩu nằm chung bảng danh tính, dưới tên nhà cung cấp này. */
export const PASSWORD_PROVIDER = "password";

/** Hồ sơ lấy từ nhà cung cấp. Không lấy email. */
export interface OAuthProfile {
  readonly provider: ProviderId;
  /** Id bên nhà cung cấp (không đổi khi người dùng đổi tên). */
  readonly subject: string;
  readonly name: string;
}

export interface Account {
  readonly id: string;
  readonly name: string;
  readonly providers: readonly ProviderId[];
  /** Tên đăng nhập (đã chuẩn hóa) nếu tài khoản có mật khẩu. */
  readonly username: string | null;
  readonly createdAt: number;
}

export interface PasswordRecord {
  readonly accountId: string;
  readonly hash: string;
  /** Số lần sai liên tiếp; về 0 khi đúng hoặc khi bị khóa. */
  readonly failedCount: number;
  readonly lockedUntil: number | null;
}

export type PasswordPatch = Partial<Pick<PasswordRecord, "hash" | "failedCount" | "lockedUntil">>;

export interface AccountStore {
  /** Tài khoản đang giữ danh tính này, nếu có. */
  owner(provider: ProviderId, subject: string): Promise<string | null>;
  /**
   * Tạo hoặc cập nhật tài khoản `accountId` theo hồ sơ và gắn danh tính nếu chưa thuộc ai. Trả về tài khoản giữ
   * danh tính sau khi ghi (khác `accountId` nếu một request song song gắn trước).
   */
  link(accountId: string, profile: OAuthProfile, now: number): Promise<string>;
  get(id: string): Promise<Account | null>;
  getPassword(username: string): Promise<PasswordRecord | null>;
  /** Gắn tên đăng nhập vào tài khoản (tạo tài khoản mang tên đó nếu chưa có). False nếu tên đã có người dùng. */
  createPassword(accountId: string, username: string, hash: string, now: number): Promise<boolean>;
  updatePassword(username: string, patch: PasswordPatch): Promise<void>;
}

/**
 * Đăng nhập OAuth: danh tính đã thuộc tài khoản nào thì vào tài khoản đó. Chưa thuộc ai thì gắn vào tài khoản đang
 * đăng nhập (liên kết thêm nhà cung cấp), hoặc tạo tài khoản mới.
 */
export async function signIn(store: AccountStore, profile: OAuthProfile, current: string | null, now: number, newId: () => string): Promise<string> {
  const id = (await store.owner(profile.provider, profile.subject)) ?? (current && (await store.get(current)) ? current : newId());
  return store.link(id, profile, now);
}

export class MemoryAccountStore implements AccountStore {
  private readonly accounts = new Map<string, { id: string; name: string; createdAt: number }>();
  private readonly identities = new Map<string, { provider: ProviderId; accountId: string }>();
  private readonly passwords = new Map<string, PasswordRecord>();

  async owner(provider: ProviderId, subject: string): Promise<string | null> {
    return this.identities.get(`${provider}:${subject}`)?.accountId ?? null;
  }

  async link(accountId: string, p: OAuthProfile, now: number): Promise<string> {
    const old = this.accounts.get(accountId);
    this.accounts.set(accountId, { id: accountId, name: p.name, createdAt: old?.createdAt ?? now });
    const key = `${p.provider}:${p.subject}`;
    if (!this.identities.has(key)) this.identities.set(key, { provider: p.provider, accountId });
    return this.identities.get(key)!.accountId;
  }

  async get(id: string): Promise<Account | null> {
    const a = this.accounts.get(id);
    if (!a) return null;
    const providers = [...new Set([...this.identities.values()].filter((i) => i.accountId === id).map((i) => i.provider))].sort();
    const username = [...this.passwords.entries()].find(([, r]) => r.accountId === id)?.[0] ?? null;
    return { ...a, providers, username };
  }

  async getPassword(username: string): Promise<PasswordRecord | null> {
    return this.passwords.get(username) ?? null;
  }

  async createPassword(accountId: string, username: string, hash: string, now: number): Promise<boolean> {
    if (this.passwords.has(username)) return false;
    if (!this.accounts.has(accountId)) this.accounts.set(accountId, { id: accountId, name: username, createdAt: now });
    this.passwords.set(username, { accountId, hash, failedCount: 0, lockedUntil: null });
    return true;
  }

  async updatePassword(username: string, patch: PasswordPatch): Promise<void> {
    const r = this.passwords.get(username);
    if (r) this.passwords.set(username, { ...r, ...patch });
  }
}
