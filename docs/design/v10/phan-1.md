# Phần 1 – Sóng Dậy Bạch Đằng Giang: đặc tả 10 chương

> Trạng thái: **đã làm trong code** (05/12/2026). Số lượt, quân số và chỉ số là số tạm, chưa cân bằng. Theo [gdd-10-phan.md](gdd-10-phan.md) Phần 1 và [cay-thang-cap.md](cay-thang-cap.md). Đối chiếu sử ở [history-notes/part-1-ngo.md](../history-notes/part-1-ngo.md). Bản đồ dùng lại bản đồ 12 chương cũ khi được (ghi ở cột "Bản đồ"); số lượt và quân số là số tạm.

## 1. Khung sử

| Năm | Sự kiện (Toàn thư) | Chương |
| :--- | :--- | :--- |
| 898 | Ngô Quyền sinh ở Đường Lâm | 1 (hư cấu: luyện binh thuở trẻ) |
| 930 | Nam Hán chiếm Giao Châu, bắt Khúc Thừa Mỹ | 2 |
| 931 | Dương Đình Nghệ đánh đuổi thứ sử Lý Tiến, đánh bại viện tướng Trần Bảo | 3 |
| 931–937 | Ngô Quyền làm nha tướng, lấy con gái Đình Nghệ, được giao giữ Ái Châu | 4 |
| 937 | Kiều Công Tiễn giết Dương Đình Nghệ, cầu cứu Nam Hán | 5 |
| 938 | Ngô Quyền đem quân giết Công Tiễn ở Đại La | 6 |
| 938 | Cắm cọc cửa sông Bạch Đằng; đánh tan quân Lưu Hoằng Tháo | 7, 8 |
| 939 | Xưng vương, đóng đô Cổ Loa | 9 |
| 944 | Ngô Quyền mất | 10 (hư cấu: trận biên viễn; kết phần bằng việc ông mất) |

## 2. Đội hình

| Nhân vật | Vào | Ra | Ghi chú |
| :--- | :--- | :--- | :--- |
| Ngô Quyền (Lord) | 1 | — | Bắt buộc ra trận mọi chương |
| Dương Tam Kha (Jagen) | 1 | 10 | Mạnh đầu phần, EXP thấp |
| Đinh Công Trứ (Cavalier) | 1 | — | Canto *Tập Kích* |
| Nỏ thủ Ái Châu (Archer) | 1 | — | Không định danh |
| Dương Như Ngọc (Cleric) | 4 | — | Truyền thuyết. Lệnh *An Dân* (hồi máu) |
| Dương Đình Nghệ | 3 | 3 | Khách (transient), EXP chuyển cho người nhận EXP phụ |
| Nguyễn Tất Tố (Corsair) | 6 | — | Truyền thuyết. Thu phục ở ngục phía Đông Ch.6 |

Nghĩa binh Ái Châu (không định danh) bù chỗ trống như hiện nay.

## 3. Các chương

| Ch | id | Bản đồ | Mục tiêu chính | Cơ chế | Nhiệm vụ phụ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `p1-ch01` Đường Lâm Luyện Binh | bản đồ mẫu 20×14 (06/12/2026, trước là 16×10) | Hạ hào trưởng (hư cấu, không định danh) trước hết lượt 11 | 3 ngả đường tới trang hào trưởng, mỗi ngả một loại vũ khí địch để làm quen tam giác Kiếm › Rìu › Thương: bắc qua khe đồi đá ong (giáo, cung), giữa qua cầu (đao), nam lội chỗ cạn của suối (kiếm) | Nhặt 2 rương ở 2 góc (`collect` thẻ `ruong`) |
| 2 | `p1-ch02` Đường Vào Ái Châu | mới (trận phi chiến đấu, 08/12/2026) | Đưa Ngô Quyền và người Đường Lâm qua rừng tới trại Ái Châu | thú hoang; xem [tran-phi-chien.md](tran-phi-chien.md) |  |
| 3 | `p1-ch03` Hào Kiệt Hội Tụ | cũ Ch.2 (16×12) | Ngô Quyền tới vùng tập kết phía Nam | Lính tuần Nam Hán canh vùng (`guardArea`); bước vào vùng canh thì cả đồn bị đánh thức (sự kiện `reach` → `set-behavior`) | Cứu 3 dân làng: đứng kề người bị trói (`collect` thẻ `dan`) |
| 4 | `p1-ch04` Giải Phóng Đại La (931) | cũ Ch.4 (18×12) | Hạ Trần Bảo | Chiếm 2 tháp canh (`reach-tile`) mở cổng thành (`set-tiles`). Lý Tiến chạy trốn (`flee`) khi cổng mở. Dương Đình Nghệ là khách | Không đơn vị nào gục |
| 5 | `p1-ch05` Trấn Giữ Ái Châu | cũ Ch.7 (20×12) | Thu phục 3 tù trưởng (hư cấu) trong 12 lượt | Lệnh **Đối thoại** mới: Ngô Quyền đứng kề tù trưởng thì tù trưởng và quân theo về phe ta. Toán cướp đánh 3 làng | Giữ 3 làng (công trình) không bị phá |
| 6 | `p1-ch06` Mật Thám Thành Đại La | cũ Ch.3 (18×10) | Lấy Mật Thư rồi đưa người cầm thư ra vùng thoát | Đêm (`vision`), chỉ 3 người ra trận; lính gác canh vùng | Nhặt Chìa Khóa Kho Vũ Khí (thưởng vũ khí) |
| 7 | `p1-ch07` Diệt Trừ Nội Phản (938) | cũ Ch.4 (18×12) | Hạ Kiều Công Tiễn trước lượt 10 | Viện binh Nam Hán tới bến từ lượt 6; ngục phía Đông canh bởi cai ngục | Mở ngục, thu phục Nguyễn Tất Tố (Đối thoại hoặc tới ô ngục) |
| 8 | `p1-ch08` Khảo Sát Bạch Đằng | cũ Ch.5 (18×10) | Cắm đủ 6 hàng cọc | Như cũ: thủy quân đứng ở ô cọc lúc nước rút để cắm; quân tuần Nam Hán quấy | Xong trong 7 lượt |
| 9 | `p1-ch09` Quyết Chiến Bạch Đằng | cũ Ch.6 (18×10) | Hạ Lưu Hoằng Tháo | Thủy triều: lượt 1–4 triều lên nhử địch qua bãi cọc, lượt 5–8 triều rút cọc nhô khóa thuyền | Đánh chìm cả 10 thuyền hộ tống |
| 10 | `p1-ch10` Dựng Đô Cổ Loa | cũ Ch.8 (18×12) | Giữ 4 công trình trong 10 lượt | Cầu treo: đứng ở ô tời thì hạ/nâng cầu (`set-tiles`) chặn đường địch. Trận tập kích là hư cấu | 4 công trình còn trên 50% HP |
| 11 | `p1-ch11` Giữ Yên Bờ Cõi | cũ Ch.7 (20×12) có sương mù | Hạ thủ lĩnh phản loạn biên viễn (hư cấu) | Núi, suối, sương mù (`vision`) | Ngô Quyền tự tay hạ thủ lĩnh |

**Bản đồ lớn (07/12/2026):** Ch.1–7, 9, 10 là 32×22, Ch.8 (Bạch Đằng) là 40×28. Mỗi chương có một lối khám phá mở bằng sự kiện `reached` → `set-tiles` kèm cảnh ngắn (hư cấu, ghi rõ trong lời thoại): Ch.1 lối mòn xóm Mía, Ch.2 hầm đá thợ săn, Ch.3 cống ngầm tường nam, Ch.4 giữ nguyên bố cục mẫu (thêm xóm, rương thầy mo), Ch.5 thang dây tường bắc + kho vũ khí mở bằng chìa, Ch.6 cống nước nam mở khi cứu Nguyễn Tất Tố, Ch.7 dải cát ngầm, Ch.8 chòi canh núi đền (+Sĩ khí), Ch.9 Giếng Ngọc (truyền thuyết) mở hầm có hòm, thêm tời cổng nam, Ch.10 cầu dây + khe sau thung lũng. Các mốc "xong trong N lượt" chưa chỉnh theo bản đồ mới (làm cùng cân bằng).

Sau Ch.10: cảnh kết Ngô Quyền mất năm 944, di chúc gửi Dương Tam Kha (dẫn sang Phần 2).

## 4. Ghi chú khi làm

- Ch.1: chỉ Ngô Quyền và hương binh Đường Lâm (Tam Kha, Công Trứ là người của Dương Đình Nghệ nên gặp từ Ch.2). Nỏ thủ Ái Châu vào từ Ch.2.
- Ch.3: Lý Tiến về 0 HP thì tháo chạy, không chết (sử chép ông chạy về nước).
- Ch.5: vùng thoát ở góc tây bắc, xa chỗ xuất phát.
- Ch.9: nhiệm vụ phụ "trên 50% độ bền" làm tạm thành "không mất tháp nào" (chưa có điều kiện theo % HP công trình).
- Ch.9–12 cũ cất ở [luu-tru-phan-1-cu.md](luu-tru-phan-1-cu.md).

## 5. Việc code (đã làm)

- Lệnh **Đối thoại** (`{ kind: "talk", targetId }`): chương khai báo cặp được nói chuyện (`talks: [{ by, target, scene?, effect }]`). Hiệu quả mặc định: mục tiêu (và nhóm theo `tag`) đổi sang phe ta, tăng bộ đếm `talk:<target>`.
- Lệnh **An Dân** (`{ kind: "skill", skill: "heal", targetId }`): hồi HP cho đồng minh kề bên, theo hằng số trong `constants.json`.
- Đơn vị mới: Nỏ thủ Ái Châu, Dương Như Ngọc, Nguyễn Tất Tố, Dương Đình Nghệ; địch: hào trưởng, lính tuần Nam Hán, Lý Tiến, Trần Bảo, tù trưởng, cai ngục, Lưu Hoằng Tháo (đã có), thủ lĩnh biên viễn.
- Bỏ Ch.9–12 cũ (loạn nhà Ngô) khỏi Phần 1; nội dung ấy thuộc phần mở đầu của Phần 2 theo GDD 10 phần. Bản lưu cũ: id `p1-ch10`…`p1-ch13` cũ không còn khớp, chỉ giữ là đã thắng.
- Binh chủng Phần 1 theo bảng Phần 1 của [cay-thang-cap.md](cay-thang-cap.md).
