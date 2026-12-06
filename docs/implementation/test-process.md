# Quy trình test

> Trạng thái: **bản nháp** (05/12/2026), áp dụng từ khi có code (M0). Lấy theo quy trình test của Cờ Lau (`docs/07-architecture/quy-trinh-test.md` trong repo Reed-Banner).

Ba tầng kiểm tra; tầng sau không thay tầng trước.

| Tầng | Khi nào | Ai chạy | Lệnh |
| :--- | :--- | :--- | :--- |
| 1. Trên máy | Trước mỗi commit | Người làm | `pnpm check` |
| 2. CI | Mỗi lần đẩy lên `develop`, mỗi PR, mỗi tag trên `main` | GitHub Actions | `.github/workflows/ci.yml` |
| 3. Trước phát hành | Trước khi gộp `develop` vào `main` | Người làm, theo checklist | mục 5 |

## 1. Tầng 1: trên máy

`pnpm check` chạy lần lượt `lint` → `typecheck` → `knip` → `content:check` → `test`, dừng ở bước đỏ đầu tiên.

| Lệnh | Kiểm gì |
| :--- | :--- |
| `pnpm lint` | ESLint, gồm luật chặn `src/core` import React/Next/PixiJS, `Math.random()`, `Date.now()`, API trình duyệt |
| `pnpm typecheck` | `tsc --noEmit`, bật `noUnusedLocals`, `noUnusedParameters` |
| `pnpm knip` | File, export, dependency thừa |
| `pnpm content:check` | Mọi file trong `content/` qua schema Zod; tham chiếu chéo đúng (id đơn vị, vùng, vật thể trong bản đồ Tiled, id hội thoại Support) |
| `pnpm test` | `node:test` qua tsx cho `tests/**/*.test.ts` |
| `pnpm e2e` | Playwright; chạy thêm khi sửa giao diện hoặc luồng màn |

## 2. Viết test ở đâu

| Thứ cần test | Chỗ đặt | Loại test |
| :--- | :--- | :--- |
| Công thức, khắc chế, Sĩ khí, Lương thảo, Độ bền | `tests/core/combat/` | Ca biên trong [combat-spec.md](combat-spec.md#ca-kiểm-thử-bắt-buộc) |
| Tìm đường, vùng đi, vùng đánh | `tests/core/grid/` | Bản đồ nhỏ dựng tay |
| Thủy triều, gió, cọc ngầm, công sự | `tests/core/environment/` | Một test cho mỗi `EnvironmentRule`, chạy qua nhiều lượt |
| Nhiệm vụ 4 tầng | `tests/core/objectives/` | Mỗi loại `Condition` một test đạt và một test trượt |
| AI | `tests/core/ai/` | Theo [ai-spec.md](ai-spec.md#8-kiểm-thử) |
| EXP, thăng cấp, Support, quân sư, bản lưu | `tests/core/progression/` | Gồm test migrate bản lưu giữa các `version` |
| Từng chương | `tests/chapters/p<N>-ch<K>.test.ts` | Mục 3 |
| Luồng màn | `e2e/` | Mục 4 |

**Tất định:** mọi test dùng seed cố định. Không có test nào phụ thuộc giờ máy hay thứ tự chạy.

## 3. Test cho mỗi chương

Một chương chỉ coi là xong khi có file test riêng, kiểm:

- File chương qua schema; mọi `area`, `unitId` và `target` có trong bản đồ.
- **Thắng được:** chạy một chuỗi lệnh mẫu (`replay`) đạt mục tiêu Chính trong giới hạn lượt.
- **Mọi mục tiêu Phụ, Nhân vật và Thử thách đạt được**, mỗi cái có ít nhất một replay đạt.
- **Thua đúng:** nhân vật chính hoặc người cần bảo vệ gục thì trận thua.
- Sự kiện theo lượt (viện binh, gió đổi, cờ trắng) xảy ra đúng lượt.
- Hội thoại Support khai báo trong chương có trong kịch bản đã chuyển sang JSON.

Replay lưu ở `tests/chapters/replays/`, ghi bằng chế độ ghi lệnh khi chơi thử (dev only).

## 4. Smoke test trình duyệt (Playwright)

Chạy trên hai cỡ màn: máy tính 1280px và một điện thoại (Pixel 7). Thêm iPhone (WebKit) khi CI đủ thời gian.

- Mọi màn trong bản đồ màn hình ([ui-ux.md](ui-ux.md#1-bản-đồ-màn-hình)) mở được: không lỗi JS, không tràn ngang.
- Chơi mới → đặt tên người chơi → vào Phần I Chương 1 → đi một đơn vị → đánh → kết thúc lượt.
- Lưu tạm, tải lại trang, vào lại đúng trận.
- Nút Back trong trận mở menu tạm dừng, không rời trận.

Thêm màn mới thì thêm vào danh sách màn của smoke test.

## 5. Tầng 3: checklist trước phát hành

- [ ] `pnpm check`, `pnpm build`, `pnpm e2e` xanh.
- [ ] Chơi tay các chương mới trên một điện thoại thật (iOS Safari và Android Chrome), cả hướng dọc lẫn ngang.
- [ ] `pnpm sim` cho các chương mới: tỉ lệ thắng của AI đấu AI nằm trong khoảng mục tiêu theo độ khó (đặt ở M6).
- [ ] Bản lưu của phiên bản trước mở được ở phiên bản mới.
- [ ] Ghi chú lịch sử của chương mới đã có trong `docs/design/history-notes/`.
- [ ] Không có toàn văn bản dịch sử liệu nào lọt vào repo (chỉ trích ngắn).
