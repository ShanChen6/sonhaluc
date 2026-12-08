# Phần 9 – Trường Lũy Trấn Nam: đặc tả 10 chương

> Trạng thái: **đã làm trong code** (06/12/2026). Theo [gdd-10-phan.md](gdd-10-phan.md) Phần 9 và [cay-thang-cap.md](cay-thang-cap.md). Đối chiếu sử ở [history-notes/part-9-dao-duy-tu.md](../history-notes/part-9-dao-duy-tu.md) (*Đại Nam thực lục*, Tiền biên). Bản đồ vẽ mới; số lượt, quân số là số tạm.

## 1. Khung sử

| Năm | Sự kiện | Nguồn | Chương |
| :--- | :--- | :--- | :--- |
| 1625 | Đào Duy Từ một mình vào Nam (chuyến đi đêm: hư cấu) | ĐNTL | 1 |
| 1627 | Trận Nhật Lệ; Đào Duy Từ ra mắt chúa Sãi, phong Lộc Khê hầu (sa bàn: hư cấu) | ĐNTL | 2 |
| 1630 | Mâm đồng hai đáy, Văn Khuông trả sắc | ĐNTL | 3 |
| 3/1630 | Đắp lũy Trường Dục | ĐNTL | 4 |
| 9/1630 | Nguyễn Đình Hùng lấy Nam Bố Chính | ĐNTL | 5 |
| 1631 | Lũy Nhật Lệ (Lũy Thầy), xích sắt cửa biển; Nguyễn Hữu Tiến tới (trận thử lũy: hư cấu) | ĐNTL | 6 |
| 12/1633 | Trịnh Tráng đánh Nhật Lệ; cọc cửa biển, lũy Trường Sa; quân Trịnh chờ nội ứng rồi vỡ | ĐNTL | 7 |
| 1634 | Đào Duy Từ mất (trận mùa mưa: hư cấu) | ĐNTL | 8 |
| 1648 | Trương Phúc Phấn giữ Trường Dục; Nguyễn Hữu Tiến đánh úp bằng voi; bắt tướng Gia, Lý | ĐNTL | 9 |
| 1655 | Vượt sông Gianh, lấy Hà Trung, Phạm Tất Đồng hàng, phục Bạch Thạch | ĐNTL | 10 |

## 2. Đội hình

| Nhân vật | Chương | Ghi chú |
| :--- | :--- | :--- |
| Đào Duy Từ (Lord, cần bảo vệ) | 1, 2, 4–8 | Mưu sĩ → Lộc Khê Hầu (sau Ch.2) → Hổ Trướng Khu Cơ tổ sư (*Thiên Mệnh Ấn*). Hổ Trướng Khu Cơ. Không có mặt Ch.3 (Văn Khuông đi một mình), mất năm 1634 |
| Nguyễn Hữu Dật | 2, 4–10 | Mưu sĩ, Nghi Binh Kế (dùng chung `dong-dich-truong`). Đối thoại chiêu hàng ở Ch.10 |
| Nguyễn Hữu Tiến | 6–10 (cần bảo vệ ở Ch.10) | Khinh kỵ, Xung Phong Vượt Lũy. Tới sau khi đắp lũy Nhật Lệ |
| Mạc Cảnh Huống | 4, 5, 7 | Thuẫn binh, Trấn Biên (dùng chung `giu-thanh-co-thu`). Ra trận là **suy diễn** |
| Khách mời | 3, 5, 7, 9 | Văn Khuông (cần bảo vệ), Nguyễn Đình Hùng (cần bảo vệ), Nguyễn Phúc Kiều, Nguyễn Phúc Tần (cần bảo vệ), Trương Phúc Phấn |
| Quân không tên | — | Bộ binh, hỏa mai, pháo thủ Nội pháo tượng, voi, thủy binh, cung thủ Đàng Trong; dân binh ven sông (Ch.1), dân phu đắp lũy (Ch.4) |

Lớp mới: Lộc Khê Hầu, Hổ Trướng Khu Cơ tổ sư, Chiêu Quận Công, Tiết chế Đàng Trong. Chúa Sãi không làm đơn vị (GDD: buff +2 mọi chỉ số; chưa làm).

## 3. Các chương

| Ch | id | Mục tiêu chính | Cơ chế | Nhiệm vụ phụ |
| :--- | :--- | :--- | :--- | :--- |
| 1 | `p9-ch01` Rời Đất Bắc Vào Nam (1625) | Đưa Đào Duy Từ qua sông tới mép nam | Đêm (tầm nhìn 3); lính tuần canh hai bến đò | Đuổi toán cướp ở làng |
| 2 | `p9-ch02` Chăn Trâu Ở Hoài Nhân | mới (trận phi chiến đấu, 08/12/2026) | Lùa ít nhất 4 trâu về chuồng | thú hoang; xem [tran-phi-chien.md](tran-phi-chien.md) |
| 3 | `p9-ch03` Chiếu Hoa Đón Hiền Tài (1627) | Phá ba trận diễn tập | Diễn tập (`practice`): không ai chết, vũ khí không mòn | Không ai bị đánh ra |
| 4 | `p9-ch04` Kế Trả Sắc Phong (1630) | Đưa Văn Khuông ra bến | Lượt 3 người Trịnh mở mâm, cấm binh và kỵ đuổi | Lấy bản đồ bố phòng (hư cấu) |
| 5 | `p9-ch05` Kiến Tạo Lũy Trường Dục (1630) | Đắp 5 đoạn lũy | Tới mốc thì ô ấy thành lũy | Xong trước lượt 8 |
| 6 | `p9-ch06` Lấy Nam Bố Chính (1630) | Hạ tướng giữ châu | Đồn có cổng phía nam; thuyền Trịnh tới lượt 4 | Vào đồn |
| 7 | `p9-ch07` Đỉnh Cao: Lũy Thầy (1631) | 4 pháo thủ lên 4 pháo đài, giữ hết lượt 8 | Lượt 4 quân Trịnh thử lũy; cuộn xích biến cửa biển thành bãi cọc | Kéo xích sắt |
| 8 | `p9-ch08` Đại Chiến Cửa Biển Nhật Lệ (1633) | Giữ tới lượt 7, hạ tướng Trịnh | Phúc Kiều đóng cọc, Hữu Dật đắp lũy Trường Sa; lượt 5 quân Trịnh đứng chờ nội ứng | Hạ 10 quân Trịnh |
| 9 | `p9-ch09` Khúc Ca Cuối Lộc Khê Hầu (1634) | Giữ hết lượt 9 | Đào Duy Từ ngồi trong trướng; ba đợt tấn công (hư cấu) | Duy Từ ở trong trướng suốt trận |
| 10 | `p9-ch10` Cái Bẫy Di Sản: Trường Dục (1648) | Bắt sống tướng Gia, Lý | Đêm (tầm nhìn 4); bốn voi đánh úp từ nam; Phúc Phấn giữ lũy | Phúc Phấn không gục; đánh lui Trịnh Đào |
| 11 | `p9-ch11` Chiến Dịch Vượt Sông Gianh (1655) | Lấy Hà Trung, đánh lui Lê Hữu Đức | Vượt sông qua hai bến; vào Hà Trung thì Trịnh Đào chạy lên bắc; Đối thoại với Phạm Tất Đồng | Chiêu hàng Tất Đồng; đánh trúng Trịnh Đào |

## 4. Ghi chú

- **Lệch GDD:** bỏ Joao da Cruz (tới Đàng Trong khoảng năm 1658 theo Manguin); súng là của ty Nội pháo tượng, lập năm 1631.
- **Lệch GDD:** Ch.3 người dâng mâm là Văn Khuông (ĐNTL), không phải Nguyễn Hữu Dật; mâm hai đáy có trong ĐNTL.
- **Lệch GDD:** Ch.5 thay trận "phản công vượt sông Gianh 1633" (không có trong sử) bằng trận lấy Nam Bố Chính năm 1630; các chương 4–7 xếp lại theo năm (GDD Ch.5 Lũy Thầy, Ch.6 Nhật Lệ thành Ch.6, Ch.7 ở đây).
- **Lệch GDD:** Ch.6 GDD là giải đố bố trí 6 pháo đài, tiết kiệm ngân sách; game làm 4 pháo đài và một trận thử lũy (hư cấu), không có ngân sách.
- **Lệch GDD:** Ch.7 GDD cho cầm cự 12 lượt và đánh chìm 5 thuyền lớn; game giữ tới lượt 7 rồi xông ra, theo ĐNTL.
- **Lệch GDD:** Ch.8 giữ, ghi hư cấu toàn trận; Ch.9 bỏ đập xả lũ, pháo đài ngụy trang.
- **Lệch GDD:** Nguyễn Hữu Tiến gia nhập Ch.6 (GDD: Ch.4), vì ĐNTL chép ông tới sau khi đắp lũy Nhật Lệ.
- Kỹ năng (số tạm): Hổ Trướng Khu Cơ (hỏa khí, hỏa pháo phe ta trong 2 ô quanh Đào Duy Từ +2 sát thương; GDD: +25% sát thương pháo binh), Xung Phong Vượt Lũy (Nguyễn Hữu Tiến đánh địch trên lũy, đồn, cổng +2). *Kiến Tạo Trường Lũy* làm bằng sự kiện của Ch.4, Ch.7 (tới mốc thì đắp lũy), chưa là lệnh. *Nghi Binh Kế* (đội quân giả) chưa làm; Hữu Dật dùng tạm `dong-dich-truong`.
- **Bản đồ lớn (08/12/2026):** mọi chương (trừ Ch.2 đã làm riêng) 32×22. Mỗi chương có rương và một chỗ khám phá mở bằng sự kiện `reached` kèm cảnh ngắn (hư cấu, ghi rõ trong lời thoại): Ch.1 chùa cổ (lộ lính tuần và bọn cướp trong đêm), Ch.3 lầu xem tập (+lương, Sĩ khí), Ch.4 nhà người buôn gỗ quen Văn Khuông (1 thuyền; giới hạn 12, nhiệm vụ nhân vật nới thành 8 lượt), Ch.5 hang đá dân phu (+lương, Sĩ khí), Ch.6 làng phía đông (2 dân binh), Ch.7 xưởng đúc pháo (1 pháo thủ), Ch.8 làng chài sau lũy (2 dân binh), Ch.9 làng thầy thuốc (+lương, Sĩ khí), Ch.10 người chăn trâu (lộ toàn bộ doanh Trịnh trong đêm). Ch.7 và Ch.8: cửa biển là nhánh sông phía tây, cọc/xích chặn cả nhánh sau lũy. Các mốc khác chưa chỉnh.
