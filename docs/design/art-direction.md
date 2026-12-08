# Định hướng đồ họa: “Sách bản đồ Sơn Hà Lục”

> Trạng thái: **đã chốt hướng mới** (Shan 06/12/2026, theo ảnh mẫu logo). Thay cho hướng “trang sách” nét mực trên giấy dó, màu khắc gỗ phẳng (chốt 05/12/2026). Thiết kế chi tiết trong trận vẫn **tạm hoãn**; các mốc M1–M4 tiếp tục dùng hình tạm vẽ bằng code.

## Ý tưởng

Cuốn *Sơn Hà Lục* là một **cuốn sách bản đồ mở**: trang giấy cũ màu da bò, trên đó là bản đồ Việt Nam kẻ lưới, la bàn, dấu đỏ ở các trận đánh. Quanh sách là mây tường vân, núi, sóng cuộn và lửa chiến tranh, vẽ như minh họa trang trí: viền vàng đồng, mảng màu có chuyển sắc nhẹ, có bóng đổ. Tất cả đặt trên **nền chàm sẫm có lưới bản đồ**. Tên game là chữ serif có chân loe, ruột đỏ son, viền vàng ánh kim.

Logo (Claude đề xuất 07/12/2026 từ 4 ảnh Shan tạo, chờ Shan duyệt) là **huy hiệu núi sông**: vòng tròn viền vàng, ba đỉnh núi chàm, mặt trời đỏ, sóng cuộn vàng, bên dưới là chữ SƠN HÀ LỤC đỏ son viền vàng ([public/brand/logo.webp](../../public/brand/logo.webp)). “Sơn hà” là núi sông nên logo vẽ đúng tên game. Ảnh thumbnail sách bản đồ ([src/app/opengraph-image.jpg](../../src/app/opengraph-image.jpg)) là tranh mẫu cho phong cách minh họa.

## Bộ nhận diện

| Thành phần | Quy định |
| :--- | :--- |
| Nền | Chàm sẫm `#162a31` (khớp nền ảnh logo), lưới mảnh `#3b5a5c` mờ khoảng 30%, sáng nhẹ ở giữa (vignette) |
| Vàng đồng | `#d9a441`, sáng `#f3d58a`; ánh kim dùng chuyển sắc `#fff1bf → #e2b257 → #9c6a24 → #f0cb72` |
| Đỏ son | `#a8301f`, đậm `#6e1a10`, sáng `#d24a2e` |
| Giấy trang sách | `#ecdcb6`, mép ố `#d2b47c`, mực bản đồ `#5b3d22` |
| Chàm nhạt (núi, sóng) | `#24474b`, `#173236` |
| Chữ tên game | Serif chân loe, ruột đỏ son, viền vàng ánh kim (theo logo). Khi cần dựng lại bằng font: Playfair Display SC Black (OFL) |
| Chữ phụ | Cormorant SC Bold (OFL), vàng đồng, giãn chữ rộng |
| Ấn son | Ấn dọc ba chữ 山河錄 (*Sơn Hà Lục*), đỏ son, chữ màu giấy |

- **Dấu tiếng Việt** phải đúng và rõ (Ơ, À, Ụ, Đ…). Ảnh tạo bằng prompt hay viết sai dấu (ví dụ LỤC thành LỰC), luôn soát chữ trước khi dùng.
- **Bản đồ Việt Nam** trong logo, giao diện hay tranh luôn có **quần đảo Hoàng Sa và Trường Sa**.
- Dữ liệu đường bờ biển lấy từ Natural Earth (public domain), giản lược cho hợp cỡ hình.

## Áp dụng

- **Đã áp dụng (07/12/2026):** ảnh chia sẻ (`src/app/opengraph-image.jpg`, thumbnail sách bản đồ); logo núi sông ở trang đầu và màn tiêu đề (lớp CSS `.scene-cham`); favicon là huy hiệu cắt tròn (`src/app/icon.png`, `apple-icon.png`).
- **Chưa áp dụng:** giao diện trong trận, hội thoại, doanh trại vẫn dùng màu tạm nền giấy sáng (`--color-giay`, `--color-muc`). Chuyển dần sang nhận diện mới khi làm phần hình ảnh chi tiết.

## Nguyên tắc

- **Góc nhìn:** 2D, nhìn thẳng từ trên xuống, lưới ô vuông. Không dùng isometric, để dễ chọn ô trên điện thoại.
- **Nét và màu:** minh họa trang trí có viền vàng đồng hoặc viền mực, mảng màu chuyển sắc nhẹ, bóng đổ mềm (như logo). Bàn cờ là “trang bản đồ” giấy cũ kẻ lưới; khung giao diện quanh bàn cờ dùng nền chàm và viền vàng.
- **Đọc được bàn cờ:** mỗi loại địa hình khác nhau cả **hình vẽ** lẫn màu. Ví dụ: sóng khắc cho nước, chấm cọc cho bãi cọc, nét núi chồng cho đồi, lũy tre cho làng. Người khó phân biệt màu vẫn chơi được.
- **Đơn vị:** quân cờ hoặc hình nhân nhỏ vẽ mực, tô màu theo phe. Binh chủng nhận ra nhờ dáng và vũ khí. Chân dung nhân vật (dùng trong hội thoại) vẽ chi tiết hơn, cùng nét mực.
- **Môi trường bằng code:** thủy triều, sương mù, mưa, lửa và gió là các lớp PixiJS đè lên bản đồ, đổi theo lượt mà không cần vẽ lại tranh.
- **Sắc riêng mỗi phần**, trên cùng nền chàm và trang giấy. Bảng dưới theo 10 phần (Claude đề xuất 08/12/2026 khi viết bộ prompt, mở rộng từ bảng 7 phần cũ; Shan sửa thoải mái):

| Phần | Sắc chủ đạo | Mã gợi ý |
| :--- | :--- | :--- |
| 1 – Ngô Quyền | Xanh chàm sông nước | `#2c4a6e` |
| 2 – Đinh Bộ Lĩnh | Xanh lau, nâu đầm lầy | `#7a8a4a`, `#6b5133` |
| 3 – Lê Hoàn | Đỏ gạch, xanh biển | `#9a4a32`, `#2f6c82` |
| 4 – Lý Công Uẩn | Vàng đất, xanh ngọc | `#c49a45`, `#3e8a7a` |
| 5 – Lý Thường Kiệt | Xanh ngọc, bạc sông | `#3e8a7a`, `#a9b8b5` |
| 6 – Trần Hưng Đạo | Đỏ son Đông A | `#b0331f` |
| 7 – Trần Khát Chân | Tím hoàng hôn, xám đá thành | `#5e4a6b`, `#7d7a72` |
| 8 – Lê Lợi, Nguyễn Trãi | Xanh rừng núi Lam Sơn | `#3f6b3a` |
| 9 – Đào Duy Từ | Nâu đất lũy, xanh biển miền Trung | `#8a6236`, `#2f6c82` |
| 10 – Quang Trung | Đỏ đào, nâu đất | `#c8493c`, `#7a5233` |

## Sản xuất

- Kết hợp **vẽ tay và prompt tạo ảnh** theo một khối phong cách chung. Chi tiết chia việc, khối prompt và bước kiểm tra ở [art-pipeline.md](art-pipeline.md). Shan tạo ảnh bằng Dreamina; bộ prompt cho 10 phần (nhận diện, chân dung, quân cờ, địa hình, giao diện, tranh chương) ở [art/prompts/](art/prompts/README.md).
- Bản đồ dựng bằng Tiled theo bộ ô chung; mỗi phần chỉ thêm ô đặc thù (cọc ngầm, thành đá, voi chiến…).
- Không sao chép tranh hay asset của game khác (nguyên tắc clean-room như Cờ Lau). Logo và thumbnail do Shan tạo bằng công cụ AI (Dreamina); đã cắt bỏ watermark. Kiểm tra điều khoản thương mại của công cụ trước khi phát hành.

## Việc tiếp theo

- [ ] Dựng màn mẫu Bạch Đằng (Phần I, Ch.6) theo phong cách này để chốt kích thước ô và độ dày nét (M2).
- [x] Bảng màu chung (mục Bộ nhận diện, 06/12/2026).
- [x] Danh sách ô địa hình chung theo phong cách sách bản đồ (prompt 26 ô: [art/prompts/dia-hinh.md](art/prompts/dia-hinh.md), 08/12/2026).
- [x] Bộ prompt tạo ảnh cho 10 phần ([art/prompts/](art/prompts/README.md), 08/12/2026).
- [ ] Chuyển giao diện trong trận sang nền chàm, viền vàng.
