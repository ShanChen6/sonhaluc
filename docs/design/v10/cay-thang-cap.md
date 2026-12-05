# HỆ THỐNG NGHỀ NGHIỆP & CÂY THĂNG CẤP NHÂN VẬT (CLASS TREE & PROMOTION SYSTEM)
**Dự án:** Game Chiến Thuật Lịch Sử Việt Nam (10 Phần Chiến Dịch)  
**Thể loại:** Tactical RPG (Phong cách Fire Emblem)  
**Tài liệu bổ sung:** Chi tiết hóa hệ thống binh chủng, nhánh thăng cấp (Class Promotion), vũ khí sử dụng, kỹ năng đặc trưng và định hướng phát triển cho hơn 60 danh tướng qua 10 triều đại.

> ✎ **Ghi chú 05/12/2026:** danh sách phần và nhân vật ở mục 3 lệch với [gdd-10-phan.md](gdd-10-phan.md); **GDD 10 phần là chuẩn** cho phần, chương và nhân vật. Mục 1, 2, 4 (quy tắc, cây nhánh, kỹ năng) dùng chung. Bảng mục 3 chỉ dùng cho binh chủng của nhân vật có trong GDD; các dòng trái lịch sử (Đỗ Cảnh Thạc làm quân sư của Ngô Quyền, Kiều Công Hãn ở Phần 1) không dùng.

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

### PHẦN 1: SÓNG DẬY BẠCH ĐẰNG GIANG (Ngô Quyền & Tiền Ngô Vương)
| Nhân Vật | Vai Trò | Lớp Cơ Bản (Tier 1) | Nhánh Thăng Cấp Chuẩn (Tier 2) | Nhánh Thay Thế (Tier 2 Alt) | Lớp Huyền Thoại (Tier 3) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Ngô Quyền** | Chủ Tướng | Kiếm Sĩ | **Tiền Ngô Vương** *(Kiếm/Thương/Binh Pháp)* | Thiết Kỵ Xung Phong | **Bạch Đằng Thánh Vương** |
| **Dương Tam Kha** | Tướng Tiên Phong | Sơn Cước | **Mãnh Tướng Sơn Lâm** *(Rìu)* | Cấm Vệ Quân | **Bình Vương Chiến Thần** |
| **Đỗ Cảnh Thạc** | Quân Sư / Hậu Cần | Mưu Sĩ | **Đại Quân Sư** *(Binh Thư/Kiếm)* | Thiết Giáp Tướng Quân | **Độc Nhĩ Đại Vương** |
| **Ngô Xương Ngập** | Thiếu Tướng | Thương Binh | **Thần Thương Tướng** *(Thương)* | Thiết Kỵ Xung Phong | **Thiên Sách Vương** |
| **Ngô Xương Văn** | Thiếu Tướng | Kiếm Sĩ | **Cấm Vệ Quân** *(Kiếm/Rìu)* | Đại Quân Sư | **Nam Tấn Vương** |
| **Kiều Công Hãn** | Tướng Thủy Bộ | Thủy Binh | **Đô Đốc Thủy Sư** *(Giáo/Cung)* | Thần Tiễn Thủ | **Thủy Chiến Đô Thống** |

---

### PHẦN 2: VẠN THẮNG VƯƠNG BÌNH THẬP NHỊ SỨ QUÂN (Đinh Bộ Lĩnh)
| Nhân Vật | Vai Trò | Lớp Cơ Bản (Tier 1) | Nhánh Thăng Cấp Chuẩn (Tier 2) | Nhánh Thay Thế (Tier 2 Alt) | Lớp Huyền Thoại (Tier 3) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Đinh Bộ Lĩnh** | Chủ Tướng | Sơn Cước | **Vạn Thắng Vương** *(Rìu/Kiếm/Chỉ Huy)* | Thiết Tượng Chiến Tướng | **Đại Thắng Minh Hoàng Đế** |
| **Đinh Liễn** | Phó Tướng | Khinh Kỵ | **Thiết Kỵ Xung Phong** *(Thương/Kiếm)* | Cấm Vệ Quân | **Nam Việt Vương** |
| **Nguyễn Bặc** | Khai Quốc Công Thần | Thuẫn Binh | **Thiết Giáp Tướng Quân** *(Thương/Rìu/Đao)* | Thần Thương Tướng | **Định Quốc Công** |
| **Đinh Điền** | Tướng Tiên Phong | Thương Binh | **Thần Thương Tướng** *(Thương)* | Mãnh Tướng Sơn Lâm | **Ngoại Giáp Tướng Quân** |
| **Trịnh Tú** | Mưu Sĩ | Mưu Sĩ | **Tế Tửu Quốc Tử Giám** *(Binh Thư)* | Đại Quân Sư | **Thái Sư Khai Quốc** |
| **Lưu Cơ** | Tướng Trấn Thành | Cung Thủ | **Thần Tiễn Thủ** *(Cung)* | Thiết Giáp Tướng Quân | **Đô Hộ Phủ Sĩ Sư** |

---

### PHẦN 3: PHÁ TỐNG BÌNH CHIÊM (Lê Hoàn & Nhà Tiền Lê)
| Nhân Vật | Vai Trò | Lớp Cơ Bản (Tier 1) | Nhánh Thăng Cấp Chuẩn (Tier 2) | Nhánh Thay Thế (Tier 2 Alt) | Lớp Huyền Thoại (Tier 3) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Lê Hoàn** | Chủ Tướng | Thương Binh | **Thập Đạo Tướng Quân** *(Thương/Kiếm/Thủy)* | Thiết Giáp Tướng Quân | **Đại Hành Hoàng Đế** |
| **Phạm Cự Lạng** | Đại Tướng | Thuẫn Binh | **Thiết Giáp Tướng Quân** *(Thương/Đao)* | Cấm Vệ Quân | **Thái Úy Đại Tướng** |
| **Từ Mục** | Quân Sư | Mưu Sĩ | **Đại Quân Sư** *(Binh Thư/Kiếm)* | Pháp Sư Dân Gian | **Quân Sư Thần Toán** |
| **Phạm Hạp** | Tướng Đối Địch/Thu Phục | Khinh Kỵ | **Thiết Kỵ Xung Phong** *(Thương/Kiếm)* | Du Kỵ Cung Thủ | **Vệ Quốc Tướng Quân** |
| **Thiền Sư Khuông Việt** | Hỗ Trợ Tinh Thần | Thầy Thuốc | **Pháp Sư Dân Gian** *(Bùa Chú/Trượng)* | Thánh Y | **Quốc Sư Đại Việt** |

---

### PHẦN 4: NAM QUỐC SƠN HÀ (Lý Thường Kiệt & Nhà Lý)
| Nhân Vật | Vai Trò | Lớp Cơ Bản (Tier 1) | Nhánh Thăng Cấp Chuẩn (Tier 2) | Nhánh Thay Thế (Tier 2 Alt) | Lớp Huyền Thoại (Tier 3) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Lý Thường Kiệt** | Thống Soái | Kiếm Sĩ | **Thái Úy Thống Soái** *(Kiếm/Binh Thư/Thủy)* | Đô Đốc Thủy Sư | **Việt Quốc Công** |
| **Tông Đản** | Tướng Biên Ải | Sơn Cước | **Mãnh Tướng Sơn Lâm** *(Rìu)* | Du Kỵ Cung Thủ | **Khê Động Đô Thống** |
| **Thân Cảnh Phúc** | Tướng Du Kích | Cung Thủ | **Thần Tiễn Thủ** *(Cung)* | Nỏ Liên Châu Vệ | **Phò Mã Du Kích Tướng** |
| **Lý Kế Nguyên** | Đô Đốc Thủy Quân | Thủy Binh | **Đô Đốc Thủy Sư** *(Giáo/Cung)* | Yết Kiêu Thủy Quỷ | **Thủy Sư Đô Đốc** |
| **Lưu Kỷ** | Tướng Sơn Cước | Quản Tượng | **Thiết Tượng Chiến Tướng** *(Giáo Dài)* | Dõng Sĩ Phá Thành | **Trấn Biên Tượng Tướng** |
| **Lý Đạo Thành** | Văn Thần Hậu Phương | Mưu Sĩ | **Tế Tửu Quốc Tử Giám** *(Binh Thư)* | Thánh Y | **Thái Sư Hiền Thần** |

---

### PHẦN 5: SÁT THÁT HƯNG ĐẠO VƯƠNG (Trần Quốc Tuấn & Nhà Trần)
| Nhân Vật | Vai Trò | Lớp Cơ Bản (Tier 1) | Nhánh Thăng Cấp Chuẩn (Tier 2) | Nhánh Thay Thế (Tier 2 Alt) | Lớp Huyền Thoại (Tier 3) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Trần Quốc Tuấn** | Quốc Công Tiết Chế | Kiếm Sĩ | **Hưng Đạo Đại Vương** *(Kiếm/Binh Thư/Thương)* | Đại Quân Sư | **Đức Thánh Trần** |
| **Trần Quang Khải** | Thượng Tướng | Mưu Sĩ | **Đại Quân Sư** *(Binh Thư/Kiếm)* | Cấm Vệ Quân | **Chiêu Minh Đại Vương** |
| **Trần Nhật Duật** | Tướng Ngoại Giao/Chiến | Khinh Kỵ | **Du Kỵ Cung Thủ** *(Cung/Kiếm)* | Tế Tửu Quốc Tử Giám | **Chiêu Văn Vương** |
| **Phạm Ngũ Lão** | Tướng Tiên Phong | Thương Binh | **Câu Liêm Vệ** *(Câu Liêm Thương)* | Thần Thương Tướng | **Điện Súy Thượng Tướng** |
| **Yết Kiêu** | Đặc Công Thủy Chiến | Thủy Binh | **Yết Kiêu Thủy Quỷ** *(Giáo Ngắn)* | Đô Đốc Thủy Sư | **Thủy Thần Đô Thống** |
| **Dã Tượng** | Tướng Quản Tượng | Quản Tượng | **Thiết Tượng Chiến Tướng** *(Giáo Dài)* | Thần Cơ Tượng Thủ | **Tượng Binh Đại Tướng** |
| **Trần Quốc Toản** | Thiếu Niên Anh Hùng | Khinh Kỵ | **Thiết Kỵ Xung Phong** *(Thương/Kiếm)* | Kiếm Thánh | **Hoài Văn Vương** |

---

### PHẦN 6: HỒ TRIỀU CẢI CÁCH & THÀNH NHÀ HỒ (Hồ Quý Ly)
| Nhân Vật | Vai Trò | Lớp Cơ Bản (Tier 1) | Nhánh Thăng Cấp Chuẩn (Tier 2) | Nhánh Thay Thế (Tier 2 Alt) | Lớp Huyền Thoại (Tier 3) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hồ Quý Ly** | Nhiếp Chính / Vua | Mưu Sĩ | **Thái Thượng Hoàng** *(Binh Thư/Hỏa Khí)* | Thiết Giáp Tướng Quân | **Đại Ngu Quốc Chủ** |
| **Hồ Nguyên Trừng** | Chế Tạo Thần Cơ Súng | Công Thành Sư | **Thần Cơ Pháo Thủ** *(Hỏa Pháo/Hỏa Hổ)* | Đại Quân Sư | **Thần Cơ Tổ Sư** |
| **Hồ Hán Thương** | Vua Nhà Hồ | Kiếm Sĩ | **Cấm Vệ Quân** *(Kiếm/Rìu)* | Thần Cơ Pháo Thủ | **Đại Ngu Hoàng Đế** |
| **Trần Khát Chân** | Danh Tướng Cựu Triều | Cung Thủ | **Thần Tiễn Thủ** *(Cung)* | Thiết Kỵ Xung Phong | **Bình Chiêm Đại Tướng** |
| **Đặng Tất** | Tướng Trấn Thủ Thuận Hóa | Thuẫn Binh | **Hỏa Công Trọng Vệ** *(Thuẫn/Hỏa Hổ)* | Thiết Giáp Tướng Quân | **Quốc Công Trấn Nam** |

---

### PHẦN 7: BÌNH NGÔ KHỞI NGHĨA LAM SƠN (Lê Lợi & Nguyễn Trãi)
| Nhân Vật | Vai Trò | Lớp Cơ Bản (Tier 1) | Nhánh Thăng Cấp Chuẩn (Tier 2) | Nhánh Thay Thế (Tier 2 Alt) | Lớp Huyền Thoại (Tier 3) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Lê Lợi** | Bình Định Vương | Kiếm Sĩ | **Bình Định Vương** *(Thuận Thiên Kiếm)* | Cấm Vệ Quân | **Lê Thái Tổ Hoàng Đế** |
| **Nguyễn Trãi** | Quân Sư Tối Cao | Mưu Sĩ | **Tế Tửu Quốc Tử Giám** *(Bình Ngô Sách)* | Đại Quân Sư | **Ức Trai Đại Quân Sư** |
| **Lê Lai** | Tướng Cảm Tử | Khinh Kỵ | **Thiết Kỵ Xung Phong** *(Thương/Kiếm)* | Cấm Vệ Quân | **Trung Túc Vương** |
| **Nguyễn Xí** | Hổ Tướng Lam Sơn | Sơn Cước | **Mãnh Tướng Sơn Lâm** *(Rìu)* | Quản Tượng | **Cương Quốc Công** |
| **Đinh Liệt** | Tướng Mưu Lược | Thương Binh | **Thần Thương Tướng** *(Thương)* | Đại Quân Sư | **Á Quận Vương** |
| **Lê Sát** | Tướng Xung Phong | Thuẫn Binh | **Thiết Giáp Tướng Quân** *(Rìu/Thương)* | Dõng Sĩ Phá Thành | **Đại Tư Đồ** |
| **Bùi Thị Hạnh / Nữ Tướng** | Hỗ Trợ / Du Kích | Cung Thủ | **Nỏ Liên Châu Vệ** *(Nỏ Liên Châu)* | Nhạc Sư Triều Đình | **Thần Nỏ Nữ Tướng** |

---

### PHẦN 8: LÊ TRUNG HƯNG & NAM BẮC TRIỀU (Nguyễn Kim, Trịnh Kiểm, Mạc Đăng Dung)
| Nhân Vật | Vai Trò | Lớp Cơ Bản (Tier 1) | Nhánh Thăng Cấp Chuẩn (Tier 2) | Nhánh Thay Thế (Tier 2 Alt) | Lớp Huyền Thoại (Tier 3) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Mạc Đăng Dung** | Võ Trạng Nguyên / Vua Mạc | Thuẫn Binh | **Thiết Giáp Tướng Quân** *(Đại Đao/Thương)* | Cấm Vệ Quân | **Mạc Thái Tổ** |
| **Nguyễn Kim** | Thái Sư Hưng Quốc | Mưu Sĩ | **Đại Quân Sư** *(Binh Thư/Kiếm)* | Thiết Kỵ Xung Phong | **Chiêu Huân Tĩnh Công** |
| **Trịnh Kiểm** | Chúa Trịnh Tiên Khởi | Khinh Kỵ | **Thiết Kỵ Xung Phong** *(Thương/Kiếm)* | Thần Thương Tướng | **Thái Quốc Công** |
| **Nguyễn Hữu Dật** | Quân Sư Đàng Trong | Mưu Sĩ | **Tế Tửu Quốc Tử Giám** *(Binh Thư)* | Pháp Sư Dân Gian | **Chiêu Quận Công** |
| **Đào Duy Từ** | Kiến Trúc Sư Lũy Thầy | Công Thành Sư | **Thần Cơ Pháo Thủ** *(Hỏa Pháo/Công Sự)* | Đại Quân Sư | **Lộc Khê Hầu** |

---

### PHẦN 9: TRỊNH NGUYỄN PHÂN TRANH & MỞ CÕI PHƯƠNG NAM (Nguyễn Hoàng & Nguyễn Hữu Cảnh)
| Nhân Vật | Vai Trò | Lớp Cơ Bản (Tier 1) | Nhánh Thăng Cấp Chuẩn (Tier 2) | Nhánh Thay Thế (Tier 2 Alt) | Lớp Huyền Thoại (Tier 3) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Nguyễn Hoàng** | Chúa Tiên | Khinh Kỵ | **Chúa Tiên Trấn Nam** *(Kiếm/Binh Thư)* | Thiết Kỵ Xung Phong | **Gia Dụ Hoàng Đế** |
| **Nguyễn Hữu Cảnh** | Thống Suất Mở Cõi | Thương Binh | **Thần Thương Tướng** *(Thương/Thủy)* | Đô Đốc Thủy Sư | **Lễ Thành Hầu** |
| **Mạc Cửu** | Khai Trấn Hà Tiên | Thủy Binh | **Đô Đốc Thủy Sư** *(Giáo/Cung)* | Đại Quân Sư | **Tổng Binh Hà Tiên** |
| **Nguyễn Cư Trinh** | Danh Tướng / Văn Võ | Mưu Sĩ | **Đại Quân Sư** *(Binh Thư/Kiếm)* | Thần Cơ Tượng Thủ | **Nghi Biểu Hầu** |
| **Bà Đô Đốc Nữ Binh** | Tướng Tiên Phong | Cung Thủ | **Du Kỵ Cung Thủ** *(Cung/Kiếm)* | Thần Tiễn Thủ | **Nữ Tướng Bình Nam** |

---

### PHẦN 10: ÁO VẢI CỜ ĐÀO (Quang Trung - Nguyễn Huệ & Tây Sơn)
| Nhân Vật | Vai Trò | Lớp Cơ Bản (Tier 1) | Nhánh Thăng Cấp Chuẩn (Tier 2) | Nhánh Thay Thế (Tier 2 Alt) | Lớp Huyền Thoại (Tier 3) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Nguyễn Huệ** | Chủ Tướng Tây Sơn | Kiếm Sĩ | **Bắc Bình Vương** *(Kiếm/Rìu/Hỏa Khí)* | Thiết Kỵ Xung Phong | **Quang Trung Hoàng Đế** |
| **Nguyễn Nhạc** | Minh Chủ Tây Sơn | Sơn Cước | **Dõng Sĩ Phá Thành** *(Rìu/Cung)* | Thiết Giáp Tướng Quân | **Thái Đức Hoàng Đế** |
| **Nguyễn Lữ** | Tướng Thủy Quân / Võ Sư | Thủy Binh | **Đô Đốc Thủy Sư** *(Giáo/Quyền Cước)* | Thánh Y | **Đông Định Vương** |
| **Bùi Thị Xuân** | Nữ Đô Đốc Tượng Binh | Quản Tượng | **Thiết Tượng Chiến Tướng** *(Song Kiếm/Voi)* | Kiếm Thánh | **Tây Sơn Nữ Kiệt** |
| **Trần Quang Diệu** | Đại Tổng Quản | Thuẫn Binh | **Hỏa Công Trọng Vệ** *(Thuẫn/Hỏa Hổ)* | Thiết Giáp Tướng Quân | **Thiếu Phó Đại Tướng** |
| **Võ Văn Dũng** | Đại Đô Đốc | Kiếm Sĩ | **Kiếm Thánh / Đao Vương** *(Đại Đao)* | Thiết Kỵ Xung Phong | **Đại Tư Đồ Tây Sơn** |
| **Ngô Thì Nhậm** | Quân Sư Ngoại Giao | Mưu Sĩ | **Tế Tửu Quốc Tử Giám** *(Binh Thư)* | Đại Quân Sư | **Binh Bộ Thượng Thư** |
| **Đặng Xuân Phong** | Tướng Hỏa Hổ | Công Thành Sư | **Thần Cơ Pháo Thủ** *(Hỏa Hổ/Pháo)* | Hỏa Công Trọng Vệ | **Thần Hỏa Đô Đốc** |

---

## 4. HỆ THỐNG KỸ NĂNG ĐẶC TRƯNG (CLASS SKILLS)

Mỗi lớp nhân vật khi đạt cấp độ nhất định sẽ học được kỹ năng bị động (Passive) hoặc chủ động (Active) để tạo chiều sâu chiến thuật:

* **Level 1 (Tier 1):** Kỹ năng nền tảng (Ví dụ: *Phá Giáp*, *Bắn Xa*, *Bơi Lội*, *Hồi Máu*).
* **Level 10 (Tier 1):** Kỹ năng chiến thuật cơ bản (Ví dụ: *Hộ Giá*, *Phản Kích*, *Vượt Rừng*).
* **Level 5 (Tier 2 - Sau thăng cấp):** Kỹ năng chuyên hóa nhánh (Ví dụ: *Hỏa Long Phun Lửa*, *Chặt Chân Ngựa*, *Đục Thuyền Địch*).
* **Level 15 (Tier 2 - Sau thăng cấp):** Kỹ năng tối thượng của nhánh (Ví dụ: *Voi Gầm Khiếp Đảm*, *Mưa Tên Cổ Loa*, *Bày Trận Bát Quái*).
* **Tier 3 (Huyền Thoại):** Kỹ năng độc quyền mang tên lịch sử của từng vị tướng (Ví dụ: *Bạch Đằng Thủy Trận* của Ngô Quyền, *Hịch Tướng Sĩ* của Trần Quốc Tuấn, *Hành Quân Thần Tốc* của Quang Trung).
