# Định hướng đồ họa: “Trang sách Sơn Hà Lục”

> Trạng thái: **đã chốt hướng** (Shan đồng ý 05/12/2026). Thiết kế hình ảnh chi tiết **tạm hoãn**, Shan sẽ làm sau. Trong lúc đó, các mốc M1–M4 dùng hình tạm (khối màu, ký hiệu đơn giản vẽ bằng code).

## Ý tưởng

Người chơi vào vai người chép sử (GDD mục 4.0), nên mỗi trận được vẽ như **một trang của cuốn *Sơn Hà Lục***: nét mực trên giấy dó, mảng màu phẳng theo lối tranh khắc gỗ dân gian. Đầu và cuối chương có hiệu ứng mực loang để chuyển cảnh.

## Nguyên tắc

- **Góc nhìn:** 2D, nhìn thẳng từ trên xuống, lưới ô vuông. Không dùng isometric, để dễ chọn ô trên điện thoại.
- **Nét và màu:** nét mực đậm, mảng màu phẳng, gần như không đổ bóng. Liền mạch với Cờ Lau (nét mực, hoa văn trống đồng, bản đồ giấy dó), nên dùng lại được bảng màu nền của ShanVerse.
- **Đọc được bàn cờ:** mỗi loại địa hình khác nhau cả **hình vẽ** lẫn màu. Ví dụ: sóng khắc cho nước, chấm cọc cho bãi cọc, nét núi chồng cho đồi, lũy tre cho làng. Người khó phân biệt màu vẫn chơi được.
- **Đơn vị:** quân cờ hoặc hình nhân nhỏ vẽ mực, tô màu theo phe. Binh chủng nhận ra nhờ dáng và vũ khí. Chân dung nhân vật (dùng trong hội thoại) vẽ chi tiết hơn, cùng nét mực.
- **Môi trường bằng code:** thủy triều, sương mù, mưa, lửa và gió là các lớp PixiJS đè lên bản đồ, đổi theo lượt mà không cần vẽ lại tranh.
- **Sắc riêng mỗi phần**, trên cùng nền giấy:

| Phần | Sắc chủ đạo |
| :--- | :--- |
| I – Ngô | Xanh chàm sông nước |
| II – Đinh – Tiền Lê | Xanh lau, nâu đầm lầy |
| III – Lý | Vàng đất, xanh ngọc |
| IV – Trần | Đỏ son Đông A |
| V – Hồ | Xám đá thành |
| VI – Hậu Lê | Xanh rừng núi Lam Sơn |
| VII – Tây Sơn | Nâu đất, đỏ cờ |

## Sản xuất

- Kết hợp **vẽ tay và prompt tạo ảnh** theo một khối phong cách chung. Chi tiết chia việc, khối prompt và bước kiểm tra ở [art-pipeline.md](art-pipeline.md).
- Bản đồ dựng bằng Tiled theo bộ ô chung; mỗi phần chỉ thêm ô đặc thù (cọc ngầm, thành đá, voi chiến…).
- Không sao chép tranh hay asset của game khác (nguyên tắc clean-room như Cờ Lau).

## Việc tiếp theo

- [ ] Dựng màn mẫu Bạch Đằng (Phần I, Ch.6) theo phong cách này để chốt kích thước ô và độ dày nét (M2).
- [ ] Viết bảng màu và danh sách ô địa hình chung.
