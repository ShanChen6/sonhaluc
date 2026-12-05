# Tài liệu Thiết kế Game (GDD) — Series Chiến Thuật Theo Lượt Lịch Sử Việt Nam (7 Phần Triều Đại)

**Cảm hứng cốt lõi:** Dòng *tactical RPG* chiến thuật theo lượt kiểu *Hỏa Ấn* (*Fire Emblem*), kết hợp bối cảnh lịch sử, địa hình, thủy văn, binh khí và tinh thần văn hóa Việt Nam xuyên suốt 7 phần triều đại.

**Cấu trúc tổng thể:** 7 Phần triều đại, mỗi phần **12 chương** (tổng 84 chương) chia thành 3 giai đoạn (4 chương/giai đoạn), tích hợp hệ thống nhiệm vụ 4 tầng, cơ chế khắc chế binh chủng/thủy quân, địa hình & thời tiết, **Sĩ khí**, **Lương thảo**, **Độ bền vũ khí**, hệ thống lên cấp/thăng cấp binh chủng, **Support**, và **xoay tua nhân vật cùng chức năng**.

## 1. Kiến trúc tổng thể 7 phần triều đại

| Phần | Triều đại / Giai đoạn | Số chương & Nhịp 3 giai đoạn | Trọng tâm cốt truyện | Địa hình & Cơ chế bàn cờ nổi bật |
| :--- | :--- | :--- | :--- | :--- |
| **Phần I** | **Nhà Ngô** *(Thế kỷ X)* | **12 chương** *(Tập hợp & Hạ Đại La → Bạch Đằng & Dựng triều Ngô → Biến cố Cổ Loa & Khởi đầu phân tranh)* | Khởi nghĩa giành quyền tự chủ, hạ thành Đại La, đại thắng Bạch Đằng, xưng vương ở Cổ Loa và biến cố dẫn tới chia rẽ cát cứ | Cửa sông – bãi cọc ngầm – chu kỳ thủy triều, thuyền nhẹ dụ mồi vs lâu thuyền lớn, thành cổ nhiều vòng lũy, biến cố nội bộ |
| **Phần II** | **Nhà Đinh – Tiền Lê** *(Thế kỷ X)* | **12 chương** *(Cờ lau & Dẹp 12 sứ quân → Dựng Đại Cồ Việt & Biến cố Hoa Lư → Phá Tống bình Chiêm)* | Đinh Bộ Lĩnh dẹp các sứ quân (967), lập Đại Cồ Việt ở Hoa Lư (968), biến cố năm 979, Lê Hoàn lên ngôi, phá Tống ở Lạng Sơn – Bạch Đằng – Tây Kết (981) và đánh Chiêm (982) | Đầm lầy – núi đá vôi Tràng An/Hoa Lư, sương mù/mưa xuân, bến sông cửa biển, bãi cọc sông Bạch Đằng (chống Tống), đèo núi biên ải |
| **Phần III** | **Nhà Lý** *(Thế kỷ XI – đầu XIII)* | **12 chương** *(Dời đô Thăng Long & Giữ ngôi nhà Lý → Bình Chiêm & Đánh phủ đầu → Như Nguyệt & Giữ bờ cõi)* | Dời đô về Thăng Long (1010), dẹp loạn Tam vương (1028), đánh Chiêm (1069), đánh phủ đầu Khâm – Liêm – Ung (1075–1076), phòng tuyến Như Nguyệt (1077) và đòi lại đất biên giới | Sông Hồng – các ngã sông lớn, đầm trũng/lũy đất vùng ven, thành lũy tiền tiêu, hải đảo ven bờ, đèo núi biên cương |
| **Phần IV** | **Nhà Trần** *(Thế kỷ XIII – XIV)* | **12 chương** *(Năm 1258 & Chuẩn bị năm 1285 → Kháng chiến năm 1285 → Vạn Kiếp, Vân Đồn & Bạch Đằng)* | Ba lần kháng chiến chống Mông – Nguyên: Bình Lệ Nguyên và Đông Bộ Đầu (1258), rút lui rồi phản công Hàm Tử – Chương Dương – Tây Kết (1285), Vân Đồn và Bạch Đằng (1288) | Làng mạc/kho lương tiêu thổ, đầm lầy/bãi lau phục kích, ngã ba sông & cầu phao, bãi cọc trên sông lớn, đại bản doanh nhiều mũi |
| **Phần V** | **Nhà Hồ** *(Đầu thế kỷ XV)* | **12 chương** *(Thành đá & Những cuộc đánh Chiêm → Quân Minh sang → Năm 1407: Cửa Muộn, Hàm Tử, Kỳ La)* | Xây thành Tây Đô (1397), các cuộc đánh Chiêm (1400–1403), quân Minh sang (1406): Chi Lăng, Đa Bang; năm 1407 cửa Muộn, Hàm Tử, Lỗi Giang và kết cục ở Kỳ La | Thành lũy đá kiên cố, ụ hỏa lực/pháo binh sơ khai, hào lũy & đường tiếp tế bị chia cắt, đường núi rút lui gian nan |
| **Phần VI** | **Nhà Hậu Lê** *(Đầu thế kỷ XV)* | **12 chương** *(Dựng cờ Lam Sơn & Những năm gian khổ → Tiến vào Nghệ An & Mở rộng vùng giải phóng → Tốt Động, Chi Lăng & Bình Ngô)* | Khởi nghĩa Lam Sơn 10 năm: từ những ngày bị vây ở núi Chí Linh, Lê Lai cứu chúa, chuyển hướng vào Nghệ An, tới Tốt Động – Chúc Động, vây Đông Quan, Chi Lăng – Xương Giang và Hội thề Đông Quan | Rừng núi thượng du, vòng vây & cạn lương, đánh úp ban đêm, nghi binh bên sông, ruộng lầy phục kích, vây thành & *Tâm công*, ải hẹp chặn đầu khóa đuôi |
| **Phần VII** | **Nhà Tây Sơn** *(Cuối thế kỷ XVIII)* | **12 chương** *(Dựng cờ Tây Sơn & Hạ thành Quy Nhơn → Nam chinh & Bắc tiến → Thần tốc ra Bắc & Đại phá Ngọc Hồi – Đống Đa)* | Ba anh em dựng cờ ở Tây Sơn thượng đạo, hạ phủ Quy Nhơn (1773), Cần Giờ (1782), Rạch Gầm – Xoài Mút (1785), Phú Xuân (1786), rạn nứt huynh đệ, Quang Trung lên ngôi và đại phá quân Thanh ở Ngọc Hồi – Đống Đa (Tết Kỷ Dậu 1789) | Cao nguyên & làng quê, kho lương chia cho dân, gió mùa trên biển, dòng chảy sông & mai phục trong rạch, hành quân nhiều chặng, đồn lũy liên hoàn, mộc bản & voi chiến, kỳ binh |

## 2. Cơ chế chiến đấu, công thức & tài nguyên cốt lõi

### 2.1. Vòng tròn khắc chế binh chủng & thủy quân

* **Trên bộ / Cận chiến – tầm xa:** Trường giáo/Thương > Kỵ binh/Xung kích nhanh > Đao/Phủ việt/Cận vệ nặng > Trường giáo/Thương; Cung/Nỏ cơ động có lợi thế tầm xa nhưng yếu thế khi bị áp sát trên địa hình hẹp hoặc đầm lầy/rừng rậm.
* **Trên sông nước / Cửa biển:** Thuyền nhẹ/Thuyền cơ động/Thủy kích > Thuyền vận tải/Thuyền cồng kềnh > Chiến thuyền lớn/Pháo thuyền > Thuyền nhẹ (khi bị bắt bài hoặc trúng bẫy hỏa công/cọc ngầm).
* **Công sự / Thành lũy:** Công binh/Pháo/Hỏa khí & đòn phá công sự có sát thương cộng thêm lên tường/cổng/ụ phòng thủ, đổi lại dễ tiêu hao *Độ bền* hoặc giảm cơ động.

### 2.2. Công thức chiến đấu cơ bản

* **Sát thương cơ bản (Base Damage):**
  $$
  \text{BaseDmg} = \max\left(0,\; (\text{ATK} + \text{WeaponMight} + \text{TerrainBonus} + \text{TriangleBonus}) - (\text{DefOrRes} + \text{CoverBonus})\right)
  $$

* **Sát thương cuối (Final Damage):**
  $$
  \text{FinalDmg} = \text{round}\left(\text{BaseDmg} \times \text{MoraleMult} \times \text{CritMult} \times \text{SpecialMult}\right)
  $$

* **Tỉ lệ trúng (Hit Rate) & Né tránh (Avoid):**
  $$
  \text{HitChance} = \text{clamp}\left(\text{BaseHit} + \text{DEX} \times 2 + \text{SupportHit} - (\text{EnemyAvoid} + \text{TerrainAvoid} + \text{SupportAvoid}),\; 5,\; 100\right)
  $$

* **Tỉ lệ chí mạng (Crit Rate):**
  $$
  \text{CritChance} = \text{clamp}\left(\text{BaseCrit} + \text{SkillCrit} + \text{SupportCrit} - \text{EnemyCritAvoid},\; 0,\; 100\right)
  $$

* **Đòn đánh theo sau (Follow-up Attack):** Kích hoạt khi $\text{SPD} - \text{EnemySPD} \ge 4$ (hoặc đạt điều kiện kỹ năng/địa hình/thủy triều), không bị cản trở bởi địa hình nặng hay trạng thái suy kiệt *Sĩ khí*.

### 2.3. Sĩ khí, lương thảo & độ bền vũ khí

* **Sĩ khí (*Morale*, thang `0–100`):**
  * Tăng khi hạ chỉ huy địch, chiếm mục tiêu then chốt, giữ đồng minh sống sót hoặc kích hoạt hiệu lệnh/Support.
  * Giảm khi đơn vị chủ chốt gục ngã, mất kho/tuyến tiếp tế, rút lui ồ ạt không kiểm soát hoặc công sự trọng yếu bị phá.
  * Khi **Sĩ khí** thấp (`< 30`): giảm sát thương/chính xác và tăng nguy cơ vỡ trận; khi **Sĩ khí** cao (`>= 70`): tăng hệ số *MoraleMult* và hỗ trợ đòn phối hợp.

* **Lương thảo (*Supply*):**
  * Tiêu hao theo từng lượt/đoạn hành quân dựa trên số lượng đơn vị triển khai, loại binh chủng nặng/thủy quân và địa hình (đèo núi, hành quân đường dài, tiêu thổ).
  * Hết **Lương thảo** sẽ gây phạt chỉ số/Sĩ khí mỗi lượt cho đến khi tiếp tế hoặc chiếm kho/bến đò.

* **Độ bền vũ khí (*Weapon Durability*):**
  * Mỗi đòn đánh/kích hoạt tiêu hao điểm độ bền (một số vũ khí nặng/hỏa khí/đòn đặc biệt tiêu hao nhiều hơn).
  * Khi độ bền về `0`, vũ khí gãy/giảm mạnh hiệu lực cho tới khi được sửa chữa, thay thế hoặc dùng vũ khí dự phòng.

## 3. Hệ thống nhiệm vụ, lên cấp, thăng cấp binh chủng & support

### 3.1. Hệ thống nhiệm vụ 4 tầng trong từng chương

1. **Nhiệm vụ chính (Primary Objective):** Điều kiện thắng cốt lõi bắt buộc hoàn thành (đưa nhân vật/đoàn tiếp tế tới điểm an toàn, giữ chốt qua số lượt quy định, hạ chỉ huy/thủ lĩnh). Thất bại khi mục tiêu bị phá hủy/chết hoặc hết giới hạn lượt của màn bắt buộc.
2. **Nhiệm vụ phụ chiến thuật (Secondary / Tactical Objective):** Thưởng thêm *Lương thảo*, vật liệu rèn/sửa vũ khí, *EXP* hoặc mở khóa sự kiện giữa trận (phá kho tiếp tế, giữ trạm báo hiệu, bảo vệ thuyền nhẹ/công trình).
3. **Nhiệm vụ nhân vật & Support (Character / Recruitment Objective):** Gắn với *Personal Trait*, *Support* hoặc chiêu mộ/giữ mạng nhân vật (đứng kề nhau tăng điểm *Support*, không hạ gục nhân vật đặc biệt bằng đòn chí mạng, dùng đơn vị/khắc chế phù hợp).
4. **Thử thách / Thành tựu nâng cao (Mastery / Challenge Condition):** Dành cho người chơi tối ưu chiến thuật (giữ *Sĩ khí* cao, không cạn *Lương thảo*, hoàn thành gọn số lượt hoặc bảo toàn toàn bộ nhân vật chủ chốt).

### 3.2. Cấu trúc chuẩn của một chương chi tiết

Mỗi chương được đặc tả theo 6 trường thông tin thống nhất:
* **Bối cảnh & Thời điểm:** Mốc sự kiện trong dòng chảy triều đại.
* **Bản đồ & Cơ chế đặc thù:** Địa hình chính, yếu tố thời tiết/thủy văn/công sự và nhịp biến đổi theo lượt.
* **Hệ thống nhiệm vụ:** Chính – Phụ – Nhân vật/Support – Thử thách.
* **Luồng sự kiện & Nhịp lượt:** Diễn biến mở đầu, biến cố giữa trận (*Mid-battle Event*) và cao trào/kết màn.
* **Gợi ý xoay tua & Tài nguyên:** Ưu tiên *Archetype* và lưu ý *Sĩ khí / Lương thảo / Độ bền*.
* **Ghi chú hội thoại / Support:** Điểm nhấn cảm xúc và trục quan hệ mở khóa.

### 3.3. Lên cấp (EXP & Level Up) & Thăng cấp binh chủng (Class Promotion)

* Đơn vị nhận **EXP** khi tấn công gây sát thương, hạ gục kẻ địch, hỗ trợ/hồi phục/sửa chữa, hoặc hoàn thành mục tiêu chương. Đạt `100 EXP` sẽ tăng `1 cấp` (`Level +1`) theo **Growth Rates**.
* Khi đạt mốc cấp độ quy định (ví dụ `Lv.10` ở bậc cơ sở) và điều kiện cốt truyện/vật phẩm, đơn vị thăng lên **Bậc cao hơn**, mở khóa vũ khí phụ, tăng chỉ số nền và nhận kỹ năng mới.
* **Binh chủng Phần I** *(bản tạm cho M3, số liệu cân bằng sau)*: thăng cấp làm ở màn chuẩn bị trận.

  | Binh chủng (bậc 1) | Ai dùng | Thăng lên (bậc 2) | Điều kiện | Mở thêm vũ khí |
  | :--- | :--- | :--- | :--- | :--- |
  | *Chấp Bút* (quạt lệnh, cung) | Quân sư (chọn ở đầu phần) | *Sử Quân Sư* | `Lv.10` | Nỏ |
  | *Thư Kiếm* (kiếm) | Quân sư (chọn ở đầu phần) | *Thư Kiếm Tướng* | `Lv.10` | Cung |
  | *Trì Giáo* (giáo) | Quân sư (chọn ở đầu phần) | *Hộ Thư Tướng* | `Lv.10` | Rìu |
  | *Nha tướng Ái Châu* | Ngô Quyền | *Ngô Vương* | Sự kiện cốt truyện: thắng Chương 8 (xưng vương ở Cổ Loa, năm 939) | Giáo |
  | *Phủ việt* | Dương Tam Kha | *Trấn thủ* | `Lv.10` | Giáo |
  | *Giáo binh* | Đinh Công Trứ | *Giáo tướng* | `Lv.10` | Kiếm |
  | *Thủy binh* | Thủy tướng ven sông | *Thủy quân đội trưởng* | `Lv.10` | Cung |
  | *Nghĩa binh* (giáo, cung) | Nghĩa binh Ái Châu, Quân Hoan Châu, Nghĩa sĩ Đại La | *Nghĩa quân Thống lĩnh* | `Lv.10` | Kiếm |
  | *Vương tử (con trưởng)* (kiếm, quạt lệnh) | Ngô Xương Ngập | *Thiên Sách Vương* | Sự kiện cốt truyện: thắng Chương 11 (năm 951 xưng vương) | Giáo |
  | *Vương tử (con thứ)* (kiếm, giáo) | Ngô Xương Văn | *Nam Tấn Vương* | Sự kiện cốt truyện: thắng Chương 11 | Cung |
  | *Hào trưởng* (giáo, kiếm) | Phạm Lệnh Công | — | — | — |
  | *Chỉ huy sứ* (giáo, kiếm) | Dương Cát Lợi, Đỗ Cảnh Thạc | — | — | — |

  Tên binh chủng là tên chức năng do game đặt, không phải chức tước trong sử, trừ *Ngô Vương* (Toàn thư chép Ngô Quyền xưng vương năm 939), *Thiên Sách Vương*, *Nam Tấn Vương* (năm 951) và *Chỉ huy sứ* (chức Toàn thư gọi Dương Cát Lợi, Đỗ Cảnh Thạc).

### 3.4. Hệ thống Support (C → B → A) & Xoay tua nhân vật

* **Tăng điểm Support:** Hai nhân vật có liên kết đứng kề nhau trong phạm vi hỗ trợ qua các lượt giao tranh, phối hợp tấn công/hỗ trợ, hoặc cùng hoàn thành chương.
* **Hiệu ứng theo bậc:** **Cấp C** tăng nhẹ *Hit / Avoid* hoặc *Sĩ khí* và mở hội thoại C; **Cấp B** tăng mạnh hơn *Hit / Avoid / Crit* hoặc giảm sát thương nhận vào và mở hội thoại B; **Cấp A** cộng chỉ số toàn diện nhất khi kề cạnh, mở hội thoại A và nhánh kết cục/tương tác đặc biệt.
* **Xoay tua nhân vật cùng chức năng (Prep Phase):** Mỗi phần có các cặp nhân vật cùng *Archetype/vai trò* nhưng khác *Personal Trait*, tầm di chuyển/địa hình sở trường và trục *Support* để người chơi tùy biến trước mỗi chương.

## 4. Hệ thống nhân vật chi tiết & cơ chế xoay tua theo từng phần

### 4.0. Nhân vật chính xuyên suốt: Người giữ *Sơn Hà Lục*

* **Ý tưởng:** Một dòng họ không có trong sử sách, đời đời giữ cuốn sách *Sơn Hà Lục*, ghi lại những trận đánh giữ nước. Mỗi phần, người chơi điều khiển **một hậu duệ mới** của dòng họ này. Nhân vật đứng bên cạnh chủ tướng lịch sử của thời đó với vai **quân sư**. Vì 7 phần trải dài gần 850 năm (938–1789), mô hình dòng tộc giữ được tính liền mạch mà không cần nhân vật bất tử.
* **Tên gọi:** Người chơi đặt tên ở Phần I; các đời sau mặc định mang cùng tên đệm của dòng họ, người chơi có thể đổi. Nhân vật lịch sử gọi là *tiên sinh* hoặc *quân sư*; nhân vật gọi chủ tướng là *chúa công*.
* **Binh chủng:** *Chấp Bút* *(Tactician — Bút lệnh & Cung/Nỏ nhẹ)*. **Kỹ năng riêng – Ghi vào sử sách:** Một lần mỗi trận, đánh dấu một đồng minh. Nếu đồng minh đó hạ chỉ huy địch hoặc hoàn thành mục tiêu, toàn quân tăng *Sĩ khí* và mở một mục mới trong *Sơn Hà Lục*. Thăng cấp: *Chấp Bút* → *Sử Quân Sư*. **Chọn nghề (Shan chốt 05/12/2026):** đầu mỗi phần, quân sư đời mới chọn một trong ba nghề khởi đầu. *Chấp Bút* chỉ số cân bằng, Kháng và May mắn cao. *Thư Kiếm* cầm kiếm, Công, Kỹ, Tốc cao hơn nhưng Kháng và May mắn thấp hơn; thăng lên *Thư Kiếm Tướng*. *Trì Giáo* cầm giáo, HP và Thủ cao hơn nhưng chậm hơn; thăng lên *Hộ Thư Tướng*. Kỹ năng *Ghi vào sử sách* giữ nguyên ở cả ba nghề. Số chỉ số là số tạm.
* **Nguyên tắc với lịch sử:** Quân sư **không thay đổi kết cục lịch sử**. Các trận thắng, thua và biến cố lớn giữ nguyên. Lựa chọn của người chơi chỉ ảnh hưởng đến nhánh hội thoại, số người sống sót trong các nhân vật không định danh, và nội dung được ghi vào sách.
* **Gục ngã:** Nếu quân sư gục, trận thua ngay (tương đương chủ tướng gục).
* **Chuyển đời giữa các phần:** Cuối mỗi phần, quân sư viết chương kết vào *Sơn Hà Lục* và trao sách cho đời sau. Đầu phần mới, người chơi nhận lại một báu vật gia truyền mang theo một chỉ số nhỏ được thừa kế (ví dụ +1 chỉ số cao nhất của đời trước).
* **Support:** Mỗi phần có thêm một trục **Quân sư ↔ chủ tướng**: Ngô Quyền (I), Lê Hoàn (II), Lý Thường Kiệt (III), Trần Quốc Tuấn (IV), Hồ Quý Ly (V), Lê Lợi (VI), Nguyễn Huệ (VII). Kịch bản đủ C/B/A cho cả 7 phần nằm ở mục *Trục xuyên suốt* cuối file kịch bản Support. Không có trục phụ với nhân vật không định danh (Shan, 05/12/2026).
* **Phần III (1009–1077):** Vì phần này dài gần 70 năm, ở Giai đoạn 1 người chơi điều khiển ông nội của quân sư; từ Chương 5 người cháu kế nghiệp và nhận sách.
* **Sơn Hà Lục trong game:** Đóng vai trò thư viện. Sau mỗi chương, sách mở thêm trang ghi chú lịch sử thật (lấy từ `docs/design/history-notes/`), và chỉ rõ chi tiết nào là truyền thuyết hoặc hư cấu.

### 4.1. Phần I: Nhà Ngô

*Nhóm nhân vật phe ta*

* **Ngô Quyền** *(Lord — Kiếm & Thủy chiến)* *(Chương 1–8)*: **Hiệu lệnh Bạch Đằng** — Đồng minh trong phạm vi `2` ô tăng *Sĩ khí* và giảm sát thương thuyền lớn khi thủy triều đổi. Thăng cấp: *Nha tướng Ái Châu* → *Ngô Vương*.
* **Dương Tam Kha** *(Wall — Phủ việt & Trấn thủ)* *(Phe ta Chương 1–8; đối thủ Chương 9–11)*: **Giữ thành cố thủ** — Tăng phòng thủ trên ô thành/lũy/chốt và không bị đẩy lùi (*Push*). Anh (có sách chép là em) của Dương hậu, gia thần của Ngô Quyền; được di chúc giao giúp con vua nhưng cướp ngôi năm 944, bị Ngô Xương Văn truất năm 950 và tha chết.
* **Đinh Công Trứ** *(Vanguard — Giáo & Hoan Châu)* *(Chương 1–8)*: **Quân Hoan Châu** — Tăng sát thương khi mở giao tranh trên địa hình đồi/trung du; đồng minh đứng kề giảm tiêu hao *Lương thảo*. Nha tướng của Dương Đình Nghệ, quyền thứ sử Hoan Châu, theo về Ngô Quyền và được giữ chức cũ; cha của Đinh Bộ Lĩnh (Phần II). *Sử không chép ông dự từng trận cụ thể; vai trò trong các trận năm 938 là suy diễn từ việc ông theo về Ngô Vương.*
* **Phạm Lệnh Công** *(Support — Hào trưởng Trà Hương)* *(Chương 10 và 12)*: **Che chở dòng chính** — Đơn vị đồng minh đứng kề được ẩn khỏi tầm nhắm của địch `1` lượt; giảm sụt *Sĩ khí* khi rút lui qua địa hình núi/hang động. Giấu Ngô Xương Ngập trong động núi, ba lần quân Tam Kha đến bắt đều không được.
* **Ngô Xương Ngập (Thiên Sách Vương)** *(Lord / Support)* *(Chương 9, 10 và 12)*: **Dòng đích trưởng** — Đồng minh đứng kề tăng *Def*; bản thân không chịu phạt *Sĩ khí* khi rút lui. Con trưởng Ngô Quyền; xưng vương năm 951, chuyên quyền, mất năm 954.
* **Ngô Xương Văn (Nam Tấn Vương)** *(Lord / Vanguard)* *(Chương 11–12)*: **Quay giáo Từ Liêm** — Có thể *Chiêu dụ* một đơn vị địch không phải boss đứng kề nếu *Sĩ khí* ta `>= 60`. Con thứ Ngô Quyền; năm 950 thuyết phục hai sứ họ Dương, họ Đỗ quay quân lật Tam Kha; tử trận năm 965.
* **Thủy tướng ven sông** *(Flanker — Thuyền chiến cơ động)* *(nhân vật không định danh, không có Support)*: **Càn quét mặt nước** — Tăng tốc độ cơ động và sát thương đánh tạt sườn thuyền nhẹ/bến đỗ.
* **Nghĩa binh Ái Châu** *(Support / Flanker — nhân vật không định danh, không có Support)*: Lính thường, dùng để xoay tua.

> Ghi chú triển khai (M4): bản chơi thử đã cho các kỹ năng trên có tác dụng trong trận với số tạm; vài vế chưa làm (đẩy lùi, tốc độ cơ động, Sĩ khí khi rút lui). Chi tiết ở `docs/implementation/combat-spec.md`.

*Đối thủ và boss*

* **Kiều Công Tiễn** *(Boss Chương 4)*: Nha tướng đã giết Dương Đình Nghệ (937) để đoạt chức, cầu viện Nam Hán; cố thủ Đại La.
* **Lưu Hoằng Tháo** *(Boss Chương 6)*: Con vua Nam Hán Lưu Cung, được phong Giao Vương, đem chiến thuyền theo sông Bạch Đằng vào; bị bắt giết.
* **Dương Tam Kha** *(Đối thủ Chương 9–11)*: xem trên.
* **Dương Cát Lợi, Đỗ Cảnh Thạc** *(Boss Chương 10; phe ta Chương 11–12)*: Hai chỉ huy sứ của Dương Tam Kha, ba lần đến nhà Phạm Lệnh Công bắt Ngô Xương Ngập; năm 950 theo Ngô Xương Văn quay quân. Đỗ Cảnh Thạc về sau là một trong 12 sứ quân (Đỗ Động Giang).
* **Đinh Bộ Lĩnh** *(Đối thủ Chương 12, không thể bị hạ)*: Cố thủ Hoa Lư năm 951, không chịu thần phục hai vương nhà Ngô.

* **Trục Support Phần I:** *Quân sư ↔ Ngô Quyền*, *Ngô Quyền ↔ Đinh Công Trứ*, *Ngô Quyền ↔ Dương Tam Kha*, *Phạm Lệnh Công ↔ Ngô Xương Ngập*, *Ngô Xương Văn ↔ Đỗ Cảnh Thạc*, *Ngô Xương Văn ↔ Ngô Xương Ngập*.
* **Ghi chú lịch sử Phần I:** Toàn thư không chép tên tướng nào của Ngô Quyền năm 938 ngoài Dương Tam Kha; *Lã Xử Bình* đã bỏ khỏi Phần I (không có trong Toàn thư), *Đỗ Cảnh Thạc* chuyển về đúng vai chỉ huy sứ của Tam Kha. Xem `docs/design/history-notes/part-1-ngo.md`.

### 4.2. Phần II: Nhà Đinh – Tiền Lê

*Nhóm nhân vật phe ta*

* **Đinh Bộ Lĩnh (Đinh Tiên Hoàng)** *(Lord — Cờ lau & Kiếm/Giáo)* *(Chương 1–6)*: **Vạn thắng vương** — Hạ địch tăng nhẹ *Sĩ khí* toàn quân và khích lệ đơn vị dân binh gần kề. Thăng cấp: *Thủ lĩnh Đào Áo* → *Hoàng đế Đại Cồ Việt*. Con Đinh Công Trứ (Phần I); bị Đỗ Thích giết mùa đông năm 979.
* **Nguyễn Bặc** *(Wall / Tactician — Phủ việt & Kỷ cương)* *(Phe ta Chương 1–7; đối thủ Chương 8)*: **Trụ cột triều cương** — Giữ chốt vững đồng thời tăng *Sĩ khí* quanh mình. Định quốc công năm 971; bắt và xử Đỗ Thích năm 979; cùng Đinh Điền, Phạm Hạp khởi binh chống Lê Hoàn, bị bắt và chém. *Toàn thư chỉ chép ông từ năm 971; việc ông theo Đinh Bộ Lĩnh từ thuở cờ lau (Ch.1–4) là theo truyền thống địa phương Hoa Lư.*
* **Đinh Liễn** *(Vanguard — Giáo & Tiên phong)* *(Chương 2–6)*: **Con trưởng cùng gian khổ** — Tăng sát thương khi đứng kề **Đinh Bộ Lĩnh**. Theo cha đến nương Trần Minh Công năm 967; Nam Việt Vương, đi sứ Tống năm 972; năm 979 sai người giết thái tử Hạng Lang, rồi bị Đỗ Thích giết cùng cha.
* **Trần Lãm (Trần Minh Công)** *(Support / Tactician — Sứ quân Bố Hải Khẩu)* *(Chương 2)*: **Nghĩa phụ** — Tăng hồi phục *Sĩ khí* cho đơn vị khởi đầu và hỗ trợ thu phục lực lượng địa phương. Có đức mà không có con nối, nhận Đinh Bộ Lĩnh làm con nuôi và giao cho coi quân; mất đầu Chương 3.
* **Phạm Phòng Át (Phạm Bạch Hổ)** *(Vanguard — Sứ quân Đằng Châu)* *(Boss Chương 2; phe ta Chương 3–6)*: **Thân vệ** — Đứng kề Lord thì tăng *Def*. Đem quân về hàng năm 967; dưới triều Đinh làm Thân vệ tướng quân. *Sử không chép ông dự trận cụ thể nào sau khi hàng; vai trò ở Ch.3–6 là suy diễn từ chức Thân vệ tướng quân.*
* **Lê Hoàn (Lê Đại Hành)** *(Lord / Vanguard — Đao & Thủy bộ)* *(Chương 3–12)*: **Thập đạo gánh sơn hà** — Tăng công/thủ khi *Lương thảo* hoặc *Sĩ khí* toàn quân ở mức trung bình/thấp. Thăng cấp: *Tướng coi nghìn quân* → *Thập đạo tướng quân* → *Hoàng đế Tiền Lê*. Người Ái Châu, theo giúp Đinh Liễn, được giao coi nghìn quân. *Toàn thư không chép ông ở trận dẹp sứ quân nào cụ thể; có mặt Ch.3–5 là suy diễn từ việc ông theo Đinh Liễn.*
* **Phạm Hạp** *(Wall — Trường giáo & Trấn thủ)* *(Phe ta Chương 6–7; đối thủ Chương 8)*: **Vách đá Hoa Lư** — Tăng phòng thủ trên núi đá/đầm lầy. Vệ úy nhà Đinh; năm 979 khởi binh cùng Nguyễn Bặc, chạy về hương Cát Lợi (Bắc Giang) và bị bắt sống.
* **Phạm Cự Lạng** *(Vanguard / Support — Phủ việt & Cận vệ)* *(Chương 9–12)*: **Nghĩa lớn trước danh phận** — Tăng sát thương/phòng thủ khi bảo vệ chủ tướng hoặc giữ cửa ngõ. Đại tướng quân năm 980, cùng các tướng xin tôn Lê Hoàn lên ngôi. *Sử không chép ông ở trận đánh Chiêm năm 982; có mặt Ch.12 là suy diễn.*
* **Quân thập đạo** *(nhân vật không định danh, không có Support)*: Lính thường của mười đạo quân, dùng để xoay tua từ Chương 6.
* **Trẻ chăn trâu Đào Áo** *(nhân vật không định danh, không có Support, chỉ Chương 1)*: Bạn chăn trâu cầm hoa lau làm cờ.

*Nhân vật không ra trận* (chỉ xuất hiện trong hội thoại chương, không đứng trên bàn cờ)

* **Dương Thái hậu** *(Chương 7–9)*: Mẹ Vệ Vương Đinh Toàn, được tôn Hoàng thái hậu năm 979; năm 980 lấy áo long cổn khoác cho Lê Hoàn. Toàn thư chỉ gọi là *Dương Thị / Thái hậu*; tên **Dương Vân Nga** là theo truyền thống dân gian, chỉ nhắc trong *Sơn Hà Lục*. Hiệu ứng toàn trận Ch.9: *Áo long cổn* (+*Sĩ khí* khởi đầu).
* **Vệ Vương Đinh Toàn** *(Chương 7–8)*: Vua 6 tuổi, là mục tiêu cần bảo vệ trong Ch.7.
* **Đinh Điền** *(Chương 7)*: Ngoại giáp, cùng Nguyễn Bặc và Lê Hoàn rước Vệ Vương lên ngôi; đối thủ ở Ch.8.
* **Ngô Phó sứ** *(Chương 3)*: Người làng Ô Man, đánh lui hơn 500 con em họ Ngô từ Đỗ Động; xuất hiện như sự kiện đồng minh.

*Đối thủ và boss*

* **Người chú giữ sách Bông** *(Boss Chương 1)*: Chú của Đinh Bộ Lĩnh, chống lại cậu; sử không chép tên, nên chỉ dùng danh xưng này.
* **Phạm Phòng Át** *(Boss Chương 2)*: xem trên; hàng khi HP về `0`, không bị hạ.
* **Đỗ Cảnh Thạc (Đỗ Cảnh Công)** *(Boss Chương 3)*: Sứ quân Đỗ Động Giang (gặp lại từ Phần I). Toàn thư không chép rõ kết cục của ông, nên ông rút lui khi HP về `0`.
* **Ngô Nhật Khánh (Ngô Lãm Công)** *(Boss Chương 4; boss sự kiện Chương 8)*: Sứ quân Đường Lâm, cháu Ngô Quyền; hàng Đinh Bộ Lĩnh ở Ch.4. Năm 979 dẫn hơn nghìn thuyền Chiêm Thành vào đánh Hoa Lư, gặp bão đắm thuyền mà chết.
* **Kiều Công Hãn (Kiều Tam Chế), Lý Khuê (Lý Lãng Công)** *(Boss Chương 5)*: Sứ quân Phong Châu và Siêu Loại. Toàn thư chỉ chép Đinh Bộ Lĩnh “một phen cất quân là dẹp yên”; kết cục riêng của từng người không có trong Toàn thư, nên cả hai rút lui khi HP về `0`.
* **Đỗ Thích** *(Boss Chương 7)*: Chi hậu nội nhân, giết Đinh Tiên Hoàng và Đinh Liễn; phải bắt sống.
* **Đinh Điền, Nguyễn Bặc, Phạm Hạp** *(Boss Chương 8)*: Đinh Điền tử trận; Nguyễn Bặc bị bắt; Phạm Hạp rút chạy rồi bị bắt.
* **Hầu Nhân Bảo** *(Boss Chương 10)*: Tri Ung Châu, người dâng kế đánh Đại Cồ Việt; bị dụ bằng kế trá hàng rồi bị chém. **Tôn Toàn Hưng** là phó tướng cánh bộ (rút lui).
* **Lưu Trừng, Trần Khâm Tộ** *(Boss Chương 11)*: Lưu Trừng chỉ huy cánh thủy Bạch Đằng, Trần Khâm Tộ cánh bộ ở Tây Kết; cả hai rút chạy. **Quách Quân Biện, Triệu Phụng Huân** bị bắt sống đưa về Hoa Lư.
* **Bế Mi Thuế** *(Boss Chương 12)*: Vua Chiêm Thành, bị chém tại trận năm 982.

* **Trục Support Phần II:** *Quân sư ↔ Lê Hoàn*, *Trần Lãm ↔ Đinh Bộ Lĩnh*, *Đinh Bộ Lĩnh ↔ Đinh Liễn*, *Đinh Bộ Lĩnh ↔ Lê Hoàn*, *Nguyễn Bặc ↔ Phạm Hạp*, *Lê Hoàn ↔ Phạm Cự Lạng*.
* **Ghi chú lịch sử Phần II:** Toàn thư không chép trận đánh nào trong những năm 968–978, nên Ch.6 là buổi diễn tập mười đạo quân (năm 974), không phải trận có thật. Trục *Lê Hoàn ↔ Dương Vân Nga* cũ đã bỏ vì Thái hậu không ra trận; cuộc trò chuyện giữa hai người năm 979–980 nay là hội thoại chương ở Ch.8–9, dựa trên lời Thái hậu và Lê Hoàn mà Toàn thư chép. Xem `docs/design/history-notes/part-2-dinh-tien-le.md`.

### 4.3. Phần III: Nhà Lý

*Nhóm nhân vật phe ta*

* **Lý Công Uẩn (Lý Thái Tổ)** *(Lord — Kiếm & Chỉ huy)* *(Chương 1–3)*: **Chiếu dời đô** — Đứng trên ô chốt chiến lược hoặc trung tâm đội hình tăng *Sĩ khí* và hồi phục nhẹ cho đồng minh lân cận. Thăng cấp: *Tả thân vệ điện tiền chỉ huy sứ* → *Lý Thái Tổ*. Mất năm 1028, đầu Ch.4.
* **Lê Phụng Hiểu** *(Wall / Vanguard — Gươm & Cận vệ)* *(Chương 2–4)*: **Nhát gươm cửa Quảng Phúc** — Tăng *Crit* khi đánh đơn vị địch có phòng thủ cao hoặc đang giữ chốt. Người Băng Sơn (Ái Châu); Thái Tổ nghe tiếng dùng làm tướng, thăng Vũ vệ tướng quân; năm 1028 giết Vũ Đức Vương ở cửa Quảng Phúc. *Toàn thư không chép năm ông được dùng; có mặt Ch.2–3 là suy diễn.*
* **Dực Thánh Vương, Vũ Đức Vương** *(Vanguard / Flanker — Hoàng tử cầm quân)* *(Phe ta Chương 3; đối thủ Chương 4)*: Năm 1015 cùng đi đánh Đô Kim, Vị Long, bắt Hà Án Tuấn. Năm 1028 cùng Đông Chinh Vương đem phủ binh vây cung tranh ngôi.
* **Lý Phật Mã (Khai Thiên Vương, sau là Lý Thái Tông)** *(Lord — Thái tử)* *(Chương 4)*: **Vẹn tình cốt nhục** — Đơn vị địch là hoàng thân không bị hạ mà chỉ rút lui. Thái tử khi Thái Tổ mất; muốn ba vương tự rút quân để giữ tình anh em.
* **Lý Thánh Tông** *(Lord — Thân chinh)* *(Chương 5)*: Năm 1069 thân chinh đánh Chiêm Thành; đánh mãi không được, đem quân về, rồi nghe tin Nguyên phi giữ yên trong nước thì quay lại đánh thắng.
* **Lý Thường Kiệt** *(Tactician / Vanguard — Thương/Nỏ & Thủy bộ)* *(Chương 5–12)*: **Tiên phát chế nhân** — Tăng sát thương đòn đầu tiên khi chủ động tấn công và giảm phạt địa hình hành quân xa. Tiên phong năm 1069, bắt vua Chiêm Chế Củ; được gọi là *thiên tử nghĩa đệ*; chỉ huy các trận 1075–1077.
* **Tông Đản** *(Flanker — Kỵ binh & Tiên phong biên ải)* *(Chương 6–11)*: **Bão táp biên thùy** — Tăng di chuyển và sát thương lên địch có *Sĩ khí* thấp. Năm 1075 vây châu Ung. *Toàn thư chỉ chép tên ông ở chiến dịch 1075; có mặt Ch.9–11 là suy diễn.*
* **Cấm quân nhà Lý** và **Thủy quân nhà Lý** *(nhân vật không định danh, không có Support)*: Đơn vị xoay tua.

*Nhân vật không ra trận*

* **Đào Cam Mộc** *(Chương 1–2)*: Chi hậu, năm 1009 khuyên Lý Công Uẩn lên ngôi; mất đầu năm 1015. Chỉ xuất hiện trong hội thoại chương.
* **Lý Nhân Nghĩa** *(Chương 4)*: Bề tôi khuyên thái tử mở cửa đánh ba vương.
* **Ỷ Lan (Nguyên phi)** *(Chương 5)*: Giúp việc nội trị khi vua đi đánh Chiêm năm 1069, dân gọi là bà Quan Âm. Hiệu ứng toàn trận Ch.5: *Hậu phương yên* (từ Lượt 8, toàn quân hồi *Sĩ khí*).
* **Lê Văn Thịnh** *(Chương 12, chỉ nhắc tên)*: Đỗ khoa Minh kinh bác học năm 1075; năm 1084 đi bàn việc cương giới, nhà Tống trả lại 6 huyện 3 động.

*Đối thủ và boss*

* **Đầu sỏ Cử Long** *(Boss Chương 2)*: Toàn thư không chép tên; bị bắt năm 1011.
* **Hà Án Tuấn** *(Boss Chương 3)*: Thủ lĩnh châu Vị Long, theo người Man làm phản (1013), bị bắt năm 1015.
* **Vũ Đức Vương** *(Boss Chương 4)*: bị Lê Phụng Hiểu giết. **Đông Chinh Vương, Dực Thánh Vương** chạy thoát (rút lui khi HP về `0`).
* **Chế Củ** *(Boss Chương 5)*: Vua Chiêm Thành, bị bắt sống; dâng ba châu Địa Lý, Ma Linh, Bố Chính để chuộc tội.
* **Trương Thủ Tiết** *(Boss Chương 7)*: Đô giám Quảng Tây, bị chém ở ải Côn Lôn.
* **Tô Giám** *(Boss Chương 8)*: Tri châu Ung, cố thủ hơn 40 ngày rồi tự thiêu; không thể bị hạ bằng giao chiến.
* **Quách Quỳ, Triệu Tiết** *(Boss Chương 10–11)*: Chiêu thảo sứ và phó; rút lui khi HP về `0`. **Triệu Tiết** trở lại ở Ch.12.

* **Trục Support Phần III:** *Quân sư ↔ Lý Thường Kiệt*, *Lý Công Uẩn ↔ Lê Phụng Hiểu*, *Lý Phật Mã ↔ Lê Phụng Hiểu*, *Lý Thánh Tông ↔ Lý Thường Kiệt*, *Lý Thường Kiệt ↔ Tông Đản*.
* **Ghi chú lịch sử Phần III:** Đã bỏ khỏi đội hình *Hoàng Kim Mãn, Lưu Kỷ* (Toàn thư không chép) và *Lê Văn Thịnh* (không đánh trận). Ỷ Lan, Đào Cam Mộc không ra trận. Toàn thư chép trận Như Nguyệt vào năm Bính Thìn (1076); sử liệu khác ghi 1077. Bài *Nam quốc sơn hà* được Toàn thư ghi là “người đời truyền rằng”. Xem `docs/design/history-notes/part-3-ly.md`.

### 4.4. Phần IV: Nhà Trần

*Nhóm nhân vật phe ta*

* **Trần Quốc Tuấn (Hưng Đạo Vương)** *(Lord / Tactician — Kiếm & Chỉ huy)* *(Chương 1–12)*: **Hịch tướng sĩ** — Tăng sát thương *Follow-up* và giữ *Sĩ khí* toàn đội hình khi địch đông hơn hoặc khi đang phản công. Thăng cấp: *Tiết chế biên giới* → *Quốc công Tiết chế*. Năm 1257 được giao tiết chế quân thủy bộ giữ biên giới; tiết chế các quân năm 1285 và 1288.
* **Trần Thái Tông** *(Lord — Thân chinh)* *(Chương 1–3)*: Năm 1258 thân hành đốc chiến ở Bình Lệ Nguyên, rồi cùng thái tử đánh thắng ở Đông Bộ Đầu.
* **Trần Thủ Độ** *(Wall / Tactician — Kỷ cương & Trấn thủ)* *(Chương 2–3)*: **Đầu thần chưa rơi** — Đồng minh trong phạm vi `2` ô không bị giảm *Sĩ khí* khi rút lui. Thái sư; mất năm 1264, nên chỉ có mặt năm 1258.
* **Lê Phụ Trần** *(Wall — Khiên & Cận vệ)* *(Chương 1–3)*: **Ván thuyền che tên** — Đứng kề Lord thì chịu thay đòn tầm xa nhắm vào Lord. Một mình một ngựa ra vào trận ở Bình Lệ Nguyên, khuyên vua lui quân, lấy ván thuyền che tên cho vua.
* **Yết Kiêu** *(Flanker — Thủy binh)* *(Chương 4, 8, 11)*: **Không dời thuyền** — Đơn vị thuyền đứng yên một lượt thì tăng *Def*; đi qua nước sâu không bị phạt. Gia nô của Hưng Đạo Vương, năm 1285 giữ thuyền ở Bãi Tân chờ chủ; Toàn thư chép ông “có dự công dẹp Ô Mã Nhi, Toa Đô”. *Tài lặn đục thuyền là **truyền thuyết**, trong game ghi rõ như vậy.*
* **Dã Tượng** *(Vanguard — Gia nô cận vệ)* *(Chương 4, 8, 11; nhân vật lịch sử, không có Support)*: Đi theo Hưng Đạo Vương, cùng Yết Kiêu dự công dẹp Ô Mã Nhi, Toa Đô.
* **Trần Bình Trọng** *(Vanguard — Khí phách)* *(Chương 5)*: **Ma nước Nam** — Khi HP dưới `30%`, toàn quân tăng *Sĩ khí*. Dòng dõi Lê Đại Hành, được ban quốc tính; năm 1285 đánh nhau với giặc ở bãi Đà Mạc, bị bắt, không chịu khuất, bị giết.
* **Trần Nhật Duật (Chiêu Văn Vương)** *(Flanker / Support — Quân người Tống)* *(Chương 6–8)*: **Quân Thát của Chiêu Văn** — Đơn vị dưới quyền mặc áo Tống làm địch rối loạn ở lượt đầu giao chiến. Thu nạp người Tống lưu vong (có Triệu Trung làm gia tướng); lập nhiều công nhất trong trận Hàm Tử.
* **Trần Quốc Toản (Hoài Văn hầu)** *(Vanguard — Cờ thêu sáu chữ)* *(Chương 6–8)*: **Phá cường địch, báo hoàng ân** — Tăng sát thương khi đánh địch đông hơn. Năm 1282 vì nhỏ tuổi không được dự bàn ở Bình Than, về nhà huy động hơn nghìn gia nô; năm 1285 đánh ở Tây Kết, Hàm Tử, Chương Dương.
* **Trần Quang Khải (Thượng tướng)** *(Tactician / Flanker — Thủy chiến & Chỉ huy)* *(Chương 4–9)*: **Đoạt sáo Chương Dương** — Tăng cơ động và sát thương trên sông/bến đò. Thắng ở Chương Dương năm 1285. *Có mặt Ch.4–6, 8–9 là suy diễn từ chức Thượng tướng theo hai vua.*
* **Nguyễn Khoái** *(Vanguard — Quân Thánh dực dũng nghĩa)* *(Chương 6, 8, 11)*: Đánh ở Tây Kết năm 1285; năm 1288 chỉ huy quân Thánh dực ở Bạch Đằng.
* **Trần Quốc Nghiễn (Hưng Vũ Vương)** *(Ranged — Nỏ tẩm độc)* *(Chương 4, 9)*: Con Hưng Đạo Vương, đem quân hội ở Vạn Kiếp năm 1284; năm 1285 đuổi đến Tư Minh, bắn chết Lý Quán.
* **Trần Khánh Dư (Nhân Huệ Vương)** *(Flanker / Vanguard — Thủy quân & Phục kích)* *(Chương 10–11)*: **Chờ thời xoay thế** — Tăng *Crit* khi đánh úp hậu cần. Phó tướng Vân Đồn; năm 1287 đánh thua, xin hoãn vài ngày rồi phá đoàn thuyền lương của Trương Văn Hổ. Toàn thư cũng chép ông tham lam, bị nhiều người ghét. *Có mặt Ch.11 là suy diễn.*
* **Phạm Ngũ Lão** *(Vanguard — Trường giáo)* *(Chương 4, 9, 12)*: **Trượng phu chí lớn** — Không bị giảm sát thương khi $\text{HP} < 50\%$. Môn khách của Hưng Đạo Vương. *Toàn thư không chép tên ông trong các trận 1285–1288 (chỉ chép là môn khách nổi tiếng); sự có mặt ở ba chương này là suy diễn.*
* **Quân Thánh dực** và **Thủy quân nhà Trần** *(nhân vật không định danh, không có Support)*: Đơn vị xoay tua.

*Nhân vật không ra trận*

* **Trần Nhật Hiệu** *(Chương 2)*: Thái úy; khi vua hỏi kế, chỉ lấy ngón tay chấm nước viết hai chữ “nhập Tống”.
* **Hà Bổng** *(Chương 3)*: Chủ trại Quy Hóa, chiêu tập người Man đánh quân Nguyên rút chạy; xuất hiện như sự kiện.
* **Trần Thánh Tông, Trần Nhân Tông (hai vua)** *(Chương 4–9)*: Mục tiêu cần bảo vệ ở Ch.5; ra lệnh trong hội thoại chương.
* **Đỗ Hành** *(Chương 11)*: Bắt được Ô Mã Nhi và Tích Lệ Cơ.

*Đối thủ và boss*

* **Ngột Lương Hợp Thai** *(Boss Chương 1 và 3)*: Tướng Nguyên năm 1258; không thể bị hạ ở Ch.1, rút chạy ở Ch.3.
* **Thoát Hoan (Trấn Nam Vương)** *(Boss Chương 4, 7, 9, 12)*: Chủ tướng 1285 và 1288; luôn chạy thoát (năm 1285 trốn trong ống đồng).
* **A Lạt** *(Boss Chương 7)*: Bình chương, rút qua sông Lô sau Chương Dương.
* **Toa Đô** *(Boss Chương 6 và 8)*: Từ Chiêm Thành đánh ra; rút lui ở Ch.6, bị chém ở Tây Kết (Ch.8).
* **Ô Mã Nhi** *(Boss Chương 8 và 11)*: Thoát bằng một chiếc thuyền ở Ch.8; bị bắt ở Bạch Đằng (Ch.11).
* **Lý Hằng, Lý Quán** *(Boss Chương 9)*: Lý Hằng trúng tên độc chết; Lý Quán bị Hưng Vũ Vương bắn chết ở Tư Minh.
* **Trương Văn Hổ** *(Boss Chương 10)*: Vạn hộ chở lương đường biển; mất đoàn thuyền ở Vân Đồn, rút chạy.
* **Phàn Tiếp, Tích Lệ Cơ** *(Boss Chương 11)*: Bị bắt ở Bạch Đằng (Toàn thư chép “Tích Lệ Cơ Ngọc”; chú thích bản dịch cho rằng chữ “Ngọc” chép lầm từ “Vương”).
* **A Thai, Áo Lỗ Xích** *(Boss Chương 12)*: Cùng Thoát Hoan chạy về Tư Minh năm 1288. Toàn thư có chỗ chép Nguyễn Khoái bắt sống Áo Lỗ Xích ở Bạch Đằng, nhưng chú thích bản dịch ghi ông thực ra trốn thoát; game theo chú thích.

* **Trục Support Phần IV:** *Quân sư ↔ Trần Quốc Tuấn*, *Trần Thái Tông ↔ Trần Thủ Độ*, *Trần Quốc Tuấn ↔ Yết Kiêu*, *Trần Nhật Duật ↔ Trần Quang Khải*, *Trần Quốc Toản ↔ Trần Quang Khải*, *Trần Quốc Tuấn ↔ Trần Khánh Dư*, *Trần Quốc Tuấn ↔ Phạm Ngũ Lão*.
* **Ghi chú lịch sử Phần IV:** 12 chương nay gắn với từng trận có năm trong Toàn thư: 1258 (Ch.1–3), 1284–1285 (Ch.4–9), 1287–1288 (Ch.10–12). Trần Thủ Độ mất năm 1264 nên chỉ có mặt năm 1258. Xem `docs/design/history-notes/part-4-tran.md`.

### 4.5. Phần V: Nhà Hồ

*Nhóm nhân vật phe ta*

* **Hồ Quý Ly** *(Lord / Tactician — Kiếm & Cải cách)* *(Chương 1–12)*: **Canh tân đúc thành** — Tăng phòng thủ cho đồng minh đứng trên ô công sự/thành đá và tối ưu quy đổi *Lương thảo/Vật liệu*. Năm 1397 xây thành Tây Đô; năm 1400 lên ngôi, cùng năm nhường cho con và làm Thượng hoàng; bị bắt ở bãi Chỉ Chỉ năm 1407.
* **Hồ Hán Thương** *(Lord / Support — Chỉ huy)* *(Chương 2–12)*: **Giữ nhịp giữa bão tố** — Tăng hồi phục *Sĩ khí* cho đơn vị xung quanh trong màn phòng thủ/rút lui. Vua từ năm 1400; năm 1402 thân đem quân đánh Chiêm; bị bắt ở núi Cao Vọng.
* **Hồ Nguyên Trừng (Tả tướng quốc)** *(Ranged / Siege — Hỏa khí & Công binh)* *(Chương 1, 5–12)*: **Lửa thiêng thành đá** — Tăng sát thương tầm xa và phá công sự, đổi lại *Độ bền* hao nhanh nếu bắn liên tục. Tiết chế quân sông Cái năm 1406; đánh Hàm Tử năm 1407; bị bắt ở Kỳ La.
* **Đỗ Mãn** *(Flanker — Thủy quân đô tướng)* *(Chương 2–4, 10)*: Thủy quân đô tướng đánh Chiêm năm 1400 và 1402; chỉ huy thủy quân ở Hàm Tử năm 1407. Toàn thư chép ông đầu hàng Minh trước trận Kỳ La, nên ông rời đội hình sau Ch.10.
* **Hồ Tùng** *(Vanguard — Bộ quân đô tướng)* *(Chương 2)*: Năm 1401 đem quân bộ theo đường núi, tách xa quân thủy, gặp lũ phải nướng giáp da mà ăn; bị giáng làm xã binh.
* **Đinh Đại Trung** *(Vanguard — Tiên phong)* *(Chương 3)*: Năm 1402 cưỡi ngựa đi trước các quân, gặp tướng Chiêm Chế Tra Nan, hai bên giao chiến đều chết.
* **Phạm Nguyên Khôi** *(Wall — Đại tướng quân)* *(Chương 4–5)*: Tiết chế 20 vạn quân vây thành Chà Bản năm 1403; tử trận ở ải Lãnh Kinh năm 1406.
* **Hồ Vấn (Trần Vấn)** *(Flanker — Tả Thánh Dực)* *(Chương 4–5, 10)*: **Đánh úp từ Vũ Cao** — Đơn vị vào bản đồ từ mép bên thì tăng sát thương lượt đầu. Năm 1406 dẫn quân từ Vũ Cao đánh úp, phá quân Hoàng Trung.
* **Hồ Xạ** *(Wall / Vanguard — Hữu Thánh Dực)* *(Chương 5–6, 9–10)*: **Giữ chốt đến hơi thở cuối** — Chống đẩy lùi khi đứng độc lập ở đèo núi. Chặn ải Chi Lăng năm 1406; ở Hàm Tử biết có phục binh, không muốn tiến, bị Hồ Đỗ trách mới đánh và thua; chết trận.
* **Trần Đĩnh** *(Vanguard — Thánh Dực Bắc Giang)* *(Chương 5–6, 10)*: Chặn ải Chi Lăng năm 1406; đêm mồng 7 tháng 12 năm 1406 đánh bại quân Minh ở bãi Thiên Mạc.
* **Nguyễn Tông Đỗ** *(Wall — Quân Thiên Trường)* *(Chương 8)*: **Mở thành cho voi** — Mở được cổng thành để đơn vị voi xuất trận. Giữ thành Đa Bang năm 1406.
* **Hồ Đỗ** *(Tactician — Thiêm văn triều chính)* *(Chương 9–11)*: Tiết chế quân Trú Giang; năm 1407 cùng Hồ Xạ đắp lũy, đúc hỏa khí ở cửa Muộn; bị bắt.
* **Ngô Thành** *(Flanker — Quân Thần Đinh)* *(Chương 9)*: Năm 1407 nhân gió và triều lên đột kích đến Giao Thủy, bị vây, tử trận.
* **Voi chiến** và **Quân Thánh Dực** *(đơn vị không định danh, không có Support)*: Đơn vị xoay tua.

*Nhân vật không ra trận*

* **Trần Khát Chân** *(Chương 1)*: Tướng phá Chiêm năm 1390; năm 1399 mưu giết Hồ Quý Ly không thành, bị giết cùng hơn 370 người. Chương 1 không có giao chiến với ông.
* **Nguyễn Công Khôi** *(Chương 7)*: Chỉ huy quân Tả Thần Dực, đang vui chơi không phòng bị khi quân Minh đánh úp bãi Mộc Hoàn.
* **Nguyễn Hy Chu** *(Chương 10)*: An phủ sứ Bắc Giang, bị Trương Phụ bắt ở Hàm Tử, chửi Phụ là giặc tàn bạo nên bị giết. Toàn thư cũng chép ông từng khuyên họ Hồ giết hại con cháu nhà Trần.
* **Ngụy Thức (Đồng Thức)** *(Chương 11)*: Xin hai cha con họ Hồ tự thiêu, bị Quý Ly chém.
* **Ngô Miễn** *(Chương 12)*: Hành khiển, nhảy xuống nước chết ở Kỳ La; vợ là Nguyễn thị chết theo.

*Đối thủ và boss*

* **Chế Tra Nan** *(Boss Chương 3)*: Tướng Chiêm, chết khi giao chiến với Đinh Đại Trung.
* **Ba Đích Lại** *(Boss Chương 4, không thể bị hạ)*: Chúa Chiêm, giữ thành Chà Bản năm 1403.
* **Hoàng Trung** *(Boss Chương 5 và 8)*: Tham tướng Minh, năm 1406 đưa Trần Thiêm Bình về, thua phải nộp Thiêm Bình để xin đường về; năm 1406 trở lại đánh Đa Bang.
* **Trương Phụ** *(Boss Chương 6, 8, 10)*: Tân Thành hầu, chỉ huy cánh qua ải Pha Lũy.
* **Mộc Thạnh** *(Boss Chương 8–9)*: Tây Bình hầu, chỉ huy cánh qua ải Phú Lệnh.
* **Thái Phúc, Trần Tuấn** *(Boss phụ Chương 8)*.
* **Nguyễn Đại** *(Boss Chương 12)*: Từng thờ họ Hồ, phản lại, dẫn quân Minh vào Kỳ La.

* **Trục Support Phần V:** *Quân sư ↔ Hồ Quý Ly*, *Hồ Quý Ly ↔ Hồ Nguyên Trừng*, *Hồ Nguyên Trừng ↔ Hồ Vấn*, *Hồ Xạ ↔ Trần Đĩnh*, *Hồ Quý Ly ↔ Hồ Hán Thương*.
* **Ghi chú lịch sử Phần V:** Các nhân vật đại diện cũ (*Công binh trưởng, Chỉ huy tiền tuyến, Quan văn cải cách viên, Tướng trấn giữ cửa ải*) đã thay bằng người thật Toàn thư chép. Giai đoạn 1 gắn với các chiến dịch đánh Chiêm 1400–1403. Xem `docs/design/history-notes/part-5-ho.md`.

### 4.6. Phần VI: Nhà Hậu Lê (Khởi nghĩa Lam Sơn)

* **Lê Lợi** *(Lord — Kiếm & Chỉ huy)*: **Ngọn cờ Lam Sơn** — Hạ địch hoặc chiếm mục tiêu tăng *Sĩ khí* cho đồng minh cấp thấp hơn trong phạm vi `2` ô; khi *Sĩ khí* toàn quân `< 30`, giảm một nửa mức sụt *Sĩ khí* trong lượt. Thăng cấp: *Bình Định Vương* → *Lê Thái Tổ*.
* **Nguyễn Trãi** *(Tactician / Support — Mưu lược & Tâm công)* *(Chương 4–12; năm ông về với Lê Lợi các sách chép khác nhau)*: **Tâm công** — Thay vì tấn công, có thể *Chiêu dụ* một đơn vị/thành địch đứng kề: giảm *Sĩ khí* phe địch và có tỉ lệ khiến đơn vị thường rời trận; tăng *Hit* cho đồng minh lân cận và phát hiện phục kích trong phạm vi `3` ô.
* **Lê Lai** *(Wall / Vanguard — Giáo & Cận vệ)* *(Chỉ có mặt Chương 1–3; việc cứu chúa là **truyền thuyết**, Toàn thư không chép)*: **Liều thân cứu chúa** — Tăng phòng thủ khi đứng kề **Lê Lợi**; có thể khoác *Hoàng bào* để thu hút toàn bộ đơn vị địch trong tầm nhắm vào mình.
* **Lê Sát** *(Vanguard — Đao & Xung kích)*: **Tiên phong Lam Sơn** — Tăng sát thương và *Move* ở lượt mở giao tranh; tăng *Crit* khi đánh địch ở đường mòn/địa hình thấp.
* **Đinh Lễ (Lê Lễ)** *(Flanker — Kỵ & Tốc chiến)* *(Chương 2–10; xoay tua cùng Lê Sát)*: Cùng Lê Lợi nương náu trên núi Chí Linh năm 1418; chỉ huy phục binh Tốt Động năm 1426; đầu năm 1427 bị bắt ở My Động và bị giết. **Đột kích đồng lầy** — Không chịu phạt di chuyển ở ruộng lầy/bãi lau, tăng sát thương khi đánh tạt sườn đội hình đang hành quân.
* **Lưu Nhân Chú** *(Wall — Trường giáo & Giữ ải)*: **Khóa chặt ải hẹp** — Chống đẩy lùi, tăng phòng thủ và phản đòn ở ô đèo/ải/đường hẹp.
* **Trần Nguyên Hãn** *(Siege / Ranged — Công thành & Thủy bộ)*: **Hạ thành không đổ máu** — Tăng sát thương lên công sự/tường thành; giảm tiêu hao *Độ bền* khi đánh công sự nếu đã có đồng minh vây kín cổng.
* **Nguyễn Chích** *(Tactician / Flanker — Trinh sát & Mở đường)* *(Xoay tua cùng Nguyễn Trãi ở giai đoạn 2)*: **Kế vào Nghệ An** — Tiết lộ một phần bản đồ bị sương mù che, giảm phạt *Lương thảo* khi hành quân đường dài.
* **Nghĩa sĩ Lam Sơn** *(Support / Flanker — nhân vật không định danh, không có Support)*: **Gốc rễ lòng dân** — Tăng thu thập *Lương thảo*/vật phẩm trên bản đồ và tăng *Sĩ khí* gần làng mạc/dân cư.
* **Trục Support Phần VI:** *Quân sư ↔ Lê Lợi*, *Lê Lợi ↔ Nguyễn Trãi*, *Lê Lợi ↔ Lê Lai*, *Lê Sát ↔ Lưu Nhân Chú*, *Trần Nguyên Hãn ↔ Nguyễn Trãi*, *Lê Lợi ↔ Lê Lễ*.

*Đối thủ và boss*

* **Mã Kỳ** *(Boss Chương 1–2, 9)*: Nội quan nhà Minh; luôn chạy thoát.
* **Trần Trí** *(Boss Chương 2, 6)*: Tham tướng; **Phùng Quý** bị chém ở ải Kính Lộng (Ch.2).
* **Sơn Thọ** *(Ch.4, 6)*: Nội quan, bên giảng hòa năm 1423; rút về Nghệ An sau Khả Lưu.
* **Lương Nhữ Hốt** *(Boss Chương 5)*: Tham chính người Việt theo Minh, chạy thoát khỏi Đa Căng. **Cầm Bành** *(Ch.5)*: Tri châu Trà Lân, hàng.
* **Hoành Thành, Chu Kiệt** *(Boss Chương 6)*: Hoành Thành bị chém, Chu Kiệt bị bắt.
* **Nhậm Năng** *(Boss Chương 7)*.
* **Vương Thông** *(Boss Chương 9–10, 12)*: Tổng binh; chạy thoát ở Tốt Động, cố thủ Đông Quan, xin hội thề.
* **Trần Hiệp, Lý Lượng** *(Boss Chương 9)*: Bị chém ở Tốt Động.
* **Liễu Thăng, Lương Minh** *(Boss Chương 11)*: Bị chém ở Mã Yên. **Thôi Tụ, Hoàng Phúc** bị bắt ở Xương Giang.
* **Mộc Thạnh** *(Boss Chương 12)*: Vỡ trận ở Lê Hoa khi thấy ấn tín của Liễu Thăng.

### 4.7. Phần VII: Nhà Tây Sơn

*Nhóm nhân vật phe ta*

* **Nguyễn Huệ (Quang Trung)** *(Lord — Đao & Thần tốc)* *(Chương 1–12)*: **Thần tốc** — Đồng minh bắt đầu lượt trong phạm vi `2` ô được `+1` *Move*; ở các màn hành quân, giảm tiêu hao *Lương thảo* theo chặng. Thăng cấp: *Long Nhương Tướng quân* → *Hoàng đế Quang Trung* (Chương 9).
* **Nguyễn Nhạc** *(Lord / Tactician — Chỉ huy & Mưu kế)* *(Chương 1–7; Chương 8 đứng ở phía đối diện, không thể bị hạ)*: **Kế cũi tù** — Có thể vào ô thành địch ở trạng thái “bị bắt”, mở cổng từ bên trong ở lượt quy định. *(Kế cũi tù là truyền thuyết, ghi rõ trong game.)*
* **Nguyễn Lữ** *(Flanker / Support — Thủy quân & Hậu cần)* *(Chương 1–3, 7)*: **Làm chủ luồng nước** — Tăng *Hit* và sát thương trên/gần mặt nước, tăng hồi phục cho đơn vị đứng trên ô làng/kho lương. Em thứ hai trong ba anh em; năm 1776–1777 đem quân vào Gia Định, năm 1786 đốc thủy quân đánh Phú Xuân.
* **Nguyễn Hữu Chỉnh** *(Tactician / Vanguard — Hữu quân)* *(Chương 7)*: **Kẻ biết đường Bắc Hà** — Lộ bản đồ quanh đơn vị rộng hơn `1` ô ở các màn phía Bắc. Tướng cũ họ Trịnh theo Tây Sơn, làm hữu quân đánh Phú Xuân năm 1786 rồi dẫn đường ra Bắc. Sau trở về với vua Lê, năm 1787 bị Võ Văn Nhậm bắt giết; game không cho ông đi tiếp sau Chương 7.
* **Võ Văn Nhậm** *(Vanguard / Wall — Tả quân)* *(Chương 7)*: **Trọng binh** — Tăng phòng thủ cho đồng minh kề bên khi tấn công thành. Con rể Nguyễn Nhạc, làm tả quân đánh Phú Xuân năm 1786; cuối năm 1787 được sai ra Bắc giết Nguyễn Hữu Chỉnh; năm 1788 bị Nguyễn Huệ giết vì ngờ làm phản (Ngô Văn Sở mật báo). Chương 8 chỉ xuất hiện trong hội thoại sau trận.
* **Ngô Thì Nhậm** *(Tactician — Mưu sĩ)* *(Chương 10–12)*: **Kế lui giữ Tam Điệp** — Rút lui có tổ chức không làm giảm *Sĩ khí*; tăng *Avoid* cho đồng minh trên ô núi/đồn lũy. Theo quân như mưu sĩ, không đứng hàng đầu.
* **Ngô Văn Sở** *(Wall / Lord phụ — Đại tư mã, Trung quân)* *(Chương 10–12)*: **Giữ trung quân** — Đồng minh trong phạm vi `1` ô không bị đẩy lùi. Năm 1788 giữ Bắc Hà, lui về Tam Điệp khi quân Thanh sang; năm 1789 cầm trung quân theo doanh vua.
* **Phan Văn Lân** *(Vanguard — Nội hầu, Tiền quân)* *(Chương 10–12)*: **Muốn rửa nhục Như Nguyệt** — Tăng sát thương khi tấn công đầu tiên trong lượt, giảm *Avoid* khi đứng một mình. Năm 1788 đem 1.000 quân vượt sông Như Nguyệt đánh quân Thanh, thua, một mình chạy về; năm 1789 làm tiên phong.
* **Đô đốc Bảo** *(Siege — Đại đô đốc, Tượng binh)* *(Chương 10, 12)*: **Voi từ Đại Áng** — Điều khiển voi chiến phá công sự gỗ, giẫm đạp gây sát thương lan. Năm 1789 đốc quân voi ngựa theo đường Sơn Minh ra Đại Áng.
* **Đô đốc Long** *(Flanker — Kỵ & Kỳ binh)* *(Chương 10, 12)*: **Kỳ binh Đống Đa** — Xuất hiện từ cạnh bản đồ ở lượt đã định, tăng sát thương khi đánh vào sườn/hậu doanh địch chưa bị phát hiện. Sáng mùng 5 Tết Kỷ Dậu đánh tan trại Khương Thượng, vào thành trước.
* **Nghĩa quân Tây Sơn**, **Thủy binh Tây Sơn**, **Quân voi** *(đơn vị không định danh, không có Support)*: Đơn vị xoay tua.

*Nhân vật không ra trận*

* **Lê Xuân Giác** *(Chương 6)*: Người hàng, theo sử nhà Nguyễn là người bày kế mai phục ở Rạch Gầm – Xoài Mút.
* **Nguyễn Văn Tuyết** *(Chương 9)*: Đem tin quân Thanh chiếm Thăng Long về Phú Xuân.
* **Nguyễn Thiếp** *(Chương 9)*: Được Quang Trung hỏi kế ở Nghệ An.
* **Võ Văn Dũng, Trần Quang Diệu, Bùi Thị Xuân** *(chỉ ở đoạn kết Chương 12)*: Sử chép ba người từ năm 1789 (Võ Văn Dũng giữ Bắc Thành) hoặc từ những năm 1790 trở đi; không ra trận trong Phần VII. Truyền thuyết Bùi Thị Xuân cưỡi voi ở Ngọc Hồi không dùng.

*Đối thủ và boss*

* **Cai đồn thu thuế** *(Boss Chương 1, chức danh chung)* và **cường hào giữ kho** *(Boss Chương 2, chức danh chung)*: Sử không chép tên.
* **Nguyễn Khắc Tuyên** *(Boss Chương 3, bỏ chạy khi thành mất)*: Tuần phủ Quy Nhơn năm 1773.
* **Tống Phước Hiệp** *(Boss Chương 4)*: Tướng chúa Nguyễn chiếm Phú Yên năm 1775. **Hoàng Ngũ Phúc** *(Chương 4, phía hòa hoãn, không thể bị hạ)*: Tướng họ Trịnh vượt Hải Vân.
* **Tống Phước Thiêm** *(Boss Chương 5)*: Bày thủy trận ở Ngã Bảy năm 1782. **Mạn Hòe** *(Boss phụ Chương 5)*: Cai cơ người Pháp (Manuel), đi tàu Tây, chết khi bị vây đốt.
* **Chiêu Tăng, Chiêu Sương** *(Boss Chương 6, bỏ chạy)*: Cháu vua Xiêm, đem 2 vạn thủy quân và 300 chiến thuyền.
* **Hoàng Đình Thể** *(Boss Chương 7)*: Phó tướng họ Trịnh, tử trận cùng hai con. **Phạm Ngô Cầu** *(Chương 7, ra hàng)*: Trấn thủ Phú Xuân.
* **Đặng Văn Trấn** *(Boss phụ Chương 8, bị bắt)*: Đem viện binh từ Gia Định ra cứu Nguyễn Nhạc.
* **Thổ phỉ và toán quân quấy phá** *(Chương 9, chức danh chung)*.
* **Hứa Thế Hanh** *(Boss Chương 11)*: Đề đốc nhà Thanh, cùng Tôn Sĩ Nghị đem đạo quân Lạng Sơn sang (theo *Cương mục*); sử nhà Thanh chép ông tử trận năm 1789.
* **Sầm Nghi Đống** *(Boss Chương 12)*: Tri phủ Điền Châu, thắt cổ chết khi trại Khương Thượng vỡ (gò Đống Đa theo *Cương mục*).
* **Tôn Sĩ Nghị** *(Boss Chương 12, không thể bị hạ, bỏ chạy qua cầu phao)*: Tổng đốc Lưỡng Quảng, chỉ huy toàn quân Thanh.

* **Trục Support Phần VII:** *Quân sư ↔ Nguyễn Huệ*, *Nguyễn Huệ ↔ Nguyễn Nhạc*, *Nguyễn Huệ ↔ Nguyễn Lữ*, *Nguyễn Huệ ↔ Võ Văn Nhậm*, *Nguyễn Huệ ↔ Ngô Thì Nhậm*, *Ngô Văn Sở ↔ Phan Văn Lân*.
* **Ghi chú lịch sử Phần VII:** Bùi Thị Xuân, Trần Quang Diệu và Võ Văn Dũng đã rút khỏi đội hình vì sử không chép họ ở các trận 1771–1789; “Thủy tướng Tây Sơn” thay bằng **Nguyễn Lữ**. Quân voi ở Ngọc Hồi – Đống Đa theo *Hoàng Lê nhất thống chí*: Quang Trung cưỡi voi đốc chiến ở Ngọc Hồi, quân voi của đô đốc Bảo đến từ Đại Áng. Đối chiếu ở `history-notes/part-7-tay-son.md`.

## 5. Chi tiết 84 chương (7 phần × 12 chương) & hệ thống nhiệm vụ

### 5.1. Phần I: Nhà Ngô (12 Chương)

#### Giai đoạn 1 — Tập hợp & Hạ thành Đại La (Chương 1–4)

##### Chương 1: Khởi nghĩa từ Ái Châu & Lời hiệu triệu dựng cờ
* **Bối cảnh & Thời điểm:** Năm 938, sau khi nha tướng Kiều Công Tiễn giết Tiết độ sứ Dương Đình Nghệ (937), **Ngô Quyền** (con rể Đình Nghệ, đang quản Ái Châu) cất quân từ Ái Châu ra đánh kẻ phản nghịch.
* **Bản đồ & Cơ chế đặc thù:** Đường mòn trung du, đồi thấp, khe suối và các gò đất; giới thiệu di chuyển theo địa hình, tầm đánh và cách nhận *EXP* cơ bản.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Đưa **Ngô Quyền** tới điểm tập kết an toàn và hạ chỉ huy canh gác.
  * *Phụ:* Thu gom 2 rương tiếp tế (*Lương thảo* & *Vật liệu rèn*) trên đồi.
  * *Nhân vật/Support:* Cho **Dương Tam Kha** giữ ô gò đất ít nhất `2` lượt trong khi **Ngô Quyền** tiến lên.
  * *Thử thách:* Hoàn thành trong `<= 8` lượt và giữ *Sĩ khí* `>= 65`.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1–2 mở đường qua chốt tiền tiêu; Lượt 3–4 xuất hiện toán quân viện trợ nhỏ từ sườn đồi; hạ chỉ huy kết thúc màn.
* **Gợi ý xoay tua & Tài nguyên:** Ưu tiên *Vanguard* và *Flanker* mở đường nhanh; tránh dồn toàn bộ đòn đánh nặng vào một vũ khí duy nhất ngay đầu trận.
* **Ghi chú hội thoại / Support:** Hội thoại mở đầu giữa **Ngô Quyền**, **Dương Tam Kha** và quân sư về việc đòi nợ máu cho Dương Đình Nghệ. Mở *Support C* Quân sư ↔ Ngô Quyền.

##### Chương 2: Vượt đèo, phá chốt kiểm soát & Tập hợp nghĩa quân
* **Bối cảnh & Thời điểm:** Trên đường ra Bắc, quân Hoan Châu của **Đinh Công Trứ** (quyền thứ sử Hoan Châu, nha tướng cũ của Dương Đình Nghệ) theo đường núi tới hội với Ngô Quyền. *Bản M4: Công Trứ đi trước cùng Ngô Quyền từ Chương 1; quân Hoan Châu tới ở lượt 2.*
* **Bản đồ & Cơ chế đặc thù:** Đèo hẹp, vách đá, trạm gác và đường vòng; *Lương thảo* tiêu hao nhanh hơn khi di chuyển trên dốc cao, cung/nỏ có lợi thế tầm cao.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Chiếm giữ chốt kiểm soát trên đỉnh đèo và hạ tướng trấn thủ.
  * *Phụ:* Không để mất bất kỳ đơn vị đồng minh nào trong nhóm tiên phong.
  * *Nhân vật/Support:* Kích hoạt hỗ trợ đứng kề giữa **Ngô Quyền** và **Đinh Công Trứ** (mở *Support C*).
  * *Thử thách:* Tiêu hao ít hơn `25` *Lương thảo* toàn trận.
* **Luồng sự kiện & Nhịp lượt:** Đầu trận vượt hai lớp chướng ngại/trạm gác; Lượt 5 quân địch trên đèo siết chặt đội hình; chiếm chốt mở cổng tiến vào vùng đồng bằng.
* **Gợi ý xoay tua & Tài nguyên:** Dùng đơn vị cơ động/tầm xa dọn chốt trước khi đưa bộ binh nặng áp sát; theo dõi sát *Lương thảo*.
* **Ghi chú hội thoại / Support:** **Đinh Công Trứ** gia nhập; ông nói rõ chỉ theo tới khi vào được Đại La rồi phải về giữ Hoan Châu.

##### Chương 3: Bến sông và cuộc giao tranh mở đường tiến quân
* **Bối cảnh & Thời điểm:** Tiến về các ngã sông dẫn vào vùng trung tâm, chạm trán lực lượng thủy – bộ trấn giữ bến vượt.
* **Bản đồ & Cơ chế đặc thù:** Bờ sông, bến đò, bãi bồi và luồng nước nông; giới thiệu khắc chế **Thuyền nhẹ – Thuyền lớn – Thủy kích** và hiệu ứng địa hình ven sông.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Làm chủ bến sông chính và đánh bại chỉ huy cánh quân giữ bến.
  * *Phụ:* Phá hủy hoặc chiếm 2 thuyền tiếp tế của địch trước khi chúng rút khỏi bản đồ.
  * *Nhân vật/Support:* Cho **Thủy tướng ven sông** thực hiện *Follow-up* hoặc đánh trúng mục tiêu trên bãi bồi.
  * *Thử thách:* Không để *Sĩ khí* rơi xuống dưới `55`.
* **Luồng sự kiện & Nhịp lượt:** Giao tranh giành bến ở nửa đầu bản đồ; Lượt 4 thuyền địch tiến vào luồng giữa sông; dứt điểm chỉ huy để mở đường tiến thẳng về Đại La.
* **Gợi ý xoay tua & Tài nguyên:** Thủy tướng ven sông và Nghĩa binh Ái Châu là đơn vị xoay tua; dùng thủy tướng để dẫn dụ, nghĩa binh để giữ bến.
* **Ghi chú hội thoại / Support:** Quân sư quan sát cách quân thủy đọc dòng chảy, chuẩn bị cho Bạch Đằng.

##### Chương 4: Công hạ thành Đại La & Bước ngoặt làm chủ trung tâm
* **Bối cảnh & Thời điểm:** Đánh vào Đại La, nơi Kiều Công Tiễn cố thủ chờ viện binh Nam Hán. Ngô Quyền giết được Công Tiễn trước khi hạm đội Hoằng Tháo kịp tới, khiến địch mất nội ứng.
* **Bản đồ & Cơ chế đặc thù:** Thành đất, hào nước, cổng chính, đường hẹp và các tháp canh; công sự tăng phòng thủ cho quân thủ thành, cần kết hợp phá chốt và điều tiết *Độ bền vũ khí*.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Chiếm giữ chốt chỉ huy trung tâm của thành và hạ **Kiều Công Tiễn** (chủ tướng địch).
  * *Phụ:* Mở khóa/giải cứu nhóm nghĩa sĩ bị giam giữ ở khu vực sườn thành.
  * *Nhân vật/Support:* Cho **Dương Tam Kha** đứng trên ô hào/lũy hoặc chốt phòng thủ ít nhất 2 lượt; **Đinh Công Trứ** đứng kề **Ngô Quyền** khi hạ Kiều Công Tiễn (mở *Support B*).
  * *Thử thách:* Hoàn thành mà không có vũ khí chính nào bị gãy (`Durability = 0`).
* **Luồng sự kiện & Nhịp lượt:** Phá vòng phòng thủ ngoài ở Lượt 1–4; Lượt 5 địch mở cổng phụ phản công; chiếm chốt trung tâm kết thúc Giai đoạn 1.
* **Gợi ý xoay tua & Tài nguyên:** Mang theo vũ khí dự phòng hoặc sửa chữa sớm trước khi vào giao tranh tầm gần liên tục trong thành.
* **Ghi chú hội thoại / Support:** **Ngô Quyền** và **Dương Tam Kha** bàn về trật tự sau khi hạ thành; hé lộ tham vọng của Tam Kha.

#### Giai đoạn 2 — Bạch Đằng & Dựng triều Ngô (Chương 5–8)

##### Chương 5: Chuẩn bị trận địa ven sông & Cắm cọc ngầm trong đêm
* **Bối cảnh & Thời điểm:** Đêm trước trận quyết chiến trên sông Bạch Đằng, quân ta bố trí trận địa, bãi cọc và lực lượng phục kích.
* **Bản đồ & Cơ chế đặc thù:** Ban đêm/tầm nhìn hạn chế, bãi bồi, cửa sông và các ô đặt cọc; tập trung vào bố trí đội hình, bảo vệ công binh/thủy binh và giữ bí mật vị trí.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Hoàn tất việc dựng/kích hoạt các cụm cọc ngầm trọng yếu và bảo vệ lực lượng thi công. *Bản M4: đóng xong 3 cụm (mỗi cụm cần quân ta đứng ở khu đóng cọc 3 lượt, cộng dồn) và giữ tới sáng (hết lượt 8).*
  * *Phụ:* Tiêu diệt toán trinh sát/do thám của địch trước khi chúng kịp rút về báo tin.
  * *Nhân vật/Support:* Cho **Thủy tướng ven sông** đứng gần cụm cọc/bãi bồi khi hoàn thành chốt.
  * *Thử thách:* Không để bất kỳ cụm cọc trọng yếu nào bị phá hủy.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1–4 triển khai đội hình và dựng cọc; Lượt 5–6 toán thuyền do thám địch tiến vào vùng cửa sông; xử lý gọn gàng trước bình minh.
* **Gợi ý xoay tua & Tài nguyên:** Ưu tiên đơn vị cơ động nhanh và trinh sát; giữ *Sĩ khí* ổn định để chuẩn bị cho trận lớn.
* **Ghi chú hội thoại / Support:** Mở *Support B* Quân sư ↔ Ngô Quyền (tính giờ triều cho bãi cọc).

##### Chương 6: Đại thắng Bạch Đằng — Thủy triều, bãi cọc & Hạm đội xâm lược
* **Bối cảnh & Thời điểm:** Cuối năm 938, Lưu Hoằng Tháo (con vua Nam Hán) đem chiến thuyền theo sông Bạch Đằng vào. Ngô Quyền cho đóng cọc lớn vạt nhọn bịt sắt ở cửa sông, dùng thuyền nhẹ khiêu chiến lúc triều lên rồi giả thua dụ địch vào bãi cọc; triều rút, thuyền địch mắc cọc lật úp, Hoằng Tháo bị giết.
* **Bản đồ & Cơ chế đặc thù:** Lòng sông rộng, bãi bồi, bãi cọc ngầm và **chu kỳ thủy triều lên/rút** theo lượt; nước lên giúp thuyền lớn di chuyển/tấn công mạnh hơn nhưng che khuất cọc ngầm, nước rút làm lộ cọc và cản trở thuyền lớn.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Đánh bại **Lưu Hoằng Tháo** và phá vỡ đội hình chủ lực của hạm đội Nam Hán.
  * *Phụ:* Dụ ít nhất 3 thuyền địch va chạm/mắc kẹt vào khu vực bãi cọc khi nước rút.
  * *Nhân vật/Support:* Kích hoạt hiệu ứng **Hiệu lệnh Bạch Đằng** của **Ngô Quyền** hỗ trợ đồng minh trong tầm `2` ô.
  * *Thử thách:* Giữ *Sĩ khí* toàn quân `>= 75` khi kết thúc trận.
* **Luồng sự kiện & Nhịp lượt:** Giai đoạn đầu thuyền nhẹ nhử địch tiến sâu; giữa trận thủy triều đổi chiều làm lộ cọc và bẻ gãy đội hình địch; cuối trận tổng lực hạ chủ tướng.
* **Gợi ý xoay tua & Tài nguyên:** Kết hợp thuyền nhẹ cơ động, đơn vị tầm xa/hỏa công và lực lượng giữ bến; chú ý nhịp lượt đổi thủy triều.
* **Ghi chú hội thoại / Support:** Cao trào của Giai đoạn 2: **Ngô Quyền**, **Dương Tam Kha**, **Đinh Công Trứ** và quân sư cùng chứng kiến thủy triều rút.

##### Chương 7: Dẹp dư đảng & Củng cố bờ cõi sau chiến thắng
* **Bối cảnh & Thời điểm:** Sau đại thắng Bạch Đằng, tàn quân và các thế lực quấy nhiễu còn sót lại gây rối ở vùng ven sông/biên giới.
* **Bản đồ & Cơ chế đặc thù:** Sông nhánh, đầm lầy, làng mạc ven bờ và các điểm chốt nhỏ; địch chia cụm nhỏ lẻ, đòi hỏi chia quân hợp lý và giữ nhịp hồi phục tài nguyên.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Quét sạch các cụm quân dư đảng và chiếm lại toàn bộ chốt kiểm soát.
  * *Phụ:* Thu hồi toàn bộ kho tiếp tế bị tàn quân chiếm giữ.
  * *Nhân vật/Support:* Cho **Dương Tam Kha** hoặc **Đinh Công Trứ** hạ gục ít nhất 2 đơn vị địch.
  * *Thử thách:* Hoàn thành mà không mất thêm *Lương thảo* ngoài mức tiêu hao cơ bản.
* **Luồng sự kiện & Nhịp lượt:** Chia đội hình xử lý hai hướng song song; Lượt 5 xuất hiện nhóm tàn quân định rút chạy qua bến sông; chặn đứng và dứt điểm.
* **Gợi ý xoay tua & Tài nguyên:** Dịp tốt để luyện cấp cho các đơn vị cấp thấp hơn và sửa chữa/bổ sung trang bị.
* **Ghi chú hội thoại / Support:** Những cuộc trò chuyện lắng lại sau trận lớn. *(Toàn thư không chép trận dẹp dư đảng cụ thể sau Bạch Đằng; chương này là trận luyện quân, đối thủ không có tên.)*

##### Chương 8: Xưng vương ở Cổ Loa & Kiến thiết nền tự chủ
* **Bối cảnh & Thời điểm:** Mùa xuân năm 939, Ngô Quyền xưng vương, đóng đô ở Loa Thành (Cổ Loa), lập Dương thị làm hoàng hậu, đặt trăm quan, định triều nghi phẩm phục.
* **Bản đồ & Cơ chế đặc thù:** Thành cổ nhiều vòng lũy, hào nước, cổng thành và các khu vực trấn giữ; nhấn mạnh tổ chức đội hình phòng thủ – điều phối và giữ vững trật tự.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Bảo vệ thành cổ và đẩy lùi lực lượng tập kích/phá hoại trong số lượt quy định.
  * *Phụ:* Giữ nguyên toàn bộ tháp canh/chốt bảo vệ vòng ngoài.
  * *Nhân vật/Support:* Đưa **Ngô Quyền** đứng tại ô chốt trung tâm cổ thành ít nhất 1 lượt.
  * *Thử thách:* Đạt mức *Sĩ khí* `>= 80` vào cuối màn.
* **Luồng sự kiện & Nhịp lượt:** Mở màn bằng lễ/thế trận củng cố thành lũy; giữa trận xuất hiện đợt tập kích thăm dò; giữ vững thành trì kết thúc Giai đoạn 2.
* **Gợi ý xoay tua & Tài nguyên:** Tận dụng lợi thế phòng thủ của thành cổ và xoay tua các tướng giữ chốt.
* **Ghi chú hội thoại / Support:** Mở *Support A* Ngô Quyền ↔ Đinh Công Trứ (ông về lại Hoan Châu, rời đội hình sau chương này), *Support B* Ngô Quyền ↔ Dương Tam Kha (lời gửi gắm) và *Support A* Quân sư ↔ Ngô Quyền (đặt tên *Sơn Hà Lục*).

#### Giai đoạn 3 — Biến cố Cổ Loa & Khởi đầu phân tranh (Chương 9–12)

##### Chương 9: Ngô Vương băng hà — Bình Vương cướp ngôi
* **Bối cảnh & Thời điểm:** Năm 944, Ngô Quyền mất, di chúc giao Dương Tam Kha giúp con. Tam Kha cướp ngôi, xưng Bình Vương, nhận con thứ Ngô Xương Văn làm con nuôi; con trưởng Ngô Xương Ngập phải bỏ chạy.
* **Bản đồ & Cơ chế đặc thù:** Loa Thành ban đêm, nhiều cổng và hành lang; quân của Tam Kha chiếm dần các cổng theo lượt. Nhóm ta chỉ có **Ngô Xương Ngập**, quân sư và vài nghĩa binh.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Hộ tống **Ngô Xương Ngập** ra khỏi Loa Thành tới bến sông phía Đông trước khi các cổng bị khóa.
  * *Phụ:* Không để mục tiêu dân sự/cận thần bị hạ gục.
  * *Nhân vật/Support:* **Ngô Xương Ngập** phải sống sót; **Dương Tam Kha** xuất hiện ở phe địch. *Bản M4: nhiệm vụ nhân vật là Xương Ngập thoát ra mà không tự tay ra đòn; Tam Kha đứng chắn cổng Đông, về 0 HP thì rút đi (ông còn sống tới năm 950).*
  * *Thử thách:* Không để *Sĩ khí* tụt xuống dưới `60` trong suốt trận.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1 tin Ngô Vương mất; Lượt 2 Tam Kha cho đóng cổng Bắc; Lượt 4 cổng Tây; tới bến sông thì kết thúc màn.
* **Gợi ý xoay tua & Tài nguyên:** Ưu tiên đơn vị có khả năng giữ *Sĩ khí* và kiểm soát không gian hẹp.
* **Ghi chú hội thoại / Support:** Bi kịch của lời gửi gắm ở Chương 8: người được giao đứng cạnh đã đứng trước.

##### Chương 10: Trà Hương — Ba lần truy bắt
* **Bối cảnh & Thời điểm:** Xương Ngập trốn về Nam Sách, được **Phạm Lệnh Công** ở Trà Hương che giấu trong động núi. Tam Kha ba lần sai Dương Cát Lợi và Đỗ Cảnh Thạc đem quân đến bắt đều không được.
* **Bản đồ & Cơ chế đặc thù:** Thành cổ, đường hào, cổng ra vào và khu vực sườn thành; tình thế chuyển biến đột ngột, đòi hỏi giữ bình tĩnh, bảo toàn lực lượng chủ chốt và quản lý *Sĩ khí* khắt khe.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Giữ **Ngô Xương Ngập** sống sót qua ba đợt truy bắt và đưa vào động núi an toàn.
  * *Phụ:* Thu thập mật thư/vật phẩm quan trọng tại chốt phía Bắc trước khi bị phong tỏa.
  * *Nhân vật/Support:* **Dương Cát Lợi** và **Đỗ Cảnh Thạc** chỉ rút lui khi HP về `0` (họ còn trở lại ở Chương 11). Mở *Support C/B* Phạm Lệnh Công ↔ Ngô Xương Ngập. *Bản M4: nhiệm vụ nhân vật là Phạm Lệnh Công đứng kề Xương Ngập khi hết lượt ít nhất 3 lượt; thử thách là không để Lệnh Công gục.*
  * *Thử thách:* Hoàn thành mà không để mất đơn vị chủ lực nào.
* **Luồng sự kiện & Nhịp lượt:** Ba đợt truy bắt ở Lượt 1, 5 và 9, mỗi đợt từ một hướng; sau đợt thứ ba, **Phạm Lệnh Công** mở lối vào động núi và màn kết thúc khi Xương Ngập vào động.
* **Gợi ý xoay tua & Tài nguyên:** Chú ý các nhân vật có khả năng chống đẩy lùi và giảm sụt *Sĩ khí*.
* **Ghi chú hội thoại / Support:** Toàn thư khen Phạm Lệnh Công là trung thần, ví với Trình Anh, Chữ Cữu. Đây là màn nặng tâm lý nhất của Phần I.

##### Chương 11: Quay giáo ở Từ Liêm — Truất Bình Vương
* **Bối cảnh & Thời điểm:** Năm 950, Tam Kha sai Xương Văn cùng hai sứ họ Dương, họ Đỗ đi đánh hai thôn Đường, Nguyễn. Đến Từ Liêm, Xương Văn thuyết phục hai sứ quay quân đánh úp Tam Kha, khôi phục cơ nghiệp họ Ngô; Xương Văn tha chết cho Tam Kha vì ơn nuôi dưỡng.
* **Bản đồ & Cơ chế đặc thù:** Đồng bằng, đường đê và Loa Thành; nửa đầu bản đồ là đường hành quân từ Từ Liêm về, nửa sau là Loa Thành phòng bị lỏng vì quân chủ lực đã đi.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Quay quân về đánh úp Loa Thành, chiếm chốt trung tâm và bắt sống **Dương Tam Kha**.
  * *Phụ:* Bảo vệ các làng dọc đường đê (không để làng nào bị đốt).
  * *Nhân vật/Support:* Mở *Support C* Ngô Xương Văn ↔ Đỗ Cảnh Thạc trước trận. **Dương Tam Kha** về `0` HP thì bị bắt, không tử trận; Xương Văn tha chết và giáng làm Chương Dương Công (theo Toàn thư).
  * *Thử thách:* Hoàn thành trong `<= 10` lượt.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1 hội thoại ở Từ Liêm, **Dương Cát Lợi** và **Đỗ Cảnh Thạc** đổi sang phe ta; Lượt 3–6 hành quân về; Lượt 7 Tam Kha phát hiện và đóng cổng; bắt Tam Kha kết thúc màn.
* **Gợi ý xoay tua & Tài nguyên:** Đây là lần đầu dùng **Ngô Xương Văn**, **Dương Cát Lợi** và **Đỗ Cảnh Thạc** ở phe ta.
* **Ghi chú hội thoại / Support:** Lê Văn Hưu chê Xương Văn tha Tam Kha là “lầm to”; Ngô Sĩ Liên lại khen là nhân. Quân sư ghi cả hai lời vào *Sơn Hà Lục*.

##### Chương 12: Hoa Lư không hạ — Khúc vĩ thanh triều Ngô
* **Bối cảnh & Thời điểm:** Năm 951, hai vương Ngô Xương Văn và Ngô Xương Ngập cùng trị vì, đem quân đánh **Đinh Bộ Lĩnh** ở Hoa Lư vì không chịu thần phục. Bộ Lĩnh đưa con là Đinh Liễn làm con tin; hai vương treo Liễn trên ngọn sào ép hàng, Bộ Lĩnh vẫn sai bắn. Đánh hơn một tháng không được, hai vương rút quân. Phần kết: Xương Ngập mất (954); năm 965 Xương Văn trúng tên phục binh ở thôn Đường, Nguyễn mà chết; các hào trưởng nổi lên thành 12 sứ quân.
* **Bản đồ & Cơ chế đặc thù:** Núi đá vôi và đầm trũng quanh Hoa Lư; quân Hoa Lư phòng thủ trên các vách đá, có tay nỏ tầm xa; *Lương thảo* phe ta giảm mỗi lượt vì vây lâu.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Giữ vòng vây `12` lượt mà không mất đơn vị chủ chốt, sau đó rút toàn quân về bến sông an toàn. *Bản M4: có quân ta trong vòng vây quanh Hoa Lư ít nhất 8 lượt; từ lượt 13 mọi đơn vị còn trên bàn cờ đứng ở hàng bến sông.*
  * *Phụ:* Phá hủy `3` chốt nỏ trên vách đá trước khi rút.
  * *Nhân vật/Support:* **Đinh Bộ Lĩnh** không thể bị hạ (về `1` HP thì rút vào động). Mở *Support C/B* Ngô Xương Văn ↔ Ngô Xương Ngập và *Support B* Ngô Xương Văn ↔ Đỗ Cảnh Thạc.
  * *Thử thách:* Thắng với *Sĩ khí* `>= 70` và không mất đơn vị chủ chốt nào.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1–4 áp sát; Lượt 5 cảnh ngọn sào; Lượt 6–12 cầm cự trước tay nỏ và đợt đánh ra của quân Hoa Lư; Lượt 13 lệnh rút quân. Sau trận là đoạn kết kể năm 954 và 965.
* **Gợi ý xoay tua & Tài nguyên:** Màn này không thể “thắng” theo nghĩa hạ thành, vì sử chép hai vương rút về. Thử thách là rút quân gọn gàng.
* **Ghi chú hội thoại / Support:** Dư âm: quân sư ghi rằng đứa trẻ trên ngọn sào và người cha bắn tên ấy về sau sẽ dựng nên Đại Cồ Việt. Nối sang Phần II.

### 5.2. Phần II: Nhà Đinh – Tiền Lê (12 Chương)

#### Giai đoạn 1 — Cờ lau & Dẹp 12 sứ quân (Chương 1–4)

##### Chương 1: Cờ lau Đào Áo — Cầu gãy Đàm Gia Nương Loan
* **Bối cảnh & Thời điểm:** Thuở nhỏ, Đinh Bộ Lĩnh mồ côi cha, cùng trẻ chăn trâu cầm hoa lau làm cờ rước, đánh trẻ các thôn khác. Phụ lão các sách đem con em theo, lập cậu làm trưởng ở sách Đào Áo. Người chú giữ sách Bông đem quân chống lại.
* **Bản đồ & Cơ chế đặc thù:** Đầm lầy, bãi lau, đường mòn đất và một cây cầu tre; ô lau giúp ẩn nấp nhưng làm chậm di chuyển. Cầu gãy ở giữa trận chia đôi bản đồ.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Rút qua cầu khi quân của người chú dồn tới, gom lại quân còn sót, rồi quay lại buộc **Người chú giữ sách Bông** hàng.
  * *Phụ:* Thu thập 2 cụm tiếp tế giấu trong bãi lau.
  * *Nhân vật/Support:* Kích hoạt *Personal Trait* **Vạn thắng vương** của **Đinh Bộ Lĩnh** khi hạ địch.
  * *Thử thách:* Không để đơn vị *Trẻ chăn trâu Đào Áo* nào bị hạ gục.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1–3 quân người chú áp đảo; Lượt 4 cầu ở Đàm Gia Nương Loan gãy, Đinh Bộ Lĩnh rơi xuống bùn (sự kiện cố định, không mất máu); Lượt 6 gom quân phản công; người chú hàng khi HP về `0`.
* **Gợi ý xoay tua & Tài nguyên:** Ưu tiên đơn vị đi đầm tốt; *Lương thảo* gọn nhẹ.
* **Ghi chú hội thoại / Support:** Toàn thư chép người chú toan đâm thì thấy hai con rồng vàng hộ vệ nên sợ lui. Game giữ chi tiết này trong lời kể và *Sơn Hà Lục* ghi rõ là **truyền thuyết**. Sau trận, người đời gọi cậu là Vạn Thắng Vương.

##### Chương 2: Nương nhờ Trần Minh Công — Phạm Phòng Át về hàng
* **Bối cảnh & Thời điểm:** Năm 967, 12 sứ quân tranh nhau làm trưởng. Đinh Bộ Lĩnh cùng con là Liễn đến nương **Trần Minh Công** ở Bố Hải Khẩu; Minh Công nhận ông làm con nuôi, giao cho coi quân đi đánh các hùng trưởng khác. **Phạm Phòng Át** ở Đằng Châu đem quân về hàng.
* **Bản đồ & Cơ chế đặc thù:** Cửa sông Bố Hải, đường đê hẹp, bến đò và trại Đằng Châu; di chuyển theo hàng dọc trên đê và điều kiện *Chiêu hàng*.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Đưa **Phạm Phòng Át** về `0` HP để ông chịu hàng (không thể bị hạ).
  * *Phụ:* Bảo vệ sứ giả của Trần Minh Công tới trại Đằng Châu.
  * *Nhân vật/Support:* Cho **Trần Lãm** đứng gần **Đinh Bộ Lĩnh** ít nhất 2 lượt; mở *Support C/B* Trần Lãm ↔ Đinh Bộ Lĩnh.
  * *Thử thách:* Hoàn thành mà không mất đơn vị nào.
* **Luồng sự kiện & Nhịp lượt:** Vượt đường đê ở nửa đầu; Lượt 5 Phòng Át ra trận; khi ông hàng, quân Đằng Châu chuyển sang phe ta.
* **Gợi ý xoay tua & Tài nguyên:** Dùng **Trần Lãm** giữ *Sĩ khí*; không dồn quân trên đê.
* **Ghi chú hội thoại / Support:** Toàn thư: Minh Công thấy Bộ Lĩnh “dáng mạo khôi ngô lạ thường, lại có khí lượng”. Kết chương ghi Phòng Át về sau làm Thân vệ tướng quân.

##### Chương 3: Ô Man và Đỗ Động Giang
* **Bối cảnh & Thời điểm:** Năm 967, Trần Minh Công mất. Hơn 500 con em họ Ngô ở Đỗ Động Giang đem quân đánh, đến đất Ô Man thì bị người làng là **Ngô Phó sứ** đánh lui. Đinh Bộ Lĩnh nhân đó cất quân đánh vùng sông và động của sứ quân **Đỗ Cảnh Thạc**.
* **Bản đồ & Cơ chế đặc thù:** Làng Ô Man có lũy tre, sông Đỗ Động và các động núi thấp; khắc chế binh chủng giữa giáo, kỵ và đao.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Giữ Ô Man đến khi Ngô Phó sứ phản công (Lượt 4), rồi đẩy **Đỗ Cảnh Thạc** khỏi chốt chỉ huy Đỗ Động.
  * *Phụ:* Phá kho lương ở cánh phụ.
  * *Nhân vật/Support:* **Đỗ Cảnh Thạc** rút lui khi HP về `0`. **Phạm Phòng Át** đứng giữ cổng làng ít nhất 2 lượt.
  * *Thử thách:* Thắng trong `<= 10` lượt.
* **Luồng sự kiện & Nhịp lượt:** Mở màn bằng lễ tang Trần Minh Công; Lượt 1–3 giữ làng; Lượt 4 Ngô Phó sứ xuất hiện như đơn vị sự kiện; Lượt 5 trở đi tiến vào Đỗ Động.
* **Gợi ý xoay tua & Tài nguyên:** Từ chương này **Lê Hoàn** vào đội hình dưới quyền Đinh Liễn.
* **Ghi chú hội thoại / Support:** Đỗ Cảnh Thạc từng là người quay giáo theo Ngô Xương Văn (Phần I); nay chính ông thành sứ quân bị dẹp. Toàn thư chép “không bộ lạc nào không hàng phục”, không chép kết cục riêng của ông.

##### Chương 4: Đường Lâm — Ngô Nhật Khánh hàng phục
* **Bối cảnh & Thời điểm:** Năm 967–968, Đinh Bộ Lĩnh đánh sứ quân Đường Lâm **Ngô Nhật Khánh**, cháu Ngô Quyền. Nhật Khánh hàng; Đinh Bộ Lĩnh lấy mẹ Khánh làm hoàng hậu, gả em gái Khánh cho Đinh Liễn và gả công chúa cho Khánh để dập lòng oán.
* **Bản đồ & Cơ chế đặc thù:** Vùng gò đồi Đường Lâm, đường đất đỏ và thành lũy làng cổ; vừa đánh vừa giữ để dân không chạy loạn.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Đưa **Ngô Nhật Khánh** về `0` HP để ông chịu hàng.
  * *Phụ:* Không để làng nào trong bản đồ bị cháy.
  * *Nhân vật/Support:* Mở *Support C* Đinh Bộ Lĩnh ↔ Lê Hoàn và *Support C* Đinh Bộ Lĩnh ↔ Đinh Liễn.
  * *Thử thách:* Giữ *Sĩ khí* toàn quân `>= 75`.
* **Luồng sự kiện & Nhịp lượt:** Giai đoạn 1 vượt lũy ngoài; Giai đoạn 2 Nhật Khánh phản kích bằng quân làng; Giai đoạn 3 ông hàng.
* **Gợi ý xoay tua & Tài nguyên:** Phối hợp **Đinh Liễn** (tiên phong) và **Lê Hoàn** (giữ sườn).
* **Ghi chú hội thoại / Support:** Kết chương, Nhật Khánh “bề ngoài cười nói như không” (Toàn thư). Đây là mầm của biến cố năm 979 ở Ch.8.

#### Giai đoạn 2 — Dựng Đại Cồ Việt & Biến cố Hoa Lư (Chương 5–8)

##### Chương 5: Một phen cất quân — Lập nước ở Hoa Lư
* **Bối cảnh & Thời điểm:** Năm 968, Đinh Bộ Lĩnh dẹp nốt các sứ quân, trong đó có **Kiều Công Hãn** (Phong Châu) và **Lý Khuê** (Siêu Loại), rồi lên ngôi, đặt quốc hiệu Đại Cồ Việt, đóng đô ở Hoa Lư.
* **Bản đồ & Cơ chế đặc thù:** Hai mặt trận trên một bản đồ rộng: đồng bằng Phong Châu ở cánh trái, bãi sông Siêu Loại ở cánh phải; phải chia quân.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Buộc cả **Kiều Công Hãn** và **Lý Khuê** rút lui (HP về `0`).
  * *Phụ:* Chiếm 3 chốt tiếp tế trước Lượt 8.
  * *Nhân vật/Support:* Mở *Support C* Quân sư ↔ Lê Hoàn.
  * *Thử thách:* Thắng trong `<= 12` lượt.
* **Luồng sự kiện & Nhịp lượt:** Hai boss hành động độc lập; khi một cánh thắng, cánh đó được tiếp viện sang cánh kia. Kết chương là lễ lên ngôi ở Hoa Lư (cảnh hội thoại).
* **Gợi ý xoay tua & Tài nguyên:** Chia đội theo binh chủng; giữ dự bị cho cánh yếu.
* **Ghi chú hội thoại / Support:** Toàn thư không chép từng trận với từng sứ quân, chỉ chép “một phen cất quân là dẹp yên”. Vì thế chương này không có chi tiết riêng về kết cục của hai sứ quân.

##### Chương 6: Mười đạo quân — Diễn tập dưới chân Hoa Lư
* **Bối cảnh & Thời điểm:** Năm 971, Lê Hoàn làm Thập đạo tướng quân, Nguyễn Bặc làm Định quốc công. Mùa xuân năm 974, triều đình định quân mười đạo. Chương này là **buổi diễn tập**, không phải trận có thật: Toàn thư không chép trận đánh nào trong những năm 968–978.
* **Bản đồ & Cơ chế đặc thù:** Núi đá vôi, khe hẹp và cửa ngõ Hoa Lư. Hai phe đều là quân ta, binh khí gỗ: đơn vị về `0` HP chỉ bị loại khỏi màn, không mất *Độ bền vũ khí*.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Phe **Lê Hoàn** chiếm cửa ngõ do phe **Phạm Hạp** giữ trong `10` lượt.
  * *Phụ:* Không đơn vị nào của ta bị loại.
  * *Nhân vật/Support:* Mở *Support B* Đinh Bộ Lĩnh ↔ Lê Hoàn, *Support C* Nguyễn Bặc ↔ Phạm Hạp, *Support B* Đinh Bộ Lĩnh ↔ Đinh Liễn.
  * *Thử thách:* Dùng đủ cả ba binh chủng mới của *Quân thập đạo*.
* **Luồng sự kiện & Nhịp lượt:** Chương hướng dẫn cách xoay tua đội hình lớn. Đinh Tiên Hoàng và Đinh Liễn đứng xem trên gò, không tham chiến.
* **Gợi ý xoay tua & Tài nguyên:** Giới thiệu *Quân thập đạo* làm đơn vị xoay tua.
* **Ghi chú hội thoại / Support:** Năm 972 Đinh Liễn đi sứ Tống, năm 973 nhà Tống phong vương cho cha con họ Đinh. Hội thoại cuối chương nhắc việc năm 978 Tiên Hoàng lập con nhỏ Hạng Lang làm thái tử.

##### Chương 7: Đêm máu ở Hoa Lư — Truy bắt Đỗ Thích
* **Bối cảnh & Thời điểm:** Mùa xuân năm 979, Đinh Liễn sai người giết thái tử Hạng Lang. Mùa đông, Chi hậu nội nhân **Đỗ Thích** giết Đinh Tiên Hoàng và Đinh Liễn khi vua say rượu nằm trong sân cung. Lệnh lùng bắt rất gấp; Đỗ Thích núp trong máng nước của cung ba ngày, bị cung nữ trông thấy. **Nguyễn Bặc** bắt và xử tội. Nguyễn Bặc, Đinh Điền và Lê Hoàn rước Vệ Vương Đinh Toàn (6 tuổi) lên ngôi.
* **Bản đồ & Cơ chế đặc thù:** Cung thành Hoa Lư ban đêm, hành lang, cổng và máng nước; *Sương mù chiến trường* che phần lớn bản đồ.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Bảo vệ **Vệ Vương Đinh Toàn** và bắt sống **Đỗ Thích** (Lượt 9 trở đi ông lộ vị trí khi trời mưa).
  * *Phụ:* Giữ đủ 4 cổng cung không cho người ngoài vào.
  * *Nhân vật/Support:* Đơn vị bắt được Đỗ Thích phải là **Nguyễn Bặc**. Mở *Support B* Nguyễn Bặc ↔ Phạm Hạp.
  * *Thử thách:* Giữ *Sĩ khí* trên mức cảnh báo.
* **Luồng sự kiện & Nhịp lượt:** Màn mở bằng cảnh vua và Nam Việt Vương bị hại (không chơi được); Lượt 1–8 lục soát; Lượt 9 mưa xuống; kết chương là lễ rước Vệ Vương.
* **Gợi ý xoay tua & Tài nguyên:** Từ chương này Đinh Bộ Lĩnh và Đinh Liễn rời đội hình.
* **Ghi chú hội thoại / Support:** Dương Thái hậu xuất hiện lần đầu. Lời sấm năm 974 “Đỗ Thích thí Đinh Đinh” được kể như lời đồn trong cung, ghi rõ là **sấm truyền**.

##### Chương 8: Tây Đô và ngọn lửa trên sông
* **Bối cảnh & Thời điểm:** Cuối năm 979, Lê Hoàn nhiếp chính, xưng Phó Vương. **Nguyễn Bặc, Đinh Điền, Phạm Hạp** ngờ Hoàn sẽ làm điều bất lợi cho vua nhỏ, chia hai đường thủy bộ tiến về kinh. Thái hậu lo sợ hỏi kế; Lê Hoàn đáp sẽ đảm đương. Hoàn đánh ở Tây Đô (Ái Châu); Điền, Bặc thua, đem quân thủy ra đánh; Hoàn nhân chiều gió phóng lửa đốt thuyền, chém Điền tại trận, bắt Bặc. Phạm Hạp chạy về hương Cát Lợi (Bắc Giang) và bị bắt sống. Cùng lúc, **Ngô Nhật Khánh** dẫn hơn nghìn thuyền Chiêm Thành theo cửa Đại Ác, Tiểu Khang định đánh Hoa Lư.
* **Bản đồ & Cơ chế đặc thù:** Hai pha. Pha 1 trên bộ ở Tây Đô. Pha 2 trên sông, chiều gió đổi theo lượt; *Hỏa công* theo chiều gió gây sát thương lan sang thuyền kề. Ở rìa bản đồ, hạm đội Chiêm của Nhật Khánh xuất hiện ở Lượt 8 rồi bị bão đánh đắm ở Lượt 10 (sự kiện cố định, người chơi không cần đánh).
* **Hệ thống nhiệm vụ:**
  * *Chính:* Pha 1: đẩy lui **Nguyễn Bặc** và **Đinh Điền** khỏi Tây Đô. Pha 2: hạ **Đinh Điền**, bắt **Nguyễn Bặc**; **Phạm Hạp** rút chạy khi HP về `0`.
  * *Phụ:* Đốt ít nhất 4 thuyền bằng một đợt *Hỏa công*.
  * *Nhân vật/Support:* Trước trận mở hội thoại cuối giữa **Nguyễn Bặc** và **Phạm Hạp** (hai người là tướng địch). Mở *Support B* Quân sư ↔ Lê Hoàn sau trận.
  * *Thử thách:* Không mất đơn vị chủ chốt nào.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1–5 pha bộ; Lượt 6 chuyển sang sông; Lượt 8 hạm đội Chiêm xuất hiện, Lượt 10 bão nổi.
* **Gợi ý xoay tua & Tài nguyên:** Dồn *Lương thảo* cho pha thủy; giữ đơn vị tầm xa cho *Hỏa công*.
* **Ghi chú hội thoại / Support:** Sử thần Ngô Sĩ Liên cho rằng Nguyễn Bặc, Đinh Điền “khởi binh không phải làm loạn, mà là một lòng phù tá nhà Đinh”. *Sơn Hà Lục* chép cả lời ấy lẫn lời Lê Hoàn kể tội Bặc. Bão đánh đắm hạm đội Chiêm là chuyện Toàn thư chép, không phải công của quân ta.

#### Giai đoạn 3 — Phá Tống bình Chiêm (Chương 9–12)

##### Chương 9: Áo long cổn — Chuẩn bị đón giặc
* **Bối cảnh & Thời điểm:** Năm 980, Tri Ung Châu **Hầu Nhân Bảo** dâng kế đánh Đại Cồ Việt; nhà Tống sai Tôn Toàn Hưng, Hác Thủ Tuấn, Trần Khâm Tộ, Lưu Trừng và các tướng chia đường tiến sang. Thái hậu sai Lê Hoàn chọn người đi đánh; đại tướng quân **Phạm Cự Lạng** cùng các tướng xin tôn Thập đạo tướng quân làm Thiên tử, Thái hậu lấy áo long cổn khoác cho Lê Hoàn. Lê Hoàn sai sứ đưa thư giả danh Đinh Toàn xin phong để hoãn binh Tống.
* **Bản đồ & Cơ chế đặc thù:** Màn dựng phòng tuyến có hạn lượt: đặt cọc trên sông, dựng chốt trên đường núi trước khi thám báo Tống tới. Không có tướng địch định danh, chỉ có toán thám báo.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Dựng đủ 6 chốt/bãi cọc và đưa sứ giả mang thư tới biên giới trong `12` lượt.
  * *Phụ:* Diệt toàn bộ toán thám báo trước khi chúng về báo tin.
  * *Nhân vật/Support:* Kích hoạt **Thập đạo gánh sơn hà**; mở *Support C* Lê Hoàn ↔ Phạm Cự Lạng.
  * *Thử thách:* Đưa *Sĩ khí* toàn quân lên `>= 75` trước khi kết thúc màn.
* **Luồng sự kiện & Nhịp lượt:** Màn mở bằng cảnh khoác áo long cổn (hiệu ứng toàn trận *Áo long cổn*). Lượt 1–6 dựng chốt; Lượt 7 thám báo xuất hiện; Lượt 12 hết giờ.
* **Gợi ý xoay tua & Tài nguyên:** Đây là chương đầu Lê Hoàn làm vua (thăng cấp *Hoàng đế Tiền Lê*).
* **Ghi chú hội thoại / Support:** Hội thoại chương giữa Lê Hoàn và Dương Thái hậu. Thông tin về thám báo là chi tiết gameplay, Toàn thư không chép.

##### Chương 10: Lạng Sơn — Kế trá hàng
* **Bối cảnh & Thời điểm:** Mùa xuân năm 981, **Hầu Nhân Bảo** và Tôn Toàn Hưng tiến đến Lạng Sơn. Lê Hoàn tự làm tướng đi chặn, sai quân sĩ trá hàng để dụ Nhân Bảo rồi chém.
* **Bản đồ & Cơ chế đặc thù:** Đèo núi Lạng Sơn, đường hẹp và thung lũng phục binh. Cơ chế *Trá hàng*: một đơn vị ta giương cờ hàng; nếu Hầu Nhân Bảo tiến tới nhận hàng, ông rơi vào vòng phục kích.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Dụ **Hầu Nhân Bảo** vào thung lũng và hạ ông.
  * *Phụ:* Đẩy lui phó tướng **Tôn Toàn Hưng** (rút lui khi HP về `0`).
  * *Nhân vật/Support:* Cho **Phạm Cự Lạng** chặn ở điểm hẹp then chốt. Mở *Support A* Quân sư ↔ Lê Hoàn sau trận.
  * *Thử thách:* Đơn vị trá hàng không bị hạ.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1–3 quân Tống đông áp sát; Lượt 4 dựng cờ hàng; Hầu Nhân Bảo tiến vào; phục binh khép lại.
* **Gợi ý xoay tua & Tài nguyên:** Kết hợp *Wall* giữ đèo và *Ranged* trên sườn núi.
* **Ghi chú hội thoại / Support:** Toàn thư không chép người trá hàng là ai, nên đó là đơn vị không định danh.

##### Chương 11: Bạch Đằng và Tây Kết
* **Bối cảnh & Thời điểm:** Cùng năm 981, **Lưu Trừng** đem thủy quân vào sông Bạch Đằng, **Trần Khâm Tộ** đem quân đến Tây Kết. Quân thủy Tống thua; Khâm Tộ nghe tin thì rút, bị quân ta đuổi đánh, chết quá nửa; tướng **Quách Quân Biện, Triệu Phụng Huân** bị bắt đưa về Hoa Lư.
* **Bản đồ & Cơ chế đặc thù:** Hai pha. Pha 1 trên sông Bạch Đằng với bãi cọc (lần thứ hai trong *Sơn Hà Lục*), thủy triều đổi theo lượt. Pha 2 đuổi đánh trên bộ ở Tây Kết.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Pha 1: đẩy lui **Lưu Trừng**. Pha 2: bắt sống **Quách Quân Biện** và **Triệu Phụng Huân**; **Trần Khâm Tộ** rút chạy khi HP về `0`.
  * *Phụ:* Đánh chìm ít nhất 3 thuyền Tống.
  * *Nhân vật/Support:* Mở *Support B/A* Lê Hoàn ↔ Phạm Cự Lạng.
  * *Thử thách:* Không mất thuyền đồng minh nào.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1–6 thủy chiến, triều rút ở Lượt 4; Lượt 7 trở đi đuổi theo Khâm Tộ.
* **Gợi ý xoay tua & Tài nguyên:** Theo dõi *Độ bền vũ khí* của thủy quân trước khi sang pha bộ.
* **Ghi chú hội thoại / Support:** Toàn thư chép việc đóng cọc ngăn sông “Chi Lăng” (vị trí còn tranh luận); game đặt bãi cọc ở Bạch Đằng nơi thủy quân Lưu Trừng tiến vào và ghi chú điều này trong *Sơn Hà Lục*.

##### Chương 12: Đánh Chiêm Thành — Khép lại thời Đinh – Lê
* **Bối cảnh & Thời điểm:** Năm 982, sứ giả Từ Mục, Ngô Tử Canh sang Chiêm Thành bị bắt giữ. Lê Hoàn đóng chiến thuyền, tự làm tướng đi đánh, chém vua Chiêm **Bế Mi Thuế** tại trận.
* **Bản đồ & Cơ chế đặc thù:** Bờ biển, cửa sông và thành Chiêm; thủy quân đổ bộ rồi đánh thành.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Đổ bộ, phá cổng thành và hạ **Bế Mi Thuế**.
  * *Phụ:* Giải cứu hai sứ giả bị giữ trong thành.
  * *Nhân vật/Support:* Đạt ít nhất một liên kết *Support* cấp B/A hoặc giữ toàn bộ nhân vật chủ chốt sống sót.
  * *Thử thách:* Thắng với *Sĩ khí* `>= 75`.
* **Luồng sự kiện & Nhịp lượt:** Giai đoạn 1 đổ bộ; Giai đoạn 2 phá cổng; Giai đoạn 3 hạ vua Chiêm.
* **Gợi ý xoay tua & Tài nguyên:** Dùng các đơn vị đã thăng cấp; xoay tua giữa thủy và bộ.
* **Ghi chú hội thoại / Support:** Toàn thư chép quân ta “san phẳng thành trì, phá hủy tông miếu”; *Sơn Hà Lục* chép đủ, không tô đẹp. Quân sư viết chương kết Phần II và trao sách cho đời sau.

### 5.3. Phần III: Nhà Lý (12 Chương)

#### Giai đoạn 1 — Dời đô Thăng Long & Giữ ngôi nhà Lý (Chương 1–4)

*Người chơi điều khiển ông nội của quân sư.*

##### Chương 1: Chiếu dời đô — Đoàn thuyền ra Đại La
* **Bối cảnh & Thời điểm:** Năm 1009, Đào Cam Mộc khuyên Lý Công Uẩn lên ngôi ở Hoa Lư. Mùa thu năm 1010, vua dời đô từ Hoa Lư ra thành Đại La, đổi tên là Thăng Long.
* **Bản đồ & Cơ chế đặc thù:** Sông ngòi, bãi bồi và bến đỗ. Chương hướng dẫn di chuyển thuyền theo luồng nước; không có tướng địch. Trở ngại là nước lũ dâng theo lượt và các bãi cạn.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Đưa thuyền ngự của **Lý Công Uẩn** tới bến Đại La trong `12` lượt.
  * *Phụ:* Không thuyền nào mắc cạn.
  * *Nhân vật/Support:* Hội thoại chương với **Đào Cam Mộc** trước khi khởi hành.
  * *Thử thách:* Đến nơi trước Lượt 9.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1–4 qua sông hẹp; Lượt 5 lũ dâng; Lượt 8 trở đi vào sông Cái.
* **Gợi ý xoay tua & Tài nguyên:** Làm quen với *Lương thảo* hành quân xa.
* **Ghi chú hội thoại / Support:** Toàn thư chép thuyền ngự đỗ dưới thành thì có rồng vàng hiện lên; *Sơn Hà Lục* ghi đây là **truyền thuyết** gắn với tên Thăng Long. Đoạn *Chiếu dời đô* chỉ trích vài câu ngắn.

##### Chương 2: Giặc Cử Long ở Ái Châu
* **Bối cảnh & Thời điểm:** Năm 1011, giặc Cử Long ở Ái Châu “trải hai triều Đinh, Lê không đánh nổi”. Thái Tổ đem sáu quân đi đánh, đốt bộ lạc, bắt kẻ đầu sỏ.
* **Bản đồ & Cơ chế đặc thù:** Núi rừng, bản làng và đường mòn; ô rừng che tầm nhìn. Cơ chế *Phóng hỏa* để đốt trại.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Đốt 3 trại và bắt sống **đầu sỏ Cử Long**.
  * *Phụ:* Không đốt ô làng có dân.
  * *Nhân vật/Support:* Mở *Support C* Lý Công Uẩn ↔ Lê Phụng Hiểu.
  * *Thử thách:* Thắng trong `<= 12` lượt.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1–4 tìm trại; Lượt 5 đầu sỏ xuất hiện; bắt sống khi HP về `0`.
* **Gợi ý xoay tua & Tài nguyên:** Dùng **Lê Phụng Hiểu** phá chốt cứng.
* **Ghi chú hội thoại / Support:** Kết chương nhắc năm 1014 Dực Thánh Vương phá quân Man ở bến Kim Hoa (lời kể, không chơi).

##### Chương 3: Vị Long — Bắt Hà Án Tuấn
* **Bối cảnh & Thời điểm:** Năm 1013, châu Vị Long làm phản, theo người Man; thủ lĩnh **Hà Án Tuấn** trốn vào rừng núi. Năm 1015, Thái Tổ sai **Dực Thánh Vương** và **Vũ Đức Vương** đi đánh các châu Đô Kim, Vị Long, Thường Tân, Bình Nguyên, bắt được Án Tuấn đem về chém.
* **Bản đồ & Cơ chế đặc thù:** Thung lũng biên giới, đèo và hang động; địch rút sâu dần qua 3 vùng.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Bắt sống **Hà Án Tuấn**.
  * *Phụ:* Chiếm đủ 4 châu lỵ trên bản đồ.
  * *Nhân vật/Support:* **Dực Thánh Vương** và **Vũ Đức Vương** đều phải sống. Mở *Support B* Lý Công Uẩn ↔ Lê Phụng Hiểu.
  * *Thử thách:* Không để Hà Án Tuấn thoát khỏi mép bản đồ.
* **Luồng sự kiện & Nhịp lượt:** Mỗi khi mất một châu lỵ, Án Tuấn lùi sâu hơn; Lượt 10 ông bị dồn vào hang cuối.
* **Gợi ý xoay tua & Tài nguyên:** Hai hoàng tử chia hai cánh.
* **Ghi chú hội thoại / Support:** Hội thoại giữa hai hoàng tử gieo mầm cho Ch.4, nhưng không nói gì trái sử: Toàn thư không chép họ bất mãn từ trước.

##### Chương 4: Loạn Tam vương — Cửa Quảng Phúc
* **Bối cảnh & Thời điểm:** Năm 1028, Thái Tổ mất. Vũ Đức Vương, Đông Chinh Vương, Dực Thánh Vương đem phủ binh vây cung tranh ngôi. Thái tử Phật Mã muốn để ba vương tự rút quân; **Lý Nhân Nghĩa** khuyên mở cửa đánh. **Lê Phụng Hiểu** rút gươm chạy thẳng đến cửa Quảng Phúc, giết Vũ Đức Vương; Đông Chinh và Dực Thánh chạy thoát.
* **Bản đồ & Cơ chế đặc thù:** Hoàng thành Thăng Long, cổng cung và sân điện; linh cữu Thái Tổ ở điện giữa là ô không được để địch chạm tới.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Giữ điện có linh cữu đến Lượt 6, rồi mở cửa phản công và để **Lê Phụng Hiểu** hạ **Vũ Đức Vương**.
  * *Phụ:* Đông Chinh Vương và Dực Thánh Vương rút lui (không thể bị hạ).
  * *Nhân vật/Support:* Mở *Support C* Lý Phật Mã ↔ Lê Phụng Hiểu.
  * *Thử thách:* Không để cổng nào bị phá trước Lượt 6.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1–5 thủ; Lượt 6 lệnh mở cửa; Vũ Đức Vương ngã ngựa khi Lê Phụng Hiểu áp sát (đòn chắc chắn trúng).
* **Gợi ý xoay tua & Tài nguyên:** Chương kết của người ông; sau trận, sách được trao cho người cháu.
* **Ghi chú hội thoại / Support:** Thái tử ví Lê Phụng Hiểu với Uất Trì Kính Đức (Toàn thư). Người ông viết chương cuối của mình vào *Sơn Hà Lục*.

#### Giai đoạn 2 — Bình Chiêm & Đánh phủ đầu (Chương 5–8)

##### Chương 5: Đánh Chiêm Thành năm 1069 — Bắt Chế Củ
* **Bối cảnh & Thời điểm:** Mùa xuân năm 1069, **Lý Thánh Tông** thân chinh đánh Chiêm Thành, **Lý Thường Kiệt** làm tiên phong. Đánh mãi không được, vua đem quân về đến châu Cư Liên, nghe tin Nguyên phi **Ỷ Lan** giúp việc nội trị, lòng dân hòa hợp, bèn quay lại đánh và bắt được vua Chiêm **Chế Củ**.
* **Bản đồ & Cơ chế đặc thù:** Hai pha: pha 1 đánh thành Chiêm (không thể thắng, kết thúc ở Lượt 6 bằng lệnh rút); pha 2 quay lại với hiệu ứng *Hậu phương yên*.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Pha 2: bắt sống **Chế Củ**.
  * *Phụ:* Pha 1: rút về mà không mất đơn vị nào.
  * *Nhân vật/Support:* **Lý Thánh Tông** phải sống. Mở *Support C* Lý Thánh Tông ↔ Lý Thường Kiệt.
  * *Thử thách:* Bắt Chế Củ trước Lượt 16.
* **Luồng sự kiện & Nhịp lượt:** Lượt 6 lệnh rút; cảnh hội thoại ở Cư Liên; Lượt 7 pha 2 bắt đầu.
* **Gợi ý xoay tua & Tài nguyên:** Từ chương này người cháu cầm sách.
* **Ghi chú hội thoại / Support:** Lời vua “Nguyên phi là đàn bà còn làm được như thế, ta là nam nhi lại chẳng được việc gì hay sao?” được trích ngắn. Ỷ Lan không ra trận.

##### Chương 6: Khâm Châu, Liêm Châu — Tiên phát chế nhân
* **Bối cảnh & Thời điểm:** Năm 1075, nhà Tống ngầm dấy binh, tập thủy chiến, cấm châu huyện mua bán với ta. Vua sai **Lý Thường Kiệt** và **Tông Đản** đem hơn 10 vạn quân thủy bộ đi đánh. Thường Kiệt đánh châu Khâm, châu Liêm.
* **Bản đồ & Cơ chế đặc thù:** Ven biển, cửa sông, bến đỗ và thành châu; đổ bộ nhanh trước khi địch kịp tập trung.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Chiếm thành châu Khâm và châu Liêm (hai mục tiêu trên một bản đồ). Tướng giữ thành chỉ ghi chức danh vì Toàn thư không chép tên.
  * *Phụ:* Phá kho thuyền chiến của Tống trước Lượt 8.
  * *Nhân vật/Support:* Kích hoạt **Tiên phát chế nhân**. Mở *Support C* Lý Thường Kiệt ↔ Tông Đản và *Support C* Quân sư ↔ Lý Thường Kiệt.
  * *Thử thách:* Thắng trong `<= 12` lượt.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1–3 đổ bộ; Lượt 4–8 đánh thành Khâm; Lượt 9 trở đi đánh Liêm.
* **Gợi ý xoay tua & Tài nguyên:** Chia đội thủy và bộ.
* **Ghi chú hội thoại / Support:** Câu “ngồi yên đợi giặc, chi bằng đem quân ra trước chặn mũi nhọn” là ý được truyền gắn với Lý Thường Kiệt; *Sơn Hà Lục* ghi rõ nguồn là lời truyền, không phải nguyên văn Toàn thư.

##### Chương 7: Ải Côn Lôn — Chém Trương Thủ Tiết
* **Bối cảnh & Thời điểm:** Đầu năm 1076, Tông Đản vây châu Ung; Đô giám Quảng Tây **Trương Thủ Tiết** đem quân đến cứu. Lý Thường Kiệt đón đánh ở ải Côn Lôn, chém Thủ Tiết tại trận.
* **Bản đồ & Cơ chế đặc thù:** Đèo núi, đường hẹp; quân cứu viện đi thành hàng dài qua ải. Cơ chế *Phục kích*: đơn vị ẩn trên sườn núi đánh đòn đầu được cộng sát thương.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Hạ **Trương Thủ Tiết** trước khi quân ông qua khỏi ải.
  * *Phụ:* Không để đơn vị cứu viện nào tới mép bản đồ phía châu Ung.
  * *Nhân vật/Support:* **Lý Thường Kiệt** mở đòn phục kích.
  * *Thử thách:* Không đơn vị nào bị lộ trước Lượt 3.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1–2 bố trí phục binh; Lượt 3 quân Tống vào ải.
* **Gợi ý xoay tua & Tài nguyên:** Ưu tiên *Ranged* và *Flanker*.
* **Ghi chú hội thoại / Support:** Chương ngắn, dồn nhịp trước trận vây Ung Châu.

##### Chương 8: Thành Ung Châu — Bốn mươi ngày
* **Bối cảnh & Thời điểm:** Tri châu **Tô Giám** cố thủ không hàng. Quân ta đánh hơn 40 ngày, chồng bao đất trèo lên thành. Thành vỡ, Tô Giám cho gia thuộc chết trước rồi tự thiêu; người trong thành không ai chịu hàng.
* **Bản đồ & Cơ chế đặc thù:** Thành có tường cao; cơ chế *Chồng bao đất*: mỗi lượt đơn vị công binh đứng sát tường thì tăng một bậc dốc, đủ 3 bậc thì vượt tường được.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Lên được mặt thành và chiếm cổng chính. **Tô Giám** không bị hạ; khi cổng mất, ông rút vào phủ và chương kết thúc bằng cảnh tự thiêu.
  * *Phụ:* Giữ *Lương thảo* trên ngưỡng cảnh báo suốt trận (vây dài ngày).
  * *Nhân vật/Support:* Mở *Support B* Lý Thường Kiệt ↔ Tông Đản và *Support B* Quân sư ↔ Lý Thường Kiệt.
  * *Thử thách:* Lên thành trong `<= 14` lượt.
* **Luồng sự kiện & Nhịp lượt:** Mỗi lượt trong chương tương ứng ba ngày vây; Lượt 8 quân trong thành phá vây một lần.
* **Gợi ý xoay tua & Tài nguyên:** Xoay tua đơn vị mệt.
* **Ghi chú hội thoại / Support:** Toàn thư chép quân ta giết hơn 5 vạn 8 nghìn người trong thành. *Sơn Hà Lục* chép cả con số ấy lẫn việc nhà Tống truy tặng Tô Giám thụy Trung Dũng; không tô đẹp chiến thắng.

#### Giai đoạn 3 — Như Nguyệt & Giữ bờ cõi (Chương 9–12)

##### Chương 9: Đánh Chiêm không thắng — Vẽ bản đồ ba châu
* **Bối cảnh & Thời điểm:** Mùa thu năm 1075 (Toàn thư chép cùng năm), Lý Thường Kiệt tổng lĩnh các quân đánh Chiêm Thành, không thắng; ông vẽ địa đồ núi sông ba châu Bố Chính, Địa Lý, Ma Linh rồi về, đổi tên châu và chiêu dân đến ở.
* **Bản đồ & Cơ chế đặc thù:** Vùng đồi núi và đồng bằng hẹp ven biển miền Trung. Mục tiêu là khảo sát, không phải đánh thắng: đơn vị đứng trên ô đánh dấu một lượt thì ghi được một mảnh bản đồ.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Ghi đủ 6 mảnh bản đồ rồi rút về mép bản đồ phía bắc.
  * *Phụ:* Không giao chiến quá 3 lần với quân Chiêm.
  * *Nhân vật/Support:* Quân sư ghi được mảnh bản đồ nhanh gấp đôi.
  * *Thử thách:* Không mất đơn vị nào.
* **Luồng sự kiện & Nhịp lượt:** Quân Chiêm tuần tra theo vòng; Lượt 10 viện binh Chiêm xuất hiện, phải rút.
* **Gợi ý xoay tua & Tài nguyên:** Đơn vị cơ động cao.
* **Ghi chú hội thoại / Support:** Chương duy nhất trong Phần III mà quân ta không thắng. Quân sư chép lý do vì sao.

##### Chương 10: Phòng tuyến sông Như Nguyệt
* **Bối cảnh & Thời điểm:** Mùa xuân năm 1076 theo Toàn thư (sử liệu khác ghi 1077), Tống sai **Quách Quỳ** làm Chiêu thảo sứ, **Triệu Tiết** làm phó, đem quân 9 tướng hợp với Chiêm Thành, Chân Lạp sang đánh. Lý Thường Kiệt đem quân chặn ở sông Như Nguyệt; người đời truyền ông làm hàng rào dọc sông để cố thủ.
* **Bản đồ & Cơ chế đặc thù:** Sông rộng, bờ bắc – bờ nam, bến vượt và chiến lũy; địch tìm chỗ vượt sông.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Giữ các bến vượt qua `10` lượt.
  * *Phụ:* Không để địch đặt chân lên bờ nam quá 2 lượt liền ở bất cứ bến nào.
  * *Nhân vật/Support:* **Lý Thường Kiệt** đứng ở chốt trọng yếu. Mở *Support A* Quân sư ↔ Lý Thường Kiệt.
  * *Thử thách:* Không mất chiến lũy nào.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1–3 thăm dò; Lượt 4–7 vượt sông quy mô lớn; Lượt 8 tiếng ngâm *Nam quốc sơn hà* từ đền ven sông (+*Sĩ khí*).
* **Gợi ý xoay tua & Tài nguyên:** *Wall* ở bến, *Ranged* sau chiến lũy.
* **Ghi chú hội thoại / Support:** Toàn thư chép đền thờ hai anh em Trương tướng quân ở cửa sông Như Nguyệt và bài thơ “người đời truyền rằng”. *Sơn Hà Lục* ghi là **truyền thuyết**, chép đủ bốn câu.

##### Chương 11: Như Nguyệt — Phản công
* **Bối cảnh & Thời điểm:** Quân ta đánh tan quân Tống ở Như Nguyệt; quân Tống chết hơn một nghìn người; Quách Quỳ lui quân, trên đường về lấy châu Quảng Nguyên của ta.
* **Bản đồ & Cơ chế đặc thù:** Vượt sông phản công vào doanh trại bờ bắc.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Đẩy lui **Quách Quỳ** và **Triệu Tiết** (cả hai rút khi HP về `0`).
  * *Phụ:* Phá 3 doanh trại.
  * *Nhân vật/Support:* Mở *Support A* Lý Thường Kiệt ↔ Tông Đản.
  * *Thử thách:* Thắng trong `<= 12` lượt.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1–3 vượt sông; Lượt 6 địch phản kích; khi Quách Quỳ rút, màn kết thúc bằng tin Quảng Nguyên bị chiếm.
* **Gợi ý xoay tua & Tài nguyên:** Giữ *Độ bền vũ khí* cho Ch.12.
* **Ghi chú hội thoại / Support:** Thắng nhưng mất Quảng Nguyên. Sách ghi cả hai điều.

##### Chương 12: Triệu Tiết trở lại — Đòi lại Quảng Nguyên
* **Bối cảnh & Thời điểm:** Năm 1077, quân ta lại sang đánh châu Khâm, châu Liêm (theo Toàn thư). Mùa đông, **Triệu Tiết** đem quân sang xâm lấn, không được, lại rút về. Năm 1078 vua sai Đào Tống Nguyên sang Tống xin trả Quảng Nguyên; năm 1079 Tống trả lại châu này.
* **Bản đồ & Cơ chế đặc thù:** Vùng biên giới Quảng Nguyên, đèo và đồn lũy; đánh đẩy lui rồi giữ đồn.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Đẩy lui **Triệu Tiết** và giữ 3 đồn biên giới đến hết Lượt 12.
  * *Phụ:* Không để đồn nào bị đốt.
  * *Nhân vật/Support:* Giữ toàn bộ nhân vật chủ chốt sống sót hoặc đạt một cặp *Support* cấp A.
  * *Thử thách:* Thắng với *Sĩ khí* `>= 75`.
* **Luồng sự kiện & Nhịp lượt:** Giai đoạn 1 chặn đường; Giai đoạn 2 phản kích; kết chương là đoạn kể việc nhận lại Quảng Nguyên (1079) và Lê Văn Thịnh đi bàn biên giới (1084).
* **Gợi ý xoay tua & Tài nguyên:** Dùng đơn vị đã thăng cấp.
* **Ghi chú hội thoại / Support:** Quân sư viết chương kết Phần III: giữ được nước bằng gươm, lấy lại đất bằng sứ.

### 5.4. Phần IV: Nhà Trần (12 Chương)

#### Giai đoạn 1 — Năm 1258 & Chuẩn bị năm 1285 (Chương 1–4)

##### Chương 1: Bình Lệ Nguyên — Lui quân dưới mưa tên
* **Bối cảnh & Thời điểm:** Tháng 12 năm 1258, tướng Nguyên **Ngột Lương Hợp Thai** đánh vào Bình Lệ Nguyên. **Trần Thái Tông** thân hành đốc chiến; quân hơi núng. **Lê Phụ Trần** một mình một ngựa ra vào trận giặc, khuyên vua tạm lánh. Vua lui về sông Lô, Phụ Trần giữ phía sau, lấy ván thuyền che tên cho vua.
* **Bản đồ & Cơ chế đặc thù:** Đồng bằng trung du, bờ sông Lô và bến thuyền. Kỵ binh Mông Cổ cơ động rất cao; *mưa tên* phủ một vùng ô mỗi lượt.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Đưa **Trần Thái Tông** xuống thuyền ở sông Lô. **Ngột Lương Hợp Thai** không thể bị hạ.
  * *Phụ:* Không để Lê Phụ Trần gục.
  * *Nhân vật/Support:* Dùng kỹ năng *Ván thuyền che tên* của **Lê Phụ Trần**. Mở *Support C* Quân sư ↔ Trần Quốc Tuấn.
  * *Thử thách:* Lên thuyền trước Lượt 8.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1–2 vua đốc chiến (không thể rút); Lượt 3 Lê Phụ Trần can vua, lệnh lui được mở.
* **Gợi ý xoay tua & Tài nguyên:** Chương dạy cách rút lui có tổ chức.
* **Ghi chú hội thoại / Support:** Trần Quốc Tuấn tiết chế quân giữ biên giới từ năm 1257; ở đây ông đi với cánh quân rút về.

##### Chương 2: Sông Thiên Mạc — “Đầu thần chưa rơi”
* **Bối cảnh & Thời điểm:** Thế giặc rất mạnh, vua lại phải lui giữ sông Thiên Mạc. Thái úy **Trần Nhật Hiệu** chỉ viết hai chữ “nhập Tống” lên mạn thuyền. Vua hỏi Thái sư **Trần Thủ Độ**, Thủ Độ đáp: “Đầu thần chưa rơi xuống đất, bệ hạ đừng lo gì khác.”
* **Bản đồ & Cơ chế đặc thù:** Bãi sông Thiên Mạc, đoàn thuyền neo và bờ lau. Quân tiên phong Nguyên đánh dò bờ sông; tướng chỉ huy không có tên trong Toàn thư nên chỉ ghi chức danh.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Giữ bến thuyền `10` lượt để đoàn thuyền ngự kịp tập hợp.
  * *Phụ:* Không mất thuyền nào.
  * *Nhân vật/Support:* **Trần Thủ Độ** đứng giữa đội hình; mở *Support C* Trần Thái Tông ↔ Trần Thủ Độ.
  * *Thử thách:* Giữ *Sĩ khí* `>= 60`.
* **Luồng sự kiện & Nhịp lượt:** Màn mở bằng cảnh Trần Nhật Hiệu viết chữ (*Sĩ khí* giảm); câu nói của Thủ Độ ở Lượt 3 hồi lại *Sĩ khí*.
* **Gợi ý xoay tua & Tài nguyên:** *Wall* ở bến, *Ranged* trên thuyền.
* **Ghi chú hội thoại / Support:** Sử thần Ngô Sĩ Liên chê Nhật Hiệu khiếp sợ. *Sơn Hà Lục* chép cả người hèn lẫn người dũng.

##### Chương 3: Đông Bộ Đầu — Đánh lui “giặc Phật”
* **Bối cảnh & Thời điểm:** Ngày 24 tháng 12 năm 1258, vua và thái tử ngự lâu thuyền tiến đến Đông Bộ Đầu, phá tan quân Nguyên. Quân Nguyên chạy đến trại Quy Hóa, chủ trại **Hà Bổng** chiêu tập người Man ra đánh, lại phá được.
* **Bản đồ & Cơ chế đặc thù:** Bến Đông Bộ Đầu bên sông Cái; lâu thuyền là đơn vị lớn, bắn xa. Pha 2 là đường rút qua núi Quy Hóa.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Đẩy **Ngột Lương Hợp Thai** rút khỏi Đông Bộ Đầu (HP về `0`), rồi giữ đường để quân Hà Bổng chặn đánh ở Quy Hóa.
  * *Phụ:* Chiếm lại 3 bến trên sông.
  * *Nhân vật/Support:* Mở *Support B* Trần Thái Tông ↔ Trần Thủ Độ.
  * *Thử thách:* Thắng trong `<= 12` lượt.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1–6 đánh ở bến; Lượt 7 trở đi đuổi theo; quân Hà Bổng xuất hiện như sự kiện.
* **Gợi ý xoay tua & Tài nguyên:** Lâu thuyền mở đầu, bộ binh dọn bến.
* **Ghi chú hội thoại / Support:** Toàn thư chép người đương thời gọi quân Nguyên năm ấy là “giặc Phật” vì chúng cướp rồi đi. Kết chương nhắc Trần Thủ Độ mất năm 1264.

##### Chương 4: Hịch tướng sĩ — Từ Nội Bàng về Bãi Tân
* **Bối cảnh & Thời điểm:** Năm 1284, Hưng Đạo Vương duyệt binh lớn ở Đông Bộ Đầu; Thượng hoàng họp phụ lão ở điện Diên Hồng, ai cũng nói “đánh”. Cuối tháng 12, quân **Thoát Hoan** đánh vào các ải Nội Bàng, Chi Lăng; quan quân bất lợi, lui về Vạn Kiếp. Thủy quân tan; **Yết Kiêu** vẫn giữ thuyền ở Bãi Tân chờ Hưng Đạo Vương.
* **Bản đồ & Cơ chế đặc thù:** Ải núi Nội Bàng, đường rút qua chân núi và bến Bãi Tân. Kỵ binh địch đuổi theo; ô bến có thuyền của Yết Kiêu là điểm thoát.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Đưa **Trần Quốc Tuấn** tới thuyền Yết Kiêu ở Bãi Tân. **Thoát Hoan** không thể bị hạ.
  * *Phụ:* Đưa thêm 3 đơn vị khác lên thuyền.
  * *Nhân vật/Support:* **Dã Tượng** đi cùng Trần Quốc Tuấn. Mở *Support B* Quân sư ↔ Trần Quốc Tuấn (bản thảo hịch, trước trận) và *Support C* Trần Quốc Tuấn ↔ Yết Kiêu (sau trận).
  * *Thử thách:* Không đơn vị nào bị bắt.
* **Luồng sự kiện & Nhịp lượt:** Màn mở bằng hai cảnh ngắn: duyệt binh và hội Diên Hồng. Lượt 1–3 giữ ải; Lượt 4 ải vỡ, lệnh rút.
* **Gợi ý xoay tua & Tài nguyên:** Từ chương này *Sĩ khí* có thêm hiệu ứng *Sát Thát* (chữ thích trên tay quân sĩ).
* **Ghi chú hội thoại / Support:** Câu “chim hồng hộc muốn bay cao phải nhờ sáu trụ cánh” theo lời Hưng Đạo Vương trong Toàn thư.

#### Giai đoạn 2 — Kháng chiến năm 1285 (Chương 5–8)

##### Chương 5: Bãi Đà Mạc — Trần Bình Trọng
* **Bối cảnh & Thời điểm:** Tháng 2 năm 1285, thế giặc bức bách, hai vua ngầm đi thuyền nhỏ đến Tam Trĩ, sai người đưa thuyền ngự ra Ngọc Sơn đánh lừa giặc. **Trần Bình Trọng** đánh nhau với giặc ở bãi Đà Mạc, bị bắt, thét: “Ta thà làm ma nước Nam chứ không thèm làm vương đất Bắc.”
* **Bản đồ & Cơ chế đặc thù:** Bãi sông rộng, hai ngả thuyền: thuyền ngự giả đi một hướng, thuyền nhỏ của hai vua đi hướng khác. Quân giặc đông gấp nhiều lần.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Giữ bãi `10` lượt cho thuyền của hai vua ra khỏi bản đồ. **Trần Bình Trọng** bị bắt ở cuối chương dù kết quả thế nào (kết cục lịch sử).
  * *Phụ:* Thuyền ngự giả kéo được ít nhất 4 đơn vị địch đuổi theo.
  * *Nhân vật/Support:* Kích hoạt **Ma nước Nam**.
  * *Thử thách:* Không đơn vị nào khác gục.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1 thả thuyền giả; Lượt 4–8 giặc dồn đánh bãi; Lượt 10 cảnh Bình Trọng bị bắt.
* **Gợi ý xoay tua & Tài nguyên:** Chương thua có chủ đích: điểm thưởng tính theo số lượt giữ được.
* **Ghi chú hội thoại / Support:** Cùng thời gian này, Trần Ích Tắc, Trần Lộng, Trần Kiện đầu hàng Nguyên (kể trong hội thoại chương). Toàn thư không chép tên tướng Nguyên bắt Bình Trọng.

##### Chương 6: Hàm Tử — Quân Thát của Chiêu Văn
* **Bối cảnh & Thời điểm:** Tháng 4 năm 1285, Toa Đô từ Chiêm Thành đánh ra, đóng ở Tây Kết. Vua sai Chiêu Thành Vương, **Trần Quốc Toản**, **Nguyễn Khoái** đem quân đón đánh. Quan quân giao chiến ở Hàm Tử; quân của **Trần Nhật Duật** có cả người Tống mặc áo Tống, quân Nguyên tưởng Tống sang giúp nên thua chạy.
* **Bản đồ & Cơ chế đặc thù:** Cửa Hàm Tử trên sông Cái. Cơ chế *Áo Tống*: đơn vị của Nhật Duật làm địch kề bên bị giảm *Hit* ở lượt đầu giao chiến.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Đẩy lui cánh quân của **Toa Đô** khỏi Hàm Tử (Toa Đô rút khi HP về `0`).
  * *Phụ:* Hạ 3 thuyền chỉ huy.
  * *Nhân vật/Support:* Mở *Support C* Trần Nhật Duật ↔ Trần Quang Khải.
  * *Thử thách:* Đơn vị *Áo Tống* hạ được ít nhất 2 địch.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1–3 quân Tống của Nhật Duật mở màn; Lượt 4 các quân cùng đánh.
* **Gợi ý xoay tua & Tài nguyên:** Ghép **Trần Quốc Toản** với **Nguyễn Khoái** ở cánh bộ.
* **Ghi chú hội thoại / Support:** Toàn thư chép Thượng hoàng phải dặn các quân nhận kỹ “quân Thát của Chiêu Văn”. Ghi nhớ Triệu Trung, gia tướng người Tống.

##### Chương 7: Chương Dương — Đoạt giáo
* **Bối cảnh & Thời điểm:** Tháng 5 năm 1285, Thượng tướng **Trần Quang Khải**, **Trần Quốc Toản** cùng Trần Thông, Nguyễn Khả Lạp, Nguyễn Truyền đem dân binh đánh bại quân giặc ở Kinh Thành, Chương Dương. **Thoát Hoan**, **A Lạt** rút qua sông Lô.
* **Bản đồ & Cơ chế đặc thù:** Bến Chương Dương và cửa ngõ Thăng Long; dân binh địa phương là đơn vị sự kiện mạnh ở ô làng.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Chiếm bến Chương Dương và đẩy **A Lạt** rút (HP về `0`).
  * *Phụ:* Giữ đủ các đơn vị dân binh sống.
  * *Nhân vật/Support:* Mở *Support C* Trần Quốc Toản ↔ Trần Quang Khải.
  * *Thử thách:* Thắng trong `<= 12` lượt.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1–4 đánh bến; Lượt 5 Thoát Hoan xuất hiện ở xa rồi rút (không thể giao chiến).
* **Gợi ý xoay tua & Tài nguyên:** **Trần Quang Khải** ở cánh thủy.
* **Ghi chú hội thoại / Support:** Kết chương trích ngắn hai câu đầu bài thơ của Trần Quang Khải: “Đoạt sáo Chương Dương độ, Cầm Hồ Hàm Tử quan”.

##### Chương 8: Tây Kết — Chém Toa Đô
* **Bối cảnh & Thời điểm:** Ngày 20 tháng 5 năm 1285, hai vua tiến đóng ở Đại Mang Bộ; tổng quản Nguyên Trương Hiển đầu hàng. Quân ta đánh bại giặc ở Tây Kết, chém nguyên soái **Toa Đô**. Nửa đêm **Ô Mã Nhi** trốn qua cửa sông Thanh Hóa, chỉ còn một thuyền vượt biển; quân ta bắt hơn 5 vạn dư đảng.
* **Bản đồ & Cơ chế đặc thù:** Bến Tây Kết, đầm lầy và cửa sông ra biển ở mép bản đồ. Ô Mã Nhi luôn chạy về cửa sông.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Hạ **Toa Đô**.
  * *Phụ:* Chặn được nhiều thuyền nhất có thể trước khi Ô Mã Nhi thoát (Ô Mã Nhi không thể bị hạ trong chương này).
  * *Nhân vật/Support:* Mở *Support B* Trần Nhật Duật ↔ Trần Quang Khải. **Yết Kiêu**, **Dã Tượng** ra trận.
  * *Thử thách:* Toa Đô gục trước Lượt 10.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1 Trương Hiển ra hàng (một cánh địch rời bản đồ); Lượt 8 Ô Mã Nhi bắt đầu rút.
* **Gợi ý xoay tua & Tài nguyên:** Dồn đơn vị mạnh vào Toa Đô.
* **Ghi chú hội thoại / Support:** Toàn thư chép vua thấy thủ cấp Toa Đô thì thương hại, cởi áo ngự đắp lên. *Sơn Hà Lục* chép cả cảnh này.

#### Giai đoạn 3 — Vạn Kiếp, Vân Đồn & Bạch Đằng (Chương 9–12)

##### Chương 9: Vạn Kiếp — Ống đồng của Thoát Hoan
* **Bối cảnh & Thời điểm:** Năm 1285, Hưng Đạo Vương đánh **Thoát Hoan** và **Lý Hằng** ở Vạn Kiếp, giặc chết đuối rất nhiều. Lý Hằng hộ vệ Thoát Hoan chạy về Tư Minh, bị tên độc bắn trúng đầu gối, chết. Tỳ tướng **Lý Quán** giấu Thoát Hoan trong ống đồng chạy về Bắc; đến Tư Minh, **Hưng Vũ Vương** đuổi kịp, bắn chết Lý Quán.
* **Bản đồ & Cơ chế đặc thù:** Bến Vạn Kiếp rồi đường núi về Tư Minh. Đơn vị *Ống đồng* (chở Thoát Hoan) có *Def* rất cao, không thể bị hạ.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Hạ **Lý Hằng** và **Lý Quán** trước khi ống đồng ra khỏi bản đồ.
  * *Phụ:* Đánh chìm 4 thuyền ở bến Vạn Kiếp.
  * *Nhân vật/Support:* Đòn kết liễu Lý Quán do **Trần Quốc Nghiễn** ra thì được thưởng. Mở *Support C* Trần Quốc Tuấn ↔ Phạm Ngũ Lão.
  * *Thử thách:* Thắng trong `<= 14` lượt.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1–5 ở bến; Lượt 6 trở đi đuổi lên núi.
* **Gợi ý xoay tua & Tài nguyên:** *Ranged* có tên độc cho cánh đuổi.
* **Ghi chú hội thoại / Support:** Chương khép kháng chiến lần thứ hai.

##### Chương 10: Vân Đồn — Đoàn thuyền lương
* **Bối cảnh & Thời điểm:** Cuối năm 1287, thủy quân Nguyên đánh vào Vân Đồn. Phó tướng **Trần Khánh Dư** đánh thất lợi; Thượng hoàng sai trung sứ xiềng ông về kinh. Khánh Dư xin khất hai, ba ngày để lập công. Ông đoán thuyền vận tải sẽ theo sau, thu tàn binh đợi, rồi đánh bại đoàn thuyền lương của **Trương Văn Hổ**.
* **Bản đồ & Cơ chế đặc thù:** Vịnh đảo Vân Đồn, luồng lạch giữa các đảo. Pha 1 là trận thua bắt buộc (đánh với chiến thuyền Nguyên đi qua); pha 2 phục kích thuyền lương nặng tải, chậm.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Pha 2: đánh chìm hoặc chiếm ít nhất 60% thuyền lương. **Trương Văn Hổ** rút chạy khi HP về `0`.
  * *Phụ:* Bắt sống 10 tù binh để thả về báo tin.
  * *Nhân vật/Support:* Mở *Support C* Trần Quốc Tuấn ↔ Trần Khánh Dư (trước pha 2).
  * *Thử thách:* Pha 2 xong trong `<= 8` lượt.
* **Luồng sự kiện & Nhịp lượt:** Pha 1 kết thúc ở Lượt 5; cảnh trung sứ và lời xin khất; pha 2 bắt đầu.
* **Gợi ý xoay tua & Tài nguyên:** Thuyền nhẹ, *Flanker*.
* **Ghi chú hội thoại / Support:** Toàn thư chép Thượng hoàng cho thả tù binh về để quân Nguyên biết mất lương. Cũng chép chuyện Khánh Dư buôn nón Ma Lôi; *Sơn Hà Lục* không giấu tính tham của ông.

##### Chương 11: Bạch Đằng năm 1288 — Bãi cọc lần thứ ba
* **Bối cảnh & Thời điểm:** Ngày 8 tháng 3 năm 1288, quân Nguyên hội ở sông Bạch Đằng để đón thuyền lương nhưng không gặp. Hưng Đạo Vương đã đóng cọc phủ cỏ, nhân triều lên cho quân khiêu chiến rồi giả thua. Triều xuống, thuyền giặc vướng cọc. **Nguyễn Khoái** chỉ huy quân Thánh dực đánh; hai vua đem quân tiếp đến. **Đỗ Hành** bắt được **Ô Mã Nhi** và **Tích Lệ Cơ**; **Phàn Tiếp** cũng bị bắt.
* **Bản đồ & Cơ chế đặc thù:** Sông Bạch Đằng với bãi cọc ẩn, thủy triều đổi theo lượt (lần thứ ba trong *Sơn Hà Lục*, sau năm 938 và 981).
* **Hệ thống nhiệm vụ:**
  * *Chính:* Dụ hạm đội vào bãi cọc khi triều lên, rồi bắt **Ô Mã Nhi**, **Phàn Tiếp**, **Tích Lệ Cơ** khi triều xuống.
  * *Phụ:* **Nguyễn Khoái** dẫn quân Thánh dực hạ ít nhất 4 thuyền.
  * *Nhân vật/Support:* Mở *Support B* Trần Quốc Tuấn ↔ Yết Kiêu, *Support B* Trần Quốc Tuấn ↔ Trần Khánh Dư, *Support A* Quân sư ↔ Trần Quốc Tuấn.
  * *Thử thách:* Không mất thuyền đồng minh nào.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1–3 khiêu chiến và giả thua; Lượt 4 triều rút, cọc lộ; Lượt 5 trở đi bắt tướng.
* **Gợi ý xoay tua & Tài nguyên:** **Yết Kiêu** dùng được kỹ năng lặn phá thuyền, được game ghi rõ là theo truyền thuyết.
* **Ghi chú hội thoại / Support:** Chú thích bản dịch Toàn thư cho rằng đoạn này chép lẫn việc đón thuyền lương với trận phục kích, và Áo Lỗ Xích thực ra trốn thoát; game theo chú thích, *Sơn Hà Lục* ghi rõ điều này.

##### Chương 12: Đường về Tư Minh — Hào khí Đông A
* **Bối cảnh & Thời điểm:** Sau Bạch Đằng, **Thoát Hoan**, **A Thai** và **Áo Lỗ Xích** dẫn quân trốn về Tư Minh. Ngày 17 tháng 3 năm 1288, hai vua đem các tướng bị bắt làm lễ dâng thắng trận ở Chiêu Lăng.
* **Bản đồ & Cơ chế đặc thù:** Đường núi biên giới, ải hẹp và rừng; truy kích đoàn quân rút chạy.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Đánh tan đội hậu vệ và đẩy **A Thai**, **Áo Lỗ Xích** rút khỏi bản đồ; **Thoát Hoan** chạy thoát (kết cục lịch sử).
  * *Phụ:* Thu lại 3 kho lương bị bỏ lại.
  * *Nhân vật/Support:* Mở *Support B* Trần Quốc Tuấn ↔ Phạm Ngũ Lão. Giữ toàn bộ nhân vật chủ chốt sống sót hoặc đạt một cặp *Support* cấp A.
  * *Thử thách:* Thắng với *Sĩ khí* `>= 75`.
* **Luồng sự kiện & Nhịp lượt:** Giai đoạn 1 chặn đầu; Giai đoạn 2 đánh hậu vệ; kết chương là lễ dâng thắng trận ở Chiêu Lăng.
* **Gợi ý xoay tua & Tài nguyên:** Dùng đơn vị đã thăng cấp.
* **Ghi chú hội thoại / Support:** Toàn thư chép Thoát Hoan, A Thai “trốn về Tư Minh” rồi thổ quan Hoàng Nghệ bắt được đem dâng, nhưng chú thích bản dịch ghi Thoát Hoan đã thoát được; game theo chú thích. Toàn thư không chép tên tướng ta chặn đường. Quân sư viết chương kết Phần IV.

### 5.5. Phần V: Nhà Hồ (12 Chương)

#### Giai đoạn 1 — Thành đá & Những cuộc đánh Chiêm (Chương 1–4)

##### Chương 1: Thành đá Tây Đô — Hội thề Đốn Sơn
* **Bối cảnh & Thời điểm:** Năm 1397, Hồ Quý Ly xây thành Tây Đô. Năm 1399, ở hội thề Đốn Sơn, **Trần Khát Chân** cùng các tôn thất định giết Quý Ly; thích khách cầm gươm định lên lầu, Khát Chân trừng mắt ngăn lại, việc không thành. Sau đó hơn 370 người bị giết.
* **Bản đồ & Cơ chế đặc thù:** **Chương không giao chiến.** Người chơi đi lại trên công trường Tây Đô, nói chuyện với thợ đá, quan văn và các tướng; mỗi cuộc trò chuyện mở một trang ghi chép. Cuối chương là cảnh hội thề, người chơi chỉ quan sát.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Mở đủ 6 trang ghi chép trước hội thề.
  * *Phụ:* Nói chuyện với **Trần Khát Chân** trước hội thề (mở thêm một trang về trận phá Chiêm năm 1390).
  * *Nhân vật/Support:* Mở *Support C* Quân sư ↔ Hồ Quý Ly và *Support C* Hồ Quý Ly ↔ Hồ Nguyên Trừng.
  * *Thử thách:* Không có.
* **Luồng sự kiện & Nhịp lượt:** Không tính lượt; chương kết thúc sau cảnh hội thề và danh sách người bị giết.
* **Gợi ý xoay tua & Tài nguyên:** Giới thiệu *Vật liệu* và ô công sự đá.
* **Ghi chú hội thoại / Support:** Trần Khát Chân là người hùng phá Chiêm, nên game **không** đưa ông thành boss. Quân sư chọn cách ghi việc này vào *Sơn Hà Lục* (lựa chọn chỉ đổi nội dung trang sách, không đổi kết cục).

##### Chương 2: Đường núi Chiêm Thành — Lũ giữa rừng
* **Bối cảnh & Thời điểm:** Năm 1400, Quý Ly lên ngôi rồi nhường cho Hán Thương. Quý Ly sai **Đỗ Mãn** làm thủy quân đô tướng, **Hồ Tùng** làm bộ quân đô tướng, đem 15 vạn quân đánh Chiêm Thành. Hồ Tùng nghe lời Đinh Đại Trung cho quân bộ đi đường núi, tách xa quân thủy, gặp lũ, tướng sĩ hết lương ba ngày phải nướng giáp da mà ăn.
* **Bản đồ & Cơ chế đặc thù:** Rừng núi miền Trung; nước lũ dâng theo lượt, nhấn chìm ô thấp. *Lương thảo* giảm nhanh gấp đôi; đơn vị có thể “ăn giáp” để hồi lương nhưng giảm *Def*.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Đưa cánh quân bộ của **Hồ Tùng** về gặp thủy quân của **Đỗ Mãn** ở bờ biển.
  * *Phụ:* Không đơn vị nào hết sạch *Lương thảo*.
  * *Nhân vật/Support:* Mở *Support B* Quân sư ↔ Hồ Quý Ly (sau chương, về việc lên ngôi).
  * *Thử thách:* Về đến bờ biển trước Lượt 14.
* **Luồng sự kiện & Nhịp lượt:** Quân Chiêm chỉ là toán chặn đường không định danh; trở ngại chính là lũ. Kết chương Hồ Tùng bị giáng làm xã binh.
* **Gợi ý xoay tua & Tài nguyên:** Chương dạy quản lý *Lương thảo* khắt khe.
* **Ghi chú hội thoại / Support:** Chương thất bại có chủ đích, đúng như Toàn thư chép.

##### Chương 3: Chiêm Động — Đinh Đại Trung và Chế Tra Nan
* **Bối cảnh & Thời điểm:** Mùa thu năm 1402, Hán Thương đem đại quân đánh Chiêm, **Đỗ Mãn** làm đô tướng. **Đinh Đại Trung** cưỡi ngựa đi trước, gặp tướng Chiêm **Chế Tra Nan**, hai bên giao chiến đều chết. Chúa Chiêm Ba Đích Lại sợ, dâng đất Chiêm Động xin rút quân; Quý Ly ép sửa biểu dâng cả động Cổ Lũy.
* **Bản đồ & Cơ chế đặc thù:** Đồng bằng ven biển, sông nhỏ và thành lũy Chiêm. Đinh Đại Trung và Chế Tra Nan là hai tiên phong; khi một người áp sát người kia, cả hai vào trận tay đôi cố định.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Đẩy quân Chiêm khỏi 3 chốt để buộc Chiêm xin hòa.
  * *Phụ:* Hạ **Chế Tra Nan** (sự kiện tay đôi; Đinh Đại Trung cũng tử trận theo sử).
  * *Nhân vật/Support:* **Hồ Hán Thương** phải sống.
  * *Thử thách:* Thắng trong `<= 12` lượt.
* **Luồng sự kiện & Nhịp lượt:** Lượt 3 hai tiên phong gặp nhau; Lượt 4 trở đi phá chốt; kết chương là cảnh Bố Điền dâng biểu.
* **Gợi ý xoay tua & Tài nguyên:** Thủy quân Đỗ Mãn chở quân dọc bờ.
* **Ghi chú hội thoại / Support:** Đất Chiêm Động, Cổ Lũy chia làm bốn châu Thăng, Hoa, Tư, Nghĩa. Chiêm Thành đưa dân phụ cận về nước; *Sơn Hà Lục* ghi cả phía người bị dời đi.

##### Chương 4: Vây thành Chà Bản — Chín tháng
* **Bối cảnh & Thời điểm:** Năm 1403, **Phạm Nguyên Khôi** tiết chế 20 vạn quân thủy bộ, **Hồ Vấn** làm phó; Đỗ Mãn chỉ huy quân Thiên Cương. Quân vây thành Chà Bản sắp lấy được thì đã đi 9 tháng, hết lương, phải rút. Trên đường về gặp 9 thuyền Minh sang cứu Chiêm, bảo phải mau rút.
* **Bản đồ & Cơ chế đặc thù:** Thành Chà Bản; mỗi lượt là một tháng vây. Thanh *Tiến độ vây* tăng khi giữ chốt quanh thành, *Lương thảo* giảm đều.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Đưa *Tiến độ vây* lên tối đa có thể trước khi hết lương, rồi rút toàn quân về thuyền. **Ba Đích Lại** không thể bị hạ.
  * *Phụ:* Không để đơn vị nào trái lệnh rời vị trí (sự kiện Đỗ Nguyên Thác trái lệnh ở Lượt 5).
  * *Nhân vật/Support:* Mở *Support B* Hồ Quý Ly ↔ Hồ Nguyên Trừng (sau chương, khi Quý Ly trách Nguyên Khôi).
  * *Thử thách:* Rút về không mất thuyền nào.
* **Luồng sự kiện & Nhịp lượt:** Lượt 9 hết lương, lệnh rút; Lượt 10 thuyền Minh xuất hiện ở mép bản đồ (không giao chiến).
* **Gợi ý xoay tua & Tài nguyên:** Dồn *Lương thảo* cho đơn vị giữ chốt.
* **Ghi chú hội thoại / Support:** Phan Phu Tiên chê Nguyên Khôi không có tài làm tướng. Lần đầu quân Minh xuất hiện trong Phần V.

#### Giai đoạn 2 — Quân Minh sang (Chương 5–8)

##### Chương 5: Ải Lãnh Kinh và Chi Lăng — Trả lại Thiêm Bình
* **Bối cảnh & Thời điểm:** Năm 1406, tham tướng Minh **Hoàng Trung** đem quân sang, mượn cớ đưa Trần Thiêm Bình về nước. Hoàng Trung đánh ải Lãnh Kinh; quân Hồ thua, **Phạm Nguyên Khôi** tử trận, Hồ Nguyên Trừng suýt bị vây. **Hồ Vấn** từ Vũ Cao dẫn quân đánh úp, quân Minh thua. **Hồ Xạ**, **Trần Đĩnh** đã chặn ở ải Chi Lăng; Hoàng Trung nộp Thiêm Bình để xin đường về.
* **Bản đồ & Cơ chế đặc thù:** Hai ải trên một bản đồ núi. Pha 1 ở Lãnh Kinh (quân ta bất lợi), pha 2 Hồ Vấn vào từ mép bản đồ, pha 3 chặn ở Chi Lăng.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Đánh lui **Hoàng Trung** về phía Chi Lăng và nhận lại Thiêm Bình.
  * *Phụ:* Bắt nhiều tù binh nhất có thể trước khi quân Minh xin đường về (Toàn thư chép vẫn có kẻ trốn được).
  * *Nhân vật/Support:* **Phạm Nguyên Khôi** tử trận ở Lượt 3 (sự kiện cố định). Mở *Support C* Hồ Nguyên Trừng ↔ Hồ Vấn và *Support C* Hồ Xạ ↔ Trần Đĩnh.
  * *Thử thách:* Hồ Nguyên Trừng không bị vây kín.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1–4 thua ở Lãnh Kinh; Lượt 5 Hồ Vấn đến; Lượt 9 Hoàng Trung tới Chi Lăng.
* **Gợi ý xoay tua & Tài nguyên:** Giữ **Hồ Vấn** ở dự bị cho pha 2.
* **Ghi chú hội thoại / Support:** Hồ Xạ chỉ được thưởng 2 tư thay vì 3 vì đã nhận lời Hoàng Trung, để quân Minh chạy thoát. Thiêm Bình bị xử lăng trì.

##### Chương 6: Bạch Hạc và bãi Thiên Mạc
* **Bối cảnh & Thời điểm:** Cuối năm 1406, **Trương Phụ** qua ải Pha Lũy, **Mộc Thạnh** qua ải Phú Lệnh, hội ở sông Bạch Hạc. Quân Hồ dàn dọc sông Cái do Hồ Nguyên Trừng tiết chế. Ngày mồng 2 tháng 12, quân Minh chiếm Việt Trì và bãi cọc sông Bạch Hạc; **Hồ Xạ** không giữ nổi. Đêm mồng 7, quân Minh khiêng thuyền ra bãi Thiên Mạc; **Trần Đĩnh** đánh bại.
* **Bản đồ & Cơ chế đặc thù:** Hai bờ sông Cái; quân Minh thả bảng gỗ kể tội họ Hồ theo dòng nước, mỗi bảng trôi qua làm *Sĩ khí* đơn vị gần đó giảm.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Pha 1: rút quân Hồ Xạ khỏi bãi cọc Bạch Hạc không mất đơn vị. Pha 2: giữ bãi Thiên Mạc và đánh lui toán khiêng thuyền.
  * *Phụ:* Vớt 3 bảng gỗ trước khi chúng trôi tới doanh trại.
  * *Nhân vật/Support:* Mở *Support B* Hồ Xạ ↔ Trần Đĩnh. **Trương Phụ** chỉ đứng ở bờ bắc, không thể giao chiến.
  * *Thử thách:* Giữ *Sĩ khí* `>= 50`.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1–4 pha Bạch Hạc; Lượt 5 chuyển sang đêm Thiên Mạc.
* **Gợi ý xoay tua & Tài nguyên:** **Trần Đĩnh** dẫn pha 2.
* **Ghi chú hội thoại / Support:** Toàn thư chép quân sĩ thấy bảng gỗ, lại chán chính sự hà khắc của họ Hồ, “không còn bụng dạ chiến đấu”. Chương nói thẳng điều đó.

##### Chương 7: Đêm Mộc Hoàn
* **Bối cảnh & Thời điểm:** Đêm mồng 9 tháng 12 năm 1406, quân Minh đánh úp bãi Mộc Hoàn. Chỉ huy quân Tả Thần Dực **Nguyễn Công Khôi** đang vui chơi, không phòng bị; thuyền cháy gần hết, cả quân tan. Thủy quân phía trên phía dưới không ai đến cứu. Quân Minh bắc cầu phao vượt sông.
* **Bản đồ & Cơ chế đặc thù:** Ban đêm, *Sương mù chiến trường*; lửa lan giữa các thuyền neo sát nhau.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Cứu được ít nhất 5 thuyền ra khỏi vùng lửa và về doanh Hồ Nguyên Trừng.
  * *Phụ:* Phá một nhịp cầu phao trước Lượt 10.
  * *Nhân vật/Support:* Không có trục mới; chương ngắn và nặng nề.
  * *Thử thách:* Không đơn vị nào bị hạ.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1 lửa bùng ở doanh Tả Thần Dực (cố định); Lượt 6 cầu phao bắt đầu dựng.
* **Gợi ý xoay tua & Tài nguyên:** Đơn vị thuyền nhỏ, cơ động.
* **Ghi chú hội thoại / Support:** Tướng Minh đánh úp không có tên trong Toàn thư nên chỉ ghi chức danh.

##### Chương 8: Thành Đa Bang — Voi và hỏa tiễn
* **Bối cảnh & Thời điểm:** Sáng ngày 12 tháng 12 năm 1406, **Trương Phụ** dẫn **Hoàng Trung**, **Thái Phúc** đánh mặt tây bắc thành Đa Bang; **Mộc Thạnh** dẫn **Trần Tuấn** đánh mặt đông nam. Xác chết chất ngang thành mà quân Minh vẫn tiến. **Nguyễn Tông Đỗ** mở thành cho voi ra; quân Minh dùng hỏa tiễn bắn voi, voi lui, quân Minh theo voi vào thành.
* **Bản đồ & Cơ chế đặc thù:** Thành Đa Bang hai mặt bị đánh; voi chiến là đơn vị mạnh nhưng có trạng thái *Hoảng loạn* khi trúng hỏa tiễn, quay lại giẫm quân mình.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Giữ hai mặt thành `12` lượt. Thành vỡ ở cuối chương dù kết quả thế nào (kết cục lịch sử); điểm thưởng theo số lượt giữ và số quân rút ra được.
  * *Phụ:* Đưa **Nguyễn Tông Đỗ** rút khỏi thành.
  * *Nhân vật/Support:* Dùng **Hồ Nguyên Trừng** bắn hỏa khí từ tường.
  * *Thử thách:* Không để voi giẫm quá 2 đơn vị ta.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1–8 thủ; Lượt 9 lệnh mở thành cho voi (bắt buộc); Lượt 10 hỏa tiễn; Lượt 12 thành vỡ.
* **Gợi ý xoay tua & Tài nguyên:** Đặt voi xa đội hình chính.
* **Ghi chú hội thoại / Support:** Các quân dọc sông tan vỡ, lui giữ Hoàng Giang. Toàn thư chép quân Minh vào Đông Đô cướp bóc, thiến hoạn trẻ nhỏ; *Sơn Hà Lục* chép đủ.

#### Giai đoạn 3 — Năm 1407: Cửa Muộn, Hàm Tử, Kỳ La (Chương 9–12)

##### Chương 9: Cửa Muộn — Đắp lũy, đúc hỏa khí
* **Bối cảnh & Thời điểm:** Ngày 20 tháng 2 năm 1407, Hồ Nguyên Trừng tiến đến sông Lô, bị đánh kẹp, lui giữ cửa Muộn. **Hồ Đỗ**, **Hồ Xạ** bỏ Bình Than đến cửa Muộn, đắp lũy, đúc hỏa khí, đóng thuyền chiến. Tướng **Ngô Thành** nhân gió và triều lên đột kích đến Giao Thủy, bị quân Trương Phụ, Mộc Thạnh chặn hai bờ, tử trận.
* **Bản đồ & Cơ chế đặc thù:** Màn dựng công sự rồi thủ. Thủy triều đổi theo lượt; đơn vị thuyền đi nhanh khi triều lên.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Dựng 4 lũy và giữ cửa Muộn đến hết Lượt 12.
  * *Phụ:* Đưa thuyền **Ngô Thành** đến Giao Thủy rồi rút được ít nhất nửa quân về (Ngô Thành tử trận theo sử).
  * *Nhân vật/Support:* **Mộc Thạnh** đứng chặn ở Giao Thủy, không thể bị hạ. Mở *Support C* Hồ Quý Ly ↔ Hồ Hán Thương.
  * *Thử thách:* Không lũy nào bị phá.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1–5 xây; Lượt 6 Ngô Thành xuất kích; Lượt 8–12 quân Minh đánh lũy.
* **Gợi ý xoay tua & Tài nguyên:** *Vật liệu* là tài nguyên chính.
* **Ghi chú hội thoại / Support:** Quân Minh đóng gần lũy, vì nắng mưa, dịch bệnh mà dời về Hàm Tử. Nhiều người ở Kinh lộ bị quân Minh bức hại, tự đến xin đánh giặc.

##### Chương 10: Hàm Tử năm 1407
* **Bối cảnh & Thời điểm:** Ngày 13 tháng 3 năm 1407, Hồ Nguyên Trừng cùng Hồ Đỗ, **Đỗ Mãn** tiến đến cửa Hàm Tử: **Hồ Xạ**, **Trần Đĩnh** chỉ huy quân bộ bờ nam; Đỗ Mãn, **Hồ Vấn** chỉ huy thủy quân. Tổng cộng 7 vạn, phao là 21 vạn. Quân Minh chia hai mặt xông ra; quân bộ hai bờ tan, thuyền chiến và thuyền lương chìm hết, chỉ một phần thủy quân thoát. Hồ Xạ biết có phục binh, không muốn tiến; Hồ Đỗ trách, Xạ tiến đánh và thua. **Nguyễn Hy Chu** bị **Trương Phụ** bắt và giết.
* **Bản đồ & Cơ chế đặc thù:** Sông rộng, hai bờ có phục binh Minh ẩn. Cơ chế *Phục binh*: nếu quân bộ tiến quá vạch giữa bản đồ, phục binh lộ ra.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Rút được thủy quân ra khỏi bản đồ. Trận thua theo sử; điểm thưởng theo số đơn vị thoát.
  * *Phụ:* Giữ **Hồ Xạ** ở vị trí cho tới khi lệnh tiến của Hồ Đỗ đến (Lượt 5); nếu tiến sớm, phục binh lộ ra sớm.
  * *Nhân vật/Support:* Mở *Support A* Hồ Xạ ↔ Trần Đĩnh (trước trận).
  * *Thử thách:* Thoát ít nhất 6 đơn vị thuyền.
* **Luồng sự kiện & Nhịp lượt:** Lượt 5 lệnh tiến bắt buộc; Lượt 6 phục binh xuất hiện; Lượt 10 thủy quân phải rút.
* **Gợi ý xoay tua & Tài nguyên:** Giữ thuyền nhỏ ở sau để chở người thoát.
* **Ghi chú hội thoại / Support:** Hồ Xạ chết trận (Toàn thư chép trong lời bàn sau). *Sơn Hà Lục* chép lời Hy Chu chửi Trương Phụ, và cả việc trước đó ông từng khuyên họ Hồ giết hại tôn thất nhà Trần.

##### Chương 11: Lỗi Giang và Điển Canh
* **Bối cảnh & Thời điểm:** Tháng 4 năm 1407, cha con họ Hồ vượt biển về Thanh Hóa. Ngày 23, quân Minh đánh Lỗi Giang, quân Hồ không đánh mà tan; ngày 29, đánh cửa biển Điển Canh, quân Hồ bỏ thuyền tan vỡ. **Ngụy Thức** xin hai cha con tự thiêu; Quý Ly chém ông.
* **Bản đồ & Cơ chế đặc thù:** Cửa sông và bờ biển Thanh Hóa. Đơn vị ta có thể *Bỏ trốn* khi *Sĩ khí* thấp (rời bản đồ vĩnh viễn trong chương).
* **Hệ thống nhiệm vụ:**
  * *Chính:* Đưa **Hồ Quý Ly**, **Hồ Hán Thương**, **Hồ Nguyên Trừng** xuống thuyền về phía nam.
  * *Phụ:* Giữ được ít nhất 5 đơn vị không bỏ trốn.
  * *Nhân vật/Support:* Mở *Support B* Hồ Quý Ly ↔ Hồ Hán Thương. **Đỗ Mãn** rời đội hình đầu chương (đầu hàng Minh theo sử).
  * *Thử thách:* Không để Lord nào bị kề bởi địch quá 1 lượt.
* **Luồng sự kiện & Nhịp lượt:** Pha Lỗi Giang (Lượt 1–5), pha Điển Canh (Lượt 6–10); cảnh Ngụy Thức ở cuối.
* **Gợi ý xoay tua & Tài nguyên:** Chương thử thách *Sĩ khí*.
* **Ghi chú hội thoại / Support:** Tướng Minh ở Lỗi Giang, Điển Canh không có tên trong Toàn thư.

##### Chương 12: Kỳ La — Khép lại một thời đại
* **Bối cảnh & Thời điểm:** Ngày 5 tháng 5 năm 1407, quân Minh đánh vào cửa biển Kỳ La; **Nguyễn Đại**, người từng thờ họ Hồ rồi phản, dẫn đường. Ngày 11, Hồ Quý Ly bị bắt ở bãi Chỉ Chỉ, Hồ Nguyên Trừng bị bắt ở cửa Kỳ La; ngày 12, Hồ Hán Thương bị bắt ở núi Cao Vọng. Hồ Đỗ cũng bị bắt; Đỗ Mãn và nhiều người đã hàng từ trước. **Ngô Miễn** nhảy xuống nước chết, vợ chết theo.
* **Bản đồ & Cơ chế đặc thù:** Cửa biển Kỳ La, núi Thiên Cầm, bãi cát. Bản đồ thu hẹp dần mỗi lượt.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Giữ chốt cửa biển `8` lượt và hạ **Nguyễn Đại**. Ba cha con họ Hồ bị bắt ở cuối chương dù kết quả thế nào (kết cục lịch sử).
  * *Phụ:* Đưa *Sơn Hà Lục* (vật phẩm do quân sư mang) ra khỏi bản đồ.
  * *Nhân vật/Support:* Mở *Support A* Hồ Quý Ly ↔ Hồ Hán Thương và *Support A* Quân sư ↔ Hồ Quý Ly.
  * *Thử thách:* Quân sư thoát khỏi bản đồ.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1 Nguyễn Đại dẫn quân vào; Lượt 8 vòng vây khép; cảnh bắt giữ và cảnh Ngô Miễn.
* **Gợi ý xoay tua & Tài nguyên:** Chương cuối có chủ đích bi kịch.
* **Ghi chú hội thoại / Support:** Toàn thư chép một phụ lão khuyên đừng dừng ở Kỳ La và bị Quý Ly chém. Quân sư viết chương kết Phần V khi đã ra khỏi vòng vây.

### 5.6. Phần VI: Nhà Hậu Lê — Khởi nghĩa Lam Sơn (12 Chương)

#### Giai đoạn 1 — Dựng cờ Lam Sơn & Những năm gian khổ (Chương 1–4)

##### Chương 1: Hội thề Lũng Nhai & Dựng cờ Lam Sơn
* **Bối cảnh & Thời điểm:** Năm 1416, **Lê Lợi** cùng các hào kiệt thề kết nghĩa ở Lũng Nhai; tháng giêng năm Mậu Tuất (1418) dựng cờ khởi nghĩa tại Lam Sơn (Thanh Hóa). Trận đầu, Lê Lợi lui về Lạc Thủy đặt phục binh đánh quân Mã Kỳ.
* **Bản đồ & Cơ chế đặc thù:** Rừng núi thượng du, suối nhỏ, nương rẫy và làng bản; giới thiệu cơ chế **Tâm công** của **Nguyễn Trãi** và di chuyển trong rừng rậm (cung/nỏ bị phạt khi bị áp sát).
* **Hệ thống nhiệm vụ:**
  * *Chính:* Dụ quân **Mã Kỳ** vào ô phục binh ở Lạc Thủy và đẩy ông rút (HP về `0`).
  * *Phụ:* Bảo vệ 2 làng bản khỏi bị đốt phá (mỗi làng còn nguyên thưởng *Lương thảo*).
  * *Nhân vật/Support:* **Lê Thạch**, **Đinh Bồ**, **Lê Ngân** là đơn vị sự kiện xông trận đầu (Toàn thư chép tên). Mở *Support C* Lê Lợi ↔ Lê Lai.
  * *Thử thách:* Hoàn thành trong `<= 9` lượt, không đơn vị nào gục.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1–2 dân bản báo tin quân càn quét; Lượt 4 địch phóng hỏa một làng nếu không bị chặn; hạ chỉ huy đồn kết thúc màn.
* **Gợi ý xoay tua & Tài nguyên:** **Lê Lai** đứng kề **Lê Lợi** làm lá chắn; **Nghĩa sĩ Lam Sơn** đi trước thu vật phẩm.
* **Ghi chú hội thoại / Support:** Lời thề Lũng Nhai giữa **Lê Lợi**, **Lê Lai** và các nghĩa sĩ.

##### Chương 2: Núi Chí Linh — Vòng vây và nạn đói
* **Bối cảnh & Thời điểm:** Nghĩa quân hai lần phải rút lên núi Chí Linh (1418 và cuối 1422). Lần sau, quân hết lương hơn hai tháng, chỉ ăn rau củ, măng tre; Lê Lợi giết 4 con voi và cả ngựa mình cưỡi để nuôi quân.
* **Bản đồ & Cơ chế đặc thù:** Núi cao, hang đá, vách dốc; *Lương thảo* khởi đầu rất thấp và **không tự hồi**, chỉ có thể kiếm từ rương/ô hái lượm trong rừng. Địch siết vòng vây mỗi `3` lượt.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Cầm cự `10` lượt cho tới khi vòng vây có kẽ hở.
  * *Phụ:* Thu đủ `4` ô hái lượm/rương lương trong rừng.
  * *Nhân vật/Support:* Cho **Lê Lợi** và **Lê Lễ (Đinh Lễ)** đứng kề nhau ít nhất `3` lượt; mở *Support C* Lê Lợi ↔ Lê Lễ và *Support B* Lê Lợi ↔ Lê Lai. Trước khi lên núi, trận ải Kính Lộng (11/1422): đẩy lui **Trần Trí**, **Mã Kỳ**; tham tướng **Phùng Quý** bị chém.
  * *Thử thách:* Kết thúc với *Lương thảo* `> 0`.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1–3 dò đường lấy lương; Lượt 4, 7, 10 vòng vây siết lại; cuối trận lộ ra lối thoát qua khe núi.
* **Gợi ý xoay tua & Tài nguyên:** Triển khai ít đơn vị nặng để giảm tiêu hao; ưu tiên **Nghĩa sĩ** và *Flanker* đi lấy lương.
* **Ghi chú hội thoại / Support:** Những ngày gian khổ nhất: chia nhau nắm cơm, giữ niềm tin cho quân sĩ.

##### Chương 3: Lê Lai cứu chúa
* **Bối cảnh & Thời điểm:** Theo truyền thuyết và sử liệu dân gian (Toàn thư không chép), vòng vây khép kín, **Lê Lai** khoác hoàng bào, dẫn một toán quân xông ra nhận là Lê Lợi để địch dồn đuổi, mở đường cho chủ tướng thoát. Toàn thư xác nhận Lê Lai là công thần khai quốc, con cháu được cấp ruộng thờ “vì có lời thề của Lê Lợi khi xưa”.
* **Bản đồ & Cơ chế đặc thù:** Thung lũng hẹp hai lối ra; **Lê Lai** dùng *Hoàng bào* thu hút toàn bộ địch trong tầm. Đây là màn **hy sinh theo cốt truyện**: Lê Lai không thể sống sót, nhưng càng cầm chân lâu thì phần thưởng và đoạn kết càng trọn vẹn.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Đưa **Lê Lợi** cùng ít nhất `4` đơn vị thoát khỏi lối ra phía Tây.
  * *Phụ:* **Lê Lai** cầm chân địch ít nhất `5` lượt.
  * *Nhân vật/Support:* Mở hội thoại cuối giữa **Lê Lợi ↔ Lê Lai** trước khi tách đoàn.
  * *Thử thách:* Toàn bộ đơn vị còn lại thoát trong `<= 8` lượt.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1 Lê Lai xông ra cửa Đông; địch đổi hướng truy đuổi; Lượt 5 viện binh địch phát hiện cánh Tây; thoát hết đội hình kết thúc màn.
* **Gợi ý xoay tua & Tài nguyên:** Trang bị cho Lê Lai vũ khí bền nhất; trả lại vật phẩm quý cho kho trước khi vào trận.
* **Ghi chú hội thoại / Support:** Đoạn chia biệt Lê Lai — đánh dấu cái giá đầu tiên của cuộc khởi nghĩa.

##### Chương 4: Hòa hoãn và tích lực
* **Bối cảnh & Thời điểm:** Năm 1423, nghĩa quân tạm hòa với tướng Minh để yên lòng quân. Hai bên trao đổi lễ vật (trâu ngựa, cá muối, thóc giống, nông cụ đổi lấy vàng bạc), nhưng quân Minh bắt giữ sứ giả Lê Trăn, hòa hoãn tan vỡ. Trong chương này, các toán quân tìm cách phá căn cứ khi hòa ước còn hiệu lực.
* **Bản đồ & Cơ chế đặc thù:** Căn cứ Lam Sơn với ruộng, kho, xưởng rèn; màn **phòng thủ căn cứ**: mỗi lượt giữ được kho và xưởng thì nhận thêm *Lương thảo* và *Vật liệu rèn*.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Giữ căn cứ qua `8` lượt và đánh bại toán quân phá thỏa ước (chỉ huy không có tên trong Toàn thư; phía Minh đứng sau là **Sơn Thọ**, **Trần Trí**).
  * *Phụ:* Không để mất kho lương nào.
  * *Nhân vật/Support:* **Lê Sát** và **Lưu Nhân Chú** cùng giữ cổng căn cứ ít nhất `2` lượt.
  * *Thử thách:* Kết thúc với *Sĩ khí* `>= 70`.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1–3 chuẩn bị (có thể đặt rào chắn); Lượt 4 địch tràn tới từ hai hướng; Lượt 8 thủ lĩnh địch xuất hiện.
* **Gợi ý xoay tua & Tài nguyên:** Sửa vũ khí sau màn sinh tồn; xoay tua **Lê Sát / Đinh Lễ** tùy hướng địch.
* **Ghi chú hội thoại / Support:** **Nguyễn Trãi** vào đội hình từ chương này và bàn kế lâu dài: “lấy yếu chống mạnh, lấy ít địch nhiều”. Năm ông về với Lê Lợi các sách chép khác nhau; game chọn thời điểm hòa hoãn, khi việc thư từ với quân Minh bắt đầu. Mở *Support C* Lê Lợi ↔ Nguyễn Trãi.

#### Giai đoạn 2 — Tiến vào Nghệ An & Mở rộng vùng giải phóng (Chương 5–8)

##### Chương 5: Kế vào Nghệ An — Phá thành Đa Căng
* **Bối cảnh & Thời điểm:** Theo kế tiến vào Nghệ An (sử liệu khác ghi là của **Nguyễn Chích**), tháng 9 năm 1424 Lê Lợi chỉ huy quân và voi đánh úp đồn Đa Căng, Lương Nhữ Hốt chạy thoát; sau đó thắng ở Bồ Lạp, Trà Lân và dùng kế buộc thổ quan Cầm Bành mở thành đầu hàng.
* **Bản đồ & Cơ chế đặc thù:** Đồn gỗ trên gò, ruộng lúa và mương nước; **đánh úp ban đêm**: tầm nhìn địch giảm, các đơn vị địch đang ngủ không phản đòn ở lượt đầu tiên bị tấn công.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Chiếm đồn Đa Căng; **Lương Nhữ Hốt** chạy thoát (rút khi HP về `0`). Kết chương: thổ quan **Cầm Bành** ở Trà Lân hàng sau hơn một tháng bị vây.
  * *Phụ:* Hạ trạm canh trước khi trống báo động vang (trong `2` lượt).
  * *Nhân vật/Support:* **Nguyễn Chích** dẫn đường mở `2` ô sương mù.
  * *Thử thách:* Không để quân địch nào thoát khỏi bản đồ.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1–2 âm thầm áp sát; nếu báo động vang, địch thức dậy toàn bộ; chiếm đồn kết thúc màn.
* **Gợi ý xoay tua & Tài nguyên:** Dùng *Flanker* tốc độ cao; xoay **Nguyễn Chích** thay **Nguyễn Trãi** cho chương này.
* **Ghi chú hội thoại / Support:** Lần đầu nghĩa quân chủ động tiến ra khỏi núi rừng.

##### Chương 6: Khả Lưu – Bồ Ải — Kế nghi binh bên sông
* **Bối cảnh & Thời điểm:** Quân Minh bày doanh trại ở hạ lưu cửa Khả Lưu. Lê Lợi ở thượng lưu, ban ngày dựng cờ đánh trống, ban đêm đốt lửa sáng trưng, ngầm cho binh tượng vượt sông phục sẵn. Sau đó lại đốt doanh trại giả trốn, dụ địch vào chiếm rồi đánh úp ở Bồ Ải.
* **Bản đồ & Cơ chế đặc thù:** Hai bờ sông, bến đò và bãi bồi; cơ chế **nghi binh**: các ô *lửa trại giả* khiến AI địch đánh giá sai vị trí quân ta trong `3` lượt.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Vượt sông, hạ tiền phong **Hoành Thành**, bắt sống **Chu Kiệt**; **Trần Trí**, **Sơn Thọ** rút về thành Nghệ An.
  * *Phụ:* Đặt `3` lửa trại giả trước khi vượt sông.
  * *Nhân vật/Support:* **Lê Sát** hạ ít nhất `2` đơn vị ở bãi bồi.
  * *Thử thách:* Không đơn vị nào bị đánh khi đang ở trên thuyền.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1–3 nghi binh; Lượt 4 vượt sông dưới màn đêm; Lượt 6 viện binh địch kéo tới bờ Bắc.
* **Gợi ý xoay tua & Tài nguyên:** Cần ít nhất `2` đơn vị biết lái thuyền; giữ *Lương thảo* cho các màn hành quân dài sắp tới.
* **Ghi chú hội thoại / Support:** Tài dùng binh “hư hư thực thực” của Lê Lợi.

##### Chương 7: Giải phóng Tân Bình – Thuận Hóa
* **Bối cảnh & Thời điểm:** Năm 1425, **Trần Nguyên Hãn** (Toàn thư chép Trần Hãn) và Lê Nỗ đem hơn 1.000 quân, 1 voi đánh vào Tân Bình – Thuận Hóa; phục binh ở Hà Khương, giả thua dụ tướng Minh Nhậm Năng rồi đánh kẹp. Lê Ngân, Lê Bôi, Lê Văn An đem 70 chiến thuyền vượt biển tiếp ứng; quân Minh phải rút vào thành cố thủ.
* **Bản đồ & Cơ chế đặc thù:** Dải ven biển với đầm phá, sông Bố Chính và thành đất; **phục kích giả thua** ở Hà Khương, sau đó đội thuyền chiến vượt biển xuất hiện ở lượt `6`; **thủy triều** ở cửa biển đổi theo chu kỳ `4` lượt.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Dụ **Nhậm Năng** vào phục binh ở Hà Khương, đánh tan cánh quân của ông và làm chủ vùng Tân Bình – Thuận Hóa, dồn quân Minh vào thành.
  * *Phụ:* Chặn `2` thuyền tiếp tế của địch trước khi chúng vào cửa biển.
  * *Nhân vật/Support:* **Trần Nguyên Hãn** dụ được tướng địch vào ô phục kích.
  * *Thử thách:* Dùng **Tâm công** chiêu hàng thành phụ thay vì đánh.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1–4 khóa cửa biển; Lượt 5 triều lên cho thuyền áp sát thành; dứt điểm tướng thủ thành.
* **Gợi ý xoay tua & Tài nguyên:** Mang theo vũ khí công thành dự phòng.
* **Ghi chú hội thoại / Support:** Hậu phương phía Nam vững vàng, mở đường cho bước ngoặt ra Bắc.

##### Chương 8: Ba đạo quân tiến ra Bắc
* **Bối cảnh & Thời điểm:** Tháng 8 năm 1426, nghĩa quân chia ba đạo tiến ra Bắc: Phạm Văn Xảo, Lê Triện chặn viện binh Vân Nam; Lê Bị, Lê Khuyển chặn viện binh Lưỡng Quảng; Lê Lễ (Đinh Lễ), Lê Xí đem tinh binh theo sau. Quân đi đến đâu không xâm phạm của dân, dân tranh nhau đem trâu, rượu khao quân.
* **Bản đồ & Cơ chế đặc thù:** Bản đồ lớn chia `3` khu vực; **triển khai ba đội** độc lập, mỗi đội có *Lương thảo* riêng; đội nào hoàn thành mục tiêu trước có thể chi viện đội khác.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Cả ba đội chiếm được chốt mục tiêu của mình.
  * *Phụ:* Giải cứu `3` làng bị cướp bóc (mỗi làng thêm *Nghĩa sĩ* gia nhập).
  * *Nhân vật/Support:* **Lưu Nhân Chú** giữ đèo không để đội địch nào vượt qua. **Lê Lễ** dẫn đội tinh binh đi sau; mở *Support B* Lê Lợi ↔ Lê Lễ.
  * *Thử thách:* Không đội nào cạn *Lương thảo*.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1–4 ba mũi tiến song song; Lượt 5 một đội gặp phản kích mạnh; hội quân ở trung tâm.
* **Gợi ý xoay tua & Tài nguyên:** Phân đều *Support*: mỗi đội nên có ít nhất một cặp có quan hệ.
* **Ghi chú hội thoại / Support:** Thế cờ đảo chiều: từ bị vây sang chủ động vây địch.

#### Giai đoạn 3 — Tốt Động, Chi Lăng & Bình Ngô (Chương 9–12)

##### Chương 9: Tốt Động – Chúc Động — Phục kích đồng lầy
* **Bối cảnh & Thời điểm:** Tháng 10 năm 1426, Vương Thông dẫn hơn 10 vạn quân chia ba đường đánh ra. **Lê Lễ (Đinh Lễ)** và Lê Triện phục binh ở Tốt Động – Chúc Động; biết được kế bắn súng hiệu sau lưng của địch, quân ta nằm im cho địch tiến sâu rồi ba mặt đánh ra, chém thượng thư Trần Hiệp, nội quan Lý Lượng.
* **Bản đồ & Cơ chế đặc thù:** Ruộng lầy, bãi lau, cầu tre và đường đê hẹp; kỵ/bộ binh nặng của địch chịu phạt lớn ở ruộng lầy; **phục kích**: đơn vị đứng trong bãi lau bị ẩn tới khi tấn công.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Hạ **Trần Hiệp** và **Lý Lượng**; **Vương Thông**, **Phương Chính**, **Mã Kỳ** chạy thoát về Đông Quan.
  * *Phụ:* Phá `2` cầu tre để chia cắt đội hình địch.
  * *Nhân vật/Support:* **Đinh Lễ** tạt sườn đánh trúng đơn vị đang trên đường đê. Mở *Support A* Lê Lợi ↔ Lê Lễ.
  * *Thử thách:* Mọi đòn đầu tiên của từng đơn vị ta đều là đòn phục kích.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1–3 địch dàn quân trên đê; Lượt 4 tín hiệu phục kích; Lượt 6 tàn quân tìm đường rút về thành.
* **Gợi ý xoay tua & Tài nguyên:** Ưu tiên **Đinh Lễ** hơn **Lê Sát** ở chương này.
* **Ghi chú hội thoại / Support:** Thắng lợi lớn đầu tiên trên đồng bằng, mở ra thế vây Đông Quan.

##### Chương 10: Vây thành Đông Quan — Thư dụ hàng
* **Bối cảnh & Thời điểm:** Lê Lợi đóng dinh ở Bồ Đề, ngày ngày lên lầu quan sát thành Đông Quan; **Nguyễn Trãi** ngồi hầu ở tầng hai, soạn thư từ qua lại. Các thành Nghệ An, Thuận Hóa, Tây Đô… đều nhận thư dụ hàng của Nguyễn Trãi.
* **Bản đồ & Cơ chế đặc thù:** Thành lớn nhiều cổng, hào nước và các thành vệ tinh; **Tâm công** mở rộng: có thể nhắm vào cả thành vệ tinh, mỗi thành hàng làm giảm *Sĩ khí* thành chính.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Giữ thế vây `12` lượt, chặn mọi đợt phá vây của **Vương Thông**. Lượt 6 là sự kiện My Động (đầu năm 1427): **Lê Lễ** và Lê Xí đuổi quân Minh, voi sa lầy, Lê Lễ bị bắt và bị giết (kết cục lịch sử; Lê Lễ rời đội hình).
  * *Phụ:* Chiêu hàng ít nhất `2` thành vệ tinh.
  * *Nhân vật/Support:* **Trần Nguyên Hãn** và **Nguyễn Trãi** cùng nhắm một thành vệ tinh (đòn công thành + Tâm công).
  * *Thử thách:* *Sĩ khí* phe địch về `< 30` trước lượt `10`.
* **Luồng sự kiện & Nhịp lượt:** Lượt 3, 6, 9 quân trong thành mở cổng phá vây; Lượt 11 tin viện binh lớn đang tới từ biên giới.
* **Gợi ý xoay tua & Tài nguyên:** Đặt **Wall** ở các cổng; giữ *Lương thảo* vì màn vây kéo dài.
* **Ghi chú hội thoại / Support:** “Đánh thành là hạ sách, đánh vào lòng người là thượng sách”.

##### Chương 11: Chi Lăng – Xương Giang — Chặn viện binh
* **Bối cảnh & Thời điểm:** Tháng 9 năm 1427, Liễu Thăng dẫn hơn 10 vạn quân qua cửa Pha Lũy. **Lê Sát** và **Lưu Nhân Chú** (Toàn thư chép Lê Nhân Chú) đem 1 vạn quân tinh nhuệ, 5 voi phục ở ải Chi Lăng; Lê Lựu ra đánh rồi giả thua dụ địch. Liễu Thăng bị chém ở núi Mã Yên. Tàn quân Thôi Tụ, Hoàng Phúc kéo về Xương Giang, không ngờ thành này đã bị **Trần Nguyên Hãn**, Lê Sát hạ trước đó, rồi bị vây diệt.
* **Bản đồ & Cơ chế đặc thù:** Ải hẹp kẹp giữa núi đá, đầm lầy Mã Yên; bản đồ kéo dài, địch tiến theo hàng dọc; **chặn đầu khóa đuôi**: đánh sập ô đường hẹp ở đầu và cuối đoàn quân làm địch mất *Move*.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Hạ **Liễu Thăng** ở núi Mã Yên, rồi **Lương Minh**; vây **Thôi Tụ**, **Hoàng Phúc** ở Xương Giang cho đến khi họ bị bắt.
  * *Phụ:* Đốt `3` xe lương của đoàn viện binh trước khi chúng tới Xương Giang.
  * *Nhân vật/Support:* **Lưu Nhân Chú** chặn đầu ải ít nhất `3` lượt.
  * *Thử thách:* Hoàn thành trong `<= 12` lượt với *Sĩ khí* `>= 75`.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1–3 dụ địch vào ải; Lượt 4 chặn đầu khóa đuôi; Lượt 8 tàn quân dồn về Xương Giang, màn chuyển sang vây diệt.
* **Gợi ý xoay tua & Tài nguyên:** Mang đủ cung/nỏ cho vách núi; phân công rõ đội chặn đầu và đội khóa đuôi.
* **Ghi chú hội thoại / Support:** Cao trào chiến dịch, *Support* A giữa **Lê Sát ↔ Lưu Nhân Chú**.

##### Chương 12: Hội thề Đông Quan & Bình Ngô đại cáo
* **Bối cảnh & Thời điểm:** Cùng lúc, Mộc Thạnh dẫn 5 vạn quân áp sát ải Lê Hoa. Lê Lợi sai đem tù binh cùng sắc thư, ấn tín của Liễu Thăng tới trận; quân Mộc Thạnh thấy vậy tan vỡ tháo chạy. Vương Thông trong thành Đông Quan xin hội thề ở phía nam thành, hẹn rút quân về nước; các tướng muốn giết hết, nhưng **Nguyễn Trãi** chủ trương hòa nghị và Lê Lợi nghe theo.
* **Bản đồ & Cơ chế đặc thù:** Hai giai đoạn trong một màn: (1) ở ải Lê Hoa, mang *ấn tín Liễu Thăng* tới ô chỉ huy địch để làm *Sĩ khí* địch sụp đổ, rồi truy kích; (2) hộ tống đoàn quân đầu hàng rời thành, không để các toán quân mất kiểm soát phá hội thề. Hai bên trao đổi con tin (Lưu Nhân Chú vào thành).
* **Hệ thống nhiệm vụ:**
  * *Chính:* Đẩy lui đạo quân **Mộc Thạnh** ở ải Lê Hoa (mang ấn tín Liễu Thăng tới trận) và hoàn thành hội thề với **Vương Thông**.
  * *Phụ:* Không đơn vị ta nào tấn công đoàn quân đã đầu hàng.
  * *Nhân vật/Support:* Toàn bộ trục *Support* của **Lê Lợi** đạt bậc B trở lên.
  * *Thử thách:* Mọi nhân vật chủ chốt sống sót.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1–6 chặn ải; Lượt 7 chuyển cảnh Đông Quan; Lượt 8–12 giữ trật tự đoàn rút quân.
* **Gợi ý xoay tua & Tài nguyên:** Giữ *Sĩ khí* cao để các đơn vị không tự ý tấn công.
* **Ghi chú hội thoại / Support:** **Nguyễn Trãi** soạn *Bình Ngô đại cáo*; dư âm về giá trị nhân nghĩa và hòa bình.

### 5.7. Phần VII: Nhà Tây Sơn (12 Chương)

#### Giai đoạn 1 — Dựng cờ Tây Sơn & Hạ thành Quy Nhơn (Chương 1–4)

##### Chương 1: Tây Sơn thượng đạo — Lời thề ba anh em
* **Bối cảnh & Thời điểm:** Khoảng năm 1771. **Nguyễn Nhạc**, vốn là biện lại thu thuế, làm thất thoát tiền thuế, cùng hai em **Nguyễn Lữ** và **Nguyễn Huệ** vào vùng núi Tây Sơn thượng đạo dựa thế hiểm, quy tụ dân nghèo và đồng bào miền núi.
* **Bản đồ & Cơ chế đặc thù:** Cao nguyên An Khê, rừng thưa, đèo dốc và buôn làng; giới thiệu cơ chế **Thần tốc** của Nguyễn Huệ (`+1 Move` cho đồng minh quanh mình).
* **Hệ thống nhiệm vụ:**
  * *Chính:* Đánh bại toán quân thu thuế và hạ cai đồn (boss chức danh chung; sử không chép tên).
  * *Phụ:* Kết thân `2` buôn làng (đưa đơn vị tới ô làng) để nhận thêm dân binh.
  * *Nhân vật/Support:* **Nguyễn Huệ** dùng Thần tốc giúp đồng minh tấn công ngay trong lượt đầu.
  * *Thử thách:* Hoàn thành trong `<= 8` lượt.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1–2 phá trạm thu thuế; Lượt 4 đồn chính phái lính tới; hạ chỉ huy kết thúc màn.
* **Gợi ý xoay tua & Tài nguyên:** Dùng **Nguyễn Lữ** giữ làng, **Nguyễn Huệ** và nghĩa quân mở đường.
* **Ghi chú hội thoại / Support:** Khẩu hiệu “lấy của nhà giàu chia cho dân nghèo” và lời thề ba anh em là truyền thống dân gian, *Đại Nam thực lục* không chép; *Sơn Hà Lục* ghi rõ điều này.

##### Chương 2: Mở kho chia lương
* **Bối cảnh & Thời điểm:** Nghĩa quân xuống đồng bằng, phá kho lương của cường hào để chia cho dân, thanh thế lan rộng.
* **Bản đồ & Cơ chế đặc thù:** Làng quê lũy tre, kho lương có tường rào; **chia lương**: mỗi kho chiếm được có thể *giữ lại* (tăng *Lương thảo*) hoặc *chia cho dân* (tăng *Sĩ khí* và chiêu mộ dân binh).
* **Hệ thống nhiệm vụ:**
  * *Chính:* Chiếm kho lương trung tâm, hạ cường hào giữ kho (chức danh chung).
  * *Phụ:* Chiếm thêm `2` kho phụ trước khi cường hào đốt kho.
  * *Nhân vật/Support:* **Nguyễn Nhạc** và **Nguyễn Huệ** đứng kề nhau khi chiếm kho trung tâm.
  * *Thử thách:* Chia toàn bộ kho cho dân mà vẫn không cạn *Lương thảo*.
* **Luồng sự kiện & Nhịp lượt:** Lượt 3 cường hào ra lệnh đốt kho phụ; Lượt 5 lính đồn kéo tới; chiếm kho trung tâm kết thúc màn.
* **Gợi ý xoay tua & Tài nguyên:** Cân nhắc giữa *Lương thảo* và *Sĩ khí* — lựa chọn ảnh hưởng tới các chương sau.
* **Ghi chú hội thoại / Support:** Khác biệt đầu tiên giữa hai anh em: Nhạc tính đường dài, Huệ trọng lòng dân trước mắt. *(Việc chia kho cho dân theo truyền thống dân gian; sử nhà Nguyễn chỉ chép là “cướp bóc”.)*

##### Chương 3: Đánh úp phủ Quy Nhơn — Kế cũi tù
* **Bối cảnh & Thời điểm:** Năm 1773, nghĩa quân đánh úp phủ Quy Nhơn; tuần phủ **Nguyễn Khắc Tuyên** bỏ thành chạy. Theo truyền thuyết, **Nguyễn Nhạc** vờ bị bắt, để quân sĩ khiêng cũi vào thành rồi đêm đến phá cũi mở cổng. Vào thành, nghĩa quân mở ngục thả tù, dựng cờ hiệu Tây Sơn.
* **Bản đồ & Cơ chế đặc thù:** Thành Quy Nhơn với cổng chính, cổng phụ và trại lính; **Kế cũi tù**: Nguyễn Nhạc bắt đầu trong thành, không bị địch tấn công tới lượt `3`; đêm tối giảm tầm nhìn.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Mở cổng chính và chiếm chốt chỉ huy thành; tuần phủ **Nguyễn Khắc Tuyên** (boss) bỏ chạy khi chốt mất.
  * *Phụ:* Hạ trạm trống báo động trước khi trại lính thức dậy.
  * *Nhân vật/Support:* **Nguyễn Nhạc** tự tay mở cổng chính.
  * *Thử thách:* Chiếm thành trong `<= 7` lượt.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1–2 Nguyễn Nhạc di chuyển trong thành; Lượt 3 phá cũi; quân ngoài thành tràn vào khi cổng mở.
* **Gợi ý xoay tua & Tài nguyên:** Đặt *Flanker* nhanh sát cổng để tràn vào ngay khi cổng mở.
* **Ghi chú hội thoại / Support:** Nghĩa quân có căn cứ vững chắc đầu tiên. *(Đại Nam thực lục chỉ chép “đánh úp phủ Quy Nhơn”; chi tiết cũi tù là truyền thuyết.)*

##### Chương 4: Giữ đất giữa hai gọng kìm
* **Bối cảnh & Thời điểm:** Năm 1774–1775, quân Trịnh do **Hoàng Ngũ Phúc** vượt Hải Vân đánh vào; phía Nam, quân chúa Nguyễn của **Tống Phước Hiệp** chiếm Phú Yên. Thua ở Cẩm Sa, **Nguyễn Nhạc** xin hàng họ Trịnh để rảnh tay; rồi cũng sai người giả hàng Tống Phước Hiệp, để **Nguyễn Huệ** đánh úp Phú Yên.
* **Bản đồ & Cơ chế đặc thù:** Bản đồ hai mặt trận Bắc – Nam; **chọn phe hòa hoãn** ở lượt `1` (mặc định theo sử là quân Trịnh): phía được hòa sẽ chỉ quan sát nhưng tấn công nếu *Sĩ khí* ta `< 40`. Quân Nguyễn phía Nam ở trạng thái *chủ quan* `2` lượt đầu (tin lời giả hàng): giảm *Avoid*.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Đánh lui cánh quân phía chưa hòa hoãn (mặc định: hạ **Tống Phước Hiệp** ở Phú Yên).
  * *Phụ:* Giữ *Sĩ khí* `>= 40` suốt trận để phía hòa hoãn không trở mặt.
  * *Nhân vật/Support:* **Nguyễn Lữ** giữ kho lương phía sau ít nhất `3` lượt.
  * *Thử thách:* Không mất ô thành nào.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1 chọn hướng; Lượt 3–6 tổng tấn công từ phía còn lại; Lượt 7 phía hòa hoãn dò xét.
* **Gợi ý xoay tua & Tài nguyên:** Dồn đơn vị nặng về một mặt, để *Wall* giữ mặt còn lại.
* **Ghi chú hội thoại / Support:** Sau trận, Hoàng Ngũ Phúc phong Nguyễn Huệ làm *Tây Sơn hiệu tiền phong tướng quân*. Hoàng Ngũ Phúc ở phía hòa hoãn, không thể bị hạ.

#### Giai đoạn 2 — Nam chinh & Bắc tiến (Chương 5–8)

##### Chương 5: Cửa Cần Giờ — Vượt biển vào Gia Định
* **Bối cảnh & Thời điểm:** Tháng 3 năm 1782, **Nguyễn Nhạc** và **Nguyễn Huệ** đem vài trăm chiến thuyền vào cửa Cần Giờ. Quân chúa Nguyễn bày thủy trận ở Ngã Bảy; quân Tây Sơn nhân gió mạnh xông thẳng tới. (Trước đó, năm 1776–1777, Nguyễn Lữ và Nguyễn Huệ đã nhiều lần vào Gia Định.)
* **Bản đồ & Cơ chế đặc thù:** Biển ven bờ, cửa sông và bến cảng; **gió mùa**: hướng gió đổi mỗi `3` lượt, thuyền đi xuôi gió `+2 Move`, ngược gió `-1 Move`.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Phá thủy trận Ngã Bảy của **Tống Phước Thiêm** (boss) và chiếm bến Sài Gòn.
  * *Phụ:* Đốt `3` chiến thuyền đang neo bằng hỏa công.
  * *Nhân vật/Support:* **Nguyễn Nhạc** và **Nguyễn Huệ** cùng tham gia hạ tàu của **Mạn Hòe** (boss phụ).
  * *Thử thách:* Không mất thuyền nào.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1–3 xuôi gió áp sát; Lượt 4 gió đổi, thuyền địch phản công; tàu Tây do **Mạn Hòe** chỉ huy chống cự lâu nhất, phải vây bốn mặt và đốt bằng hỏa khí; đổ bộ chiếm bến.
* **Gợi ý xoay tua & Tài nguyên:** Theo dõi lượt đổi gió; giữ *Độ bền* của vũ khí hỏa công.
* **Ghi chú hội thoại / Support:** Lần đầu thủy quân Tây Sơn tung hoành trên biển.

##### Chương 6: Rạch Gầm – Xoài Mút
* **Bối cảnh & Thời điểm:** Cuối năm 1784 – đầu năm 1785, quân Xiêm kéo vào miền Tây theo lời cầu viện của Nguyễn Ánh. **Nguyễn Huệ** đem binh thuyền vào cứu Sài Gòn, đánh mấy trận chưa thắng, rồi bày trận mai phục thủy bộ ở Rạch Gầm và sông Xoài Mút (Định Tường).
* **Bản đồ & Cơ chế đặc thù:** Khúc sông dài có cù lao, rạch nhỏ và bờ cây rậm; **dòng chảy** đẩy thuyền xuôi `1` ô mỗi lượt; thuyền mai phục trong rạch bị ẩn tới khi tấn công.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Dụ hạm đội địch vào đoạn sông mai phục và đánh tan đội hình chủ lực.
  * *Phụ:* Không để quá `2` thuyền địch thoát khỏi mép dưới bản đồ.
  * *Nhân vật/Support:* **Nguyễn Huệ** đánh lui thuyền chỉ huy của **Chiêu Tăng** và **Chiêu Sương** (boss, bỏ chạy theo sử).
  * *Thử thách:* Mọi thuyền mai phục đều tấn công trong cùng một lượt.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1–3 thuyền nhỏ dụ địch; Lượt 4 tín hiệu phục kích; Lượt 6 địch cố quay đầu ngược dòng.
* **Gợi ý xoay tua & Tài nguyên:** Kết hợp thuyền nhẹ, pháo trên bờ và thủy binh Tây Sơn (đơn vị không định danh).
* **Ghi chú hội thoại / Support:** Đại Nam thực lục chép quân Xiêm chỉ còn vài nghìn người chạy về theo đường núi Chân Lạp. Sử nhà Nguyễn cũng chép kế mai phục do một người hàng là Lê Xuân Giác bày ra.

##### Chương 7: Tiến ra Phú Xuân
* **Bối cảnh & Thời điểm:** Tháng 5 năm 1786, **Nguyễn Huệ** đánh Phú Xuân, có **Nguyễn Hữu Chỉnh** (hữu quân), **Võ Văn Nhậm** (tả quân), **Nguyễn Lữ** đốc thủy quân. Trấn thủ họ Trịnh **Phạm Ngô Cầu** nhút nhát, có ý hàng; phó tướng **Hoàng Đình Thể** ra ngoài thành chống cự nhưng không được tiếp đạn dược.
* **Bản đồ & Cơ chế đặc thù:** Thành lũy kiên cố bên sông Hương, cửa Thuận An; **mưa lớn**: giảm *Hit* tầm xa và che giấu đơn vị di chuyển trong `2` lượt đầu.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Hạ **Hoàng Đình Thể** (boss) và chiếm thành Phú Xuân.
  * *Phụ:* Chặn đường rút ra cửa biển của quân giữ thành.
  * *Nhân vật/Support:* **Võ Văn Nhậm** (tả quân) và **Nguyễn Hữu Chỉnh** (hữu quân) cùng đứng kề cổng chính khi cổng mở.
  * *Thử thách:* Hoàn thành trong `<= 10` lượt.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1–2 mưa che bước tiến; Lượt 3 thủy quân vào cửa Thuận An; Lượt 4 Hoàng Đình Thể ra ngoài thành nghênh chiến (boss, không được tiếp tế: *Độ bền* vũ khí giảm gấp đôi); Lượt 6 nếu Hoàng Đình Thể đã gục, Phạm Ngô Cầu kéo cờ trắng trên thành, cổng chính tự mở.
* **Gợi ý xoay tua & Tài nguyên:** Phối hợp hai mũi: **Nguyễn Lữ** đem thủy quân vào cửa Thuận An, bộ quân của Nhậm và Chỉnh áp thành.
* **Ghi chú hội thoại / Support:** Ngã rẽ từ cuộc khởi nghĩa địa phương thành lực lượng làm chủ nửa đất nước. *(Cơn mưa là cơ chế của game; sử chép Hoàng Đình Thể và hai con tử trận, Phạm Ngô Cầu ra hàng rồi bị giết.)* Nguyễn Hữu Chỉnh và Võ Văn Nhậm rời đội hình sau chương này.

##### Chương 8: Rạn nứt huynh đệ
* **Bối cảnh & Thời điểm:** Năm 1786, sau khi Huệ ra Bắc Hà, **Nguyễn Nhạc** nghi em phản mình. **Nguyễn Huệ** kể tội Nhạc, đem quân vây thành Quy Nhơn; viện binh từ Gia Định của **Đặng Văn Trấn** bị chặn bắt ở Phú Yên. Hai bên đánh nhau, thương vong nhiều, rồi giảng hòa: Huệ giữ từ Thăng Hoa, Điện Bàn trở ra Bắc.
* **Bản đồ & Cơ chế đặc thù:** Thành Quy Nhơn và vùng ven; **giao tranh không đổ máu**: hạ HP đơn vị phe Nhạc về `0` chỉ khiến họ *rút lui* chứ không tử trận, nhưng mỗi lần như vậy giảm *Sĩ khí* cả hai phe.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Áp sát chốt chỉ huy và giữ trong `2` lượt để buộc hai bên đàm phán.
  * *Phụ:* Khiến ít hơn `4` đơn vị phe đối diện rút lui; bắt sống **Đặng Văn Trấn** (boss phụ) trước khi viện binh tới thành.
  * *Nhân vật/Support:* Mở hội thoại *Support* B **Nguyễn Huệ ↔ Nguyễn Nhạc** trên chiến trường.
  * *Thử thách:* *Sĩ khí* kết trận `>= 60`.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1–4 tiến dần; Lượt 3 viện binh Đặng Văn Trấn xuất hiện ở mép Nam, phải chặn trước khi tới thành; Lượt 5 có tiếng kêu từ mặt thành; chiếm chốt dẫn tới cảnh giảng hòa.
* **Gợi ý xoay tua & Tài nguyên:** Ưu tiên đơn vị đẩy lùi/khống chế hơn đơn vị sát thương cao.
* **Ghi chú hội thoại / Support:** Nguyễn Nhạc rời đội hình sau chương này; cuộc chia ly anh em bi thương. Sau trận, *Support* A **Nguyễn Huệ ↔ Võ Văn Nhậm**: Huệ giao cho Nhậm ra Bắc trị Nguyễn Hữu Chỉnh (cuối năm 1787).

#### Giai đoạn 3 — Thần tốc ra Bắc & Đại phá Ngọc Hồi – Đống Đa (Chương 9–12)

##### Chương 9: Lên ngôi ở núi Bân & Tuyển quân Nghệ An
* **Bối cảnh & Thời điểm:** Tin quân Thanh chiếm Thăng Long được Nguyễn Văn Tuyết mang về Phú Xuân. Ngày 25 tháng chạp năm Mậu Thân (1788), **Nguyễn Huệ** đắp đàn trên núi Bân, lên ngôi **Quang Trung** rồi xuất quân. Tới Nghệ An, vua hỏi kế Nguyễn Thiếp và sai Hám hổ hầu tuyển quân, cứ ba suất đinh lấy một người, được hơn 1 vạn quân tinh nhuệ.
* **Bản đồ & Cơ chế đặc thù:** Vùng đồng bằng Nghệ An với nhiều làng; **tuyển quân**: mỗi làng giữ được `2` lượt thêm một đơn vị dân binh vào đội hình cho các chương sau; toán quân địch và thổ phỉ quấy phá.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Dẹp các toán quấy phá (chức danh chung) và giữ đại doanh `8` lượt.
  * *Phụ:* Tuyển quân ở ít nhất `4` làng.
  * *Nhân vật/Support:* **Nguyễn Huệ** thăng cấp lên *Hoàng đế Quang Trung* (sự kiện cốt truyện).
  * *Thử thách:* Không làng nào bị đốt phá.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1 lễ lên ngôi; Lượt 2–5 tuyển quân; Lượt 6 thổ phỉ đánh vào đại doanh.
* **Gợi ý xoay tua & Tài nguyên:** Phân tán *Flanker* ra các làng; giữ *Wall* ở đại doanh.
* **Ghi chú hội thoại / Support:** Lời dụ quân sĩ ở Nghệ An, khí thế ra quân. Màn mở đầu nhắc lại việc đầu năm 1788: Ngô Văn Sở mật báo Võ Văn Nhậm sắp làm phản, Huệ ra Bắc giết Nhậm rồi để Sở trấn giữ.

##### Chương 10: Hành quân thần tốc & Phòng tuyến Tam Điệp
* **Bối cảnh & Thời điểm:** Tại núi Tam Điệp, Ngô Văn Sở và Phan Văn Lân mang gươm sau lưng xin chịu tội vì đã lui quân; Quang Trung biết kế lui giữ là của **Ngô Thì Nhậm** và khen là đúng. Ngày 30 tháng chạp, vua cho ăn Tết trước, chia quân làm năm đạo, hẹn mùng 7 vào Thăng Long. Theo *Lê triều dã sử*, quân đi theo lối ba người một tốp thay phiên võng nhau.
* **Bản đồ & Cơ chế đặc thù:** Màn **hành quân nhiều chặng** (`3` chặng nối tiếp); **luân phiên võng cáng**: đơn vị không tham chiến ở một chặng thì hồi phục và không tốn *Lương thảo*; đèo Tam Điệp có tầm nhìn xa.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Hội quân ở Tam Điệp rồi tiến ra Bắc; tới huyện Phú Xuyên phải bắt hết các toán do thám quân Thanh, không để tên nào chạy về báo tin.
  * *Phụ:* Hoàn thành cả `3` chặng mà không đơn vị nào hành quân `2` chặng liền nhau.
  * *Nhân vật/Support:* **Nguyễn Huệ ↔ Ngô Thì Nhậm** đạt *Support* A.
  * *Thử thách:* Tổng số lượt của ba chặng `<= 18`.
* **Luồng sự kiện & Nhịp lượt:** Chặng 1 đường đồng bằng Nghệ An – Thanh Hóa; Chặng 2 hội quân ở Tam Điệp (sự kiện Ngô Văn Sở, Phan Văn Lân xin chịu tội, tiệc khao quân 30 tháng chạp); Chặng 3 vượt sông Gián, sông Thanh Quyết, truy bắt do thám tới Phú Xuyên.
* **Gợi ý xoay tua & Tài nguyên:** Lập kế hoạch xoay tua trước khi vào màn; đây là bài kiểm tra quản lý quân số. **Ngô Văn Sở**, **Phan Văn Lân**, **Ngô Thì Nhậm** vào đội hình ở chặng 2; **đô đốc Bảo** và **đô đốc Long** nhận lệnh hữu quân trước khi tách đường.
* **Ghi chú hội thoại / Support:** Lời hẹn “mùng 7 vào Thăng Long ăn Tết”.

##### Chương 11: Vây Hà Hồi & Trận Ngọc Hồi
* **Bối cảnh & Thời điểm:** Nửa đêm mồng 3 Tết Kỷ Dậu (1789), quân Tây Sơn vây kín đồn Hà Hồi, bắc loa gọi hàng; quân trong đồn sợ hãi ra hàng. Mờ sáng mùng 5, Quang Trung cưỡi voi đốc thúc, quân khiêng 20 bức ván ghép phủ rơm ướt tiến sát đồn Ngọc Hồi.
* **Bản đồ & Cơ chế đặc thù:** Chuỗi đồn lũy liên hoàn, chông sắt và hào sâu; **mộc bản**: mỗi bức ván do `10` người khiêng, giảm `50%` sát thương tầm xa/hỏa khí nhưng `-1 Move`, áp sát thì bỏ ván dùng đao ngắn; **gió đổi chiều**: quân Thanh phun khói lửa theo gió bắc, tới lượt `6` gió chuyển nam khiến khói lửa dội ngược vào đồn.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Hạ đồn Hà Hồi (không giao tranh nếu vây đủ `4` mặt) rồi phá đồn Ngọc Hồi, hạ đề đốc **Hứa Thế Hanh** (boss).
  * *Phụ:* Chiêu hàng đồn Hà Hồi mà không đánh.
  * *Nhân vật/Support:* **Nguyễn Huệ** cưỡi voi đốc chiến sau hàng mộc bản; **Phan Văn Lân** (tiền quân) là đơn vị đầu tiên chạm cổng đồn.
  * *Thử thách:* Không đơn vị nào gục trước hỏa lực của đồn.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1–3 vây Hà Hồi trong đêm; Lượt 4 chuyển cảnh rạng sáng mùng 5; Lượt 5–10 công phá Ngọc Hồi.
* **Gợi ý xoay tua & Tài nguyên:** Mang đủ mộc bản cho hàng đầu; *Độ bền* vũ khí sẽ bị thử thách nặng.
* **Ghi chú hội thoại / Support:** *Support* B **Ngô Văn Sở ↔ Phan Văn Lân** trước giờ công kích. (*Hoàng Lê nhất thống chí* không chép tên tướng Thanh giữ Ngọc Hồi; Hứa Thế Hanh làm boss theo *Cương mục* và sử nhà Thanh, ghi rõ trong game.)

##### Chương 12: Đống Đa & Khúc khải hoàn
* **Bối cảnh & Thời điểm:** Cùng sáng mùng 5, **Đô đốc Long** đem hữu quân từ Nhân Mục đánh tan trại Khương Thượng, thái thú Điền Châu Sầm Nghi Đống thắt cổ chết (gò Đống Đa). Quân voi từ Đại Áng dồn tàn quân Thanh xuống đầm Mực. Giữa trưa, Quang Trung tiến vào Thăng Long, chiến bào nhuộm đen khói súng — trận cuối của Phần VII và của toàn bộ series.
* **Bản đồ & Cơ chế đặc thù:** Bản đồ lớn gồm cánh đồng, gò Đống Đa, cầu phao và bờ sông; **Kỳ binh**: Đô đốc Long xuất hiện từ cạnh bản đồ ở lượt `3`; cầu phao sập khi quá tải làm địch mất đường rút.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Phá trại Khương Thượng, hạ **Sầm Nghi Đống** (boss), rồi đẩy **Tôn Sĩ Nghị** (boss không thể bị hạ) bỏ chạy qua cầu phao.
  * *Phụ:* Giải phóng các phường trong kinh thành không để dân bị hại.
  * *Nhân vật/Support:* Toàn bộ nhân vật chủ chốt sống sót để mở khóa tư liệu tổng kết series.
  * *Thử thách:* Vào Thăng Long trong `<= 12` lượt với *Sĩ khí* `>= 80`.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1–2 áp sát Đống Đa; Lượt 3 Kỳ binh xuất hiện; Lượt 6 địch tháo chạy, cầu phao sập; vào kinh thành kết thúc màn.
* **Gợi ý xoay tua & Tài nguyên:** Dồn mọi *Support* bậc A vào trận cuối; **đô đốc Bảo** đưa quân voi từ Đại Áng vào ở mép nam.
* **Ghi chú hội thoại / Support:** Đoạn kết nhắc những người sẽ gánh nhà Tây Sơn về sau: Võ Văn Dũng ở lại giữ Bắc Thành, Trần Quang Diệu và Bùi Thị Xuân (không ra trận trong Phần VII). Khép lại hành trình 7 phần bằng hình ảnh mùa xuân khải hoàn, lắng đọng về sự đánh đổi, lòng kiên định và khát vọng giữ gìn đất nước.

## 6. Lộ trình triển khai tiếp theo

1. **Chốt chỉ số cơ sở & Growth Rates** cho đội hình khởi đầu **Phần I** (Chương 1 & Chương 6) để làm bản chơi thử (MVP).
2. **Dựng cấu trúc dữ liệu mẫu (TypeScript/JSON)** cho nhiệm vụ, chương, đơn vị, vũ khí, ô địa hình, thủy triều và vòng lặp lượt đi.
3. **Thiết kế giao diện bàn cờ & thanh trạng thái** (*Sĩ khí*, *Lương thảo*, *Độ bền vũ khí*, *Support*) cho prototype.