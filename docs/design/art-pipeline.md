# Quy trình hình ảnh: vẽ tay + prompt tạo ảnh

> Trạng thái: **bản nháp, tạm hoãn** (Shan, 05/12/2026: phần hình ảnh sẽ thiết kế sau). Hướng chung đã chốt là kết hợp vẽ tay và prompt. Khối phong cách ở mục 3 và bảng màu ở mục 4 đã đổi sang phong cách **sách bản đồ** (Shan 06/12/2026, xem [art-direction.md](art-direction.md)). Từ 07/12/2026 Shan tự tạo ảnh bằng Dreamina từ prompt Claude viết; Claude không vẽ art bằng code. Bộ prompt đầy đủ cho 10 phần: [art/prompts/](art/prompts/README.md) (08/12/2026).

Hình ảnh của game được làm theo hai đường: **vẽ tay** và **prompt tạo ảnh**, cả hai theo cùng [định hướng đồ họa](art-direction.md). Khối phong cách ở mục 3 là thứ giữ cho hai đường cùng một nét. Cách làm dựa theo bộ prompt của Cờ Lau (`docs/06-art/prompts/` trong repo Reed-Banner).

## 1. Chia việc: cái gì vẽ tay, cái gì dùng prompt

| Loại hình | Cách làm | Lý do |
| :--- | :--- | :--- |
| Phác thảo bố cục, tranh mẫu phong cách (*key art*) | **Vẽ tay** (Shan) | Tranh gốc để đặt chuẩn, làm ảnh tham chiếu cho prompt |
| Chân dung nhân vật lịch sử (bán thân) | Prompt **có ảnh tham chiếu**, rồi chỉnh tay | Nhiều nhân vật (khoảng 110 ở 10 phần), cần đồng bộ |
| Quân cờ/hình nhân binh chủng trên bản đồ | Phác tay dáng chuẩn → prompt theo bộ → chỉnh tay | Phải đọc được ở 32–48px, cần nhất quán tuyệt đối |
| Ô địa hình (nước, đồi, làng, thành, cọc…) | **Vẽ tay hoặc SVG**; prompt chỉ dùng tạo vân giấy, vân sóng | Ô phải ghép liền mạch, prompt khó ghép đúng |
| Tranh nền chương, tranh chuyển cảnh, trang *Sơn Hà Lục* | Prompt | Số lượng lớn (119 màn ở 10 phần), ít yêu cầu chính xác theo ô |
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
Style: ornate illustrated history art for a Vietnamese strategy game, in the look of an antique
hand-painted atlas-chronicle. Aged parchment (#ecdcb6) with faint map grid lines and warm brown
map ink (#5b3d22). Decorative elements outlined in burnished bronze gold (#d9a441), lacquer red
accents (#a8301f), deep teal mountains and waves (#24474b), stylised auspicious clouds with spiral
curls, curling waves with spiral gold crests. Clean dark ink linework, soft graded colour and
gentle drop shadows, painterly but crisp, rich but restrained, like the reference emblem.
Dark teal background (#162a31) with a faint grid when a background is needed.
Historical Vietnam, {era}. Dignified, epic, period-accurate, not cartoonish.
```

`{era}` thay theo phần (10 phần theo [GDD 10 phần](v10/gdd-10-phan.md)):

| Phần | `{era}` |
| :--- | :--- |
| 1 | `931–944, the era of Ngô Quyền, end of the Northern domination` |
| 2 | `950–979, Đinh Bộ Lĩnh, the twelve warlords and the Đinh dynasty` |
| 3 | `979–1005, the Early Lê dynasty of Lê Hoàn` |
| 4 | `1005–1028, founding of the Lý dynasty and the move of the capital to Thăng Long` |
| 5 | `1069–1077, the Lý dynasty war with Song China` |
| 6 | `1257–1288, the Trần dynasty resisting the Mongol-Yuan invasions` |
| 7 | `1377–1399, the late Trần dynasty, wars with Champa, first firearms` |
| 8 | `1416–1428, the Lam Sơn uprising against the Ming occupation` |
| 9 | `1625–1660, the Nguyễn lords of Đàng Trong, matchlocks and bronze cannon` |
| 10 | `1771–1789, the Tây Sơn movement` |

**Dòng tránh dùng chung.** Dreamina (Seedream) không có ô negative prompt riêng, nên phần cần tránh viết thành một câu ở cuối prompt:

```text
Avoid: text, letters, Chinese characters, numbers, watermark, signature, photorealistic
photograph, 3d render, plastic look, neon, anime, chibi, glamour makeup, glowing eyes, magic
aura, fantasy armour, giant shoulder plates, Chinese imperial palace, Japanese samurai armour,
European armour, Qing queue hairstyle (except Qing characters), modern clothing, blurry,
oversaturated.
```

## 4. Bảng màu

Theo bộ nhận diện sách bản đồ ([art-direction.md](art-direction.md#bộ-nhận-diện)): nền chàm `#162a31`, chàm nhạt `#24474b`, vàng đồng `#d9a441` / `#f3d58a`, đỏ son `#a8301f` / `#6e1a10`, giấy `#ecdcb6`, mực bản đồ `#5b3d22`. Mỗi phần thêm **một sắc chủ đạo** theo [art-direction.md](art-direction.md#nguyên-tắc). Mã màu cụ thể của từng phần chốt khi làm phần hình ảnh chi tiết.

### Logo và biểu tượng

- Logo: ảnh Shan tạo bằng prompt “huy hiệu núi sông” (07/12/2026). Claude cắt bỏ watermark, tách nền cho trong suốt (giữ kín phần trong vòng tròn, khử viền màu nền), xuất `public/brand/logo.webp` (1200×983).
- Favicon: cắt tròn phần huy hiệu → `src/app/icon.png` (512×512, nền trong); `src/app/apple-icon.png` (180×180, nền chàm).
- Ảnh chia sẻ: thumbnail sách bản đồ Shan tạo, cắt về 1,91:1 → `src/app/opengraph-image.jpg` (1200×630).
- Ảnh gốc lưu ở thư mục dự án `thiet-ke/logo/`.

## 5. Bộ prompt theo loại hình

Khối theo loại hình và nội dung cụ thể (bìa phần, chân dung từng nhân vật, quân cờ từng binh chủng, 26 ô địa hình, giao diện, tranh 119 chương) ở **[art/prompts/](art/prompts/README.md)** (08/12/2026). Cách ghép prompt và mẹo dùng Dreamina ở file README của thư mục đó.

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
| Bộ prompt theo loại hình | `docs/design/art/prompts/` |
| Prompt cuối cùng đã dùng cho từng ảnh | ghi vào dòng tương ứng trong bộ prompt, hoặc `docs/design/art/prompts/da-dung/<id>.md` khi dài |
| Ảnh gốc (PNG lớn) | Ngoài repo (máy của Shan hoặc bộ nhớ đám mây); repo chỉ giữ ảnh đã xuất |
| Ảnh dùng trong game | `public/art/<loại>/<id>.webp` |

Ảnh do công cụ tạo ra phải kiểm tra điều khoản sử dụng của công cụ đó trước khi phát hành. Không đưa tranh của họa sĩ khác hay của game khác vào làm ảnh tham chiếu.
