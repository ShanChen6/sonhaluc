# Phần 3 – Phá Tống Bình Chiêm: đặc tả 11 chương

> Trạng thái: **đã làm trong code** (05/12/2026). Theo [gdd-10-phan.md](gdd-10-phan.md) Phần 3 và [cay-thang-cap.md](cay-thang-cap.md). Đối chiếu sử ở [history-notes/part-2-dinh-tien-le.md](../history-notes/part-2-dinh-tien-le.md) (Toàn thư, Kỷ nhà Lê). Bản đồ dùng lại bản đồ cũ của Phần III khi hợp; số lượt, quân số là số tạm.

## 1. Khung sử

| Năm | Sự kiện (Toàn thư) | Chương |
| :--- | :--- | :--- |
| 979 | Lê Hoàn nhiếp chính, xưng Phó vương. Nguyễn Bặc, Đinh Điền, Phạm Hạp khởi binh; Hoàn phá quân bộ | 1 |
| 979 | Điền, Bặc đem thủy quân ra đánh; Hoàn nhân gió phóng lửa đốt thuyền, chém Điền, bắt Bặc; Phạm Hạp chạy về Cát Lợi, bị bắt | 2 |
| 979 | Ngô Nhật Khánh dẫn hơn nghìn thuyền Chiêm theo cửa biển định đánh Hoa Lư, gặp bão, thuyền đắm | 3 |
| 980 | Phạm Cự Lạng cùng quân sĩ tôn Lê Hoàn lên ngôi; Dương Thái hậu trao áo long cổn | (thăng cấp sau Ch.3) |
| 981 | Hầu Nhân Bảo, Tôn Toàn Hưng, Lưu Trừng… sang đánh. Hoàn sai đóng cọc ngăn sông; trá hàng dụ Nhân Bảo tới Chi Lăng, chém; bắt Quách Quân Biện, Triệu Phụng Huân | 4–7 |
| 982 | Sứ Từ Mục, Ngô Tử Canh bị Chiêm Thành giữ; Hoàn đánh Chiêm, chém Bế Mi Thuế | 8–10 |
| 1001 | Vua đánh Cử Long | 11 |

## 2. Đội hình

| Nhân vật | Vào | Ra | Ghi chú |
| :--- | :--- | :--- | :--- |
| Lê Hoàn (Lord) | 1 | 11 | Đơn vị riêng `le-hoan-p3` (`legacyOf: le-hoan`), Thập đạo tướng quân → Nhiếp chính Phó vương (sau Ch.1) → Lê Đại Hành Hoàng đế (sau Ch.3) |
| Phạm Cự Lạng | 1 | 11 | Đại tướng quân |
| Dương Vân Nga | 1 | 11 | Thái hậu, An Dân (hồi máu); tên theo truyền thống, Toàn thư gọi Dương Thị |
| Hồng Hiến | 1 | 7 | Người Bắc triều, quân sư của Lê Hoàn; khuyên lên ngôi, năm 980 làm Thái sư, mất năm 988 (Toàn thư) |
| Ngô Tử Canh, Từ Mục | 8 | 11 | Sứ giả bị Chiêm giữ năm 982 |
| Lý Công Uẩn | 11 | 11 | Cấm quân trẻ; theo Lê Hoàn đánh Cử Long là suy diễn (ông sinh 974) |
| Quân thập đạo (bộ, cung, kỵ), thủy quân | 1 | 11 | Không tên |

## 3. Các chương

| Ch | id | Bản đồ | Mục tiêu chính | Cơ chế | Nhiệm vụ phụ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `p3-ch01` Biến Cố Hoa Lư (979) | cũ III-3 (bờ) | Đẩy lui Nguyễn Bặc và Đinh Điền | Hạ không quá 4 lính Đại Cồ Việt | Phạm Cự Lạng tự tay đẩy lui một trong hai tướng cũ (GDD ghi Phạm Bạch Hổ đối thoại; Bạch Hổ thuộc Phần 2, và Đối thoại sẽ kéo tướng sang phe ta, trái sử) |
| 2 | `p3-ch02` Thủy Chiến Ngã Ba Sông | cũ III-3 | Chặn và bắt Phạm Hạp trong 9 lượt | Hỏa công theo gió; Hồng Hiến báo trước hướng gió | Chiếm 2 thuyền lương |
| 3 | `p3-ch03` Bão Tố Biển Hoa Lư | mới | Giữ cửa biển tới bão lớn (hết lượt 9) | Bão nhỏ lượt 4, 7: thuyền ngoài chỗ khuất đảo mất máu; bão lớn lượt 10 đánh đắm hạm đội | Hạ tướng tiên phong trước bão thứ hai |
| 4 | `p3-ch04` Đóng Cọc Bạch Đằng (981) | cũ III-6 | Cầm chân thủy quân Lưu Trừng 10 lượt | Thủy triều, bãi cọc, Hỏa công | Không hàng cọc nào bị phá |
| 5 | `p3-ch05` Kế "Trá Hàng" Lạng Sơn | cũ III-5 | Đưa người trá hàng tới trại Hầu Nhân Bảo | Đêm, vùng canh: lọt vào tầm canh là trại báo động | Lấy *Bản Đồ Hành Quân Tống* (hư cấu) |
| 6 | `p3-ch06` Phục Kích Ải Chi Lăng | cũ III-5 | Hạ Hầu Nhân Bảo | Nhân Bảo vào ải thì đá lăn khóa hai đầu, phục binh ra | Xong trong 8 lượt |
| 7 | `p3-ch07` Hợp Vây Tây Kết – Bạch Đằng | cũ III-6 | Đẩy lui Lưu Trừng, bắt sống Quách Quân Biện và Triệu Phụng Huân | Pha sông rồi pha bộ (từ lượt 7) | Bắt sống cả hai |
| 8 | `p3-ch08` Sứ Mệnh Bị Phản Bội (982) | cũ III-7 (trong thành) | Đưa Ngô Tử Canh và Từ Mục ra khỏi ngục | 2 sứ giả trong ngục, gậy tre; đêm; Lê Hoàn chờ ngoài thành, quân tới cửa tây lượt 6 | Lấy lại *Quốc Thư* |
| 9 | `p3-ch09` Vượt Tuyến Đèo Ngang | mới | Lê Hoàn qua đèo Hoành Sơn | Tượng binh Chiêm phục kích (hư cấu), voi lao về phía sau đội | Không để voi nào lọt qua đèo |
| 10 | `p3-ch10` Hạ Thành Indrapura | cũ III-7 | Hạ Bế Mi Thuế | Phá cả 3 cổng thì quân trong thành rối loạn | Phạm Cự Lạng hạ ít nhất 3 địch |
| 11 | `p3-ch11` Đào Kênh Đồng Cổ – Bà Hòa (983) | mới (trận phi chiến đấu, 08/12/2026) | Đào 5 đoạn kênh qua núi | thú hoang; xem [tran-phi-chien.md](tran-phi-chien.md) |  |
| 12 | `p3-ch12` Bình Định Biên Viễn (1001) | cũ III-4 | Hạ thủ lĩnh Cử Long | Sương mù; Lý Công Uẩn bị vây ở đông bắc | Cứu Lý Công Uẩn; không đơn vị nào gục |

## 4. Ghi chú

- Ch.1–2: Toàn thư chép Lê Hoàn chém Đinh Điền, bắt Nguyễn Bặc ở trận thủy. Game không cho người chơi giết hai ông ở Ch.1 (về 0 HP thì rút ra sông); Ch.2 kể kết cục trong cảnh sau trận.
- Ch.3: trận với hạm đội Chiêm là diễn giải; sử chỉ chép thuyền gặp bão đắm, Ngô Nhật Khánh chết. Cơ chế bão dùng hiệu ứng `damage` mới (mất máu theo vùng, không chết).
- Ch.4: vị trí bãi cọc năm 981 còn tranh luận (Toàn thư chép "sông Chi Lăng"); game đặt ở Bạch Đằng như bản cũ.
- Ch.8: hai sứ giả là nhân vật chơi được từ chương này. Việc vượt ngục là hư cấu; sử chỉ chép sứ bị giữ.
- Ch.11: thủ lĩnh Cử Long không định danh.
- **Bản đồ lớn (08/12/2026):** mọi chương 32×22. Mỗi chương có rương và một chỗ khám phá mở bằng sự kiện `reached` kèm cảnh ngắn (hư cấu, ghi rõ trong lời thoại): Ch.1 xóm Trường Yên mở lối vào thung đá, Ch.2 xóm chài bắc cầu phao ra cồn, Ch.3 xóm cửa biển mở rạn đá vào vũng kín gió (tránh bão), Ch.4 làng đốn gỗ góp lương và 2 dân binh, Ch.5 người hái thuốc mở lối dê vòng sau trại (tránh trạm canh giữa), Ch.6 thổ binh bản Mường, Ch.7 làng chài góp lương và Sĩ khí, Ch.8 ông già giữ cống mở cống nước, Ch.9 quán nước mở lối ven biển (có cọp giữ hang chứa rương), Ch.10 giải phóng xóm phu người Việt, Ch.12 dân bản bờ nam thôi nộp gạo cho Cử Long (địch −10 Sĩ khí). Ch.6 đá lăn giờ thành vách đá (`cliff`). Các mốc "xong trong N lượt" chưa chỉnh theo bản đồ mới.
