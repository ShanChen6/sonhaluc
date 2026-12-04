# Tài liệu Thiết kế Game (GDD) — Series Chiến Thuật Theo Lượt Lịch Sử Việt Nam (7 Phần Triều Đại)

**Cảm hứng cốt lõi:** Dòng *tactical RPG* chiến thuật theo lượt kiểu *Hỏa Ấn* (*Fire Emblem*), kết hợp bối cảnh lịch sử, địa hình, thủy văn, binh khí và tinh thần văn hóa Việt Nam xuyên suốt 7 phần triều đại.

**Cấu trúc tổng thể:** 7 Phần triều đại, mỗi phần **12 chương** (tổng 84 chương) chia thành 3 giai đoạn (4 chương/giai đoạn), tích hợp hệ thống nhiệm vụ 4 tầng, cơ chế khắc chế binh chủng/thủy quân, địa hình & thời tiết, **Sĩ khí**, **Lương thảo**, **Độ bền vũ khí**, hệ thống lên cấp/thăng cấp binh chủng, **Support**, và **xoay tua nhân vật cùng chức năng**.

## 1. Kiến trúc tổng thể 7 phần triều đại

| Phần | Triều đại / Giai đoạn | Số chương & Nhịp 3 giai đoạn | Trọng tâm cốt truyện | Địa hình & Cơ chế bàn cờ nổi bật |
| :--- | :--- | :--- | :--- | :--- |
| **Phần I** | **Nhà Ngô** *(Thế kỷ X)* | **12 chương** *(Tập hợp & Hạ Đại La → Bạch Đằng & Dựng triều Ngô → Biến cố Cổ Loa & Khởi đầu phân tranh)* | Khởi nghĩa giành quyền tự chủ, hạ thành Đại La, đại thắng Bạch Đằng, xưng vương ở Cổ Loa và biến cố dẫn tới chia rẽ cát cứ | Cửa sông – bãi cọc ngầm – chu kỳ thủy triều, thuyền nhẹ dụ mồi vs lâu thuyền lớn, thành cổ nhiều vòng lũy, biến cố nội bộ |
| **Phần II** | **Nhà Đinh – Tiền Lê** *(Thế kỷ X)* | **12 chương** *(Tập trận cờ lau & Dẹp 12 sứ quân → Dựng Đại Cồ Việt & Biến cố Hoa Lư → Thập đạo tướng quân & Phá Tống bình Chiêm)* | Tập trận cờ lau, dẹp loạn 12 sứ quân, lập nước Đại Cồ Việt tại Hoa Lư, biến cố cung đình, Lê Hoàn cầm quân phá Tống và giữ biên cương | Đầm lầy – núi đá vôi Tràng An/Hoa Lư, sương mù/mưa xuân, bến sông cửa biển, bãi cọc sông Bạch Đằng (chống Tống), đèo núi biên ải |
| **Phần III** | **Nhà Lý** *(Thế kỷ XI – đầu XIII)* | **12 chương** *(Dời đô Thăng Long & Củng cố nội trị → Thế thủ biên cương & Đòn đánh phủ đầu → Giữ vững bờ cõi & Bản hùng ca Đại Việt)* | Dời đô về Thăng Long, xây dựng quân đội chính quy, phòng thủ bờ sông/biên ải, đánh phủ đầu tiên phát chế nhân và giữ vững lãnh thổ | Sông Hồng – các ngã sông lớn, đầm trũng/lũy đất vùng ven, thành lũy tiền tiêu, hải đảo ven bờ, đèo núi biên cương |
| **Phần IV** | **Nhà Trần** *(Thế kỷ XIII – XIV)* | **12 chương** *(Thế thủ trước cơn bão lớn & Kế thanh dã → Phản công trên sông nước & Phá gọng kìm → Tổng phản công & Hào khí Đông A)* | Rút lui bảo toàn lực lượng trước đạo quân xâm lược mạnh, kế "thanh dã", tinh thần đồng lòng toàn dân, phản công trên sông và giữ vững non sông | Làng mạc/kho lương tiêu thổ, đầm lầy/bãi lau phục kích, ngã ba sông & cầu phao, bãi cọc trên sông lớn, đại bản doanh nhiều mũi |
| **Phần V** | **Nhà Hồ** *(Đầu thế kỷ XV)* | **12 chương** *(Cải cách táo bạo & Xây thành lũy đá → Giữ thành lũy & Đối đầu áp lực lớn → Phá vây, Thử thách sinh tồn & Dư âm vương triều)* | Canh tân mạnh mẽ, xây dựng thành đá Tây Đô, phát triển hỏa lực/công sự, đối đầu áp lực quân sự lớn và biến động nội bộ đầy bi tráng | Thành lũy đá kiên cố, ụ hỏa lực/pháo binh sơ khai, hào lũy & đường tiếp tế bị chia cắt, đường núi rút lui gian nan |
| **Phần VI** | **Nhà Hậu Lê** *(Đầu thế kỷ XV)* | **12 chương** *(Dựng cờ Lam Sơn & Những năm gian khổ → Tiến vào Nghệ An & Mở rộng vùng giải phóng → Tốt Động, Chi Lăng & Bình Ngô)* | Khởi nghĩa Lam Sơn 10 năm: từ những ngày bị vây ở núi Chí Linh, Lê Lai cứu chúa, chuyển hướng vào Nghệ An, tới Tốt Động – Chúc Động, vây Đông Quan, Chi Lăng – Xương Giang và Hội thề Đông Quan | Rừng núi thượng du, vòng vây & cạn lương, đánh úp ban đêm, nghi binh bên sông, ruộng lầy phục kích, vây thành & *Tâm công*, ải hẹp chặn đầu khóa đuôi |
| **Phần VII** | **Nhà Tây Sơn** *(Cuối thế kỷ XVIII)* | **12 chương** *(Dựng cờ Tây Sơn & Hạ thành Quy Nhơn → Nam chinh & Bắc tiến → Thần tốc ra Bắc & Đại phá Ngọc Hồi – Đống Đa)* | Ba anh em dựng cờ ở Tây Sơn thượng đạo, hạ thành Quy Nhơn, thắng Rạch Gầm – Xoài Mút, tiến ra Phú Xuân, rạn nứt huynh đệ, Quang Trung lên ngôi và hành quân thần tốc đại phá quân xâm lược dịp Tết Kỷ Dậu | Cao nguyên & làng quê, kho lương chia cho dân, gió mùa trên biển, dòng chảy sông & mai phục trong rạch, hành quân nhiều chặng, đồn lũy liên hoàn, mộc bản & voi chiến, kỳ binh |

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

### 3.4. Hệ thống Support (C → B → A) & Xoay tua nhân vật

* **Tăng điểm Support:** Hai nhân vật có liên kết đứng kề nhau trong phạm vi hỗ trợ qua các lượt giao tranh, phối hợp tấn công/hỗ trợ, hoặc cùng hoàn thành chương.
* **Hiệu ứng theo bậc:** **Cấp C** tăng nhẹ *Hit / Avoid* hoặc *Sĩ khí* và mở hội thoại C; **Cấp B** tăng mạnh hơn *Hit / Avoid / Crit* hoặc giảm sát thương nhận vào và mở hội thoại B; **Cấp A** cộng chỉ số toàn diện nhất khi kề cạnh, mở hội thoại A và nhánh kết cục/tương tác đặc biệt.
* **Xoay tua nhân vật cùng chức năng (Prep Phase):** Mỗi phần có các cặp nhân vật cùng *Archetype/vai trò* nhưng khác *Personal Trait*, tầm di chuyển/địa hình sở trường và trục *Support* để người chơi tùy biến trước mỗi chương.

## 4. Hệ thống nhân vật chi tiết & cơ chế xoay tua theo từng phần

### 4.0. Nhân vật chính xuyên suốt: Người giữ *Sơn Hà Lục*

* **Ý tưởng:** Một dòng họ không có trong sử sách, đời đời giữ cuốn sách *Sơn Hà Lục*, ghi lại những trận đánh giữ nước. Mỗi phần, người chơi điều khiển **một hậu duệ mới** của dòng họ này. Nhân vật đứng bên cạnh chủ tướng lịch sử của thời đó với vai **quân sư**. Vì 7 phần trải dài gần 850 năm (938–1789), mô hình dòng tộc giữ được tính liền mạch mà không cần nhân vật bất tử.
* **Tên gọi:** Người chơi đặt tên ở Phần I; các đời sau mặc định mang cùng tên đệm của dòng họ, người chơi có thể đổi. Nhân vật lịch sử gọi là *tiên sinh* hoặc *quân sư*; nhân vật gọi chủ tướng là *chúa công*.
* **Binh chủng:** *Chấp Bút* *(Tactician — Bút lệnh & Cung/Nỏ nhẹ)*. **Kỹ năng riêng – Ghi vào sử sách:** Một lần mỗi trận, đánh dấu một đồng minh. Nếu đồng minh đó hạ chỉ huy địch hoặc hoàn thành mục tiêu, toàn quân tăng *Sĩ khí* và mở một mục mới trong *Sơn Hà Lục*. Thăng cấp: *Chấp Bút* → *Sử Quân Sư*.
* **Nguyên tắc với lịch sử:** Quân sư **không thay đổi kết cục lịch sử**. Các trận thắng, thua và biến cố lớn giữ nguyên. Lựa chọn của người chơi chỉ ảnh hưởng đến nhánh hội thoại, số người sống sót trong các nhân vật không định danh, và nội dung được ghi vào sách.
* **Gục ngã:** Nếu quân sư gục, trận thua ngay (tương đương chủ tướng gục).
* **Chuyển đời giữa các phần:** Cuối mỗi phần, quân sư viết chương kết vào *Sơn Hà Lục* và trao sách cho đời sau. Đầu phần mới, người chơi nhận lại một báu vật gia truyền mang theo một chỉ số nhỏ được thừa kế (ví dụ +1 chỉ số cao nhất của đời trước).
* **Support:** Mỗi phần có thêm một trục **Quân sư ↔ chủ tướng**: Ngô Quyền (I), Lê Hoàn (II), Lý Thường Kiệt (III), Trần Quốc Tuấn (IV), Hồ Quý Ly (V), Lê Lợi (VI), Nguyễn Huệ (VII). Kịch bản đủ C/B/A cho cả 7 phần nằm ở mục *Trục xuyên suốt* cuối file kịch bản Support. Trục phụ với một nhân vật không định danh sẽ viết sau.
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

*Đối thủ và boss*

* **Kiều Công Tiễn** *(Boss Chương 4)*: Nha tướng đã giết Dương Đình Nghệ (937) để đoạt chức, cầu viện Nam Hán; cố thủ Đại La.
* **Lưu Hoằng Tháo** *(Boss Chương 6)*: Con vua Nam Hán Lưu Cung, được phong Giao Vương, đem chiến thuyền theo sông Bạch Đằng vào; bị bắt giết.
* **Dương Tam Kha** *(Đối thủ Chương 9–11)*: xem trên.
* **Dương Cát Lợi, Đỗ Cảnh Thạc** *(Boss Chương 10; phe ta Chương 11–12)*: Hai chỉ huy sứ của Dương Tam Kha, ba lần đến nhà Phạm Lệnh Công bắt Ngô Xương Ngập; năm 950 theo Ngô Xương Văn quay quân. Đỗ Cảnh Thạc về sau là một trong 12 sứ quân (Đỗ Động Giang).
* **Đinh Bộ Lĩnh** *(Đối thủ Chương 12, không thể bị hạ)*: Cố thủ Hoa Lư năm 951, không chịu thần phục hai vương nhà Ngô.

* **Trục Support Phần I:** *Quân sư ↔ Ngô Quyền*, *Ngô Quyền ↔ Đinh Công Trứ*, *Ngô Quyền ↔ Dương Tam Kha*, *Phạm Lệnh Công ↔ Ngô Xương Ngập*, *Ngô Xương Văn ↔ Đỗ Cảnh Thạc*, *Ngô Xương Văn ↔ Ngô Xương Ngập*.
* **Ghi chú lịch sử Phần I:** Toàn thư không chép tên tướng nào của Ngô Quyền năm 938 ngoài Dương Tam Kha; *Lã Xử Bình* đã bỏ khỏi Phần I (không có trong Toàn thư), *Đỗ Cảnh Thạc* chuyển về đúng vai chỉ huy sứ của Tam Kha. Xem `docs/design/history-notes/part-1-ngo.md`.

### 4.2. Phần II: Nhà Đinh – Tiền Lê

* **Đinh Bộ Lĩnh (Đinh Tiên Hoàng)** *(Lord — Cờ lau & Kiếm/Giáo)*: **Vạn thắng vương** — Hạ địch tăng nhẹ *Sĩ khí* toàn quân và khích lệ đơn vị trẻ/dân binh gần kề. Thăng cấp: *Thủ lĩnh Hoa Lư* → *Hoàng đế Đại Cồ Việt*.
* **Lê Hoàn (Lê Đại Hành)** *(Lord / Vanguard — Đao/Phủ việt & Thủy bộ toàn năng)*: **Thập đạo gánh sơn hà** — Tăng công/thủ khi *Lương thảo* hoặc *Sĩ khí* toàn quân ở mức trung bình/thấp. Thăng cấp: *Thập đạo Tướng quân* → *Hoàng đế Tiền Lê*.
* **Phạm Hạp** *(Wall — Trường giáo & Trấn thủ)* *(Chỉ có mặt Chương 1–7)*: **Vách đá Hoa Lư** — Tăng phòng thủ vật lý khi đứng cạnh đồng minh cùng nhánh hoặc trên núi đá/đầm lầy.
* **Nguyễn Bặc** *(Wall / Tactician — Phủ việt & Cố vấn kỷ cương)* *(Xoay tua cùng Phạm Hạp; chỉ có mặt Chương 1–7)*: **Trụ cột triều cương** — Giữ chốt vững chắc đồng thời tăng hiệu quả ổn định trật tự và *Sĩ khí* quanh mình.
* **Trần Lãm (Trần Minh Công)** *(Support / Tactician — Điều phối & Hậu thuẫn)*: **Nghĩa tình đầm trũng** — Tăng khả năng hồi phục/ổn định *Sĩ khí* cho các đơn vị khởi đầu và hỗ trợ thu phục lực lượng địa phương.
* **Phạm Cự Lạng** *(Vanguard / Support — Phủ việt & Cận vệ)*: **Nghĩa lớn trước danh phận** — Tăng sát thương/phòng thủ khi chiến đấu bảo vệ chủ tướng hoặc giữ cửa ngõ trọng yếu lúc nguy cấp.
* **Dương Vân Nga** *(Support / Tactician — Điều phối & Hậu phương)*: **Điềm tĩnh giữa sóng gió** — Giảm mức sụt *Sĩ khí* khi có đồng minh bị thương nặng hoặc rút lui trong cùng lượt.
* **Trục Support Phần II:** *Quân sư ↔ Lê Hoàn*, *Đinh Bộ Lĩnh ↔ Lê Hoàn* (Giai đoạn 2), *Trần Lãm ↔ Đinh Bộ Lĩnh*, *Nguyễn Bặc ↔ Phạm Hạp*, *Lê Hoàn ↔ Phạm Cự Lạng*, *Lê Hoàn ↔ Dương Vân Nga*.
* **Ghi chú lịch sử Phần II:** Đinh Tiên Hoàng bị Đỗ Thích giết năm 979, trước cuộc chiến chống Tống (981), nên trục Đinh Bộ Lĩnh ↔ Lê Hoàn khép lại trong Giai đoạn 2. Sau biến cố, Nguyễn Bặc, Đinh Điền, Phạm Hạp khởi binh chống Lê Hoàn và bị dẹp; hai nhân vật này rời đội hình và trở thành đối thủ ở Chương 8. Xem `docs/design/history-notes/part-2-dinh-tien-le.md`.

### 4.3. Phần III: Nhà Lý

* **Lý Công Uẩn (Lý Thái Tổ)** *(Lord — Kiếm & Chỉ huy)*: **Chiếu dời đô** — Đứng trên ô mục tiêu/chốt chiến lược hoặc trung tâm đội hình tăng *Sĩ khí* và hồi phục nhẹ cho đồng minh lân cận. Thăng cấp: *Thân vệ Tướng quân* → *Lý Thái Tổ*.
* **Lý Thường Kiệt** *(Tactician / Vanguard — Thương/Nỏ & Thủy bộ)*: **Tiên phát chế nhân** — Tăng sát thương đòn đầu tiên khi chủ động tấn công và giảm phạt địa hình hành quân xa.
* **Tông Đản** *(Flanker — Kỵ binh & Tiên phong biên ải)* *(Xoay tua cùng Lý Thường Kiệt ở mũi tấn công)*: **Bão táp biên thùy** — Tăng di chuyển và sát thương lên địch đang có *Sĩ khí* thấp hoặc vừa trúng đòn tầm xa.
* **Lê Phụng Hiểu** *(Wall / Vanguard — Phủ việt & Cận vệ)*: **Nhát phủ quyết định** — Tăng *Crit* khi đánh vào đơn vị địch có phòng thủ cao hoặc đang trấn giữ chốt.
* **Ỷ Lan (Nguyên phi, sau là Linh Nhân hoàng thái hậu)** *(Support / Tactician — Điều phối & Hậu cần)*: **Bàn tay giữ nước** — Tối ưu tiêu hao *Lương thảo* và hỗ trợ hồi phục/giữ *Sĩ khí* cho lực lượng trấn giữ.
* **Đào Cam Mộc** *(Tactician / Support — Mưu lược triều chính)*: **Dẫn đường dựng nghiệp** — Tăng *Hit* và khả năng phối hợp cho đồng minh xung quanh ở giai đoạn đầu/giữa phần.
* **Lê Văn Thịnh & Tướng biên cương/hải đảo (Hoàng Kim Mãn / Lưu Kỷ)** *(Ranged / Flanker — Trí lược & Ven bờ/Biên ải)*: Hỗ trợ kiểm soát tầm xa, địa hình biên giới/ven biển và mở rộng lựa chọn xoay tua ở nửa sau phần.
* **Trục Support Phần III:** *Quân sư ↔ Lý Thường Kiệt*, *Lý Công Uẩn ↔ Đào Cam Mộc*, *Lý Công Uẩn ↔ Lê Phụng Hiểu*, *Lý Thường Kiệt ↔ Tông Đản*, *Lý Thường Kiệt ↔ Ỷ Lan*.
* **Ghi chú lịch sử Phần III:** Toàn thư không chép Hoàng Kim Mãn và Lưu Kỷ (có trong sử liệu khác về vùng biên Quảng Nguyên). Bài *Nam quốc sơn hà* được Toàn thư ghi là “người đời truyền rằng”. Xem `docs/design/history-notes/part-3-ly.md`.

### 4.4. Phần IV: Nhà Trần

* **Trần Quốc Tuấn (Hưng Đạo Vương)** *(Lord / Tactician — Kiếm & Chỉ huy)*: **Hịch tướng sĩ** — Tăng sát thương *Follow-up* và giữ *Sĩ khí* toàn đội hình khi địch đông hơn hoặc khi đang phản công. Thăng cấp: *Tiết chế Thống lĩnh* → *Quốc công Tiết chế*.
* **Trần Quang Khải** *(Tactician / Flanker — Thủy chiến & Chỉ huy)*: **Nhịp sóng phản công** — Tăng cơ động và sát thương trên sông/bến đò/bãi bồi; hỗ trợ đồng minh thoát hiểm hoặc đổi vị trí.
* **Phạm Ngũ Lão** *(Vanguard — Trường giáo & Thiết kỵ/Bộ binh)*: **Trượng phu chí lớn** — Không bị giảm sát thương khi $\text{HP} < 50\%$ và tăng *Hit* ở tuyến đầu.
* **Yết Kiêu** *(Flanker — Thủy binh & Thủy kích)*: **Ẩn mình dưới nước** — Di chuyển qua nước sâu/ngầm không chịu bất lợi thông thường, gây sát thương bất ngờ lên thuyền/đơn vị ven bờ.
* **Trần Khánh Dư** *(Flanker / Vanguard — Thủy quân & Phục kích)* *(Xoay tua cùng Yết Kiêu ở mặt trận sông nước)*: **Chờ thời xoay thế** — Tăng *Crit* và thu thêm tiếp tế/chiến lợi phẩm khi đánh úp sườn/hậu cần hoặc lật thế trận.
* **Trần Thủ Độ** *(Wall / Tactician — Kỷ cương & Trấn thủ)* *(Chỉ có mặt Giai đoạn 1)*: **Nền móng vương triều** — Tăng phòng thủ và ổn định *Sĩ khí* đồng minh khi giữ khu vực trọng yếu/hậu phương. Mất năm 1264, nên chỉ xuất hiện trong cuộc kháng chiến lần thứ nhất (1258) với câu nói “Đầu thần chưa rơi xuống đất, bệ hạ đừng lo”.
* **Trần Bình Trọng & Trần Nhật Duật** *(Vanguard / Support — Khí phách & Gắn kết vùng biên)* *(Trần Nhật Duật thay vai Trần Thủ Độ từ Giai đoạn 2)*: Tăng *Sĩ khí* khi đứng trước thế áp đảo (Trần Bình Trọng) hoặc tăng khả năng cơ động/liên kết ở vùng đồi núi/biên giới (Trần Nhật Duật).
* **Trục Support Phần IV:** *Quân sư ↔ Trần Quốc Tuấn*, *Trần Quốc Tuấn ↔ Phạm Ngũ Lão*, *Trần Quốc Tuấn ↔ Trần Quang Khải*, *Yết Kiêu ↔ Trần Khánh Dư*, *Trần Nhật Duật ↔ Trần Quang Khải*.
* **Ghi chú lịch sử Phần IV:** Phần này gộp ba cuộc kháng chiến chống Nguyên – Mông (1258, 1285, 1287–1288) thành một mạch truyện. Trần Thủ Độ mất năm 1264 nên không có mặt ở các trận năm 1285 và 1288. Yết Kiêu là gia nô của Hưng Đạo Vương, giữ thuyền ở Bãi Tân; tài lặn đục thuyền là truyền thuyết. Xem `docs/design/history-notes/part-4-tran.md`.

### 4.5. Phần V: Nhà Hồ

* **Hồ Quý Ly** *(Lord / Tactician — Kiếm & Cải cách)*: **Canh tân đúc thành** — Tăng phòng thủ cho đồng minh đứng trên ô công sự/thành đá và tối ưu quy đổi *Lương thảo/Vật liệu*.
* **Hồ Nguyên Trừng** *(Ranged / Siege — Pháo/Hỏa khí & Công binh)*: **Lửa thiêng thành đá** — Tăng sát thương tầm xa và phá công sự/đội hình tụ tập, đổi lại *Độ bền* vũ khí/thiết bị hao nhanh hơn nếu bắn liên tục.
* **Công binh trưởng / Tướng giữ thành Tây Đô** *(Wall — Công binh & Thủ thành)*: **Vững như đá Tây Đô** — Tăng phòng thủ và giảm sát thương cận chiến khi đứng trên tường/cổng/công sự đá.
* **Chỉ huy tiền tuyến biên ải** *(Wall / Vanguard — Trường giáo & Cầm cự)* *(Xoay tua cùng Công binh trưởng)*: **Giữ chốt đến hơi thở cuối** — Chống đẩy lùi và giữ *Sĩ khí* cá nhân khi đứng độc lập ở đèo núi/biên ải.
* **Hồ Hán Thương** *(Lord / Support — Chỉ huy & Gánh nặng kế tục)*: **Giữ nhịp giữa bão tố** — Tăng khả năng hồi phục/ổn định *Sĩ khí* cho các đơn vị xung quanh trong các màn phòng thủ/rút lui.
* **Quan văn / Cải cách viên** *(Support — Điều phối & Hậu cần)*: **Cân đong sổ sách** — Giảm hao hụt *Lương thảo* khi hành quân dài hoặc rút lui có tổ chức.
* **Tướng trấn giữ cửa ải / Thủy bộ** *(Ranged / Flanker — Phòng thủ & Phá vây)*: Hỗ trợ kiểm soát đường sông/đèo núi và xoay tua ở giai đoạn công phá/phá vây.
* **Trục Support Phần V:** *Quân sư ↔ Hồ Quý Ly*, *Hồ Quý Ly ↔ Hồ Nguyên Trừng*, *Hồ Nguyên Trừng ↔ Công binh trưởng*, *Hồ Quý Ly ↔ Hồ Hán Thương*, *Chỉ huy tiền tuyến ↔ Quan văn cải cách viên*.

### 4.6. Phần VI: Nhà Hậu Lê (Khởi nghĩa Lam Sơn)

* **Lê Lợi** *(Lord — Kiếm & Chỉ huy)*: **Ngọn cờ Lam Sơn** — Hạ địch hoặc chiếm mục tiêu tăng *Sĩ khí* cho đồng minh cấp thấp hơn trong phạm vi `2` ô; khi *Sĩ khí* toàn quân `< 30`, giảm một nửa mức sụt *Sĩ khí* trong lượt. Thăng cấp: *Bình Định Vương* → *Lê Thái Tổ*.
* **Nguyễn Trãi** *(Tactician / Support — Mưu lược & Tâm công)*: **Tâm công** — Thay vì tấn công, có thể *Chiêu dụ* một đơn vị/thành địch đứng kề: giảm *Sĩ khí* phe địch và có tỉ lệ khiến đơn vị thường rời trận; tăng *Hit* cho đồng minh lân cận và phát hiện phục kích trong phạm vi `3` ô.
* **Lê Lai** *(Wall / Vanguard — Giáo & Cận vệ)* *(Chỉ có mặt Chương 1–3)*: **Liều thân cứu chúa** — Tăng phòng thủ khi đứng kề **Lê Lợi**; có thể khoác *Hoàng bào* để thu hút toàn bộ đơn vị địch trong tầm nhắm vào mình.
* **Lê Sát** *(Vanguard — Đao & Xung kích)*: **Tiên phong Lam Sơn** — Tăng sát thương và *Move* ở lượt mở giao tranh; tăng *Crit* khi đánh địch ở đường mòn/địa hình thấp.
* **Đinh Lễ** *(Flanker — Kỵ & Tốc chiến)* *(Xoay tua cùng Lê Sát)*: **Đột kích đồng lầy** — Không chịu phạt di chuyển ở ruộng lầy/bãi lau, tăng sát thương khi đánh tạt sườn đội hình đang hành quân.
* **Lưu Nhân Chú** *(Wall — Trường giáo & Giữ ải)*: **Khóa chặt ải hẹp** — Chống đẩy lùi, tăng phòng thủ và phản đòn ở ô đèo/ải/đường hẹp.
* **Trần Nguyên Hãn** *(Siege / Ranged — Công thành & Thủy bộ)*: **Hạ thành không đổ máu** — Tăng sát thương lên công sự/tường thành; giảm tiêu hao *Độ bền* khi đánh công sự nếu đã có đồng minh vây kín cổng.
* **Nguyễn Chích** *(Tactician / Flanker — Trinh sát & Mở đường)* *(Xoay tua cùng Nguyễn Trãi ở giai đoạn 2)*: **Kế vào Nghệ An** — Tiết lộ một phần bản đồ bị sương mù che, giảm phạt *Lương thảo* khi hành quân đường dài.
* **Nghĩa sĩ Lam Sơn** *(Support / Flanker — Giáo nhẹ & Trinh sát)*: **Gốc rễ lòng dân** — Tăng thu thập *Lương thảo*/vật phẩm trên bản đồ và tăng *Sĩ khí* gần làng mạc/dân cư.
* **Trục Support Phần VI:** *Quân sư ↔ Lê Lợi*, *Lê Lợi ↔ Nguyễn Trãi*, *Lê Lợi ↔ Lê Lai*, *Lê Sát ↔ Lưu Nhân Chú*, *Trần Nguyên Hãn ↔ Nguyễn Trãi*, *Lê Lợi ↔ Nghĩa sĩ Lam Sơn*.

### 4.7. Phần VII: Nhà Tây Sơn

* **Nguyễn Huệ (Quang Trung)** *(Lord — Đao & Thần tốc)*: **Thần tốc** — Đồng minh bắt đầu lượt trong phạm vi `2` ô được `+1` *Move*; ở các màn hành quân, giảm tiêu hao *Lương thảo* theo chặng. Thăng cấp: *Long Nhương Tướng quân* → *Hoàng đế Quang Trung*.
* **Nguyễn Nhạc** *(Lord / Tactician — Chỉ huy & Mưu kế)* *(Chỉ có mặt Chương 1–8)*: **Kế cũi tù** — Có thể vào ô thành địch ở trạng thái “bị bắt”, mở cổng từ bên trong ở lượt quy định.
* **Nguyễn Lữ** *(Support — Hậu cần & Giữ đất)*: **Giữ hậu phương** — Tăng hồi phục và giảm sụt *Sĩ khí* cho đơn vị đứng trên ô làng/kho lương.
* **Ngô Thì Nhậm** *(Tactician — Mưu sĩ & Ngoại giao)*: **Kế lui giữ Tam Điệp** — Rút lui có tổ chức không làm giảm *Sĩ khí*; tăng *Avoid* cho đồng minh trên ô núi/đồn lũy.
* **Bùi Thị Xuân** *(Vanguard — Song kiếm & Tượng binh)*: **Nữ tướng phá trận** — Tăng sát thương và *Crit* khi tấn công đơn vị có *Sĩ khí* cao; điều khiển voi chiến phá công sự gỗ.
* **Võ Văn Dũng** *(Flanker — Kỵ & Đột kích)* *(Xoay tua cùng Bùi Thị Xuân)*: **Ngựa không nghỉ** — Sau khi tấn công vẫn có thể di chuyển nốt số ô còn lại (*Canto*).
* **Trần Quang Diệu** *(Wall / Siege — Trấn thủ & Công thành)*: **Thành đồng phía Nam** — Tăng phòng thủ khi giữ thành/cổng; tăng sát thương khi vây thành nhiều lượt liên tiếp.
* **Đô đốc Long** *(Flanker / Vanguard — Kỵ & Kỳ binh)*: **Kỳ binh Đống Đa** — Xuất hiện từ cạnh bản đồ ở lượt đã định, tăng sát thương khi đánh vào sườn/hậu doanh địch chưa bị phát hiện.
* **Thủy tướng Tây Sơn** *(Flanker / Ranged — Thủy chiến & Hỏa công)*: **Làm chủ luồng nước** — Tăng sát thương và *Hit* trên/gần mặt nước hoặc khi dùng hỏa công.
* **Trục Support Phần VII:** *Quân sư ↔ Nguyễn Huệ*, *Nguyễn Huệ ↔ Nguyễn Nhạc*, *Nguyễn Huệ ↔ Ngô Thì Nhậm*, *Bùi Thị Xuân ↔ Trần Quang Diệu*, *Nguyễn Huệ ↔ Bùi Thị Xuân*, *Võ Văn Dũng ↔ Thủy tướng Tây Sơn*.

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
* **Bối cảnh & Thời điểm:** Trên đường ra Bắc, **Đinh Công Trứ**, quyền thứ sử Hoan Châu và cũng là nha tướng cũ của Dương Đình Nghệ, đem quân hội với Ngô Quyền.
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
  * *Chính:* Hoàn tất việc dựng/kích hoạt các cụm cọc ngầm trọng yếu và bảo vệ lực lượng thi công.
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
  * *Nhân vật/Support:* **Ngô Xương Ngập** phải sống sót; **Dương Tam Kha** xuất hiện ở phe địch.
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
  * *Nhân vật/Support:* **Dương Cát Lợi** và **Đỗ Cảnh Thạc** chỉ rút lui khi HP về `0` (họ còn trở lại ở Chương 11). Mở *Support C/B* Phạm Lệnh Công ↔ Ngô Xương Ngập.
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
  * *Chính:* Giữ vòng vây `12` lượt mà không mất đơn vị chủ chốt, sau đó rút toàn quân về bến sông an toàn.
  * *Phụ:* Phá hủy `3` chốt nỏ trên vách đá trước khi rút.
  * *Nhân vật/Support:* **Đinh Bộ Lĩnh** không thể bị hạ (về `1` HP thì rút vào động). Mở *Support C/B* Ngô Xương Văn ↔ Ngô Xương Ngập và *Support B* Ngô Xương Văn ↔ Đỗ Cảnh Thạc.
  * *Thử thách:* Thắng với *Sĩ khí* `>= 70` và không mất đơn vị chủ chốt nào.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1–4 áp sát; Lượt 5 cảnh ngọn sào; Lượt 6–12 cầm cự trước tay nỏ và đợt đánh ra của quân Hoa Lư; Lượt 13 lệnh rút quân. Sau trận là đoạn kết kể năm 954 và 965.
* **Gợi ý xoay tua & Tài nguyên:** Màn này không thể “thắng” theo nghĩa hạ thành, vì sử chép hai vương rút về. Thử thách là rút quân gọn gàng.
* **Ghi chú hội thoại / Support:** Dư âm: quân sư ghi rằng đứa trẻ trên ngọn sào và người cha bắn tên ấy về sau sẽ dựng nên Đại Cồ Việt. Nối sang Phần II.

### 5.2. Phần II: Nhà Đinh – Tiền Lê (12 Chương)

#### Giai đoạn 1 — Tập trận cờ lau & Dẹp 12 sứ quân (Chương 1–4)

##### Chương 1: Cờ lau đầm lầy và lời thề thủ lĩnh trẻ
* **Bối cảnh & Thời điểm:** Thời niên thiếu của Đinh Bộ Lĩnh tại vùng đầm lầy, tập hợp các bạn trẻ lấy bông lau làm cờ tập trận.
* **Bản đồ & Cơ chế đặc thù:** Đầm lầy, cỏ lau, đường mòn đất và các gò nổi; địa hình lau/đầm giúp ẩn nấp/né tránh nhưng làm chậm di chuyển thông thường.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Đưa **Đinh Bộ Lĩnh** tới gò chỉ huy và đánh bại toán quân thử thách/quấy rối.
  * *Phụ:* Thu thập 2 cụm tiếp tế/vật phẩm giấu trong bãi lau.
  * *Nhân vật/Support:* Kích hoạt *Personal Trait* **Vạn thắng vương** của **Đinh Bộ Lĩnh** khi hạ địch.
  * *Thử thách:* Không để đơn vị đồng minh nào bị hạ gục.
* **Luồng sự kiện & Nhịp lượt:** Khởi đầu bằng đội hình trẻ trung, năng động; Lượt 4 địch tiến vào vùng đầm; phản công từ địa hình cao và chiếm gò.
* **Gợi ý xoay tua & Tài nguyên:** Ưu tiên đơn vị có khả năng đi đầm lầy/cơ động tốt; *Lương thảo* ở mức gọn nhẹ dễ quản lý.
* **Ghi chú hội thoại / Support:** Hội thoại mở đầu đầy sức trẻ, tinh thần nghĩa khí và khát vọng thống nhất.

##### Chương 2: Vượt vùng trũng & Thu phục hào kiệt địa phương
* **Bối cảnh & Thời điểm:** Hành quân qua các vùng đầm trũng, kết nối và thu phục các thủ lĩnh/lực lượng địa phương.
* **Bản đồ & Cơ chế đặc thù:** Đầm nước, đường đê hẹp, bến đò và các cụm trại nhỏ; nhấn mạnh di chuyển theo hàng dọc/đường đê và điều kiện chiêu mộ/hỗ trợ.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Chiếm giữ bến đò/trại chính và đánh bại chỉ huy canh giữ khu vực.
  * *Phụ:* Bảo vệ nhóm sứ giả/đồng minh hỗ trợ tới điểm gặp mặt an toàn.
  * *Nhân vật/Support:* Cho **Trần Lãm** đứng gần **Đinh Bộ Lĩnh** hoặc hỗ trợ đồng minh ít nhất 2 lần.
  * *Thử thách:* Hoàn thành mà không mất đơn vị hỗ trợ nào.
* **Luồng sự kiện & Nhịp lượt:** Vượt đường đê ở nửa đầu màn; giữa trận xuất hiện toán quân chặn đường; hoàn tất kết nối lực lượng và chiếm mục tiêu.
* **Gợi ý xoay tua & Tài nguyên:** Dùng **Trần Lãm** để giữ *Sĩ khí* và hỗ trợ đồng đội; chú ý không kẹt quân trên đường đê hẹp.
* **Ghi chú hội thoại / Support:** Thể hiện sự nâng đỡ, chí tình và tầm nhìn gắn kết các lực lượng địa phương.

##### Chương 3: Phá vỡ thế cát cứ — Trận đánh phân định vùng đất
* **Bối cảnh & Thời điểm:** Đụng độ trực diện với một thế lực sứ quân lớn để phá vỡ thế chia cắt khu vực.
* **Bản đồ & Cơ chế đặc thù:** Đồng bằng, đồi thấp, hào lũy và các điểm chốt; khắc chế binh chủng rõ nét giữa giáo/thương, kỵ/xung kích và đao/phủ việt.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Hạ thủ lĩnh sứ quân và chiếm giữ chốt chỉ huy của địch.
  * *Phụ:* Phá hủy kho lương/trạm tiếp tế của sứ quân ở cánh phụ.
  * *Nhân vật/Support:* Cho **Phạm Hạp** (hoặc **Nguyễn Bặc**) đứng giữ chốt phòng thủ ít nhất 2 lượt.
  * *Thử thách:* Thắng trong `<= 10` lượt.
* **Luồng sự kiện & Nhịp lượt:** Giao tranh mở màn ở khu vực lũy đất; Lượt 5 sứ quân tung lực lượng phản công; phá vỡ đội hình và hạ thủ lĩnh.
* **Gợi ý xoay tua & Tài nguyên:** Xoay tua hợp lý giữa **Phạm Hạp** (chịu đòn thuần túy) và **Nguyễn Bặc** (giữ kỷ cương/tinh thần).
* **Ghi chú hội thoại / Support:** Làm rõ sự đối lập giữa tham vọng cát cứ đơn lẻ và khát vọng thống nhất rộng lớn.

##### Chương 4: Thống nhất giang sơn — Kết thúc thời kỳ sứ quân
* **Bối cảnh & Thời điểm:** Trận đánh then chốt khép lại thời kỳ 12 sứ quân, đặt nền móng cho quốc gia thống nhất.
* **Bản đồ & Cơ chế đặc thù:** Bản đồ rộng gồm vùng đầm/sông, đường đê và căn cứ chính của sứ quân cuối cùng; yêu cầu điều phối cả mũi công chính lẫn mũi đánh chặn.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Đánh bại thủ lĩnh cuối cùng và làm tan rã lực lượng kháng cự chủ lực.
  * *Phụ:* Giải cứu toàn bộ dân binh/tù binh bị giam giữ quanh căn cứ.
  * *Nhân vật/Support:* Đạt bậc *Support* C hoặc B giữa **Đinh Bộ Lĩnh** và **Lê Hoàn**.
  * *Thử thách:* Giữ *Sĩ khí* toàn quân `>= 75`.
* **Luồng sự kiện & Nhịp lượt:** Giai đoạn 1 vượt tuyến phòng thủ ngoài; Giai đoạn 2 đối phó đợt phản kích của địch; Giai đoạn 3 hạ thủ lĩnh và khép lại Giai đoạn 1.
* **Gợi ý xoay tua & Tài nguyên:** Tận dụng khả năng phối hợp của **Đinh Bộ Lĩnh** và **Lê Hoàn** để dứt điểm các chốt cứng.
* **Ghi chú hội thoại / Support:** Khoảnh khắc chuyển giao từ "dẹp loạn" sang "dựng nước" với nhiều kỳ vọng và trách nhiệm mới.

#### Giai đoạn 2 — Dựng Đại Cồ Việt & Biến cố Hoa Lư (Chương 5–8)

##### Chương 5: Lập nước ở Hoa Lư — Núi đá vôi và thế thủ hiểm trở
* **Bối cảnh & Thời điểm:** Xây dựng kinh đô/căn cứ tại Hoa Lư với địa hình núi đá vôi và thung lũng tự nhiên.
* **Bản đồ & Cơ chế đặc thù:** Núi đá vôi, vách đá, khe hẹp và vùng trũng bao quanh; địa hình đá vôi tạo điểm thủ tự nhiên rất cao nhưng hạn chế lối đi rộng.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Giữ vững các cửa ngõ vào Hoa Lư và đánh bại lực lượng xâm nhập/quấy rối.
  * *Phụ:* Bảo vệ nguyên vẹn các chốt canh gác trên vách đá/đường hẹp.
  * *Nhân vật/Support:* Cho **Phạm Hạp** đứng trên ô địa hình đá vôi/chốt thủ khi giao tranh.
  * *Thử thách:* Không để địch chiếm bất kỳ chốt cửa ngõ nào trong suốt trận.
* **Luồng sự kiện & Nhịp lượt:** Địch tìm cách len lỏi qua các khe núi/đường trũng; giữa trận xuất hiện cánh quân đánh thẳng vào cửa chính; giữ vững thế trận đến khi đẩy lùi.
* **Gợi ý xoay tua & Tài nguyên:** Dùng đơn vị tầm xa/cung nỏ kiểm soát lối hẹp và đặt *Wall* chặn cửa.
* **Ghi chú hội thoại / Support:** Nhấn mạnh vẻ hiểm trở, vững chãi của Hoa Lư và tinh thần tự cường của triều đại mới.

##### Chương 6: Bến sông và đường giao thương vùng đầm trũng
* **Bối cảnh & Thời điểm:** Bảo vệ tuyến giao thông – tiếp tế trên sông và vùng đầm trũng nối liền Hoa Lư với các vùng lân cận.
* **Bản đồ & Cơ chế đặc thù:** Dòng sông, bến thuyền, bãi bồi và đường đê; *Lương thảo* và tuyến tiếp tế là trọng tâm, kết hợp thủy quân/thuyền nhẹ và bộ binh ven bờ.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Đưa đoàn thuyền/xe tiếp tế về bến an toàn và hạ chỉ huy phục kích.
  * *Phụ:* Thu thập thêm 2 gói tiếp tế từ các bến phụ trước khi địch phong tỏa.
  * *Nhân vật/Support:* Cho **Lê Hoàn** tham gia bảo vệ hoặc đánh chặn gần khu vực bến sông.
  * *Thử thách:* Không để mất bất kỳ thuyền/đơn vị chở tiếp tế nào.
* **Luồng sự kiện & Nhịp lượt:** Đoàn tiếp tế khởi hành từ đầu trận; Lượt 4 địch phục kích tại khúc sông hẹp; bảo vệ an toàn tới bến đích.
* **Gợi ý xoay tua & Tài nguyên:** Quản lý chặt *Lương thảo* và bố trí đội hình hộ tống cả sườn bộ lẫn sườn sông.
* **Ghi chú hội thoại / Support:** Cho thấy sự thực tế và sắc sảo của **Lê Hoàn** trong việc giữ mạch sống hậu cần cho quốc gia.

##### Chương 7: Biến cố cung đình & Thử thách lòng trung tín
* **Bối cảnh & Thời điểm:** Mùa đông năm 979, Chi hậu nội nhân Đỗ Thích giết Đinh Tiên Hoàng và Nam Việt Vương Đinh Liễn trong cung; Nguyễn Bặc lùng bắt được hung thủ. Nguyễn Bặc, Đinh Điền cùng Thập đạo tướng quân Lê Hoàn rước Vệ Vương Đinh Toàn (6 tuổi) lên ngôi.
* **Bản đồ & Cơ chế đặc thù:** Không gian hẹp trong cung thành/hành lang, cổng ra vào và các chốt gác; *Sĩ khí* biến động mạnh theo từng diễn biến nội bộ.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Kiểm soát các chốt trọng yếu và bảo vệ mục tiêu/nhân vật cốt lõi an toàn.
  * *Phụ:* Không hạ gục một số nhân vật nhất định bằng đòn chí mạng để giữ cơ hội mở khóa hội thoại/sự kiện riêng.
  * *Nhân vật/Support:* Kích hoạt hội thoại giữa **Nguyễn Bặc** và **Phạm Hạp** (hoặc **Dương Vân Nga**).
  * *Thử thách:* Giữ *Sĩ khí* không rơi xuống mức cảnh báo nguy hiểm.
* **Luồng sự kiện & Nhịp lượt:** Biến cố nổ ra bất ngờ ở nửa đầu màn; giữa trận lực lượng chia hai hướng tranh giành chốt; xử lý khéo léo để giữ ổn định.
* **Gợi ý xoay tua & Tài nguyên:** Dùng **Dương Vân Nga** để giảm sụt *Sĩ khí* khi có tổn thất hoặc biến cố xảy ra.
* **Ghi chú hội thoại / Support:** Điểm nhấn tâm lý sâu sắc nhất của giai đoạn Hoa Lư, phản ánh sự giằng co giữa phép tắc, tình nghĩa và biến cố.

##### Chương 8: Gánh nặng vương quyền trước cơn gió đổi chiều
* **Bối cảnh & Thời điểm:** Lê Hoàn nhiếp chính, xưng Phó Vương. Nguyễn Bặc, Đinh Điền, Phạm Hạp ngờ Hoàn mưu đoạt ngôi, dấy binh thủy bộ đánh về kinh. Lê Hoàn đánh bại ở Ái Châu, rồi nhân chiều gió phóng lửa đốt thuyền chiến; Đinh Điền tử trận, Nguyễn Bặc bị bắt, Phạm Hạp chạy về Bắc Giang và bị bắt sống.
* **Bản đồ & Cơ chế đặc thù:** Khu vực thành lũy, cổng ra vào, đường đê và các chốt canh; kết hợp phòng thủ mục tiêu và xử lý các mũi quấy rối.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Giữ vững khu vực trung tâm và đánh bật lực lượng gây rối/tấn công.
  * *Phụ:* Thu thập tài liệu/vật phẩm ở chốt sườn trước khi hết lượt.
  * *Nhân vật/Support:* Mở hội thoại cuối giữa **Nguyễn Bặc** và **Phạm Hạp** trước trận; hai người là tướng địch trong chương này. **Dương Vân Nga** đứng gần khu vực trung tâm để giữ *Sĩ khí*.
  * *Thử thách:* Hoàn thành mà không có đơn vị chủ chốt nào gục ngã.
* **Luồng sự kiện & Nhịp lượt:** Thế trận căng thẳng từ đầu; Lượt 5 xuất hiện áp lực mới từ bên ngoài; giữ vững kỷ cương và khép lại Giai đoạn 2.
* **Gợi ý xoay tua & Tài nguyên:** Cân bằng giữa thủ chốt và dự trữ *Lương thảo / Độ bền vũ khí* cho chiến dịch lớn tiếp theo.
* **Ghi chú hội thoại / Support:** Làm nổi bật gánh nặng của những người phải gánh vác vận mệnh đất nước lúc thời cuộc đổi chiều.

#### Giai đoạn 3 — Thập đạo tướng quân & Phá Tống bình Chiêm (Chương 9–12)

##### Chương 9: Ngôi báu trong cơn bão & Lệnh xuất quân bảo vệ non sông
* **Bối cảnh & Thời điểm:** Năm 980, nhà Tống chuẩn bị xâm lược. Khi bàn kế xuất quân, đại tướng **Phạm Cự Lạng** cùng các tướng mặc áo trận vào nội phủ, xin tôn Thập đạo tướng quân làm Thiên tử; Thái hậu **Dương Vân Nga** lấy áo long cổn khoác lên người **Lê Hoàn**.
* **Bản đồ & Cơ chế đặc thù:** Khu vực tập kết quân, đường hành quân, bến vượt và các trạm hiệu lệnh; tập trung nâng *Sĩ khí*, rà soát *Lương thảo* và triển khai đội hình xuất trận.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Hoàn tất việc tập kết lực lượng tại các điểm xuất phát và đánh bại toán quân tiền tiêu quấy phá.
  * *Phụ:* Thu gom toàn bộ lương thảo/binh khí dự trữ tại các trạm hậu cần.
  * *Nhân vật/Support:* Kích hoạt *Personal Trait* **Thập đạo gánh sơn hà** của **Lê Hoàn** khi *Lương thảo* hoặc *Sĩ khí* ở ngưỡng quy định.
  * *Thử thách:* Đưa *Sĩ khí* toàn quân lên `>= 75` trước khi kết thúc màn.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1–3 tổ chức đội hình và đẩy lùi toán quấy rối; Lượt 4–6 mở đường hành quân chính; hoàn tất lệnh xuất quân.
* **Gợi ý xoay tua & Tài nguyên:** Sắp xếp lại đội hình chính – dự bị cho chặng kháng chiến; kiểm tra *Độ bền vũ khí* toàn đội.
* **Ghi chú hội thoại / Support:** Hội thoại giữa **Lê Hoàn** và **Phạm Cự Lạng** về nghĩa vụ bảo vệ đất nước khi vận nước lâm nguy.

##### Chương 10: Chặn địch nơi cửa ngõ & Giữ vững tuyến phòng thủ
* **Bối cảnh & Thời điểm:** Quân xâm lược tiến vào cửa ngõ phía Bắc; lực lượng phòng thủ lập tuyến chặn đánh.
* **Bản đồ & Cơ chế đặc thù:** Đèo núi, đường hẹp, trạm gác và các điểm phục kích; địch đông quân, đòi hỏi tận dụng địa hình hẹp, khắc chế binh chủng và kiểm soát *Lương thảo*.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Giữ vững các chốt cửa ngõ trong số lượt quy định hoặc đẩy lùi mũi tiến công chủ lực.
  * *Phụ:* Hạ phó tướng chỉ huy cánh tiên phong của địch.
  * *Nhân vật/Support:* Cho **Phạm Cự Lạng** đứng chặn tại điểm hẹp then chốt.
  * *Thử thách:* Giữ nguyên toàn bộ chốt cửa ngõ không bị thất thủ.
* **Luồng sự kiện & Nhịp lượt:** Đợt tiến công đầu tiên ở Lượt 1–3; Lượt 4–5 địch dồn lực vào cửa ngõ chính; phản công bẻ gãy mũi tiến quân.
* **Gợi ý xoay tua & Tài nguyên:** Kết hợp *Wall* giữ cửa và *Ranged* tấn công an toàn từ phía sau.
* **Ghi chú hội thoại / Support:** Thể hiện sự kiên cường của lớp tướng lĩnh nơi tuyến đầu biên ải.

##### Chương 11: Bạch Đằng nổi sóng lần nữa — Phá thủy quân xâm lược
* **Bối cảnh & Thời điểm:** Mùa xuân năm 981, quân Tống chia đường thủy bộ: Hầu Nhân Bảo qua Lạng Sơn, Lưu Trừng theo sông Bạch Đằng. Lê Hoàn tự làm tướng, cho đóng cọc ngăn sông, sai quân trá hàng dụ Hầu Nhân Bảo rồi chém; quân thủy Tống thua, cánh bộ rút chạy.
* **Bản đồ & Cơ chế đặc thù:** Lòng sông, bãi bồi, cọc ngầm và luồng nước thay đổi theo lượt; kết hợp thuyền nhẹ/thủy kích, bẫy cọc và hỏa công/tầm xa.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Đánh bại thủy tướng chỉ huy của địch và phá vỡ đội hình thuyền chiến chủ lực.
  * *Phụ:* Làm hư hại/đánh chìm ít nhất 3 chiến thuyền/thuyền tiếp tế của địch.
  * *Nhân vật/Support:* Cho **Lê Hoàn** phối hợp cùng lực lượng thủy quân/cơ động đánh vào mục tiêu chủ chốt.
  * *Thử thách:* Hoàn thành mà không mất đơn vị thuyền đồng minh nào.
* **Luồng sự kiện & Nhịp lượt:** Địch tiến vào luồng sông ở đầu trận; giữa trận kích hoạt bẫy/đổi thế trận đẩy địch vào thế bị động; dứt điểm chủ tướng.
* **Gợi ý xoay tua & Tài nguyên:** Theo dõi sát lượng *Lương thảo* và độ bền vũ khí của các đơn vị đánh xa/thủy quân.
* **Ghi chú hội thoại / Support:** Gợi nhắc hào khí sông nước Bạch Đằng trong một bối cảnh lịch sử mới đầy quyết liệt.

##### Chương 12: Giữ vững bờ cõi Đại Cồ Việt — Khép lại thời Đinh – Lê
* **Bối cảnh & Thời điểm:** Năm 982, Lê Hoàn thân chinh đánh Chiêm Thành (vì sứ giả bị bắt giữ), chém vua Chiêm tại trận, khép lại thời Đinh – Tiền Lê bằng thế nước vững vàng.
* **Bản đồ & Cơ chế đặc thù:** Bản đồ tổng hợp gồm sông/bến, đường đê/đồi thấp và cứ điểm phòng thủ; kiểm tra toàn diện *Sĩ khí*, *Lương thảo*, *Độ bền vũ khí* và khả năng điều binh.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Đánh bại thủ lĩnh cánh quân đối địch cuối cùng và giữ vững toàn bộ chốt trọng yếu.
  * *Phụ:* Thu gom toàn bộ chiến lợi phẩm/tiếp tế còn lại trên bản đồ.
  * *Nhân vật/Support:* Đạt ít nhất một liên kết *Support* cấp B/A hoặc giữ toàn bộ nhân vật chủ chốt sống sót.
  * *Thử thách:* Thắng với *Sĩ khí* `>= 75` và không mất đơn vị chủ chốt nào.
* **Luồng sự kiện & Nhịp lượt:** Giai đoạn 1 phá tuyến phòng thủ của địch; Giai đoạn 2 ứng phó đợt phản kích cuối; Giai đoạn 3 hạ thủ lĩnh và khép lại Phần II.
* **Gợi ý xoay tua & Tài nguyên:** Tận dụng tối đa các đơn vị đã thăng cấp và xoay tua hợp lý giữa các mũi công – thủ.
* **Ghi chú hội thoại / Support:** Khép lại Phần II bằng hình ảnh Đại Cồ Việt vững vàng sau nhiều biến cố và thử thách lớn.

### 5.3. Phần III: Nhà Lý (12 Chương)

#### Giai đoạn 1 — Dời đô Thăng Long & Củng cố nội trị (Chương 1–4)

##### Chương 1: Chiếu dời đô & Hành trình mở mang vùng đất mới
* **Bối cảnh & Thời điểm:** Quyết định dời đô về vùng đất trung tâm (Thăng Long), mở đầu chặng đường xây dựng vương triều mới.
* **Bản đồ & Cơ chế đặc thù:** Đồng bằng, sông ngòi, bãi bồi và đường hành quân; nhấn mạnh bảo vệ đoàn hành quân/khảo sát, giữ *Sĩ khí* và quản lý *Lương thảo* khi di chuyển xa.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Đưa **Lý Công Uẩn** và đoàn dẫn đường tới khu vực trung tâm an toàn, đẩy lùi toán quấy rối.
  * *Phụ:* Khảo sát/chiếm giữ 2 điểm địa thế trọng yếu dọc đường hành quân.
  * *Nhân vật/Support:* Cho **Đào Cam Mộc** đứng gần **Lý Công Uẩn** ít nhất 2 lượt.
  * *Thử thách:* Hoàn thành trong `<= 9` lượt và giữ *Sĩ khí* `>= 70`.
* **Luồng sự kiện & Nhịp lượt:** Hành quân qua vùng ven sông ở nửa đầu màn; Lượt 4 xuất hiện nhóm cản trở/quấy rối; hoàn tất tiến vào vùng trung tâm.
* **Gợi ý xoay tua & Tài nguyên:** Ưu tiên đơn vị cơ động và hỗ trợ; giữ *Lương thảo* dư dả cho chặng xây dựng.
* **Ghi chú hội thoại / Support:** Thể hiện tầm nhìn xa rộng và sự đồng thuận chiến lược giữa **Lý Công Uẩn** và **Đào Cam Mộc**.

##### Chương 2: Dựng thành Thăng Long — Quy hoạch và giữ yên bờ cõi
* **Bối cảnh & Thời điểm:** Bắt tay xây dựng và củng cố kinh thành Thăng Long, vừa kiến thiết vừa giữ an ninh vùng xung quanh.
* **Bản đồ & Cơ chế đặc thù:** Khu vực xây thành, hào nước, cổng thành và các chốt canh gác; kết hợp bảo vệ công trình/chốt xây dựng và đẩy lùi lực lượng phá hoại.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Bảo vệ toàn bộ chốt xây dựng/cổng thành trọng yếu và đánh bại toán quân tập kích.
  * *Phụ:* Thu thập đủ vật liệu/tiếp tế ở các khu vực phụ cận.
  * *Nhân vật/Support:* Kích hoạt *Personal Trait* **Chiếu dời đô** của **Lý Công Uẩn** trên ô chốt chiến lược.
  * *Thử thách:* Không để chốt xây dựng nào bị phá hủy.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1–3 củng cố các chốt và đẩy lùi toán quấy rối đầu tiên; Lượt 4–6 đối phó đợt tập kích thứ hai; hoàn tất phòng thủ khu vực.
* **Gợi ý xoay tua & Tài nguyên:** Dùng *Wall* giữ chốt và *Support* hồi phục/ổn định tinh thần đội hình.
* **Ghi chú hội thoại / Support:** Làm rõ ý nghĩa của việc chọn vùng đất "rồng cuộn hổ ngồi" làm trung tâm lâu dài.

##### Chương 3: Trấn an vùng biên & Lập lại trật tự các lộ
* **Bối cảnh & Thời điểm:** Triển khai lực lượng đi trấn an các vùng biên và lập lại trật tự hành chính – quân sự ở các lộ.
* **Bản đồ & Cơ chế đặc thù:** Trung du, đường đèo thấp, làng mạc và các trạm kiểm soát; chú trọng chia quân xử lý mục tiêu phụ và giữ *Sĩ khí* dân cư/đồng minh.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Chiếm giữ trạm kiểm soát chính và hạ chỉ huy gây bất ổn khu vực.
  * *Phụ:* Giải cứu/bảo vệ các điểm dân cư khỏi bị quấy nhiễu.
  * *Nhân vật/Support:* Cho **Lê Phụng Hiểu** hạ gục chỉ huy hoặc đơn vị phòng thủ cao.
  * *Thử thách:* Hoàn thành mà không làm giảm *Sĩ khí* của bất kỳ điểm dân cư/đồng minh nào.
* **Luồng sự kiện & Nhịp lượt:** Chia lực lượng kiểm soát hai hướng; Lượt 5 địch tập trung phòng thủ tại trạm chính; chọc thủng và lập lại trật tự.
* **Gợi ý xoay tua & Tài nguyên:** Tận dụng **Lê Phụng Hiểu** để phá các mục tiêu có chỉ số thủ cao.
* **Ghi chú hội thoại / Support:** Khắc họa tinh thần kỷ cương đi đôi với sự khoan dung, ổn định lòng dân.

##### Chương 4: Quân đội chính quy và những bước chuẩn bị dài hơi
* **Bối cảnh & Thời điểm:** Củng cố tổ chức quân đội, rèn luyện binh chủng và chuẩn bị thế trận dài hơi cho việc giữ nước.
* **Bản đồ & Cơ chế đặc thù:** Khu vực thao trường/căn cứ có nhiều loại địa hình (đồng bằng, đồi, hào nước, bến sông); thử nghiệm phối hợp binh chủng, *Follow-up* và quản lý *Độ bền vũ khí*.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Vượt qua bài diễn tập/thử thách chiến thuật và đánh bại lực lượng đối kháng/quấy rối.
  * *Phụ:* Thực hiện thành công các đòn khắc chế binh chủng hoặc *Follow-up* theo yêu cầu màn chơi.
  * *Nhân vật/Support:* Nâng bậc *Support* cho ít nhất 1 cặp nhân vật trong đội hình.
  * *Thử thách:* Hoàn thành với *Sĩ khí* `>= 80` và *Độ bền vũ khí* đồng đều.
* **Luồng sự kiện & Nhịp lượt:** Chia làm các đợt thử thách theo từng loại địa hình/binh chủng; khép lại Giai đoạn 1 với đội hình sẵn sàng cho biến cố biên cương.
* **Gợi ý xoay tua & Tài nguyên:** Dịp tốt để kiểm tra cách vận hành *Prep Phase* và xoay tua các nhân vật chủ chốt.
* **Ghi chú hội thoại / Support:** Tổng kết chặng đầu dựng nền móng và mở ra những dự cảm về sóng gió biên thùy.

#### Giai đoạn 2 — Thế thủ biên cương & Đòn đánh phủ đầu (Chương 5–8)

##### Chương 5: Mây đen nơi biên ải & Cảnh báo từ tuyến tiền tiêu
* **Bối cảnh & Thời điểm:** Tin tức bất ổn và nguy cơ xâm lược dồn về biên giới phía Bắc; tuyến tiền tiêu phát cảnh báo.
* **Bản đồ & Cơ chế đặc thù:** Đèo núi, rừng thưa, trạm báo hiệu và đường hành quân; nhấn mạnh bảo vệ trạm báo hiệu, tầm nhìn/trinh sát và quản lý *Lương thảo*.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Bảo vệ các trạm báo hiệu tiền tiêu và đưa tin cấp báo về hậu phương/chỉ huy an toàn.
  * *Phụ:* Đẩy lùi toán quân trinh sát/tiên phong của địch trước khi chúng kịp cắt đường.
  * *Nhân vật/Support:* Cho **Tông Đản** cơ động chặn đầu hoặc trinh sát khu vực biên ải.
  * *Thử thách:* Giữ nguyên toàn bộ trạm báo hiệu cho tới khi hoàn thành mục tiêu.
* **Luồng sự kiện & Nhịp lượt:** Địch tấn công bất ngờ vào trạm tiền tiêu ở đầu trận; giữa trận mở đường đưa tin cấp báo; hoàn tất chuyển tin và giữ chốt.
* **Gợi ý xoay tua & Tài nguyên:** Dùng đơn vị có *Move* cao và khả năng trinh sát/đánh nhanh.
* **Ghi chú hội thoại / Support:** Làm nổi bật sự cảnh giác, dũng cảm của lực lượng biên cương trước cơn bão lớn.

##### Chương 6: Tiên phát chế nhân — Vượt biển/đường bộ đánh phủ đầu
* **Bối cảnh & Thời điểm:** Thực hiện chủ trương đánh phủ đầu chủ động để phá vỡ thế chuẩn bị của đối phương.
* **Bản đồ & Cơ chế đặc thù:** Vùng ven biển/cửa sông hoặc đường hành quân xa có bến đỗ và căn cứ tiền phương; nhấn mạnh tốc độ ra đòn đầu tiên, *Lương thảo* hành quân xa và cơ động thủy/bộ.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Đánh chiếm/phá hủy căn cứ tiền phương của địch và hạ chỉ huy trấn giữ.
  * *Phụ:* Phá hủy kho tiếp tế/thuyền vận chuyển của địch để làm suy yếu sức tiến công của chúng.
  * *Nhân vật/Support:* Kích hoạt *Personal Trait* **Tiên phát chế nhân** của **Lý Thường Kiệt** khi chủ động tấn công.
  * *Thử thách:* Hoàn thành trong `<= 9` lượt.
* **Luồng sự kiện & Nhịp lượt:** Đột kích bất ngờ vào căn cứ tiền phương ở đầu trận; giữa trận địch điều viện quân từ hướng phụ; dứt điểm mục tiêu trước khi địch kịp củng cố.
* **Gợi ý xoay tua & Tài nguyên:** Kết hợp **Lý Thường Kiệt** (đánh phủ đầu chủ động) và **Tông Đản** (càn quét mục tiêu suy yếu).
* **Ghi chú hội thoại / Support:** Thể hiện tư duy quân sự chủ động, táo bạo nhưng tính toán kỹ lưỡng của **Lý Thường Kiệt**.

##### Chương 7: Hạ căn cứ tiền phương & Cắt đứt nguồn tiếp tế địch
* **Bối cảnh & Thời điểm:** Năm 1075, Lý Thường Kiệt đánh châu Khâm, châu Liêm; Tông Đản vây châu Ung, Lý Thường Kiệt chém Đô giám Trương Thủ Tiết ở ải Côn Lôn. Tri châu Tô Giám cố thủ hơn 40 ngày, quân ta chồng bao đất trèo lên mới hạ được thành.
* **Bản đồ & Cơ chế đặc thù:** Khu vực căn cứ, đường tiếp tế, bến sông/đèo hẹp và các tháp canh; tập trung cắt đường tiếp tế, giảm *Lương thảo / Sĩ khí* của địch.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Hạ chỉ huy căn cứ tiền phương và chiếm giữ chốt kiểm soát đường tiếp tế.
  * *Phụ:* Phá hủy toàn bộ các kho tiếp tế/điểm tập kết phụ trên bản đồ.
  * *Nhân vật/Support:* Cho **Tông Đản** hạ các đơn vị địch đang ở trạng thái *Sĩ khí* thấp hoặc trúng đòn tầm xa.
  * *Thử thách:* Không để bất kỳ đoàn tiếp tế nào của địch thoát khỏi bản đồ.
* **Luồng sự kiện & Nhịp lượt:** Tấn công hai mũi: một mũi đánh căn cứ, một mũi khóa đường tiếp tế; Lượt 5 địch phản công giải cứu kho; dứt điểm mục tiêu.
* **Gợi ý xoay tua & Tài nguyên:** Chú ý *Độ bền vũ khí* khi đánh liên tục nhiều mục tiêu phòng thủ/kho chứa.
* **Ghi chú hội thoại / Support:** Tăng sự ăn ý giữa bộ chỉ huy và các cánh quân xung kích.

##### Chương 8: Rút quân có tính toán & Chuyển sang thế thủ vững chắc
* **Bối cảnh & Thời điểm:** Sau khi hoàn thành mục tiêu đánh phủ đầu, quân ta rút về các tuyến phòng thủ chủ lực một cách có trật tự để chuẩn bị thế thủ dài hơi.
* **Bản đồ & Cơ chế đặc thù:** Đường hành quân trở về, bến sông/cầu qua sông và tuyến phòng thủ sau; nhấn mạnh rút lui có tổ chức, bảo toàn *Lương thảo* và giữ *Sĩ khí* không bị giảm khi chuyển trạng thái.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Đưa toàn bộ lực lượng chủ chốt rút về tuyến phòng thủ sau an toàn và đẩy lùi lực lượng bám đuổi.
  * *Phụ:* Không để mất đơn vị nào ở cánh khóa đuôi.
  * *Nhân vật/Support:* Cho **Ỷ Lan** hỗ trợ ổn định *Lương thảo* hoặc *Sĩ khí* trong quá trình rút quân.
  * *Thử thách:* Rút lui thành công mà không để *Sĩ khí* tụt xuống dưới `65`.
* **Luồng sự kiện & Nhịp lượt:** Mở màn bằng hiệu lệnh rút quân có kỷ luật; giữa trận địch tổ chức truy kích qua bến/đường hẹp; khóa đuôi gọn gàng và thiết lập tuyến thủ.
* **Gợi ý xoay tua & Tài nguyên:** Giữ *Lương thảo* và *Độ bền vũ khí* cho trận phòng thủ lớn tiếp theo.
* **Ghi chú hội thoại / Support:** Khắc họa sự điềm tĩnh, kỷ luật và phối hợp nhịp nhàng giữa tiền tuyến và hậu phương (**Ỷ Lan**).

#### Giai đoạn 3 — Giữ vững bờ cõi & Bản hùng ca Đại Việt (Chương 9–12)

##### Chương 9: Phòng tuyến sông Như Nguyệt — Trận địa giữ đất
* **Bối cảnh & Thời điểm:** Quân Tống do Quách Quỳ, Triệu Tiết chỉ huy, hợp với Chiêm Thành và Chân Lạp tràn sang (Toàn thư chép năm Bính Thìn, nay thường ghi 1077). Lý Thường Kiệt dựng chiến lũy dọc sông Như Nguyệt để chặn.
* **Bản đồ & Cơ chế đặc thù:** Dòng sông rộng, bờ bắc – bờ nam, bến vượt và các điểm phòng thủ ven sông; nhấn mạnh giữ bờ, kiểm soát điểm vượt sông và tận dụng địa hình/hiệu ứng tinh thần.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Giữ vững các chốt phòng thủ trọng yếu bên bờ sông trong số lượt quy định và đẩy lùi các đợt vượt sông.
  * *Phụ:* Phá hủy cầu phao/thuyền vượt sông của địch trước khi chúng đổ bộ đông đảo.
  * *Nhân vật/Support:* Cho **Lý Thường Kiệt** đứng chỉ huy tại khu vực chốt trọng yếu ven sông.
  * *Thử thách:* Không để quá 2 đơn vị địch vượt sang bờ nam thành công.
* **Luồng sự kiện & Nhịp lượt:** Địch thăm dò và tìm cách vượt sông ở Lượt 1–3; Lượt 4–6 mở đợt vượt sông quy mô lớn; giữ vững phòng tuyến và chuẩn bị phản công.
* **Gợi ý xoay tua & Tài nguyên:** Bố trí đơn vị tầm xa/cung nỏ kiểm soát mặt nước và *Wall* giữ các điểm đổ bộ.
* **Ghi chú hội thoại / Support:** Điểm nhấn khí phách giữ nước của thời Lý, làm nổi bật ý chí kiên định của quân dân.

##### Chương 10: Phản công trên bờ nam & Bẻ gãy mũi tiến công chủ lực
* **Bối cảnh & Thời điểm:** Chuyển từ thế giữ sông sang phản công quyết liệt, bẻ gãy mũi tiến công chủ lực của đối phương.
* **Bản đồ & Cơ chế đặc thù:** Sông, bến vượt, bãi bồi và khu vực doanh trại địch; kết hợp vượt sông phản công, đánh tạt sườn và dồn sát thương vào cánh chủ lực.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Hạ tướng chỉ huy mũi tiến công chủ lực của địch và chiếm giữ doanh trại tiền phương của chúng.
  * *Phụ:* Giải cứu/bảo vệ lực lượng đồng minh đang giằng co ở khu vực sườn.
  * *Nhân vật/Support:* Kích hoạt liên kết *Support* cấp B/A giữa **Lý Thường Kiệt** và **Tông Đản** (hoặc **Lê Phụng Hiểu**).
  * *Thử thách:* Hoàn thành trong `<= 10` lượt.
* **Luồng sự kiện & Nhịp lượt:** Mở màn bằng đợt phản công qua bến; giữa trận địch dồn lực phản kích vào mũi tiên phong; phá vỡ đội hình và hạ chủ tướng cánh quân.
* **Gợi ý xoay tua & Tài nguyên:** Dùng đơn vị có sát thương cao và *Follow-up* để bẻ gãy nhanh các cụm phòng thủ của địch.
* **Ghi chú hội thoại / Support:** Thể hiện sự bùng nổ phối hợp giữa chiến lược sắc bén và sức càn quét dũng mãnh.

##### Chương 11: Bình định biên cương & Giữ yên vùng ven biển/đảo
* **Bối cảnh & Thời điểm:** Sau đòn bẻ gãy chủ lực, tiếp tục dẹp yên các điểm nóng ở biên cương và vùng ven biển/đảo để giữ trọn vẹn lãnh thổ.
* **Bản đồ & Cơ chế đặc thù:** Vùng ven biển/đảo, luồng nước, bãi cạn và các chốt biên giới; kết hợp thủy quân/thuyền chiến, địa hình ven bờ và giữ *Sĩ khí* hành quân xa.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Chiếm giữ các chốt ven biển/đảo trọng yếu và đánh bại lực lượng quấy nhiễu/cát cứ tại khu vực.
  * *Phụ:* Thu thập tài nguyên/vật phẩm tại các bến cảng/điểm đảo.
  * *Nhân vật/Support:* Cho các tướng phụ trách biên cương/ven biển (như **Hoàng Kim Mãn / Lưu Kỷ / Lê Văn Thịnh**) tham gia giao tranh và hỗ trợ.
  * *Thử thách:* Giữ *Sĩ khí* toàn quân `>= 75`.
* **Luồng sự kiện & Nhịp lượt:** Tiến quân ra vùng ven biển/đảo ở đầu trận; giữa trận đối phó nhóm quân phản kích từ luồng nước; hoàn tất bình định.
* **Gợi ý xoay tua & Tài nguyên:** Tận dụng dàn nhân vật bổ sung của Phần III để xoay tua cho địa hình ven biển và biên giới.
* **Ghi chú hội thoại / Support:** Mở rộng góc nhìn về sự trù phú, kỷ cương và bản lĩnh giữ biển – giữ biên giới của Đại Việt.

##### Chương 12: Đại Việt vững vàng — Khép lại thiên sử triều Lý
* **Bối cảnh & Thời điểm:** Trận đánh tổng kết Phần III, khẳng định nền hòa bình, chủ quyền và thế vững vàng của đất nước.
* **Bản đồ & Cơ chế đặc thù:** Bản đồ quy mô lớn kết hợp sông, đồng bằng, đồi thấp và thành lũy/chốt chỉ huy; kiểm tra toàn diện *Sĩ khí*, *Lương thảo*, *Độ bền vũ khí* và khả năng phối hợp đội hình.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Đánh bại thủ lĩnh lực lượng đối địch chính và giữ vững toàn bộ chốt trọng yếu.
  * *Phụ:* Phá hủy toàn bộ chốt tiếp tế/hiệu lệnh còn lại của địch.
  * *Nhân vật/Support:* Giữ toàn bộ nhân vật chủ chốt sống sót và đạt ít nhất một cặp *Support* cấp A.
  * *Thử thách:* Thắng với *Sĩ khí* `>= 80` và không mất đơn vị chủ chốt nào.
* **Luồng sự kiện & Nhịp lượt:** Giai đoạn 1 phá tuyến phòng thủ ngoài; Giai đoạn 2 đối phó đợt phản kích cuối; Giai đoạn 3 hạ thủ lĩnh và khép lại Phần III.
* **Gợi ý xoay tua & Tài nguyên:** Tận dụng các nhân vật đã thăng cấp và có *Support* cao để điều phối linh hoạt.
* **Ghi chú hội thoại / Support:** Khép lại Phần III bằng dư âm hào hùng, tự hào về một thời kỳ thịnh trị và vững vàng bờ cõi.

### 5.4. Phần IV: Nhà Trần (12 Chương)

#### Giai đoạn 1 — Thế thủ trước cơn bão lớn & Kế thanh dã (Chương 1–4)

##### Chương 1: Khói lửa biên thùy và lệnh tản quân
* **Bối cảnh & Thời điểm:** Đạo quân xâm lược hùng mạnh tràn qua biên giới; bộ chỉ huy ra lệnh tản quân và bảo toàn lực lượng.
* **Bản đồ & Cơ chế đặc thù:** Biên giới/trung du, đường mòn, đồi thấp và trạm báo hiệu; rút lui có tổ chức, bảo toàn dân binh/lương thảo và giữ *Sĩ khí* không sụp đổ.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Đưa quân tiền tiêu và nhóm dân/lương thảo rút về tuyến phòng thủ sau an toàn, đẩy lùi toán truy kích.
  * *Phụ:* Giữ nguyên các trạm báo hiệu và thu gom vật liệu/lương thảo trước khi rút.
  * *Nhân vật/Support:* Kích hoạt hiệu ứng giữ *Sĩ khí* của **Trần Quốc Tuấn** khi đội hình đang rút lui/phản công.
  * *Thử thách:* Hoàn thành mà không để *Sĩ khí* tụt xuống dưới `60`.
* **Luồng sự kiện & Nhịp lượt:** Mở màn bằng tin báo khói lửa và lệnh rút lui; Lượt 4 toán kỵ/tiên phong địch bám đuổi; rút về tuyến sau an toàn.
* **Gợi ý xoay tua & Tài nguyên:** Không cố đánh tiêu hao khi bất lợi; ưu tiên bảo toàn *HP* và *Lương thảo*.
* **Ghi chú hội thoại / Support:** Thể hiện sự tỉnh táo, bản lĩnh không nao núng trước sức ép ban đầu của **Trần Quốc Tuấn**.

##### Chương 2: Vườn không nhà trống – Bến đò rút lui
* **Bối cảnh & Thời điểm:** Thực hiện kế "thanh dã" (vườn không nhà trống), di dời/tiêu thổ tiếp tế và rút qua bến đò.
* **Bản đồ & Cơ chế đặc thù:** Làng mạc, đường đê, bến sông và kho lương; lựa chọn **tiêu thổ / di dời tiếp tế** trước khi địch tràn tới tác động trực tiếp tới *Lương thảo* và nhịp tiến quân của địch.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Hoàn tất việc di dời/phá hủy kho tiếp tế then chốt và đưa lực lượng vượt bến sông trước vòng vây.
  * *Phụ:* Không để mất quá một đơn vị hậu cần/trinh sát trong lúc khóa đuôi.
  * *Nhân vật/Support:* Cho **Phạm Ngũ Lão** giữ vị trí chắn đường rút hoặc hỗ trợ cánh sau.
  * *Thử thách:* Hoàn thành mà không để địch chiếm trọn vẹn kho tiếp tế chính.
* **Luồng sự kiện & Nhịp lượt:** Di dời/tiêu thổ ở nửa đầu màn; Lượt 5 lực lượng truy kích áp sát bến đò; vượt sông gọn gàng và khóa chặt bến.
* **Gợi ý xoay tua & Tài nguyên:** Cân nhắc kỹ giữa việc giữ thêm *Lương thảo* và rút lui nhanh trước khi địch bao vây.
* **Ghi chú hội thoại / Support:** Hội thoại *Support* khắc họa nỗi xót xa lẫn sự kiên định khi bỏ lại sau lưng để giữ đại cục.

##### Chương 3: Đầm lầy và bãi lau phục kích
* **Bối cảnh & Thời điểm:** Dụ quân địch tiến vào vùng đầm lầy và bãi cỏ lau rậm rạp để tổ chức phục kích bẻ gãy nhịp tiến của chúng.
* **Bản đồ & Cơ chế đặc thù:** Đầm lầy, bãi cỏ lau, đường nhỏ và gò đất thấp; địa hình lau/đầm che giấu đơn vị nhẹ, làm chậm kỵ binh/quân nặng của địch.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Đánh bại toán quân dò đường/tiếp tế của địch đang tiến sâu vào vùng đầm lầy.
  * *Phụ:* Hạ chỉ huy cánh quân địch mà không chịu tổn thất nặng về *Độ bền vũ khí* hay *Sĩ khí*.
  * *Nhân vật/Support:* Cho **Trần Khánh Dư** hoặc **Yết Kiêu** thực hiện đòn phục kích/đánh tạt sườn.
  * *Thử thách:* Thắng với *Sĩ khí* `>= 70`.
* **Luồng sự kiện & Nhịp lượt:** Địch tiến vào bãi lau ở đầu trận; giữa trận kích hoạt thế trận phục kích từ hai bên; dứt điểm toán quân địch.
* **Gợi ý xoay tua & Tài nguyên:** Tận dụng đơn vị cơ động và đánh bất ngờ; tránh để kỵ/bộ binh nặng của ta bị sa lầy lâu.
* **Ghi chú hội thoại / Support:** Làm nổi bật sự mưu trí và khả năng chớp thời cơ của các tướng lĩnh trên địa hình trũng.

##### Chương 4: Hội nghị và lời thề đồng lòng
* **Bối cảnh & Thời điểm:** Tinh thần đồng lòng từ triều đình, tướng lĩnh đến binh sĩ và bô lão củng cố quyết tâm chuyển sang phản công.
* **Bản đồ & Cơ chế đặc thù:** Khu vực căn cứ/bến sông được bảo vệ bởi lũy đất, hào nước và chốt gác; kết hợp phòng thủ vòng ngoài và kích hoạt hiệu lệnh tăng *Sĩ khí* toàn quân.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Giữ vững toàn bộ chốt bảo vệ vòng ngoài trong số lượt quy định và đẩy lùi đợt tập kích thăm dò của địch.
  * *Phụ:* Hoàn thành với mức *Sĩ khí* `>= 75` và không để đơn vị nòng cốt nào gục ngã.
  * *Nhân vật/Support:* Cho **Trần Thủ Độ** và **Trần Quốc Tuấn** (hoặc **Trần Quang Khải**) đứng gần khu vực trung tâm/chốt.
  * *Thử thách:* Nâng *Sĩ khí* toàn quân lên `>= 80` vào cuối màn.
* **Luồng sự kiện & Nhịp lượt:** Mở màn bằng tinh thần đồng lòng toàn quân; Lượt 4–6 địch mở đợt tập kích thăm dò; đẩy lùi thành công và khép lại Giai đoạn 1.
* **Gợi ý xoay tua & Tài nguyên:** Ưu tiên các nhân vật giúp giữ kỷ cương, *Sĩ khí* và phòng thủ chốt.
* **Ghi chú hội thoại / Support:** Khoảnh khắc truyền cảm hứng mạnh mẽ nhất của Giai đoạn 1, chuẩn bị cho thế phản công.

#### Giai đoạn 2 — Phản công trên sông nước & Phá vỡ thế gọng kìm (Chương 5–8)

##### Chương 5: Ngã ba sông và cầu phao
* **Bối cảnh & Thời điểm:** Địch dàn quân rộng; quân Trần chọn ngã ba sông và cầu phao để chia cắt lực lượng đối phương.
* **Bản đồ & Cơ chế đặc thù:** Ngã ba sông rộng, bãi bồi, cầu phao/bến vượt và điểm cao hai bờ; phá hủy/khóa điểm vượt sông để chia cắt cánh quân địch.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Cắt đứt tuyến vượt sông của cánh quân địch và hạ phó tướng chỉ huy cánh đó.
  * *Phụ:* Bảo vệ thành công nhóm trinh sát/công binh đang phá cầu/chặn luồng.
  * *Nhân vật/Support:* Cho **Trần Nhật Duật** và **Trần Quốc Tuấn** (hoặc **Trần Quang Khải**) đứng gần khu vực trung tâm/chốt.
  * *Thử thách:* Hoàn thành trong `<= 9` lượt.
* **Luồng sự kiện & Nhịp lượt:** Chia lực lượng kiểm soát hai bờ ngã ba sông; Lượt 4 địch cố đưa viện quân qua cầu phao; phá cầu/chặn luồng và hạ phó tướng.
* **Gợi ý xoay tua & Tài nguyên:** Kết hợp tầm xa kiểm soát mặt nước và cơ động đánh chặn hai đầu cầu/bến.
* **Ghi chú hội thoại / Support:** Thể hiện sự điềm tĩnh, linh hoạt trong điều phối thủy – bộ của **Trần Quang Khải**.

##### Chương 6: Đêm tối trên bến thuyền chiến
* **Bối cảnh & Thời điểm:** Tập kích ban đêm vào bến thuyền chiến và tàu tiếp tế của địch để làm suy yếu hậu cần và tinh thần đối phương.
* **Bản đồ & Cơ chế đặc thù:** Bến đỗ, luồng nước hẹp và bãi cạn trong đêm tối; tầm nhìn giới hạn, tận dụng hỏa công/bẫy dầu và tập kích bất ngờ vào thuyền địch.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Đốt cháy hoặc làm tê liệt đoàn thuyền tiếp tế/chiến thuyền neo đậu của địch và rút lui gọn gàng.
  * *Phụ:* Không để mất đơn vị thuyền nhẹ nào trong khu vực bến đỗ.
  * *Nhân vật/Support:* Cho **Yết Kiêu** (hoặc **Trần Khánh Dư**) thực hiện đòn tấn công bất ngờ/phá thuyền.
  * *Thử thách:* Hoàn thành mà không kích hoạt báo động sớm trước Lượt 4.
* **Luồng sự kiện & Nhịp lượt:** Lén tiếp cận bến đỗ trong đêm ở Lượt 1–3; Lượt 4–6 phóng hỏa/tập kích thuyền địch và ứng phó toán canh gác; rút lui gọn.
* **Gợi ý xoay tua & Tài nguyên:** Ưu tiên thuyền nhẹ, thủy kích và đơn vị có khả năng gây sát thương bùng nổ/hỏa công.
* **Ghi chú hội thoại / Support:** Tăng sự gắn kết giữa các tướng thủy quân qua những pha hành động táo bạo trong đêm.

##### Chương 7: Trận địa bãi cọc trên cửa sông lớn
* **Bối cảnh & Thời điểm:** Thiết lập trận địa bãi cọc trên cửa sông lớn để dụ và bẻ gãy hạm đội địch khi thủy triều rút.
* **Bản đồ & Cơ chế đặc thù:** Lòng sông rộng, bãi bồi, luồng cọc ngầm và chu kỳ thủy triều lên/rút; kết hợp nhử thuyền, khóa luồng và phản công khi nước rút.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Dụ hạm đội địch tiến sâu vào bãi cọc và đánh bại thủy tướng chỉ huy khi thủy triều rút.
  * *Phụ:* Gây sát thương từ bãi cọc lên ít nhất 3 thuyền địch và bảo vệ các chốt phục kích ven sông.
  * *Nhân vật/Support:* Kích hoạt liên kết *Support* giữa **Trần Quốc Tuấn** và **Trần Quang Khải** (hoặc **Phạm Ngũ Lão**).
  * *Thử thách:* Giữ *Sĩ khí* toàn quân `>= 75`.
* **Luồng sự kiện & Nhịp lượt:** Giai đoạn đầu nhử hạm đội địch tiến sâu; giữa trận thủy triều rút làm lộ cọc và khóa đường thoát; cuối trận tổng lực hạ thủy tướng.
* **Gợi ý xoay tua & Tài nguyên:** Xoay tua linh hoạt giữa **Yết Kiêu** và **Trần Khánh Dư** tùy theo nhịp phục kích hay chớp thời cơ.
* **Ghi chú hội thoại / Support:** Tái hiện trí tuệ địa hình và sự phối hợp ăn ý của các tướng lĩnh trên sông nước.

##### Chương 8: Biến cố hậu phương và thử thách lòng trung tín
* **Bối cảnh & Thời điểm:** Xuất hiện biến động hoặc thử thách lòng trung tín ở khu vực hậu phương/hành lang nội địa giữa lúc kháng chiến đang cao trào.
* **Bản đồ & Cơ chế đặc thù:** Hành lang, cổng thành/bến cảng và chốt kiểm soát nội địa; đơn vị cơ động/gây rối làm sụt *Sĩ khí* nếu không xử lý nhanh.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Bảo vệ nhân vật/điểm trọng yếu ở hậu phương và dẹp yên lực lượng gây biến động.
  * *Phụ:* Không hạ gục một số nhân vật nhất định bằng đòn chí mạng để giữ cơ hội hòa giải/mở hội thoại đặc biệt.
  * *Nhân vật/Support:* Cho **Trần Thủ Độ** hoặc **Trần Quang Khải** xử lý/điều phối tại khu vực trọng yếu.
  * *Thử thách:* Giữ *Sĩ khí* không giảm quá `15` điểm trong suốt màn.
* **Luồng sự kiện & Nhịp lượt:** Phát hiện biến động ở đầu trận; giữa trận địch/phe gây rối chia hướng; dẹp yên và khôi phục trật tự.
* **Gợi ý xoay tua & Tài nguyên:** Dùng các đơn vị có khả năng giữ *Sĩ khí* và cơ động phản ứng nhanh.
* **Ghi chú hội thoại / Support:** Làm rõ sự cân bằng giữa kỷ cương sắt đá và nghĩa tình đồng đội trong thời chiến.

#### Giai đoạn 3 — Tổng phản công & Hào khí Đông A trường tồn (Chương 9–12)

##### Chương 9: Phá vây thành lũy phía Bắc
* **Bối cảnh & Thời điểm:** Chuyển sang thế tổng phản công, vây hãm và đánh bật lực lượng địch chiếm đóng tại các thành lũy phía Bắc.
* **Bản đồ & Cơ chế đặc thù:** Thành lũy/căn cứ có hào nước, cổng chính, đường hẹp và tháp canh; đòi hỏi phá công sự, xoay tua *Độ bền vũ khí* và giữ nhịp tấn công.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Hạ tướng trấn thủ căn cứ và chiếm giữ chốt chỉ huy trung tâm.
  * *Phụ:* Giải cứu tù binh/người bị giam giữ hoặc thu gom vật liệu rèn quý.
  * *Nhân vật/Support:* Cho **Trần Nhật Duật** hoặc **Trần Quang Khải** xử lý/điều phối tại khu vực trọng yếu.
  * *Thử thách:* Hoàn thành trong `<= 10` lượt.
* **Luồng sự kiện & Nhịp lượt:** Công phá vòng ngoài ở Lượt 1–4; Lượt 5 địch điều viện quân từ sườn; chiếm chốt trung tâm và hạ tướng trấn thủ.
* **Gợi ý xoay tua & Tài nguyên:** Theo dõi *Độ bền vũ khí* khi đánh công sự liên tục; dùng *Wall* và *Ranged* phối hợp.
* **Ghi chú hội thoại / Support:** Khí thế phản công mạnh mẽ lan tỏa khắp các cánh quân.

##### Chương 10: Đèo núi và đường tiếp tế hiểm trở
* **Bối cảnh & Thời điểm:** Truy kích và khóa chặt đường rút/tiếp tế của địch qua vùng đèo núi hiểm trở.
* **Bản đồ & Cơ chế đặc thù:** Đèo dốc hẹp, vách đá, đường quanh co và trạm gác trên cao; kiểm tra chặt *Lương thảo* khi hành quân dài, kết hợp tầm cao và chặn đầu khóa đuôi.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Chặn đứng cánh quân viện binh/tàn quân địch trên đường núi và buộc chúng rút chạy/đầu hàng.
  * *Phụ:* Giữ vững toàn bộ trạm gác tiền tiêu không để địch vượt qua.
  * *Nhân vật/Support:* Cho **Trần Nhật Duật** (hoặc **Trần Bình Trọng**) tham gia chặn đánh/điều phối trên địa hình đèo núi.
  * *Thử thách:* Không để *Lương thảo* rơi xuống mức cạn kiệt.
* **Luồng sự kiện & Nhịp lượt:** Khóa chặt cửa đèo ở đầu trận; giữa trận địch tìm cách mở đường vòng qua vách đá; chặn đứng và dứt điểm.
* **Gợi ý xoay tua & Tài nguyên:** Dùng cung/nỏ tầm cao và đơn vị cơ động kiểm soát các đoạn dốc hẹp.
* **Ghi chú hội thoại / Support:** Thể hiện sự kế thừa bản lĩnh giữa các thế hệ tướng lĩnh qua hội thoại *Support* cấp A.

##### Chương 11: Quyết chiến trên dòng sông lịch sử
* **Bối cảnh & Thời điểm:** Trận quyết chiến quy mô lớn trên dòng sông lịch sử, định đoạt cục diện kháng chiến.
* **Bản đồ & Cơ chế đặc thù:** Bản đồ lớn gồm nhiều nhánh sông, bãi cạn, đê cao và đại bản doanh địch; kết hợp đồng thời thủy quân, bộ/kỵ hai bờ và bẫy địa hình.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Đánh tan đội hình chủ lực của địch và hạ chủ tướng chỉ huy trên chiến trường.
  * *Phụ:* Làm *Sĩ khí* địch suy giảm xuống mức vỡ trận trước khi hạ gục toàn bộ quân số.
  * *Nhân vật/Support:* Kích hoạt hỗ trợ từ **Trần Quốc Tuấn** cho các mũi tiến công trên cả thủy lẫn bộ.
  * *Thử thách:* Giữ toàn bộ nhân vật chủ chốt sống sót.
* **Luồng sự kiện & Nhịp lượt:** Mở màn bằng thế trận gọng kìm thủy – bộ; giữa trận địch dồn lực phản công tổng lực; bẻ gãy đội hình và hạ chủ tướng.
* **Gợi ý xoay tua & Tài nguyên:** Điều phối đồng bộ các mũi công, quản lý chặt *Sĩ khí*, *Lương thảo* và *Độ bền vũ khí*.
* **Ghi chú hội thoại / Support:** Đỉnh cao chiến thuật và tinh thần đoàn kết của toàn bộ Phần IV.

##### Chương 12: Hào khí Đông A – Giữ vững non sông
* **Bối cảnh & Thời điểm:** Trận đánh khép lại Phần IV, đánh bật lực lượng phản kháng cuối cùng và bảo vệ trọn vẹn chủ quyền đất nước.
* **Bản đồ & Cơ chế đặc thù:** Trận đánh nhiều giai đoạn (phá vòng ngoài → chiếm chốt then chốt → hạ chỉ huy tối cao), siết chặt *Lương thảo*, *Độ bền vũ khí* và *Sĩ khí*.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Đánh bại toàn bộ lực lượng chủ lực địch và giữ vững các chốt chiến lược.
  * *Phụ:* Hoàn thành trong giới hạn lượt tối ưu và giữ toàn bộ nhân vật chủ chốt sống sót.
  * *Nhân vật/Support:* Mở khóa đoạn kết đặc biệt nếu đạt điều kiện *Support* và giữ vững *Sĩ khí* cao.
  * *Thử thách:* Thắng với *Sĩ khí* `>= 80` và không mất đơn vị chủ chốt nào.
* **Luồng sự kiện & Nhịp lượt:** Ba giai đoạn nối tiếp từ phá vòng vây ngoài đến đối đầu chỉ huy chủ lực và khép lại chiến dịch.
* **Gợi ý xoay tua & Tài nguyên:** Sử dụng đầy đủ kinh nghiệm tích lũy qua 11 chương trước để tối ưu tài nguyên.
* **Ghi chú hội thoại / Support:** Khép lại Phần IV bằng hào khí Đông A vang vọng và niềm tin vào nền độc lập vững bền.

### 5.5. Phần V: Nhà Hồ (12 Chương)

#### Giai đoạn 1 — Cải cách táo bạo & Xây thành lũy đá (Chương 1–4)

##### Chương 1: Lệnh cải cách và những viên đá đầu tiên
* **Bối cảnh & Thời điểm:** Ban hành các cải cách lớn và khởi công xây dựng thành lũy đá quy mô lớn.
* **Bản đồ & Cơ chế đặc thù:** Công trường thành đá, mỏ đá, đường vận chuyển và trạm gác; giới thiệu **công sự/tường đá**, quản lý *Vật liệu – Lương thảo* và giữ *Sĩ khí* khi thực thi chính sách gây tranh luận.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Bảo vệ đoàn vận chuyển đá/vật liệu và khu công trường khỏi các đợt quấy rối/phá hoại.
  * *Phụ:* Hoàn tất đủ các chốt tường/công sự tạm trước khi hết lượt và giữ toàn bộ công binh sống sót.
  * *Nhân vật/Support:* Kích hoạt *Personal Trait* **Canh tân đúc thành** của **Hồ Quý Ly** hỗ trợ công sự/đồng minh.
  * *Thử thách:* Giữ *Sĩ khí* không tụt xuống dưới `60` dù có biến động chính sách.
* **Luồng sự kiện & Nhịp lượt:** Vận chuyển vật liệu và dựng chốt ở Lượt 1–4; Lượt 5 xuất hiện nhóm quấy rối/phá hoại; đẩy lùi và hoàn tất giai đoạn đầu.
* **Gợi ý xoay tua & Tài nguyên:** Dùng *Wall* và công binh bảo vệ tuyến vận chuyển; kiểm soát sát *Lương thảo*.
* **Ghi chú hội thoại / Support:** Hội thoại mở đầu khắc họa sự quyết liệt của cải cách và những hoài nghi xung quanh.

##### Chương 2: Thử lửa công sự và hỏa lực
* **Bối cảnh & Thời điểm:** Thử nghiệm công sự phòng thủ, pháo/nỏ lớn và hỏa khí sơ khai để đánh giá hiệu quả chiến trường.
* **Bản đồ & Cơ chế đặc thù:** Bãi thử nghiệm, tường thành đất/đá, hào nước và vị trí đặt pháo/hỏa khí; tập trung tầm bắn, sát thương công sự, *Độ bền vũ khí* khi dùng hỏa lực và cảnh báo nổ/cháy.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Đánh bại toán quân thử nghiệm/tấn công mẫu và bảo vệ các ụ pháo/công sự thử nghiệm.
  * *Phụ:* Không để quá 1 khẩu pháo/công sự bị phá hủy hoặc quá tải độ bền.
  * *Nhân vật/Support:* Cho **Hồ Nguyên Trừng** điều khiển/hỗ trợ khu vực hỏa lực tầm xa.
  * *Thử thách:* Phá hủy toàn bộ mục tiêu thử nghiệm bằng hỏa lực/tầm xa.
* **Luồng sự kiện & Nhịp lượt:** Thử nghiệm tầm bắn và sức công phá ở nửa đầu màn; giữa trận xuất hiện tình huống tấn công mẫu; đánh giá và kết thúc thử lửa.
* **Gợi ý xoay tua & Tài nguyên:** Cẩn trọng với *Độ bền* của hỏa khí/vũ khí nặng khi bắn liên tục nhiều lượt.
* **Ghi chú hội thoại / Support:** Đối thoại giữa **Hồ Nguyên Trừng** và công binh về sức mạnh lẫn sự cồng kềnh, hao mòn của hỏa lực.

##### Chương 3: Đầm lầy và tuyến phòng thủ phía Nam
* **Bối cảnh & Thời điểm:** Củng cố tuyến phòng thủ phía Nam, giữ yên vùng đầm trũng và bến sông trước khi dồn sức cho mặt trận lớn.
* **Bản đồ & Cơ chế đặc thù:** Đầm nước, đường đê, bến sông và lũy đất nhỏ; di chuyển có kiểm soát, chặn lối vượt sông và giữ *Sĩ khí* khi chia quân giữ nhiều hướng.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Chiếm giữ và củng cố các điểm chốt dọc tuyến phòng thủ, đẩy lùi lực lượng quấy rối.
  * *Phụ:* Thu thập *Lương thảo*/tài nguyên tiếp tế từ các bến nhỏ trước khi bị phong tỏa.
  * *Nhân vật/Support:* Cho **Quan văn / Cải cách viên** hỗ trợ tối ưu *Lương thảo* trong màn.
  * *Thử thách:* Hoàn thành mà không mất bến tiếp tế nào.
* **Luồng sự kiện & Nhịp lượt:** Củng cố các chốt dọc đê ở đầu trận; Lượt 4 địch quấy rối bến sông; đẩy lùi và hoàn tất tuyến thủ phía Nam.
* **Gợi ý xoay tua & Tài nguyên:** Chia quân hợp lý giữ đê và bến; giữ *Lương thảo* ở mức an toàn.
* **Ghi chú hội thoại / Support:** Làm rõ sự gắn kết giữa việc củng cố biên giới phía Nam và chuẩn bị cho nguy cơ phía Bắc.

##### Chương 4: Sóng ngầm trong triều chính
* **Bối cảnh & Thời điểm:** Những rạn nứt nội bộ và sự thiếu đồng thuận trong triều chính bộc lộ rõ rệt giữa các chính sách cải cách.
* **Bản đồ & Cơ chế đặc thù:** Không gian hẹp trong cung thành/hành lang, cổng ra vào và chốt canh; kẻ địch cơ động/phục kích, nhấn mạnh bảo vệ mục tiêu và giữ *Sĩ khí*.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Dẹp yên cuộc nổi loạn/mưu biến nội bộ và bảo vệ các nhân vật/chốt trọng yếu an toàn.
  * *Phụ:* Hạ kẻ cầm đầu hoặc thu thập bằng chứng/chìa khóa mở chốt trước khi địch kịp tẩu thoát.
  * *Nhân vật/Support:* Kích hoạt hội thoại giữa **Hồ Quý Ly** và **Hồ Hán Thương** (hoặc **Quan văn cải cách viên**).
  * *Thử thách:* Giữ *Sĩ khí* không rơi xuống mức nguy hiểm.
* **Luồng sự kiện & Nhịp lượt:** Biến cố nổ ra ở các hành lang/cổng; giữa trận lực lượng chia nhánh ứng phó; dẹp yên và khép lại Giai đoạn 1.
* **Gợi ý xoay tua & Tài nguyên:** Dùng các nhân vật giữ *Sĩ khí* và chống phục kích tốt trong không gian hẹp.
* **Ghi chú hội thoại / Support:** Nút thắt nội bộ cho thấy khi lòng người chưa thật sự đồng thuận, mọi kế hoạch lớn đều gặp trở ngại.

#### Giai đoạn 2 — Giữ thành lũy & Đối đầu áp lực lớn (Chương 5–8)

##### Chương 5: Biên ải dậy sóng
* **Bối cảnh & Thời điểm:** Cuối năm 1406, quân Minh chia hai đường tràn sang: Trương Phụ qua cửa Pha Lũy, Mộc Thạnh qua cửa Phù Hóa/Lê Hoa; các trạm gác biên ải bước vào thử thách khắc nghiệt.
* **Bản đồ & Cơ chế đặc thù:** Đèo núi hẹp, vách đá, đường hành quân và trạm gác liên hoàn; kiểm tra chặt *Lương thảo*, tầm bắn trên cao và khả năng cầm cự trước quân số đông.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Làm chậm bước tiến của cánh quân xâm lược và giữ vững các trạm gác tiền tiêu trong số lượt quy định.
  * *Phụ:* Giữ nguyên ít nhất 2 trạm gác không để địch chiếm được.
  * *Nhân vật/Support:* Cho **Chỉ huy tiền tuyến biên ải** đứng giữ chốt đèo núi.
  * *Thử thách:* Không để *Lương thảo* tụt dưới ngưỡng an toàn.
* **Luồng sự kiện & Nhịp lượt:** Địch tiến vào cửa đèo ở đầu trận; Lượt 4–6 tung mũi quân lớn ép vào trạm gác; cầm cự và làm chậm nhịp tiến của địch.
* **Gợi ý xoay tua & Tài nguyên:** Ưu tiên đơn vị tầm xa trên cao và *Wall* có khả năng giữ chốt độc lập.
* **Ghi chú hội thoại / Support:** Khắc họa sức ép lớn ngay từ những ngày đầu đối đầu quân số áp đảo.

##### Chương 6: Bến sông và tuyến tiếp tế bị chia cắt
* **Bối cảnh & Thời điểm:** Quân nhà Hồ dàn phòng tuyến dọc sông Cái (sông Hồng) và sông Thiên Mạc. Đêm mồng 9, quân Minh đánh úp bãi Mộc Hoàn, chỉ huy quân Tả Thần Dực lơ là, thuyền bị đốt gần hết, tuyến tiếp tế đường sông bị chia cắt.
* **Bản đồ & Cơ chế đặc thù:** Dòng sông, bến thuyền, bãi bồi và đường tiếp tế ven sông; tập trung bảo vệ đoàn tiếp tế, đánh bật mũi cắt đường và tính *Lương thảo*.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Đưa đoàn tiếp tế vượt qua vùng bị chia cắt tới căn cứ an toàn và hạ chỉ huy phục kích.
  * *Phụ:* Bảo toàn toàn bộ thuyền/xe chở lương không bị mất hoặc cháy.
  * *Nhân vật/Support:* Cho **Quan văn / Cải cách viên** hoặc **Tướng trấn giữ cửa ải** hỗ trợ bảo vệ tuyến tiếp tế.
  * *Thử thách:* Hoàn thành mà không mất bất kỳ đơn vị chở lương nào.
* **Luồng sự kiện & Nhịp lượt:** Đoàn tiếp tế tiến qua đoạn sông hẹp; Lượt 4 địch tập kích cắt đường từ hai bờ; bảo vệ an toàn tới căn cứ.
* **Gợi ý xoay tua & Tài nguyên:** Theo dõi chặt *Lương thảo* và điều phối đội hình hộ tống cả sườn sông lẫn sườn bộ.
* **Ghi chú hội thoại / Support:** Nhấn mạnh vai trò sống còn của hậu cần giữa cuộc chiến tiêu hao.

##### Chương 7: Thành Đa Bang — Voi chiến và hỏa tiễn
* **Bối cảnh & Thời điểm:** Thành Đa Bang bên bờ nam sông Cái là chốt then chốt của phòng tuyến nhà Hồ. Sáng ngày 12, Trương Phụ đánh mặt tây bắc, Mộc Thạnh đánh mặt đông nam; quân Hồ mở thành cho voi ra, quân Minh dùng hỏa tiễn bắn voi, voi lui làm vỡ trận, thành bị hạ.
* **Bản đồ & Cơ chế đặc thù:** Thành đất đắp cao, hào nước, cổng có thể mở cho tượng binh; **voi chiến** mạnh khi xung phong nhưng có thể *hoảng loạn* khi trúng hỏa tiễn và giẫm đạp quân mình. Giữ được thành càng lâu, *Sĩ khí* các phòng tuyến khác càng cao.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Giữ vững cổng chính và khu vực trung tâm thành đá qua các đợt công phá của địch.
  * *Phụ:* Phá hủy các công cụ công thành/xe thang của địch trước khi chúng áp sát tường.
  * *Nhân vật/Support:* Cho **Công binh trưởng** và **Hồ Nguyên Trừng** phối hợp phòng thủ/phản công từ tường thành.
  * *Thử thách:* Không để cổng chính bị phá vỡ trong suốt trận.
* **Luồng sự kiện & Nhịp lượt:** Địch tiến công vào hào và cổng chính ở Lượt 1–3; Lượt 4–6 đưa công cụ công thành và tăng cường hỏa lực; giữ vững thành đá.
* **Gợi ý xoay tua & Tài nguyên:** Xoay tua giữa **Công binh trưởng** (giữ công sự/tường đá) và **Chỉ huy tiền tuyến** (cầm cự ngoài/cửa phụ).
* **Ghi chú hội thoại / Support:** Làm rõ sự đối lập giữa bức tường đá vững chãi và những câu hỏi về lòng dân, sức chịu đựng của quân đội.

##### Chương 8: Đông Đô thất thủ & Lui giữ Hoàng Giang
* **Bối cảnh & Thời điểm:** Đa Bang mất, các quân dọc sông tan vỡ, quân Minh vào Đông Đô. Hồ Quý Ly, Hồ Hán Thương về Thanh Hóa; Hồ Nguyên Trừng lui giữ cửa Muộn, cùng Hồ Đỗ đắp lũy, đúc hỏa khí, đóng thuyền chiến để chống giữ.
* **Bản đồ & Cơ chế đặc thù:** Bản đồ mở rộng gồm thành lũy, đường đê, bến sông và trại địch bao quanh; địch chia nhiều hướng ép vào, đòi hỏi xoay tua và quản lý *Độ bền vũ khí* chặt chẽ.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Phá vỡ một hướng vây hãm chủ chốt hoặc giữ vững khu vực trọng yếu tới hết giới hạn lượt.
  * *Phụ:* Hạ phó tướng chỉ huy cánh vây phía Đông hoặc phía Tây để giảm *Sĩ khí* địch.
  * *Nhân vật/Support:* Cho **Hồ Hán Thương** đứng hỗ trợ ổn định *Sĩ khí* cho các đơn vị chịu sức ép lớn.
  * *Thử thách:* Hoàn thành mà không để mất thêm đơn vị chủ chốt nào.
* **Luồng sự kiện & Nhịp lượt:** Các hướng vây siết chặt từ đầu; giữa trận địch đồng loạt ép vào; phá vỡ một mũi vây để mở lối xoay chuyển.
* **Gợi ý xoay tua & Tài nguyên:** Quản lý cực kỳ chặt *Độ bền vũ khí* và *Lương thảo* khi giao tranh liên tục nhiều hướng.
* **Ghi chú hội thoại / Support:** Những cuộc đối thoại đầy suy tư về danh dự, trách nhiệm và cái giá của các quyết định lịch sử.

#### Giai đoạn 3 — Phá vây, Thử thách sinh tồn & Dư âm vương triều (Chương 9–12)

##### Chương 9: Trận Hàm Tử — Canh bạc thủy bộ
* **Bối cảnh & Thời điểm:** Tháng 3 năm 1407, **Hồ Nguyên Trừng** dẫn khoảng 7 vạn quân thủy bộ (phao là 21 vạn) tiến đánh doanh trại Minh ở Hàm Tử. Quân bộ hai bờ tan vỡ, thuyền chiến và thuyền lương bị đánh chìm; chỉ một phần thủy quân thoát được.
* **Bản đồ & Cơ chế đặc thù:** Luồng sông, bến vượt, bãi cạn và chốt canh của địch; kết hợp thủy quân/thuyền chiến, mở đường thoát và đánh tạt sườn khi địch giữ bến.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Mở thông tuyến vượt sông và đưa lực lượng chủ chốt vượt qua vòng vây an toàn.
  * *Phụ:* Hạ chỉ huy trấn giữ bến vượt để mở khóa thêm tài nguyên hoặc rút ngắn đường thoát.
  * *Nhân vật/Support:* Cho **Tướng trấn giữ cửa ải / Thủy bộ** phối hợp mở đường vượt sông.
  * *Thử thách:* Hoàn thành trong `<= 10` lượt.
* **Luồng sự kiện & Nhịp lượt:** Đột kích mở bến ở nửa đầu màn; Lượt 5 địch điều thuyền/quân chặn luồng sông; phá vòng vây và đưa đội hình qua sông.
* **Gợi ý xoay tua & Tài nguyên:** Ưu tiên đơn vị cơ động và có khả năng dọn chốt nhanh trên đường thoát.
* **Ghi chú hội thoại / Support:** Nhịp căng thẳng cao khi các tướng lĩnh cùng nhau mở lối thoát giữa vòng vây.

##### Chương 10: Vượt biển về Thanh Hóa & Cuộc rút lui vào Nam
* **Bối cảnh & Thời điểm:** Cha con họ Hồ vượt biển về Thanh Hóa; quân Minh đánh vào Lỗi Giang, quân Hồ không đánh mà tan; tới cửa biển Điển Canh lại bỏ thuyền tan vỡ. Đoàn quân phải chạy dần vào Nam qua núi rừng và cửa biển dưới sự truy đuổi gắt gao.
* **Bản đồ & Cơ chế đặc thù:** Đèo dốc, rừng cây, đường hẹp và điểm phục kích; siết chặt *Lương thảo*, *Sĩ khí* và *Độ bền vũ khí*, buộc bảo vệ các đơn vị yếu/thương binh.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Dẫn đoàn quân và các nhân vật chủ chốt vượt qua cung đường núi hiểm trở tới điểm tập kết an toàn.
  * *Phụ:* Không để mất đơn vị chủ lực nào trên đường hành quân rút lui.
  * *Nhân vật/Support:* Cho **Chỉ huy tiền tuyến biên ải** (hoặc **Hồ Hán Thương**) bảo vệ cánh sau/nhóm yếu.
  * *Thử thách:* Giữ *Sĩ khí* không tụt xuống mức cạn kiệt trong suốt chặng rút lui.
* **Luồng sự kiện & Nhịp lượt:** Leo đèo qua điểm phục kích đầu tiên; giữa trận địch siết chặt vòng truy đuổi ở đường hẹp; vượt qua cung đường tới điểm tập kết.
* **Gợi ý xoay tua & Tài nguyên:** Từng bước di chuyển cẩn trọng, ưu tiên bảo toàn *HP* và *Lương thảo* hơn là ham giao tranh lẻ.
* **Ghi chú hội thoại / Support:** Một trong những chặng nặng nề nhất của Phần V, khắc họa sự kiên cường và nghĩa tình đồng đội.

##### Chương 11: Kỳ La — Trận chiến cuối cùng
* **Bối cảnh & Thời điểm:** Tháng 5 năm 1407, quân Minh đánh vào cửa biển Kỳ La (Hà Tĩnh), có kẻ phản bội dẫn đường. Lực lượng còn lại giữ chốt then chốt để mở đường cho vương triều chạy tiếp vào Tân Bình.
* **Bản đồ & Cơ chế đặc thù:** Cửa ải/căn cứ cuối cùng có địa hình dốc, hào lũy và điểm chốt; phòng thủ – phản công căng thẳng với áp lực *Sĩ khí* và tài nguyên ở mức cao.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Cầm cự và đánh bại lực lượng tấn công chủ lực của địch tại chốt then chốt.
  * *Phụ:* Hạ tướng chỉ huy cánh quân địch để tạo khoảnh khắc bẻ gãy tinh thần đối phương.
  * *Nhân vật/Support:* Kích hoạt hội thoại cấp cao giữa các nhân vật còn lại trên chiến trường.
  * *Thử thách:* Giữ vững chốt then chốt mà không mất đơn vị chủ chốt nào.
* **Luồng sự kiện & Nhịp lượt:** Địch tấn công dồn dập vào chốt ở đầu trận; giữa trận phản công bẻ gãy một mũi tiến quân; cầm cự và đẩy lùi lực lượng chủ lực.
* **Gợi ý xoay tua & Tài nguyên:** Tận dụng mọi lợi thế địa hình, công sự và hỗ trợ để kéo dài sức chống chịu.
* **Ghi chú hội thoại / Support:** Mang âm hưởng bi tráng, tôn vinh khí phách và trách nhiệm của những người bám trụ.

##### Chương 12: Dư âm thành đá – Khép lại một thời đại
* **Bối cảnh & Thời điểm:** Hồ Quý Ly bị bắt ở bãi Chỉ Chỉ, Hồ Nguyên Trừng bị bắt ở cửa biển Kỳ La, Hồ Hán Thương bị bắt ở núi Cao Vọng; nhiều quan lại đã hàng từ trước, một số người như Ngô Miễn nhảy xuống nước tuẫn tiết. Trận cuối khép lại Phần V bằng dư âm bi tráng của thành đá và những cải cách dang dở.
* **Bản đồ & Cơ chế đặc thù:** Trận đánh nhiều giai đoạn (phá vòng vây ngoài → giữ chốt cốt lõi → đối đầu chỉ huy chủ lực địch), kiểm tra toàn diện *Lương thảo*, *Độ bền vũ khí*, *Sĩ khí* và địa hình/hỏa lực.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Hoàn thành mục tiêu chiến lược của trận cuối và bảo toàn tối đa nhân vật chủ chốt.
  * *Phụ:* Hoàn thành với điều kiện tối ưu để mở khóa đoạn kết đặc biệt và tư liệu lịch sử triều Hồ.
  * *Nhân vật/Support:* Kích hoạt đoạn hội thoại khép lại giữa **Hồ Quý Ly** và **Hồ Nguyên Trừng** (hoặc **Hồ Hán Thương**).
  * *Thử thách:* Thắng với *Sĩ khí* `>= 65` và tối ưu hóa tài nguyên còn lại.
* **Luồng sự kiện & Nhịp lượt:** Ba giai đoạn nối tiếp từ phá vây ngoài đến giữ chốt cốt lõi và đối đầu chỉ huy chủ lực.
* **Gợi ý xoay tua & Tài nguyên:** Cân bằng giữa hỏa lực sát thương lớn và khả năng giữ vững đội hình/tài nguyên.
* **Ghi chú hội thoại / Support:** Khép lại Phần V bằng dư âm trầm hùng về khát vọng cải cách, công trình thành đá và bài học lịch sử.

### 5.6. Phần VI: Nhà Hậu Lê — Khởi nghĩa Lam Sơn (12 Chương)

#### Giai đoạn 1 — Dựng cờ Lam Sơn & Những năm gian khổ (Chương 1–4)

##### Chương 1: Hội thề Lũng Nhai & Dựng cờ Lam Sơn
* **Bối cảnh & Thời điểm:** Năm 1416, **Lê Lợi** cùng các hào kiệt thề kết nghĩa ở Lũng Nhai; tháng giêng năm Mậu Tuất (1418) dựng cờ khởi nghĩa tại Lam Sơn (Thanh Hóa). Trận đầu, Lê Lợi lui về Lạc Thủy đặt phục binh đánh quân Mã Kỳ.
* **Bản đồ & Cơ chế đặc thù:** Rừng núi thượng du, suối nhỏ, nương rẫy và làng bản; giới thiệu cơ chế **Tâm công** của **Nguyễn Trãi** và di chuyển trong rừng rậm (cung/nỏ bị phạt khi bị áp sát).
* **Hệ thống nhiệm vụ:**
  * *Chính:* Đẩy lui toán quân càn quét và hạ chỉ huy đồn tiền tiêu.
  * *Phụ:* Bảo vệ 2 làng bản khỏi bị đốt phá (mỗi làng còn nguyên thưởng *Lương thảo*).
  * *Nhân vật/Support:* Dùng **Tâm công** của **Nguyễn Trãi** khiến ít nhất 1 đơn vị địch rời trận.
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
  * *Nhân vật/Support:* Cho **Lê Lợi** và **Nguyễn Trãi** đứng kề nhau ít nhất `3` lượt.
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
  * *Chính:* Giữ căn cứ qua `8` lượt và đánh bại toán quân phá thỏa ước.
  * *Phụ:* Không để mất kho lương nào.
  * *Nhân vật/Support:* **Lê Sát** và **Lưu Nhân Chú** cùng giữ cổng căn cứ ít nhất `2` lượt.
  * *Thử thách:* Kết thúc với *Sĩ khí* `>= 70`.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1–3 chuẩn bị (có thể đặt rào chắn); Lượt 4 địch tràn tới từ hai hướng; Lượt 8 thủ lĩnh địch xuất hiện.
* **Gợi ý xoay tua & Tài nguyên:** Sửa vũ khí sau màn sinh tồn; xoay tua **Lê Sát / Đinh Lễ** tùy hướng địch.
* **Ghi chú hội thoại / Support:** **Nguyễn Trãi** bàn kế lâu dài: “lấy yếu chống mạnh, lấy ít địch nhiều”.

#### Giai đoạn 2 — Tiến vào Nghệ An & Mở rộng vùng giải phóng (Chương 5–8)

##### Chương 5: Kế vào Nghệ An — Phá thành Đa Căng
* **Bối cảnh & Thời điểm:** Theo kế tiến vào Nghệ An (sử liệu khác ghi là của **Nguyễn Chích**), tháng 9 năm 1424 Lê Lợi chỉ huy quân và voi đánh úp đồn Đa Căng, Lương Nhữ Hốt chạy thoát; sau đó thắng ở Bồ Lạp, Trà Lân và dùng kế buộc thổ quan Cầm Bành mở thành đầu hàng.
* **Bản đồ & Cơ chế đặc thù:** Đồn gỗ trên gò, ruộng lúa và mương nước; **đánh úp ban đêm**: tầm nhìn địch giảm, các đơn vị địch đang ngủ không phản đòn ở lượt đầu tiên bị tấn công.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Chiếm đồn Đa Căng.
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
  * *Chính:* Vượt sông và hạ tướng giữ doanh trại Khả Lưu.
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
  * *Chính:* Đánh tan cánh quân Nhậm Năng và làm chủ vùng Tân Bình – Thuận Hóa, dồn quân Minh vào thành.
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
  * *Nhân vật/Support:* **Lưu Nhân Chú** giữ đèo không để đội địch nào vượt qua.
  * *Thử thách:* Không đội nào cạn *Lương thảo*.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1–4 ba mũi tiến song song; Lượt 5 một đội gặp phản kích mạnh; hội quân ở trung tâm.
* **Gợi ý xoay tua & Tài nguyên:** Phân đều *Support*: mỗi đội nên có ít nhất một cặp có quan hệ.
* **Ghi chú hội thoại / Support:** Thế cờ đảo chiều: từ bị vây sang chủ động vây địch.

#### Giai đoạn 3 — Tốt Động, Chi Lăng & Bình Ngô (Chương 9–12)

##### Chương 9: Tốt Động – Chúc Động — Phục kích đồng lầy
* **Bối cảnh & Thời điểm:** Tháng 10 năm 1426, Vương Thông dẫn hơn 10 vạn quân chia ba đường đánh ra. **Lê Lễ (Đinh Lễ)** và Lê Triện phục binh ở Tốt Động – Chúc Động; biết được kế bắn súng hiệu sau lưng của địch, quân ta nằm im cho địch tiến sâu rồi ba mặt đánh ra, chém thượng thư Trần Hiệp, nội quan Lý Lượng.
* **Bản đồ & Cơ chế đặc thù:** Ruộng lầy, bãi lau, cầu tre và đường đê hẹp; kỵ/bộ binh nặng của địch chịu phạt lớn ở ruộng lầy; **phục kích**: đơn vị đứng trong bãi lau bị ẩn tới khi tấn công.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Đánh tan cánh quân chủ lực và hạ chủ tướng địch.
  * *Phụ:* Phá `2` cầu tre để chia cắt đội hình địch.
  * *Nhân vật/Support:* **Đinh Lễ** tạt sườn đánh trúng đơn vị đang trên đường đê.
  * *Thử thách:* Mọi đòn đầu tiên của từng đơn vị ta đều là đòn phục kích.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1–3 địch dàn quân trên đê; Lượt 4 tín hiệu phục kích; Lượt 6 tàn quân tìm đường rút về thành.
* **Gợi ý xoay tua & Tài nguyên:** Ưu tiên **Đinh Lễ** hơn **Lê Sát** ở chương này.
* **Ghi chú hội thoại / Support:** Thắng lợi lớn đầu tiên trên đồng bằng, mở ra thế vây Đông Quan.

##### Chương 10: Vây thành Đông Quan — Thư dụ hàng
* **Bối cảnh & Thời điểm:** Lê Lợi đóng dinh ở Bồ Đề, ngày ngày lên lầu quan sát thành Đông Quan; **Nguyễn Trãi** ngồi hầu ở tầng hai, soạn thư từ qua lại. Các thành Nghệ An, Thuận Hóa, Tây Đô… đều nhận thư dụ hàng của Nguyễn Trãi.
* **Bản đồ & Cơ chế đặc thù:** Thành lớn nhiều cổng, hào nước và các thành vệ tinh; **Tâm công** mở rộng: có thể nhắm vào cả thành vệ tinh, mỗi thành hàng làm giảm *Sĩ khí* thành chính.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Giữ thế vây `12` lượt, chặn mọi đợt phá vây.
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
  * *Chính:* Hạ chủ tướng viện binh trong ải Chi Lăng.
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
  * *Chính:* Đẩy lui đạo quân ải Lê Hoa và hoàn thành hội thề.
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
  * *Chính:* Đánh bại toán quân thu thuế và hạ chỉ huy đồn.
  * *Phụ:* Kết thân `2` buôn làng (đưa đơn vị tới ô làng) để nhận thêm dân binh.
  * *Nhân vật/Support:* **Nguyễn Huệ** dùng Thần tốc giúp đồng minh tấn công ngay trong lượt đầu.
  * *Thử thách:* Hoàn thành trong `<= 8` lượt.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1–2 phá trạm thu thuế; Lượt 4 đồn chính phái lính tới; hạ chỉ huy kết thúc màn.
* **Gợi ý xoay tua & Tài nguyên:** Dùng **Nguyễn Lữ** giữ làng, **Nguyễn Huệ** và **Võ Văn Dũng** mở đường.
* **Ghi chú hội thoại / Support:** Khẩu hiệu “lấy của nhà giàu chia cho dân nghèo” và lời thề ba anh em là truyền thống dân gian, *Đại Nam thực lục* không chép; *Sơn Hà Lục* ghi rõ điều này.

##### Chương 2: Mở kho chia lương
* **Bối cảnh & Thời điểm:** Nghĩa quân xuống đồng bằng, phá kho lương của cường hào để chia cho dân, thanh thế lan rộng.
* **Bản đồ & Cơ chế đặc thù:** Làng quê lũy tre, kho lương có tường rào; **chia lương**: mỗi kho chiếm được có thể *giữ lại* (tăng *Lương thảo*) hoặc *chia cho dân* (tăng *Sĩ khí* và chiêu mộ dân binh).
* **Hệ thống nhiệm vụ:**
  * *Chính:* Chiếm kho lương trung tâm.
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
  * *Chính:* Mở cổng chính và chiếm chốt chỉ huy thành.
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
  * *Chính:* Đánh lui cánh quân phía chưa hòa hoãn.
  * *Phụ:* Giữ *Sĩ khí* `>= 40` suốt trận để phía hòa hoãn không trở mặt.
  * *Nhân vật/Support:* **Trần Quang Diệu** giữ cổng thành ít nhất `3` lượt.
  * *Thử thách:* Không mất ô thành nào.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1 chọn hướng; Lượt 3–6 tổng tấn công từ phía còn lại; Lượt 7 phía hòa hoãn dò xét.
* **Gợi ý xoay tua & Tài nguyên:** Dồn đơn vị nặng về một mặt, để *Wall* giữ mặt còn lại.
* **Ghi chú hội thoại / Support:** Sau trận, Hoàng Ngũ Phúc phong Nguyễn Huệ làm *Tây Sơn hiệu tiền phong tướng quân*. **Bùi Thị Xuân** và **Trần Quang Diệu** gặp nhau lần đầu trên mặt thành *(hư cấu)*.

#### Giai đoạn 2 — Nam chinh & Bắc tiến (Chương 5–8)

##### Chương 5: Cửa Cần Giờ — Vượt biển vào Gia Định
* **Bối cảnh & Thời điểm:** Tháng 3 năm 1782, **Nguyễn Nhạc** và **Nguyễn Huệ** đem vài trăm chiến thuyền vào cửa Cần Giờ. Quân chúa Nguyễn bày thủy trận ở Ngã Bảy; quân Tây Sơn nhân gió mạnh xông thẳng tới. (Trước đó, năm 1776–1777, Nguyễn Lữ và Nguyễn Huệ đã nhiều lần vào Gia Định.)
* **Bản đồ & Cơ chế đặc thù:** Biển ven bờ, cửa sông và bến cảng; **gió mùa**: hướng gió đổi mỗi `3` lượt, thuyền đi xuôi gió `+2 Move`, ngược gió `-1 Move`.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Phá thủy trận Ngã Bảy và chiếm bến Sài Gòn.
  * *Phụ:* Đốt `3` chiến thuyền đang neo bằng hỏa công.
  * *Nhân vật/Support:* **Thủy tướng Tây Sơn** và **Võ Văn Dũng** cùng tham gia một giao tranh.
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
  * *Nhân vật/Support:* **Nguyễn Huệ** hạ tướng Xiêm *(Chiêu Tăng / Chiêu Sương)*.
  * *Thử thách:* Mọi thuyền mai phục đều tấn công trong cùng một lượt.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1–3 thuyền nhỏ dụ địch; Lượt 4 tín hiệu phục kích; Lượt 6 địch cố quay đầu ngược dòng.
* **Gợi ý xoay tua & Tài nguyên:** Kết hợp thuyền nhẹ, pháo trên bờ và **Thủy tướng Tây Sơn**.
* **Ghi chú hội thoại / Support:** Đại Nam thực lục chép quân Xiêm chỉ còn vài nghìn người chạy về theo đường núi Chân Lạp. Sử nhà Nguyễn cũng chép kế mai phục do một người hàng là Lê Xuân Giác bày ra.

##### Chương 7: Tiến ra Phú Xuân
* **Bối cảnh & Thời điểm:** Tháng 5 năm 1786, **Nguyễn Huệ** đánh Phú Xuân, có **Nguyễn Hữu Chỉnh** (hữu quân), **Võ Văn Nhậm** (tả quân), **Nguyễn Lữ** đốc thủy quân. Trấn thủ họ Trịnh **Phạm Ngô Cầu** nhút nhát, có ý hàng; phó tướng **Hoàng Đình Thể** ra ngoài thành chống cự nhưng không được tiếp đạn dược.
* **Bản đồ & Cơ chế đặc thù:** Thành lũy kiên cố bên sông Hương, cửa Thuận An; **mưa lớn**: giảm *Hit* tầm xa và che giấu đơn vị di chuyển trong `2` lượt đầu.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Chiếm thành Phú Xuân.
  * *Phụ:* Chặn đường rút ra cửa biển của quân giữ thành.
  * *Nhân vật/Support:* **Bùi Thị Xuân** dùng voi chiến phá cổng gỗ.
  * *Thử thách:* Hoàn thành trong `<= 10` lượt.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1–2 mưa che bước tiến; Lượt 3 thủy quân vào cửa Thuận An; Lượt 4 Hoàng Đình Thể ra ngoài thành nghênh chiến (boss, không được tiếp tế: *Độ bền* vũ khí giảm gấp đôi); Lượt 6 nếu Hoàng Đình Thể đã gục, Phạm Ngô Cầu kéo cờ trắng trên thành, cổng chính tự mở.
* **Gợi ý xoay tua & Tài nguyên:** Phối hợp hai mũi thủy – bộ; giữ voi chiến cho cổng thành.
* **Ghi chú hội thoại / Support:** Ngã rẽ từ cuộc khởi nghĩa địa phương thành lực lượng làm chủ nửa đất nước. *(Bùi Thị Xuân phá cổng bằng voi và cơn mưa là hư cấu; sử chép Hoàng Đình Thể và hai con tử trận, Phạm Ngô Cầu ra hàng rồi bị giết.)*

##### Chương 8: Rạn nứt huynh đệ
* **Bối cảnh & Thời điểm:** Năm 1786, sau khi Huệ ra Bắc Hà, **Nguyễn Nhạc** nghi em phản mình. **Nguyễn Huệ** kể tội Nhạc, đem quân vây thành Quy Nhơn; viện binh từ Gia Định của **Đặng Văn Trấn** bị chặn bắt ở Phú Yên. Hai bên đánh nhau, thương vong nhiều, rồi giảng hòa: Huệ giữ từ Thăng Hoa, Điện Bàn trở ra Bắc.
* **Bản đồ & Cơ chế đặc thù:** Thành Quy Nhơn và vùng ven; **giao tranh không đổ máu**: hạ HP đơn vị phe Nhạc về `0` chỉ khiến họ *rút lui* chứ không tử trận, nhưng mỗi lần như vậy giảm *Sĩ khí* cả hai phe.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Áp sát chốt chỉ huy và giữ trong `2` lượt để buộc hai bên đàm phán.
  * *Phụ:* Khiến ít hơn `4` đơn vị phe đối diện rút lui.
  * *Nhân vật/Support:* Mở hội thoại *Support* B **Nguyễn Huệ ↔ Nguyễn Nhạc** trên chiến trường.
  * *Thử thách:* *Sĩ khí* kết trận `>= 60`.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1–4 tiến dần; Lượt 3 viện binh Đặng Văn Trấn xuất hiện ở mép Nam, phải chặn trước khi tới thành; Lượt 5 có tiếng kêu từ mặt thành; chiếm chốt dẫn tới cảnh giảng hòa.
* **Gợi ý xoay tua & Tài nguyên:** Ưu tiên đơn vị đẩy lùi/khống chế hơn đơn vị sát thương cao.
* **Ghi chú hội thoại / Support:** Nguyễn Nhạc rời đội hình sau chương này; cuộc chia ly anh em bi thương.

#### Giai đoạn 3 — Thần tốc ra Bắc & Đại phá Ngọc Hồi – Đống Đa (Chương 9–12)

##### Chương 9: Lên ngôi ở núi Bân & Tuyển quân Nghệ An
* **Bối cảnh & Thời điểm:** Tin quân Thanh chiếm Thăng Long được Nguyễn Văn Tuyết mang về Phú Xuân. Ngày 25 tháng chạp năm Mậu Thân (1788), **Nguyễn Huệ** đắp đàn trên núi Bân, lên ngôi **Quang Trung** rồi xuất quân. Tới Nghệ An, vua hỏi kế Nguyễn Thiếp và sai Hám hổ hầu tuyển quân, cứ ba suất đinh lấy một người, được hơn 1 vạn quân tinh nhuệ.
* **Bản đồ & Cơ chế đặc thù:** Vùng đồng bằng Nghệ An với nhiều làng; **tuyển quân**: mỗi làng giữ được `2` lượt thêm một đơn vị dân binh vào đội hình cho các chương sau; toán quân địch và thổ phỉ quấy phá.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Dẹp các toán quấy phá và giữ đại doanh `8` lượt.
  * *Phụ:* Tuyển quân ở ít nhất `4` làng.
  * *Nhân vật/Support:* **Nguyễn Huệ** thăng cấp lên *Hoàng đế Quang Trung* (sự kiện cốt truyện).
  * *Thử thách:* Không làng nào bị đốt phá.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1 lễ lên ngôi; Lượt 2–5 tuyển quân; Lượt 6 thổ phỉ đánh vào đại doanh.
* **Gợi ý xoay tua & Tài nguyên:** Phân tán *Flanker* ra các làng; giữ *Wall* ở đại doanh.
* **Ghi chú hội thoại / Support:** Lời dụ quân sĩ ở Nghệ An, khí thế ra quân.

##### Chương 10: Hành quân thần tốc & Phòng tuyến Tam Điệp
* **Bối cảnh & Thời điểm:** Tại núi Tam Điệp, Ngô Văn Sở và Phan Văn Lân mang gươm sau lưng xin chịu tội vì đã lui quân; Quang Trung biết kế lui giữ là của **Ngô Thì Nhậm** và khen là đúng. Ngày 30 tháng chạp, vua cho ăn Tết trước, chia quân làm năm đạo, hẹn mùng 7 vào Thăng Long. Theo *Lê triều dã sử*, quân đi theo lối ba người một tốp thay phiên võng nhau.
* **Bản đồ & Cơ chế đặc thù:** Màn **hành quân nhiều chặng** (`3` chặng nối tiếp); **luân phiên võng cáng**: đơn vị không tham chiến ở một chặng thì hồi phục và không tốn *Lương thảo*; đèo Tam Điệp có tầm nhìn xa.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Hội quân ở Tam Điệp rồi tiến ra Bắc; tới huyện Phú Xuyên phải bắt hết các toán do thám quân Thanh, không để tên nào chạy về báo tin.
  * *Phụ:* Hoàn thành cả `3` chặng mà không đơn vị nào hành quân `2` chặng liền nhau.
  * *Nhân vật/Support:* **Nguyễn Huệ ↔ Ngô Thì Nhậm** đạt *Support* A.
  * *Thử thách:* Tổng số lượt của ba chặng `<= 18`.
* **Luồng sự kiện & Nhịp lượt:** Chặng 1 đường đồng bằng Nghệ An – Thanh Hóa; Chặng 2 hội quân ở Tam Điệp (sự kiện Ngô Văn Sở, Phan Văn Lân xin chịu tội, tiệc khao quân 30 tháng chạp); Chặng 3 vượt sông Gián, sông Thanh Quyết, truy bắt do thám tới Phú Xuyên.
* **Gợi ý xoay tua & Tài nguyên:** Lập kế hoạch xoay tua trước khi vào màn; đây là bài kiểm tra quản lý quân số.
* **Ghi chú hội thoại / Support:** Lời hẹn “mùng 7 vào Thăng Long ăn Tết”.

##### Chương 11: Vây Hà Hồi & Trận Ngọc Hồi
* **Bối cảnh & Thời điểm:** Nửa đêm mồng 3 Tết Kỷ Dậu (1789), quân Tây Sơn vây kín đồn Hà Hồi, bắc loa gọi hàng; quân trong đồn sợ hãi ra hàng. Mờ sáng mùng 5, Quang Trung cưỡi voi đốc thúc, quân khiêng 20 bức ván ghép phủ rơm ướt tiến sát đồn Ngọc Hồi.
* **Bản đồ & Cơ chế đặc thù:** Chuỗi đồn lũy liên hoàn, chông sắt và hào sâu; **mộc bản**: mỗi bức ván do `10` người khiêng, giảm `50%` sát thương tầm xa/hỏa khí nhưng `-1 Move`, áp sát thì bỏ ván dùng đao ngắn; **gió đổi chiều**: quân Thanh phun khói lửa theo gió bắc, tới lượt `6` gió chuyển nam khiến khói lửa dội ngược vào đồn.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Hạ đồn Hà Hồi (không giao tranh nếu vây đủ `4` mặt) rồi phá đồn Ngọc Hồi.
  * *Phụ:* Chiêu hàng đồn Hà Hồi mà không đánh.
  * *Nhân vật/Support:* **Bùi Thị Xuân** dẫn tượng binh phá cổng Ngọc Hồi (theo truyền thuyết dân gian; *Hoàng Lê nhất thống chí* chép Quang Trung cưỡi voi đốc chiến và quân voi do đại đô đốc Bảo đem từ Đại Áng).
  * *Thử thách:* Không đơn vị nào gục trước hỏa lực của đồn.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1–3 vây Hà Hồi trong đêm; Lượt 4 chuyển cảnh rạng sáng mùng 5; Lượt 5–10 công phá Ngọc Hồi.
* **Gợi ý xoay tua & Tài nguyên:** Mang đủ mộc bản cho hàng đầu; *Độ bền* vũ khí sẽ bị thử thách nặng.
* **Ghi chú hội thoại / Support:** *Support* A **Bùi Thị Xuân ↔ Trần Quang Diệu** trước giờ công kích.

##### Chương 12: Đống Đa & Khúc khải hoàn
* **Bối cảnh & Thời điểm:** Cùng sáng mùng 5, **Đô đốc Long** đem hữu quân từ Nhân Mục đánh tan trại Khương Thượng, thái thú Điền Châu Sầm Nghi Đống thắt cổ chết (gò Đống Đa). Quân voi từ Đại Áng dồn tàn quân Thanh xuống đầm Mực. Giữa trưa, Quang Trung tiến vào Thăng Long, chiến bào nhuộm đen khói súng — trận cuối của Phần VII và của toàn bộ series.
* **Bản đồ & Cơ chế đặc thù:** Bản đồ lớn gồm cánh đồng, gò Đống Đa, cầu phao và bờ sông; **Kỳ binh**: Đô đốc Long xuất hiện từ cạnh bản đồ ở lượt `3`; cầu phao sập khi quá tải làm địch mất đường rút.
* **Hệ thống nhiệm vụ:**
  * *Chính:* Hạ đồn Đống Đa và đẩy lui chủ lực địch khỏi kinh thành.
  * *Phụ:* Giải phóng các phường trong kinh thành không để dân bị hại.
  * *Nhân vật/Support:* Toàn bộ nhân vật chủ chốt sống sót để mở khóa tư liệu tổng kết series.
  * *Thử thách:* Vào Thăng Long trong `<= 12` lượt với *Sĩ khí* `>= 80`.
* **Luồng sự kiện & Nhịp lượt:** Lượt 1–2 áp sát Đống Đa; Lượt 3 Kỳ binh xuất hiện; Lượt 6 địch tháo chạy, cầu phao sập; vào kinh thành kết thúc màn.
* **Gợi ý xoay tua & Tài nguyên:** Dồn mọi *Support* bậc A vào trận cuối.
* **Ghi chú hội thoại / Support:** Khép lại hành trình 7 phần bằng hình ảnh mùa xuân khải hoàn, lắng đọng về sự đánh đổi, lòng kiên định và khát vọng giữ gìn đất nước.

## 6. Lộ trình triển khai tiếp theo

1. **Chốt chỉ số cơ sở & Growth Rates** cho đội hình khởi đầu **Phần I** (Chương 1 & Chương 6) để làm bản chơi thử (MVP).
2. **Dựng cấu trúc dữ liệu mẫu (TypeScript/JSON)** cho nhiệm vụ, chương, đơn vị, vũ khí, ô địa hình, thủy triều và vòng lặp lượt đi.
3. **Thiết kế giao diện bàn cờ & thanh trạng thái** (*Sĩ khí*, *Lương thảo*, *Độ bền vũ khí*, *Support*) cho prototype.