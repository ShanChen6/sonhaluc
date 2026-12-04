# Quy trình nội dung

Tài liệu trong `docs/design/` là **nguồn gốc** của nội dung. Quy trình dưới đây chuyển chúng thành dữ liệu game trong `content/` theo [data-model.md](data-model.md).

## Kiểm kê nội dung

| Phần | Triều đại | Chương | Nhân vật chính (GDD 4.x) | Trục Support | Hội thoại Support (C / B / A) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| I | Nhà Ngô | 12 | 8 | 4 | 8 (3 / 3 / 2) |
| II | Đinh – Tiền Lê | 12 | 7 | 5 | 11 (4 / 5 / 2) |
| III | Lý | 12 | 6 (+ nhóm biên cương) | 4 | 8 (3 / 4 / 1) |
| IV | Trần | 12 | 8 | 4 | 9 (3 / 4 / 2) |
| V | Hồ | 12 | 7 | 4 | 8 (4 / 3 / 1) |
| VI | Hậu Lê | 12 | cần tách | cần tách | 9 hiện gộp chung VI/VII |
| VII | Tây Sơn | 12 | cần tách | cần tách | (xem trên) |
| **Tổng** | | **84** (72 đã đặc tả) | | | **53** |

Mỗi chương trong GDD đã có đủ 6 trường (Bối cảnh, Bản đồ & Cơ chế, Nhiệm vụ, Luồng sự kiện, Xoay tua & Tài nguyên, Ghi chú hội thoại). Phần còn thiếu để dựng được chương:

- Bản đồ (lưới ô, vị trí địa hình, điểm triển khai, vị trí địch).
- Chỉ số và trang bị của địch, hành vi AI.
- Lượt xuất hiện viện binh cụ thể (GDD đôi khi chỉ ghi “giữa trận”).
- Hội thoại cốt truyện mở đầu/kết màn (GDD chỉ ghi điểm nhấn).

## Từ GDD sang JSON chương

| Trường GDD | Trường dữ liệu | Ghi chú |
| :--- | :--- | :--- |
| Bối cảnh & Thời điểm | `context` | Giữ nguyên văn |
| Bản đồ & Cơ chế đặc thù | `map.file`, `map.environment` | Vẽ bản đồ trên Tiled; cơ chế thành `TideCycle` / `WeatherRule` |
| Nhiệm vụ *Chính / Phụ / Nhân vật / Thử thách* | `objectives.primary / secondary / character / mastery` | Mỗi câu chuyển thành một `Condition` |
| Luồng sự kiện & Nhịp lượt | `events[]` | “Lượt 3–4 xuất hiện viện binh” → `{ turn: 3, type: "reinforce", … }` |
| Gợi ý xoay tua & Tài nguyên | `deployment.hints`, `startingSupply` | |
| Ghi chú hội thoại / Support | `dialogues` | Liên kết tới `SupportConversation` mở trong chương |

## Từ kịch bản Support sang JSON

Kịch bản có cấu trúc đều, có thể **chuyển tự động** bằng script:

```
## Phần <số La Mã>: <triều đại>                    → part
### Giai đoạn <n>: Chương a–b — <tên>               → stage
#### <k>. <Nhân vật A> ↔ <Nhân vật B> *(<trục>)*    → SupportPair.units, axis
##### Support <C|B|A> — Chương x–y: <tiêu đề>       → SupportConversation.rank, chapterRange, title
* **Bối cảnh:** …                                    → setting
* **<Tên>:** <lời thoại>                             → lines[]
```

Script `tools/parse-support.ts` (sẽ viết ở M3) sẽ:
1. Đọc `docs/design/support-dialogues.md`.
2. Ánh xạ tên nhân vật sang `UnitDef.id` qua bảng `content/units/aliases.json` (ví dụ “Chủ tướng” ở Phần VI bản gốc sẽ thành Lê Lợi hoặc Nguyễn Huệ tùy phần).
3. Báo lỗi nếu người nói không thuộc cặp, hoặc `chapterRange` nằm ngoài 1–12.
4. Ghi `content/dialogues/support/part-<n>.json`.

## Quy tắc chỉnh sửa

- Sửa **thiết kế** (luật, nhân vật, cốt truyện): sửa file trong `docs/design/` trước, sau đó cập nhật dữ liệu.
- Sửa **cân bằng** (chỉ số, hằng số): sửa trực tiếp `content/`, ghi lý do trong commit.
- Hội thoại Support: sửa trong `docs/design/support-dialogues.md` rồi chạy lại script, không sửa tay file JSON sinh ra.

## Nhân vật đại diện

Một số phần dùng nhân vật không định danh lịch sử cụ thể (*Công binh trưởng*, *Chỉ huy tiền tuyến*, *Quan văn cải cách viên*, *Chủ tướng*, *Mưu sĩ chiến lược*, *Nghĩa sĩ / Dân binh*…). Trong dữ liệu đặt `isHistorical: false` và dùng `id` theo vai trò (`p5-cong-binh-truong`). 
## Tách Phần VI – Hậu Lê và Phần VII – Tây Sơn

Đã chốt: Hậu Lê và Tây Sơn là **hai phần riêng**, mỗi phần 12 chương, nâng tổng số lên **7 phần / 84 chương**.

GDD bản gốc (mục 4.6, 5.6) và kịch bản Support (Phần VI) đang viết chung, dùng vai trò chung với nhiều tên lịch sử khả dĩ. Đề xuất phân bổ nhân vật theo đúng tên đã có trong GDD:

| Vai trò (GDD gốc) | Phần VI – Hậu Lê | Phần VII – Tây Sơn |
| :--- | :--- | :--- |
| Chủ tướng (Lord) | Lê Lợi | Nguyễn Huệ |
| Mưu sĩ chiến lược | Nguyễn Trãi | Cần chọn (cố vấn Tây Sơn) |
| Tướng xung kích | Lê Sát | Bùi Thị Xuân, Võ Văn Dũng |
| Tướng thủy quân | Cần chọn | Trần Quang Diệu / Thủy tướng |
| Tướng giữ chốt / Phục kích | Lưu Nhân Chú, Trần Nguyên Hãn | Cần chọn |
| Nghĩa sĩ / Dân binh | Nghĩa sĩ Lam Sơn | Dân binh Tây Sơn |

Việc cần làm trước khi dựng hai phần này:

1. Cập nhật `docs/design/game-design-document.md`: tách mục 1 (bảng kiến trúc), 4.6 và 5.6 thành Phần VI và Phần VII, mỗi phần 12 chương với cốt truyện, bản đồ và nhiệm vụ riêng.
2. Phân 12 chương gốc của Phần VI cho phần phù hợp nhất làm khung, rồi viết thêm 12 chương cho phần còn lại.
3. Tách 9 hội thoại Support Phần VI trong `docs/design/support-dialogues.md` theo cặp nhân vật cụ thể, và viết bổ sung cho phần còn thiếu.

## Kiểm tra lịch sử

Mỗi chương nên có ghi chú nguồn tham khảo trong `docs/design/history-notes/` (tạo khi bắt đầu dựng từng phần), đặc biệt với các biến cố cung đình và nhân vật có tranh luận sử học.
