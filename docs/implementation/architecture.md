# Kiến trúc kỹ thuật

> Trạng thái: **đề xuất**. Các mục đánh dấu *Cần chốt* sẽ được cập nhật khi có quyết định.

## Nguyên tắc

1. **Tách logic khỏi hiển thị.** Toàn bộ luật chơi (di chuyển, giao tranh, lượt, nhiệm vụ) nằm trong một module thuần TypeScript, không phụ thuộc engine đồ họa. Nhờ vậy có thể unit test, chạy mô phỏng cân bằng và đổi engine nếu cần.
2. **Dữ liệu điều khiển nội dung.** Chương, đơn vị, vũ khí, địa hình, hội thoại là file JSON được kiểm tra schema. Thêm chương mới không cần sửa code.
3. **Tất định (deterministic).** Mọi phép ngẫu nhiên đi qua RNG có seed. Cùng seed + cùng chuỗi lệnh → cùng kết quả (phục vụ test, replay, debug).
4. **Trạng thái bất biến theo lệnh.** Trạng thái trận đấu chỉ thay đổi qua `Command` (Move, Attack, Wait, UseItem, Trade…) → dễ hoàn tác (undo) và ghi log.

## Công nghệ đề xuất

| Lớp | Đề xuất | Lý do |
| :--- | :--- | :--- |
| Ngôn ngữ | **TypeScript** | GDD đã định hướng TypeScript/JSON cho dữ liệu mẫu |
| Nền tảng đích | **Web (trình duyệt), responsive** | Đã chốt: chỉ làm web, chạy được trên máy tính, máy tính bảng và điện thoại |
| Render 2D | **Phaser** (hoặc PixiJS) | Có sẵn tilemap, input, tween, scene |
| Build | **Vite** | Nhanh, cấu hình ít |
| Test | **Vitest** | Cùng hệ sinh thái Vite |
| Schema dữ liệu | **Zod** (hoặc JSON Schema) | Kiểm tra dữ liệu chương/đơn vị khi build |
| Bản đồ | **Tiled** (`.tmj`) | Vẽ bản đồ trực quan, xuất JSON |
| Deploy | **GitHub Pages** qua GitHub Actions | Miễn phí, gắn với nhánh `main` |

### Cần chốt

- Engine: Phaser, PixiJS, hay engine khác (Godot, Unity)? Nếu chọn engine không dùng TypeScript, module logic sẽ được viết lại theo ngôn ngữ đó nhưng các nguyên tắc ở trên giữ nguyên.
- Phong cách đồ họa: pixel art, vẽ tay 2D, hay isometric? Ảnh hưởng tới kích thước ô và pipeline tài nguyên.

## Cấu trúc thư mục dự kiến

```
sonhaluc/
├── docs/
│   ├── design/                 # GDD, kịch bản (nguồn nội dung)
│   └── implementation/         # Tài liệu triển khai
├── src/
│   ├── core/                   # Luật chơi thuần TS, không phụ thuộc engine
│   │   ├── grid/               # Lưới, địa hình, tìm đường, vùng tấn công
│   │   ├── combat/             # Công thức, khắc chế, dự báo giao tranh
│   │   ├── turn/               # Vòng lặp lượt, phase, sự kiện đầu/cuối lượt
│   │   ├── resources/          # Sĩ khí, Lương thảo, Độ bền
│   │   ├── objectives/         # Nhiệm vụ 4 tầng, điều kiện thắng/thua
│   │   ├── progression/        # EXP, Level Up, thăng cấp, Support
│   │   ├── environment/        # Thủy triều, thời tiết, cọc ngầm, công sự
│   │   ├── ai/                 # Hành vi địch
│   │   └── rng.ts              # RNG có seed
│   ├── data/                   # Schema + loader
│   ├── scenes/                 # Màn hình engine: Title, Prep, Battle, Dialogue, Result
│   ├── ui/                     # HUD, thanh trạng thái, menu, dự báo giao tranh
│   └── main.ts
├── content/
│   ├── units/                  # Nhân vật, chỉ số, growth
│   ├── classes/                # Binh chủng & cây thăng cấp
│   ├── weapons/
│   ├── terrain/
│   ├── chapters/part-1/…       # Mỗi chương: map + JSON
│   └── dialogues/              # Hội thoại cốt truyện & Support
├── assets/                     # Hình, âm thanh
└── tests/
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

- **Canvas co giãn** theo khung nhìn, giữ tỉ lệ ô; camera kéo/zoom được khi bản đồ lớn hơn màn hình.
- **HUD và menu dựng bằng HTML/CSS** đè lên canvas để tận dụng responsive của trình duyệt và chữ tiếng Việt sắc nét; canvas chỉ vẽ bàn cờ và hiệu ứng.
- **Điều khiển thống nhất** chuột, cảm ứng và bàn phím qua một lớp `InputAdapter`:
  - Chạm 1 lần chọn đơn vị/ô, chạm lần 2 xác nhận (thay cho hover trên máy tính).
  - Kéo một ngón di chuyển camera, chụm hai ngón để zoom.
  - Nhấn giữ để xem thông tin đơn vị hoặc địa hình.
- Vùng chạm tối thiểu 44×44px; chữ hội thoại tối thiểu 16px trên điện thoại.
- Kiểm thử trên Chrome, Safari (iOS) và Firefox, cả hướng dọc lẫn ngang.

## Lưu tiến trình

- Lưu cục bộ (`localStorage` / IndexedDB trên web) dạng JSON có `version` để migrate.
- Hai loại: **campaign save** (giữa các chương) và **suspend save** (giữa trận, một slot).
