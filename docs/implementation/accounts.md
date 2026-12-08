# Tài khoản và lưu lên máy chủ

Làm theo [decisions.md](decisions.md) (05/12/2026: tài khoản riêng, database Neon riêng, sau này chuyển sang tài khoản chung ShanVerse) và mục *Lưu tiến trình* trong [architecture.md](architecture.md#lưu-tiến-trình). Cách làm dựa theo Cờ Lau nhưng gọn hơn: Sơn Hà Lục chơi trên máy, server chỉ giữ bản sao bản lưu.

## 1. Khách và tài khoản

- **Khách**: chưa đăng nhập. Chơi bằng bản lưu trong `localStorage` như trước; server không có dòng nào. Khác Cờ Lau, khách không có cookie riêng vì không có gì trên server cần gắn với khách.
- **Tài khoản**: id `a_<uuid>`, cookie phiên `shl_session` = `<id>.<HMAC-SHA256>` ký bằng `SESSION_SECRET`, sống 1 năm, `httpOnly`, `sameSite=lax` (`src/server/session.ts`).
- Cách đăng nhập (`src/server/accounts.ts`, bảng `identities`):
  - **Google / GitHub**: OAuth 2.0 mã ủy quyền + PKCE, tự viết bằng `fetch` (`src/server/oauth.ts`). Chỉ lấy id và tên, không lấy email. Nhà cung cấp chỉ hiện nút khi có đủ client id + secret.
  - **Tên đăng nhập + mật khẩu**: 3–20 ký tự `[a-z0-9_.]`, mật khẩu 8–128 ký tự, băm scrypt; sai 5 lần liên tiếp khóa 15 phút (`src/server/password.ts`). Chưa có email nên chưa lấy lại được mật khẩu.
  - Đang đăng nhập mà đăng nhập thêm nhà cung cấp khác (hoặc thêm tên đăng nhập) thì gắn vào cùng tài khoản.
- Request ghi (POST/PUT) phải có `Origin` trùng trang (chống CSRF).

## 2. Bản lưu trên server

- Bảng `saves`: một dòng cho mỗi (tài khoản, slot). Slot `campaign` = `SaveData` (`src/lib/save.ts`), slot `suspend` = trận đang dở (`src/lib/suspend.ts`).
- `data` là **nguyên khối JSON có số phiên bản** như trên máy (cột `jsonb`), không tách cột, không khóa ngoại sang `accounts`: chuyển sang tài khoản ShanVerse chỉ cần đổi bảng tài khoản.
- Server kiểm hình dạng bằng chính `parseSave` / `parseSuspended`, tối đa 512 KB. `data = null` là xóa slot (trận dở đã đánh xong).
- `revision` tăng mỗi lần ghi; `PUT /api/save {slot, data, base}` chỉ ghi khi revision đang lưu bằng `base` (một câu lệnh `UPDATE … WHERE revision = base`, hợp với Neon HTTP không có transaction). Lệch thì trả 409 kèm bản hiện tại.

## 3. Đồng bộ trên máy (`src/lib/cloud.ts`)

- Mọi lần ghi `localStorage` vẫn như cũ; `writeSave`/`writeSuspended` phát sự kiện `sonhaluc:local-save`, phần đồng bộ đẩy lên sau 0,8 giây (trận dở: 3 giây, vì ghi sau mỗi lệnh).
- `localStorage["sonhaluc.cloud"]` nhớ máy này đã khớp revision nào của tài khoản nào và đã đổi từ đó chưa (`dirty`). Đóng tab trước khi kịp đẩy thì lần mở sau vẫn đẩy.
- Lúc mở game và ngay sau khi đăng nhập, mỗi slot đi theo `planSync`:

| Trên máy | Trên tài khoản | Làm gì |
|---|---|---|
| có | trống | đẩy lên (**lần đầu đăng nhập: gắn bản chơi khách vào tài khoản**) |
| trống | có | kéo về |
| giống nhau (so JSON đã xếp khóa) | | không làm gì |
| chỉ máy đổi từ lần khớp trước | | đẩy lên |
| chỉ tài khoản đổi | | kéo về |
| cả hai đổi, hoặc bản khách khác bản đã có trên tài khoản | | **hỏi người chơi** giữ bản nào (slot `suspend` thì giữ bản trên máy) |

- Đăng xuất giữ bản lưu trên máy để chơi tiếp như khách, và quên dấu khớp: đăng nhập lại mà bản trên máy đã khác thì hỏi.

## 4. Trang đăng nhập, đăng ký

- `/dang-nhap` và `/dang-ky` (Shan 08/12/2026, "theo phong cách Cờ Lau"): thư cuộn giấy dó treo giữa nền gỗ (`HangingScroll`), dòng đăng nhập Google/GitHub, form tên đăng nhập + mật khẩu, lối sang trang kia; trang đăng nhập có thêm lối "Chơi không cần tài khoản". Xong thì về `/game`. Code: `src/components/auth/`.
- Tài khoản tắt (không có `DATABASE_URL`): hai trang báo "máy chủ chưa mở tài khoản" và chỉ có nút vào chơi. Đã đăng nhập: báo tên và nút vào chơi.
- Màn đầu trong game: khách thấy nút "Đăng nhập để lưu lên máy chủ" dẫn tới `/dang-nhap`; đã đăng nhập thì nút "Tài khoản" mở màn tài khoản trong game (liên kết thêm, đồng bộ, đăng xuất).

## 5. API

| Route | Việc |
|---|---|
| `GET /api/auth/me` | `{enabled, providers, account}` |
| `GET /api/auth/google`, `/github` | sang nhà cung cấp; quay về `…/callback` rồi `/game?login=ok`, lỗi hoặc hủy thì `/dang-nhap?loi=oauth` |
| `POST /api/auth/password/register`, `/login` | JSON `{username, password, confirm?}` |
| `POST /api/auth/logout` | xóa cookie phiên |
| `GET /api/save?slot=` / `PUT /api/save` | xem mục 2 |

## 6. Biến môi trường (Vercel)

| Biến | Ghi chú |
|---|---|
| `DATABASE_URL` | chuỗi kết nối Neon (database riêng của Sơn Hà Lục). `pnpm build` tự áp migration trong `drizzle/` trước khi build. |
| `SESSION_SECRET` | chuỗi ngẫu nhiên dài (ví dụ `openssl rand -base64 48`); bắt buộc ở production. |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | tùy chọn; redirect URI `https://<tên miền>/api/auth/google/callback` |
| `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` | tùy chọn; callback `https://<tên miền>/api/auth/github/callback` |

- Không có `DATABASE_URL` ở production thì tài khoản tắt hẳn (màn đầu không hiện nút đăng nhập), game vẫn chơi bằng bản trên máy.
- Dev (`pnpm dev`) và e2e (`SHL_MEMORY_STORE=1`) dùng bộ nhớ của tiến trình thay database. Test server dùng PGlite với cùng migration.
- Đổi `src/server/db/schema.ts` xong chạy `pnpm db:generate` để sinh migration.
