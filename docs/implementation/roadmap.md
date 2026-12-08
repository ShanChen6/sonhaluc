# Lộ trình triển khai

Lộ trình chia theo mốc (milestone). Mỗi mốc có **đầu ra kiểm chứng được** và **tiêu chí hoàn thành**. Thứ tự bám theo mục 6 của [GDD](../design/game-design-document.md#6-lộ-trình-triển-khai-tiếp-theo).

## Tổng quan

| Mốc | Tên | Phạm vi | Đầu ra chính |
| :--- | :--- | :--- | :--- |
| **M0** | Nền móng | Repo, tài liệu, khung dự án | Tài liệu triển khai, khung project chạy được, CI build |
| **M1** | Lõi chiến đấu | Bàn cờ, di chuyển, giao tranh, công thức | Trận đấu thử trên bản đồ test, unit test công thức |
| **M2** | MVP Phần I | Chương 1 & Chương 6 (Bạch Đằng) | Bản chơi thử 2 chương hoàn chỉnh, deploy web |
| **M3** | Hệ thống tiến trình | EXP, Level Up, thăng cấp, Support, Prep Phase | Lưu/tải, hội thoại Support, xoay tua nhân vật |
| **M4** | Trọn Phần I | 12 chương Nhà Ngô | Phần I chơi được từ đầu đến cuối |
| **M5** | Mở rộng Phần II–VII | 72 chương còn lại | Mỗi phần là một bản phát hành nhỏ |
| **M6** | Hoàn thiện | Cân bằng hằng số, âm thanh, đồ họa | Bản phát hành 1.0 |

## M0 — Nền móng

- [x] Tạo nhánh `main` và `develop`, quy ước commit (xem [git-workflow.md](git-workflow.md)).
- [x] Đưa GDD và kịch bản Support vào `docs/design/`.
- [x] Viết bộ tài liệu triển khai (`docs/implementation/`).
- [x] Chốt nền tảng: **chỉ web, responsive**.
- [x] Chốt công nghệ: **Next.js + React + Tailwind + PixiJS 8**, giống Cờ Lau (xem [architecture.md](architecture.md)).
- [x] Khởi tạo project Next.js 16 + pnpm, theo cấu hình của Cờ Lau (ESLint chặn import vào `src/core`, knip, `node:test` qua tsx, Playwright). RNG có seed ở `src/core/rng.ts`.
- [x] CI: `pnpm check` + build + smoke test trên mỗi push vào `develop`/`main` và mỗi PR (`.github/workflows/ci.yml`).
- [x] Nối Vercel (preview cho `develop`, production cho `main`), region `sin1` trong `vercel.json`.

**Hoàn thành khi:** `pnpm check` và `pnpm build` chạy xanh trên CI, trang landing deploy được lên Vercel.

## M1 — Lõi chiến đấu

- [x] Canvas co giãn theo màn hình (PixiJS 8, `src/app/game/stage/BattleStage.tsx`); chạm/nhấp chọn ô, Esc để hủy.
- [ ] Camera kéo/zoom và `InputAdapter` đầy đủ (bàn phím di con trỏ): làm khi bản đồ lớn hơn màn hình (M2).
- [x] Lưới ô vuông, loại địa hình, chi phí di chuyển theo nhóm di chuyển (`content/terrain/terrain.json`, `src/core/grid`).
- [x] Tìm đường & vùng di chuyển (Dijkstra theo chi phí), vùng tấn công.
- [x] Vòng lặp lượt: Lượt ta → Lượt địch → sự kiện đầu lượt (hồi máu, Lương thảo). Mọi thay đổi qua `Command`, phát lại được. Lượt bên thứ ba để sau.
- [x] Giao tranh: Hit / Crit / BaseDmg / FinalDmg / Follow-up theo [combat-spec.md](combat-spec.md); hằng số đọc từ `content/rules/constants.json`.
- [x] Vòng khắc chế bộ binh và thủy quân (`content/rules/triangle.json`). Đòn công sự nhân hệ số qua `effectiveAgainst`; HP công sự làm ở M2.
- [x] Sĩ khí, Lương thảo, Độ bền vũ khí ở mức cơ bản.
- [x] AI địch cơ bản theo [ai-spec.md](ai-spec.md): chấm điểm nước đi, hành vi `charge`, `hold`, `guard-area`, `in-range`. Phối hợp (độ khó Khó) để sau.
- [x] Bộ RNG có seed để tái lập trận đấu và viết test (làm sớm ở M0).

**Trạng thái (05/12/2026):** trận thử ở `/game` chơi được tới thắng hoặc thua; 45 test lõi và smoke test bàn cờ xanh.

**Hoàn thành khi:** chơi được một trận test thắng/thua; công thức có unit test bao phủ các ca biên (clamp 5–100, Follow-up ngưỡng 4, Sĩ khí < 30 / ≥ 70).

## M2 — MVP Phần I (Chương 1 & Chương 6)

Chọn hai chương đối lập để kiểm chứng hệ thống:

| Chương | Kiểm chứng |
| :--- | :--- |
| **Ch.1 – Khởi nghĩa từ Ái Châu** | Hướng dẫn cơ bản: di chuyển theo địa hình, tầm đánh, EXP, nhiệm vụ 4 tầng, giới hạn lượt |
| **Ch.6 – Đại thắng Bạch Đằng** | Cơ chế khó nhất: chu kỳ thủy triều theo lượt, bãi cọc ngầm ẩn/lộ, thuyền nhẹ vs lâu thuyền, kỹ năng **Hiệu lệnh Bạch Đằng** |

- [x] Nhập chỉ số cơ sở & Growth Rates **tạm** cho đội hình khởi đầu (cân bằng làm ở M6): Quân sư (nhân vật người chơi), Ngô Quyền, Dương Tam Kha, Đinh Công Trứ, Thủy tướng ven sông, Nghĩa binh Ái Châu (+ boss Lưu Hoằng Tháo; boss Ch.1 là chỉ huy canh gác không tên, vì Kiều Công Tiễn chết ở Đại La).
- [x] Dữ liệu 2 chương theo [data-model.md](data-model.md).
- [x] Hình tạm bằng code (khối màu, ký hiệu binh chủng) vì thiết kế hình ảnh để sau.
- [ ] Giao diện bàn cờ + thanh trạng thái (Sĩ khí, Lương thảo, Độ bền, Support), responsive cho máy tính, máy tính bảng và điện thoại. *Đã có Sĩ khí, Lương thảo, Độ bền, con nước, nhiệm vụ; còn thiếu Support (M3) và kéo/phóng to bàn cờ: bản đồ 18 cột trên điện thoại còn nhỏ.*
- [x] Màn hình đặt tên quân sư; điều kiện thua khi quân sư gục.
- [x] Màn hình mục tiêu chương, kết quả trận, hội thoại mở đầu/kết màn.
- [ ] Deploy bản web để chơi thử, kiểm tra trên điện thoại thật (iOS Safari, Android Chrome).

**Trạng thái (05/12/2026):** `/game` chơi được từ màn tiêu đề → đặt tên → chọn Ch.1 hoặc Ch.6 → hội thoại → trận → kết quả → hội thoại sau trận, lưu tên và chương đã thắng trong localStorage. Trận thử cũ chuyển sang `/game/test`. EXP để M3. Còn chờ: thử trên điện thoại thật, kéo/phóng to bàn cờ.

**Hoàn thành khi:** người chơi mới hoàn thành được cả 2 chương trên cả máy tính lẫn điện thoại mà không cần giải thích ngoài game; mọi nhiệm vụ phụ/thử thách đều có thể đạt được.

## M3 — Hệ thống tiến trình

- [x] EXP (100 EXP = 1 cấp), Growth Rates, màn hình tăng chỉ số (nhật ký trận và màn tổng kết chương).
- [x] Thăng cấp binh chủng (mốc Lv.10 + điều kiện cốt truyện/vật phẩm). *Bảng binh chủng Phần I ở GDD mục 3.3; điều kiện vật phẩm chưa có chương nào dùng.*
- [x] Điểm Support, bậc C/B/A, hiệu ứng chỉ số khi đứng kề, mở hội thoại theo chương.
- [x] Prep Phase: chọn đội hình, xoay tua nhân vật cùng Archetype, trang bị, sửa vũ khí. *Đổi người ở các ô không bắt buộc bằng đơn vị dự bị đứng được ở ô đó; ở Ch.1 và Ch.6 chưa có ai dự bị nên chưa thấy.*
- [x] Lưu/tải tiến trình (giữa chương và giữa các phần). *Trận đang dở (08/12/2026): một ô lưu riêng `sonhaluc.suspend` giữ seed đồ ghé được + nhật ký lệnh, mở lại bằng `replay`; nội dung chương đổi thì bỏ. Báu vật gia truyền đã bỏ cùng quân sư.*
- [x] Thư viện *Sơn Hà Lục*: mở trang ghi chú lịch sử sau mỗi chương (đã có trang Ch.1 và Ch.6).
- [x] Định dạng bản lưu JSON có `version`, tách khỏi tài khoản (để sau này chuyển lên server riêng, rồi sang tài khoản chung ShanVerse).

- [x] Chọn độ khó Dễ / Bình thường / Khó trước khi vào mỗi phần (Shan thêm 05/12/2026).
- [x] Kéo và phóng to bàn cờ (việc còn thiếu của M2).

**Trạng thái (05/12/2026):** xong EXP, lên cấp, Support, độ khó, bản lưu v2, Thư viện, thăng cấp, kho đồ (vũ khí giữ Độ bền qua chương, vật liệu rèn, đổi và sửa vũ khí), chọn quân. Lưu giữa chương xong 08/12/2026. Báu vật gia truyền đã làm cùng Phần II. Theo Shan: làm lối chơi trước, cân bằng sau.

## M4 — Trọn Phần I

- [x] Dữ liệu 12 chương (bản đồ, quân, nhiệm vụ 4 tầng, hội thoại trước/sau trận, 6 cảnh giữa trận, trang Thư viện). Hội thoại Support Phần I đã có từ M3.
- [x] Biến cố Cổ Loa: Tam Kha cướp ngôi, Trà Hương, quay giáo Từ Liêm, Hoa Lư năm 951 (chương 9–12); đổi phe theo chương (Tam Kha, Dương Cát Lợi, Đỗ Cảnh Thạc).
- [x] Cơ chế mới: sự kiện kịch bản, công trình có HP, rút lui hoặc bị bắt ở 0 HP, địch chạy trốn và đánh phá, cổng đóng theo lượt, trận đêm, nhiệm vụ cầm cự và rút quân. Xem [data-model.md](data-model.md#bổ-sung-ở-m4-kịch-bản-trong-trận).
- [x] Mở chương lần lượt.
- [x] Kỹ năng riêng của nhân vật Phần I có hiệu lực trong trận (Giữ thành cố thủ, Quân Hoan Châu, Càn quét mặt nước, Che chở dòng chính, Dòng đích trưởng, Chiêu dụ, Ghi vào sử sách). Phần còn thiếu so với GDD ghi ở [combat-spec.md](combat-spec.md#ghi-chú-triển-khai-kỹ-năng-riêng-phần-i-m4-05122026).
- [ ] Cân bằng độ khó, playtest toàn phần.

**Trạng thái (05/12/2026):** chơi được Chương 1 đến 12 theo thứ tự. Chưa cân bằng (theo Shan: lối chơi trước, cân bằng sau): bot thử thô cho thấy Ch.5, Ch.6 thắng được dễ, còn Ch.9–12 khá nặng nếu quân sư chưa lên cấp.

## Sau M4 — Tài khoản riêng & lưu đám mây

- [x] Tài khoản riêng của Sơn Hà Lục (OAuth Google/GitHub, tên đăng nhập + mật khẩu, phiên bằng cookie đã ký), dựa theo cách làm của Cờ Lau, database Neon riêng. Khách không cần cookie vì chơi bằng bản trên máy. Xem [accounts.md](accounts.md).
- [x] Lưu bản lưu lên server (slot `campaign` và trận dở `suspend`, ghi kèm revision); gắn bản lưu trên máy vào tài khoản khi đăng nhập lần đầu; hai bên khác nhau thì hỏi giữ bản nào.
- [x] Bật trên Vercel: tạo database Neon, đặt `DATABASE_URL`, `SESSION_SECRET` và client OAuth GitHub (Shan làm 08/12/2026, đã gộp vào `main`).
- [ ] Ghi chú cho giai đoạn sau: chuyển sang tài khoản chung ShanVerse khi có.

## M5 — Phần II đến VII

Mỗi phần là một bản phát hành nhỏ, cơ chế mới đi kèm:

| Phần | Cơ chế mới cần xây |
| :--- | :--- |
| II – Đinh – Tiền Lê | Sương mù / mưa (giảm tầm nhìn), núi đá vôi Hoa Lư, tuyển mộ sứ quân |
| III – Lý | Đánh phủ đầu nhiều mặt trận, hải đảo ven bờ, phòng tuyến sông Như Nguyệt |
| IV – Trần | Tiêu thổ (kế thanh dã) làm mất kho, cầu phao, đại bản doanh nhiều mũi |
| V – Hồ | Công sự đá có HP, pháo/hỏa khí, tuyến tiếp tế bị chia cắt, màn rút lui |
| VI – Hậu Lê | Khởi nghĩa từ rừng núi, phục kích đường đèo, vây thành, chặn viện binh |
| VII – Tây Sơn | Hành quân thần tốc nhiều chặng, thủy chiến cửa sông, hỏa công, thành lũy liên hoàn |

### Phần II (05/12/2026)

- [x] 12 chương chơi được, mở lần lượt sau khi thắng Phần I; màn chọn chương có thẻ theo phần. Ngày 05/12/2026 tách thành Phần II Đinh Bộ Lĩnh (Ch.1–5) và Phần III Lê Hoàn (Ch.1–7).
- [x] Cơ chế mới: bãi lau che quân, địch đầu hàng ở 0 HP (sang phe ta), hành vi `march`, đổi tầm nhìn và lộ diện giữa trận, rút quân khỏi bản đồ theo kịch bản, trận diễn tập, *Hỏa công* theo chiều gió, cầu tre. Xem [data-model.md](data-model.md#bổ-sung-ở-phần-ii).
- [x] Kỹ năng riêng của nhân vật Phần II. Xem [combat-spec.md](combat-spec.md#ghi-chú-triển-khai-kỹ-năng-riêng-phần-ii-m5-05122026).
- [x] ~~Báu vật gia truyền~~ (đã bỏ cùng quân sư, 05/12/2026).
- [x] Binh chủng Phần II (thập đạo bộ, cung, kỵ; *Hoàng đế Tiền Lê* bậc 3).
- [ ] Cân bằng. Bot thử thô thắng được cả 12 chương ở mức Bình thường, nhưng Ch.3, Ch.5 (Phần II) và Ch.3 (Phần III) bot thắng dưới một nửa số lần; Phần III Ch.4, 5, 7 lại thắng quá nhanh. Số liệu này đo khi còn quân sư.

GDD và kịch bản Support đã tách xong Phần VI và VII, xem [content-pipeline.md](content-pipeline.md#tách-phần-vi-hậu-lê-và-phần-vii-tây-sơn).

## M6 — Hoàn thiện

- [ ] Chốt hằng số cân bằng (thay toàn bộ giá trị tạm trong [combat-spec.md](combat-spec.md)), các mức độ khó.
- [ ] Âm thanh, nhạc, hiệu ứng, minh họa nhân vật.
- [ ] Kiểm tra độ chính xác lịch sử & ghi chú nguồn.
- [ ] Tối ưu hiệu năng trên điện thoại tầm trung (tải lần đầu, FPS, pin). *08/12/2026: nội dung chương, cốt truyện, Support, thư viện tách thành 10 gói theo phần (`src/data/parts/`, `loadPart`), chỉ tải phần đang chơi: JS tải khi mở /game giảm từ ~560 KB còn ~306 KB (gzip), không còn parse 119 chương lúc mở. Còn lại: đo FPS, pin trên máy thật.*
- [ ] Bản địa hóa (tiếng Việt là ngôn ngữ gốc).
