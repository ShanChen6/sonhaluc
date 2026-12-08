# Bộ prompt tạo hình ảnh *Sơn Hà Lục*

> Trạng thái: **bản đầu** (08/12/2026), viết theo yêu cầu của Shan. Theo hướng **sách bản đồ** đã chốt ở [art-direction.md](../../art-direction.md); quy trình, khối phong cách chung và bước kiểm tra ở [art-pipeline.md](../../art-pipeline.md). Thiết kế đồ họa chi tiết vẫn **tạm hoãn**: bộ prompt này để Shan tạo ảnh thử khi muốn, không chặn các mốc code.

Shan tạo ảnh bằng **Dreamina** (mô hình Seedream) từ các prompt ở đây; Claude không vẽ art bằng code. Ảnh tạo ra luôn qua bước chỉnh tay và kiểm tra ([art-pipeline.md mục 6](../../art-pipeline.md#6-kiểm-tra-trước-khi-gắn-vào-game)) rồi mới vào game.

## Các file

| File | Nội dung | Số ảnh cần (ước) |
| :--- | :--- | :--- |
| [nhan-dien.md](nhan-dien.md) | Tranh chủ đạo, màn tiêu đề, bìa 10 phần, ấn son, nền chàm | ~15 |
| [chan-dung.md](chan-dung.md) | Chân dung nhân vật: khung chung, trang phục theo thời, phe địch, danh sách nhân vật 10 phần | ~110 |
| [quan-co.md](quan-co.md) | Quân cờ binh chủng, quân địch theo phe, thú rừng, vật thể trên bản đồ | ~80 |
| [dia-hinh.md](dia-hinh.md) | 26 ô địa hình trên trang bản đồ | ~30 |
| [giao-dien.md](giao-dien.md) | Khung, nút, hộp hội thoại; biểu tượng vũ khí, vật phẩm, trạng thái | ~60 |
| [tranh-chuong.md](tranh-chuong.md) | Tranh mở chương, trang *Sơn Hà Lục* trong thư viện | 109 + 1 |

## Cách ghép một prompt

Mỗi prompt gồm 4 khối, dán theo thứ tự, cách nhau một dòng trống:

1. **Khối phong cách chung** ([art-pipeline.md mục 3](../../art-pipeline.md#3-khối-phong-cách-chung-dán-vào-đầu-mọi-prompt)), thay `{era}` theo phần.
2. **Khối theo loại hình** (đầu mỗi file ở đây).
3. **Nội dung riêng** (dòng trong bảng của từng file).
4. **Dòng tránh** (`Avoid: …`) ở cuối.

Ví dụ ghép xong (chân dung Ngô Quyền):

```text
[khối phong cách chung, {era} = 931–944, the era of Ngô Quyền, end of the Northern domination]

[khối chân dung ở chan-dung.md]

Subject: Ngô Quyền, Vietnamese general around 40 years old, calm and resolute, short beard,
hair in a topknot under a dark cloth head wrap, iron lamellar armour over an indigo cross-collar
tunic, hand resting on a sword hilt. Accent colour: deep indigo. Background hint: a wide river
mouth with low limestone hills.

Avoid: text, letters, Chinese characters, watermark, signature, photorealistic, 3d render,
anime, chibi, fantasy armour, giant shoulder plates, Japanese samurai armour, European armour,
Qing queue hairstyle, modern clothing.
```

## Mẹo dùng Dreamina

- **Viết câu tự nhiên, rõ chủ thể trước, phong cách sau.** Seedream hiểu mô tả dài tốt hơn chuỗi từ khóa rời. Câu quan trọng nhất đặt đầu khối nội dung.
- **Không có ô negative prompt riêng:** đưa phần cần tránh vào câu `Avoid: …` ở cuối, và nói điều muốn có thay vì chỉ nói điều cấm (ví dụ “clean background with no writing” thay vì chỉ “no text”).
- **Ảnh tham chiếu:** khi tạo cả một bộ (chân dung, quân cờ, biểu tượng), đính kèm 1–2 ảnh đã duyệt cùng bộ làm tham chiếu phong cách, và ghi rõ trong prompt: “Keep: the art style, outline thickness and palette of the reference. Change: the subject.” Không dùng tranh của họa sĩ khác hay game khác làm tham chiếu.
- **Tỉ lệ khung:** chọn tỉ lệ trong ô cài đặt của Dreamina, đồng thời ghi trong prompt (`Square 1:1`, `16:9`…) cho chắc.
- **Chữ trong ảnh:** Seedream vẽ được chữ nhưng **hay sai dấu tiếng Việt** (từng ra LỰC thay vì LỤC). Quy ước của bộ này: **không bao giờ xin chữ tiếng Việt trong ảnh** trừ tranh tiêu đề, và chữ trên giao diện luôn do code đặt. Khi buộc phải có chữ, soát từng dấu trước khi dùng.
- **Tạo 4 bản, chọn 1**, rồi dùng chức năng sửa vùng (inpaint) của Dreamina để sửa tay, mặt, vũ khí trước khi tải về. Ghi lại prompt cuối cùng vào file prompt của nhân vật hoặc chương (xem [art-pipeline.md mục 7](../../art-pipeline.md#7-lưu-trữ)).
- **Điều khoản:** kiểm tra điều khoản thương mại của Dreamina trước khi phát hành; cắt watermark nếu bản tải về có.

## Đặt tên ảnh tải về

`<loai>-<phan>-<id>-v<n>.png`, ví dụ `chan-dung-p1-ngo-quyen-v2.png`, `quan-co-chung-cung-thu-v1.png`, `o-dia-hinh-river-v3.png`. `id` lấy đúng id trong `content/` (`ngo-quyen`, `cung-thu`, `river`…) để Claude gắn vào game không phải đoán. Gửi ảnh vào thư mục dự án `thiet-ke/anh-tao/` (hoặc tải lên luồng chat); Claude cắt, xuất `webp` vào `public/art/<loai>/<id>.webp`.

## Thứ tự tạo đề xuất

1. Bìa phần và màn tiêu đề ([nhan-dien.md](nhan-dien.md)): chốt cảm giác chung trước.
2. 3–4 chân dung Phần 1 và 4 quân cờ chung: chốt nét, rồi lấy làm ảnh tham chiếu cho cả bộ.
3. Ô địa hình (thử Phần 1 Ch.6 Bạch Đằng): chốt cỡ ô và độ dày nét.
4. Phần còn lại theo phần đang làm trong code.
