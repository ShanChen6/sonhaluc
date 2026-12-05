# HỆ THỐNG NGHỀ NGHIỆP & CÂY THĂNG CẤP NHÂN VẬT (CLASS TREE & PROMOTION SYSTEM)
**Dự án:** Game Chiến Thuật Lịch Sử Việt Nam (10 Phần Chiến Dịch, 109 chương + 1 ngoại truyện)  
**Thể loại:** Tactical RPG (Phong cách Fire Emblem)  
**Tài liệu bổ sung:** Chi tiết hóa hệ thống binh chủng, nhánh thăng cấp (Class Promotion), vũ khí sử dụng, kỹ năng đặc trưng và định hướng phát triển cho hơn 60 danh tướng qua 10 triều đại.

> ✎ **Ghi chú 05/12/2026:** mục 3 đã viết lại theo [gdd-10-phan.md](gdd-10-phan.md) (Shan yêu cầu). Mục 1, 2, 4 giữ như bản gửi.

---

## 1. QUY TẮC THĂNG CẤP & CƠ CHẾ CHUNG

### 1.1. Điều kiện thăng cấp (Promotion Rules)
* **Cấp độ yêu cầu:** Nhân vật đạt từ **Level 10 trở lên** có thể thăng cấp bất cứ lúc nào bằng vật phẩm chuyên dụng (tối đa đạt Level 20 trước khi thăng cấp để tối ưu hóa chỉ số).
* **Tự động thăng cấp theo cốt truyện (Story Promotion):** Các nhân vật chủ chốt (Chúa Công / Thống Soái của mỗi phần) sẽ tự động thăng cấp tại một chương cao trào của chiến dịch (ví dụ: Ngô Quyền xưng Vương, Lê Lợi lên ngôi Hoàng Đế, Nguyễn Huệ lên ngôi Quang Trung) mà không tốn vật phẩm.
* **Vật phẩm thăng cấp thuần Việt:**
  * **Binh Phù (Military Tally):** Dành cho các lớp Bộ Binh, Thương Binh, Thuẫn Binh, Cung Thủ, Nỏ Thủ.
  * **Chiến Mã Lệnh (Warhorse Decree):** Dành cho các lớp Kỵ Binh, Tượng Binh.
  * **Sắc Phong Thần / Ấn Triện (Imperial Seal):** Dành cho các lớp Quân Sư, Thầy Thuốc, Đạo Sĩ, Thủy Quân, Nhạc Công.
  * **Thiên Mệnh Ấn (Mandate Seal):** Vật phẩm hiếm mở khóa các lớp **Bậc 3 (Tier 3 - Huyền Thoại)** ở giai đoạn cuối mỗi chiến dịch hoặc chế độ Thử Thách.

### 1.2. Tam giác khắc chế & Vũ khí đặc trưng
* **Vòng lặp cận chiến:** **Đao / Kiếm** (Cơ động, chính xác) > **Rìu / Chùy** (Sát thương phá giáp) > **Thương / Giáo** (Tầm đánh, kìm hãm kỵ binh) > **Đao / Kiếm**.
* **Vòng lặp tầm xa & thuật pháp:** **Cung / Nỏ** (Khắc chế Phi hành/Thủy quân, tầm bắn xa) > **Binh Pháp / Mưu Lược** (Sát thương tinh thần, debuff) > **Giáp Nặng / Thuẫn** (Kháng vật lý cao, yếu trước phép thuật/mưu kế).
* **Vũ khí đặc thù Đại Việt:** Hỏa Hổ (Súng phun lửa), Nỏ Liên Châu, Câu Liêm Thương (chuyên trị kỵ binh), Tượng Binh (voi chiến), Chiến Thuyền Mông Đồng.

---

## 2. SƠ ĐỒ CÂY THĂNG CẤP TỔNG QUÁT (CLASS TREES)

Mỗi lớp nhân vật cơ bản (Tier 1) có **2 nhánh lựa chọn thăng cấp (Tier 2)** mang bản sắc chiến thuật khác nhau, và hội tụ hoặc mở rộng lên **Bậc Huyền Thoại (Tier 3)**.

### 2.1. Nhánh Bộ Binh & Cận Chiến (Infantry)
1. **Kiếm Sĩ / Đao Khách (Swordsman)** `[Vũ khí: Kiếm/Đao]`
   * **Nhánh A — Kiếm Thánh / Đao Vương (Swordmaster):** Tốc độ cực cao, tỷ lệ bạo kích (Crit) lớn, né tránh vượt trội. *(Kỹ năng: Liên Hoàn Trảm, Né Đòn Tuyệt Đối)*.
   * **Nhánh B — Cấm Vệ Quân (Hero / Royal Guard):** Cân bằng công thủ, dùng thêm được Rìu/Thương, chuyên bảo vệ chủ tướng. *(Kỹ năng: Hộ Giá, Phản Kích Tức Thì)*.
2. **Thương Binh / Giáo Thủ (Spearman / Halberdier)** `[Vũ khí: Thương/Giáo]`
   * **Nhánh A — Thần Thương Tướng (Sentinel):** Chuyên gia xuyên giáp, tăng sát thương khi đứng đội hình hàng ngang. *(Kỹ năng: Phá Trận Thương, Xuyên Giáp)*.
   * **Nhánh B — Câu Liêm Vệ (Hook-Spear Vanguard):** Dùng Câu Liêm Thương chuyên khắc chế Kỵ Binh và Tượng Binh, kéo lùi đối thủ 1 ô. *(Kỹ năng: Chặt Chân Ngựa, Kéo Lùi)*.
3. **Sơn Cước / Phủ Binh (Axeman / Highland Warrior)** `[Vũ khí: Rìu/Chùy]`
   * **Nhánh A — Mãnh Tướng Sơn Lâm (Berserker):** Sát thương vật lý cao nhất game, vượt địa hình rừng núi không tốn điểm di chuyển. *(Kỹ năng: Cuồng Nộ, Bổ Sơn)*.
   * **Nhánh B — Dõng Sĩ Phá Thành (Warlord):** Dùng Rìu + Cung, chuyên phá công sự, cổng thành và đánh tầm trung. *(Kỹ năng: Phá Cửa Thành, Hét Vang Trời)*.
4. **Thuẫn Binh / Trọng Giáp (Armor Knight)** `[Vũ khí: Thương/Thuẫn]`
   * **Nhánh A — Thiết Giáp Tướng Quân (General):** Phòng thủ vật lý tuyệt đối, dùng được Thương + Đao + Rìu, chặn đứng mọi đợt xung phong. *(Kỹ năng: Bức Tường Thép, Khiên Chắn Đồng Đội)*.
   * **Nhánh B — Hỏa Công Trọng Vệ (Fire-Lance Guardian):** Kết hợp giáp nặng và Hỏa Hổ/Hỏa Đồng tầm ngắn, gây sát thương lan diện rộng. *(Kỹ năng: Hỏa Long Phun Lửa, Kháng Hỏa)*.

### 2.2. Nhánh Kỵ Binh & Tượng Binh (Cavalry & Elephant)
5. **Khinh Kỵ (Light Cavalry)** `[Vũ khí: Thương/Kiếm]`
   * **Nhánh A — Thiết Kỵ Xung Phong (Paladin):** Cơ động cao, có thể di chuyển tiếp sau khi tấn công (Canto), công thủ toàn diện. *(Kỹ năng: Xung Kích, Hồi Mã Thương)*.
   * **Nhánh B — Du Kỵ Cung Thủ (Bow Knight):** Dùng Kiếm + Cung trên lưng ngựa, cấu rỉa rồi rút lui an toàn. *(Kỹ năng: Bắn Tỉa Di Động, Tập Kích)*.
6. **Quản Tượng / Tượng Binh (Elephant Rider)** *(Đặc sản Đại Việt)* `[Vũ khí: Giáo Dài/Nỏ Lớn]`
   * **Nhánh A — Thiết Tượng Chiến Tướng (War Elephant General):** Máu và giáp cực khủng, giẫm đạp gây sát thương lan và làm choáng quân địch xung quanh. *(Kỹ năng: Voi Gầm Khiếp Đảm, Giẫm Đạp Đội Hình)*.
   * **Nhánh B — Thần Cơ Tượng Thủ (Artillery Elephant):** Đặt nỏ thần hoặc hỏa pháo trên lưng voi, bắn phá tầm xa cực mạnh. *(Kỹ năng: Hỏa Pháo Lưng Voi, Phá Công Sự)*.

### 2.3. Nhánh Tầm Xa & Công Thành (Ranged & Siege)
7. **Cung Thủ / Nỏ Thủ (Archer / Crossbowman)** `[Vũ khí: Cung/Nỏ]`
   * **Nhánh A — Thần Tiễn Thủ (Sniper):** Tầm bắn 2-3 ô, độ chính xác 100%, chuyên bắn hạ tướng địch và thủy quân từ xa. *(Kỹ năng: Bách Bộ Xuyên Dương, Bắn Xuyên Giáp)*.
   * **Nhánh B — Nỏ Liên Châu Vệ (Repeating Crossbowman):** Bắn 2-4 phát liên tiếp mỗi lượt, cực mạnh trước bộ binh giáp nhẹ. *(Kỹ năng: Mưa Tên Cổ Loa, Bắn Chặn Đầu)*.
8. **Công Thành Sư / Hỏa Khí Thủ (Engineer / Bombardier)** `[Vũ khí: Hỏa Hổ/Máy Bắn Đá]`
   * **Nhánh A — Thần Cơ Pháo Thủ (Master Cannoneer):** Sử dụng Hỏa Pháo và Hỏa Hổ tầm xa, gây sát thương nổ diện rộng (AoE) và đốt cháy địa hình. *(Kỹ năng: Hỏa Công Trận, Phá Thành Lũy)*.

### 2.4. Nhánh Thủy Quân (Naval Units - Đặc trưng sông nước Việt Nam)
9. **Thủy Binh (Mariner)** `[Vũ khí: Giáo Ngắn/Cung]`
   * **Nhánh A — Đô Đốc Thủy Sư (Admiral):** Di chuyển trên sông/biển như đất liền, tăng mạnh chỉ số khi đứng trên ô nước/bãi cọc. *(Kỹ năng: Thông Thạo Thủy Triều, Hỏa Công Thuyền Chiến)*.
   * **Nhánh B — Yết Kiêu Thủy Quỷ (Diver / Saboteur):** Tàng hình dưới nước, tiếp cận thuyền địch để đục thuyền (gây sát thương chuẩn bỏ qua giáp). *(Kỹ năng: Đục Thuyền Địch, Lặn Sâu)*.

### 2.5. Nhánh Quân Sư, Hỗ Trợ & Thuật Pháp (Tactician & Support)
10. **Mưu Sĩ / Văn Quan (Strategist)** `[Vũ khí: Binh Thư/Quạt Lông]`
    * **Nhánh A — Đại Quân Sư (Grand Tactician):** Dùng Binh Pháp (Hỏa công, Thủy công, Phong thuật) kết hợp Kiếm, buff chỉ số cho toàn quân trong phạm vi 3 ô. *(Kỹ năng: Bày Trận Bát Quái, Khích Lệ Tinh Thần)*.
    * **Nhánh B — Tế Tửu Quốc Tử Giám (Grand Scholar):** Chuyên giải trừ hiệu ứng xấu, làm giảm phòng thủ/sĩ khí quân địch bằng lời hịch/tâm lý chiến. *(Kỹ năng: Hịch Tướng Sĩ, Phá Vỡ Sĩ Khí)*.
11. **Thầy Thuốc / Đạo Sĩ (Healer / Mystic)** `[Vũ khí: Trượng/Bùa Chú]`
    * **Nhánh A — Thánh Y (Saint Physician):** Hồi máu diện rộng, giải độc, hồi sinh tạm thời hoặc tăng kháng phép cho đồng minh. *(Kỹ năng: Nam Dược Thần Hiệu, Cứu Khổ)*.
    * **Nhánh B — Pháp Sư Dân Gian (Folk Sorcerer):** Sử dụng bùa chú, sương mù, gọi gió/mưa làm thay đổi thời tiết bản đồ (tắt lửa hoặc tăng sát thương thủy công). *(Kỹ năng: Hô Phong Hoán Vũ, Mê Hồn Trận)*.
12. **Nhạc Công / Ca Nương (Bard / Performer)** `[Vũ khí: Trống Đồng/Đàn Nguyệt]`
    * **Nhánh A — Nhạc Sư Triều Đình (Royal Musician):** Đánh trống thúc quân giúp 1 đồng minh đã hành động được đi thêm 1 lượt nữa (Refresh), tăng sĩ khí toàn bản đồ. *(Kỹ năng: Trống Trận Mê Linh, Khúc Khải Hoàn)*.

---

## 3. BẢNG THĂNG CẤP CHI TIẾT CHO TỪNG DANH TƯỚNG (10 PHẦN CHIẾN DỊCH)

> ✎ Cập nhật 05/12/2026 theo [gdd-10-phan.md](gdd-10-phan.md): phần, nhân vật và vai trò lấy từ GDD; lớp cơ bản chọn theo vai trò ở GDD, nhánh và bậc theo mục 2. Tên lớp *Huyền Thoại* là tên game đặt, chỉ trùng chức tước trong sử khi có ghi chú năm. Nhân vật *(không đánh)* không có cây thăng cấp.

### PHẦN 1: SÓNG DẬY BẠCH ĐẰNG GIANG (Ngô Quyền, 931–944)
| Nhân Vật | Vai Trò | Lớp Cơ Bản (Tier 1) | Nhánh Thăng Cấp Chuẩn (Tier 2) | Nhánh Thay Thế (Tier 2 Alt) | Lớp Huyền Thoại (Tier 3) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Ngô Quyền** | Chủ Tướng (Lord) | Kiếm Sĩ | **Ngô Vương** *(Kiếm/Thương; thăng theo cốt truyện ở Ch.9, xưng vương năm 939)* | — | **Bạch Đằng Thánh Vương** |
| **Dương Tam Kha** | Hộ Vệ Nặng (Jagen, rời đội cuối phần) | Sơn Cước | **Mãnh Tướng Sơn Lâm** *(Đại Đao/Rìu)* | Thiết Giáp Tướng Quân | **Bình Vương Chiến Thần** |
| **Đinh Công Trứ** | Kỵ Binh Nhẹ (Cavalier) | Khinh Kỵ | **Thiết Kỵ Xung Phong** *(Thương/Kiếm)* | Du Kỵ Cung Thủ | **Hoan Châu Thứ Sử** |
| **Nỏ thủ Ái Châu** *(không định danh)* | Xạ Thủ (Archer) | Cung Thủ | **Thần Tiễn Thủ** *(Cung/Nỏ)* | Nỏ Liên Châu Vệ | — |
| **Dương Như Ngọc** *(truyền thuyết)* | Mưu Sĩ / Y Sư | Thầy Thuốc | **Thánh Y** *(Trượng)* | Đại Quân Sư | **Ngô Vương Hậu** |
| **Nguyễn Tất Tố** *(truyền thuyết, gia nhập Ch.6)* | Thủy Quân (Corsair) | Thủy Binh | **Đô Đốc Thủy Sư** *(Giáo/Cung)* | Yết Kiêu Thủy Quỷ | **Bạch Đằng Thủy Sư** |

---

### PHẦN 2: CỜ LAU DỰNG ĐẾ NGHIỆP (Đinh Bộ Lĩnh, 950–979)
| Nhân Vật | Vai Trò | Lớp Cơ Bản (Tier 1) | Nhánh Thăng Cấp Chuẩn (Tier 2) | Nhánh Thay Thế (Tier 2 Alt) | Lớp Huyền Thoại (Tier 3) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Đinh Bộ Lĩnh** | Chủ Tướng (Lord) | Sơn Cước | **Vạn Thắng Vương** *(Rìu/Kiếm; thăng theo cốt truyện sau khi dẹp sứ quân)* | — | **Đinh Tiên Hoàng Đế** *(lên ngôi năm 968)* |
| **Đinh Điền** | Kiếm Khách (Cain) | Kiếm Sĩ | **Kiếm Thánh / Đao Vương** *(Kiếm)* | Cấm Vệ Quân | **Ngoại Giáp Tướng Quân** |
| **Nguyễn Bặc** | Trọng Giáp (Abel) | Thuẫn Binh | **Thiết Giáp Tướng Quân** *(Thương/Rìu/Đao)* | Thần Thương Tướng | **Định Quốc Công** |
| **Lưu Cơ** | Mưu Sĩ (Tactician) | Mưu Sĩ | **Đại Quân Sư** *(Binh Thư/Kiếm)* | Tế Tửu Quốc Tử Giám | **Đô Hộ Phủ Sĩ Sư** |
| **Trịnh Tú** | Trinh Sát (Assassin) | Kiếm Sĩ | **Kiếm Thánh / Đao Vương** *(Kiếm; giữ Ẩn Thân)* | Du Kỵ Cung Thủ | **Thái Sư Khai Quốc** |
| **Phạm Bạch Hổ** *(Phạm Phòng Át, gia nhập Ch.4)* | Mãnh Tướng Kỵ Binh | Khinh Kỵ | **Thiết Kỵ Xung Phong** *(Thương/Kiếm)* | Cấm Vệ Quân | **Thân Vệ Tướng Quân** |
| **Lê Hoàn** *(gia nhập Ch.8, sang Phần 3)* | Tướng Mạnh Giữa Phần | Thương Binh | **Thập Đạo Tướng Quân** *(Thương/Kiếm/Thủy; thăng theo cốt truyện, chức trao năm 971)* | — | *(xem Phần 3)* |

---

### PHẦN 3: PHÁ TỐNG BÌNH CHIÊM (Lê Hoàn, 979–1005)
| Nhân Vật | Vai Trò | Lớp Cơ Bản (Tier 1) | Nhánh Thăng Cấp Chuẩn (Tier 2) | Nhánh Thay Thế (Tier 2 Alt) | Lớp Huyền Thoại (Tier 3) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Lê Hoàn** | Chủ Tướng (Lord) | *(từ Phần 2)* Thập Đạo Tướng Quân | **Nhiếp Chính Phó Vương** *(thăng theo cốt truyện, năm 979)* | — | **Lê Đại Hành Hoàng Đế** *(lên ngôi năm 980)* |
| **Dương Vân Nga** | Hỗ Trợ (Buffer, không đánh) | Nhạc Công | **Nhạc Sư Triều Đình** *(dùng làm lớp hỗ trợ)* | — | **Hoàng Thái Hậu** |
| **Phạm Cự Lạng** | Đại Tướng (Paladin) | Khinh Kỵ | **Thiết Kỵ Xung Phong** *(Thương/Đao)* | Thiết Giáp Tướng Quân | **Thái Úy Đại Tướng** |
| **Hồng Hiến** *(tới Ch.3)* | Quốc Sư (Sage) | Mưu Sĩ | **Đại Quân Sư** *(Binh Thư)* | Pháp Sư Dân Gian | — |
| **Ngô Tử Canh & Từ Mục** *(từ Ch.8)* | Bộ Đôi Sứ Giả (Rogues) | Kiếm Sĩ | **Cấm Vệ Quân** *(Kiếm; giữ Cải Trang)* | Tế Tửu Quốc Tử Giám | — |
| **Lý Công Uẩn** *(gia nhập Ch.11, sang Phần 4)* | Tướng Trẻ (Est) | Thương Binh | **Thần Thương Tướng** *(Thương)* | Thiết Kỵ Xung Phong | *(xem Phần 4)* |

---

### PHẦN 4: CHIẾU DỜI ĐÔ KHAI SÁNG (Lý Công Uẩn, 1005–1028)
| Nhân Vật | Vai Trò | Lớp Cơ Bản (Tier 1) | Nhánh Thăng Cấp Chuẩn (Tier 2) | Nhánh Thay Thế (Tier 2 Alt) | Lớp Huyền Thoại (Tier 3) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Lý Công Uẩn** | Chủ Tướng (Lord) | *(từ Phần 3)* Thần Thương Tướng | **Điện Tiền Chỉ Huy Sứ** *(thăng theo cốt truyện)* | — | **Lý Thái Tổ Hoàng Đế** *(lên ngôi năm 1009)* |
| **Thiền Sư Vạn Hạnh** | Quốc Sư (Sage) | Thầy Thuốc | **Pháp Sư Dân Gian** *(Trượng; giữ Sấm Ký Tiên Tri)* | Thánh Y | **Quốc Sư Cổ Pháp** |
| **Đào Cam Mộc** | Thái Sư (Tactician/Bard) | Mưu Sĩ | **Tế Tửu Quốc Tử Giám** *(Binh Thư)* | Đại Quân Sư | **Nghĩa Tín Hầu** |
| **Lê Phụng Hiểu** | Võ Vệ Tướng Quân (Berserker) | Sơn Cước | **Mãnh Tướng Sơn Lâm** *(Rìu)* | Cấm Vệ Quân | **Đô Thống Thượng Tướng Quân** |
| **Lý Nhân Nghĩa** | Thân Vệ Kỵ Binh (Paladin) | Khinh Kỵ | **Thiết Kỵ Xung Phong** *(Thương/Kiếm)* | Cấm Vệ Quân | **Trung Quân Hộ Giá** |
| **Lý Phật Mã** *(gia nhập Ch.7)* | Hoàng Tử (Est) | Kiếm Sĩ | **Cấm Vệ Quân** *(Kiếm/Thương)* | Thiết Kỵ Xung Phong | **Lý Thái Tông Hoàng Đế** |

---

### PHẦN 5: NAM QUỐC SƠN HÀ (Lý Thường Kiệt, 1069–1077)
| Nhân Vật | Vai Trò | Lớp Cơ Bản (Tier 1) | Nhánh Thăng Cấp Chuẩn (Tier 2) | Nhánh Thay Thế (Tier 2 Alt) | Lớp Huyền Thoại (Tier 3) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Lý Thường Kiệt** | Chủ Tướng (Lord) | Kiếm Sĩ | **Thái Úy Đại Tướng Quân** *(Kiếm/Binh Thư/Thủy; thăng theo cốt truyện)* | — | **Việt Quốc Công** |
| **Tông Đản** | Tù Trưởng Quảng Nguyên (Berserker) | Sơn Cước | **Mãnh Tướng Sơn Lâm** *(Rìu)* | Du Kỵ Cung Thủ | **Khê Động Đô Thống** |
| **Thân Cảnh Phúc** | Phò Mã, Kỵ Xạ Rừng Sâu (Bow Knight) | Khinh Kỵ | **Du Kỵ Cung Thủ** *(Cung/Kiếm)* | Thần Tiễn Thủ | **Phò Mã Du Kích Tướng** |
| **Lý Kế Nguyên** | Thủy Quân Đô Đốc (Admiral) | Thủy Binh | **Đô Đốc Thủy Sư** *(Giáo/Cung)* | Yết Kiêu Thủy Quỷ | **Thủy Sư Đô Đốc** |
| **Hoàng Kim Mãn & Lưu Kỷ** | Phiên Thần Biên Giới (Twin Guardians) | Thuẫn Binh | **Thiết Giáp Tướng Quân** *(Thương/Đao)* | Thần Thương Tướng | **Trấn Biên Phiên Thần** |
| **Vua Lý Nhân Tông** | Hỗ Trợ (Buffer, không đánh) | Nhạc Công | **Nhạc Sư Triều Đình** *(dùng làm lớp hỗ trợ)* | — | — |

---

### PHẦN 6: HÀO KHÍ ĐÔNG A (Trần Hưng Đạo, 1257–1288)
| Nhân Vật | Vai Trò | Lớp Cơ Bản (Tier 1) | Nhánh Thăng Cấp Chuẩn (Tier 2) | Nhánh Thay Thế (Tier 2 Alt) | Lớp Huyền Thoại (Tier 3) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Trần Hưng Đạo** | Chủ Tướng (Lord) | Kiếm Sĩ | **Quốc Công Tiết Chế** *(Kiếm/Binh Thư/Thương; thăng theo cốt truyện)* | — | **Hưng Đạo Đại Vương** |
| **Yết Kiêu** *(truyền thuyết, ghi nhãn)* | Thủy Biệt Kích | Thủy Binh | **Yết Kiêu Thủy Quỷ** *(Giáo Ngắn)* | Đô Đốc Thủy Sư | **Thủy Thần Đô Thống** |
| **Dã Tượng** | Tượng Binh Thống Lĩnh | Quản Tượng | **Thiết Tượng Chiến Tướng** *(Giáo Dài)* | ✎ Tượng Nỏ Thủ *(GDD: Thần Cơ Tượng Thủ; súng thần cơ chưa có ở thế kỷ XIII)* | **Tượng Binh Đại Tướng** |
| **Trần Quang Khải** | Thượng Tướng Thái Sư (Paladin) | Khinh Kỵ | **Thiết Kỵ Xung Phong** *(Kiếm/Thương)* | Đại Quân Sư | **Chiêu Minh Đại Vương** |
| **Phạm Ngũ Lão** | Tướng Tiên Phong (Hero) | Thương Binh | **Thần Thương Tướng** *(Thương; giữ Hoành Sóc)* | Câu Liêm Vệ | **Điện Súy Thượng Tướng** |
| **Trần Nhật Duật** | Chiêu Văn Vương (Sage/Diplomat) | Mưu Sĩ | **Tế Tửu Quốc Tử Giám** *(Binh Thư)* | Du Kỵ Cung Thủ | **Chiêu Văn Đại Vương** |
| **Trần Quốc Toản** | Hoài Văn Hầu (Young Prodigy) | Khinh Kỵ | **Thiết Kỵ Xung Phong** *(Thương/Kiếm)* | Kiếm Thánh | **Hoài Văn Vương** |
| **Trần Khánh Dư** | Nhân Huệ Vương (Corsair) | Thủy Binh | **Đô Đốc Thủy Sư** *(Giáo/Cung)* | Yết Kiêu Thủy Quỷ | **Phiêu Kỵ Đại Tướng Quân** |

---

### PHẦN 7: HOÀNG HÔN TRIỀU TRẦN (Trần Khát Chân, 1377–1399)
| Nhân Vật | Vai Trò | Lớp Cơ Bản (Tier 1) | Nhánh Thăng Cấp Chuẩn (Tier 2) | Nhánh Thay Thế (Tier 2 Alt) | Lớp Huyền Thoại (Tier 3) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Trần Khát Chân** | Chủ Tướng (Lord) | Kiếm Sĩ | **Long Tiệp Thượng Tướng Quân** *(Đại Đao/Súng Thần Cơ; thăng theo cốt truyện sau trận Hải Triều 1390)* | — | **Bình Chiêm Đại Tướng** |
| **Phạm Ngưu Tất & Phạm Tổ Thu** | Phó Tướng (Twin Knights) | Thuẫn Binh | **Thiết Giáp Tướng Quân** *(Thương/Đao)* | Cấm Vệ Quân | — |
| **Hồ Nguyên Trừng** *(Ch.5–7)* | Nhà Chế Tạo (Artificer) | Công Thành Sư | **Thần Cơ Pháo Thủ** *(Hỏa Pháo/Hỏa Hổ)* | — | — |
| **Hà Đức Lân** *(từ Ch.3; ✎ Toàn thư: quan Hành khiển)* | Mưu Sĩ (Tactician) | Mưu Sĩ | **Đại Quân Sư** *(Binh Thư/Kiếm)* | Tế Tửu Quốc Tử Giám | — |
| **Lương Nguyên Bưu** *(từ Ch.3)* | Trinh Sát (Rogue) | Kiếm Sĩ | **Kiếm Thánh / Đao Vương** *(Kiếm)* | Du Kỵ Cung Thủ | — |
| **Trần Nguyên Hãn** *(Ch.8, 10: khách, không đánh)* | Hậu Duệ Nhà Trần | — | — | — | *(chiến đấu từ Phần 8)* |

---

### PHẦN 8: BÌNH NGÔ ĐẠI CÁO (Lê Lợi & Nguyễn Trãi, 1416–1428)
| Nhân Vật | Vai Trò | Lớp Cơ Bản (Tier 1) | Nhánh Thăng Cấp Chuẩn (Tier 2) | Nhánh Thay Thế (Tier 2 Alt) | Lớp Huyền Thoại (Tier 3) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Lê Lợi** | Chủ Tướng (Lord) | Kiếm Sĩ | **Bình Định Vương** *(Kiếm/Thương; thăng theo cốt truyện)* | — | **Lê Thái Tổ Hoàng Đế** |
| **Nguyễn Trãi** | Quân Sư Tối Cao (Grand Tactician) | Mưu Sĩ | **Tế Tửu Quốc Tử Giám** *(Bình Ngô Sách; giữ Tâm Công)* | Đại Quân Sư | **Ức Trai Đại Quân Sư** |
| **Lê Lai** *(truyền thuyết, ghi nhãn)* | Tướng Hộ Vệ (Jagen) | Thuẫn Binh | **Cấm Vệ Quân** *(Kiếm/Thương; giữ Hộ Giá)* | Thiết Giáp Tướng Quân | **Trung Túc Vương** |
| **Trần Nguyên Hãn** *(gia nhập Ch.4, từ Phần 7)* | Tướng Kỵ (Legacy Paladin) | Khinh Kỵ | **Thiết Kỵ Xung Phong** *(Thương/Kiếm)* | Đô Đốc Thủy Sư | **Tả Tướng Quốc** |
| **Nguyễn Xí** | Tướng Cảm Tử (Berserker) | Sơn Cước | **Mãnh Tướng Sơn Lâm** *(Rìu)* | Quản Tượng | **Cương Quốc Công** |
| **Đinh Lễ & Lý Triện** *(✎ Ch.3–7; cùng nhánh: Lê Nhân Chú)* | Tiên Phong (Twin Vanguards) | Thương Binh | **Thần Thương Tướng** *(Thương)* | Thiết Kỵ Xung Phong | — |
| **Phạm Văn Xảo** | Tướng Chặn Viện (Sniper) | Cung Thủ | **Thần Tiễn Thủ** *(Cung)* | Nỏ Liên Châu Vệ | **Đại Tư Mã** |
| ✎ **Lê Sát** *(Ch.9, 11; thêm 06/12/2026)* | Tướng Phục Binh | Kiếm Sĩ | **Cấm Vệ Quân** *(Kiếm/Thương)* | Kiếm Thánh / Đao Vương | — |

---

### PHẦN 9: TRƯỜNG LŨY TRẤN NAM (Đào Duy Từ, 1625–1660)
| Nhân Vật | Vai Trò | Lớp Cơ Bản (Tier 1) | Nhánh Thăng Cấp Chuẩn (Tier 2) | Nhánh Thay Thế (Tier 2 Alt) | Lớp Huyền Thoại (Tier 3) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Đào Duy Từ** | Chủ Tướng (Lord) | Mưu Sĩ | **Lộc Khê Hầu** *(Binh Thư/Công Sự; thăng theo cốt truyện)* | — | **Hổ Trướng Khu Cơ Tổ Sư** |
| **Chúa Sãi Nguyễn Phúc Nguyên** | Chúa (Ruler, không đánh) | — | — | — | — |
| **Nguyễn Hữu Dật** *(từ Ch.3)* | Học Trò (Sage) | Mưu Sĩ | **Đại Quân Sư** *(Binh Thư; giữ Nghi Binh Kế)* | Tế Tửu Quốc Tử Giám | **Chiêu Quận Công** |
| **Nguyễn Hữu Tiến** *(từ Ch.4; ✎ game: từ Ch.6)* | Tiên Phong (Paladin) | Khinh Kỵ | **Thiết Kỵ Xung Phong** *(Thương/Kiếm)* | Thần Thương Tướng | **Tiết Chế Đàng Trong** |
| **Mạc Cảnh Huống** | Lão Tướng Trấn Biên (Jagen) | Thuẫn Binh | **Thiết Giáp Tướng Quân** *(Thương/Đao)* | — | — |
| ~~**Joao da Cruz**~~ ✎ *(bỏ: tới Đàng Trong khoảng 1658; game dùng pháo thủ Nội pháo tượng không tên)* | Thợ Đúc Súng (Master Cannoneer) | Công Thành Sư | **Thần Cơ Pháo Thủ** *(Hỏa Pháo)* | — | — |

---

### PHẦN 10: ÁO VẢI CỜ ĐÀO (Quang Trung – Nguyễn Huệ, 1771–1789)
| Nhân Vật | Vai Trò | Lớp Cơ Bản (Tier 1) | Nhánh Thăng Cấp Chuẩn (Tier 2) | Nhánh Thay Thế (Tier 2 Alt) | Lớp Huyền Thoại (Tier 3) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Nguyễn Huệ** | Chủ Tướng (Lord) | Kiếm Sĩ | **Bắc Bình Vương** *(Đại Đao/Hỏa Hổ; thăng theo cốt truyện năm 1786)* | — | **Quang Trung Hoàng Đế** *(lên ngôi năm 1788)* |
| ~~**Bùi Thị Xuân**~~ ✎ *(không ra trận, Shan chốt 05/12/2026)* | Nữ Đô Đốc Tượng Binh (Elephant Lord) | Quản Tượng | **Thiết Tượng Chiến Tướng** *(Song Kiếm/Voi)* | Kiếm Thánh | **Tây Sơn Nữ Kiệt** |
| ~~**Trần Quang Diệu**~~ ✎ *(không ra trận)* | Đại Đô Đốc (Paladin) | Khinh Kỵ | **Thiết Kỵ Xung Phong** *(Thương/Kiếm)* | Thiết Giáp Tướng Quân | **Thiếu Phó Đại Tướng** |
| **Ngô Thì Nhậm** *(từ Ch.7; ✎ game: Ch.7–8)* | Quân Sư Bắc Hà (Grand Strategist) | Mưu Sĩ | **Đại Quân Sư** *(Binh Thư; giữ Kế Sách Tam Điệp)* | Tế Tửu Quốc Tử Giám | **Binh Bộ Thượng Thư** |
| **Võ Văn Dũng & Nguyễn Văn Tuyết** *(từ Ch.4; ✎ game: chỉ Nguyễn Văn Tuyết, Ch.7–8; Võ Văn Dũng không ra trận)* | Biệt Kích (Twin Assassins) | Kiếm Sĩ | **Kiếm Thánh / Đao Vương** *(Đại Đao)* | Du Kỵ Cung Thủ | **Đại Đô Đốc Tây Sơn** |

---

## 4. HỆ THỐNG KỸ NĂNG ĐẶC TRƯNG (CLASS SKILLS)

Mỗi lớp nhân vật khi đạt cấp độ nhất định sẽ học được kỹ năng bị động (Passive) hoặc chủ động (Active) để tạo chiều sâu chiến thuật:

* **Level 1 (Tier 1):** Kỹ năng nền tảng (Ví dụ: *Phá Giáp*, *Bắn Xa*, *Bơi Lội*, *Hồi Máu*).
* **Level 10 (Tier 1):** Kỹ năng chiến thuật cơ bản (Ví dụ: *Hộ Giá*, *Phản Kích*, *Vượt Rừng*).
* **Level 5 (Tier 2 - Sau thăng cấp):** Kỹ năng chuyên hóa nhánh (Ví dụ: *Hỏa Long Phun Lửa*, *Chặt Chân Ngựa*, *Đục Thuyền Địch*).
* **Level 15 (Tier 2 - Sau thăng cấp):** Kỹ năng tối thượng của nhánh (Ví dụ: *Voi Gầm Khiếp Đảm*, *Mưa Tên Cổ Loa*, *Bày Trận Bát Quái*).
* **Tier 3 (Huyền Thoại):** Kỹ năng độc quyền mang tên lịch sử của từng vị tướng (Ví dụ: *Bạch Đằng Thủy Trận* của Ngô Quyền, *Hịch Tướng Sĩ* của Trần Quốc Tuấn, *Hành Quân Thần Tốc* của Quang Trung).
