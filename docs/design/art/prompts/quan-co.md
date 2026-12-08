# Prompt: quân cờ trên bản đồ

Quân cờ là hình nhỏ đứng trên ô, hiển thị khoảng **32–48 px**. Yêu cầu quan trọng nhất là **đọc được binh chủng nhờ dáng và vũ khí**, không nhờ màu. Hiện code vẽ quân bằng vòng tròn có chữ (xem `ban-do/` trong thư mục dự án); ảnh từ file này sẽ thay vòng tròn đó.

**Màu phe do code tô**, không vẽ vào ảnh: quân cờ tạo ra để khăn, cờ và khiên ở màu **trắng ngà trơn**; code tô màu phe (ta chàm lam, địch đỏ son, đồng minh tự hành xanh lục, trung lập vàng đất) và vẽ vòng đế dưới chân. Nhờ vậy một bộ hình dùng được cho cả ta lẫn địch cùng thời.

## 1. Khối quân cờ (dán sau khối phong cách chung)

```text
Single game unit token for a tactical map, a small standing figure seen from a high three-
quarter top-down angle, full body, {subject}. Chunky readable silhouette with slightly enlarged
head, hands and weapon, thick dark ink outline, flat colour fills with one soft shade, small
bronze gold highlights. Scarf, banner and shield cloth in plain off-white so they can be tinted
later. Figure centred, feet at 85% of the height, 12% empty margin, transparent background.
Square 1:1. Same style and outline thickness as the reference token.

Avoid: text, letters, background scenery, ground shadow larger than the feet, photorealism,
3d render, anime, chibi proportions, fantasy armour, glowing effects.
```

- Thông số: tạo 1024×1024, xuất `webp` 128×128 (và 64×64). **Thử thu còn 32 px**: vẫn nhận ra binh chủng thì đạt.
- Quy trình: tạo **Kiếm sĩ Phần 1** trước, duyệt, rồi đính kèm làm tham chiếu cho mọi quân cờ khác (“Keep: style, size, outline, pose framing. Change: …”).
- Một binh chủng có **một dáng chuẩn** cho cả 10 phần; mỗi phần chỉ đổi trang phục theo [chan-dung.md mục 2](chan-dung.md#2-trang-phục-theo-thời).
- Tư thế đứng chờ hướng **sang phải** (code lật ngang khi cần quay trái).

## 2. Binh chủng chung (phe ta và quân không tên)

`id` khớp `content/classes/tree.json`. Bậc 2–3 dùng chung dáng bậc 1 rồi thêm một chi tiết nhận biết (cột cuối).

| id | `{subject}` (bậc 1) | Bậc 2–3: thêm chi tiết |
| :--- | :--- | :--- |
| `kiem-si` | `a swordsman holding a straight single-edged sword forward, light lamellar vest, head wrap` | Kiếm thánh: hai tay cầm kiếm, khăn dài bay; Cấm vệ quân: thêm khiên tròn, giáp dày hơn |
| `thuong-binh` / `giao-binh` | `a spearman holding a long spear upright, round rattan shield on the back` | Thần thương tướng: mũi giáo lớn; Câu liêm vệ: giáo có móc câu liêm |
| `son-cuoc` / `phu-viet` | `a stocky highland axeman with a broad axe on his shoulder, bare arms, simple leather vest` | Mãnh tướng sơn lâm: rìu hai lưỡi; Trấn thủ: thêm giáo ngắn |
| `thuan-binh` | `a heavy infantryman behind a tall rectangular shield, spear tip above the shield, thick lamellar armour` | Thiết giáp tướng quân: giáp kín, mũ sắt |
| `khinh-ky` | `a light cavalryman on a small sturdy horse, spear held forward, leather armour` | Thiết kỵ xung phong: ngựa có giáp ngực; Du kỵ cung thủ: cung trên lưng |
| `quan-tuong` | `a war elephant with a driver holding a goad and a long spear on its neck, small wooden platform on the back` | Thiết tượng chiến tướng: giáp mặt voi; Tượng nỏ thủ: nỏ lớn trên bành |
| `cung-thu` | `an archer drawing a long bow, quiver at the hip` | Thần tiễn thủ: cung lớn; Nỏ liên châu vệ: nỏ có hộp tên trên thân |
| `thuy-binh` | `a small light war boat seen from above at an angle, two rowers and a spearman at the bow, curved prow` | Đô đốc thủy sư: thuyền lớn hơn có cờ; Yết Kiêu thủy quỷ: người lặn nửa mình dưới nước, cầm đục |
| `muu-si` | `a strategist in a long robe holding a folded fan and a scroll` | Đại quân sư: thêm kiếm đeo hông; Tế tửu: mũ quan, cuộn hịch |
| `thay-thuoc` | `a healer in a plain robe with a wooden staff and a gourd of medicine` | Thánh y: giỏ thảo dược; Pháp sư dân gian: bùa giấy vàng, chuông nhỏ |
| `nhac-cong` | `a war drummer with a bronze drum (trống đồng style) slung at the hip, drumstick raised` | Nhạc sư triều đình: trống lớn hơn, áo dài |
| `hoa-khi-thu` (Phần 7–10) | `a gunner holding a short bronze hand cannon on a wooden pole, smoking match cord` | Thần cơ xạ thủ: súng dài hơn; Phần 9–10: súng hỏa mai |
| `cong-thanh-su` (Phần 7–10) | `a crew of two beside a small bronze cannon on a wooden carriage` | Pháo binh công thành: pháo lớn |
| `nghia-binh` | `a peasant volunteer with a bamboo spear and a small bow on the back, straw sandals` | Nghĩa quân thống lĩnh: thêm kiếm và khăn dài |
| `muc-dong` (Phần 2) | `a village boy herding buffalo, holding a reed stalk like a flag and a short stick` | |
| `su-quan` (Phần 2) | `a local warlord in a robe over light armour, spear and a small personal banner` | |

**Chủ tướng** (Ngô Quyền, Đinh Bộ Lĩnh…) dùng quân cờ theo binh chủng của mình, thêm **viền vàng quanh đế** do code vẽ và một chi tiết riêng: cờ đuôi nheo nhỏ cắm sau lưng.

## 3. Quân địch theo phe

Quân địch người Việt (sứ quân, Trịnh, phủ chúa Nguyễn) dùng chung bộ ở mục 2. Quân ngoại bang cần bộ riêng vì dáng và vũ khí khác hẳn. Mỗi phe tạo đủ: bộ binh, cung/nỏ, kỵ (nếu có), thuyền, tướng.

| Phe | Ghi chú dáng | Đơn vị cần (theo `content/units/enemies-part-*.json`) |
| :--- | :--- | :--- |
| Nam Hán (P1) | `10th-century Southern Han soldier, lamellar armour, helmet with neck guard, halberd` | lính đồn, lính đao, cung thủ, lâu thuyền, thuyền nhẹ, thuyền vận tải |
| Tống (P3, P5) | `Song soldier, lamellar armour with cloth skirt, crossbow or spear` | lính, cung, nỏ, kỵ, thuyền chiến, lâu thuyền, công binh, xe lương |
| Chiêm Thành (P3, P5, P7) | `Cham warrior, bare chest, wrapped sampot, long shield and spear, gold armband` | lính, cung, voi chiến, thuyền chiến, thuyền lớn, thuyền lửa; thuyền sơn xanh của Chế Bồng Nga |
| Mông Cổ – Nguyên (P6) | `Mongol horse archer on a steppe pony, fur-trimmed helmet, composite bow` | kỵ xạ, kỵ binh, bộ binh, lính Nguyên, thuyền chiến, thuyền lớn, thuyền chỉ huy, thuyền lương |
| Minh (P8) | `Ming soldier, brigandine with studs, round helmet with tassel, crossbow or early hand gun` | lính, nỏ, kỵ, hỏa súng, thuyền chiến, thuyền lương, xe lương |
| Thanh (P10) | `Qing soldier, queue hairstyle, conical hat with red tassel, studded armour, matchlock` | lính, lính súng, kỵ, toán do thám |
| Xiêm (P10) | `18th-century Siamese soldier, pointed helmet, long shield` | lính, chiến thuyền, thuyền lớn |

## 4. Thú rừng (`content/units/wild.json`)

```text
Subject: a {animal} in an alert stance, side view turned slightly toward the viewer.
```

`tiger`, `leopard`, `wild boar`, `Asian black bear`, `wild Asian elephant`, `crocodile`, `shark with fin above water`, `domestic water buffalo`. **Thuồng luồng** là truyền thuyết: `a legendary river serpent (thuồng luồng) of Vietnamese folklore, long scaly body coiled in the water, no legs, not a Chinese dragon` và ghi nhãn truyền thuyết.

## 5. Vật thể đứng trên ô

Cùng khối quân cờ, đổi câu đầu thành `Single map object token`:

| Vật thể | `{subject}` |
| :--- | :--- |
| Tháp canh, tháp nỏ | `a small wooden watchtower on stilts with a thatched roof and a crossbow slot` |
| Cụm cọc | `a cluster of sharpened wooden stakes with iron tips, slanted, half in water` |
| Kho lương, xe lương | `stacked rice sacks under a thatched shelter` / `an ox cart loaded with rice sacks` |
| Trại, doanh trại | `a field tent camp with a banner pole` (phe ngoại bang đổi kiểu lều) |
| Ngục giam | `a wooden cage prison with a locked door` |
| Then cổng, đá chắn | `a heavy wooden gate bar` / `a pile of boulders blocking a path` |
| Rương, túi quan | `a small lacquered wooden chest with bronze fittings` / `a cloth pouch with strings of coins` |
