# Quy trình hình ảnh: vẽ tay + prompt tạo ảnh

> Trạng thái: **bản nháp, tạm hoãn** (Shan, 05/12/2026: phần hình ảnh sẽ thiết kế sau). Hướng chung đã chốt là kết hợp vẽ tay và prompt. Khối phong cách ở mục 3 và bảng màu ở mục 4 đã đổi sang phong cách **sách bản đồ** (Shan 06/12/2026, xem [art-direction.md](art-direction.md)).

Hình ảnh của game được làm theo hai đường: **vẽ tay** và **prompt tạo ảnh**, cả hai theo cùng [định hướng đồ họa](art-direction.md). Khối phong cách ở mục 3 là thứ giữ cho hai đường cùng một nét. Cách làm dựa theo bộ prompt của Cờ Lau (`docs/06-art/prompts/` trong repo Reed-Banner).

## 1. Chia việc: cái gì vẽ tay, cái gì dùng prompt

| Loại hình | Cách làm | Lý do |
| :--- | :--- | :--- |
| Phác thảo bố cục, tranh mẫu phong cách (*key art*) | **Vẽ tay** (Shan) | Tranh gốc để đặt chuẩn, làm ảnh tham chiếu cho prompt |
| Chân dung nhân vật lịch sử (bán thân) | Prompt **có ảnh tham chiếu**, rồi chỉnh tay | Nhiều nhân vật (khoảng 60), cần đồng bộ |
| Quân cờ/hình nhân binh chủng trên bản đồ | Phác tay dáng chuẩn → prompt theo bộ → chỉnh tay | Phải đọc được ở 32–48px, cần nhất quán tuyệt đối |
| Ô địa hình (nước, đồi, làng, thành, cọc…) | **Vẽ tay hoặc SVG**; prompt chỉ dùng tạo vân giấy, vân sóng | Ô phải ghép liền mạch, prompt khó ghép đúng |
| Tranh nền chương, tranh chuyển cảnh, trang *Sơn Hà Lục* | Prompt | Số lượng lớn (84 chương), ít yêu cầu chính xác theo ô |
| Biểu tượng kỹ năng, vật phẩm, binh chủng | Prompt theo bộ → chỉnh tay | Như cách Cờ Lau làm biểu tượng |
| Khung giao diện, nút, hộp hội thoại | **SVG/code** | Co giãn theo màn hình, đổi màu theo phần |
| Hiệu ứng môi trường (thủy triều, sương, mưa, lửa) | **Code PixiJS** | Đổi theo lượt |

**Quy tắc vàng:** ảnh tạo bằng prompt **không bao giờ vào game thẳng**. Mỗi ảnh đi qua bước chỉnh tay (sửa tay chân, trang phục sai thời, chi tiết thừa), rồi mới xuất `webp`.

## 2. Quy trình một tấm hình

1. **Phác tay** bố cục hoặc dáng (với nhân vật và quân cờ). Có thể chỉ vài nét chì chụp lại.
2. **Ghép prompt:** khối phong cách chung (mục 3) + khối theo loại hình (mục 5) + nội dung riêng + negative prompt. Đính kèm ảnh phác và ảnh tham chiếu phong cách nếu công cụ cho phép.
3. **Tạo 4–8 bản**, chọn 1. Ghi lại prompt đã dùng vào file prompt của nhân vật/chương (để tạo lại được).
4. **Chỉnh tay:** sửa sai lịch sử, thống nhất nét viền và màu với bảng màu của phần.
5. **Kiểm tra** theo mục 6.
6. **Xuất và gắn:** Claude cắt, thu nhỏ, xuất `webp` vào `public/art/…`, rồi gắn vào game.

## 3. Khối phong cách chung (dán vào đầu mọi prompt)

```text
Style: ornate illustrated fantasy-history map art, Vietnamese setting. An open antique atlas
aesthetic: aged parchment pages (#ecdcb6) with faint map grid lines, warm brown map ink (#5b3d22).
Decorative elements outlined in burnished bronze gold (#d9a441), lacquer red accents (#a8301f),
deep teal mountains and waves (#24474b), stylised auspicious clouds with spiral curls, curling
waves with spiral crests. Soft gradients and gentle drop shadows allowed, painterly but clean
edges, rich but restrained. Dark teal background (#12252a) when a background is needed.
Historical Vietnam, {era}. Dignified, epic, not cartoonish.
```

`{era}` thay theo phần:

| Phần | `{era}` |
| :--- | :--- |
| I | `10th century (938), Ngô dynasty` |
| II | `late 10th century, Đinh and Early Lê dynasties` |
| III | `11th century, Lý dynasty` |
| IV | `13th century, Trần dynasty` |
| V | `around 1400–1407, Hồ dynasty` |
| VI | `1418–1428, Lam Sơn uprising` |
| VII | `1771–1789, Tây Sơn` |

**Negative prompt dùng chung (nếu công cụ hỗ trợ):**

```text
text, letters, Chinese characters, numbers, logo, watermark, signature, frame, border,
photorealistic, photograph, 3d render, plastic, neon, anime, chibi, glamour makeup,
glowing eyes, magic aura, fantasy armour, giant shoulder plates, Chinese imperial palace,
Japanese samurai armour, European, modern clothing, blurry, oversaturated
```

## 4. Bảng màu

Theo bộ nhận diện sách bản đồ ([art-direction.md](art-direction.md#bộ-nhận-diện)): nền chàm `#12252a`, chàm nhạt `#24474b`, vàng đồng `#d9a441` / `#f3d58a`, đỏ son `#a8301f` / `#6e1a10`, giấy `#ecdcb6`, mực bản đồ `#5b3d22`. Mỗi phần thêm **một sắc chủ đạo** theo [art-direction.md](art-direction.md#nguyên-tắc). Mã màu cụ thể của từng phần chốt khi làm phần hình ảnh chi tiết.

### Logo và biểu tượng

- Logo, favicon và ảnh chia sẻ dựng bằng `scripts/brand/build_logo.py` (Python + fontTools; font Playfair Display SC 900, Cormorant SC 700, Noto Serif TC 900 tải từ Google Fonts, giấy phép OFL; bờ biển Natural Earth 50m). Script ghi ra `logo.svg`, `wordmark.svg`, `icon.svg`, `og.svg`.
- Chép `logo.svg`, `wordmark.svg` vào `public/brand/`, `icon.svg` vào `src/app/`. `apple-icon.png` (180×180) chụp từ `icon.svg` bằng Chromium (Playwright). Logo vẽ bằng code chỉ là bản tạm.
- `opengraph-image.jpg` (1200×630) là ảnh thumbnail Shan tạo bằng prompt (06/12/2026), cắt về tỉ lệ 1,91:1.

## 5. Khối theo loại hình

Dán ngay sau khối phong cách chung.

### 5.1 Chân dung bán thân

```text
Bust portrait (head, shoulders, upper chest), three-quarter view, slightly idealised but mature
and historical face, Vietnamese features. Clothing accurate to {era}: {clothing}. One accent
colour on the garment: {accent}. Soft misty paper background with a faint ink landscape of
{place}. Character clearly separated from background. Square 1:1.
```

- Thông số: 1:1, tạo 1024×1024, xuất `webp` 384×384. Mắt nằm khoảng 38% chiều cao từ trên; một phần tư dưới để trống cho tên.
- Ví dụ `{clothing}` Phần I: `cross-collar tunic (áo giao lĩnh) of coarse cloth, wrapped head scarf, lamellar leather armour`.

### 5.2 Quân cờ binh chủng trên bản đồ

```text
Single game unit token, top-down three-quarter view, a small standing figure of a {class}
holding {weapon}, full body, chunky readable silhouette, thick ink outline, flat fills, faction
colour on scarf and shield: {faction colour}. Transparent background, centred, 12% margin.
```

- Thông số: 1:1, xuất 128×128 (hiển thị 32–48px). Thử thu còn 32px vẫn nhận ra binh chủng.
- Một binh chủng có đúng **một dáng chuẩn** (phác tay trước), mỗi phần chỉ đổi trang phục theo thời.

### 5.3 Tranh nền chương / trang *Sơn Hà Lục*

```text
Wide illustration as a page of an old Vietnamese atlas-chronicle, parchment with faint map grid,
{scene}. Loose ink wash edges fading into blank paper on the left and right, leaving
space for text. 16:9.
```

- Ví dụ `{scene}` Phần I Ch.6: `the Bạch Đằng river at low tide, sharpened wooden stakes rising from the water, small light boats luring large warships`.

### 5.4 Biểu tượng (kỹ năng, vật phẩm, binh chủng)

```text
Square game icon, ornate emblem, one bold central object: {object}, bronze gold outline,
deep teal and one accent colour {accent}, at most three details, transparent background.
```

- Thông số: 1:1, xuất 128×128.

## 6. Kiểm tra trước khi gắn vào game

- [ ] Đúng thời: trang phục, vũ khí, kiến trúc khớp `{era}`; không lẫn kiểu cung đình Trung Hoa, giáp samurai hay giáp châu Âu.
- [ ] Đúng nét: viền vàng đồng hoặc mực, chuyển sắc nhẹ, không bóng nhựa 3D; đặt cạnh logo và ảnh đã duyệt nhìn cùng một bộ.
- [ ] Đọc được: quân cờ và biểu tượng nhận ra được ở 32px.
- [ ] Không có chữ, chữ Hán giả, chữ ký hay watermark.
- [ ] Nhân vật có chi tiết truyền thuyết (ví dụ Lê Lai mặc hoàng bào, Yết Kiêu lặn đục thuyền) được ghi rõ trong ghi chú lịch sử.
- [ ] Đã lưu prompt cuối cùng vào file prompt tương ứng.

## 7. Lưu trữ

| Thứ | Chỗ để |
| :--- | :--- |
| Prompt theo nhân vật / chương | `docs/design/art/prompts/<part>/<id>.md` (tạo khi bắt đầu làm) |
| Ảnh gốc (PNG lớn) | Ngoài repo (máy của Shan hoặc bộ nhớ đám mây); repo chỉ giữ ảnh đã xuất |
| Ảnh dùng trong game | `public/art/<loại>/<id>.webp` |

Ảnh do công cụ tạo ra phải kiểm tra điều khoản sử dụng của công cụ đó trước khi phát hành. Không đưa tranh của họa sĩ khác hay của game khác vào làm ảnh tham chiếu.
