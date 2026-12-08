# UI/UX & luồng màn hình

> Trạng thái: **bản nháp** (05/12/2026). Tài liệu này chỉ quy định **luồng và cách tương tác**. Hình thức (màu, font, khung) theo [định hướng đồ họa](../design/art-direction.md); component dùng chung và token màu ở [ui-components.md](ui-components.md) (08/12/2026).

Bố cục responsive theo cỡ màn hình và lớp `InputAdapter` đã mô tả ở [architecture.md](architecture.md#responsive--điều-khiển). Tài liệu này mô tả từng màn và luồng đi giữa chúng.

## 1. Bản đồ màn hình

Giống Cờ Lau: `/` là trang giới thiệu, `/game` là màn chơi một trang. Màn đang hiện do state `scene` quyết định; đổi màn bằng `history.pushState` nên nút Back của trình duyệt và đường dẫn luôn khớp với màn, và tải lại trang vẫn vào đúng màn.

```
/ (landing) ──► /game
                 │
                 ▼
            TITLE ── Tiếp tục ──────────────────────────┐
              │  └─ Cài đặt, Thư viện Sơn Hà Lục          │
              ▼ Chơi mới                                  │
            NAME (tên người chơi cho bản lưu)            │
              ▼                                           ▼
            PART_SELECT (chọn phần đã mở) ──► CHAPTER_MAP (12 chương của phần)
                                                  │
                                                  ▼
                                    STORY (hội thoại mở chương)
                                                  ▼
                                    PREP (đội hình, trang bị, xem bản đồ)
                                                  ▼
                                    BATTLE ◄──► PAUSE_MENU (lưu tạm, cài đặt, bỏ cuộc)
                                                  ▼
                                    RESULT (nhiệm vụ đạt, EXP, Support mở)
                                                  ▼
                                    STORY (hội thoại kết chương) ──► SUPPORT_LIST (nếu có hội thoại mới)
                                                  ▼
                                    CHAPTER_MAP (lưu chiến dịch tự động)
```

| Màn | Đường dẫn | Ghi chú |
| :--- | :--- | :--- |
| `TITLE` | `/game` | “Tiếp tục” chỉ hiện khi có bản lưu |
| `NAME_AVATAR` | `/game/new` | Tên 1–16 ký tự, có dấu tiếng Việt; đổi lại được ở đầu mỗi phần |
| `PART_SELECT` | `/game/parts` | Phần chưa mở hiện khóa, ghi điều kiện mở |
| `CHAPTER_MAP` | `/game/part/<n>` | Bản đồ 12 chương; chương đã qua có thể chơi lại để luyện |
| `STORY` | không đổi đường dẫn | Lớp phủ trên màn hiện tại |
| `PREP` | `/game/part/<n>/ch/<k>/prep` | |
| `BATTLE` | `/game/part/<n>/ch/<k>` | Mở thẳng đường dẫn này khi có lưu tạm thì vào lại trận |
| `RESULT` | lớp phủ trên `BATTLE` | |
| `LIBRARY` | `/game/library` | Thư viện *Sơn Hà Lục*: ghi chú lịch sử đã mở, hội thoại Support đã xem |
| `SETTINGS` | `/game/settings` | |

**Nút Back:**
- Ở `BATTLE`, nút Back mở `PAUSE_MENU` thay vì rời trận, để tránh mất trận vì bấm nhầm.
- Ở `PREP`, nút Back quay về `CHAPTER_MAP`.
- Ở các màn khác, nút Back về màn trước.

## 2. Bàn cờ: luồng một lượt của người chơi

Máy trạng thái của lớp nhập liệu trong trận:

```
IDLE
 ├─ chọn đơn vị ta chưa hành động ──► UNIT_SELECTED (tô vùng đi xanh, vùng đánh đỏ)
 │     ├─ chọn ô trong vùng đi ──► MOVE_PREVIEW (đơn vị đứng tạm ở ô mới)
 │     │     └─ xác nhận ô ──► ACTION_MENU (Đánh, Kỹ năng, Vật phẩm, Đổi đồ, Chờ)
 │     │            ├─ Đánh/Kỹ năng ──► TARGET_SELECT ──► FORECAST ──► xác nhận ──► chạy giao tranh ──► IDLE
 │     │            ├─ Chờ ──► IDLE (đơn vị chuyển màu đã hành động)
 │     │            └─ Hủy ──► UNIT_SELECTED (đơn vị về ô cũ)
 │     └─ Hủy ──► IDLE
 ├─ chọn đơn vị địch ──► xem vùng đánh của địch đó (bật/tắt)
 ├─ chọn ô trống ──► thông tin địa hình
 └─ “Kết thúc lượt” ──► hỏi xác nhận nếu còn đơn vị chưa hành động ──► EnemyPhase
```

Quy tắc:

- **Chưa xác nhận hành động thì đi lại được:** trước khi chọn một hành động ở `ACTION_MENU`, đơn vị luôn quay về ô cũ được. Không có undo sau khi đã đánh, vì RNG đã chạy.
- **Trên điện thoại, chạm hai lần:** chạm một lần để xem trước, chạm lần hai vào cùng ô để xác nhận. Không có thao tác nào chỉ dùng được bằng hover.
- **Vùng nguy hiểm:** một nút bật/tắt tô vùng mà mọi địch đánh tới được ở lượt sau.
- **Dự báo giao tranh (`FORECAST`):** hai cột ta và địch, gồm HP trước và sau, sát thương, Hit, Crit, số đòn (×2 khi đánh hai lần), Độ bền vũ khí và hệ số khắc chế (mũi tên lên hoặc xuống). Ghi rõ cả hiệu ứng địa hình, thủy triều và Sĩ khí.
- **Môi trường báo trước:** đầu mỗi lượt, một dải thông báo ngắn nói thay đổi môi trường (ví dụ “Nước rút: cọc ngầm lộ ra”). Lịch triều và gió hiện ở góc HUD, kèm số lượt còn lại đến lần đổi tiếp.
- **Lượt địch:** có nút tua nhanh (×2, ×4) và nút bỏ qua hoạt cảnh. Camera tự theo đơn vị địch đang đi.
- **Nhân vật chính và người cần bảo vệ** có dấu riêng trên bàn cờ, vì họ gục là thua.

## 3. Hội thoại

- Hộp thoại ở cạnh dưới màn hình, có chân dung và tên người nói.
- **Điều khiển:**
  - Chạm hoặc nhấn phím để hiện hết câu đang chạy; chạm lần nữa để sang câu tiếp.
  - Có các nút Tự chạy, Lịch sử (xem lại câu đã qua) và Bỏ qua. Bỏ qua phải hỏi xác nhận nếu là lần đầu xem.
- Chi tiết là truyền thuyết hoặc hư cấu có biểu tượng sách nhỏ. Chạm vào biểu tượng để mở ghi chú lịch sử tương ứng.
- Chữ tối thiểu 16px trên điện thoại. Có cài đặt cỡ chữ.

## 4. Prep Phase

- Danh sách nhân vật có lọc theo Archetype. Nhân vật cùng `rotationGroup` được gom lại để dễ xoay tua.
- Nhân vật chính và các đơn vị bắt buộc của chương có dấu khóa, không bỏ ra được.
- Hiện số Lương thảo khởi đầu và mức tiêu hao dự kiến theo số đơn vị triển khai.
- Xem trước bản đồ, vị trí địch đã biết và các ô triển khai.

## 5. Màn kết quả

Thứ tự hiện: mục tiêu Chính, Phụ, Nhân vật/Support, Thử thách (đạt hay trượt) → EXP và lên cấp từng người → Support tăng bậc → trang *Sơn Hà Lục* mới mở. Mỗi khối có nút bỏ qua hoạt cảnh.

## 6. Lưu

- **Lưu chiến dịch:** tự động sau mỗi chương.
- **Lưu tạm:** một slot, trong `PAUSE_MENU`. Thoát trận giữa chừng thì hỏi có lưu tạm không. Vào lại trận thì xóa slot.
- Khi lưu, hiện chỉ báo nhỏ ở góc màn hình, không chặn thao tác.

## 7. Cài đặt

| Mục | Lựa chọn |
| :--- | :--- |
| Tốc độ hoạt cảnh | Thường, Nhanh, Bỏ qua giao tranh |
| Giảm chuyển động | Theo hệ thống (`prefers-reduced-motion`), Bật, Tắt. Khi bật: bỏ rung màn, thay hiệu ứng bay bằng mờ dần |
| Cỡ chữ hội thoại | Nhỏ, Vừa, Lớn |
| Tốc độ chữ | Chậm, Vừa, Hiện ngay |
| Xác nhận kết thúc lượt | Bật/Tắt |
| Âm lượng | Nhạc, Hiệu ứng (khi có âm thanh) |

## 8. Bàn phím (máy tính)

| Phím | Tác dụng |
| :--- | :--- |
| Mũi tên / WASD | Di chuyển con trỏ ô |
| Enter / Space | Chọn, xác nhận |
| Esc / Backspace | Hủy, quay lại |
| Tab | Đơn vị ta tiếp theo chưa hành động |
| D | Bật/tắt vùng nguy hiểm |
| E | Kết thúc lượt |

## 9. Tiếp cận (accessibility)

Các quy tắc dưới đây lấy theo các mục ưu tiên cao nhất của bộ hướng dẫn UI/UX (tiếp cận, chạm, bố cục):

- Vùng chạm tối thiểu 44×44px, cách nhau ít nhất 8px.
- Không truyền thông tin chỉ bằng màu: vùng đi, vùng đánh và vùng nguy hiểm dùng cả hoa văn (chấm, gạch chéo). Phe ta và phe địch phân biệt bằng cả hình viền. Đây cũng là nguyên tắc địa hình trong định hướng đồ họa.
- Chữ trên nền đạt tương phản 4.5:1.
- Mọi nút chỉ có biểu tượng đều có nhãn cho trình đọc màn hình (`aria-label`).
- Thao tác chọn được làm cả bằng bàn phím, và có viền focus rõ.
- Không khóa zoom của trình duyệt. Không có cuộn ngang ngoài bàn cờ.
- Mọi thao tác đều có phản hồi trong 100ms (đổi trạng thái nút, âm thanh nhỏ khi có).

## 10. Việc cần làm khi tới M2

- [ ] Phác khung (wireframe) cho `BATTLE` ở ba cỡ màn hình.
- [ ] Thử luồng chạm hai lần với người chưa chơi game chiến thuật.
- [ ] Đo thời gian một lượt trung bình ở Chương 1 để chỉnh tốc độ hoạt cảnh mặc định.
