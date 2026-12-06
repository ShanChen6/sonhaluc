# Nhật ký quyết định

> Trạng thái: **đang dùng**. Mỗi quyết định Shan đã chốt ghi một dòng, mới nhất ở trên. Chi tiết nằm ở tài liệu được dẫn; file này chỉ để tra nhanh. Việc chưa chốt ở [open-questions.md](open-questions.md).

Ngày theo giờ Việt Nam (UTC+7).

| Ngày | Quyết định | Chi tiết |
| :--- | :--- | :--- |
| 07/12/2026 | **Giữ vòng khắc chế 3 (Kiếm > Rìu > Giáo), thêm lớp vai trò**: giáo khắc kỵ binh, Khiên binh giảm 50% sát thương cung, nỏ, hỏa khí nhưng bị rìu khắc (×1.5). Không mở vòng 5 vì quá ít nhân vật dùng rìu, cung | [combat-spec.md](combat-spec.md) mục Vòng khắc chế |
| 07/12/2026 | **Tạm bỏ thua do quá giới hạn lượt**; làm lại cùng phần cân bằng. Số `turnLimit` vẫn giữ trong file chương, nhiệm vụ tinh thông "xong trong N lượt" vẫn tính | `TURN_LIMIT_ENFORCED` trong `src/data/chapters.ts` |
| 07/12/2026 | **Bản đồ lớn có khám phá**: chương thường 32×22, trận lớn 40×28; mỗi chương vẽ tay với vùng khám phá (rương, làng, lò rèn, cổng khóa cần chìa, lối bí mật) và đoạn truyện giữa trận. Mẫu: Phần 1 Ch.1 | [combat-spec.md](combat-spec.md) |
| 07/12/2026 | **Rương chắc chắn có đồ hiếm**, xịn hơn đồ ghé được; ô có đồ ghé được **không đánh dấu** trên bản đồ | [v10/dia-hinh-va-vat-pham.md](../design/v10/dia-hinh-va-vat-pham.md) mục 2.1 |
| 07/12/2026 | **Chở quân bằng thuyền**: sông nước chỉ thủy binh, thuyền vào được; bộ binh lên thuyền đứng kề, thuyền thả quân lên bờ; người trên thuyền làm thuyền đi chậm lại | [v10/dia-hinh-va-vat-pham.md](../design/v10/dia-hinh-va-vat-pham.md) mục 1.2 |
| 07/12/2026 | **Ghé để nhận đồ**: làng, lò rèn, cửa động, bến đò… có lệnh Ghé; đồ có hai loại: **ngẫu nhiên** (rút lại mỗi lần vào trận) và **cố định** (chương đặt sẵn, chắc chắn có) | [v10/dia-hinh-va-vat-pham.md](../design/v10/dia-hinh-va-vat-pham.md) |
| 07/12/2026 | **Logo: huy hiệu núi sông** (đề xuất, chờ Shan duyệt) (vòng tròn vàng, núi chàm, mặt trời đỏ, sóng vàng + chữ đỏ son viền vàng), ảnh Shan tạo; favicon là huy hiệu cắt tròn. Thumbnail sách bản đồ làm ảnh chia sẻ. Bỏ logo vẽ bằng code | [art-direction.md](../design/art-direction.md) |
| 06/12/2026 | **Đồ họa đổi sang phong cách “sách bản đồ”** (theo ảnh mẫu logo của Shan): sách mở có bản đồ Việt Nam kẻ lưới, chữ đỏ son viền vàng, mây, núi, sóng, lửa, ấn son, trên nền chàm sẫm có lưới. Thay hướng “trang sách” nét mực, màu khắc gỗ phẳng (05/12). Logo mới, favicon, ảnh chia sẻ, trang đầu và màn tiêu đề đã dùng; giao diện trong trận chuyển sau | [art-direction.md](../design/art-direction.md), [art-pipeline.md](../design/art-pipeline.md) |
| 06/12/2026 | **Bàn cờ ô cố định, không zoom** (kéo chuột hoặc phím mũi tên khi bản đồ rộng hơn màn hình); **menu hành động** hiện ngay sau khi đi, chọn lệnh là xong lượt, có nút Quay lại khi chưa hành động; **Dùng đồ, Trao đổi không hết lượt**; chơi được bằng cả chuột lẫn bàn phím | [combat-spec.md](combat-spec.md) |
| 06/12/2026 | **NPC, cửa hàng, thao luyện**: chỉ nhân vật chủ chốt nhận EXP và vào đội hình; quân không tên và khách mời là NPC (theo lệnh hoặc tự hành); giữ "Nhận EXP phụ" để dồn EXP của NPC cho một nhân vật chủ chốt (cả trong thao luyện); làm cửa hàng, túi đồ, đồ dùng (bình thuốc…), khu thao luyện | [v10/npc-cua-hang-thao-luyen.md](../design/v10/npc-cua-hang-thao-luyen.md) |
| 05/12/2026 | **Phần 10: Bùi Thị Xuân, Trần Quang Diệu, Võ Văn Dũng không ra trận**, chỉ nhắc ở đoạn kết Chương 12 (giữ kết quả rà soát nhân vật 05/12; ĐNTL, HLNTC không chép ba người ở các trận 1771–1789). Ch.2 "Nữ Tướng Cưỡi Voi" đổi thành trận đánh úp phủ Quy Nhơn năm 1773 | [v10/phan-10.md](../design/v10/phan-10.md) |
| 05/12/2026 | **Hồng Hiến theo đội Phần 3 từ Ch.1 tới Ch.7** (hết trận phá Tống 981). Toàn thư chép ông làm Thái sư năm 980 và mất năm 988. Support Phần 1–3 viết lại theo đội hình mới, bỏ hẳn Support cũ giai đoạn 944–951 | [v10/phan-3.md](../design/v10/phan-3.md) |
| 05/12/2026 | **Chiến dịch độc lập + Di sản gián tiếp**: người chơi nhảy cóc tự do giữa 10 phần nên **không kế thừa nhân vật** (cấp, chỉ số, kho đồ không sang phần khác). Mọi phần mở ngay, chương trong phần mở lần lượt. Thay bằng **Ấn Biên niên** (thắng chương cuối phần) và Di sản nhân vật. Con số và danh sách thưởng là bản phác (câu hỏi mở 11) | [v10/di-san.md](../design/v10/di-san.md) |
| 05/12/2026 | **Thiết kế 10 phần thay thế** (Shan gửi): 10 phần, 109 chương + 1 ngoại truyện, cây thăng cấp hai nhánh và bậc 3. Thay cấu trúc 8 phần. Shan chốt: **giữ khung 10 phần và tên chương, sửa chỗ sai thời, ghi nhãn truyền thuyết**; GDD 10 phần là chuẩn khi hai tài liệu lệch nhau. Phần 2 kéo tới năm 979 (thay quyết định dừng ở 968) | [v10/ra-soat.md](../design/v10/ra-soat.md) |
| 05/12/2026 | **Tách Phần III Lê Hoàn trong code**: Chương 6–12 cũ của Phần II thành `p3-ch01`…`p3-ch07`; bản lưu cũ tự đổi id chương đã thắng. Bỏ đơn vị quân sư, nghề khởi đầu, báu vật gia truyền và kỹ năng *Ghi vào sử sách*. Ba hội thoại Support cũ của Đinh Tiên Hoàng sau năm 968 thành cảnh chương Phần III. Các phần sau đổi số (Lý IV … Tây Sơn VIII) | [data-model.md](data-model.md#bổ-sung-khi-tách-phần-iii) |
| 05/12/2026 | **Không có màn chọn nhân vật chính**: các phần chơi lần lượt, lối chơi xoay quanh nhân vật chính và vài nhân vật phụ. Màn chuẩn bị cho chọn **người nhận EXP phụ**: EXP của quân đồng hành trong trận chuyển cho người ấy | [combat-spec.md](combat-spec.md) |
| 05/12/2026 | **Nhân vật chính là người lịch sử**, mỗi phần theo một người (Ngô Quyền, Đinh Bộ Lĩnh, Lê Hoàn…). **Bỏ hẳn quân sư hư cấu**; lời ghi chú lịch sử thành chú thích của game. Phần Đinh Bộ Lĩnh dừng ở việc lên ngôi (968), Lê Hoàn tách thành phần riêng; thời Trần cân nhắc chia nhỏ. Thay quyết định 04/12 về quân sư và quyết định chọn nghề cho quân sư cùng ngày. Cấu trúc phần chi tiết còn mở (câu 10) | GDD mục 1 và 4.0 (cần viết lại) |
| 05/12/2026 | ~~**Quân sư chọn nghề** ở đầu mỗi phần (Chấp Bút, Thư Kiếm, Trì Giáo)~~ (đã bỏ cùng quân sư) | — |
| 05/12/2026 | Chọn quân xong là **ra lệnh ngay tại chỗ** được (đánh, kỹ năng, chờ) mà không cần đi | [combat-spec.md](combat-spec.md) |
| 05/12/2026 | Giữ **Lương thảo** (GDD 2.3) dù game cùng thể loại thường không có: Lương thảo và Sĩ khí làm áp lực thời gian mềm thay cho chỉ dựa vào giới hạn lượt | [combat-spec.md](combat-spec.md) |
| 05/12/2026 | **Làm lối chơi trước, cân bằng sau**: không chỉnh số liệu tới khi đủ lối chơi | [roadmap.md](roadmap.md) |
| 05/12/2026 | Có **chọn độ khó Dễ / Bình thường / Khó** trước khi vào mỗi phần | [ai-spec.md](ai-spec.md) mục 3 |
| 05/12/2026 | Đơn vị ta gục trong trận **luôn hồi phục** ở chương sau; permadeath và độ khó để M6 (thành tùy chọn) | [open-questions.md](open-questions.md) |
| 05/12/2026 | M2: bản đồ chương viết thẳng trong JSON (`rows` + `legend`), chưa dùng Tiled; hội thoại cốt truyện viết ở `docs/design/chapter-dialogues/` rồi sinh JSON bằng `pnpm story:build` | [data-model.md](data-model.md#file-chương-ở-m2), [content-pipeline.md](content-pipeline.md) |
| 05/12/2026 | M0 xong (repo nối Vercel); bắt đầu M1 với trận thử dùng tên binh chủng, không gán nhân vật lịch sử vào trận không có thật | [roadmap.md](roadmap.md#m1--lõi-chiến-đấu) |
| 05/12/2026 | Bỏ trục Support phụ giữa quân sư và nhân vật không định danh (trái quy tắc đơn vị không định danh không có Support) | [character-review.md](../design/character-review.md) |
| 05/12/2026 | Bắt đầu M0: dựng khung Next.js theo cấu hình Cờ Lau, CI GitHub Actions | [roadmap.md](roadmap.md#m0--nền-móng) |
| 05/12/2026 | Áp dụng rà soát nhân vật cho **cả 7 phần** (Phần I trước, Phần II–VII sửa xong hết rồi commit một lượt); kịch bản Support còn 101 hội thoại | [character-review.md](../design/character-review.md), [history-notes/](../design/history-notes/README.md) |
| 05/12/2026 | Nhân vật lịch sử **không hư cấu**: đúng thời, đúng phe, đúng trận; giữ truyền thuyết phổ biến (Lê Lai, Yết Kiêu) có ghi chú “theo truyền thuyết”; lời thoại riêng được viết thêm nếu không mâu thuẫn với sử | [character-review.md](../design/character-review.md) |
| 05/12/2026 | Thiết kế hình ảnh chi tiết **tạm hoãn**, Shan làm sau; M1–M4 dùng hình tạm vẽ bằng code | [art-direction.md](../design/art-direction.md) |
| 05/12/2026 | Hình ảnh làm bằng **vẽ tay kết hợp prompt tạo ảnh** theo một khối phong cách chung; ảnh tạo bằng prompt luôn được chỉnh tay | [art-pipeline.md](../design/art-pipeline.md) |
| 05/12/2026 | Phong cách đồ họa: 2D nhìn từ trên xuống, **“trang sách Sơn Hà Lục”** (nét mực, giấy dó, màu phẳng kiểu khắc gỗ) | [art-direction.md](../design/art-direction.md) |
| 05/12/2026 | **Tài khoản riêng** của Sơn Hà Lục, database riêng; sau này chuyển sang tài khoản chung ShanVerse. Bản đầu lưu trên máy | [architecture.md](architecture.md#đã-chốt-thêm-05122026) |
| 05/12/2026 | Công nghệ: **giống Cờ Lau**, gồm Next.js 16, React 19, Tailwind 4, PixiJS 8, TypeScript, pnpm, Vercel | [architecture.md](architecture.md#công-nghệ-shan-chốt-05122026) |
| 05/12/2026 | Phần VII Ch.1–8 đối chiếu với *Đại Nam thực lục* tập 1 | [part-7-tay-son.md](../design/history-notes/part-7-tay-son.md) |
| 04/12/2026 | Nhân vật chính xuyên suốt: **quân sư** do người chơi đặt tên, thuộc dòng họ giữ sách *Sơn Hà Lục*, mỗi phần một hậu duệ; không đổi kết cục lịch sử | GDD mục 4.0 |
| 04/12/2026 | Đối chiếu cả 7 phần với nguồn sử; sửa các chỗ sai niên đại | [history-notes/](../design/history-notes/README.md) |
| 04/12/2026 | Tách Hậu Lê và Tây Sơn thành **Phần VI và VII** → 7 phần, 84 chương | GDD mục 1 |
| 04/12/2026 | Hằng số cân bằng **để sau** (M6); số hiện tại là số tạm | [combat-spec.md](combat-spec.md) |
| 04/12/2026 | Nền tảng: **chỉ web, responsive** (máy tính, máy tính bảng, điện thoại) | [architecture.md](architecture.md) |
| 04/12/2026 | Nhánh `main` và `develop`; commit thẳng trên `develop` bằng tên Shan, message tiếng Anh, không có dòng ghi công AI | [git-workflow.md](git-workflow.md), [AGENTS.md](../../AGENTS.md) |
| 04/12/2026 | Tài liệu viết bằng tiếng Việt, giữ thuật ngữ kỹ thuật tiếng Anh | |
