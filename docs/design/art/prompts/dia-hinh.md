# Prompt: ô địa hình

Bàn cờ là **một trang bản đồ giấy cũ kẻ lưới** ([art-direction.md](../../art-direction.md#nguyên-tắc)). Mỗi ô địa hình là một ô vuông vẽ trên giấy đó, nhìn **thẳng từ trên xuống** (không isometric). Mỗi loại khác nhau cả **hình vẽ** lẫn màu, để người khó phân biệt màu vẫn chơi được. Hiện code vẽ ô bằng màu phẳng và nét đơn giản (xem `ban-do/` trong thư mục dự án).

Prompt tạo ô liền mạch khó ghép đúng, nên với ô địa hình **ảnh tạo ra là bản mẫu**: Claude cắt, chỉnh mép cho ghép liền, hoặc vẽ lại thành SVG theo mẫu ([art-pipeline.md mục 1](../../art-pipeline.md#1-chia-việc-cái-gì-vẽ-tay-cái-gì-dùng-prompt)).

## 1. Khối ô địa hình (dán sau khối phong cách chung)

```text
Single square map tile for a top-down tactical game, drawn directly on aged parchment as part of
an antique hand-painted atlas, viewed straight from above (orthographic, no perspective).
{subject}. Map-ink linework in warm brown (#5b3d22) with soft watercolour fills, symbols large
enough to read at 48 pixels, edges seamless so the tile repeats in every direction, no border,
no grid line. Square 1:1.

Avoid: text, letters, perspective view, isometric view, 3d render, photorealistic, frame,
drop shadow, characters, units.
```

- Thông số: tạo 1024×1024, xuất `webp` 128×128 (hoặc theo cỡ ô code chốt). Thử đặt 3×3 ô cạnh nhau xem có lộ đường nối không.
- Tạo **bộ Phần 1 trước** (màn Bạch Đằng, Phần 1 Ch.6), duyệt, rồi lấy làm ảnh tham chiếu cho các ô còn lại.
- Ô có **chuyển tiếp** (bờ sông, mép rừng) để Claude làm bằng code (mặt nạ mép), không cần prompt riêng.

## 2. 26 loại địa hình

`id` khớp `content/terrain/terrain.json`. Cột “Ký hiệu” là hình vẽ phải có để phân biệt không cần màu.

| id | Tên | `{subject}` | Ký hiệu |
| :--- | :--- | :--- | :--- |
| `plain` | Đồng bằng | `open paddy and grass land: pale parchment with faint short grass strokes and a few rice-field dikes` | vài nét cỏ thưa |
| `road` | Đường cái | `a packed earth road crossing the tile, two thin parallel ink lines with dotted wheel ruts` | hai nét song song |
| `forest` | Rừng | `dense tropical forest: several rounded tree crowns drawn as ink loops with green wash, small trunks` | tán cây tròn chồng |
| `hill` | Gò đồi | `low rolling hills drawn as two or three soft humps with hatching on one side, olive-ochre wash` | gò thấp gạch bóng |
| `mountain` | Núi đá | `steep limestone karst peaks drawn as tall jagged ink peaks with deep teal wash, like the Hoa Lư mountains` | đỉnh nhọn cao |
| `swamp` | Đầm lầy | `marshland: muddy brown-green wash with tufts of grass and small horizontal water dashes` | cụm cỏ + gạch nước ngắn |
| `shallow-water` | Nước nông | `shallow water: light blue-green wash with a few short wave curls and visible sand ripples` | sóng nhỏ thưa |
| `river` | Sông sâu | `deep river water: darker indigo-teal wash filled with rows of engraved spiral wave crests` | sóng xoắn dày |
| `village` | Làng | `a Vietnamese village seen from above: three small thatched roofs and a bamboo hedge ring (lũy tre)` | mái tranh + lũy tre |
| `smithy` | Lò rèn | `a small thatched forge with an anvil symbol and a curl of smoke` | đe và khói |
| `fort` | Đồn lũy | `a square earthen fort with a wooden palisade and a small banner, seen from above` | hình vuông có cọc rào |
| `stake-hidden` | Sông cọc ngầm | `deep river water identical to the river tile but with very faint dark points under the surface` | như sông, chấm mờ |
| `stake-revealed` | Bãi cọc lộ | `exposed river bed at low tide with rows of sharpened wooden stakes pointing up` | hàng cọc nhọn |
| `mudflat` | Bãi bồi | `wet mudflat at ebb tide: grey-brown wash with shallow puddles and bird footprints` | vũng nước + vết chân |
| `rampart` | Lũy đất | `a thick earthen rampart running across the tile, raised bank with hatching and a palisade on top` | dải đất cao có cọc |
| `gate` | Cổng thành mở | `a citadel gate tower seen from above with open wooden doors` | cổng mở |
| `gate-closed` | Cổng thành khóa | `the same gate with the doors shut and a heavy bar across` | cổng có then |
| `cave` | Cửa động | `a dark cave mouth in a limestone cliff, black opening with rock outline` | lỗ đen |
| `cave-sealed` | Vách núi bịt | `a limestone cliff face with a pile of boulders where a cave entrance is blocked` | đá chất đống |
| `ferry` | Bến đò | `a wooden landing jetty at the water's edge with a small ferry boat tied to it` | cầu bến + đò |
| `dike` | Đường đê | `a raised river dike: a long embankment with sloped sides and a footpath on top` | dải đê hai mép dốc |
| `palace` | Điện, chốt chỉ huy | `a command hall seen from above: tiled roof with curved ridge ends, courtyard, banner` | mái ngói cong |
| `cliff` | Vách đá | `a sheer cliff drawn as dense vertical rock strokes and dark shading` | nét đá dọc dày |
| `citadel-wall` | Tường thành | `a thick stone or brick citadel wall running across the tile, crenellations seen from above` | răng cưa tường |
| `reeds` | Bãi lau | `a reed bed: tall reed stalks with feathery plumes in pale ochre over shallow water` | bông lau |
| `bridge` | Cầu tre | `a narrow bamboo bridge over water, lashed poles drawn in ink` | cầu tre buộc dây |

## 3. Sắc theo phần

Giấy và nét giữ nguyên ở mọi phần. Chỉ đổi sắc nhấn theo [art-direction.md](../../art-direction.md#nguyên-tắc) bằng một câu thêm vào cuối `{subject}`: `Overall tint: slightly {accent}.` Ví dụ Phần 8 Lam Sơn: rừng và núi đậm xanh hơn; Phần 10: đồng bằng có hoa đào lác đác (mùa xuân Kỷ Dậu).

## 4. Lớp môi trường

Thủy triều, sương mù, mưa, lửa, gió **do code PixiJS vẽ** đè lên bản đồ, đổi theo lượt. Không cần prompt. Nếu muốn vân mẫu cho lửa hoặc sương:

```text
Seamless texture of {effect} painted in the same antique atlas style, semi-transparent wash
on a plain background, tileable. Square 1:1.
```

`{effect}`: `drifting mist bands drawn as soft ink-wash swirls` / `flames drawn as stylised curling fire tongues in vermilion and gold, like decorative fire on old maps`.

## 5. Tranh toàn cảnh bản đồ (tùy chọn)

Thay vì ghép ô, có thể vẽ **cả bản đồ một chương** thành tranh rồi đặt lưới lên. Cách này đẹp hơn nhưng phải khớp đúng ô với dữ liệu chương. Chỉ làm khi bản đồ chương đã chốt; dùng ảnh chụp bản đồ hiện có trong `ban-do/` làm ảnh tham chiếu bố cục (“Keep: the exact layout of terrain areas. Change: the drawing style to the antique atlas style.”), và Claude kiểm tra từng ô trước khi dùng.
