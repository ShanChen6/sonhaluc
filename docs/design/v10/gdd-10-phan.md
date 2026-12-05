# TÀI LIỆU THIẾT KẾ GAME (GDD) – SỬ THI CHIẾN THUẬT VIỆT NAM (PHONG CÁCH FIRE EMBLEM)

> **Nguồn sự thật cho phần, chương và nhân vật** từ 05/12/2026 (Shan gửi, thay cấu trúc 8 phần). Shan chốt: giữ khung 10 phần và tên chương, **sửa chỗ sai thời**, **ghi nhãn truyền thuyết/hư cấu** ([ra-soat.md](ra-soat.md)). Dòng có dấu ✎ là chỗ đã sửa so với bản Shan gửi. Nhãn *(vai trò: Jagen, Cain…)* chỉ là tên kiểu nhân vật trong thiết kế, không xuất hiện trong game. Công thức chiến đấu, tài nguyên và nhiệm vụ 4 tầng vẫn theo mục 2–3 của [GDD cũ](../game-design-document.md). Mười phần là **chiến dịch độc lập**, chơi theo thứ tự nào cũng được; giữa các phần chỉ có **Di sản gián tiếp** ([di-san.md](di-san.md)).

## TỔNG QUAN DỰ ÁN
* **Thể loại:** Chiến thuật theo lượt trên lưới ô vuông kết hợp Giải đố bản đồ (Tactical SRPG / Puzzle).
* **Cảm hứng gameplay:** Dòng game *Fire Emblem (Mộc Đế / Hỏa Ấn)*.
* **Phạm vi lịch sử:** 10 Phần chiến dịch xuyên suốt từ buổi đầu giành độc lập (Ngô Quyền – 931) đến đỉnh cao võ công cuối thế kỷ XVIII (Quang Trung – 1789), tổng cộng **109 Chương chính + 1 Chương Ngoại truyện**.

---

## DANH SÁCH 10 PHẦN CHIẾN DỊCH (ĐÃ ĐẶT LẠI TÊN SỬ THI)

1. **Phần 1: Sóng Dậy Bạch Đằng Giang** – *Ngô Quyền (931 – 944)* | 10 Chương
2. **Phần 2: Cờ Lau Dựng Đế Nghiệp** – *Đinh Bộ Lĩnh (950 – 979)* | 11 Chương
3. **Phần 3: Phá Tống Bình Chiêm** – *Lê Hoàn (979 – 1005)* | 11 Chương
4. **Phần 4: Chiếu Dời Đô Khai Sáng** – *Lý Công Uẩn (1005 – 1028)* | 10 Chương
5. **Phần 5: Nam Quốc Sơn Hà** – *Lý Thường Kiệt (1069 – 1077)* | 10 Chương
6. **Phần 6: Hào Khí Đông A** – *Trần Hưng Đạo (1257 – 1288)* | 14 Chương (+ Ngoại truyện *Huyền Trân Công Chúa*)
7. **Phần 7: Hoàng Hôn Triều Trần** – *Trần Khát Chân (1377 – 1399)* | 10 Chương
8. **Phần 8: Bình Ngô Đại Cáo** – *Lê Lợi & Nguyễn Trãi (1416 – 1428)* | 12 Chương
9. **Phần 9: Trường Lũy Trấn Nam** – *Đào Duy Từ (1625 – 1660)* | 10 Chương
10. **Phần 10: Áo Vải Cờ Đào** – *Quang Trung – Nguyễn Huệ (1771 – 1789)* | 12 Chương

---

## CƠ CHẾ CỐT LÕI & HỆ THỐNG THĂNG CẤP (CORE MECHANICS & CLASS PROMOTION)

### 1. Tam Giác Khắc Chế Vũ Khí & Binh Chủng Thuần Việt
* **Kiếm / Đao (Bộ binh nhẹ, Kiếm khách):** Tốc độ cao, né tránh tốt -> Khắc chế **Rìu / Chùy**.
* **Rìu / Chùy (Sơn tặc, Dũng sĩ miền núi):** Sát thương vật lý lớn, phá giáp tốt -> Khắc chế **Thương / Giáo**.
* **Thương / Giáo (Cấm quân, Kỵ binh nhẹ):** Tầm đánh ổn định, phòng thủ vững -> Khắc chế **Kiếm / Đao**.
* **Hệ thống Đặc chủng:**
  * *Cung thủ / Nỏ thần (Nỏ liên châu):* Tầm xa 2–4 ô, khắc chế đơn vị cơ động cao.
  * *Thủy quân / Thuyền chiến:* Di chuyển linh hoạt trên sông/biển.
  * *Tượng binh (Voi chiến):* Máu và giáp cực cao, kỹ năng húc đẩy lùi kẻ địch 2 ô, sợ hỏa công.
  * *Quân sư / Thiền sư:* Dùng Hỏa công, Nghi binh, Tâm công và Trị thương.
  * *Hỏa khí / Pháo binh (Từ Phần 7 – 10):* Súng thần cơ, hỏa hổ, đại bác bắn xuyên giáp và sát thương diện rộng.

### 2. Hệ Thống Thăng Cấp Nhân Vật (Class Promotion)
* **Thăng cấp Theo Cốt Truyện (Story Promotion):** Dành riêng cho Nhân vật chính (Lord) tại các bước ngoặt lịch sử trọng đại (tự động lột xác ngoại hình, vũ khí và kỹ năng tối thượng).
* **Thăng cấp Tự Do Bằng Ấn Tín (Item Promotion):** Dành cho dàn tướng phụ khi đạt từ Cấp 10 đến Cấp 20 (sử dụng *Binh Phù / Sắc Phong*), cho phép chọn **1 trong 2 nhánh phát triển**:

| Binh chủng Cơ bản (Cấp 1–20) | Nhánh 1 (Thiên về Công Phá / Cơ Động) | Nhánh 2 (Thiên về Phòng Thủ / Giải Đố) |
| :--- | :--- | :--- |
| **Kiếm Khách / Bộ Binh Nhẹ** | **Kiếm Thánh (Swordmaster):** Chí mạng cao, đánh liên hoàn 2 lần. | **Đại Tướng Quân (Hero):** Cân bằng công thủ, dùng thêm Đao/Rìu. |
| **Thương Binh / Cấm Quân** | **Tiên Phong Kỵ Binh (Paladin):** Cưỡi ngựa, di chuyển 8 ô, có *Tập kích (Canto)*. | **Hộ Vệ Thép (General):** Giáp cực dày, kỹ năng đỡ đòn cho đồng minh. |
| **Xạ Thủ / Cung Thủ** | **Kỵ Xạ Thần Tốc (Bow Knight):** Cưỡi ngựa bắn cung, bắn xong rút lui. | **Thần Nỏ Thủ (Sniper):** Tầm bắn 2–4 ô, bắn xuyên giáp và khóa chân địch. |
| **Sơn Tặc / Dũng Sĩ** | **Cuồng Chiến Sĩ (Berserker):** Sát thương cực đại, vượt rừng núi không tốn bước. | **Tượng Binh Thống Lĩnh:** Cưỡi voi chiến, húc văng đội hình địch. |
| **Thủy Binh / Biệt Kích** | **Thủy Quân Đô Đốc (Admiral):** Tăng sức mạnh toàn quân trên sông/biển. | **Thủy Quỷ Biệt Kích (Assassin):** Tàng hình dưới nước, đục thuyền địch. |
| **Mưu Sĩ / Thiền Sư** | **Đại Quân Sư (Grand Tactician):** Tăng tầm mưu lược (Hỏa công, Tâm công). | **Quốc Sư (Sage/Bishop):** Hồi máu diện rộng, giải hiệu ứng, mở sương mù. |
| **Hỏa Khí Thủ (Phần 7–10)** | **Thần Cơ Xạ Thủ (Gunner):** Di chuyển linh hoạt, bắn xuyên giáp. | **Pháo Binh Công Thành (Artillery):** Tầm bắn 3–6 ô, sát thương diện rộng. |

---

# CHI TIẾT 10 PHẦN CHIẾN DỊCH

---

## PHẦN 1: SÓNG DẬY BẠCH ĐẰNG GIANG – NGÔ QUYỀN (931 – 944) | 10 CHƯƠNG

### I. Nhân Vật Chủ Chốt
1. **Ngô Quyền (Lord):** *Tướng Quân* -> *Ngô Vương*. Vũ khí: Kiếm / Thương. Kỹ năng: *Hào Khí Đường Lâm* (+15% đánh trúng/né tránh đồng minh xung quanh), *Định Giang Sơn* (đẩy lùi địch 1 ô và khóa di chuyển).
2. **Dương Tam Kha (Jagen):** *Hộ Vệ Nặng*. Vũ khí: Đại Đao / Rìu. Chỉ số cao đầu game, rời đội cuối Phần 1.
3. **Đinh Công Trứ (Cavalier):** *Kỵ Binh Nhẹ*. Vũ khí: Thương. Kỹ năng: *Tập Kích (Canto)* (di chuyển tiếp sau khi đánh).
4. ✎ **Nỏ thủ Ái Châu (Archer, không định danh):** *Xạ Thủ Nỏ*. Vũ khí: Cung / Nỏ. Kỹ năng: *Bắn Tỉa* (+25% chí mạng khi đứng yên). *(Bản gửi ghi Kiều Công Hãn; ông là sứ quân thập niên 960, không có ghi chép theo Ngô Quyền.)*
5. **Dương Như Ngọc (Cleric/Tactician):** *Mưu Sĩ / Y Sư*. Kỹ năng: *An Dân* (hồi máu), *Mưu Lược* (cho đồng minh đi thêm 1 lượt). ✎ *(Truyền thống: Toàn thư chỉ chép Ngô Quyền lấy con gái Dương Đình Nghệ; tên và việc ra trận theo truyền thống, ghi là truyền thuyết.)*
6. **Nguyễn Tất Tố (Corsair – Gia nhập Chương 6):** *Thủy Quân Đô Đốc*. Miễn nhiễm địa hình nước và bẫy cọc ngầm. ✎ *(Theo thần tích, truyền thống địa phương; Toàn thư không chép. Ghi là truyền thuyết.)*

### II. Danh Sách 10 Chương
| Chương | Tên màn chơi | Mục tiêu chính | Cơ chế Giải đố & Chiến thuật | Nhiệm vụ phụ |
| :--- | :--- | :--- | :--- | :--- |
| **1** | **Đường Lâm Luyện Binh** | Hạ hào trưởng địa phương trong 8 lượt. | Làm quen Tam giác vũ khí trên 3 ngả đường. | Mở 2 rương báu góc bản đồ. |
| **2** | **Hào Kiệt Hội Tụ** | Hộ tống Ngô Quyền đến điểm tập kết phía Nam. | Giải đố Ẩn nấp (Stealth), tránh vùng tầm nhìn lính tuần tra Nam Hán. | Giải cứu 3 dân làng bị bắt giữ. |
| **3** | **Giải Phóng Đại La (931)** | ✎ Phá cổng thành, đuổi thứ sử Lý Tiến và hạ viện tướng Nam Hán Trần Bảo. | Công thành đa hướng: chiếm tháp canh mở cơ quan cổng thành. ✎ Dương Đình Nghệ cầm quân, Ngô Quyền là nha tướng dưới quyền. | Không để đồng minh nào bị hạ gục. |
| **4** | **Trấn Giữ Ái Châu** | Thu phục 3 tù trưởng địa phương trong 12 lượt. | Chia quân bảo vệ 3 hướng và dùng Ngô Quyền *Đối thoại* chiêu hàng. ✎ *(Hư cấu: tù trưởng không định danh.)* | Giữ 3 ngôi làng không bị đốt phá. |
| **5** | **Mật Thám Thành Đại La** | Lấy *Mật Thư* của Kiều Công Tiễn và thoát ra. | Giải đố Mê cung & Sương mù (Fog of War) chỉ với 3 nhân vật. ✎ *(Hư cấu: Toàn thư chép Công Tiễn cầu cứu Nam Hán, không chép mật thư.)* | Trộm *Chìa Khóa Kho Vũ Khí*. |
| **6** | **Diệt Trừ Nội Phản (938)** | Tiêu diệt Kiều Công Tiễn trước lượt 10. | Chạy đua thời gian trước khi viện binh Nam Hán cập bến. | Thu phục **Nguyễn Tất Tố** ở ngục phía Đông. |
| **7** | **Khảo Sát Bạch Đằng** | Cắm đủ 6 hàng cọc gỗ vào vị trí hiểm yếu. | Giải đố thuần túy: tính luồng nước chảy xiết và con nước cắm cọc. | Hoàn thành trong vòng 7 lượt. |
| **8** | **Quyết Chiến Bạch Đằng** | Tiêu diệt chủ tướng Lưu Hoằng Tháo. | **Cơ chế Thủy triều:** Lượt 1–4 nhử địch qua bãi cọc lúc triều lên; Lượt 5–8 triều rút cọc nhô lên khóa chân thuyền địch để tổng phản công. | Đánh chìm toàn bộ 10 thuyền hộ tống. |
| **9** | **Dựng Đô Cổ Loa** | Bảo vệ 4 công trình kiến trúc trong 10 lượt. | Phòng thủ thành ốc Cổ Loa, điều khiển cầu treo nâng/hạ chặn địch. ✎ *(Năm 939 Ngô Quyền xưng vương, đóng đô Cổ Loa; trận tập kích là hư cấu.)* | Giữ 4 công trình trên 50% độ bền. |
| **10** | **Giữ Yên Bờ Cõi** | Hạ thủ lĩnh phản loạn biên viễn. | Màn tổng hợp địa hình núi cao, sông suối và sương mù. ✎ *(Hư cấu: Toàn thư không chép trận nào năm 939–944; kết phần bằng việc Ngô Quyền mất năm 944.)* | Ngô Quyền trực tiếp kết liễu tướng địch. |

---

## PHẦN 2: CỜ LAU DỰNG ĐẾ NGHIỆP – ĐINH BỘ LĨNH (950 – 979) | 11 CHƯƠNG

### I. Nhân Vật Chủ Chốt
1. **Đinh Bộ Lĩnh (Lord):** *Thiếu Niên Anh Hùng* -> *Vạn Thắng Vương* -> *Đinh Tiên Hoàng*. Kỹ năng: *Chiêu Hiền Đãi Sĩ* (thuyết phục sứ quân dưới 50% HP quy hàng).
2. **Đinh Điền (Cain):** *Kiếm Khách*. Tốc độ và chí mạng cao, kỹ năng *Liên Hoàn Trảm*.
3. **Nguyễn Bặc (Abel):** *Trọng Giáp*. Phòng thủ cực cao, kỹ năng *Bức Tường Sắt* (gánh 50% sát thương cho đồng minh cạnh bên).
4. **Lưu Cơ (Tactician):** *Mưu Sĩ* ✎ *(Toàn thư chép ông làm Đô hộ phủ sĩ sư năm 971; vai mưu sĩ là suy diễn)*. Kỹ năng *Bày Binh Bố Trận* (đặt chướng ngại vật hoặc phá bẫy địch).
5. **Trịnh Tú (Assassin):** *Trinh Sát*. Kỹ năng *Ẩn Thân* trong rừng/núi đá, mở khóa rương/cổng.
6. **Phạm Bạch Hổ (Recruit – Chương 4):** *Mãnh Tướng Kỵ Binh*. Kỹ năng *Mãnh Hổ Hạ Sơn*.
7. **Lê Hoàn (Mid-game Powerhouse – Chương 8):** *Thập Đạo Tướng Quân*. ✎ Sang Phần 3 bắt đầu lại từ mức cân bằng của Phần 3; chỉ nhận Di sản nhân vật ([di-san.md](di-san.md)).

### II. Danh Sách 11 Chương
| Chương | Tên màn chơi | Mục tiêu chính | Cơ chế Giải đố & Chiến thuật | Nhiệm vụ phụ |
| :--- | :--- | :--- | :--- | :--- |
| **1** | **Trận Giả Cờ Lau** | Thắng đội cờ lau làng bên trong 7 lượt. | Làm quen đội hình phối hợp và đặt bẫy cỏ khô. | Không thành viên nào bị hạ gục. |
| **2** | **Thoát Vòng Vây Người Chú** | Đưa Đinh Bộ Lĩnh đến hang động phía Bắc. | Giải đố địa hình đá vôi Hoa Lư, đánh sập đá lở chặn truy binh Đinh Thúc Dự. ✎ *(Toàn thư không chép tên người chú; tên Đinh Thúc Dự theo truyền thống dân gian. Chuyện rồng vàng hộ vệ là truyền thuyết.)* | Nhặt *Thanh Gươm Gia Truyền*. |
| **3** | **Vượt Biển Sang Bố Hải Khấu** | Hộ tống Đinh Liễn đến trại Trần Lãm. | Giải đố hướng gió đổi chiều trên biển và né đá ngầm. | Đánh chìm thuyền trùm hải tặc. |
| **4** | **Thu Phục Đằng Châu** | Hạ gục hoặc thu phục **Phạm Bạch Hổ**. | Đốt kho lương dụ Phạm Bạch Hổ rời thành, đánh dưới 50% HP rồi thuyết phục. | **Thu phục Phạm Bạch Hổ**. |
| **5** | **Mê Cung Đỗ Động Giang** | Tiêu diệt sứ quân Đỗ Cảnh Thạc. | Phá hủy 3 trạm tiếp tế lương thực trước khi công phá thành chính. | Mở 3 rương báu trong thành. |
| **6** | **Kế Sách "Hòa Thân"** | Thuyết phục Ngô Nhật Khánh & Ngô Xương Xí trong 10 lượt. | Giải đố ngoại giao: không được giết quá 3 lính của họ để giữ thiện cảm. | Giải cứu sứ giả của Ngô Xương Xí. |
| **7** | **Huyết Chiến Tây Phù Liệt** | Tiêu diệt sứ quân Nguyễn Siêu. | Đốt cháy các tháp đèn hiệu ban đêm để cô lập 4 doanh trại hỗ trợ lẫn nhau. | Hoàn thành trong vòng 12 lượt. |
| **8** | **Quét Sạch Phương Bắc** | Chiếm 4 thành trì sứ quân còn lại. | Đại chiến bản đồ rộng cùng **Lê Hoàn**, phân bổ quân khắc chế từng sứ quân. | Bảo vệ các ngôi làng dân cư. |
| **9** | **Pháo Đài Hoa Lư** | Xây dựng 5 đoạn tường thành nối núi trong 10 lượt. | Giải đố kiến trúc: nối các vách núi tạo nút thắt cổ chai phòng thủ. | Xây xong trước lượt thứ 8. |
| **10** | **Lập Lại Kỷ Cương** | Dẹp 4 ổ nhóm giặc cướp và quan tham. | Điều tra manh mối trên bản đồ để vạch mặt kẻ gian cải trang. | Thu hồi toàn bộ thuế bị tham ô. |
| **11** | **Đêm Định Mệnh Ở Hoa Lư** | Bắt giữ **Đỗ Thích** trước bình minh (8 lượt). | Màn trinh thám cung đình ban đêm điều khiển Nguyễn Bặc, Đinh Điền, Lưu Cơ. ✎ Nguyễn Bặc là người bắt Đỗ Thích (Toàn thư); Lưu Cơ có mặt là suy diễn. | Tìm *Mật Lệnh Bí Mật* dẫn sang Phần 3 *(hư cấu)*. |

---

## PHẦN 3: PHÁ TỐNG BÌNH CHIÊM – LÊ HOÀN (979 – 1005) | 11 CHƯƠNG

### I. Nhân Vật Chủ Chốt
1. **Lê Hoàn (Lord):** *Nhiếp Chính Phó Vương* -> *Lê Đại Hành Hoàng Đế*. ✎ Có mặt từ Phần 2 (Di sản nhân vật, không kế thừa chỉ số). Kỹ năng: *Phá Trận Chi Lăng* (xuyên 50% giáp và gây *Hoảng loạn*).
2. **Dương Vân Nga (Buffer):** *Hoàng Thái Hậu*. Kỹ năng: *Trao Long Bào* (hồi 25% HP cho Lê Hoàn mỗi lượt), *Hiệu Triệu Giang Sơn* (+1 Movement toàn quân).
3. **Phạm Cự Lạng (Paladin):** *Đại Tướng Quân*. Kỹ năng: *Đồng Lòng Tôn Vương*.
4. **Hồng Hiến (Sage):** *Quân sư, người Bắc triều thông kinh sử*; cùng khuyên Lê Hoàn lên ngôi, năm 980 được phong Thái sư (Toàn thư). Kỹ năng: *Thiên Văn Bói Quẻ* (nhìn trước hướng gió/bão 2 lượt, cơ chế của game). ✎ Có mặt từ Chương 1 tới Chương 7 (phá Tống 981); Toàn thư chép ông mất năm 988.
5. **Ngô Tử Canh & Từ Mục (Twin Rogues):** *Bộ đôi Sứ giả*. Kỹ năng: *Cải Trang* (cải trang thành lính địch trong 2 lượt). ✎ Chỉ xuất hiện từ Chương 8 (năm 982, bị Chiêm giữ); người trá hàng ở Lạng Sơn năm 981 là lính không tên.
6. ✎ **Lý Công Uẩn (Est – Gia nhập Chương 11):** *Cấm quân trẻ* (về sau là *Điện Tiền Chỉ Huy Sứ*). Tăng trưởng chỉ số cao nhất game, chuyển tiếp sang Phần 4. *(Ông sinh năm 974, nên không thể gia nhập năm 982; năm 1001 ông 27 tuổi. Việc theo Lê Hoàn dẹp Cử Long là suy diễn.)*

### II. Danh Sách 11 Chương
| Chương | Tên màn chơi | Mục tiêu chính | Cơ chế Giải đố & Chiến thuật | Nhiệm vụ phụ |
| :--- | :--- | :--- | :--- | :--- |
| **1** | ✎ **Biến Cố Hoa Lư (979)** | Đánh bại **Nguyễn Bặc** và **Đinh Điền** (đồng đội cũ ở Phần 2). | Cú twist cảm xúc: khống chế 2 chủ tướng nhưng không được giết quá 4 binh sĩ Đại Cồ Việt. | Dùng Phạm Bạch Hổ đối thoại với 2 tướng cũ. |
| **2** | **Thủy Chiến Ái Châu** | Chặn cánh quân Phạm Hạp trong 9 lượt. | Tận dụng sương mù ngã ba sông và kỹ năng *Thiên Văn* phục kích. | Chiếm 2 thuyền chở lương địch. |
| **3** | **Bão Tố Biển Hoa Lư** | Diệt hạm đội Chiêm của Ngô Nhật Khánh. | Giải đố bão biển: ẩn nấp sau đảo đá mỗi 3 lượt và đẩy thuyền địch vào tâm bão. | Hạ tướng tiên phong trước cơn bão 2. |
| **4** | **Đóng Cọc Bạch Đằng (981)** | Cầm chân thủy quân Tống (Lưu Trừng) trong 10 lượt. | Dùng hàng cọc gỗ và thuyền lửa khóa chân địch, câu giờ cho mặt trận Lạng Sơn. | Không để hàng cọc nào bị phá hủy. |
| **5** | **Kế "Trá Hàng" Lạng Sơn** | ✎ Đưa người lính trá hàng (không tên) tiếp cận trại Hầu Nhân Bảo. | Giải đố ẩn nấp: đưa thư xin hàng giả dụ chủ tướng Tống vào bẫy. ✎ *(Toàn thư chép Lê Hoàn sai quân trá hàng, không chép tên người.)* | Đánh cắp *Bản Đồ Hành Quân Tống* *(hư cấu)*. |
| **6** | **Phục Kích Ải Chi Lăng** | Tiêu diệt chủ tướng Tống **Hầu Nhân Bảo**. | Kích hoạt bẫy lăn đá trên vách núi chia cắt kỵ binh địch và khóa chặt 2 đầu ải. | Hoàn thành trong vòng 8 lượt. |
| **7** | **Hợp Vây Tây Kết – Bạch Đằng** | Đánh tan thủy quân Tống và bắt sống 2 phó tướng địch. | Phối hợp thủy – bộ bao vây kín 4 ô quanh 2 tướng địch để bắt sống (không giết). | **Bắt sống cả 2 tướng Tống**. |
| **8** | **Sứ Mệnh Bị Phản Bội (982)** | Giải cứu Ngô Tử Canh & Từ Mục khỏi ngục Chiêm Thành. | Giải đố vượt ngục (Prison Break) chỉ với 2 nhân vật và vũ khí thô sơ. | Lấy lại *Quốc Thư Đại Cồ Việt*. |
| **9** | **Vượt Tuyến Đèo Ngang** | Hành quân qua Hoành Sơn và hạ đội tượng binh phục kích. | Giải đố hậu cần rừng núi và dùng hỏa công làm hoảng loạn voi chiến Chiêm Thành. *(Trận phục kích là hư cấu.)* | ✎ Không để voi chiến nào lọt qua đèo. |
| **10** | **Hạ Thành Indrapura** | Tiêu diệt vua Chiêm Bê Mi Thuế và chiếm kinh đô. | Công thành quy mô lớn: lấp hào nước và phá 3 cổng thành cùng lúc. | ✎ Phạm Cự Lạng hạ ít nhất 3 kẻ địch. |
| **11** | **Bình Định Biên Viễn (1001)** | Dẹp yên cuộc nổi dậy vùng Cử Long. | Màn tổng kết triều đại Tiền Lê, kết hợp núi đá, sông suối và sương mù. | ✎ Thu phục tướng trẻ **Lý Công Uẩn**; không tướng chủ chốt nào bị thương nặng. |

---

## PHẦN 4: CHIẾU DỜI ĐÔ KHAI SÁNG – LÝ CÔNG UẨN (1005 – 1028) | 10 CHƯƠNG

### I. Nhân Vật Chủ Chốt
1. **Lý Công Uẩn (Lord):** *Điện Tiền Chỉ Huy Sứ* -> *Lý Thái Tổ Hoàng Đế*. ✎ Có mặt từ Phần 3 (Di sản nhân vật, không kế thừa chỉ số). Kỹ năng: *Thiên Đô Chiếu* (+2 Movement và miễn nhiễm địa hình xấu toàn đội trong 1 lượt).
2. **Thiền Sư Vạn Hạnh (Sage):** *Quốc Sư*. Kỹ năng: *Sấm Ký Tiên Tri* (mở tầm nhìn xuyên sương mù bán kính 4 ô, báo trước viện binh địch).
3. **Đào Cam Mộc (Tactician/Bard):** *Thái Sư*. Kỹ năng: *Biện Sĩ Thuyết Khách* (giảm -20% phòng thủ/sĩ khí địch và thuyết phục từ xa 2 ô).
4. **Lê Phụng Hiểu (Berserker/Hero):** *Võ Vệ Tướng Quân*. Kỹ năng: *Thần Lực Băng Sơn* (+50% STR khi đánh địch có giáp cao hơn).
5. **Lý Nhân Nghĩa (Paladin):** *Thân Vệ Kỵ Binh*. Kỹ năng: *Trung Quân Ái Quốc* (đỡ đòn chí tử cho Lý Công Uẩn và Vạn Hạnh).
6. **Lý Phật Mã (Est – Gia nhập Chương 7):** *Khai Thiên Vương*. Hoàng tử trẻ tuổi dũng mãnh. ✎ Ông sinh năm 1000, năm 1011 mới 11 tuổi; trận đầu sử chép là năm 1020. Game chỉ cho ra trận ở Chương 10 (xem [phan-4.md](phan-4.md)).

### II. Danh Sách 10 Chương
| Chương | Tên màn chơi | Mục tiêu chính | Cơ chế Giải đố & Chiến thuật | Nhiệm vụ phụ |
| :--- | :--- | :--- | :--- | :--- |
| **1** | **Loạn Bát Vương Hoa Lư (1005)** | Bảo vệ Thái tử Lê Long Việt sống sót trong 9 lượt. | Phòng thủ hành lang cung điện, đóng/mở cửa chia cắt các vương phản loạn. | Không để địch lọt vào tẩm điện trung tâm. |
| **2** | **Trung Thần Giữa Triều Loạn** | Giải cứu 3 đại thần trung thành dưới thời Lê Long Đĩnh. | Giải đố ẩn nấp (Stealth) và mở khóa cửa ngục trong 10 lượt. | Thu thập *Danh Sách Trung Thần*. |
| **3** | **Giải Mã Sấm Ký Cổ Pháp** | Kích hoạt đúng thứ tự 4 bia đá cổ tại chùa Cổ Pháp. | Giải đố cổ tự và trận pháp trong rừng thiêng sương mù (không giao chiến lớn). | Hoàn thành trong vòng 7 lượt. |
| **4** | **Đêm Lên Ngôi Hoa Lư (1009)** | Khống chế 4 chốt gác ngoại thích, **không giết quá 2 địch**. | Giải đố chế ngự không đổ máu bằng đòn làm choáng và kỹ năng của Đào Cam Mộc. | Thu phục **Lê Phụng Hiểu**. |
| **5** | **Hành Quân Dời Đô (1010)** | Hộ tống 4 thuyền hoàng gia cập bến thành Đại La an toàn. | Giải đố đường thủy từ Hoa Lư ra Thăng Long: né bãi cạn, xoáy nước và cướp thủy. | Giữ 4 thuyền trên 70% độ bền. |
| **6** | **Rồng Bay Trên Thành Đại La** | Quy hoạch 5 công trình trọng điểm kinh đô **Thăng Long**. | Giải đố kiến trúc & đắp ~~đê~~ **thành đất** ngăn nước sông lên trong 10 lượt. ✎ Đê đầu tiên sử chép là đê Cơ Xá năm 1108; năm 1010 Toàn thư chép đắp thành, đào hào. | Đắp xong thành đất trước lượt thứ 7. |
| **7** | **Dẹp Loạn Cử Long (1011)** | Hạ thủ lĩnh phản loạn vùng Cử Long (Thanh Hóa). | Phá đá chắn đường bằng Lê Phụng Hiểu và đánh bọc hậu trên núi với **Lý Phật Mã**. | Lý Phật Mã hạ ít nhất 2 tướng địch. |
| **8** | **Chinh Phạt Diễn Châu – Đô Lương** | Vượt sông Lam và thu phục 3 tù trưởng miền Trung. | Tính toán nhịp dòng nước sông Lam đổi chiều mỗi 2 lượt để bảo vệ sứ giả. | Giữ 3 ngôi làng ven sông an toàn. |
| **9** | **Biên Giới Vị Long (1013)** | Đánh tan liên quân Hà Trắc Tuấn và Nam Chiếu ở Hà Giang. | Dùng hỏa công đốt cỏ khô theo hướng gió ép địch rời khỏi đỉnh núi hiểm trở. | Thu hồi *Ấn Tín Biên Ải*. |
| **10** | **Loạn Tam Vương (1028)** | Bảo vệ Hoàng thành Thăng Long và đánh bại 3 vương phản loạn. | Màn tổng kết triều Lý Thái Tổ: bảo vệ Thái tử Lý Phật Mã lên ngôi hợp pháp. | **Lê Phụng Hiểu** trực tiếp hạ Vũ Đức Vương. |

---

## PHẦN 5: NAM QUỐC SƠN HÀ – LÝ THƯỜNG KIỆT (1069 – 1077) | 10 CHƯƠNG

### I. Nhân Vật Chủ Chốt
1. **Lý Thường Kiệt (Lord):** *Thái Úy Đại Tướng Quân* -> *Việt Quốc Công*. Kỹ năng: *Tiên Phát Chế Nhân* (+1 Movement 3 lượt đầu), *Nam Quốc Sơn Hà* (hồi 30% HP toàn đội và gây *Hoảng Loạn* diện rộng).
2. **Tông Đản (Berserker):** *Tù Trưởng Châu Quảng Nguyên*. Kỹ năng: *Sơn Cước Mãnh Tướng* (+25% sát thương/né tránh trên đồi núi).
3. **Thân Cảnh Phúc (Bow Knight):** *Phò Mã / Kỵ Xạ Rừng Sâu*. Kỹ năng: *Bóng Ma Rừng Động Giáp* (tấn công từ bụi rậm không bị phản công).
4. **Lý Kế Nguyên (Admiral):** *Thủy Quân Đô Đốc*. Kỹ năng: *Bá Chủ Sông Nước* (kéo lùi thuyền địch 1 ô).
5. **Hoàng Kim Mãn & Lưu Kỷ (Twin Guardians):** Bộ đôi Phiên thần biên giới, tăng +4 Phòng thủ khi đứng cạnh nhau. ✎ Hai người chỉ có trong sách Tống, và sách Tống chép cả hai hàng Tống cuối năm 1076. Game chỉ cho theo đội ở Chương 2–4 (xem [phan-5.md](phan-5.md)).
6. **Vua Lý Nhân Tông (Buffer):** *Thiếu Niên Hoàng Đế*. Xóa giảm sĩ khí và tăng chí mạng cho đồng minh xung quanh. ✎ Nhân Tông sinh năm 1066, năm 1076 mới 10 tuổi; game không cho ra trận, chỉ nhắc trong hội thoại.

### II. Danh Sách 10 Chương
| Chương | Tên màn chơi | Mục tiêu chính | Cơ chế Giải đố & Chiến thuật | Nhiệm vụ phụ |
| :--- | :--- | :--- | :--- | :--- |
| **1** | **Nam Tiến Bình Chiêm (1069)** | Bắt sống vua Chiêm Chế Củ ở cửa biển Nhật Lệ. | Phối hợp thủy – bộ khóa đường rút lui trên biển của địch. | Hạ 3 tháp canh bờ biển trước lượt 8. |
| **2** | **Giải Mã Mật Thư Biên Ải (1075)** | Đưa Thân Cảnh Phúc lấy *Bản Đồ Kho Lương* nhà Tống. | Giải đố trinh thám ban đêm tại châu Ung, châu Khâm. | Giải cứu 2 trinh sát Đại Việt bị giam. |
| **3** | **Tiên Phát Chế Nhân: Khâm – Liêm** | Chiếm đồng thời 2 thành Khâm và Liêm trong 10 lượt. | Chia 2 cánh quân thủy – bộ đánh úp hạ thành cùng 1 lượt để cắt tin báo. | Chiếm 3 kho lương của nhà Tống. |
| **4** | **Vây Hãm Thành Ung Châu (1076)** | Hạ thành Ung Châu và đánh bại tướng Tống Tô Giám. | Giải đố công thành: thu thập bao tải đất đắp lũy cao ngang tường thành. | Hoàn thành trong vòng 12 lượt. |
| **5** | **Phòng Tuyến Như Nguyệt** | Xây dựng 4 lớp phòng thủ bờ Nam sông Như Nguyệt. | Giải đố kiến trúc: bố trí bãi cọc ngầm, lũy tre và hố chông chặn địch đổ bộ. | Bố trí hoàn hảo không lãng phí tài nguyên. |
| **6** | **Du Kích Rừng Sâu Chi Lăng** | Tiêu diệt 5 đoàn xe tải lương của đại quân Quách Quỳ. | Đánh tiêu hao du kích với Thân Cảnh Phúc rồi rút vào bóng tối. | Không thành viên du kích nào bị hạ. |
| **7** | **Thủy Chiến Sông Đông Kênh** | Chặn đứng hạm đội tiếp viện của tướng Tống Hòa Mâu. | Dùng thuyền lửa gây cháy lan và kéo lùi thuyền địch mắc cạn. | Đánh lui soái hạm địch trước lượt 9. ✎ Sách Tống chép tướng thủy quân là Hòa Mân, không chết trận; game để soái hạm rút chạy. |
| **8** | **Tử Thủ Bờ Nam Như Nguyệt** | Bảo vệ 3 chiến lũy trung tâm trong 12 lượt. | Tower Defense theo lượt: bắn cháy dây néo cầu phao nhấn chìm lính Tống. | Giữ 3 chiến lũy trên 50% độ bền. |
| **9** | **Đêm Thiêng: Nam Quốc Sơn Hà** | Kích hoạt bài thơ thần tại đền Trương Hống – Trương Hát và tập kích địch. ✎ Bài thơ là truyền thuyết (Toàn thư: "người đời truyền rằng"). | Đột nhập ban đêm phát động bài thơ làm sụp đổ sĩ khí quân Tống rồi vượt sông. | Hạ 3 phó tướng địch trong 2 lượt đầu. |
| **10** | **"Dùng Biện Sĩ Bàn Hòa" (1077)** | Đưa sứ giả đàm phán nghị hòa với **Quách Quỳ** trong 8 lượt. | Giải đố ngoại giao: chọn lập luận sắc bén buộc quân Tống rút quân. | Hoàn thành đàm phán **không giết Quách Quỳ**. |

---

## PHẦN 6: HÀO KHÍ ĐÔNG A – TRẦN HƯNG ĐẠO (1257 – 1288) | 14 CHƯƠNG (+ 1 NGOẠI TRUYỆN)
*(Phần có quy mô đồ sộ nhất toàn bộ series, xuyên suốt 3 lần kháng chiến chống Nguyên – Mông)*

✎ *Đã làm trong code theo [phan-6.md](phan-6.md) (06/12/2026). Chỗ lệch: Quốc Toản tự kéo tới bãi tập ở Ch.5 (Toàn thư chép ông tự dựng cờ); Phạm Ngũ Lão đan sọt là truyền thuyết, ông dự các trận 1285–1288 là suy diễn; Ch.12 Trúc Động là hư cấu; ngoại truyện đặt ở bờ biển (Toàn thư) thay vì Đồ Bàn.*

### I. Nhân Vật Chủ Chốt
1. **Trần Hưng Đạo (Lord):** *Tướng Trẻ Biên Ải* -> *Quốc Công Tiết Chế*. Kỹ năng: *Hịch Tướng Sĩ* (+15% chí mạng/né tránh, miễn nhiễm hoảng loạn toàn quân), *Vạn Kiếp Tông Bí Truyền Thư* (nhìn trước bước đi địch).
2. **Yết Kiêu & Dã Tượng (Twin Retainers):** *Yết Kiêu* (Thủy biệt kích tàng hình dưới nước, đục thuyền địch ✎ *truyền thuyết*); *Dã Tượng* (Tượng binh thống lĩnh húc đẩy lùi kỵ binh nặng).
3. **Trần Quang Khải (Paladin):** *Thượng Tướng Thái Sư*. Mở khóa kỹ năng *Song Kiếm Đông A* sau màn giải hòa Chương 5.
4. **Phạm Ngũ Lão (Hero/Vanguard):** *Tướng Tiên Phong*. Kỹ năng: *Hoành Sóc* (đánh xuyên 2 ô thẳng hàng).
5. **Trần Nhật Duật (Sage/Diplomat):** *Chiêu Văn Vương*. Chuyên đánh đa chủng tộc và chiêu hàng lính đánh thuê.
6. **Trần Quốc Toản (Young Prodigy):** *Hoài Văn Hầu*. Tốc độ cực cao, tăng +30% chí mạng khi đánh địch cấp cao hơn.
7. **Trần Khánh Dư (Corsair):** *Nhân Huệ Vương*. Chuyên gia phục kích đường biển.

### II. Danh Sách 14 Chương Chính & 1 Chương Ngoại Truyện
| Chương | Tên màn chơi | Mục tiêu chính | Cơ chế Giải đố & Chiến thuật | Nhiệm vụ phụ |
| :--- | :--- | :--- | :--- | :--- |
| **1** | **Trấn Thủ Biên Ải (1257)** | Cầm cự 7 lượt trước đội trinh sát Ngột Lương Hợp Thai. | Đối đầu *Kỵ xạ Mông Cổ* (bắn xong chạy lùi), dùng rừng rậm khóa chân. | Giữ nguyên vẹn các chốt gác biên giới. |
| **2** | **Rút Lui Bình Lệ Nguyên (1258)** | Hộ tống Vua Trần Thái Tông vượt sông trong 9 lượt. | Rút lui chiến thuật: chặn cầu gỗ rồi đốt cầu ngay khi quân ta vừa qua. | Bảo toàn đội cận vệ nhà vua. |
| **3** | **Vườn Không Nhà Trống** | Di tản 5 kho lương tại Thăng Long trước khi địch tới. | Giải đố hậu cần và đặt bẫy giả tại các kho trống đánh lừa quân Mông Cổ. | Di tản xong trước lượt thứ 8. |
| **4** | **Phản Công Đông Bộ Đầu** | Hạ chủ tướng Mông Cổ tại doanh trại Đông Bộ Đầu. | Tổng phản công đêm tối khi quân địch bị bỏ đói giảm 50% sĩ khí. | Hạ tướng tiên phong trong 3 lượt đầu. |
| **5** | **Hội Nghị Bình Than (1282)** | Thuyết phục vương hầu và giải hòa với **Trần Quang Khải**. | Giải đố chính trị thống nhất triều đình; thu phục **Phạm Ngũ Lão** & **Trần Quốc Toản**. | Kích hoạt sự kiện *Tắm Rửa Giải Hòa*. |
| **6** | **Thoát Vòng Vây Vạn Kiếp (1285)** | Đưa thuyền Hai Vua Trần vượt vòng vây 50 vạn quân Thoát Hoan. | Dùng Yết Kiêu lặn dò đường và đục thủng thuyền chặn đường trong sương mù. | Đánh chìm 3 thuyền chỉ huy địch. |
| **7** | **Khí Phách Trần Bình Trọng** | Cầm cự tại bãi Đà Mạc trong 8 lượt câu giờ. | Màn phòng thủ cảm tử (Last Stand) tận dụng bãi lầy và cọc tre. | Hạ ít nhất 10 đơn vị địch. |
| **8** | **Trận Phục Kích Hàm Tử** | Tiêu diệt cánh quân thủy bộ của Toa Đô từ phía Nam. | Điều khiển Trần Nhật Duật & Trần Quốc Toản phục kích từ bãi lau sậy. | Trần Quốc Toản hạ 1 phó tướng địch. |
| **9** | **Giải Phóng Chương Dương** | Chiếm 3 doanh trại liên hoàn của địch bên sông Hồng. | Dùng Phạm Ngũ Lão cắt đứt đường truyền tin giữa các trại trước khi công phá. | Giải phóng Thăng Long trong 10 lượt. |
| **10** | **Trận Tây Kết (Chém Toa Đô)** | Khép vòng vây và tiêu diệt hoàn toàn đạo quân Toa Đô. | Dùng Dã Tượng và bộ binh nặng bịt kín 3 cửa sông chặn đường ra biển của địch. | Hạ Toa Đô trước khi chạm ô bờ biển. |
| **11** | **Phục Kích Vân Đồn (1287)** | Đốt cháy 7 đoàn thuyền lương của Trương Văn Hổ. | Điều khiển **Trần Khánh Dư** ẩn nấp sau đảo đá, bỏ qua hạm đội chiến đấu chỉ đánh thuyền lương. | Không để thuyền lương nào trốn thoát. |
| **12** | **Đêm Đen Sông Trúc Động** ✎ *(hư cấu)* | Đưa **Yết Kiêu** đục thủng 4 chiến thuyền lớn của Ô Mã Nhi. | Giải đố lén lút dưới nước ban đêm, né ánh đèn đuốc tuần tra trên thuyền địch. | Trộm *Sơ Đồ Hành Quân Đường Thủy*. |
| **13** | **Dàn Trận Bạch Đằng (1288)** | Bố trí 8 hàng cọc ngầm và 4 đội thuyền lửa trên 3 nhánh sông. | Giải đố chiến thuật đỉnh cao: tính chu kỳ thủy triều và điểm mù tầm nhìn địch. | Bố trí tối ưu ngân sách tài nguyên. |
| **14** | **Đại Thắng Bạch Đằng** | Tiêu diệt hạm đội và bắt sống chủ tướng **Ô Mã Nhi**. | Nhử địch qua bãi cọc lúc triều lên, chờ triều rút khóa chặt thuyền và phóng hỏa công. | **Bắt sống Ô Mã Nhi và Phàn Tiếp**. |
| **Ex** | **Ngoại Truyện: Huyền Trân Công Chúa (1307)** | Đưa **Trần Khắc Chung** giải cứu Công chúa Huyền Trân khỏi giàn hỏa thiêu tại Đồ Bàn. ✎ *(Toàn thư chép Khắc Chung lấy cớ để công chúa làm lễ rồi đưa thuyền đi đường biển; trận mở đường máu là hư cấu.)* | Màn giải cứu (Rescue Mission) ban đêm tại kinh đô Chiêm Thành và mở đường máu ra biển. | Thu hồi *Bản Đồ Châu Ô – Châu Lý*. |

---

## PHẦN 7: HOÀNG HÔN TRIỀU TRẦN – TRẦN KHÁT CHÂN (1377 – 1399) | 10 CHƯƠNG

✎ *Đã làm trong code theo [phan-7.md](phan-7.md) (06/12/2026). Chỗ lệch: Ch.3 dời về năm 1380 (vây thành là hư cấu); Ch.4 rút quân Long Tiệp thay vì hộ tống Thượng hoàng; Ch.5 mục tiêu chính là đón Ba Lậu Kê; Ch.7 đổi Phạm Sư Ôn thành Nguyễn Kỵ (Lỗ Vương, Nông Cống); Ch.9 mùa hạ 1399. Hà Đức Lân, Lương Nguyên Bưu là quan Hành khiển; Phạm Tổ Thu có trong Toàn thư (cháu Phạm Khả Vĩnh).*

### I. Nhân Vật Chủ Chốt
1. **Trần Khát Chân (Lord):** *Võ Tướng Cấm Quân* -> *Long Tiệp Thượng Tướng Quân*. Vũ khí: Đại Đao & Súng Thần Cơ. Kỹ năng: *Hỏa Lôi Xung Thiên* (bắn hỏa pháo diện rộng chữ thập), *Khí Tiết Đốn Sơn*.
2. **Phạm Ngưu Tất & Phạm Tổ Thu (Twin Knights)** ✎ *(Phạm Ngưu Tất có trong Toàn thư, bị giết cùng Trần Khát Chân năm 1399; Phạm Tổ Thu cũng có trong Toàn thư: cháu Phạm Khả Vĩnh, có mặt ở Đốn Sơn)*: Bộ đôi phó tướng trung thành, đỡ đòn chí tử cho Trần Khát Chân.
3. **Hồ Nguyên Trừng (Artificer – Gia nhập Chương 5):** Nhà phát minh quân sự chế tạo *Thần cơ thương pháo* và *Cổ lâu thuyền*. ✎ Con trưởng Hồ Quý Ly: rời đội sau Chương 7, vì ở vụ Đốn Sơn ông đứng phía bên kia.
4. **Hà Đức Lân & Lương Nguyên Bưu (Tactician & Rogue – Gia nhập Chương 3):** Bộ đôi mưu sĩ và trinh sát.
5. ✎ **Trần Nguyên Hãn (khách, không chiến đấu – Chương 8 và 10):** cậu bé dòng dõi Trần Quang Khải (sinh khoảng 1390, *cần đối chiếu*). Được đưa ra khỏi Thanh Hóa và thoát khỏi vụ Đốn Sơn, rồi **chiến đấu từ Phần 8 (Lam Sơn)**. *(Mối nối với Trần Khát Chân là hư cấu.)*

### II. Danh Sách 10 Chương
| Chương | Tên màn chơi | Mục tiêu chính | Cơ chế Giải đố & Chiến thuật | Nhiệm vụ phụ |
| :--- | :--- | :--- | :--- | :--- |
| **1** | **Biên Thùy Dậy Sóng (1377)** | Cầm cự 7 lượt đẩy lùi giặc cướp vùng biên ải. | Khởi đầu binh nghiệp sau trận Đồ Bàn, bảo vệ làng mạc biên giới. | Bảo vệ an toàn 3 ngôi làng. |
| **2** | **Thăng Long Rực Lửa (1378)** | Bảo vệ Hoàng thành trong 9 lượt trước tập kích đường thủy. | Đóng các cổng thành ven sông Hồng và dập lửa do quân Chiêm phóng hỏa. | Diệt 3 thuyền hỏa công địch. |
| **3** | **Giải Vây Nghệ An (1388)** ✎ *(game: 1380, hư cấu)* | Phá vòng vây giải cứu thành Nghệ An trong 10 lượt. | Dùng trinh sát mở đường mòn xuyên rừng đánh úp sau lưng quân Chiêm. | Thu phục **Hà Đức Lân** & **Lương Nguyên Bưu**. |
| **4** | **Phòng Tuyến Hoàng Giang (1389)** | Cầm cự 8 lượt hộ tống Thượng hoàng rút lui. | Đối đầu vua Chiêm **Chế Bồng Nga** (chỉ số áp đảo), dùng đê điều khóa chân voi chiến. | Bảo toàn đội cận vệ Thượng hoàng. |
| **5** | **Trinh Sát Bến Hải Triều (1390)** | Đột nhập doanh trại bắt sống tiểu tướng Chiêm. | Trinh sát đêm tối khai thác bí mật về *chiếc thuyền sơn xanh* của Chế Bồng Nga. | **Bắt sống tiểu tướng Chiêm**. |
| **6** | **Đại Chiến Sông Hải Triều (1390)** | Dùng hỏa pháo bắn trúng soái hạm sơn xanh và diệt **Chế Bồng Nga**. | Giải đố xạ kích hỏa pháo giữa 100 chiến thuyền Chiêm giống hệt nhau. | Diệt Chế Bồng Nga trước lượt 10. |
| **7** | **Dẹp Loạn Nông Cống (1391)** ✎ *(game: 1390)* | Hạ thủ lĩnh phản loạn Phạm Sư Ôn tại Thanh Hóa. ✎ *(Toàn thư: Phạm Sư Ôn nổi ở Quốc Oai 1389, Hoàng Phụng Thế dẹp; game dùng Nguyễn Kỵ, Lỗ Vương ở Nông Cống.)* | Dùng hỏa khí tầm xa phá vỡ các chốt phòng thủ trên cao điểm rừng núi. | Không để mất đơn vị quân nào. |
| **8** | **Sóng Ngầm Tây Đô (1397)** | Giải cứu tôn thất nhà Trần rời khỏi Thanh Hóa. | Giải đố ẩn nấp ban đêm, tránh giao tranh trực diện với quân triều đình phe Hồ Quý Ly. *(Hư cấu.)* | ✎ Đưa cậu bé **Trần Nguyên Hãn** ra ngoài an toàn. |
| **9** | **Mật Mưu Đốn Sơn (Đầu 1399)** | Đưa 3 mật sứ liên kết với trung thần trong kinh thành. | Giải đố đấu trí cung đình, lợi dụng giờ đổi gác để chuẩn bị hội thề. | Đánh cắp *Danh Sách Thanh Trừng*. |
| **10** | **Hội Thề Đốn Sơn (1399 – Trùm Cuối)** | Mở đường máu đưa **Trần Nguyên Hãn** thoát khỏi vòng vây. | Màn kết bi tráng: Trần Khát Chân chiến đấu đến hơi thở cuối cùng cản hậu cho hậu duệ phục quốc. ✎ *(Toàn thư chép Trần Khát Chân mưu giết Hồ Quý Ly ở Đốn Sơn không thành, bị bắt và giết; trận cản hậu là hư cấu, kết chương giữ đúng kết cục.)* | **Đưa Trần Nguyên Hãn thoát an toàn** sang Phần 8. |

---

## PHẦN 8: BÌNH NGÔ ĐẠI CÁO – LÊ LỢI & NGUYỄN TRÃI (1416 – 1428) | 12 CHƯƠNG

✎ *Đã làm trong code theo [phan-8.md](phan-8.md) (06/12/2026). Chỗ lệch: Ch.1 trận là Lạc Thủy 1418 (hội thề 1416 kể ở cảnh mở); Ch.2 hẻm núi, tên thuốc độc thay đoàn thuyền; Ch.4 bỏ cắt nguồn nước, dùng thư thả bè; Ch.6 bùn ruộng Tam La thay trời mưa; Ch.9 tháng 9/1427; Ch.11 đánh lũy Thôi Tụ, Hoàng Phúc tháng 10 (thành Xương Giang đã hạ ngày 8/9); Ch.12 hộ tống quân Minh về nước, toán không chịu rút là hư cấu. Lý Triện, Đinh Lễ chỉ có mặt tới Ch.7 (tử trận năm 1427); Lê Lợi không có mặt ở Tốt Động, Chi Lăng, Lê Hoa, Xương Giang.*

### I. Nhân Vật Chủ Chốt
1. **Lê Lợi (Lord):** *Bình Định Vương* -> *Lê Thái Tổ Hoàng Đế*. Vũ khí: Kiếm Thuận Thiên & Thương. Kỹ năng: *Chí Lớn Lam Sơn*, *Thuận Thiên Kiếm Khí* (xuyên 50% giáp).
2. **Nguyễn Trãi (Grand Tactician):** *Tuyên Phụng Đại Phu*. Kỹ năng: *Tâm Công* (gửi thư chiêu hàng tướng giữ thành dưới 60% HP mà không cần giao chiến), *Bình Ngô Sách*.
3. **Lê Lai (Jagen):** *Tướng Hộ Vệ*. Hấp thụ 100% sát thương thay Lê Lợi khi đứng cạnh; nhân vật chính màn *Lê Lai cứu chúa*.
4. **Trần Nguyên Hãn (Legacy Paladin – Gia nhập Chương 4):** ✎ Có mặt từ Phần 7 (Di sản nhân vật, không kế thừa chỉ số). Kỹ năng: *Hào Khí Đông A Phục Sinh*.
5. **Nguyễn Xí (Berserker):** *Tướng Cảm Tử*. Kỹ năng: *Đột Kích Thần Tốc* (+2 Movement trong rừng/đêm tối).
6. **Đinh Lễ & Lý Triện (Twin Vanguards):** Bộ đôi lập công ở Tốt Động – Chúc Động, đòn đánh phối hợp thứ hai chắc chắn chí mạng.
7. **Phạm Văn Xảo (Sniper):** *Tướng Chặn Viện*. Kỹ năng: *Bắn Chặn Sơn Cước* (khóa chân địch trên núi).

### II. Danh Sách 12 Chương
| Chương | Tên màn chơi | Mục tiêu chính | Cơ chế Giải đố & Chiến thuật | Nhiệm vụ phụ |
| :--- | :--- | :--- | :--- | :--- |
| **1** | ✎ **Hội Thề Lũng Nhai (1416)** | Dựng cờ khởi nghĩa và đẩy lùi toán quân Minh tiên phong. | Tận dụng rừng rậm Lam Sơn (+30% né tránh) và bẫy chông tre lấy ít địch nhiều. | Bảo vệ an toàn 18 anh em hội thề. |
| **2** | **Mai Phục Sông Mường Một** | Diệt đoàn thuyền vận lương quân Minh trong 8 lượt. | Thả đá lăn từ vách núi chặn đầu và đuôi hẻm sông khóa chặt thuyền địch. | Thu hồi 4 rương lương thảo. |
| **3** | **Lê Lai Cứu Chúa (1419)** | Cầm cự 8 lượt trên núi Chí Linh mở đường cho Lê Lợi rút lui. | Màn chơi bi tráng: Lê Lai mặc áo hoàng bào thu hút toàn bộ hỏa lực đại quân Minh. ✎ *(Truyền thuyết, ghi nhãn trong game.)* | Hạ ít nhất 12 đơn vị địch. |
| **4** | **Giải Phóng Trà Lân (1424)** | Hạ thành Trà Lân và thu phục Cầm Bành. | Cắt nguồn nước và đường tiếp viện vào thành; hội ngộ **Trần Nguyên Hãn**. | Dùng **Nguyễn Trãi** chiêu hàng Cầm Bành. |
| **5** | **Tiến Quân Ra Bắc (1425)** | Chiếm đồng thời 3 cứ điểm Thanh Hóa, Diễn Châu, Thuận Hóa. | Chia quân 3 mặt trận phối hợp cùng Đinh Lễ, Lý Triện, Trần Nguyên Hãn. | Không để cứ điểm nào bị tái chiếm. |
| **6** | **Tốt Động – Chúc Động (1426)** | Đánh tan 5 vạn quân Vương Thông trong đầm lầy. | Giải đố thời tiết: trời đổ mưa lượt thứ 3 ✎ *(Toàn thư: ruộng nước bùn lầy, không chép mưa)* làm kỵ binh và pháo binh Minh sa lầy. | Chém chết Trần Hiệp và Lý Lượng. |
| **7** | **Vây Thành Đông Quan (1427)** | Thiết lập 4 trạm phong tỏa quanh thành Đông Quan. | Chiến thuật *Vây thành diệt viện*: xây lũy bao vây kín 4 cửa thành chặn sứ giả địch. | Bắt giữ 3 gián điệp trốn khỏi thành. |
| **8** | **Nghệ Thuật "Tâm Công"** | Chiêu hàng 3 thành trì lớn, **không giết quá 3 lính địch**. | Giải đố ngoại giao đỉnh cao của **Nguyễn Trãi**: bắn thư chiêu hàng và thuyết phục mở cổng. | **Chiêu hàng cả 3 thành không đổ máu**. |
| **9** | **Phục Kích Ải Chi Lăng (10/1427)** | Nhử chủ tướng viện binh **Liễu Thăng** vào bãi lầy và tiêu diệt. | Dùng kỵ binh nhẹ giả thua chạy qua 3 trạm gác dụ Liễu Thăng lọt thung lũng Mã Yên. | Hạ Liễu Thăng trước lượt thứ 8. |
| **10** | **Chặn Quân Mộc Thạnh (Ải Lê Hoa)** | Cầm cự 8 lượt và tung đòn tâm lý khiến Mộc Thạnh rút chạy. | Giữ phòng tuyến 6 lượt đầu, lượt 7 ném *Ấn Tín Liễu Thăng* vào trại khiến địch hoảng loạn. | Thu hồi vũ khí địch bỏ lại. |
| **11** | **Hạ Thành Xương Giang (11/1427)** ✎ *(thành hạ 8/9/1427; game: lũy giữa đồng, 10/1427)* | Công phá thành Xương Giang trước khi tàn quân viện binh tới. | Chạy đua thời gian dùng thang mây, địa đạo và hỏa pháo hạ thành trong 10 lượt. | Chiếm thành trước lượt thứ 9. |
| **12** | **Hội Thề Đông Quan & Bình Ngô Đại Cáo** | Đánh bại đợt phản kích cuối của Vương Thông và ký hòa ước. ✎ *(Toàn thư không chép phản kích; game: hộ tống, toán không chịu rút là hư cấu.)* | Màn kết sử thi: đánh tan đội hình địch và cấp thuyền lương cho tù binh Minh về nước. | Không danh tướng nào bị hạ gục. |

---

## PHẦN 9: TRƯỜNG LŨY TRẤN NAM – ĐÀO DUY TỪ (1625 – 1660) | 10 CHƯƠNG

✎ *Đã làm trong code theo [phan-9.md](phan-9.md) (06/12/2026), đối chiếu Đại Nam thực lục, Tiền biên. Chỗ lệch: bỏ Joao da Cruz (tới Đàng Trong khoảng 1658); Ch.3 người dâng mâm là Văn Khuông; Ch.5 thay "vượt sông Gianh 1633" (không có trong sử) bằng trận lấy Nam Bố Chính 1630, Lũy Thầy thành Ch.6, Nhật Lệ 1633 thành Ch.7; Ch.8 ghi hư cấu; Ch.9 bỏ đập xả lũ, pháo đài ngụy trang; Nguyễn Hữu Tiến gia nhập Ch.6; chúa Sãi không làm đơn vị.*

### I. Nhân Vật Chủ Chốt
1. **Đào Duy Từ (Lord):** *Quân Sư Áo Vải* -> *Lộc Khê Hầu*. Kỹ năng: *Hổ Trướng Khu Cơ* (+25% sát thương pháo binh), *Kiến Tạo Trường Lũy* (dựng tường lũy đất/hố chông trên bản đồ).
2. **Nguyễn Phúc Nguyên / Chúa Sãi (Ruler):** Tăng +2 tất cả chỉ số cho Đào Duy Từ và Nguyễn Hữu Dật.
3. **Nguyễn Hữu Dật (Sage – Gia nhập Chương 3):** Học trò xuất sắc của Đào Duy Từ. Kỹ năng: *Nghi Binh Kế* (tạo 2 đội quân giả đánh lạc hướng đại bác địch).
4. **Nguyễn Hữu Tiến (Paladin – Gia nhập Chương 4):** Danh tướng tiên phong Đàng Trong. Kỹ năng: *Xung Phong Vượt Lũy*.
5. **Mạc Cảnh Huống (Jagen):** Lão tướng trấn biên, giảm 35% sát thương khi giữ cửa ải.
6. **Joao da Cruz (Master Cannoneer – Gia nhập Chương 6)** ✎ *(năm ông tới Thuận Hóa cần đối chiếu; nếu muộn hơn 1633 thì gia nhập ở Chương 9)*: Kỹ sư đúc súng Bồ Đào Nha, bắn đại bác diện rộng 3x3 ô.

### II. Danh Sách 10 Chương
| Chương | Tên màn chơi | Mục tiêu chính | Cơ chế Giải đố & Chiến thuật | Nhiệm vụ phụ |
| :--- | :--- | :--- | :--- | :--- |
| **1** | **Rời Đất Bắc Vào Nam (1625)** | Hộ tống Đào Duy Từ vượt đồn sông Gianh an toàn. | Giải đố ẩn nấp ban đêm qua trạm kiểm soát của họ Trịnh. | Cứu ngôi làng ven sông khỏi cướp. |
| **2** | **Chiếu Hoa Đón Hiền Tài (1627)** | Vượt qua 3 bài thử thách trận pháp của chúa Sãi. | Giải đố sa bàn: phá giải Bát quái trận, Xa luân trận, Thủy hỏa trận. | Không để mất đơn vị lính nào. |
| **3** | **Kế Trả Sắc Phong (1630)** | Đưa Nguyễn Hữu Dật tráo đổi mâm sắc phong tại trại địch. | Nhiệm vụ lén lút dùng mâm hai đáy từ chối sắc phong Đàng Ngoài. ✎ *(Chuyện mâm hai đáy theo giai thoại, ghi nhãn.)* | Trộm *Bản Đồ Bố Phòng Sông Gianh*. |
| **4** | **Kiến Tạo Lũy Trường Dục** | Xây dựng 5 đoạn chiến lũy đất sét và gỗ lim trong 10 lượt. | Điều phối công binh qua đầm lầy và đánh đuổi toán do thám quân Trịnh. | Xây xong trước lượt thứ 8. |
| **5** | **Đỉnh Cao: Lũy Thầy (1631)** | Bố trí hoàn chỉnh 6 pháo đài đại bác và hào chông trên **Lũy Thầy**. | Giải đố bố trí hỏa lực: tính góc bắn chéo tạo lưới lửa khép kín ra cửa biển Nhật Lệ. | Tiết kiệm 20% ngân sách xây dựng. |
| **6** | **Đại Chiến Cửa Biển Nhật Lệ** | Cầm cự 12 lượt đẩy lùi tổng tấn công thủy – bộ của Trịnh Tráng. | Kết hợp đại bác mặt lũy và thủy quân của **Joao da Cruz** khóa cửa biển. | Đánh chìm 5 chiến thuyền lớn địch. |
| **7** | **Phản Công Vượt Sông Gianh (1633)** | Chiếm 2 đồn tiền tiêu quân Trịnh ở bờ Bắc sông Gianh. | Đổ bộ ban đêm theo thủy triều với mũi tiên phong của Nguyễn Hữu Tiến. | Giải cứu tù binh Đàng Trong. |
| **8** | **Khúc Ca Cuối Lộc Khê Hầu (1634)** | Giữ phòng tuyến Trấn Ninh trong 9 lượt mùa mưa. | Đào Duy Từ lâm bệnh vẫn ngồi kiệu chỉ huy, trao lại binh thư *Hổ Trướng Khu Cơ*. | **Nguyễn Hữu Dật** hạ tướng tiên phong địch. |
| **9** | **Cái Bẫy Di Sản (Trận Trường Dục 1648)** | Dụ đại quân Trịnh vào lòng chảo sau lũy và kích hoạt bẫy cổ. | **Cơ chế Cẩm Nang Lộc Khê:** Kích hoạt đập xả lũ ngầm và pháo đài ngụy trang Đào Duy Từ thiết kế từ 14 năm trước. | Bắt sống các tướng tiên phong quân Trịnh. |
| **10** | **Chiến Dịch Vượt Sông Gianh (1655)** | Tổng phản công đánh chiếm 7 huyện vùng Nam sông Lam. | Phối hợp Thủy – Bộ – Đại bác biến Lũy Thầy thành bàn đạp phản công ra Bắc. | Không pháo đài nào trên Lũy Thầy bị phá. |

---

## PHẦN 10: ÁO VẢI CỜ ĐÀO – QUANG TRUNG (1771 – 1789) | 12 CHƯƠNG

✎ *Đã làm trong code theo [phan-10.md](phan-10.md) (06/12/2026), đối chiếu Đại Nam thực lục và Hoàng Lê nhất thống chí. Shan chốt (05/12/2026): Bùi Thị Xuân, Trần Quang Diệu, Võ Văn Dũng không ra trận, chỉ nhắc ở đoạn kết. Chỗ lệch: Ch.2 là trận phủ Quy Nhơn 1773 (kế cũi tù, truyền thuyết); Ngô Thì Nhậm gia nhập Ch.7 (ra với Tây Sơn năm 1788); Ch.8 bỏ trạm kiểm soát; Ch.10 bỏ chông sắt, địa lôi; Ch.11 do Đô đốc Long đánh; Ch.12 không có phản công cuối.*
*(Chương kết khép lại toàn bộ hành trình 10 phần sử thi)*

### I. Nhân Vật Chủ Chốt
1. **Nguyễn Huệ (Lord):** *Tướng Áo Vải* -> *Bắc Bình Vương* -> *Quang Trung Hoàng Đế*. Vũ khí: Đại Đao & Hỏa Hổ. Kỹ năng: *Hành Quân Thần Tốc* (+2 Movement bản thân, +1 Movement đồng minh xung quanh), *Thần Uy Quang Trung*.
2. **Bùi Thị Xuân (Elephant Lord – Gia nhập Chương 2):** Nữ đô đốc tượng binh ✎ *(việc bà, Trần Quang Diệu và Võ Văn Dũng có mặt ở các trận Tết Kỷ Dậu là suy diễn, ghi nhãn trong game)*. Kỹ năng: *Bách Tượng Xung Phong* (gây sát thương lan 2 ô bên cạnh).
3. **Trần Quang Diệu (Paladin – Gia nhập Chương 3):** Đại Đô Đốc Tây Sơn. Kỹ năng: *Phu Thê Đồng Tâm* (đỡ đòn chí tử cho Bùi Thị Xuân).
4. **Ngô Thì Nhậm (Grand Strategist – Gia nhập Chương 7):** Quân sư Bắc Hà. Kỹ năng: *Kế Sách Tam Điệp* (cho phép đồng minh rút lui 3 ô sau khi đánh).
5. **Võ Văn Dũng & Nguyễn Văn Tuyết (Twin Assassins – Gia nhập Chương 4):** Bộ đôi biệt kích đột kích thần tốc và đưa tin hỏa tốc.

### II. Danh Sách 12 Chương
| Chương | Tên màn chơi | Mục tiêu chính | Cơ chế Giải đố & Chiến thuật | Nhiệm vụ phụ |
| :--- | :--- | :--- | :--- | :--- |
| **1** | **Dựng Cờ Ấp Tây Sơn (1771)** | Chiếm đồn Quy Nhơn trong 8 lượt. | Đánh úp ban đêm, giải phóng làng mạc chiêu mộ dân binh. | Cứu toàn bộ 3 ngôi làng. |
| **2** | **Nữ Tướng Cưỡi Voi (1773)** | Đánh bại quân truy kích và thu phục **Bùi Thị Xuân**. | Giải vây cho Bùi Thị Xuân đang thuần phục đàn voi rừng. ✎ *(Truyền thuyết.)* | Bảo vệ an toàn 3 con voi rừng. |
| **3** | **Bình Định Gia Định (1777)** | Chiếm thành Gia Định và khóa đường rút trên biển. | Phối hợp thủy – bộ hoàn thành mục tiêu trong 10 lượt. | Thu phục **Trần Quang Diệu** & lấy *Hỏa Hổ*. |
| **4** | **Rạch Gầm – Xoài Mút (1785)** | Tiêu diệt 5 vạn quân Xiêm xâm lược trên sông Tiền. | Nhử hạm đội Xiêm vào trận địa lúc triều rút, khai hỏa đại bác cù lao Thới Sơn và phóng thuyền lửa. | Đánh chìm toàn bộ thuyền Xiêm trước lượt 10. |
| **5** | **Tiến Quân Ra Phú Xuân (1786)** | Công phá thành Phú Xuân (Huế) và hạ quân Trịnh. | Lợi dụng nước sông Hương dâng cao đưa thuyền áp sát chân thành. | Hạ thành Phú Xuân trong 8 lượt. |
| **6** | **Phù Lê Diệt Trịnh – Thăng Long** | Chiếm kinh thành Thăng Long trong 10 lượt. | Hành quân thần tốc lần 1 phá vỡ phòng tuyến sông Hồng. | Chiêu mộ danh sĩ **Ngô Thì Nhậm**. |
| **7** | **Phòng Tuyến Tam Điệp (Cuối 1788)** | Rút quân từ Thăng Long về Tam Điệp an toàn. | Giải đố rút lui chiến lược của **Ngô Thì Nhậm** trước 29 vạn quân Thanh. | Đưa **Nguyễn Văn Tuyết** vượt vòng vây báo tin. |
| **8** | **Lên Ngôi Hoàng Đế – Xuất Quân Thần Tốc** | Vượt 3 trạm kiểm soát Nghệ An – Thanh Hóa trong **6 lượt**. | Time-Attack Puzzle: hành quân thần tốc đi suốt ngày đêm (cõng nhau trên võng). | Tuyển mộ tinh binh Nghệ An không trễ tiến độ. |
| **9** | **Đồn Gián Khẩu & Hà Hồi (Mùng 3 Tết)** | Vây bắt toàn bộ đồn Hà Hồi **không để địch bắn pháo báo động**. | Tập kích đêm dùng loa gọi hàng làm quân Thanh hoảng loạn đầu hàng không đổ máu. | Hoàn thành không có thương vong hai bên. |
| **10** | **Huyết Chiến Đồn Ngọc Hồi (Mùng 5 Tết)** | Phá hệ thống chông sắt, địa lôi và hạ pháo đài Ngọc Hồi. | **Đội hình Lá chắn Rơm ướt:** ghép ván gỗ quấn rơm tẩm nước tiến lên chống đại bác và dùng *Hỏa Hổ* thiêu rụi đồn. | Hạ tướng giữ đồn Hứa Thế Hanh trước lượt 9. |
| **11** | **Khúc Khải Hoàn Đống Đa (Trưa Mùng 5)** | Đánh tan doanh trại Khương Thượng và diệt **Sầm Nghi Đống**. | Gọng kìm bất ngờ của Đô Đốc Long đánh úp từ phía Tây khiến Tôn Sĩ Nghị tháo chạy. | Bắt sống tàn quân địch ở cầu phao sông Hồng. |
| **12** | **Đại Phá Quân Thanh – Thăng Long Giải Phóng** | Đánh bại đợt phản công cuối và tiến vào Thăng Long. | **Màn Kết Sử Thi (Series Finale):** Vua Quang Trung cưỡi voi tiến vào Thăng Long trong chiếc áo bào sạm khói súng, khép lại trọn vẹn 10 phần sử thi. ✎ *(Chi tiết áo bào sạm khói súng theo giai thoại.)* | Hoàn thành trong 10 lượt (Mở khóa Đại Cảnh Kết Toàn Bộ 10 Phần). |
