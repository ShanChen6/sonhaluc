# Địa hình và vật phẩm trong trận

> Trạng thái: **tra cứu**, sinh từ `content/terrain/terrain.json`, `content/items/items.json`, `content/shop/shop.json` (07/12/2026). Mọi con số là **số tạm**.

## 1. Địa hình (26 loại)

Số trong bảng là điểm di chuyển tốn khi bước vào ô; "—" là không đi được. Né cộng vào tỉ lệ né, Thủ cộng vào phòng thủ của đơn vị đứng trên ô.

| Địa hình | Bộ | Kỵ | Nặng | Thuyền nhẹ | Thuyền lớn | Lội nước | Né | Thủ | Ghi chú |
| :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| Đồng bằng (`plain`) | 1 | 1 | 1 | — | — | 1 | +0 | +0 |  |
| Đường cái (`road`) | 1 | 1 | 1 | — | — | 1 | +0 | +0 |  |
| Rừng (`forest`) | 2 | 3 | 2 | — | — | 2 | +20 | +1 | lối hẹp |
| Gò đồi (`hill`) | 2 | 3 | 3 | — | — | 2 | +15 | +1 | tốn lương ×1.5, đất cao |
| Núi đá (`mountain`) | 3 | — | — | — | — | — | +30 | +2 | tốn lương ×1.5, đất cao |
| Đầm lầy (`swamp`) | 2 | 4 | 3 | 2 | — | 1 | +10 | +0 | lối hẹp, khó đi |
| Nước nông (`shallow-water`) | 3 | — | — | 1 | 2 | 1 | +0 | +0 | nước, khó đi |
| Sông sâu (`river`) | — | — | — | 1 | 1 | 2 | +0 | +0 | nước |
| Làng (`village`) | 1 | 1 | 1 | — | — | 1 | +10 | +1 | hồi 5% HP đầu lượt, làng |
| Lò rèn (`smithy`) | 1 | 1 | 1 | — | — | 1 | +5 | +0 | ghé được |
| Đồn lũy (`fort`) | 1 | 2 | 1 | — | — | 1 | +20 | +2 | hồi 10% HP đầu lượt, công sự |
| Sông (cọc ngầm dưới nước) (`stake-hidden`) | — | — | — | 1 | 1 | 2 | +0 | +0 | nước, ẩn |
| Bãi cọc lộ (`stake-revealed`) | — | — | — | 2 | — | 2 | +10 | +0 | nước |
| Bãi bồi (nước rút) (`mudflat`) | 2 | 3 | 2 | — | — | 1 | +5 | +0 | khó đi |
| Lũy đất (`rampart`) | 2 | — | 2 | — | — | 2 | +20 | +3 | công sự, đất cao |
| Cổng thành (mở) (`gate`) | 1 | 1 | 1 | — | — | 1 | +10 | +2 | công sự, lối hẹp |
| Cổng thành (đã khóa) (`gate-closed`) | — | — | — | — | — | — | +0 | +0 | công sự |
| Cửa động (`cave`) | 1 | — | 2 | — | — | 1 | +25 | +2 | ẩn, lối hẹp |
| Vách núi (lối động còn bịt) (`cave-sealed`) | — | — | — | — | — | — | +0 | +0 | đất cao |
| Bến đò (`ferry`) | 1 | 2 | 1 | 1 | 2 | 1 | +0 | +0 | nước |
| Đường đê (`dike`) | 1 | 1 | 1 | — | — | 1 | +5 | +0 | đất cao |
| Điện / chốt chỉ huy (`palace`) | 1 | 2 | 1 | — | — | 1 | +15 | +2 | hồi 10% HP đầu lượt, công sự |
| Vách đá (`cliff`) | — | — | — | — | — | — | +0 | +0 | đất cao |
| Tường thành (`citadel-wall`) | — | — | — | — | — | — | +0 | +0 | công sự |
| Bãi lau (`reeds`) | 2 | 3 | 3 | 2 | — | 1 | +15 | +0 | ẩn nấp, lối hẹp |
| Cầu tre (`bridge`) | 1 | 2 | 2 | 1 | — | 1 | +0 | +0 | lối hẹp |

Nhóm theo vai trò trên bản đồ:

- **Đất bằng, đường**: Đồng bằng, Đường cái, Đường đê, Cầu tre, Bến đò (bến đò là chỗ duy nhất cả bộ binh lẫn thuyền cùng đứng được).
- **Che chắn, chậm bước**: Rừng, Gò đồi, Núi đá (kỵ và quân nặng không lên được), Đầm lầy, Bãi lau (ẩn nấp: quân đứng trong lau chỉ bị đánh từ ô kề, cung nỏ đứng xa không bắn tới).
- **Nước**: Nước nông (bộ binh lội chậm), Sông sâu (chỉ thuyền và quân lội nước).
- **Ghé được**: Làng, Lò rèn, Cửa động, Bến đò (xem mục 2.1).
- **Hồi máu, công sự**: Làng (hồi 5%), Đồn lũy và Điện/chốt chỉ huy (hồi 10%, Thủ +2), Lũy đất (Thủ +3), Cổng thành mở/khóa, Tường thành, Vách đá, Cửa động và lối động còn bịt.
- **Đổi theo con nước** (khai báo trong file chương, `environment.overrides`): *bãi cọc* (`stake-field`: nước lên là Sông có cọc ngầm, nước rút là Bãi cọc lộ, thuyền lớn mắc cọc); *bãi triều* (`tidal-flat`: nước lên là Nước nông, nước rút là Bãi bồi); *chỗ cạn* riêng một chương (ví dụ `ford-lam` ở Phần 4 Ch.8: nước lên là Sông sâu, rút là Nước nông).
- **Đổi do kịch bản**: sự kiện chương có thể đổi ô giữa trận (`set-tiles`): đóng cổng, mở lối động, phá lũy.

### 1.1 Ai không vào được đâu

- **Sông sâu**: chỉ thuyền (nhẹ, lớn) và quân lội nước; bộ binh, kỵ, quân nặng không vào được. **Nước nông**: bộ binh lội chậm (3 điểm), kỵ và quân nặng không vào.
- **Núi đá**: chỉ bộ binh (3 điểm). **Vách đá, Tường thành, Cổng thành đã khóa, Vách núi bịt lối động**: không ai vào được.
- **Thuyền** chỉ đi trên nước, Đầm lầy, Bãi lau (thuyền nhẹ), Cầu tre (thuyền nhẹ đi dưới cầu) và Bến đò.

### 1.2 Chở quân bằng thuyền (Shan chốt 07/12/2026)

- Bộ binh, kỵ, quân nặng, quân lội nước đứng kề thuyền phe mình chọn **Lên thuyền**: rời bàn cờ, ngồi trên thuyền, hết lượt.
- Sức chở: **thuyền nhẹ 1 người, thuyền lớn 2 người**. Mỗi người trên thuyền làm thuyền **đi ít đi 1 ô** (tối thiểu 1). Bàn cờ ghi số người cạnh tên thuyền (ví dụ `TT+1`), thẻ thông tin ghi "Chở: …".
- Thuyền đi tới chỗ cần rồi chọn **Thả … lên bờ**, chọn ô đứng được kề thuyền; thả quân là hết lượt của thuyền, người được thả giữ lượt của mình (lên thuyền lượt này thì đã hết lượt).
- Người trên thuyền không đánh, không bị đánh, không tỏa hiệu ứng. **Thuyền chìm**: người trên thuyền bơi vào ô đứng được gần nhất (trong 2 ô), không có thì gục.
- Số chỗ và độ chậm ở `content/rules/constants.json` mục `boarding` (số tạm). Thử ở Phần 1 Ch.7 Khảo Sát Bạch Đằng.

Người dưới nước (07/12/2026): bơi chậm, khó né, không đánh trả; thuyền chìm thì người trên thuyền rơi xuống nước. Thủy chiến có dòng chảy, áp mạn cướp thuyền, đục thuyền: xem [combat-spec.md](../../implementation/combat-spec.md), mục Thủy chiến.

### 1.3 Vai trò quân (Shan chốt 07/12/2026)

Ngoài vòng Kiếm > Rìu > Giáo: **giáo khắc kỵ binh**, **Khiên binh** đỡ một nửa sát thương cung, nỏ, hỏa khí nhưng **bị rìu phá** (rìu ×1.5). Chi tiết: [combat-spec.md](../../implementation/combat-spec.md), mục Lớp vai trò.

## 2. Vật phẩm: kiếm ở đâu

### 2.1 Trong trận

- **Ghé (Shan chốt 07/12/2026)**: quân ta đứng trên ô ghé được rồi chọn lệnh Ghé trong menu hành động. Ghé **không hết lượt** (sau đó vẫn đánh hoặc chờ tại chỗ), mỗi ô chỉ ghé một lần mỗi trận, ô đã ghé vẽ mờ có dấu tích. Có hai loại đồ:
  - **Ngẫu nhiên**: theo địa hình, rút lại mỗi lần vào trận (thua rồi vào lại có thể không có). Bảng nằm ở trường `visit` của `content/terrain/terrain.json`:

    | Địa hình | Lệnh | Tỉ lệ có đồ | Đồ có thể nhận (trọng số) |
    | :--- | :--- | :-: | :--- |
    | Làng | Ghé làng | 60% | Lương thảo +5 (4) · Lương khô (3) · Thuốc trị thương (2) · 50 quan (1) |
    | Lò rèn (địa hình mới) | Vào lò rèn | 50% | 1 vật liệu rèn (3) · Kiếm sắt (2) · Giáo sắt (2) · Cung gỗ (1) |
    | Cửa động | Dò trong động | 40% | Thuốc trị thương (2) · 100 quan (2) · 2 vật liệu rèn (1) |
    | Bến đò | Hỏi nhà đò | 40% | Lương khô (2) · 50 quan (2) · Lương thảo +5 (1) |

  - **Cố định**: chương khai báo `finds` (ô, tên chỗ, món đồ); ghé là chắc chắn có. Bản đồ **không đánh dấu** ô nào có đồ (Shan 07/12/2026), người chơi tự dò; chỉ ô đã ghé được vẽ mờ có dấu tích. Nên đặt đồ cố định ở chỗ hợp lý (làng, lò rèn, kho, bến) để người chơi đoán được. Mẫu: Phần 1 Ch.1 (Lò rèn Đường Lâm: Giáo sắt; Nhà trưởng làng: Thuốc trị thương), Ch.4 (Nhà trưởng làng, Kho bến đò).
  - Đồ dùng, vũ khí vào túi người ghé nếu còn chỗ (NPC không có túi); túi đầy, hoặc là tiền, vật liệu thì **về kho chung khi thắng trận** (thua thì mất). Lương thảo cộng ngay.
- **Rương trên bản đồ** (ô vàng nhỏ, hiện rõ): bước vào ô là nhặt. **Rương chắc chắn có một món đồ hiếm, xịn hơn đồ ghé được** (Shan chốt 07/12/2026): vũ khí tốt hơn hàng thường, vật phẩm thăng cấp, nhiều tiền hoặc vật liệu. Rương còn tính vào nhiệm vụ kiểu "Mở 2 rương" và có thể kèm Lương thảo. Khai báo ở trường `loot` của `items` trong file chương. Hiện có:

  | Chương | Rương | Đồ bên trong |
  | :--- | :--- | :--- |
  | P1 Ch.1 | Rương lúa giấu · Rương binh khí | Rượu khao quân (kèm Lương thảo +5) · Đao phủ việt |
  | P1 Ch.10 | Kho vật liệu | 3 vật liệu rèn |
  | P2 Ch.5 | Ba rương trong động | Nỏ · Rượu khao quân (kèm Lương thảo +6) · Binh Phù |
  | P2 Ch.10 | Bốn hòm thuế | 300, 300, 300, 500 quan |
  | P10 Ch.3 | Kho hỏa khí | Hỏa hổ |

  Từ 07/12/2026 mỗi chương Phần 1 thêm một rương đồ hiếm (`ruong-hiem`, đặt ở góc xa quân ta), một lò rèn và một chỗ có đồ cố định (nhà dân, lò rèn) nếu bản đồ có làng hoặc thành.

  Các ô nhặt khác (người bị trói, mật thư, bản đồ, nền công trình, chỗ cắm cọc…) là vật phẩm nhiệm vụ, không có đồ.
- **Đồ mang theo**: mỗi nhân vật chủ chốt có túi 4 ô (ngoài vũ khí đang cầm). Dùng đồ, trao đổi trong trận không hết lượt.
- Địch **không rơi đồ** khi bị hạ.

### 2.2 Sau trận

- **Thắng chương**: 300 quan; mỗi nhiệm vụ phụ, nhân vật, tinh thông đạt thêm 100 quan.
- **Phần thưởng nhiệm vụ** (ghi trong file chương): vật liệu rèn (335 chỗ), đồ dùng hoặc vật phẩm thăng cấp (99 chỗ), vũ khí (23 chỗ).
- **Khu thao luyện**: quan theo bậc khó (giảm dần khi đánh lại nhiều lần), vật liệu ở lần thắng đầu.

### 2.3 Cửa hàng (màn chuẩn bị)

| Loại | Món (giá, quan) |
| :--- | :--- |
| Đồ dùng | Thuốc trị thương hồi 10 HP, 3 lần (300) · Thuốc nam hồi 20 HP, 3 lần, từ Phần 7 (700) · Lương khô +5 Lương thảo (200) · Rượu khao quân +5 Sĩ khí (400) |
| Vũ khí | Kiếm sắt, Giáo sắt (400) · Giáo kỵ, Đao phủ việt (500) · Cung gỗ (400) · Nỏ (600) · Quạt lệnh (300) · Đại đao, nửa sau mỗi phần (900) · Hỏa súng, Phần 7–10 (1200) · Hỏa hổ, Phần 10 (1500) |
| Khác | Vật liệu rèn (250) · Binh phù, Chiến mã lệnh, Ấn triện: vật phẩm thăng cấp, nửa sau mỗi phần (3000) |

Bán lại được 50% giá mua (đồ đã dùng bớt thì tính theo số lần còn lại).
