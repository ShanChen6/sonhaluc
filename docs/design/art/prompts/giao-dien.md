# Prompt: giao diện và biểu tượng

Theo [art-pipeline.md mục 1](../../art-pipeline.md#1-chia-việc-cái-gì-vẽ-tay-cái-gì-dùng-prompt), khung, nút và hộp hội thoại **dựng bằng SVG/CSS** để co giãn theo màn hình và đổi sắc theo phần. Prompt ở mục 1–2 chỉ để tạo **bản mẫu nhìn**; Claude dựng lại bằng code theo mẫu Shan duyệt. Biểu tượng (mục 3–6) thì dùng ảnh thật.

**Không chữ trong mọi ảnh giao diện**: chữ do code đặt (font Playfair Display SC, Cormorant SC theo [art-direction.md](../../art-direction.md#bộ-nhận-diện)), nên luôn đúng dấu.

## 1. Bản mẫu khung giao diện

```text
Game UI mockup element on a plain dark teal (#162a31) background, ornate but restrained:
{element}. Burnished bronze gold borders (#d9a441) with small cloud-scroll corner ornaments,
lacquer red (#a8301f) accents, aged parchment (#ecdcb6) inner panels, soft bevel and gentle
drop shadow, same style as the reference logo. Flat front view, symmetrical, empty of any text.
{ratio}.

Avoid: text, letters, numbers, icons inside the panel, fantasy gems, glowing neon, sci-fi,
heavy noise, 3d perspective.
```

| Thành phần | `{element}` | `{ratio}` |
| :--- | :--- | :--- |
| Hộp hội thoại | `a wide horizontal dialogue box: parchment panel with a gold double border, a small separate name plate tab on the top left in lacquer red with gold edge, a tiny gold wave ornament at the bottom right as the next indicator` | `4:1` |
| Khung chân dung | `a square portrait frame of bronze gold with cloud-scroll corners and a lacquer red name plate under it` | `1:1` |
| Bảng thông tin quân | `a vertical info panel: dark teal body with a gold border, a parchment header strip, thin gold divider lines for rows` | `2:3` |
| Nút chính | `a horizontal button: lacquer red plate with gold beveled border and small cloud ornaments at both ends`; tạo thêm bản `pressed` (tối hơn) và `disabled` (xám chàm) | `4:1` |
| Nút phụ | `a horizontal button: dark teal plate with a thin gold border` | `4:1` |
| Thanh menu trong trận | `a slim horizontal bar along the top of the screen: dark teal with a gold edge line and small seal-shaped slots` | `8:1` |
| Thẻ chương trên bản đồ chương | `a small round map marker seal: lacquer red disk with gold ring, and a second version in faded grey-teal for a locked chapter` | `1:1` |
| Khung kết quả trận | `a large scroll unrolled horizontally with wooden rollers capped in gold, parchment inside` | `16:9` |

## 2. Con trỏ, ô chọn

- Ô đang chọn, vùng đi (xanh), vùng đánh (đỏ): **code vẽ**, không cần ảnh.
- Con trỏ ô (nếu muốn ảnh): `a square selection cursor made of four bronze gold corner brackets with small cloud curls, transparent background, 1:1`.

## 3. Khối biểu tượng (dùng cho mục 4–6)

```text
Square game icon, ornate emblem in the style of the reference logo: one bold central object,
{object}, drawn with bronze gold outline and soft gradient, dark teal circular backdrop with a
thin gold ring, at most three details, accent colour {accent}. Centred, readable at 32 pixels,
transparent outside the circle. Square 1:1.

Avoid: text, letters, numbers, extra objects, glow, photorealism, 3d render.
```

- Thông số: tạo 1024×1024, xuất `webp` 128×128 và 64×64. Một bộ cùng một ảnh tham chiếu.

## 4. Biểu tượng vũ khí (loại vũ khí trong `content/weapons/`)

| Loại | `{object}` | `{accent}` |
| :--- | :--- | :--- |
| `sword` | `a straight single-edged Vietnamese sword (kiếm) diagonally` | `steel grey` |
| `spear` | `a long spear with a leaf-shaped blade and a red tassel` | `lacquer red` |
| `axe` | `a broad battle axe with a curved blade` | `bronze` |
| `bow` | `a long recurve bow with an arrow nocked` | `wood brown` |
| `crossbow` | `a crossbow with a bronze trigger mechanism (Cổ Loa style)` | `bronze` |
| `staff` | `a folded feather fan crossed with a scroll` | `parchment` |
| `boat-light` | `a small war boat with a curved prow seen from the side` | `river indigo` |
| `firearm` | `a short bronze hand cannon on a wooden pole with a smoking match` | `vermilion` |
| `siege` | `a bronze cannon on a wooden carriage` | `iron black` |

Tam giác khắc chế (kiếm → rìu → thương → kiếm) code vẽ bằng mũi tên quanh ba biểu tượng trên.

## 5. Biểu tượng vật phẩm

| Vật phẩm | `{object}` | `{accent}` |
| :--- | :--- | :--- |
| Thuốc trị thương | `a small clay medicine jar with a cloth stopper` | `jade green` |
| Thuốc nam | `a bundle of medicinal herbs tied with string` | `leaf green` |
| Lương khô | `a parcel of rice wrapped in a banana leaf` | `rice white` |
| Rượu khao quân | `a round clay wine jar with a ladle` | `amber` |
| Binh Phù | `a tiger-shaped bronze military tally split in two halves` | `bronze` |
| Chiến Mã Lệnh | `a horse-head token of lacquered wood on a cord` | `lacquer red` |
| Ấn Triện | `a square seal with a carved handle and a red ink impression beside it (no legible characters)` | `cinnabar red` |
| Thiên Mệnh Ấn | `a jade seal with a coiled dragon handle, soft light around it` | `imperial jade` |
| Vật liệu rèn | `a bar of iron and a hammer` | `iron grey` |
| Tiền (quan) | `a string of round bronze coins with square holes` | `bronze` |
| Rương | `a small lacquered chest with bronze fittings` | `lacquer red` |

## 6. Biểu tượng trạng thái, tài nguyên, kỹ năng

| Biểu tượng | `{object}` | `{accent}` |
| :--- | :--- | :--- |
| Lương (tài nguyên) | `a sack of rice with an ear of rice on it` | `straw gold` |
| Sĩ khí | `a war drum with drumsticks` | `lacquer red` |
| Hoảng loạn | `a broken banner pole` | `ash grey` |
| Khóa chân | `a rope snare around a stake` | `rope brown` |
| Ẩn nấp / tàng hình | `reeds parting with a half-hidden eye shape` | `reed green` |
| Cháy | `a stylised flame` | `vermilion` |
| Choáng | `three small spiral clouds circling` | `pale gold` |
| Tăng chỉ số / giảm chỉ số | `a gold upward arrowhead shaped like a spear tip` / `a downward one in red` | `gold` / `red` |
| Thủy triều lên / rút | `a wave rising over a stake` / `stakes exposed over mud` | `river indigo` |

Kỹ năng riêng của nhân vật (*Hịch Tướng Sĩ*, *Tâm Công*…) dùng cùng khối, `{object}` lấy từ hình ảnh gợi ý trong tên kỹ năng ở [cay-thang-cap.md](../../v10/cay-thang-cap.md#4-hệ-thống-kỹ-năng-đặc-trưng-class-skills). Viết khi làm phần kỹ năng chi tiết.
