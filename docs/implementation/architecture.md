# Kiến trúc kỹ thuật

> Trạng thái: **đã chốt công nghệ** (05/12/2026). Các mục đánh dấu *Cần chốt* sẽ được cập nhật khi có quyết định.

## Nguyên tắc

1. **Tách logic khỏi hiển thị.** Toàn bộ luật chơi (di chuyển, giao tranh, lượt, nhiệm vụ) nằm trong một module thuần TypeScript, không phụ thuộc React hay PixiJS. Nhờ vậy có thể unit test, chạy mô phỏng cân bằng và đổi lớp hiển thị nếu cần.
2. **Dữ liệu điều khiển nội dung.** Chương, đơn vị, vũ khí, địa hình, hội thoại là file JSON được kiểm tra schema. Thêm chương mới không cần sửa code.
3. **Tất định (deterministic).** Mọi phép ngẫu nhiên đi qua RNG có seed. Cùng seed + cùng chuỗi lệnh → cùng kết quả (phục vụ test, replay, debug).
4. **Trạng thái bất biến theo lệnh.** Trạng thái trận đấu chỉ thay đổi qua `Command` (Move, Attack, Wait, UseItem, Trade…) → dễ hoàn tác (undo) và ghi log.

## Công nghệ (Shan chốt 05/12/2026)

Dùng **cùng bộ công nghệ với Cờ Lau** ([ShanChen6/Reed-Banner](https://github.com/ShanChen6/Reed-Banner)), để dùng lại quy ước, công cụ test, script mô phỏng cân bằng và cách nhúng vào ShanVerse.

| Lớp | Công nghệ | Ghi chú |
| :--- | :--- | :--- |
| Ngôn ngữ | **TypeScript** (strict) | Một ngôn ngữ cho client, script và test |
| Nền tảng đích | **Web (trình duyệt), responsive** | Máy tính, máy tính bảng, điện thoại |
| Framework | **Next.js 16** (App Router) + **React 19** | Đồng bộ phiên bản với Cờ Lau và ShanVerse |
| Giao diện ngoài bàn cờ | **React + Tailwind CSS 4** | Menu, HUD, Prep Phase, hội thoại cốt truyện & Support, *Sơn Hà Lục* (thư viện) |
| Render bàn cờ | **PixiJS 8** | Bản đồ lưới ô, đơn vị, vùng di chuyển/tấn công, camera kéo/thu phóng, hiệu ứng. Khác Cờ Lau: ở đây PixiJS vẽ cả bản đồ chứ không chỉ hiệu ứng |
| Logic trận | **TypeScript thuần** trong `src/core/` | ESLint chặn import React/Next/PixiJS, `Math.random()`, `Date.now()` và API trình duyệt (như Cờ Lau) |
| Schema dữ liệu | **Zod** (hoặc kiểm tra tự viết) | Kiểm tra dữ liệu chương/đơn vị khi build và khi test |
| Bản đồ | **Tiled** (`.tmj`) | Vẽ bản đồ trực quan, xuất JSON; loader tự viết đọc vào `src/core/grid` |
| Test | `node:test` qua **tsx**; **Playwright** cho e2e | Theo quy ước Cờ Lau |
| Mô phỏng cân bằng | Script **tsx** (`pnpm sim`) | AI đấu AI hàng nghìn trận trên logic thuần (phục vụ M6) |
| Kiểm tra code | ESLint, `tsc --noEmit`, knip | Gộp trong `pnpm check` |
| Quản lý gói | **pnpm 10**, Node 24 | Như Cờ Lau |
| Lưu tiến trình | `localStorage` trước, sau đó lưu lên server của chính Sơn Hà Lục | Không cần server để chơi bản đầu |
| Tài khoản | **Riêng của Sơn Hà Lục** (Postgres trên Neon + Drizzle, database riêng) | Shan chốt 05/12/2026: chưa dùng chung với Cờ Lau/ShanVerse; code đăng nhập có thể dựa theo Cờ Lau |
| Deploy | **Vercel** | `main` là bản chính thức, `develop` là bản xem trước |

### Cần chốt

- Mốc làm tài khoản và lưu đám mây (đề xuất: sau M4, khi Phần I chơi được trọn).
- Kích thước ô và bảng màu chi tiết: chốt ở M2 sau màn mẫu.

### Đã chốt thêm (05/12/2026)

- **Tài khoản:** tách riêng cho Sơn Hà Lục, không dùng chung. Về sau Shan sẽ làm tài khoản chung cho mọi game trong ShanVerse; khi đó Sơn Hà Lục chuyển sang dùng tài khoản chung. Vì vậy dữ liệu lưu thiết kế thành một khối JSON có `version`, không phụ thuộc vào bảng tài khoản, để chuyển được nguyên khối.
- **Phong cách đồ họa:** 2D nhìn từ trên xuống, “trang sách *Sơn Hà Lục*”: nét mực trên giấy dó, màu phẳng kiểu khắc gỗ. Xem [art-direction.md](../design/art-direction.md).

### Phân chia React và PixiJS

- Một component React `BattleStage` giữ canvas PixiJS; PixiJS chỉ **đọc** `BattleState` và phát sự kiện nhập liệu (chọn ô, kéo camera).
- Sự kiện nhập liệu đi qua `InputAdapter` thành `Command`, áp vào `src/core`, rồi trạng thái mới được đẩy lại cho cả PixiJS lẫn HUD React.
- Hội thoại, menu lệnh và bảng dự báo giao tranh là React đè lên canvas, nên chữ tiếng Việt dùng font web và responsive bằng Tailwind.

## Cấu trúc thư mục dự kiến

```
sonhaluc/
├── docs/
│   ├── design/                 # GDD, kịch bản (nguồn nội dung)
│   └── implementation/         # Tài liệu triển khai
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── page.tsx            # Landing
│   │   └── game/               # Màn chơi: Title, Prep, Battle, Dialogue, Result, Thư viện
│   │       └── stage/          # BattleStage (canvas PixiJS), lớp vẽ bản đồ/đơn vị/hiệu ứng
│   ├── components/             # React: HUD, menu lệnh, dự báo giao tranh, hộp hội thoại
│   ├── core/                   # Luật chơi thuần TS, không import React/Next/PixiJS
│   │   ├── grid/               # Lưới, địa hình, tìm đường, vùng tấn công
│   │   ├── combat/             # Công thức, khắc chế, dự báo giao tranh
│   │   ├── turn/               # Vòng lặp lượt, phase, sự kiện đầu/cuối lượt
│   │   ├── resources/          # Sĩ khí, Lương thảo, Độ bền
│   │   ├── objectives/         # Nhiệm vụ 4 tầng, điều kiện thắng/thua
│   │   ├── progression/        # EXP, Level Up, thăng cấp, Support, quân sư
│   │   ├── environment/        # Thủy triều, thời tiết, cọc ngầm, công sự
│   │   ├── ai/                 # Hành vi địch
│   │   └── rng.ts              # RNG có seed (ví dụ mulberry32)
│   ├── data/                   # Schema Zod + loader
│   └── lib/                    # Lưu tiến trình, tiện ích phía trình duyệt
├── content/
│   ├── units/                  # Nhân vật, chỉ số, growth
│   ├── classes/                # Binh chủng & cây thăng cấp
│   ├── weapons/
│   ├── terrain/
│   ├── chapters/part-1/…       # Mỗi chương: map Tiled + JSON
│   └── dialogues/              # Hội thoại cốt truyện & Support
├── public/                     # Hình, âm thanh, font
├── scripts/                    # parse-support.ts, sim cân bằng, kiểm tra tài liệu
├── tests/                      # node:test
└── e2e/                        # Playwright
```

## Vòng lặp lượt

```
ChapterStart
  └─ PreBattleDialogue → PrepPhase (chọn đội hình, trang bị)
BattleLoop
  ├─ TurnStart(n)
  │    ├─ Environment.tick(n)      # thủy triều, thời tiết, cọc ngầm
  │    ├─ Supply.consume()         # Lương thảo theo đơn vị triển khai & địa hình
  │    ├─ Events.trigger(n)        # viện binh, Mid-battle Event
  │    └─ Morale.checkThresholds()
  ├─ PlayerPhase  → Command* → Objectives.evaluate()
  ├─ EnemyPhase   → AI.plan() → Command* → Objectives.evaluate()
  ├─ OtherPhase   (đồng minh / bên thứ ba, nếu có)
  └─ TurnEnd(n)   → kiểm tra giới hạn lượt, thắng/thua
ChapterEnd
  └─ ResultScreen (nhiệm vụ đạt được, EXP, Support) → PostBattleDialogue → Save
```

`Objectives.evaluate()` chạy sau **mỗi** lệnh, không chỉ cuối lượt, để bắt các điều kiện như “hạ chỉ huy kết thúc màn”.

## Mô-đun môi trường (Environment)

Đây là phần khác biệt nhất so với tactical RPG thông thường, cần thiết kế dạng plugin để mỗi phần thêm cơ chế riêng:

| Cơ chế | Phần sử dụng | Mô tả kỹ thuật |
| :--- | :--- | :--- |
| Thủy triều | I, II, IV, VII | Chu kỳ theo lượt; thay đổi chi phí di chuyển, hiển thị cọc ngầm, chỉ số thuyền lớn |
| Cọc ngầm | I, II, IV | Ô ẩn khi nước lên, gây sát thương/mắc kẹt cho thuyền lớn khi nước rút |
| Thời tiết | II, IV, VI, VII | Sương mù/mưa: giảm tầm nhìn, Hit, tầm bắn |
| Công sự | I, III, V, VI, VII | Tường/cổng/ụ có HP, bị đòn phá công sự gây thêm sát thương |
| Tiêu thổ | IV | Kho lương bị phá → mất nguồn tiếp tế của cả hai phe |
| Tuyến tiếp tế | IV, V | Bị cắt → phạt Lương thảo mỗi lượt |

Mỗi cơ chế triển khai interface chung:

```ts
interface EnvironmentRule {
  id: string;
  onTurnStart?(state: BattleState, turn: number): BattleState;
  modifyMoveCost?(tile: Tile, unit: Unit, base: number): number;
  modifyCombat?(ctx: CombatContext): CombatContext;
  isTileVisible?(tile: Tile, state: BattleState): boolean;
}
```

## Responsive & điều khiển

Game chỉ phát hành trên web, nên giao diện phải dùng được ở mọi kích thước màn hình.

| Nhóm thiết bị | Bố cục |
| :--- | :--- |
| Máy tính (≥ 1024px) | Bàn cờ ở giữa, thanh trạng thái (Sĩ khí, Lương thảo, Độ bền, Support) cố định một bên, bảng dự báo giao tranh nổi cạnh con trỏ |
| Máy tính bảng (600–1023px) | Bàn cờ toàn màn hình, thanh trạng thái thu gọn ở cạnh trên, bảng thông tin đơn vị trượt từ cạnh dưới |
| Điện thoại (< 600px, cả dọc và ngang) | Bàn cờ toàn màn hình, HUD tối giản, menu lệnh dạng nút lớn ở cạnh dưới |

Nguyên tắc:

- **Ô cỡ cố định, không zoom** (Shan chốt 06/12/2026); canvas co giãn theo khung nhìn, camera kéo/lăn chuột/theo con trỏ bàn phím khi bản đồ lớn hơn màn hình.
- **HUD và menu dựng bằng HTML/CSS** đè lên canvas để tận dụng responsive của trình duyệt và chữ tiếng Việt sắc nét; canvas chỉ vẽ bàn cờ và hiệu ứng.
- **Điều khiển thống nhất** chuột, cảm ứng và bàn phím qua một lớp `InputAdapter`:
  - Chạm 1 lần chọn đơn vị/ô, chạm lần 2 xác nhận (thay cho hover trên máy tính).
  - Kéo một ngón (hoặc chuột) di chuyển camera; phím mũi tên di con trỏ ô, Enter chọn, Esc lùi.
  - Nhấn giữ để xem thông tin đơn vị hoặc địa hình.
- Vùng chạm tối thiểu 44×44px; chữ hội thoại tối thiểu 16px trên điện thoại.
- Kiểm thử trên Chrome, Safari (iOS) và Firefox, cả hướng dọc lẫn ngang.

## Lưu tiến trình

- Lưu cục bộ (`localStorage` / IndexedDB trên web) dạng JSON có `version` để migrate.
- Khi có tài khoản riêng: cùng khối JSON đó được đẩy lên server (một bản ghi cho mỗi tài khoản và slot). Người chơi khách đăng nhập lần đầu thì bản lưu trên máy được gắn vào tài khoản.
- Hai loại: **campaign save** (giữa các chương) và **suspend save** (giữa trận, một slot).
- Đã làm (08/12/2026): tài khoản và đồng bộ bản lưu, chi tiết ở [accounts.md](accounts.md).
