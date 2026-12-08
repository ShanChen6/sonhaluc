# Prompt: tranh mở chương và trang *Sơn Hà Lục*

Mỗi chương có một tranh ngang hiện ở `STORY` (hội thoại mở chương) và trên bản đồ chương. Tranh vẽ như **một trang minh họa trong cuốn sách bản đồ**: cảnh ở giữa, mép nhòe vào giấy hai bên để code đặt chữ. Thư viện *Sơn Hà Lục* dùng lại tranh này (cắt vuông) cho ghi chú lịch sử của chương.

Danh sách chương lấy theo `content/chapters/` (tên chương đúng như trong game; hiện là 119 màn, nhiều hơn 109 của GDD vì có màn phi chiến và màn tách đôi).

## 1. Khối tranh chương (dán sau khối phong cách chung)

```text
Wide narrative illustration painted as a page of the antique Vietnamese atlas-chronicle
Sơn Hà Lục: aged parchment with faint map grid, the scene painted in the centre with ink
linework and soft watercolour and gold accents: {scene}. Figures small to medium in the
composition, landscape and weather tell the story, no close-up faces. The left and right
edges fade into blank parchment with loose ink-wash borders, leaving space for text.
Dominant accent colour {accent}. 16:9.

Avoid: text, letters, Chinese characters, watermark, photorealistic, 3d render, anime,
fantasy armour, gore, blood splatter, modern objects.
```

- Thông số: 16:9, tạo 2560×1440, xuất `webp` 1600×900; bản vuông 512×512 cho thư viện do Claude cắt.
- `{era}` và `{accent}` theo phần ([art-pipeline.md mục 3](../../art-pipeline.md#3-khối-phong-cách-chung-dán-vào-đầu-mọi-prompt), [art-direction.md](../../art-direction.md#nguyên-tắc)).
- **Không vẽ cận mặt nhân vật lịch sử** trong tranh chương: mặt chỉ có ở chân dung đã duyệt, tránh mỗi tranh một khuôn mặt khác nhau.
- Chiến tranh vẽ nghiêm trang, không máu me. **(TT)** = cảnh truyền thuyết/truyền thống, phải ghi nhãn trong thư viện.

## 2. Cảnh từng chương

Các câu `{scene}` dưới đây là bản đầu dựa trên tên và mục tiêu chương. Trước khi tạo, đối chiếu với `context` trong file chương và ghi chú lịch sử của phần.

### Phần 1 – Sóng Dậy Bạch Đằng Giang

| Chương | `{scene}` |
| :--- | :--- |
| `p1-ch01` Đường Lâm Luyện Binh | `young men drilling with spears and shields in a village field of Đường Lâm, laterite houses and an old banyan tree, morning mist` |
| `p1-ch02` Đường Vào Ái Châu | `a small armed band travelling south along a forest path between limestone hills, a hunter's cave and a roadside forge` |
| `p1-ch03` Hào Kiệt Hội Tụ | `warriors from different villages gathering around a campfire under a banner at dusk, horses and boats on a river bend` |
| `p1-ch04` Giải Phóng Đại La (931) | `troops storming the gate of the earthen citadel of Đại La at night, ladders and torches, Southern Han defenders on the walls` |
| `p1-ch05` Trấn Giữ Ái Châu | `a commander meeting highland chieftains in the hills of Ái Châu, gifts laid out, forest villages on stilts` |
| `p1-ch06` Mật Thám Thành Đại La | `scouts slipping through dark alleys inside a walled city at night, a guard post with lanterns, a sealed letter` |
| `p1-ch07` Diệt Trừ Nội Phản (938) | `an army surrounding the traitor's fortified residence in Đại La, banners closing in at dawn` |
| `p1-ch08` Khảo Sát Bạch Đằng | `men driving iron-tipped wooden stakes into the bed of the Bạch Đằng estuary at low tide, boats carrying logs, limestone hills` |
| `p1-ch09` Quyết Chiến Bạch Đằng | `the ebb tide at Bạch Đằng: large Southern Han warships impaled on hidden stakes, small Vietnamese boats attacking from both banks` |
| `p1-ch10` Dựng Đô Cổ Loa | `workers rebuilding the spiral earthen ramparts of Cổ Loa, a new hall rising, people celebrating` |
| `p1-ch11` Giữ Yên Bờ Cõi | `a patrol on a frontier ridge watching smoke from a rebel camp in the valley below` |

### Phần 2 – Cờ Lau Dựng Đế Nghiệp

| Chương | `{scene}` |
| :--- | :--- |
| `p2-ch01` Giữ Đàn Trâu Đào Áo | `buffalo boys guarding their herd on a riverbank meadow, one boy holding a reed stalk high` |
| `p2-ch02` Trận Giả Cờ Lau | `village children playing at war, carrying reed flowers as banners, one boy carried on crossed arms like a king (TT)` |
| `p2-ch03` Thoát Vòng Vây Người Chú | `a youth fleeing across a broken bridge over a stream while armed men pursue, in folk tradition a yellow dragon shields him (TT, vẽ mờ như mây)` |
| `p2-ch04` Vượt Biển Sang Bố Hải Khẩu | `small boats crossing a stormy estuary toward the harbour stronghold of Bố Hải Khẩu` |
| `p2-ch05` Thu Phục Đằng Châu | `a warlord's banners being lowered as an army arrives at a riverside fort` |
| `p2-ch06` Mê Cung Đỗ Động Giang | `a maze of earthen walls and canals in the Đỗ Động marshes, troops wading through reeds` |
| `p2-ch07` Kế Sách "Hòa Thân" | `two rival camps facing each other across a river, envoys meeting on a boat in the middle` |
| `p2-ch08` Huyết Chiến Tây Phù Liệt | `a fierce battle around a fortified village with bamboo hedges, smoke and fallen banners` |
| `p2-ch09` Quét Sạch Phương Bắc | `columns of soldiers with reed banners marching through the northern delta, warlord forts in the distance` |
| `p2-ch10` Pháo Đài Hoa Lư | `the citadel of Hoa Lư built between limestone peaks, earthen walls closing the valleys, boats on the river` |
| `p2-ch11` Lập Lại Kỷ Cương | `a court gathering in a wooden hall at Hoa Lư, officials kneeling, a cauldron and a tiger cage in the courtyard (legal punishments recorded in Toàn thư, drawn without violence)` |
| `p2-ch12` Đêm Định Mệnh Ở Hoa Lư | `a quiet palace courtyard at Hoa Lư at night, lanterns, a shadow slipping past, a sense of tragedy` |

### Phần 3 – Phá Tống Bình Chiêm

| Chương | `{scene}` |
| :--- | :--- |
| `p3-ch01` Biến Cố Hoa Lư (979) | `tense night in Hoa Lư citadel, guards running with torches, officials whispering in a corridor` |
| `p3-ch02` Thủy Chiến Ngã Ba Sông | `war boats clashing at a river confluence, arrows over the water` |
| `p3-ch03` Bão Tố Biển Hoa Lư | `an enemy fleet scattered by a storm at sea near the coast, waves and lightning` |
| `p3-ch04` Đóng Cọc Bạch Đằng (981) | `soldiers planting stakes in the Bạch Đằng river again, a commander pointing from a boat` |
| `p3-ch05` Kế "Trá Hàng" Lạng Sơn | `a small group in plain clothes approaching a Song camp in the Lạng Sơn mountains, pretending to surrender and carrying gifts` |
| `p3-ch06` Phục Kích Ải Chi Lăng | `a narrow valley at Chi Lăng, soldiers hidden on both slopes, a Song column entering below` |
| `p3-ch07` Hợp Vây Tây Kết – Bạch Đằng | `a combined river and land attack, Song ships trapped at a river bend, Vietnamese troops on both banks` |
| `p3-ch08` Sứ Mệnh Bị Phản Bội (982) | `two envoys held under guard in a Cham palace hall with brick walls and carved columns` |
| `p3-ch09` Vượt Tuyến Đèo Ngang | `an army crossing the Ngang mountain pass by the sea, cliffs and wind` |
| `p3-ch10` Hạ Thành Indrapura | `Vietnamese troops before the brick walls and towers of the Cham capital Indrapura` |
| `p3-ch11` Đào Kênh Đồng Cổ – Bà Hòa (983) | `labourers digging a canal through rocky hills, boats waiting to pass` |
| `p3-ch12` Bình Định Biên Viễn (1001) | `a punitive expedition against a rebel stronghold in remote hills, rain and mud` |

### Phần 4 – Chiếu Dời Đô Khai Sáng

| Chương | `{scene}` |
| :--- | :--- |
| `p4-ch01` Loạn Bát Vương Hoa Lư (1005) | `princes' troops fighting in the streets of Hoa Lư, the palace gate closed` |
| `p4-ch02` Trung Thần Giữa Triều Loạn | `a loyal official in a dim prison cell, a guard bringing a secret message` |
| `p4-ch03` Giải Mã Sấm Ký Cổ Pháp (1009) | `a pagoda at Cổ Pháp in the evening, a monk examining an inscription on a lightning-struck tree (TT)` |
| `p4-ch04` Đêm Lên Ngôi Hoa Lư (1009) | `officials and guards gathered at night in Hoa Lư hall, a new ruler being raised, lanterns` |
| `p4-ch05` Hành Quân Dời Đô (1010) | `a royal procession of boats moving along the river from Hoa Lư toward Đại La` |
| `p4-ch06` Rồng Bay Trên Thành Đại La | `boats arriving below the walls of Đại La, a golden cloud shaped like a dragon rising above the city (TT)` |
| `p4-ch07` Dẹp Loạn Cử Long (1011) | `troops attacking a rebel camp in the Cử Long hills, thatched huts and palisades` |
| `p4-ch08` Chinh Phạt Diễn Châu (1012) | `an expedition along a coastal road to Diễn Châu, sea on one side, rebel forts in the hills` |
| `p4-ch09` Biên Giới Vị Long (1013–1014) | `a frontier battle in the northern mountains, highland riders against Lý troops` |
| `p4-ch10` Loạn Tam Vương (1028) | `three princes' troops at the gates of Thăng Long palace at dawn, a strong general charging with an axe` |

### Phần 5 – Nam Quốc Sơn Hà

| Chương | `{scene}` |
| :--- | :--- |
| `p5-ch01` Nam Tiến Bình Chiêm (1069) | `a Lý fleet sailing south along the coast toward Cham brick towers` |
| `p5-ch02` Giải Mã Mật Thư Biên Ải (1075) | `scouts in a mountain border post reading a captured message by lamplight` |
| `p5-ch03` Vượt Biển Sang Khâm Châu (1075) | `a large fleet crossing the sea at night toward the coast of Khâm Châu` |
| `p5-ch04` Tiên Phát Chế Nhân: Khâm – Liêm (1075) | `Lý troops landing and taking a coastal Song town at dawn` |
| `p5-ch05` Vây Hãm Thành Ung Châu (1076) | `a long siege of the walled city of Ung Châu, siege ladders and camps around it` |
| `p5-ch06` Phòng Tuyến Như Nguyệt (1076) | `soldiers building an earthen rampart and bamboo palisade along the Như Nguyệt river` |
| `p5-ch07` Du Kích Rừng Sâu Chi Lăng (1076) | `highland fighters ambushing a Song supply line in dense jungle` |
| `p5-ch08` Thủy Chiến Sông Đông Kênh (1076) | `river battle where Lý boats stop Song warships at a river mouth` |
| `p5-ch09` Tử Thủ Bờ Nam Như Nguyệt (1077) | `Song soldiers crossing on a pontoon bridge, defenders holding the southern rampart` |
| `p5-ch10` Đêm Thiêng: Nam Quốc Sơn Hà (1077) | `night at a riverside temple, soldiers listening as a voice recites a poem from the shrine (TT)` |
| `p5-ch11` "Dùng Biện Sĩ Bàn Hòa" (1077) | `envoys of both sides meeting on a boat in the middle of the river, armies watching from the banks` |

### Phần 6 – Hào Khí Đông A

| Chương | `{scene}` |
| :--- | :--- |
| `p6-ch01` Trấn Thủ Biên Ải (1257) | `a frontier fort on a mountain pass, Mongol horsemen appearing on the ridge` |
| `p6-ch02` Rút Lui Bình Lệ Nguyên (1258) | `Trần troops withdrawing in order across a river while Mongol cavalry presses` |
| `p6-ch03` Vườn Không Nhà Trống (1258) | `empty villages and harvested fields, people carrying rice away, a deserted capital` |
| `p6-ch04` Phản Công Đông Bộ Đầu (1258) | `a dawn attack on a Mongol camp on the riverbank at Đông Bộ Đầu` |
| `p6-ch05` Văn Tế Cá Sấu Sông Lô (1282) | `an official reading a scroll on the bank of the Lô river, a crocodile turning away in the water (recorded in Toàn thư, folk flavour)` |
| `p6-ch06` Hội Nghị Bình Than (1282) | `princes and generals in council on boats at Bình Than, a young noble clutching an orange in frustration` |
| `p6-ch07` Thoát Vòng Vây Vạn Kiếp (1285) | `troops breaking out of an encirclement at Vạn Kiếp, river and hills` |
| `p6-ch08` Khí Phách Trần Bình Trọng (1285) | `a captured general standing firm before Yuan commanders at a camp, refusing to kneel` |
| `p6-ch09` Trận Phục Kích Hàm Tử (1285) | `ambush at the Hàm Tử ferry, boats attacking Yuan ships on the Red River` |
| `p6-ch10` Giải Phóng Chương Dương (1285) | `Trần forces retaking the Chương Dương landing, banners on the riverbank` |
| `p6-ch11` Trận Tây Kết: Chém Toa Đô (1285) | `battle at Tây Kết marshes, Yuan troops trapped among reeds` |
| `p6-ch12` Phục Kích Vân Đồn (1287) | `boats ambushing a Yuan supply fleet among limestone islands at Vân Đồn` |
| `p6-ch13` Đêm Đen Sông Trúc Động (1288) | `a dark river at night, boats moving silently with covered lanterns` |
| `p6-ch14` Dàn Trận Bạch Đằng (1288) | `soldiers planting stakes in the Bạch Đằng river, hiding boats in side creeks` |
| `p6-ch15` Đại Thắng Bạch Đằng (1288) | `Yuan fleet caught on stakes at ebb tide, burning ships, Trần boats with red banners` |
| `p6-ch16` Ngoại Truyện: Huyền Trân Công Chúa (1307) | `a decorated boat carrying a princess south along the coast toward Champa, calm sea at sunset` |

### Phần 7 – Hoàng Hôn Triều Trần

| Chương | `{scene}` |
| :--- | :--- |
| `p7-ch01` Biên Thùy Dậy Sóng (1377) | `Cham troops raiding a frontier village, smoke rising, a Trần patrol arriving` |
| `p7-ch02` Thăng Long Rực Lửa (1378) | `Thăng Long burning at night as Cham troops enter, people fleeing to boats` |
| `p7-ch03` Giải Vây Nghệ An (1380) | `relief troops marching to a besieged town in Nghệ An` |
| `p7-ch04` Phòng Tuyến Hoàng Giang (1389) | `a defensive line along the Hoàng river, boats chained together` |
| `p7-ch05` Trinh Sát Bến Hải Triều (1390) | `scouts hiding in reeds watching a fleet at the Hải Triều landing` |
| `p7-ch06` Đại Chiến Sông Hải Triều (1390) | `river battle at Hải Triều, guns firing from Trần boats, a green-painted royal ship among the Cham fleet` |
| `p7-ch07` Dẹp Loạn Nông Cống (1390) | `troops climbing to a rebel fort in the Nông Cống hills` |
| `p7-ch08` Đá Cho Thành Tây Đô (1397) | `workers hauling huge cut stone blocks on rollers to build the Tây Đô citadel` |
| `p7-ch09` Sóng Ngầm Tây Đô (1397) | `the finished stone gate of Tây Đô at dusk, figures whispering in its shadow` |
| `p7-ch10` Mật Mưu Đốn Sơn (1399) | `a secret meeting by lamplight in a tent near Đốn Sơn` |
| `p7-ch11` Hội Thề Đốn Sơn (1399) | `an oath ceremony on a hillside at Đốn Sơn, guards hidden, a storm gathering` |

### Phần 8 – Bình Ngô Đại Cáo

| Chương | `{scene}` |
| :--- | :--- |
| `p8-ch01` Hội Thề Lũng Nhai (1416–1418) | `a small group swearing an oath in a forest clearing at Lũng Nhai, torches` |
| `p8-ch02` Linh Sơn Hết Lương (1418) | `hungry insurgents in the mountains of Chí Linh, sharing the last rice, mist` |
| `p8-ch03` Mai Phục Mường Một (1418) | `an ambush in a jungle valley, Ming troops entering below` |
| `p8-ch04` Lê Lai Cứu Chúa (1419) | `a loyal general in his lord's robe riding out to draw the Ming army away (TT)` |
| `p8-ch05` Giải Phóng Trà Lân (1424) | `insurgents taking a mountain fortress at Trà Lân in Nghệ An` |
| `p8-ch06` Ba Mặt Trận (1425) | `three columns marching out in different directions from a forest base` |
| `p8-ch07` Tốt Động – Chúc Động (1426) | `ambush in marshy fields at Tốt Động, Ming troops stuck in the mud` |
| `p8-ch08` Vây Đông Quan (1427) | `siege camps around the walled city of Đông Quan` |
| `p8-ch09` Tâm Công (1427) | `a scholar writing letters by lamplight, an arrow carrying a message toward a citadel` |
| `p8-ch10` Ải Chi Lăng (1427) | `Ming relief army entering the narrow Chi Lăng pass, ambush ready` |
| `p8-ch11` Phá Mộc Thạnh Ở Lê Hoa (1427) | `Ming army retreating in a rainy mountain pass, broken banners` |
| `p8-ch12` Xương Giang (1427) | `assault on the Xương Giang citadel, the remaining Ming army in disarray` |
| `p8-ch13` Hội Thề Đông Quan (1427) | `a peace ceremony outside Đông Quan, boats and supplies given for the Ming troops to return home` |

### Phần 9 – Trường Lũy Trấn Nam

| Chương | `{scene}` |
| :--- | :--- |
| `p9-ch01` Rời Đất Bắc Vào Nam (1625) | `a scholar travelling south alone along a coastal road, mountains and sea` |
| `p9-ch02` Chăn Trâu Ở Hoài Nhân | `a scholar herding buffalo in a field at Hoài Nhân, reading a book under a tree (TT)` |
| `p9-ch03` Chiếu Hoa Đón Hiền Tài (1627) | `a nobleman welcoming a scholar into a house, a flower mat laid out` |
| `p9-ch04` Kế Trả Sắc Phong (1630) | `envoys returning a lacquered box to northern messengers, tension in a reception hall` |
| `p9-ch05` Kiến Tạo Lũy Trường Dục (1630) | `crowds of workers building a long earthen wall across fields` |
| `p9-ch06` Lấy Nam Bố Chính (1630) | `Đàng Trong troops crossing a river at dawn to take the land of Nam Bố Chính` |
| `p9-ch07` Đỉnh Cao: Lũy Thầy (1631) | `the completed long wall Lũy Thầy crossing hills to the sea, cannons on top` |
| `p9-ch08` Đại Chiến Cửa Biển Nhật Lệ (1633) | `battle at the Nhật Lệ river mouth, Trịnh fleet and elephants against the wall's guns` |
| `p9-ch09` Khúc Ca Cuối Lộc Khê Hầu (1634) | `an old strategist looking over the wall at sunset, students around him` |
| `p9-ch10` Cái Bẫy Di Sản: Trường Dục (1648) | `Trịnh army attacking the Trường Dục wall at night, defenders' ambush` |
| `p9-ch11` Chiến Dịch Vượt Sông Gianh (1655) | `Đàng Trong troops crossing the Gianh river northward on boats` |

### Phần 10 – Áo Vải Cờ Đào

| Chương | `{scene}` |
| :--- | :--- |
| `p10-ch01` Dựng Cờ Ấp Tây Sơn (1771) | `peasants raising a banner in the hill village of Tây Sơn, highland forest` |
| `p10-ch02` Kế Cũi Tù Hạ Phủ Quy Nhơn (1773) | `a man in a wooden cage carried into the Quy Nhơn citadel at night, hidden fighters ready (TT)` |
| `p10-ch03` Bình Định Gia Định (1777) | `a Tây Sơn fleet sailing into the rivers of Gia Định, southern palms` |
| `p10-ch04` Rạch Gầm – Xoài Mút (1785) | `ambush on the Mekong branch at Rạch Gầm, Siamese boats trapped between river banks` |
| `p10-ch05` Tiến Quân Ra Phú Xuân (1786) | `an army marching north to the citadel of Phú Xuân on the Perfume river` |
| `p10-ch06` Phù Lê Diệt Trịnh – Thăng Long (1786) | `Tây Sơn troops entering Thăng Long, Trịnh forces scattering` |
| `p10-ch07` Phòng Tuyến Tam Điệp (Cuối 1788) | `a defensive line in the Tam Điệp mountain pass, winter mist` |
| `p10-ch08` Lên Ngôi Hoàng Đế – Xuất Quân Thần Tốc (1788) | `an enthronement altar on a hill near Phú Xuân, then columns marching fast north` |
| `p10-ch09` Đồn Gián Khẩu & Hà Hồi (Mùng 3 Tết 1789) | `night attack on the Hà Hồi fort, troops surrounding it with drums and shouts` |
| `p10-ch10` Huyết Chiến Đồn Ngọc Hồi (Mùng 5 Tết 1789) | `soldiers advancing behind wooden shields covered in wet straw against the Ngọc Hồi fort, smoke and guns, elephants behind` |
| `p10-ch11` Khúc Khải Hoàn Đống Đa (Sáng Mùng 5) | `the battle at Đống Đa at dawn, Qing camp in flames, peach blossoms on branches` |
| `p10-ch12` Đại Phá Quân Thanh – Thăng Long Giải Phóng (1789) | `Tây Sơn army entering Thăng Long in spring, people welcoming, peach-red banners` |

## 3. Trang *Sơn Hà Lục* trong thư viện

Ngoài tranh chương, thư viện có thể dùng **trang bản đồ vùng** cho mỗi phần: bản đồ Đại Việt thời đó, dấu đỏ ở trận đánh. Dùng khối bìa phần ở [nhan-dien.md mục 5](nhan-dien.md#5-bìa-phần-màn-chọn-phần) với `{scene}` = `a hand-drawn map of Đại Việt in {year} with its borders, rivers and citadels, red seal marks at the battles of this part`. Bản đồ **phải có Hoàng Sa và Trường Sa** khi vẽ tới biển Đông; đường biên giới từng thời Claude kiểm tra theo ghi chú lịch sử trước khi dùng.
