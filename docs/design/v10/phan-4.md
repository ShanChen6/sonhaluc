# Phần 4 – Chiếu Dời Đô Khai Sáng: đặc tả 10 chương

> Trạng thái: **đã làm trong code** (06/12/2026). Theo [gdd-10-phan.md](gdd-10-phan.md) Phần 4 và [cay-thang-cap.md](cay-thang-cap.md). Đối chiếu sử ở [history-notes/part-3-ly.md](../history-notes/part-3-ly.md#phần-4-thiết-kế-10-phần-lý-công-uẩn-10051028) (Toàn thư, Kỷ nhà Lê và Kỷ nhà Lý, Thái Tổ). Bản đồ vẽ mới; số lượt, quân số là số tạm.

## 1. Khung sử

| Năm | Sự kiện (Toàn thư) | Chương |
| :--- | :--- | :--- |
| 1005 | Lê Đại Hành mất; các con tranh ngôi 8 tháng. Đông Thành Vương thua chạy vào Cử Long. Trung Tông Long Việt lên ngôi 3 ngày thì bị Long Đĩnh giết; Điện tiền quân Lý Công Uẩn ôm xác mà khóc, Long Đĩnh cho làm Tứ sương quân phó chỉ huy sứ | 1 |
| 1005–1009 | Ngọa Triều Long Đĩnh tàn bạo; Lý Công Uẩn thăng tới Tả thân vệ điện tiền chỉ huy sứ | 2 |
| 1009 | Cây gạo ở hương Diên Uẩn, châu Cổ Pháp bị sét đánh, hiện bài sấm; sư Vạn Hạnh đoán họ Lý sẽ lên. Ngọa Triều ngầm tìm người họ Lý giết | 3 |
| 1009 | Ngọa Triều mất. Chi hậu Đào Cam Mộc khuyên Lý Công Uẩn; triều thần dìu ông lên chính điện, lập làm thiên tử | 4 |
| 1010 | Chiếu dời đô; tháng 7 dời từ Hoa Lư ra Đại La, rồng vàng hiện ở thuyền ngự, đổi tên thành Thăng Long | 5 |
| 1010 | Dựng điện Càn Nguyên, cung Thúy Hoa…; dựng kho tàng, đắp thành, đào hào | 6 |
| 1011 | Vua thân đem sáu quân đánh giặc Cử Long ở Ái Châu, bắt đầu sỏ | 7 |
| 1012 | Vua thân đánh Diễn Châu; khi về đến Vũng Biện gặp gió sấm, vua đốt hương khấn trời | 8 |
| 1013–1014 | Châu Vị Long làm phản, hùa theo người Man; Hà Án Tuấn trốn vào rừng. Năm 1014 tướng Man Dương Trường Huệ, Đoàn Kính Chí đem quân đóng ở bến Kim Hoa; Dực Thánh Vương đem quân phá | 9 |
| 1028 | Thái Tổ mất. Ba vương Đông Chinh, Dực Thánh, Vũ Đức phục binh trong cấm thành; Lê Phụng Hiểu chém Vũ Đức Vương ở cửa Quảng Phúc, hai vương kia chạy thoát | 10 |

## 2. Đội hình

| Nhân vật | Vào | Ra | Ghi chú |
| :--- | :--- | :--- | :--- |
| Lý Công Uẩn (Lord) | 1 | 9 | Đơn vị riêng `ly-cong-uan-p4` (`legacyOf: ly-cong-uan`). Thần thương tướng → Điện tiền chỉ huy sứ (sau Ch.2) → Lý Thái Tổ Hoàng đế (sau Ch.4). Ch.10 mở đầu bằng việc ông băng |
| Đào Cam Mộc | 2 | 9 | Chi hậu; người thuyết Lý Công Uẩn lên ngôi. Mất tháng giêng năm 1015 (Toàn thư), nên rời đội sau Ch.9 |
| Vạn Hạnh | 3 | 8 | Thiền sư chùa Lục Tổ, đoán sấm (Toàn thư). Theo quân đi đánh dẹp là **suy diễn** (năm 1009 ông đã ngoài 70) |
| Lê Phụng Hiểu | 4 | 10 | Người Băng Sơn, Ái Châu. Toàn thư chép Thái Tổ nghe danh dùng làm tướng, tới Vũ vệ tướng quân; năm 1028 chém Vũ Đức Vương. Gia nhập ở Ch.4 là **suy diễn** về thời điểm |
| Lý Nhân Nghĩa | 4 | 10 | Viên ngoại lang đi sứ Tống năm 1011; nội thị năm 1028 (Toàn thư). Ra trận là suy diễn |
| Lý Phật Mã | 10 | 10 | Thái tử, Khai Thiên Vương. **Lệch GDD:** GDD cho gia nhập ở Ch.7 (1011), nhưng ông sinh năm 1000 (lúc ấy 11 tuổi); trận đầu sử chép là năm 1020. Game chỉ cho ra trận ở Ch.10 |
| Lê Long Việt | 1 | 1 | Thái tử, cần bảo vệ; không chiến đấu giỏi |
| Dực Thánh Vương, Vũ Đức Vương | 9 | 9 | Khách mời phe ta (Toàn thư chép hai vương đánh Man năm 1014–1015). Ch.10 hai người đứng phía bên kia |
| Điện tiền quân (bộ, cung, kỵ), thủy quân | 1 | 10 | Không tên |

## 3. Các chương

| Ch | id | Mục tiêu chính | Cơ chế | Nhiệm vụ phụ |
| :--- | :--- | :--- | :--- | :--- |
| 1 | `p4-ch01` Loạn Bát Vương Hoa Lư (1005) | Giữ Thái tử Long Việt sống qua 9 lượt | Đứng vào ô then cửa thì đóng cổng bên (hai cổng), dồn địch vào hành lang giữa; lượt 6 thích khách vào điện (hư cấu, báo trước vụ ám sát) | Đẩy lui Đông Thành Vương |
| 2 | `p4-ch02` Trung Thần Giữa Triều Loạn | Đưa 3 trung thần bị giam ra khỏi ngục | Đêm, vùng canh báo động; đứng vào ổ khóa thì mở cửa buồng giam | Lấy *Danh Sách Trung Thần* (hư cấu) |
| 3 | `p4-ch03` Giải Mã Sấm Ký Cổ Pháp (1009) | Chạm 4 bia đá đúng thứ tự | Sương mù (tầm nhìn 3); chạm sai thứ tự thì quân Ngọa Triều đi tìm người họ Lý kéo tới | Xong trong 7 lượt |
| 4 | `p4-ch04` Đêm Lên Ngôi Hoa Lư (1009) | Khống chế 4 chốt canh, hạ không quá 2 lính canh | Đào Cam Mộc thuyết đội trưởng chốt (Đối thoại) thì cả chốt chịu theo | Thu phục Lê Phụng Hiểu |
| 5 | `p4-ch05` Hành Quân Dời Đô (1010) | Đưa 4 thuyền ngự tới bến Đại La | Ghềnh xoáy làm mất máu mỗi lượt; bãi cạn; cướp thủy (hư cấu) | Xong trong 12 lượt |
| 6 | `p4-ch06` Rồng Bay Trên Thành Đại La | Dựng 5 công trình trong 10 lượt | Đứng vào nền công trình là dựng; nước sông lên ở lượt 7, bãi thấp mất máu nếu chưa đắp thành đất | Đắp thành đất trước lượt 7 |
| 7 | `p4-ch07` Dẹp Loạn Cử Long (1011) | Bắt sống đầu sỏ Cử Long | Đá chắn đường (công trình, Lê Phụng Hiểu đánh mạnh hơn); 3 trại | Lê Phụng Hiểu hạ ít nhất 2 địch |
| 8 | `p4-ch08` Chinh Phạt Diễn Châu (1012) | Hạ đầu sỏ Diễn Châu | Nước sông đổi mỗi 2 lượt (bãi lội lúc nước ròng); 3 tù trưởng Đối thoại được; gió sấm ở Vũng Biện cuối trận | Giữ 3 làng không bị phá |
| 9 | `p4-ch09` Biên Giới Vị Long (1013–1014) | Hạ tướng Man Dương Trường Huệ | Hỏa công theo gió trên đồi cỏ khô; Hà Án Tuấn bỏ chạy vào rừng | Lấy *Ấn Tín Biên Ải* (hư cấu) |
| 10 | `p4-ch10` Loạn Tam Vương (1028) | Giữ Thái tử Phật Mã, hạ Vũ Đức Vương | Phục binh ba phủ trong cấm thành; Đông Chinh, Dực Thánh về 0 HP thì chạy thoát | Lê Phụng Hiểu tự tay hạ Vũ Đức Vương |

## 4. Ghi chú

- **Lệch GDD:** Ch.6 GDD ghi "đắp đê ngăn lũ sông Hồng". Đê đầu tiên sử chép là đê Cơ Xá năm 1108; năm 1010 Toàn thư chép "đắp thành, đào hào". Game đổi thành **đắp thành đất**, lũ là chi tiết game.
- **Lệch GDD:** Ch.4 GDD ghi "chốt gác ngoại thích". Toàn thư chép việc lên ngôi diễn ra êm: Lý Công Uẩn và Nguyễn Đê mỗi người đem 500 quân vào túc vệ, triều thần cùng tôn lập. Các chốt canh và trận đêm là **hư cấu**, nên mục tiêu là hạ ít người.
- **Lệch GDD:** Ch.7 bỏ nhiệm vụ "Lý Phật Mã hạ 2 tướng" (xem đội hình), thay bằng Lê Phụng Hiểu.
- Ch.8: GDD ghi "Đô Lương, vượt sông Lam, thu phục 3 tù trưởng". Toàn thư chỉ chép vua đánh Diễn Châu và trận gió sấm ở Vũng Biện; tù trưởng không định danh.
- Ch.9: Toàn thư chép thủ lĩnh Vị Long là Hà Án Tuấn (Cương mục chép Hà Trắc Tuấn). Năm 1013 ông trốn vào rừng, năm 1015 mới bị bắt; game để ông bỏ chạy.
- Ch.10: Lý Công Uẩn không có mặt (đã băng). Lê Phụng Hiểu, Lý Nhân Nghĩa theo đúng Toàn thư năm 1028.
- Kỹ năng Thiên Đô Chiếu của Lý Công Uẩn làm bản tạm (bớt Lương thảo cho đồng minh quanh ông); bản GDD (+2 Di chuyển toàn đội 1 lượt) ghi ở [combat-spec.md](../../implementation/combat-spec.md).
- **Bản đồ lớn (08/12/2026):** mọi chương 32×22, có rương và một chỗ khám phá mở bằng sự kiện `reached` kèm cảnh ngắn (hư cấu, ghi rõ trong lời thoại): Ch.1 kho vũ khí cấm quân (2 lính tự đánh), Ch.2 người phu chỉ chỗ tường ngục hở bên mương (vào thẳng hành lang buồng giam), Ch.3 chú tiểu chùa Cổ Pháp chỉ chỗ quân lùng bắt (lộ toàn bộ địch trong sương), Ch.4 lầu chuông thắp đèn (tầm nhìn đêm lên 6 ô), Ch.5 làng bờ bắc góp lương và 1 dân binh (thêm bãi cá sấu thứ ba), Ch.6 dân phu xóm chài, Ch.7 thợ săn mở lối mòn vượt núi, Ch.8 lái đò bắc cầu tre qua sông bất kể con nước, Ch.9 bản người Tày (+Sĩ khí, lương), Ch.10 lầu trống (địch −10 Sĩ khí). Ch.3 nới mốc: giới hạn 16 lượt, phụ 10 lượt, thành thạo 12 lượt (bốn bia cách xa hơn). Các mốc khác chưa chỉnh.
