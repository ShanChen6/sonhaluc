# Quy trình nội dung

Tài liệu trong `docs/design/` là **nguồn gốc** của nội dung. Quy trình dưới đây chuyển chúng thành dữ liệu game trong `content/` theo [data-model.md](data-model.md).

## Kiểm kê nội dung

| Phần | Triều đại | Chương | Nhân vật chính (GDD 4.x) | Trục Support | Hội thoại Support (C / B / A) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| I | Nhà Ngô | 12 | 8 (+ 2 không định danh) | 5 | 11 (5 / 5 / 1) |
| II | Đinh – Tiền Lê | 12 | 8 | 5 | 12 (5 / 5 / 2) |
| III | Lý | 12 | 7 | 4 | 7 (4 / 2 / 1) |
| IV | Trần | 12 | 14 | 6 | 11 (6 / 5 / 0) |
| V | Hồ | 12 | 13 | 4 | 9 (4 / 3 / 2) |
| VI | Hậu Lê | 12 | 8 | 5 | 15 (5 / 5 / 5) |
| VII | Tây Sơn | 12 | 10 | 5 | 15 (5 / 5 / 5) |
| Trục Quân sư | *(đã bỏ 05/12/2026)* | | | | |
| **Tổng** | | **84** | | | **101** |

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

**Thêm chương mới**: thêm file JSON vào `content/chapters/part-N/`, import nó trong `src/data/parts/part-N.ts` và thêm id vào `src/data/partIndex.ts` (đúng thứ tự, ngoại truyện ghi `side: true`). Nội dung mỗi phần là một gói JS riêng, game chỉ tải khi người chơi vào phần đó (`loadPart`); test báo lỗi nếu `partIndex.ts` lệch.

## Hội thoại cốt truyện (trước và sau trận)

Viết ở `docs/design/chapter-dialogues/part-<n>.md`, rồi chạy `pnpm story:build` để sinh `content/dialogues/story/part-<n>.json`. `pnpm content:check` báo lỗi nếu JSON chưa khớp với Markdown. Định dạng:

```
## <id cảnh> — <tiêu đề>                      id dạng p1-ch07-pre / p1-ch07-post; cảnh giữa trận p1-ch12-t1 (t + số lượt), gọi bằng hiệu ứng `scene` trong `events` của chương
* **Bối cảnh:** <một câu>
* **<Người nói>:** <lời thoại>
* *(Ghi chú: <ghi chú lịch sử cho câu ngay trên>)*
```

*(Người nói `Quân sư` đã bỏ ngày 05/12/2026.)*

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

Mỗi phần mở bằng tiêu đề `## Phần <số La Mã>: <tên>`; script gán hội thoại vào đúng `part` theo tiêu đề đó (I đến VIII). Trục *Quân sư ↔ Chủ tướng* đã bỏ ngày 05/12/2026.

`pnpm story:build` (`scripts/story.ts`, từ M3) làm việc này:
1. Đọc `docs/design/support-dialogues.md`, gộp một cặp xuất hiện ở nhiều giai đoạn thành một `SupportPair`.
2. Tên nhân vật đổi thành id bằng cách bỏ dấu (“Đinh Công Trứ” → `dinh-cong-tru`). Id cặp là hai id xếp theo bảng chữ cái, nối bằng `--`.
3. Ghi `content/dialogues/support/part-<n>.json`. `pnpm content:check` báo lỗi nếu JSON chưa khớp kịch bản, bậc không theo thứ tự C → B → A, khoảng chương ngoài 1–12, hoặc cặp mở trước Chương 9 của Phần I trỏ tới đơn vị chưa có.

Hội thoại xem được ở màn chuẩn bị trận hoặc màn tổng kết của chương `N` khi: là bậc kế tiếp của cặp, đủ điểm, và `N` nằm trong khoảng chương của hội thoại. Bỏ lỡ khoảng chương thì không xem lại được bậc đó.

## Thư viện Sơn Hà Lục

Viết ở `docs/design/library/part-<n>.md`, mỗi chương một trang `## <id chương> — <tiêu đề>` gồm các đoạn văn, dòng `* **Nguồn:**` và `* **Trong game:**` (nói rõ phần hư cấu). `pnpm story:build` sinh `content/library/part-<n>.json`; trang mở khi người chơi thắng chương đó. Lời văn là tóm tắt của dự án, không chép bản dịch.

## Quy tắc chỉnh sửa

- Sửa **thiết kế** (luật, nhân vật, cốt truyện): sửa file trong `docs/design/` trước, sau đó cập nhật dữ liệu.
- Sửa **cân bằng** (chỉ số, hằng số): sửa trực tiếp `content/`, ghi lý do trong commit.
- Hội thoại Support: sửa trong `docs/design/support-dialogues.md` rồi chạy lại script, không sửa tay file JSON sinh ra.

## Nhân vật đại diện

Một số phần dùng đơn vị không định danh (*Thủy tướng ven sông*, *Nghĩa sĩ Lam Sơn*, *Quân Thánh Dực*, *Nghĩa quân Tây Sơn*…). Theo rà soát nhân vật 05/12/2026, các đơn vị này không có Support. Trong dữ liệu đặt `isHistorical: false` và dùng `id` theo vai trò (`p6-nghia-si-lam-son`). 
## Tách Phần VI – Hậu Lê và Phần VII – Tây Sơn

Đã chốt: Hậu Lê và Tây Sơn là **hai phần riêng**, mỗi phần 12 chương, nâng tổng số lên **7 phần / 84 chương**.

**Đã xong:** GDD mục 1, 4.6, 4.7, 5.6, 5.7 đã viết lại theo tiến trình lịch sử:

- **Phần VI – Hậu Lê (khởi nghĩa Lam Sơn):** Lũng Nhai → Chí Linh → Lê Lai cứu chúa → hòa hoãn → Đa Căng → Khả Lưu – Bồ Ải → Tân Bình – Thuận Hóa → ba đạo ra Bắc → Tốt Động – Chúc Động → vây Đông Quan → Chi Lăng – Xương Giang → Hội thề Đông Quan.
- **Phần VII – Tây Sơn:** Tây Sơn thượng đạo → mở kho chia lương → kế cũi tù hạ Quy Nhơn → giữ đất giữa hai gọng kìm → cửa Cần Giờ → Rạch Gầm – Xoài Mút → Phú Xuân → rạn nứt huynh đệ → lên ngôi ở núi Bân → thần tốc ra Tam Điệp → Hà Hồi – Ngọc Hồi → Đống Đa.

Cơ chế mới cần xây cho hai phần này: *Tâm công* (chiêu dụ thay vì đánh), màn hy sinh theo cốt truyện (Lê Lai), triển khai nhiều đội độc lập, chọn phe hòa hoãn, chia lương (đổi *Lương thảo* lấy *Sĩ khí*), gió mùa trên biển, dòng chảy sông, giao tranh không đổ máu, hành quân nhiều chặng với luân phiên võng cáng, mộc bản, voi chiến, kỳ binh.

Kịch bản Support của Phần VI và Phần VII (mỗi phần 15 hội thoại) cũng đã viết lại theo 5 trục quan hệ của mỗi phần, khớp với các mốc *Support* mà GDD yêu cầu trong từng chương (ví dụ Lê Lợi ↔ Lê Lai bậc A ở Chương 3, Nguyễn Huệ ↔ Ngô Thì Nhậm bậc A ở Chương 10).

## Kiểm tra lịch sử

Kết quả đối chiếu cả 7 phần với *Đại Việt sử ký toàn thư* (Phần I–VI) và *Hoàng Lê nhất thống chí* (Phần VII) nằm trong [`docs/design/history-notes/`](../design/history-notes/README.md). Khi sửa cốt truyện hoặc hội thoại, cập nhật ghi chú của phần tương ứng. Mọi chi tiết hư cấu có chủ ý phải được ghi rõ ở đó và trong GDD.
