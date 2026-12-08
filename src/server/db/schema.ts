// Bảng Postgres (Neon) của Sơn Hà Lục. Đổi schema xong chạy `pnpm db:generate` để sinh migration trong ./drizzle.

import { bigint, index, integer, jsonb, pgTable, primaryKey, text } from "drizzle-orm/pg-core";

/** Tài khoản đã đăng nhập ít nhất một lần. Khách chưa có dòng ở đây. */
export const accounts = pgTable(
  "accounts",
  {
    id: text("id").primaryKey(),
    /** Tên lấy từ nhà cung cấp lần đăng nhập gần nhất (hoặc tên đăng nhập), chỉ để hiển thị. */
    name: text("name").notNull(),
    createdAt: bigint("created_at", { mode: "number" }).notNull(),
    lastLoginAt: bigint("last_login_at", { mode: "number" }).notNull(),
    /**
     * Email để lấy lại mật khẩu (tùy chọn, đã chuẩn hóa chữ thường). Không duy nhất: một người có thể có vài tài
     * khoản cùng email, thư lấy lại mật khẩu gửi một đường dẫn cho mỗi tên đăng nhập.
     */
    email: text("email"),
  },
  (t) => [index("accounts_email_idx").on(t.email)],
);

/**
 * Danh tính gắn với tài khoản: mỗi (nhà cung cấp, id bên đó) thuộc đúng một tài khoản. Tên đăng nhập + mật khẩu
 * là nhà cung cấp "password" với subject là tên đăng nhập.
 */
export const identities = pgTable(
  "identities",
  {
    provider: text("provider").notNull(),
    subject: text("subject").notNull(),
    accountId: text("account_id")
      .notNull()
      .references(() => accounts.id, { onDelete: "cascade" }),
    createdAt: bigint("created_at", { mode: "number" }).notNull(),
    passwordHash: text("password_hash"),
    failedCount: integer("failed_count").notNull().default(0),
    lockedUntil: bigint("locked_until", { mode: "number" }),
  },
  (t) => [primaryKey({ columns: [t.provider, t.subject] }), index("identities_account_idx").on(t.accountId)],
);

/**
 * Bản lưu: một dòng cho mỗi (tài khoản, slot). `data` là khối JSON có số phiên bản giống hệt bản trên máy, không
 * tách thành cột, để chuyển sang tài khoản chung ShanVerse không phải đổi bảng này. Không có khóa ngoại sang
 * `accounts` vì cùng lý do; xóa tài khoản thì xóa cả các dòng ở đây.
 */
export const saves = pgTable(
  "saves",
  {
    accountId: text("account_id").notNull(),
    slot: text("slot").notNull(),
    revision: integer("revision").notNull(),
    data: jsonb("data"),
    updatedAt: bigint("updated_at", { mode: "number" }).notNull(),
  },
  (t) => [primaryKey({ columns: [t.accountId, t.slot] })],
);

/**
 * Đường dẫn đặt lại mật khẩu đã gửi qua email. Chỉ giữ SHA-256 của token (lộ bảng cũng không dùng được), sống
 * 30 phút, dùng một lần. Các dòng cũ cũng dùng để giới hạn số thư gửi cho mỗi tên đăng nhập.
 */
export const passwordResets = pgTable(
  "password_resets",
  {
    tokenHash: text("token_hash").primaryKey(),
    username: text("username").notNull(),
    createdAt: bigint("created_at", { mode: "number" }).notNull(),
    expiresAt: bigint("expires_at", { mode: "number" }).notNull(),
    usedAt: bigint("used_at", { mode: "number" }),
  },
  (t) => [index("password_resets_username_idx").on(t.username)],
);
