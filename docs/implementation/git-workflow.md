# Quy trình Git & phát hành

## Nhánh

| Nhánh | Vai trò | Quy tắc |
| :--- | :--- | :--- |
| `main` | Bản ổn định, đã phát hành | Chỉ nhận merge từ `develop` khi phát hành. Mỗi lần merge gắn tag phiên bản. |
| `develop` | Nhánh làm việc chính | Commit trực tiếp. Phải luôn build được. |
| `feature/<tên>` | Tính năng lớn (tùy chọn) | Tách từ `develop`, merge lại `develop` khi xong. |
| `hotfix/<tên>` | Sửa lỗi gấp trên bản phát hành | Tách từ `main`, merge vào cả `main` và `develop`. |

Quy trình thường ngày: làm việc và commit trực tiếp trên `develop`.

```bash
git checkout develop
git pull
# ... sửa code / tài liệu ...
git add <files>
git commit -m "feat(combat): add follow-up attack rule"
git push origin develop
```

## Quy ước commit

- Viết bằng **tiếng Anh**, thể mệnh lệnh, dòng đầu ≤ 72 ký tự.
- Theo [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <summary>

<body: why, not what — optional>
```

| `type` | Dùng khi |
| :--- | :--- |
| `feat` | Thêm tính năng gameplay / hệ thống |
| `fix` | Sửa lỗi |
| `docs` | Tài liệu |
| `content` | Dữ liệu chương, nhân vật, hội thoại |
| `balance` | Chỉnh chỉ số / hằng số |
| `refactor` | Tái cấu trúc không đổi hành vi |
| `test` | Thêm / sửa test |
| `chore` | Cấu hình, build, CI, phụ thuộc |

`scope` gợi ý: `combat`, `grid`, `turn`, `morale`, `supply`, `support`, `ai`, `ui`, `p1`…`p6` (phần), `ci`.

Ví dụ:

```
docs: add implementation roadmap and architecture
content(p1): add chapter 6 Bach Dang map and objectives
balance(p1): lower Do Canh Thac base SPD to 7
```

Commit đứng tên tác giả dự án; không thêm dòng `Co-Authored-By` hay chữ ký công cụ tự động.

## Phiên bản

Dùng [SemVer](https://semver.org/) với tag trên `main`:

- `0.1.0` — MVP Phần I (Chương 1 & 6)
- `0.2.0` — Hệ thống tiến trình
- `0.3.0` — Trọn Phần I
- `0.4.0` … `0.9.0` — Lần lượt Phần II … VII
- `1.0.0` — Bản hoàn thiện

## Phát hành

1. Trên `develop`: cập nhật `CHANGELOG.md`, tăng `version` trong `package.json`.
2. Merge `develop` → `main` (`git merge --no-ff develop`).
3. Gắn tag `vX.Y.Z` và push tag.
4. CI build và deploy bản web.

## CI/CD (dự kiến, sau khi có code)

| Sự kiện | Việc chạy |
| :--- | :--- |
| Push vào `develop` | Lint, type-check, test, build |
| Push / tag trên `main` | Như trên + deploy production lên Vercel |

Workflow đặt ở `.github/workflows/`. Bản build `develop` có thể deploy sang môi trường xem trước riêng nếu cần playtest liên tục.
