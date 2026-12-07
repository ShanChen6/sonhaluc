# Phần 7 – Hoàng Hôn Triều Trần: đặc tả 10 chương

> Trạng thái: **đã làm trong code** (06/12/2026). Theo [gdd-10-phan.md](gdd-10-phan.md) Phần 7 và [cay-thang-cap.md](cay-thang-cap.md). Đối chiếu sử ở [history-notes/part-5-ho.md](../history-notes/part-5-ho.md#phần-7-thiết-kế-10-phần-trần-khát-chân-13771399) (Toàn thư, Kỷ nhà Trần). Bản đồ vẽ mới; số lượt, quân số là số tạm.

## 1. Khung sử

| Năm | Sự kiện | Nguồn | Chương |
| :--- | :--- | :--- | :--- |
| 1377 | Duệ Tông tử trận ở Đồ Bàn; quân Chiêm kéo ra cướp | Toàn thư | 1 |
| 1378 | Quân Chiêm theo sông Đại Hoàng vào kinh thành | Toàn thư | 2 |
| 1380 | Chiêm xúi người Tân Bình, Thuận Hóa cướp Nghệ An, Diễn Châu (vây thành: hư cấu) | Toàn thư | 3 |
| 1389 | Trần Khát Chân đến Hoàng Giang, lui về giữ sông Hải Triều | Toàn thư | 4 |
| 1390 | Ba Lậu Kê trốn sang, chỉ thuyền sơn xanh | Toàn thư | 5 |
| 1390 | Hải Triều: các cây súng cùng bắn, Chế Bồng Nga chết | Toàn thư | 6 |
| 1389–1390 | Nguyễn Kỵ (Lỗ Vương) ở Nông Cống (trận dẹp: suy diễn) | Toàn thư | 7 |
| 1397 | Xây thành An Tôn (Tây Đô) (cuộc đưa Nguyên Hãn đi: hư cấu) | Toàn thư | 8 |
| 1399 | Trần Hãng, Trần Khát Chân mưu giết Quý Ly (đưa thư: hư cấu) | Toàn thư | 9 |
| 1399 | Hội thề Đốn Sơn; Khát Chân ngăn Tổ Thu, Ngưu Tất; hơn 370 người bị giết | Toàn thư | 10 |

## 2. Đội hình

| Nhân vật | Chương | Ghi chú |
| :--- | :--- | :--- |
| Trần Khát Chân (Lord) | 1–10 | Kiếm sĩ → Long Tiệp thượng tướng quân (sau Ch.6; Toàn thư: phong năm 1390) → Bình Chiêm đại tướng (*Thiên Mệnh Ấn*). Hỏa Lôi Xung Thiên, Khí Tiết Đốn Sơn. Trước năm 1389 là **suy diễn** |
| Phạm Ngưu Tất, Phạm Tổ Thu | 4–10 | Song Vệ. Có trong Toàn thư ở Đốn Sơn 1399 (Tổ Thu là cháu Phạm Khả Vĩnh); các trận trước là **suy diễn** |
| Hồ Nguyên Trừng | 5, 6, 7 | Công thành sư (lớp mới), hỏa pháo. Ở Hải Triều, Nông Cống là **hư cấu**; rời đội sau Ch.7 (năm 1399 ông làm Tư đồ, phía cha) |
| Hà Đức Lân | 3–7, 9, 10 | Quan Hành khiển; Điều Lương (hồi HP). Theo Khát Chân từ 1380 là **suy diễn** |
| Lương Nguyên Bưu | 3–10 | Quan Hành khiển, người Tuyên Quang; Trinh Sát Đêm. Vai trinh sát là **suy diễn** |
| Khách mời | 5, 6, 8, 10 | Ba Lậu Kê (cần bảo vệ); Trần Nguyên Hãn thiếu thời (cần bảo vệ, **hư cấu**; id `tran-nguyen-han-p7`, `legacyOf: tran-nguyen-han` cho Phần 8) |
| Quân không tên | — | Cấm quân, cung thủ, kỵ binh, thủy quân Long Tiệp, hỏa khí thủ (từ Ch.5), thuyền hỏa súng, dân binh |

Vũ khí mới: Hỏa súng (`firearm`, tầm 1–2), Hỏa pháo (`siege`, tầm 2–3). Lớp mới: Long Tiệp thượng tướng quân, Bình Chiêm đại tướng, Công thành sư → Thần cơ pháo thủ, Hỏa khí thủ → Thần cơ xạ thủ / Pháo binh công thành.

## 3. Các chương

| Ch | id | Mục tiêu chính | Cơ chế | Nhiệm vụ phụ |
| :--- | :--- | :--- | :--- | :--- |
| 1 | `p7-ch01` Biên Thùy Dậy Sóng (1377) | Cầm cự 7 lượt | Từ lượt 3 có toán đi đốt làng; lượt 5 tướng Chiêm và voi | Bảo vệ 3 làng |
| 2 | `p7-ch02` Thăng Long Rực Lửa (1378) | Giữ Hoàng thành hết lượt 9 | Thuyền lửa áp được bến cổng thì người đứng ở cổng, bến ấy mất 5 HP | Diệt 3 thuyền lửa |
| 3 | `p7-ch03` Giải Vây Nghệ An (1380) | Hạ tướng Chiêm vây thành | Rừng hai bên là đường mòn đánh vòng; voi giữ hai góc | Hà Đức Lân, Lương Nguyên Bưu không gục |
| 4 | `p7-ch04` Phòng Tuyến Hoàng Giang (1389) | Cầm cự 8 lượt | Chế Bồng Nga áp đảo (0 HP thì lui); bước lên cống đê thì ruộng giữa thành đầm lầy, voi đi chậm | Không thuyền Long Tiệp nào gục |
| 5 | `p7-ch05` Trinh Sát Bến Hải Triều (1390) | Đưa Ba Lậu Kê về doanh ta | Đêm (tầm nhìn 4); lính gác chỉ đánh khi bị chạm; lượt 4 doanh Chiêm biết và đổ ra | Bắt sống tiểu tướng Chiêm (hư cấu) |
| 6 | `p7-ch06` Đại Chiến Sông Hải Triều (1390) | Hạ thuyền sơn xanh của Chế Bồng Nga | Sương (tầm nhìn 4); Ba Lậu Kê lên gò giữa đê thì thuyền xanh luôn hiện; hỏa khí bắn từ bờ | Hạ Chế Bồng Nga trước lượt 10 |
| 7 | `p7-ch07` Dẹp Loạn Nông Cống (1390) | Hạ Nguyễn Kỵ (Lỗ Vương) | Đồn núi; Thần Cơ Pháo phá đồn mạnh | Không mất đơn vị nào |
| 8 | `p7-ch08` Đá Cho Thành Tây Đô (1397) | mới (trận phi chiến đấu, 08/12/2026) | Lấy đủ 5 khối đá ở các mỏ | thú hoang; xem [tran-phi-chien.md](tran-phi-chien.md) |
| 9 | `p7-ch09` Sóng Ngầm Tây Đô (1397) | Đưa cậu bé Trần Nguyên Hãn ra bìa rừng | Đêm (tầm nhìn 3); vùng đuốc quanh lính tuần, bước vào là báo động | Không bị phát hiện |
| 10 | `p7-ch10` Mật Mưu Đốn Sơn (1399) | Ba mật sứ tới đúng ba phủ | Đêm; hai vùng đèn; lượt 3 đổi gác, hai chốt giữa bỏ trống tới lượt 5 | Lấy Danh Sách Thanh Trừng (hư cấu) |
| 11 | `p7-ch11` Hội Thề Đốn Sơn (1399) | Đưa Trần Nguyên Hãn xuống bến sông | Cấm vệ kéo tới mọi phía mỗi 2 lượt; kết chương đúng sử (Khát Chân bị bắt, bị giết) | Hạ tướng cấm vệ (hư cấu) |

## 4. Ghi chú

- **Lệch GDD:** Ch.3 GDD ghi năm 1388; Toàn thư không chép vây Nghệ An năm ấy, nên game đặt năm 1380 (có chép cướp Nghệ An, Diễn Châu) và ghi trận vây là hư cấu.
- **Lệch GDD:** Ch.4 GDD cho hộ tống Thượng hoàng rút lui; Toàn thư chép Thượng hoàng sai Khát Chân đi, không ra trận, nên game đổi thành rút quân Long Tiệp về Hải Triều. "Dùng đê khóa chân voi" làm bằng cống đê làm ngập ruộng.
- **Lệch GDD:** Ch.5 GDD lấy "bắt sống tiểu tướng Chiêm" làm mục tiêu; Toàn thư chép Ba Lậu Kê tự trốn sang, nên mục tiêu chính là đón ông, việc bắt tiểu tướng thành nhiệm vụ phụ (hư cấu).
- **Lệch GDD:** Ch.6 GDD tả "100 chiến thuyền giống hệt nhau"; game làm bằng sương mù và lệnh chỉ thuyền của Ba Lậu Kê.
- **Lệch GDD:** Ch.7 GDD ghi "Phạm Sư Ôn ở Nông Cống 1391"; Toàn thư chép Phạm Sư Ôn nổi ở Quốc Oai tháng 12 năm 1389 và bị Hoàng Phụng Thế dẹp. Game đổi thành Nguyễn Kỵ (Lỗ Vương, Nông Cống, 1389), trận dẹp năm 1390 là suy diễn.
- **Lệch GDD:** Ch.9 GDD ghi "đầu 1399"; Toàn thư chép các việc năm ấy sau tháng 4, nên game ghi mùa hạ 1399.
- GDD cho Hà Đức Lân, Lương Nguyên Bưu là "mưu sĩ và trinh sát"; Toàn thư chép hai ông là quan Hành khiển. Game giữ vai trong trận nhưng ghi rõ là suy diễn.
- Kỹ năng: Hỏa Lôi Xung Thiên (đánh xong mà còn đứng thì mọi địch sát bốn phía mục tiêu mất 2 HP, còn ít nhất 1), Khí Tiết Đốn Sơn (nửa HP trở xuống: +2 sát thương, −2 sát thương nhận), Song Vệ (Ngưu Tất hoặc Tổ Thu đứng kề thì Khát Chân nhận ít hơn 2), Thần Cơ Pháo (+3 vào công trình, thuyền lớn). Hà Đức Lân dùng lệnh hồi HP chung (`an-dan`), Lương Nguyên Bưu dùng tầm nhìn đêm chung (`sam-ky`). Xem [combat-spec.md](../../implementation/combat-spec.md).
- Chuyện Khát Chân gào ba tiếng ở Đốn Sơn là truyền thuyết (Toàn thư chép "người đời truyền"); game chỉ nhắc trong ghi chú, không dựng cảnh.
- **Bản đồ lớn (08/12/2026):** mọi chương (trừ Ch.8 đã làm riêng) 32×22. Mỗi chương có rương và một chỗ khám phá mở bằng sự kiện `reached` kèm cảnh ngắn (hư cấu, ghi rõ trong lời thoại): Ch.1 đồn biên (2 lính già ra giữ làng), Ch.2 xưởng thuyền (2 chiến thuyền), Ch.3 làng thợ săn (2 dân binh, +lương), Ch.4 làng đê (+lương, Sĩ khí; ô cống dời sang phía đông, gần quân ta), Ch.5 làng chài (tầm nhìn đêm lên 6), Ch.6 kho hỏa dược bờ đông (1 hỏa khí thủ), Ch.7 lều tiều phu mở lối mòn lên vách đá sau đồn đông (chân núi giờ là vách đá, chỉ ba lối dốc), Ch.9 cống ngầm cạnh giếng trong thành Tây Đô (giới hạn 12, mốc thành thạo nới thành 10 lượt), Ch.10 chùa nhỏ (lộ toàn bộ lính gác), Ch.11 gia nhân giữ đồn núi phía đông (2 dân binh). Ch.2: bến cổng thành nay là nước cạn để thuyền lửa áp được (trước là ô đất, thuyền không tới được). Các mốc khác chưa chỉnh.
