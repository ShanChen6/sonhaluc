# NPC, cửa hàng – kho đồ, khu thao luyện: bản đề xuất

> Trạng thái: **đã chốt** (06/12/2026). Viết theo yêu cầu của Shan ngày 06/12/2026; Shan trả lời cùng ngày. Kết quả chốt ở mục "Kết quả chốt" ngay dưới; các mục ★ phía sau giữ lại làm lịch sử. Bản đồ trao đổi riêng.

## Kết quả chốt (Shan, 06/12/2026)

- **EXP phụ: giữ mục "Nhận EXP phụ".** EXP mà NPC (quân không tên, khách mời) kiếm được chuyển cho một nhân vật chủ chốt người chơi chọn, kể cả trong chương có hai nhân vật chủ chốt và trong thao luyện.
- **Cửa hàng, kho đồ, vật phẩm: đồng ý** (vũ khí, bình thuốc hồi phục, đồ dùng…).
- **Khu thao luyện: đồng ý.**
- Các câu ★ khác Shan không phản đối, theo phương án đề xuất: khách mời có tên là NPC; NPC gục không tính vào "Không ai gục"; tiền tên **quan**; Binh Phù, Chiến Mã Lệnh, Ấn Triện mua được từ nửa sau phần, **Thiên Mệnh Ấn chỉ từ nhiệm vụ**; bảng đồ chung (chưa làm đồ đặc trưng từng phần); thao luyện không giới hạn, thưởng tiền giảm dần; chỉ nhân vật chủ chốt vào thao luyện; chương ít nhân vật chủ chốt giữ nguyên.

**Đã làm trong code:** NPC (mục 1): quân không tên là NPC, cờ `auto` cho NPC tự hành. Dùng thử ở Phần 3 Ch.6 (phục binh Đá Lăn), Phần 3 Ch.8 (quân ta tới cứu), Phần 10 Ch.12 (hai voi). Cửa hàng, túi đồ, đồ dùng (mục 2): tiền quan (thắng chương 300, mỗi nhiệm vụ phụ +100, số tạm), hàng ở `content/shop/shop.json`, đồ dùng ở `content/items/items.json`, túi 5 ô, lệnh Đổi vũ khí / Dùng đồ trong trận. Diễn võ trường (mục 3): mở sau Ch.1 mỗi phần, ba mức Dễ/Vừa/Khó, quân diễn võ (hư cấu, `content/units/thao-luyen.json`) theo cấp trung bình nhân vật chủ chốt (−1/0/+1), 3 bản đồ 14×10 dùng chung (`content/training/training.json`), tối đa 6 người, thiếu thì thêm binh lính thao luyện (NPC); tiền 150/250/400 quan giảm 25% mỗi lần đánh lại cùng mức trong chặng (sàn 25%), vật liệu rèn chỉ lần đầu mỗi chặng. Thao luyện không ghi vào danh sách chương đã thắng.

## 0. Hiện trạng trong code

- Mọi đơn vị phe ta không phải `transient` (kể cả quân không tên như Hương binh Đường Lâm) đều nhận EXP, lên cấp, được ghi vào đội hình (`roster`) theo id đặt quân (`nq-1`, `bb-2`…), mang sang chương sau.
- Khách mời (`transient`) không giữ EXP; EXP của họ chuyển cho người được chọn ở mục **Nhận EXP phụ** trong màn chuẩn bị.
- Kho đồ: mỗi người cầm **một** vũ khí, có kho chung (vũ khí dự phòng), vật liệu rèn để sửa, vật phẩm thăng cấp. Chưa có tiền, chưa có cửa hàng, chưa có đồ dùng trong trận.
- Mỗi phần là chiến dịch độc lập: đội hình, kho đồ tính riêng từng phần.

## 1. Nhân vật chủ chốt và NPC

### 1.1 Phân loại

| Loại | Là ai | EXP, cấp | Đội hình, kho | Ai điều khiển |
| :--- | :--- | :--- | :--- | :--- |
| **Chủ chốt** | Nhân vật lịch sử có tên (`isHistorical: true`) không phải khách mời | Nhận EXP, lên cấp, thăng cấp | Có trong đội hình, có túi đồ | Người chơi |
| **NPC theo lệnh** | Quân không tên (Hương binh, Bộ binh, Thủy binh…) và khách mời có tên | Không nhận EXP; chỉ số, cấp, vũ khí do chương cấp sẵn | Không vào đội hình, không mang sang chương sau, không dùng kho | Người chơi (đi, đánh như thường) |
| **NPC viện binh** | Quân đồng minh tự hành | Như trên | Như trên | Máy, đi sau lượt ta (như quân địch nhưng đánh địch) |

- Chỉ số NPC do chương đặt (`level` ở chỗ đặt quân), nên chương sau tự mạnh lên theo mạch truyện, không cần cày cho NPC.
- NPC viện binh: thêm cờ `auto` cho chỗ đặt quân phe ta. Hết lượt ta thì máy cho chúng đi theo hành vi như địch (`charge`, `hold`, `guard-area`, `march` tới vùng…), đánh quân địch. Người chơi thấy, không bấm được. Màu khung riêng (ví dụ xanh lá).
- Ví dụ: Ch.12 Phần 10, voi của Đô đốc Bảo từ Đại Áng làm NPC viện binh tự lao vào đầm Mực; Ch.8 Phần 10, quân mới kén ở làng là NPC theo lệnh.

### 1.2 Câu hỏi ★

1. ★ **Khách mời có tên** (Văn Khuông, Đô đốc Long, Hám Hổ Hầu…): **xếp vào NPC (không EXP)** hay coi là chủ chốt trong chương họ có mặt?
2. ★ EXP do NPC kiếm được: **bỏ hẳn, gỡ mục "Nhận EXP phụ"** hay giữ (chuyển cho một nhân vật chủ chốt)?
3. ★ NPC gục có tính vào nhiệm vụ "Không ai gục" không? Đề xuất: **chỉ tính nhân vật chủ chốt**.
4. ★ Một số chương chỉ có một hai nhân vật chủ chốt (ví dụ Phần 10 Ch.4 chỉ có Nguyễn Huệ). Như vậy được không, hay cần thêm nhân vật chủ chốt ở các phần ít người?

## 2. Cửa hàng và kho đồ

### 2.1 Tiền

- Thêm **tiền** (gọi là *quan tiền*), nhận từ thưởng chương, nhiệm vụ phụ và khu thao luyện. Tiền tính riêng từng phần như kho đồ.
- ★ Tên đơn vị tiền: **quan** (theo tiền đồng thời phong kiến) hay tên khác?

### 2.2 Cửa hàng

- Mở ở màn chuẩn bị trận (cạnh kho và thăng cấp). Hàng bán theo **phần và chương**, đúng thời: Phần 1–6 không bán hỏa khí; hỏa sung từ Phần 7, hỏa hổ ở Phần 10.
- Bán: vũ khí thường (kiếm, giáo, cung, nỏ, rìu), đồ dùng trong trận (xem 2.4), vật liệu rèn. Bán lại đồ cho cửa hàng được nửa giá.
- ★ Vật phẩm thăng cấp (Binh Phù, Chiến Mã Lệnh, Ấn Triện, Thiên Mệnh Ấn): **chỉ nhận từ nhiệm vụ** như hiện nay, hay cho mua với giá cao? Đề xuất: Binh Phù, Chiến Mã Lệnh, Ấn Triện mua được từ nửa sau phần; **Thiên Mệnh Ấn chỉ từ nhiệm vụ**.

### 2.3 Kho đồ nhân vật

- Mỗi nhân vật chủ chốt có **túi 5 ô**: vũ khí và đồ dùng; một vũ khí là vũ khí đang cầm. Kho chung không giới hạn, chỉ dùng ở màn chuẩn bị.
- Trong trận có lệnh **Đổi vũ khí** (trong túi) và **Dùng đồ**. Đổi vũ khí không mất lượt; dùng đồ mất lượt.
- NPC không có túi; dùng vũ khí chương cấp.

### 2.4 Đồ dùng trong trận (bản đầu, số tạm)

| Đồ | Tác dụng | Ghi chú |
| :--- | :--- | :--- |
| Thuốc trị thương | Hồi 10 HP cho mình | Dùng 3 lần |
| Thuốc nam | Hồi 20 HP | Từ Phần 7 (cuối Trần, thời Tuệ Tĩnh; năm cần đối chiếu) |
| Lương khô | +5 Lương thảo cho phe ta | Cho chương có Lương thảo |
| Rượu khao quân | +5 Sĩ khí phe ta | Một lần mỗi trận |

- ★ Có muốn đồ đặc trưng từng phần (ví dụ "nỏ liên châu" chỉ ở Phần 2–3) không, hay giữ chung một bảng?

## 3. Khu thao luyện

- Mỗi phần có **Diễn võ trường**, vào từ danh sách chương, mở sau khi thắng Ch.1 của phần.
- Trận ngắn (6–8 lượt), bản đồ nhỏ, quân địch không tên. Cấp địch theo **cấp trung bình đội hình chủ chốt** (cộng trừ 1), có ba mức: Dễ, Vừa, Khó.
- Thưởng: EXP như trận thường, tiền và vật liệu rèn theo mức. Thua không mất gì (người gục hồi lại như mọi chương), vũ khí vẫn mòn (để cửa hàng, vật liệu rèn có ý nghĩa).
- Bản đồ: 3–4 bản đồ cho mỗi phần, cắt từ địa hình các chương đã có (đồng, rừng núi, sông nước, thành), để dùng lại nội dung.
- ★ Cày **không giới hạn** hay giới hạn (ví dụ 3 trận giữa hai chương)? Đề xuất: **không giới hạn, nhưng thưởng tiền giảm dần khi đánh lại cùng một mức trong cùng một chặng** để người chơi không phải cày mới thắng được chương truyện.
- ★ Có cho NPC theo lệnh vào thao luyện không? Đề xuất: **chỉ nhân vật chủ chốt**, thêm 2–3 binh lính thao luyện (NPC) nếu đội quá ít.
- Lịch sử: diễn võ, thao luyện là bối cảnh chung (hư cấu), không gắn trận có thật; ghi nhãn **thao luyện, hư cấu**.

## 4. Ảnh hưởng tới phần đã làm

- 10 phần hiện đặt nhiều quân không tên làm đơn vị phe ta: sẽ chuyển thành NPC (bỏ EXP, bỏ khỏi đội hình). Save cũ: bỏ các mục đội hình không phải chủ chốt khi nạp (nâng phiên bản save).
- Thưởng chương thêm tiền; nhiệm vụ phụ có thể thưởng tiền thay vật liệu.
- Cân bằng (M6) phải tính thêm: đội chủ chốt có thể cày trước khi vào chương khó.

## 5. Thứ tự làm đề xuất

1. NPC (mục 1): nhỏ, đổi ngay cảm giác chơi.
2. Tiền, cửa hàng, túi đồ ở màn chuẩn bị (mục 2.1–2.3).
3. Khu thao luyện (mục 3).
4. Lệnh Đổi vũ khí, Dùng đồ trong trận (mục 2.3–2.4).
