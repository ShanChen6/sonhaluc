# Hướng dẫn cho AI làm việc trong repo Sơn Hà Lục

Game chiến thuật theo lượt về lịch sử Việt Nam, mỗi phần theo một nhân vật lịch sử (Ngô Quyền, Đinh Bộ Lĩnh, Lê Hoàn…), chỉ chạy trên web. Đọc [README.md](README.md) trước.

## Tài liệu

- `docs/design/` là **nguồn sự thật** cho nội dung: GDD, kịch bản Support, ghi chú lịch sử, định hướng đồ họa. Sửa nội dung game ở đây trước, rồi mới sửa `content/`.
- `docs/implementation/` là tài liệu kỹ thuật. Quyết định đã chốt ghi ở [decisions.md](docs/implementation/decisions.md); việc chưa chốt ở [open-questions.md](docs/implementation/open-questions.md). Không tự chốt thay Shan một mục trong danh sách câu hỏi mở.
- Tài liệu viết bằng **tiếng Việt**, giữ thuật ngữ kỹ thuật tiếng Anh (`Command`, `EnvironmentRule`, *Hit*, *Crit*…).
- Hằng số cân bằng hiện là **số tạm**; không coi là luật cuối.

## Lịch sử và bản quyền

- Nguồn sử dùng để đối chiếu (Toàn thư, Hoàng Lê nhất thống chí, Đại Nam thực lục) là **bản dịch còn bản quyền**: không đưa toàn văn vào repo, chỉ trích đoạn ngắn kèm năm hoặc hồi.
- Mọi thay đổi cốt truyện phải khớp `docs/design/history-notes/`. Chi tiết truyền thuyết hoặc hư cấu phải được ghi rõ là truyền thuyết/hư cấu.
- Quân sư (nhân vật người chơi) không bao giờ thay đổi kết cục lịch sử.

## Code

- Công nghệ: Next.js 16 + React 19 + Tailwind 4 + PixiJS 8, TypeScript strict, pnpm, Node 24 (như Cờ Lau). Đọc [architecture.md](docs/implementation/architecture.md).
- `src/core/` là TypeScript thuần: **không** import React, Next, PixiJS hay API trình duyệt, **không** dùng `Math.random()` hay `Date.now()`; mọi ngẫu nhiên qua RNG có seed.
- Không copy code hay asset của game khác vào repo.
- Trước khi commit: `pnpm check`; sửa giao diện hoặc luồng màn thì thêm `pnpm e2e`. Xem [test-process.md](docs/implementation/test-process.md).

## Commit

- Commit **trực tiếp trên `develop`**, không mở PR trừ khi Shan yêu cầu.
- Commit message bằng **tiếng Anh**, theo Conventional Commits (xem [git-workflow.md](docs/implementation/git-workflow.md)).
- Tác giả và người commit: `Shan <131275070+ShanChen6@users.noreply.github.com>`.
- **Không** thêm dòng `Co-Authored-By`, `Claude-Session`, “Generated with/by Claude Code” hay “Requested by Shan · project thread” vào commit hoặc PR.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
