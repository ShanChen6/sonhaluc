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

Shan 08/12/2026: hero làm dạng **slide ảnh trượt ngang, mỗi phần một ảnh**, theo phong cách **tranh phong cảnh điện ảnh** Shan gửi (ảnh mẫu Hoa Lư: `thiet-ke/anh-tao/hero-phan-02-v1.webp`, đã dùng cho Phần II). Đặc điểm: tranh vẽ kỹ thuật số bán tả thực như concept art phim lịch sử, ánh sáng giờ vàng hoặc bình minh, sương mù nhiều lớp, núi đá vôi và tre xanh, nhà tranh, cờ vải; **phong cảnh là chính**, người chỉ là chấm nhỏ hoặc không có. Chữ (số phần, tên phần) do code đặt ở **góc dưới bên trái**, nên phần đất hoặc nước phía trước để trống, yên.

Khối chung (dán trước mỗi cảnh, thay `{scene}` và `{light}`):

```text
Cinematic environment matte painting for a Vietnamese historical strategy game, semi-realistic
digital painting in the style of historical film concept art: {scene}. {light}. Layered
atmospheric mist between the hills, volumetric light rays, rich greens, warm gold and soft blue
tones, finely painted thatched roofs, bamboo groves and cloth banners on poles without symbols.
Wide establishing shot, landscape is the subject, people only as tiny distant figures or none.
Calm open foreground ground or water across the lower third, especially the lower-left, kept
plain for title text. 16:9.

Avoid: any text or letters, watermark, logos, flags with symbols, rising sun flag, close-up
characters, faces, modern buildings, power lines, roads with cars, Chinese or Japanese palace
architecture, samurai armour, anime character style, oversaturated neon.
```

| Phần | `{scene}` | `{light}` |
| :--- | :--- | :--- |
| 1 Sóng Dậy Bạch Đằng Giang (938) | `the wide Bạch Đằng estuary at ebb tide among limestone islets, rows of sharpened wooden stakes rising from the shallow water, a few large foreign warships stranded far out on the stakes, small Vietnamese boats hidden in the mangroves of the near bank` | `cool blue dawn turning gold on the horizon` |
| 2 Cờ Lau Dựng Đế Nghiệp (968) | **đã có** (ảnh Hoa Lư của Shan) | |
| 3 Phá Tống Bình Chiêm (981) | `the narrow Chi Lăng pass between steep forested limestone cliffs, a dirt road winding through the valley floor, wooden palisades and lookout platforms on the ridges, piles of logs and boulders ready at the cliff edges` | `early morning, shafts of sunlight cutting through thick valley fog` |
| 4 Chiếu Dời Đô Khai Sáng (1010) | `the broad Red River curving past the earthen walls and wooden gate towers of the old city of Đại La, a flotilla of royal boats with tall sails approaching, fields and villages on the far bank, golden clouds over the city` | `sunrise, warm gold light on the water` |
| 5 Nam Quốc Sơn Hà (1077) | `a long earthen rampart topped with a sharpened bamboo palisade along the Như Nguyệt river, a small temple on the near bank, on the far bank a vast enemy camp with countless small campfires` | `deep blue night under a full moon, warm torchlight on the rampart` |
| 6 Hào Khí Đông A (1288) | `the Bạch Đằng river among limestone hills, rows of wooden stakes in the water, distant enemy junks burning with rising smoke, Trần war boats waiting in a side channel, a hill with a command tent and red cloth banners` | `dramatic sunset, orange sky and smoke` |
| 7 Hoàng Hôn Triều Trần (1390) | `a weathered stone citadel gate of the late Trần dynasty on a riverbank, moored war boats below, empty fields and a lonely road, distant war boats on a wide river` | `melancholic purple dusk, last light on the stone` |
| 8 Bình Ngô Đại Cáo (1418–1428) | `the misty forested mountains of Lam Sơn in Thanh Hóa, a hidden rebel camp of thatched huts and wooden stockades in a jungle clearing, a stream, war elephants resting under giant trees` | `soft rain clearing, cool green light with a patch of sun` |
| 9 Trường Lũy Trấn Nam (1630s) | `a long earthen rampart with wooden gates crossing green hills from the Trường Sơn mountains down to white sand dunes and the sea of Quảng Bình, the Nhật Lệ river mouth with sailing boats, small bronze cannons on the wall` | `bright clear morning, blue sea and warm sand` |
| 10 Áo Vải Cờ Đào (1789) | `fields outside Thăng Long in early spring, peach blossom trees in full bloom in the foreground, a mound and burnt wooden forts with thin smoke in the distance, a quiet riverside village` | `soft pink and gold spring dawn with light mist` |
| Slide mở đầu (cả dự án) | `a sweeping panorama of Vietnam's land from northern limestone mountains through river plains and villages to the central coast and the sea, one long river winding through it all` | `golden hour, clouds glowing gold` |

- Thông số: 16:9, tạo 2560×1440. Lưu `thiet-ke/anh-tao/hero-phan-NN-v1.png` (slide mở đầu: `hero-chung-v2.png`). Claude xuất `webp` vào `public/brand/hero/phan-N.webp`.
- Slider đang cắt khung 21:9 ở máy tính (giữ phần giữa) và 4:5 ở điện thoại, nên đặt chủ thể chính ở **giữa** tranh.
- Kiểm tra chung: không chữ, không cờ có hình; góc dưới trái trống; không nhân vật cận mặt.
- Kiểm tra lịch sử: Phần 1, 2, 4, 5, 8 **không** có hỏa khí; Phần 7 chỉ hỏa khí nhỏ (Toàn thư chép năm 1390 quân Trần dùng súng bắn chết Chế Bồng Nga); Phần 4 rồng chỉ là hình mây (truyền thuyết); thành Đại La năm 1010 là thành đất, chưa có thành gạch lớn.
