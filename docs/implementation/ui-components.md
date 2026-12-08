# Bộ component giao diện dùng chung

> 08/12/2026. Code ở `src/components/ui/` (nhập từ `@/components/ui`). Mẫu sống: trang `/giao-dien` (không cho máy tìm kiếm lập chỉ mục), có nút đổi nền gỗ/giấy.

## Nguyên tắc

- **Không viết màu thô trong component.** Dùng token ngữ nghĩa: `bg-surface`, `bg-raised`, `text-ink`, `text-muted`, `text-heading`, `border-line`, `bg-accent`, `text-on-accent`, `text-accent-text`, `text-gold`, `outline-focus`. Giá trị thật của token đổi theo nền bọc ngoài (`globals.css`).
- **Hai nền:**
  - `scene-go` (mặc định của `Screen`): gỗ tối dân gian theo chất nền Cờ Lau (Shan 08/12/2026), cho mọi màn ngoài trận (màn đầu, chọn chương, chuẩn bị, tổng kết, hội thoại, tài khoản, thư viện) và landing. Nút chính sơn son viền vàng, nút phụ nền gỗ viền đồng. Tiêu đề lớn của landing dùng chữ thếp vàng (`chu-thep-vang`, `section-title`).
  - `scene-giay` / `:root`: giấy dó, nét mực. Bàn cờ và HUD trong trận vẫn dùng nền này để bản đồ dễ đọc.
- Tương phản đã đo (WCAG AA ≥ 4.5:1): gỗ `ink` 13.4:1, `muted` 8.6:1, `accent-text` 7.8:1; giấy `ink` 15:1, `muted` 5.3:1, `accent-text` 6.3:1. Thêm màu mới thì đo lại.
- Mọi nút, ô chọn cao tối thiểu 44px (`min-h-11`); viền tiêu điểm `outline-focus` luôn hiện khi dùng bàn phím.
- Không truyền thông tin chỉ bằng màu: trạng thái luôn có chữ (`Badge`).

## Danh sách

| Component | Dùng cho | Ghi chú |
|---|---|---|
| `Screen` | Khung một màn: nền, `<main>`, bề ngang (`narrow` / `normal` / `wide`), `centered` | |
| `ScreenHeader` | Tiêu đề h1 + `eyebrow`, `meta` (cùng hàng), mô tả | |
| `LoadingScreen` | "Đang mở sách…" | `role="status"` |
| `Section` | Khối có tiêu đề h2/h3, `description`, `boxed`, `tone="accent"` | Tự nối `aria-labelledby` |
| `Actions` | Hàng nút | |
| `Button` | `variant`: `primary` / `secondary` / `quiet`; `size`: `md` / `lg`; `block` | Mặc định `type="button"`; gắn `data-variant` |
| `ButtonLink`, `ButtonAnchor` | Liên kết trông như nút (Next `Link` / thẻ `a` cho API, neo) | |
| `IconButton` | Nút ký hiệu (phóng to, thu nhỏ) | Bắt buộc `label` |
| `Card` | Khung viền nhẹ; `as="li"`, `compact` | |
| `ChoiceCard` | Lựa chọn lớn (chương, độ khó): `title`, `description`, `status`, `selected` | Cả thẻ là một nút |
| `Badge` | Nhãn trạng thái: `neutral` / `accent` / `gold` | |
| `Callout` | Ghi chú gạch đỏ son (ghi chú lịch sử, trang Thư viện mới) | |
| `Seal` | Ấn đỏ son một chữ | Trang trí, `aria-hidden` |
| `TextField` | Ô nhập có nhãn, gợi ý, lỗi tại ô | Lỗi có `role="alert"`, `aria-invalid` |
| `SelectField` | Ô chọn có nhãn (`inline`, `hideLabel`) | |
| `ActionSelect` | Ô chọn dùng như menu ("Đổi vũ khí…") | Chọn xong tự về placeholder |
| `Tabs` | Thanh tab WAI-ARIA | Mũi tên trái/phải, Home/End |
| `Dialog` | Hộp thoại modal trên `<dialog>` gốc | Giữ tiêu điểm, Esc đóng; `dismissible={false}` bắt buộc chọn |
| `HangingScroll` | Thư cuộn giấy dó treo trên nền gỗ: tiêu đề gạch đôi, câu đề nghiêng, ấn son "Sơn Hà" (`ScrollSeal`). Trang đăng nhập, đăng ký | Trong tờ giấy là token nền giấy; nút phụ đổi sang nền giấy |
| `Divider` | Gạch ngang có chữ giữa ("hoặc") | |
| `SkipLink` | "Bỏ qua tới nội dung" | |

## Quy ước khi thêm màn mới

1. Bọc bằng `Screen` (+ `ScreenHeader`). Màn trong trận thì không.
2. Nút hành động chính đầu tiên dùng `Button` mặc định (`primary`): `useArrowFocus` đặt tiêu điểm vào nó khi đổi màn.
3. Khối có tiêu đề dùng `Section`, danh sách thẻ dùng `Card as="li"`.
4. Cần biến thể mới thì thêm vào component (và vào `/giao-dien`), không chép class sang chỗ khác.
