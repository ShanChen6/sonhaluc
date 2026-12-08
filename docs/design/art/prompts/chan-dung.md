# Prompt: chân dung nhân vật

Chân dung dùng trong hội thoại, màn chuẩn bị, bảng thông tin quân và thư viện. Nhân vật lịch sử **không hư cấu ngoại hình quá mức**: không có ảnh hay tượng đương thời của hầu hết các vị, nên chỉ vẽ đúng tuổi, đúng vai, đúng trang phục khả tín của thời đó. Không thêm hào quang, mắt phát sáng, giáp kỳ ảo. Chi tiết truyền thuyết thì ghi rõ trong ghi chú lịch sử ([art-pipeline.md mục 6](../../art-pipeline.md#6-kiểm-tra-trước-khi-gắn-vào-game)).

## 1. Khối chân dung (dán sau khối phong cách chung)

```text
Character portrait for a historical strategy game, bust shot (head, shoulders, upper chest),
three-quarter view facing {facing}, painted illustration with clean dark ink linework and soft
graded colour, mature dignified face with Vietnamese features, natural skin, no makeup glamour.
Clothing and weapon accurate to the period. Background: soft parchment with a faint ink-wash
landscape of the place named below, fading to plain paper at the edges, a thin bronze gold arc
behind the shoulders. Character clearly separated from the background, eyes at about 38% of the
image height, lower quarter calm for a name plate. Square 1:1.
```

- `{facing}`: `left` cho phe ta, `right` cho phe địch, để hai người nói chuyện nhìn vào nhau trong hộp hội thoại.
- Thông số: 1:1, tạo 1024×1024, xuất `webp` 384×384 (hội thoại) và 128×128 (bảng quân, cắt sát mặt).
- **Nhân vật chủ tướng thăng cấp theo cốt truyện** có thêm một bản sau thăng cấp (ví dụ Ngô Quyền → Ngô Vương): giữ nguyên mặt bằng cách đính kèm ảnh bản đầu làm tham chiếu, ghi “Keep: the same face, age and hairstyle. Change: clothing to {trang phục mới}”.
- **Biểu cảm** (tùy chọn, khi làm hội thoại chi tiết): từ ảnh đã duyệt, tạo thêm `angry`, `smiling slightly`, `grieving`, `determined shout` với cùng câu Keep/Change.

Dòng tránh chung cho chân dung:

```text
Avoid: text, letters, Chinese characters, watermark, signature, photorealistic photograph,
3d render, anime, chibi, glowing eyes, magic aura, fantasy armour, giant shoulder plates,
horned helmets, Japanese samurai armour, European armour, Qing queue hairstyle (except Qing
characters), modern clothing, heavy makeup.
```

## 2. Trang phục theo thời

Gợi ý để ghép vào dòng `Subject`. Đây là mô tả khả tín, chưa phải kết luận khảo cổ; khi có tư liệu tốt hơn thì sửa ở đây. Chỗ chưa chắc ghi *cần đối chiếu*.

| Phần | Người Việt: quan, tướng | Người Việt: lính, dân |
| :--- | :--- | :--- |
| 1–3 (thế kỷ X) | `knee-length cross-collar tunic (áo giao lĩnh) of dyed silk or hemp, cloth sash, hair in a topknot under a dark head wrap, leather or iron lamellar armour for commanders` | `short hemp tunic and trousers or loincloth, bare feet or straw sandals, cloth head wrap, rattan shield` |
| 4–5 (Lý) | `round-collar court robe (áo viên lĩnh) with a soft black gauze cap for officials; lamellar armour with a cloth surcoat for generals` | `short tunic, head wrap, lamellar vest; soldiers of the guard had words tattooed on the forehead (cần đối chiếu, nên vẽ không có chữ)` |
| 6–7 (Trần) | `round-collar robe or armour over a cross-collar tunic, black gauze cap for nobles; men of the Trần often wore hair short` | `short-cropped hair, short tunic, bare arms with dark tattoo marks (the "Sát Thát" tattoo of 1285, drawn without legible letters), lamellar vest, spear or crossbow` |
| 7 cuối (1390s) | như trên, thêm `early bronze hand cannon (thần cơ thương) for gunners` | |
| 8 (Lam Sơn) | `plain dark tunic and head wrap of a rural lord, simple lamellar armour, travel-worn` | `peasant-soldiers in indigo and brown homespun, head wraps, bamboo spears, crossbows` |
| 9 (Đàng Trong, thế kỷ XVII) | `long cross-collar robe (áo tấc) of dark silk, black head turban (khăn vấn), scholar's fan; officers in quilted armour` | `short tunic and trousers, khăn vấn, matchlock musket (hỏa mai) or spear` |
| 10 (Tây Sơn) | `commander's armour over a dark robe, head turban, red sash` | `short brown tunic, trousers, red head scarf or red sash, wooden shield, spear, fire-lance (hỏa hổ)` |

Phe địch và phe khác:

| Phe | Mô tả |
| :--- | :--- |
| Nam Hán (Phần 1) | `10th-century Southern Han Chinese officer, Tang-style lamellar armour, helmet with neck guard, round-collar robe underneath` |
| Sứ quân (Phần 2) | `10th-century Vietnamese local warlord, same dress as Vietnamese commanders but rougher, personal colours` |
| Tống (Phần 3, 5) | `Northern Song Chinese general, Song lamellar armour with cloth skirt, phoenix-wing helmet, crossbow troops behind` |
| Chiêm Thành (Phần 3, 5, 6, 7) | `Cham noble warrior, bare chest or short jacket, wrapped sampot, gold armbands and earrings, tall pointed golden crown for kings, brick Cham towers in the background` |
| Mông Cổ – Nguyên (Phần 6) | `Mongol-Yuan commander, deel coat with fur trim, lamellar armour, round helmet with a plume, composite bow` |
| Minh (Phần 8) | `Ming dynasty general, brigandine armour with brass studs, red coat, round helmet with a red tassel` |
| Trịnh (Phần 9) | `17th-century Đàng Ngoài (Trịnh lord) officer, quilted armour, khăn vấn, Vietnamese dress, yellow-brown colours` |
| Bồ Đào Nha (Phần 9) | `17th-century Portuguese gunfounder, doublet, linen collar, short beard, leather apron` |
| Phủ chúa Nguyễn, Xiêm (Phần 10) | `late 18th-century Đàng Trong officer` / `18th-century Siamese commander, pointed helmet, gold-trimmed jacket` |
| Thanh (Phần 10) | `Qing dynasty officer, queue hairstyle, conical hat with red tassel, studded banner armour` |

## 3. Danh sách nhân vật chủ chốt

`id` khớp `content/units/`. Cột `Subject` là phần nội dung riêng; ghép thêm trang phục ở mục 2 nếu cần. Tuổi tính theo thời điểm nhân vật ra trận nhiều nhất trong phần. **(TT)** = chi tiết truyền thống/truyền thuyết, phải ghi nhãn trong game.

### Phần 1 – Sóng Dậy Bạch Đằng Giang (`{era}` = `931–944, the era of Ngô Quyền`)

| id | Subject |
| :--- | :--- |
| `ngo-quyen` | `Ngô Quyền, general around 40, calm and resolute, short beard, iron lamellar armour over an indigo tunic, hand on sword hilt; place: wide river mouth with limestone hills` |
| `ngo-quyen` (Ngô Vương) | `the same man as king after victory, dark round-collar robe with gold trim, simple headdress, no crown of Chinese imperial style` |
| `duong-tam-kha` | `Dương Tam Kha, heavy-set veteran in his 40s, broad face, thick lamellar armour, great blade on his shoulder` |
| `dinh-cong-tru` | `Đinh Công Trứ, lean cavalry officer in his 30s, light leather armour, spear, horse head visible behind` |
| `duong-nhu-ngoc` | `Dương Như Ngọc (TT), young noblewoman, daughter of Dương Đình Nghệ, hair in a high bun, plain dark cross-collar dress with a satchel of herbs, gentle but firm look` |
| `nguyen-tat-to` | `Nguyễn Tất Tố (TT), weathered river captain in his 30s, bare arms, rope coil on shoulder, short spear, river behind` |
| `duong-dinh-nghe` | `Dương Đình Nghệ, older lord in his 50s, grey beard, dignified robe over armour (cutscene only)` |

### Phần 2 – Cờ Lau Dựng Đế Nghiệp (`{era}` = `950–979, Đinh Bộ Lĩnh and the Đinh dynasty`)

| id | Subject |
| :--- | :--- |
| `dinh-bo-linh` | `Đinh Bộ Lĩnh as a young leader in his 20s, rugged and confident, hemp tunic and leather armour, axe, reed banner behind; place: Hoa Lư limestone peaks` |
| `dinh-bo-linh` (Vạn Thắng Vương → Đinh Tiên Hoàng) | `the same man in his 40s, iron armour then imperial robe of dark red with gold trim` |
| `dinh-dien` | `Đinh Điền, swift swordsman in his 20s, lean, light armour, sword drawn` |
| `nguyen-bac` | `Nguyễn Bặc, stern heavily armoured guard in his 20s, large shield and spear` |
| `luu-co` | `Lưu Cơ, thoughtful advisor in his 30s, scholar's robe, scroll of maps` |
| `trinh-tu` | `Trịnh Tú, wiry scout, dark clothes, short blade, crouched alert pose` |
| `pham-phong-at` | `Phạm Bạch Hổ, powerful warlord in his 40s, tiger-skin trim on armour, spear` |
| `dinh-lien` | `Đinh Liễn, eldest son of Đinh Bộ Lĩnh, young officer, spear` |
| `le-hoan` | `Lê Hoàn as a young officer in his 20s–30s, spear, plain armour (he becomes the lord of Part 3)` |
| `pham-hap`, `pham-cu-lang`, `tran-lam` | `Phạm Hạp, spear officer` / `Phạm Cự Lạng, broad axe-wielding commander` / `Trần Lãm, elderly warlord of Bố Hải Khẩu, dignified robe` |

### Phần 3 – Phá Tống Bình Chiêm (`{era}` = `979–1005, the Early Lê dynasty`)

| id | Subject |
| :--- | :--- |
| `le-hoan-p3` | `Lê Hoàn around 40, commander of the ten circuits, iron lamellar armour, spear, river and boats behind` |
| `le-hoan-p3` (Lê Đại Hành) | `the same man as emperor, dark imperial robe, simple tall headdress` |
| `duong-van-nga` | `Dương Vân Nga, queen dowager in her late 20s, elegant dark court dress, composed and serious` |
| `hong-hien` | `Hồng Hiến, learned advisor from the north in his 50s, grey beard, scholar robe, star chart` |
| `ngo-tu-canh`, `tu-muc` | `two envoys in travelling robes, one tall, one short, swords hidden under cloaks` |
| `ly-cong-uan` | `Lý Công Uẩn as a young palace guard officer around 27, spear, calm intelligent face` |

### Phần 4 – Chiếu Dời Đô Khai Sáng (`{era}` = `1005–1028, founding of the Lý dynasty`)

| id | Subject |
| :--- | :--- |
| `ly-cong-uan-p4` | `Lý Công Uẩn in his mid-30s, commander of the palace guard, lamellar armour, spear; place: walled city on the Red River` |
| `ly-cong-uan-p4` (Lý Thái Tổ) | `the same man as emperor, imperial court robe, black gauze cap, Buddhist rosary at the wrist` |
| `van-hanh` | `Zen master Vạn Hạnh, elderly Buddhist monk, shaved head, brown robe, wooden staff, serene` |
| `dao-cam-moc` | `Đào Cam Mộc, court official in his 40s, round-collar robe, black gauze cap, persuasive expression` |
| `le-phung-hieu` | `Lê Phụng Hiểu, huge powerful general, bare arms, heavy axe` |
| `ly-nhan-nghia` | `Lý Nhân Nghĩa, loyal cavalry guard, spear, armour with red cloth` |
| `ly-phat-ma` | `Lý Phật Mã, young prince around 20, sword, bright armour` |

### Phần 5 – Nam Quốc Sơn Hà (`{era}` = `1069–1077, the Lý dynasty war with Song China`)

| id | Subject |
| :--- | :--- |
| `ly-thuong-kiet` | `Lý Thường Kiệt in his mid-50s, grand commander, beardless face (he was a court eunuch), sharp eyes, lamellar armour with a dark surcoat, sword; place: river rampart` |
| `tong-dan` | `Tông Đản, highland chieftain of Quảng Nguyên, strong build, indigo highland clothing with silver ornaments, axe` |
| `than-canh-phuc` | `Thân Cảnh Phúc, mounted archer of the mountains, royal son-in-law, bow, forest behind` |
| `ly-ke-nguyen` | `Lý Kế Nguyên, admiral, armour with sea-blue cloth, war boats behind` |
| `hoang-kim-man`, `luu-ky` | `two frontier lords with shields, highland dress mixed with armour` |

### Phần 6 – Hào Khí Đông A (`{era}` = `1257–1288, the Trần dynasty resisting the Mongol-Yuan invasions`)

| id | Subject |
| :--- | :--- |
| `tran-hung-dao` | `Trần Hưng Đạo (Trần Quốc Tuấn) in his 50s, supreme commander, long beard, armour with vermilion surcoat, sword, river with stakes behind` |
| `tran-hung-dao` (trẻ, Ch.1–2) | `the same man in his 20s as a young frontier general` |
| `yet-kieu` | `Yết Kiêu (TT diving feats), strong river diver, bare chest, short-cropped hair, wet skin, short chisel and spear` |
| `da-tuong` | `Dã Tượng, elephant commander, sturdy build, armour, elephant goad, elephant behind` |
| `tran-quang-khai` | `Trần Quang Khải, prince and chancellor in his 40s, scholarly face, fine armour, sword` |
| `pham-ngu-lao` | `Phạm Ngũ Lão, young vanguard general, long spear (hoành sóc), confident` |
| `tran-nhat-duat` | `Trần Nhật Duật, prince and diplomat, round-collar robe, knows foreign customs, calm smile` |
| `tran-quoc-toan` | `Trần Quốc Toản, teenage noble around 16, eager face, light armour, banner (his "Phá cường địch" banner drawn without letters)` |
| `tran-khanh-du` | `Trần Khánh Dư, naval commander, weathered, armour with sea-blue cloth` |
| `nguyen-khoai`, `tran-khac-chung`, `dang-van` | `Nguyễn Khoái, spear general` / `Trần Khắc Chung, court official-envoy` / `Đặng Văn, swordsman officer` |
| `huyen-tran` (ngoại truyện) | `Princess Huyền Trân, young woman around 20, Trần court dress, composed, on a boat to Champa` |

### Phần 7 – Hoàng Hôn Triều Trần (`{era}` = `1377–1399, the late Trần dynasty`)

| id | Subject |
| :--- | :--- |
| `tran-khat-chan` | `Trần Khát Chân around 20–30, guard general, great blade, a small bronze hand cannon at his side, sunset light` |
| `pham-nguu-tat`, `pham-to-thu` | `two loyal shield-bearing lieutenants, heavy armour` |
| `ho-nguyen-trung` | `Hồ Nguyên Trừng, engineer-noble in his 20s–30s, scholar robe with leather apron, hand on a bronze gun` |
| `ha-duc-lan`, `luong-nguyen-buu` | `Hà Đức Lân, quiet tactician` / `Lương Nguyên Bưu, agile scout swordsman` |
| `tran-nguyen-han-p7` | `Trần Nguyên Hãn as a boy around 8 (hư cấu link), plain clothes` |

### Phần 8 – Bình Ngô Đại Cáo (`{era}` = `1416–1428, the Lam Sơn uprising against Ming occupation`)

| id | Subject |
| :--- | :--- |
| `le-loi` | `Lê Lợi in his 30s, rural lord turned rebel leader, simple armour, sword, forested mountains of Lam Sơn` |
| `le-loi` (Bình Định Vương → Lê Thái Tổ) | `the same man, then in his 40s as emperor in dark robe` |
| `nguyen-trai` | `Nguyễn Trãi in his late 30s, scholar-strategist, plain dark robe, writing brush and letters` |
| `le-lai` | `Lê Lai, devoted guard general, strong, shield; for the "Lê Lai saves his lord" chapter (TT): wearing Lê Lợi's robe` |
| `tran-nguyen-han` | `Trần Nguyên Hãn in his 30s, cavalry general of Trần lineage, spear` |
| `nguyen-xi` | `Nguyễn Xí, fierce young warrior, axe, night forest` |
| `dinh-le`, `ly-trien` | `two vanguard generals with spears, side by side` |
| `pham-van-xao` | `Phạm Văn Xảo, archer general, bow, mountain pass` |
| `le-sat`, `le-nhan-chu` | `Lê Sát, swordsman general` / `Lê Nhân Chú, young spear officer` |

### Phần 9 – Trường Lũy Trấn Nam (`{era}` = `1625–1660, the Nguyễn lords of Đàng Trong`)

| id | Subject |
| :--- | :--- |
| `dao-duy-tu` | `Đào Duy Từ in his 50s, scholar-strategist in plain robe and khăn vấn, fan, plans of an earthen wall; place: Quảng Bình hills` |
| `dao-duy-tu` (Lộc Khê Hầu) | `the same man in a noble's dark silk robe` |
| `nguyen-huu-dat` | `Nguyễn Hữu Dật, young brilliant scholar-officer, robe and sword` |
| `nguyen-huu-tien` | `Nguyễn Hữu Tiến, vanguard cavalry general, quilted armour, spear` |
| `mac-canh-huong` | `Mạc Cảnh Huống, old frontier general, grey beard, shield` |
| Joao da Cruz | `Portuguese gunfounder (năm đến Thuận Hóa cần đối chiếu), 17th-century dress, bronze cannon behind` |
| Chúa Sãi (`nguyen-phuc-nguyen`) | `Lord Nguyễn Phúc Nguyên, ruler in his 60s, dark silk robe, dignified (cutscene)` |

### Phần 10 – Áo Vải Cờ Đào (`{era}` = `1771–1789, the Tây Sơn movement`)

| id | Subject |
| :--- | :--- |
| `nguyen-hue` | `Nguyễn Huệ in his 30s, commander of the Tây Sơn, strong and sharp-eyed, armour over a dark robe, red sash, great blade; place: spring field near Thăng Long` |
| `nguyen-hue` (Bắc Bình Vương → Quang Trung) | `the same man in a royal court robe, then in battle armour as emperor` |
| `nguyen-nhac` | `Nguyễn Nhạc, eldest brother in his 40s, heavier build, robe over armour` |
| `nguyen-lu` | `Nguyễn Lữ, younger brother, naval commander, boat behind` |
| `ngo-thi-nham` | `Ngô Thì Nhậm in his 40s, northern scholar-official, robe and khăn vấn, map of Tam Điệp` |
| `vo-van-nham`, `ngo-van-so`, `phan-van-lan`, `nguyen-van-tuyet`, `nguyen-huu-chinh` | `Võ Văn Nhậm, spear general` / `Ngô Văn Sở, spear general` / `Phan Văn Lân, cavalry officer` / `Nguyễn Văn Tuyết, swift messenger-swordsman` / `Nguyễn Hữu Chỉnh, cunning northern general` |
| Bùi Thị Xuân, Trần Quang Diệu, Võ Văn Dũng | chỉ ở đoạn kết theo [character-review.md](../../character-review.md); vẽ khi làm đoạn kết |

## 4. Tướng địch có tên

Dùng khối chân dung với `{facing}` = `right` và trang phục phe ở mục 2. Danh sách lấy từ `content/units/enemies-part-*.json` (các đơn vị có tên người, ví dụ Kiều Công Tiễn, Lưu Hoằng Tháo, Quách Quỳ, Toa Đô, Ô Mã Nhi, Chế Bồng Nga, Liễu Thăng, Vương Thông, Tôn Sĩ Nghị, Sầm Nghi Đống). Mỗi tướng chỉ cần một bản. Lính không tên dùng quân cờ, không cần chân dung.

## 5. NPC không tên

Thợ rèn, lái buôn (cửa hàng), quan coi thao luyện, dân làng: một chân dung chung cho mỗi vai, đổi trang phục theo thời ở mục 2.

```text
Subject: a {role} of {period} Vietnam, ordinary person, friendly, working clothes, {prop}.
```

| Vai | `{role}` / `{prop}` |
| :--- | :--- |
| Thợ rèn | `village blacksmith` / `hammer and glowing blade on an anvil` |
| Lái buôn | `travelling merchant` / `shoulder pole with baskets of goods` |
| Quan thao luyện | `drill instructor officer` / `wooden practice spear and a drum` |
| Thầy thuốc làng | `village herbalist` / `basket of medicinal herbs` |
