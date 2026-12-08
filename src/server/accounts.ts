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
  /** Email để lấy lại mật khẩu, nếu người chơi đã ghi. */
  readonly email: string | null;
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
  /** Tài khoản đang giữ email (đã xác nhận) này, nếu có. */
  accountByEmail(email: string): Promise<string | null>;
  /** Lưu email đã xác nhận (null là xóa). False nếu email đã thuộc tài khoản khác hoặc tài khoản không còn. */
  setEmail(accountId: string, email: string | null): Promise<boolean>;
  addToken(token: EmailToken): Promise<void>;
  /** Lấy và hủy mã (dùng một lần). Null nếu không có, khác mục đích, hoặc đã hết hạn. */
  takeToken(tokenHash: string, purpose: TokenPurpose, now: number): Promise<EmailToken | null>;
  /** Số mã loại này đã tạo cho tài khoản từ thời điểm `since` (giới hạn số thư). */
  countTokens(accountId: string, purpose: TokenPurpose, since: number): Promise<number>;
  deleteTokens(accountId: string, purpose: TokenPurpose): Promise<void>;
}

/** Mã một lần gửi qua email: xác nhận email (`verify`) hoặc đặt lại mật khẩu (`reset`). */
export type TokenPurpose = "verify" | "reset";

export interface EmailToken {
  /** SHA-256 của mã; bản thân mã chỉ nằm trong thư. */
  readonly tokenHash: string;
  readonly purpose: TokenPurpose;
  readonly accountId: string;
  /** `verify`: email đang chờ xác nhận. `reset`: email đã nhận thư (đổi email thì mã cũ hỏng). */
  readonly email: string;
  readonly createdAt: number;
  readonly expiresAt: number;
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
  private readonly accounts = new Map<string, { id: string; name: string; createdAt: number; email: string | null }>();
  private readonly tokens = new Map<string, EmailToken>();
  private readonly identities = new Map<string, { provider: ProviderId; accountId: string }>();
  private readonly passwords = new Map<string, PasswordRecord>();

  async owner(provider: ProviderId, subject: string): Promise<string | null> {
    return this.identities.get(`${provider}:${subject}`)?.accountId ?? null;
  }

  async link(accountId: string, p: OAuthProfile, now: number): Promise<string> {
    const old = this.accounts.get(accountId);
    this.accounts.set(accountId, { id: accountId, name: p.name, createdAt: old?.createdAt ?? now, email: old?.email ?? null });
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
    if (!this.accounts.has(accountId)) this.accounts.set(accountId, { id: accountId, name: username, createdAt: now, email: null });
    this.passwords.set(username, { accountId, hash, failedCount: 0, lockedUntil: null });
    return true;
  }

  async updatePassword(username: string, patch: PasswordPatch): Promise<void> {
    const r = this.passwords.get(username);
    if (r) this.passwords.set(username, { ...r, ...patch });
  }

  async accountByEmail(email: string): Promise<string | null> {
    return [...this.accounts.values()].find((a) => a.email === email)?.id ?? null;
  }

  async setEmail(accountId: string, email: string | null): Promise<boolean> {
    const a = this.accounts.get(accountId);
    const owner = email ? await this.accountByEmail(email) : null;
    if (!a || (owner !== null && owner !== accountId)) return false;
    this.accounts.set(accountId, { ...a, email });
    return true;
  }

  async addToken(token: EmailToken): Promise<void> {
    this.tokens.set(token.tokenHash, token);
  }

  async takeToken(tokenHash: string, purpose: TokenPurpose, now: number): Promise<EmailToken | null> {
    const t = this.tokens.get(tokenHash);
    if (!t || t.purpose !== purpose) return null;
    this.tokens.delete(tokenHash);
    return now < t.expiresAt ? t : null;
  }

  async countTokens(accountId: string, purpose: TokenPurpose, since: number): Promise<number> {
    return [...this.tokens.values()].filter((t) => t.accountId === accountId && t.purpose === purpose && t.createdAt >= since).length;
  }

  async deleteTokens(accountId: string, purpose: TokenPurpose): Promise<void> {
    for (const [k, t] of this.tokens) if (t.accountId === accountId && t.purpose === purpose) this.tokens.delete(k);
  }
}
