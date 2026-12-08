# Mô hình dữ liệu

Schema TypeScript cho dữ liệu nội dung (file JSON trong `content/`) và trạng thái trận đấu. Tên trường dùng tiếng Anh; tên hiển thị tiếng Việt nằm trong trường `name` / `text`.

## Quy ước chung

- `id`: chuỗi `kebab-case` không dấu, duy nhất trong loại của nó. Ví dụ: `ngo-quyen`, `p1-ch07`, `spear`.
- Tham chiếu chéo dùng `id`, được kiểm tra khi build.
- Số phần trăm lưu dạng số nguyên `0–100`.

## Chỉ số & binh chủng

```ts
type StatKey = "hp" | "atk" | "def" | "res" | "dex" | "spd" | "lck" | "mov";
type Stats = Record<StatKey, number>;

type Archetype = "lord" | "vanguard" | "flanker" | "wall" | "tactician" | "support" | "ranged" | "siege";

type MoveType = "foot" | "cavalry" | "heavy" | "boat-light" | "boat-heavy" | "amphibious";

interface ClassDef {
  id: string;                 // "nghia-quan-thong-linh"
  name: string;               // "Nghĩa quân Thống lĩnh"
  tier: 1 | 2;
  moveType: MoveType;
  weaponTypes: WeaponType[];
  baseStats: Stats;
  maxStats: Stats;
  promotesTo?: { classId: string; minLevel: number; requires?: string /* itemId | flag */ }[];
}
```

## Nhân vật

```ts
interface UnitDef {
  id: string;                         // "ngo-quyen"
  name: string;                       // "Ngô Quyền"
  part: 1 | 2 | 3 | 4 | 5 | 6 | 7;   // VI = Hậu Lê, VII = Tây Sơn
  archetypes: Archetype[];            // ["lord"]
  classId: string;
  level: number;
  baseStats: Stats;
  growthRates: Stats;                 // % tăng mỗi cấp
  personalSkill: SkillRef;            // "Hiệu lệnh Bạch Đằng"
  rotationGroup?: string;             // nhân vật cùng nhóm có thể xoay tua, ví dụ "p1-flanker-water"
  supports: string[];                 // id của SupportPair
  isHistorical: boolean;              // false cho đơn vị không định danh (Nghĩa sĩ Lam Sơn, Dân binh…)
}
```

*(Đơn vị quân sư `isAvatar` và `AvatarState` đã bỏ ngày 05/12/2026: nhân vật chính mỗi phần là người lịch sử.)*

Điều kiện thua mặc định của mọi chương gồm `{ type: "protect-unit", unitId: "quan-su-pN" }` bên cạnh điều kiện bảo vệ chủ tướng.

**Xoay tua (Prep Phase):** các nhân vật chung `rotationGroup` thay thế được cho nhau. Ví dụ Phần I: `thuy-tuong-ven-song` ↔ `nghia-binh-ai-chau` (hai đơn vị không định danh).

## Vũ khí & khắc chế

```ts
type WeaponType =
  | "sword" | "spear" | "axe" | "bow" | "crossbow"   // bộ binh
  | "boat-light" | "boat-war" | "boat-transport"    // thủy quân
  | "siege" | "firearm" | "staff";                  // công sự, hỏa khí, hỗ trợ

interface WeaponDef {
  id: string;
  name: string;
  type: WeaponType;
  might: number;
  hit: number;
  crit: number;
  range: [min: number, max: number];
  durability: number;                 // 0 = gãy
  durabilityCostPerUse: number;       // vũ khí nặng / hỏa khí > 1
  effectiveAgainst?: ("fortification" | "boat-heavy" | "cavalry")[];
}
```

Vòng khắc chế (xem [combat-spec.md](combat-spec.md)) được khai báo trong `content/rules/triangle.json` để chỉnh mà không sửa code.

## Địa hình

```ts
interface TerrainDef {
  id: string;                          // "shallow-water", "stake-field", "stone-wall"
  name: string;
  moveCost: Partial<Record<MoveType, number | null>>;   // null = không đi được
  avoid: number;
  defBonus: number;                    // CoverBonus
  heal?: number;
  supplyCostMult?: number;             // đèo dốc tiêu hao Lương thảo nhiều hơn
  hp?: number;                         // công sự phá được
  tags: ("water" | "high-ground" | "fortification" | "hidden" | "village" | "depot")[];
}
```

## Môi trường theo lượt

```ts
interface TideCycle {
  kind: "tide";
  pattern: ("high" | "low")[];         // lặp theo lượt, ví dụ ["high","high","high","low","low"]
  startTurn: number;
  effects: {
    high: TerrainOverride[];           // cọc ngầm ẩn, thuyền lớn +MOV
    low: TerrainOverride[];            // cọc lộ, bãi bồi thành đất cạn
  };
}

interface WeatherRule {
  kind: "weather";
  type: "fog" | "rain" | "wind";
  turns: number[];
  visionRange?: number;
  hitPenalty?: number;
}
```

### Bản triển khai M2 (thủy triều)

Code hiện dùng `TideRule` (`src/core/environment/tide.ts`), gọn hơn `TideCycle` ở trên:

```ts
interface TideRule {
  kind: "tide";
  pattern: ("high" | "low")[];
  startTurn: number;
  overrides: Record<string, { high: string; low: string }>;  // id ô gốc → địa hình thật theo con nước
  trapTile: string;                    // id ô gốc là bãi cọc
  trapMoveTypes: MoveType[];           // nhóm bị mắc cọc khi nước rút, Ch.6 là ["boat-heavy"]
  trapDamagePct: number;               // % HP tối đa mất khi mắc cọc
}
```

Bản đồ dùng id ô gốc “ảo” (`stake-field`, `tidal-flat`). Đầu mỗi lượt ta, nếu con nước đổi, các ô này được thay bằng địa hình thật (`stake-hidden`/`stake-revealed`, `shallow-water`/`mudflat`) và lưu ở `BattleState.tiles`. AI chỉ thấy địa hình thật, nên khi nước lên nó không biết có cọc.

## Chương

Bám đúng 6 trường đặc tả trong GDD mục 3.2:

```ts
interface ChapterDef {
  id: string;                          // "p1-ch07"
  part: number;
  stage: 1 | 2 | 3;                    // giai đoạn
  number: number;                      // 1–12
  title: string;
  context: string;                     // Bối cảnh & Thời điểm
  map: { file: string; environment: (TideCycle | WeatherRule)[] };   // Bản đồ & Cơ chế
  objectives: Objectives;              // Hệ thống nhiệm vụ
  events: ChapterEvent[];              // Luồng sự kiện & Nhịp lượt
  deployment: {                        // Gợi ý xoay tua & Tài nguyên
    maxUnits: number;
    forced: string[];
    startingSupply: number;
    hints: string[];
  };
  dialogues: { pre?: string; post?: string; supportsUnlocked: string[] };  // Ghi chú hội thoại / Support
  turnLimit?: number;
  /** Chỉnh riêng quân địch của chương, cộng dồn với độ khó: máu ×hpMult, công +atk. */
  enemyScale?: { hpMult: number; atk: number };
  enemies: EnemyPlacement[];           // vị trí, cấp, hành vi AI (xem ai-spec.md)
  reinforcements: { turn: number; units: EnemyPlacement[] }[];
}
```

### File chương ở M2

`content/chapters/part-<n>/<id>.json`, kiểm bằng schema Zod ở `src/data/schema.ts`. Khác bản thiết kế ở trên:

- **Bản đồ viết thẳng trong JSON** (`map.rows` + `map.legend`), chưa dùng Tiled. `map.environment` là một `TideRule` hoặc bỏ trống.
- `areas`: tên vùng → `{ rect: [x0, y0, x1, y1] }` hoặc `{ tiles: [[x, y], …] }`. Điều kiện nhiệm vụ và `guardArea` gọi vùng bằng tên.
- `player`, `enemies`: danh sách đặt quân `{ id, unitId, at, behavior?, guardArea?, isBoss?, moveType?, weaponId? }`. `moveType`/`weaponId` ghi đè đơn vị gốc (Ngô Quyền đi thuyền ở Ch.6).
- `items`: rương `{ id, tag, name, at, supply? }`, nhặt khi đi vào ô.
- `startingSupply`, `startingMorale`, `seed`, `hints`, `dialogues: { pre?, post? }`, `supportsUnlocked` nằm ở gốc; chưa có `deployment` và `events` (để M3).
- Điều kiện thua chưa khai báo: luôn là đơn vị `isProtected` gục (nhân vật chính, người cần bảo vệ), hết quân, hoặc quá `turnLimit`.

### Bổ sung ở M4 (kịch bản trong trận)

Mười chương còn lại của Phần I cần thêm các trường sau. Tất cả nằm trong schema Zod (`src/data/schema.ts`) và được `pnpm content:check` soát tham chiếu.

- **`events`**: danh sách `{ id, trigger, if?, effects }` (lõi: `src/core/turn/script.ts`). Chạy đầu mỗi lượt và sau mỗi lệnh; sự kiện lượt 1 phe ta chạy ngay khi tạo trận.
  - `trigger`: `{ turn, phase?, every? }` (đầu lượt, có thể lặp), `{ defeated: id }` (gục, rút lui, bị bắt hoặc trốn), `{ reached: vùng, unitId? }`, `{ counter, atLeast }`.
  - `if`: một `Condition` kiểm lúc kích hoạt (ví dụ Ch.4: Đinh Công Trứ có đứng kề Ngô Quyền khi Kiều Công Tiễn gục không).
  - `effects`: `scene` (cảnh hội thoại giữa trận), `notice` (dòng nhật ký), `spawn { faction, units, exact? }` (đơn vị đã rút lui thì quay lại đủ máu; `exact` = chỉ đặt đúng ô, ô có người thì bỏ), `set-tiles { area, terrain }` (cổng đóng, lối động mở), `set-faction`, `set-behavior { units, behavior, goalArea? }`, `supply`, `morale`, `counter`, `remove-items`.
- **Bộ đếm tự động** (`state.counters`): `presence:<vùng>` (số lượt ta có quân đứng trong vùng khi hết lượt, cộng dồn; dùng cho đóng cọc, giữ vây), `down:<tag>` (đơn vị có `tag` gục), `escaped`, `escaped:<tag>`, `weapon-broken`.
- **Đặt quân** thêm `onZeroHp: "retreat" | "capture"` (Cát Lợi, Cảnh Thạc, Tam Kha, Đinh Bộ Lĩnh), `goalArea` (đích của hành vi `flee`), `tag` và `auto` (NPC tự hành phe ta, máy đi cuối lượt ta; dùng cả trong `spawn`).
- **Cửa hàng, túi đồ** (06/12/2026): `content/items/items.json` (đồ dùng: `effect` heal/supply/morale, `uses`), `content/shop/shop.json` (`stock`: `id`, `price`, `parts` [từ, tới], `fromHalf`; `vat-lieu-ren` = vật liệu rèn; Thiên Mệnh Ấn không bán). `Inventory` thêm `money`, `goods`; `RosterEntry` thêm `bag` (≤ `bagSize - 1` ô ngoài vũ khí đang cầm); `UnitState.bag` mang đủ định nghĩa vào trận. Lệnh `swap` (đổi vũ khí, không mất lượt) và hành động `item` (dùng đồ, mất lượt; khao quân một lần mỗi trận, bộ đếm `item-morale`, `item:<id>`).
- **Diễn võ trường** (06/12/2026): `src/data/training.ts` dựng `ChapterDef` có `training: true` (id `p<N>-thao-luyen-<easy|normal|hard>`, không có file chương) từ `content/training/training.json`; `loadChapter(id, { def })` nạp chương dựng sẵn; quân địch trận thao luyện được tăng chỉ số theo cấp đặt quân (giá trị kỳ vọng của growthRates). `Progress.training` = `{ stage, runs }` để tính tiền giảm dần. Hành vi AI thêm `flee` (chạy về vùng đích rồi rời bản đồ) và `raid` (nhắm công trình phe ta).
- **Đơn vị** thêm `structure` (không di chuyển, vẽ ô vuông, gục thì trừ Sĩ khí như mất công sự), `passive` (không hành động, không phản đòn), `transient` (không vào đội hình) và `chapters` (các chương nhân vật có mặt ở phe ta; màn chuẩn bị chỉ cho đổi vào trong các chương ấy). Tháp canh Cổ Loa là công trình phe ta bắn cung được; làng ven đê, cụm cọc, then cổng, ngục là công trình bị động.
- **Chương** thêm `vision` (trận đêm: giao diện chỉ hiện quân địch trong bán kính này quanh quân ta; AI không bị ảnh hưởng).
- **Điều kiện nhiệm vụ mới**: `turn-reached` (cầm cự đủ lượt), `area-reached` (quân ta bất kỳ tới vùng), `units-in-area` (mọi quân ta, hoặc danh sách, đang ở trong vùng), `counter-at-most`, `morale-min-at-least` (Sĩ khí thấp nhất cả trận), `supply-used-at-most`, `supply-extra-at-most` (tiêu hao vượt mức cơ bản do địa hình), `feat-at-least` (chiến tích: `attack`, `hit`, `kill`, `followup`, `hit-on:<địa hình>`), `adjacent-turns`, `adjacent`, `not`.
- **Địa hình mới** (`content/terrain/terrain.json`): `rampart` (lũy đất, leo được), `citadel-wall` (tường thành, không qua được), `gate`, `gate-closed`, `cave`, `cave-sealed`, `cliff`, `ferry`, `dike`, `palace`.
- **Mở chương**: theo thứ tự trong phần; chương đầu mỗi phần luôn mở, chương sau mở khi chương liền trước đã thắng (`chapterUnlocked`). Bản lưu cũ đã thắng Ch.6 vẫn chơi lại được Ch.6.

### Bổ sung ở Phần II

- **Nhiều phần**: `PARTS` trong `src/data/chapters.ts` (tên, năm, nhân vật chính `hero` của phần). Mọi phần có chương đều mở ngay (chiến dịch độc lập, xem mục bổ sung bên dưới); màn chuẩn bị chỉ cho đổi quân cùng phần.
- **Đặt quân** thêm `onZeroHp: "surrender"` (về 0 HP thì sang phe ta với nửa HP, không nhận EXP, không vào đội sau trận; bộ đếm `surrender:<id>`). Điều kiện `defeat-unit` tính cả đơn vị đầu hàng.
- **Hành vi AI** thêm `march`: đi về `goalArea`, không đánh ai, không rời bản đồ (dùng cho Hầu Nhân Bảo tiến vào nhận hàng).
- **Hiệu ứng kịch bản** thêm `set-vision { value }` (đổi tầm nhìn giữa trận, `null` = hết đêm), `reveal { units }` (luôn thấy đơn vị này dù tối) và `remove { units, text? }` (đơn vị rời bản đồ theo kịch bản, tính là "rút"). Từ Phần 3 (05/12/2026) có thêm `damage { area, value, faction?, text? }`: đơn vị trên các ô của vùng mất HP, còn ít nhất 1 (bão biển).
- **Chương** thêm `practice` (diễn tập: không mất Độ bền, ai về 0 HP thì rời sân, người cần bảo vệ rời sân không làm thua) và `fire { damage, winds }` (cho phép lệnh *Hỏa công*; chiều gió theo lượt, lặp lại khi hết danh sách).
- **Bộ đếm mới**: `down-by:<người hạ>:<người gục>`, `burned`, `fire-max` (số thuyền cháy nhiều nhất trong một đợt), `used:hoa-cong:<id>`.
- **Địa hình mới**: `reeds` (bãi lau, thẻ `conceal`: đơn vị đứng trong lau chỉ bị đánh từ ô kề), `bridge` (cầu tre, thuyền nhẹ chui qua được).
- **Cảnh giữa trận** có thể đặt tên thay cho số lượt, ví dụ `p3-ch07-cong` (cảnh khi cổng thành vỡ).

### Bổ sung khi tách Phần III

- Chương 6–12 cũ của Phần II nay ở `content/chapters/part-3/` (`p3-ch01`…`p3-ch07`). `parseSave` đổi id `p2-ch07`…`p2-ch13` đã thắng sang id mới.
- `UnitDef.chapters` nay là danh sách id chương (`"p2-ch04"`, `"p3-ch01"`…), để một nhân vật như Lê Hoàn vào đội ở cả hai phần. Không có `chapters` thì chỉ vào đội trong phần `part` của mình.
- `dialogues.pre`/`post` của chương nhận một id hoặc một danh sách id, chiếu lần lượt (ví dụ trước Phần 2 Chương 11: `p2-ch12-yen` rồi `p2-ch12-pre`).
- Bỏ `isAvatar`, `ClassDef.avatar`, `Progress.heirlooms`, `Progress.avatarClass`, kỹ năng `ghi-vao-su-sach` (lệnh `mark`). Tên người chơi chỉ dùng để đánh dấu bản lưu.

### Bổ sung chiến dịch độc lập

Theo [v10/di-san.md](../design/v10/di-san.md) (05/12/2026):

- `SaveData.campaigns: Record<string, Progress>` thay `progress`: mỗi phần một `Progress` riêng (đội hình, Support, kho). `campaignOf(save, part)` và `withCampaign(save, part, progress)` ở `src/lib/save.ts`. Bản lưu lên **v3**; bản v2 chép tiến trình chung sang mọi phần đã có chương thắng.
- `partUnlocked(part)`: phần có chương là mở. `chapterUnlocked` xét chương liền trước **trong cùng phần**.
- `partSealed(part, cleared)`: Ấn Biên niên. `sealsBesides(part, cleared)` đếm ấn của phần khác; `chronicleExpBonus(rules, seals)` ra % EXP, gán vào `BattleSetup.expBonus` (áp cho EXP giao tranh và EXP hoàn thành chương qua `withExpBonus`).
- `hasLegacy(unitId, part, cleared)`: UnitDef có mặt ở một phần trước (theo `part` và `chapters`) đã có ấn. `loadChapter` cộng `legacyBoost` (`rules.progress.legacyStat`) cho đơn vị chưa có `RosterEntry.legacy`, trả về `LoadedChapter.legacy`; `settleVictory(..., { legacy })` ghi `legacy: true` để không cộng lần hai.
- Hằng số: `progress.legacyExpPerSeal`, `legacyExpMax`, `legacyStat` trong `content/rules/constants.json` (số tạm).

## Nhiệm vụ 4 tầng

```ts
type Condition =
  | { type: "defeat-unit"; unitId: string }
  | { type: "defeat-all" }
  | { type: "reach-tile"; unitId: string; area: Area }
  | { type: "hold-tile"; area: Area; turns: number }
  | { type: "survive-turns"; turns: number }
  | { type: "protect-unit"; unitId: string }
  | { type: "collect"; itemTag: string; count: number }
  | { type: "destroy"; targetTag: string; count: number }
  | { type: "morale-at-least"; value: number; when: "end" | "always" }
  | { type: "supply-used-at-most"; value: number }
  | { type: "turns-at-most"; value: number }
  | { type: "no-unit-lost"; group?: string }
  | { type: "unit-action"; unitId: string; action: "initiate-combat" | "follow-up" | "stand-on"; detail?: string }
  | { type: "all"; of: Condition[] }
  | { type: "any"; of: Condition[] };

interface Objective { id: string; text: string; condition: Condition; reward?: Reward }

// Đã có trong code ở M2: defeat-unit, defeat-all, reach-tile, protect-unit, collect, morale-at-least,
// turns-at-most, no-unit-lost, all, any, cùng hai loại mới:
//   { type: "counter-at-least"; counter: string; value: number }   // bộ đếm sự kiện, ví dụ "stake-trap"
//   { type: "unit-action"; unitId; action: "stand-on"; area: string; turns: number }
// `area` là tên vùng trong `areas` của chương. `morale-at-least` xét ở thời điểm thắng.

interface Objectives {
  primary: Objective;                  // Chính — bắt buộc
  defeat: Condition[];                 // điều kiện thua (lord gục, hết lượt…)
  secondary: Objective[];              // Phụ chiến thuật
  character: Objective[];              // Nhân vật / Support
  mastery: Objective[];                // Thử thách
}
```

Ví dụ Chương 1, Phần I (rút gọn):

```json
{
  "id": "p1-ch01",
  "part": 1, "stage": 1, "number": 1,
  "title": "Khởi nghĩa từ Ái Châu & Lời hiệu triệu dựng cờ",
  "objectives": {
    "primary": { "id": "main", "text": "Đưa Ngô Quyền tới điểm tập kết và hạ chỉ huy canh gác",
      "condition": { "type": "all", "of": [
        { "type": "reach-tile", "unitId": "ngo-quyen", "area": "rally-point" },
        { "type": "defeat-unit", "unitId": "p1-ch01-boss" } ] } },
    "defeat": [{ "type": "defeat-unit", "unitId": "ngo-quyen" }],
    "secondary": [{ "id": "chests", "text": "Thu gom 2 rương tiếp tế", "condition": { "type": "collect", "itemTag": "supply-chest", "count": 2 } }],
    "character": [{ "id": "dtk-hold", "text": "Dương Tam Kha giữ ô gò đất 2 lượt",
      "condition": { "type": "unit-action", "unitId": "duong-tam-kha", "action": "stand-on", "detail": "mound:2" } }],
    "mastery": [{ "id": "fast", "text": "≤ 8 lượt, Sĩ khí ≥ 65",
      "condition": { "type": "all", "of": [
        { "type": "turns-at-most", "value": 8 },
        { "type": "morale-at-least", "value": 65, "when": "end" } ] } }]
  }
}
```

## Support

```ts
interface SupportPair {
  id: string;                          // "ngo-quyen--dinh-cong-tru"
  units: [string, string];
  axis: string;                        // "Trục xung phong – mở đường & giữ nhịp đội hình"
  pointsPerRank: { C: number; B: number; A: number };
  conversations: SupportConversation[];
}

interface SupportConversation {
  rank: "C" | "B" | "A";
  part: number;
  chapterRange: [number, number];      // chỉ mở trong khoảng chương này
  title: string;
  setting: string;                     // "Bối cảnh"
  lines: { speaker: string; text: string }[];
}
```

Một cặp có thể có hội thoại ở nhiều giai đoạn khác nhau (ví dụ *Ngô Quyền ↔ Đinh Công Trứ*: C, B ở Giai đoạn 1 và A ở Giai đoạn 2), nên `conversations` là mảng, không phải map theo bậc.

### Bản triển khai M3

- JSON sinh ra: `content/dialogues/support/part-<n>.json` = `{ part, pairs: { id, units, names, axis, conversations: { rank, chapterRange, title, setting, lines } [] } [] }`. Không có `pointsPerRank` riêng từng cặp: ngưỡng chung ở `support.thresholds` trong `constants.json`.
- Tiến trình người chơi (`src/core/progress/campaign.ts`) nằm trong bản lưu:

```ts
interface SaveData {               // localStorage "sonhaluc.save", version 2
  version: 2;
  playerName: string;
  cleared: Record<string, { bestTurns: number; achieved: string[] }>;
  difficulty: Record<string, "easy" | "normal" | "hard">;   // theo số phần
  progress: {
    roster: Record<string, { level: number; exp: number; stats: Stats }>;
    supports: Record<string, { points: number; rank: "C" | "B" | "A" | null }>;
  };
}
```

`progress` còn có `inventory: { convoy: { weaponId, durability }[]; materials: number }`, và mỗi mục `roster` có thêm `unitId`, `classId?` (binh chủng sau thăng cấp), `weapon?: { weaponId, durability }`. Binh chủng nằm ở `content/classes/tree.json` (một cây chung cho mọi phần, theo [cay-thang-cap.md](../design/v10/cay-thang-cap.md); trước 05/12/2026 là `part-<n>.json`) theo `ClassDef` ở trên. Nhánh thăng cấp có thể có `units: string[]` để chỉ mở cho vài nhân vật; đơn vị có thể có `legacyOf` khi cùng một người xuất hiện ở nhiều phần với binh chủng khác nhau (`promotesTo` chỉ một đích, `promotionBonus` là chỉ số cộng thêm; chưa có `baseStats`/`maxStats`). File chương có thêm `deployment: { forced: string[] }`, `rewards?` và `reward?` cho từng nhiệm vụ (`{ materials?, weapons? }`).

Bản lưu v1 (M2) tự nâng lên v2 khi đọc. Trang Thư viện mở theo `cleared`, không lưu riêng.

## Trạng thái trận đấu (runtime)

```ts
interface BattleState {
  chapterId: string;
  turn: number;
  phase: "player" | "enemy" | "other";
  rngSeed: number;
  units: UnitState[];
  tiles: TileState[];                  // HP công sự, ô ẩn/lộ
  morale: Record<Faction, number>;     // 0–100
  supply: Record<Faction, number>;
  supplyUsed: number;
  objectiveProgress: Record<string, unknown>;
  log: Command[];
}
```
