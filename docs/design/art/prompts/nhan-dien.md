# Prompt: nhận diện, màn tiêu đề, bìa phần

Ảnh gốc làm chuẩn: logo núi sông ([public/brand/logo.webp](../../../../public/brand/logo.webp)) và thumbnail sách bản đồ ([src/app/opengraph-image.jpg](../../../../src/app/opengraph-image.jpg)). Đính kèm một trong hai làm **ảnh tham chiếu phong cách** cho mọi prompt trong file này.

Dán **khối phong cách chung** ([art-pipeline.md mục 3](../../art-pipeline.md#3-khối-phong-cách-chung-dán-vào-đầu-mọi-prompt)) trước mỗi prompt. Riêng ảnh không gắn với một phần (màn tiêu đề, nền chàm), thay `{era}` bằng `Vietnamese history from the 10th to the 18th century`.

## 1. Màn tiêu đề (không chữ)

Chữ SƠN HÀ LỤC do code đặt lên (dùng ảnh logo đã tách nền), nên tranh để trống chỗ chữ.

```text
Wide key art for the title screen of a historical strategy game. Centre: a large open antique
atlas lying slightly tilted, its two parchment pages showing a hand-drawn map of Vietnam from the
northern mountains to the Mekong delta, with a compass rose, faint grid lines, small red seal
marks at battle sites, and the Hoàng Sa and Trường Sa archipelagos drawn as small island groups
in the East Sea. Around the book: deep teal mountain ranges outlined in bronze gold, golden
auspicious clouds with spiral curls, curling teal waves with gold crests in the foreground, two
distant watchtowers with small signal fires. Lower third left empty as a calm band of dark teal
waves for the game title. Dark teal background with a faint map grid and a soft central glow.
16:9.

Avoid: any text or letters on the image, watermark, photorealistic, 3d render, neon, Chinese
imperial palace, pagoda towers of Japanese style.
```

- Thông số: 16:9, tạo 2560×1440, xuất `webp` 1920×1080 và bản dọc cho điện thoại (xem mục 1b).
- Kiểm tra: bản đồ **có Hoàng Sa và Trường Sa**; đường bờ biển đúng hình chữ S, không thừa bán đảo.

### 1b. Màn tiêu đề bản dọc (điện thoại)

```text
Tall key art, same scene as a vertical composition: the open atlas in the upper half seen from
above, map of Vietnam with Hoàng Sa and Trường Sa, teal mountains and golden clouds on both sides,
curling waves filling the lower half with an empty calm area for the title. 9:16.
```

## 2. Nền chàm có lưới (nền chung cho menu)

```text
Seamless background texture: very dark teal (#162a31) surface like an old navigator's chart,
thin faded map grid lines (#3b5a5c), faint coastline contours and a few very subtle cloud
scroll engravings in slightly lighter teal, gentle vignette. Flat, low contrast, no focal object,
tileable on all edges. Square 1:1.

Avoid: text, compass, bright colours, high contrast, noise grain.
```

- Thông số: 1024×1024, xuất `webp` 512×512 lặp ô. Code đã có nền `.scene-cham` vẽ bằng CSS; ảnh này chỉ thay khi Shan thấy đẹp hơn.

## 3. Ấn son 山河錄

```text
A square red cinnabar seal stamp impression, as if pressed on parchment, three Chinese
characters 山 河 錄 arranged vertically in seal script, characters left in paper colour and
the background solid lacquer red (#a8301f), slightly uneven ink edges like a real stamp,
thin border. Plain off-white background. Square 1:1.

Avoid: extra characters, modern font, shadow, 3d.
```

- Kiểm tra: đúng ba chữ 山河錄, không thêm chữ thứ tư (thumbnail gốc từng có chữ 火 thừa). Nếu sai, Claude dựng lại bằng font.

## 4. Huy hiệu tròn (biểu tượng ứng dụng, ảnh chờ)

Bản logo đã có. Prompt dưới dùng khi cần biến thể không chữ (ví dụ huy hiệu cho từng phần):

```text
Round emblem medallion: thick burnished gold ring, inside a dark teal field with {motif}, small
red sun, curling golden waves at the bottom, bronze gold outlines, soft bevel and gentle drop
shadow, same style as the reference emblem. Transparent background. Square 1:1.

Avoid: text, letters, extra rings, glow, photorealism.
```

| Phần | `{motif}` |
| :--- | :--- |
| 1 | `rows of sharpened wooden stakes rising from a river at low tide` |
| 2 | `a reed flag (bundle of reeds tied as a banner) over limestone peaks of Hoa Lư` |
| 3 | `a war boat on a river and a mountain pass` |
| 4 | `a golden dragon rising over a walled city by a river` |
| 5 | `an earthen rampart along a river with a single banner` |
| 6 | `a raised sword over river stakes and waves` |
| 7 | `a setting sun behind a stone citadel gate and a small bronze hand cannon` |
| 8 | `a sword emerging from a lake and forest mountains` |
| 9 | `a long earthen wall crossing hills to the sea` |
| 10 | `a peach-red banner on a galloping horse over a spring field` |

## 5. Bìa phần (màn chọn phần)

Mỗi phần một tranh ngang, dùng ở `PART_SELECT` và đầu phần. Tranh là **một trang mở của cuốn sách bản đồ** cho thấy vùng đất và trận lớn của phần, với sắc chủ đạo của phần ([art-direction.md](../../art-direction.md#nguyên-tắc)).

```text
Wide illustration framed as a double page of the antique atlas-chronicle Sơn Hà Lục, parchment
with faint grid and map ink, bronze gold decorative corners. Painted vignette in the centre:
{scene}. Small red seal marks on the map at the battle sites. Dominant accent colour {accent}.
Edges of the page fade into the dark teal background with golden clouds. Leave the top band
plain for a title added later. 16:9.

Avoid: text, letters, numbers, watermark, photorealistic, 3d render, anime.
```

| Phần | `{era}` | `{scene}` | `{accent}` |
| :--- | :--- | :--- | :--- |
| 1 Sóng Dậy Bạch Đằng Giang | xem bảng `{era}` | `the Bạch Đằng estuary at ebb tide: rows of iron-tipped wooden stakes emerge from the water, large Southern Han warships stuck and listing, small Vietnamese boats with indigo banners closing in, limestone hills on the banks` | `deep river indigo` |
| 2 Cờ Lau Dựng Đế Nghiệp | | `a young leader and village boys holding reed banners on a riverbank, behind them the limestone peaks of Hoa Lư and a small walled citadel tucked between mountains` | `reed green and marsh brown` |
| 3 Phá Tống Bình Chiêm | | `a river battle at Bạch Đằng with Song ships, and in a side vignette a mountain pass at Chi Lăng; banners of the Early Lê army` | `brick red and sea blue` |
| 4 Chiếu Dời Đô Khai Sáng | | `royal boats sailing up the Red River toward the walled city of Đại La at dawn, a golden dragon shape in the clouds above the city (legend of Thăng Long)` | `earth gold and jade green` |
| 5 Nam Quốc Sơn Hà | | `a long earthen rampart and bamboo palisade along the Như Nguyệt river at night, Song army camps with many torches on the far bank, a lone temple on the near bank` | `jade green and river silver` |
| 6 Hào Khí Đông A | | `the Bạch Đằng river in 1288: stakes in the water, burning Yuan junks, Trần war boats with red banners, a general on a hill watching` | `vermilion red` |
| 7 Hoàng Hôn Triều Trần | | `a late Trần citadel gate of stone under a sunset sky, war boats on a river below carrying small bronze hand cannons, a river battle against Champa ships in the distance` | `dusk purple and stone grey` |
| 8 Bình Ngô Đại Cáo | | `insurgent troops marching out of forested Lam Sơn mountains in mist, war elephants among them, and a narrow pass at Chi Lăng with Ming troops below` | `forest green` |
| 9 Trường Lũy Trấn Nam | | `a long earthen wall (Lũy Thầy) crossing green hills from the mountains to the sea in Quảng Bình, bronze cannons on the wall, the Nhật Lệ river mouth` | `rampart brown and central coast blue` |
| 10 Áo Vải Cờ Đào | | `a spring dawn after battle near Thăng Long: peasant-army soldiers with peach-red banners, war elephants and wooden shields covered in straw, Qing forts smoking in the distance, peach blossoms` | `peach red and earth brown` |

- Thông số: 16:9, tạo 2560×1440, xuất `webp` 1600×900.
- Phần 4: rồng bay là **truyền thuyết** Thăng Long; vẽ như hình mây, không vẽ rồng thật đứng giữa trận.
- Phần 10: ván phủ rơm ướt là chi tiết trong *Hoàng Lê nhất thống chí* (tiểu thuyết lịch sử); ghi nguồn khi đưa vào thư viện.

## 6. Ảnh chia sẻ, ảnh chờ tải

- Ảnh chia sẻ (OG): đang dùng thumbnail sách bản đồ. Không cần prompt mới.
- Ảnh chờ tải giữa các màn: dùng huy hiệu phần (mục 4) xoay nhẹ bằng code, không cần tranh riêng.

## 7. Ảnh hero trang landing (nền gỗ tối, 08/12/2026)

Shan 08/12/2026: thumbnail sách bản đồ không hợp làm hero và lệch màu trang; hero phải đại diện **cả dự án** (mười phần), không lấy riêng một trận. Trang landing theo chất nền Cờ Lau (`.scene-go`: nền mực `#17110e`, khung gỗ `#2b1f15`–`#1a120c` viền đồng `#6b4a22`, sơn mài `#8f241d`, thếp vàng `#d4a24c`). Ảnh không chứa chữ; logo, khẩu hiệu và nút do code đặt đè lên giữa.

```text
Key art for a Vietnamese historical strategy game spanning the 10th to the 18th century: one
continuous panoramic landscape of Vietnam unrolled like a horizontal hand scroll, a winding river
leading from northern limestone mountains on the left to the southern coast on the right. Along
the river, small scenes from different eras blend into one another without borders: rows of
wooden stakes in a tidal estuary, a field of white reed flowers with a reed banner, a walled
citadel with a curved gate tower, war boats on a wide river, red banners on a hill fort, jungle
mountains with a hidden camp, a long earthen rampart by the sea, and peach blossom trees in early
spring at the far end. Tiny figures only, no recognizable faces. Rendered like a Đông Hồ woodblock
print painted on dark lacquered wood: flat shapes, bold dark outlines, limited palette of lacquer
red (#8f241d), gilded gold (#d4a24c), aged paper cream (#ecdcb6) and muted jade teal (#3e8a7a),
gold auspicious cloud scrolls drifting between the scenes, visible wood grain. The whole image
sits on a very dark ink-brown background (#17110e) and fades softly into it on all edges, no frame.
21:9.

Avoid: any text or letters, watermark, photorealistic, 3d render, glossy CGI, neon, modern
buildings, Chinese or Japanese palace architecture, samurai armour, a single dominant battle.
```

- Thông số: 21:9, tạo 3072×1316, xuất `webp` 2560×1097 vào `public/brand/hero.webp`; code phủ lớp tối phía dưới cho chữ dễ đọc. Bản dọc điện thoại: thay `horizontal hand scroll … left … right` bằng `vertical scroll, north at the top, south at the bottom`, và `21:9` bằng `9:16` → `public/brand/hero-doc.webp`.
- Tám cảnh ứng với các phần: cọc Bạch Đằng (I), cờ lau (II), thành Thăng Long (IV), thuyền chiến sông Như Nguyệt (V), đồn Đông A (VI), trại Lam Sơn (VIII), lũy Thầy (IX), hoa đào Đống Đa (X).
- Kiểm tra: cảnh liền một mạch theo dòng sông, không cảnh nào nổi trội; không hỏa khí lớn; không chữ; mép tối dần khớp nền.

### 7b. Slider hero theo từng phần (08/12/2026)

Shan 08/12/2026: hero làm dạng **slide ảnh trượt ngang, mỗi phần một ảnh**; tranh sông núi chung (mục 7, đã có: `public/brand/hero.webp`) làm slide mở đầu. Cùng phong cách với tranh chung để các slide liền mạch. Chữ (số phần, tên phần, nút) do code đặt ở **góc dưới bên trái**, nên giữ vùng đó tối và yên.

Khối chung (dán trước mỗi cảnh, thay `{scene}` và `{accent}`):

```text
Key art for one chapter of a Vietnamese historical strategy game, in the style of a carved and
lacquered wooden folk panel, like a Đông Hồ woodblock print painted on dark lacquered wood: flat
shapes, bold dark outlines, visible wood grain, gold auspicious cloud scrolls. Limited palette of
lacquer red (#8f241d), gilded gold (#d4a24c), aged paper cream (#ecdcb6), muted jade teal
(#3e8a7a), with {accent} as the dominant colour of this scene. Scene: {scene}. Tiny figures only,
no recognizable faces. The image sits on a very dark ink-brown background (#17110e) and fades
softly into it on all edges, no frame. Keep the lower-left quarter dark and calm. 21:9.

Avoid: any text or letters, watermark, photorealistic, 3d render, glossy CGI, neon, modern
buildings, Chinese or Japanese palace architecture, samurai armour, rising sun flag.
```

| Phần | `{scene}` | `{accent}` |
| :--- | :--- | :--- |
| 1 Sóng Dậy Bạch Đằng Giang (938) | `the Bạch Đằng estuary at ebb tide, rows of sharpened wooden stakes emerging from the water, large Southern Han warships stuck and listing on the stakes, small Vietnamese boats closing in, limestone hills on both banks` | `deep river indigo (#2c4a6e)` |
| 2 Cờ Lau Dựng Đế Nghiệp (968) | `a field of white reed flowers by a river, village boys carrying reed banners in a mock battle, behind them the limestone peaks of Hoa Lư with a small walled citadel tucked between the mountains` | `reed green (#7a8a4a)` |
| 3 Phá Tống Bình Chiêm (981) | `the narrow Chi Lăng mountain pass, Song cavalry trapped below steep cliffs, Early Lê soldiers rolling logs and stones from the ridges, banners on both heights` | `brick red (#9a4a32)` |
| 4 Chiếu Dời Đô Khai Sáng (1010) | `royal boats sailing up the Red River toward the earthen walls of Đại La at dawn, a dragon shape formed only by golden clouds above the city` | `earth gold (#c49a45)` |
| 5 Nam Quốc Sơn Hà (1077) | `a bamboo palisade and earthen rampart along the Như Nguyệt river at night, Song army camps with many torches on the far bank, a small temple on the near bank, defenders on the rampart` | `jade green (#3e8a7a)` |
| 6 Hào Khí Đông A (1288) | `the Bạch Đằng river at night in 1288, Yuan junks burning among stakes in the water, Trần war boats with red banners, a commander watching from a hill` | `vermilion red (#b0331f)` |
| 7 Hoàng Hôn Triều Trần (1390) | `a late Trần stone citadel gate under a dusk sky, Trần war boats on the river below firing small fire-lances, Champa war boats in the distance` | `dusk purple (#5e4a6b)` |
| 8 Bình Ngô Đại Cáo (1418–1428) | `insurgent troops marching out of misty forested Lam Sơn mountains, war elephants among them, a narrow pass ahead with Ming camps far below` | `forest green (#3f6b3a)` |
| 9 Trường Lũy Trấn Nam (1630s) | `a long earthen rampart crossing green hills from the mountains to the sea in Quảng Bình, small bronze cannons on the wall, the Nhật Lệ river mouth with sailing boats` | `rampart brown (#8a6236)` |
| 10 Áo Vải Cờ Đào (1789) | `a spring dawn near Thăng Long after battle, peasant-army soldiers with peach-red banners, war elephants and wooden shields covered in straw, smoking Qing forts in the distance, peach blossoms in the foreground` | `peach red (#c8493c)` |

- Thông số: 21:9, tạo 3072×1316 (cùng tỉ lệ tranh chung 1916×821), lưu vào `thiet-ke/anh-tao/hero-phan-NN-v1.png`. Claude xuất `webp` vào `public/brand/hero/phan-N.webp`.
- Kiểm tra chung: không chữ; không cờ mặt trời; góc dưới trái tối, đủ chỗ cho chữ.
- Kiểm tra lịch sử: Phần 1, 2, 4, 5, 8 **không** có hỏa khí; Phần 7 chỉ hỏa khí nhỏ (Toàn thư chép năm 1390 quân Trần dùng súng bắn chết Chế Bồng Nga); Phần 4 rồng chỉ là hình mây (truyền thuyết); Phần 10 ván phủ rơm là chi tiết trong *Hoàng Lê nhất thống chí*.
