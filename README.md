# Sơn Hà Lục

Series game **chiến thuật theo lượt (tactical RPG)** lấy bối cảnh lịch sử Việt Nam. Mỗi phần xoay quanh **một nhân vật lịch sử**: Ngô Quyền, Đinh Bộ Lĩnh, Lê Hoàn, rồi các triều Lý, Trần, Hồ, Hậu Lê, Tây Sơn. Số chương mỗi phần theo số trận sử có chép.

Nền tảng phát hành: **web, responsive** (máy tính, máy tính bảng, điện thoại).

Điểm nhấn gameplay: vòng khắc chế binh chủng & thủy quân, địa hình – thời tiết – thủy triều, **Sĩ khí**, **Lương thảo**, **Độ bền vũ khí**, lên cấp / thăng cấp binh chủng, hệ thống **Support (C → B → A)** và xoay tua nhân vật cùng chức năng.

## Tài liệu

### Thiết kế (nguồn gốc nội dung)

| Tài liệu | Nội dung |
| :--- | :--- |
| [Thiết kế 10 phần (thay thế)](docs/design/v10/gdd-10-phan.md) | Tài liệu Shan gửi 05/12/2026: 10 phần, 109 chương, cây thăng cấp hai nhánh ([cay-thang-cap.md](docs/design/v10/cay-thang-cap.md)); rà soát lịch sử ở [ra-soat.md](docs/design/v10/ra-soat.md); chiến dịch độc lập và Di sản ở [di-san.md](docs/design/v10/di-san.md); đặc tả Phần 1 ở [phan-1.md](docs/design/v10/phan-1.md), Phần 2 ở [phan-2.md](docs/design/v10/phan-2.md), Phần 3 ở [phan-3.md](docs/design/v10/phan-3.md), Phần 4 ở [phan-4.md](docs/design/v10/phan-4.md), Phần 5 ở [phan-5.md](docs/design/v10/phan-5.md), Phần 6 ở [phan-6.md](docs/design/v10/phan-6.md), Phần 7 ở [phan-7.md](docs/design/v10/phan-7.md), Phần 8 ở [phan-8.md](docs/design/v10/phan-8.md), Phần 9 ở [phan-9.md](docs/design/v10/phan-9.md), Phần 10 ở [phan-10.md](docs/design/v10/phan-10.md) |
| [Game Design Document](docs/design/game-design-document.md) | Kiến trúc các phần, công thức chiến đấu, tài nguyên, nhân vật, đặc tả từng chương |
| [Kịch bản hội thoại Support](docs/design/support-dialogues.md) | Hội thoại Support C/B/A theo từng phần (Phần I–III theo cấu trúc mới; trục Quân sư đã bỏ) |
| [Ghi chú đối chiếu lịch sử](docs/design/history-notes/README.md) | Đối chiếu từng phần với Toàn thư, Hoàng Lê nhất thống chí và Đại Nam thực lục |
| [Hội thoại cốt truyện](docs/design/chapter-dialogues/part-1.md) | Hội thoại trước và sau trận theo chương (Phần I–III) |
| [Thư viện Sơn Hà Lục](docs/design/library/part-1.md) | Trang ghi chép lịch sử mở sau mỗi chương (Phần I–III) |
| [Định hướng đồ họa](docs/design/art-direction.md) | Phong cách “trang sách Sơn Hà Lục”: nét mực, giấy dó, màu phẳng |
| [Quy trình hình ảnh](docs/design/art-pipeline.md) | Vẽ tay + prompt tạo ảnh: chia việc, khối phong cách chung, mẫu prompt, bước kiểm tra |

### Triển khai

| Tài liệu | Nội dung |
| :--- | :--- |
| [Lộ trình triển khai](docs/implementation/roadmap.md) | Các mốc từ MVP (Phần I) tới bản đầy đủ |
| [Kiến trúc kỹ thuật](docs/implementation/architecture.md) | Công nghệ (Next.js + React + PixiJS, giống Cờ Lau), cấu trúc module, vòng lặp lượt |
| [Mô hình dữ liệu](docs/implementation/data-model.md) | Schema TypeScript/JSON cho đơn vị, vũ khí, địa hình, chương, nhiệm vụ, Support |
| [Đặc tả cơ chế chiến đấu](docs/implementation/combat-spec.md) | Công thức, hằng số tạm tính, quy tắc Sĩ khí / Lương thảo / Độ bền |
| [Quy trình nội dung](docs/implementation/content-pipeline.md) | Chuyển GDD & kịch bản thành dữ liệu game, kiểm kê nội dung |
| [Quy trình Git & phát hành](docs/implementation/git-workflow.md) | Nhánh `main` / `develop`, quy ước commit, build & deploy |
| [Đặc tả AI địch](docs/implementation/ai-spec.md) | Hành vi, chấm điểm nước đi, độ khó, cách AI hiểu thủy triều và mai phục |
| [UI/UX & luồng màn hình](docs/implementation/ui-ux.md) | Bản đồ màn hình, luồng một lượt, dự báo giao tranh, hội thoại, cài đặt, tiếp cận |
| [Quy trình test](docs/implementation/test-process.md) | Ba tầng kiểm tra, nơi đặt test, test cho mỗi chương, smoke test trình duyệt |
| [Nhật ký quyết định](docs/implementation/decisions.md) | Những gì Shan đã chốt, mới nhất ở trên |
| [Câu hỏi còn mở](docs/implementation/open-questions.md) | Việc chưa chốt và đề xuất hiện tại |

Hướng dẫn cho AI làm việc trong repo: [AGENTS.md](AGENTS.md).

## Trạng thái

Dự án đang ở **M5**: `/game` chơi được Phần 1 Ngô Quyền (10 chương), Phần 2 Đinh Bộ Lĩnh (11 chương), Phần 3 Lê Hoàn (11 chương) Phần 4 Lý Công Uẩn (10 chương), Phần 5 Lý Thường Kiệt (10 chương) Phần 6 Trần Hưng Đạo (14 chương và một ngoại truyện) Phần 7 Trần Khát Chân (10 chương) Phần 8 Lê Lợi & Nguyễn Trãi (12 chương), Phần 9 Đào Duy Từ (10 chương) và Phần 10 Quang Trung (12 chương) theo thiết kế 10 phần; các phần là chiến dịch độc lập, chương trong phần mở lần lượt. Có chọn độ khó, hội thoại trước, sau và giữa trận, nhiệm vụ 4 tầng, EXP và lên cấp, thăng cấp binh chủng hai nhánh, chọn quân, kho vũ khí, Support và Thư viện *Sơn Hà Lục*; trận thử lõi ở `/game/test`. Số liệu cân bằng vẫn là số tạm.

## Chạy trên máy

Cần Node 24 và pnpm 10.

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm check    # lint, typecheck, knip, content:check, test
pnpm build
pnpm e2e      # smoke test Playwright (tự build bản production)
```
