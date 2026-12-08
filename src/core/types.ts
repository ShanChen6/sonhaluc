// Kiểu dữ liệu dùng chung của luật chơi. Bám docs/implementation/data-model.md.

export type StatKey = "hp" | "atk" | "def" | "res" | "dex" | "spd" | "lck" | "mov";
export type Stats = Record<StatKey, number>;

export type Archetype = "lord" | "vanguard" | "flanker" | "wall" | "tactician" | "support" | "ranged" | "siege" | "beast";

/** `aquatic`: thú nước (cá sấu, cá mập, thuồng luồng): chỉ đi dưới nước (cá sấu thêm bãi bùn), không bị phạt bơi. */
export type MoveType = "foot" | "cavalry" | "heavy" | "boat-light" | "boat-heavy" | "amphibious" | "aquatic";

export type WeaponType =
  | "sword"
  | "spear"
  | "axe"
  | "bow"
  | "crossbow"
  | "boat-light"
  | "boat-war"
  | "boat-transport"
  | "siege"
  | "firearm"
  | "staff"
  /** Nanh vuốt của thú hoang: ngoài vòng khắc chế. */
  | "natural";

/** Nhóm trong vòng khắc chế (content/rules/triangle.json). */
export type TriangleClass = "sword" | "axe" | "spear" | "boat-light" | "boat-transport" | "boat-war";

export type TerrainTag = "water" | "high-ground" | "fortification" | "hidden" | "village" | "depot" | "narrow" | "heavy-terrain" | "conceal";

export interface TerrainDef {
  id: string;
  name: string;
  moveCost: Partial<Record<MoveType, number | null>>;
  avoid: number;
  defBonus: number;
  heal?: number;
  supplyCostMult?: number;
  tags: TerrainTag[];
  /** Ghé được (làng, lò rèn, cửa động…): mỗi ô một lần mỗi trận, có `chance`% nhận một món rút ngẫu nhiên trong `loot`. */
  visit?: VisitRule;
}

/** Một món nhận được khi ghé: đúng một trong các trường. `item` là đồ dùng, `weapon` là vũ khí (id). */
export interface Loot {
  supply?: number;
  money?: number;
  materials?: number;
  item?: string;
  weapon?: string;
  /** Vật phẩm thăng cấp (Binh Phù…): về kho chung khi thắng trận. */
  promo?: string;
}

export interface VisitRule {
  /** Tên lệnh trong menu, ví dụ "Ghé làng". */
  label: string;
  /** Xác suất (%) có đồ. */
  chance: number;
  loot: { weight: number; loot: Loot }[];
}

export interface WeaponDef {
  id: string;
  name: string;
  type: WeaponType;
  might: number;
  hit: number;
  crit: number;
  range: [number, number];
  durability: number;
  durabilityCostPerUse: number;
  effectiveAgainst?: ("fortification" | "boat-heavy" | "cavalry" | "shield" | "beast")[];
}

/** Hai phe chính: có lượt, Sĩ khí, Lương thảo riêng. */
export type Side = "player" | "enemy";
/** `wild`: thú hoang, đi trong lượt địch, thù cả hai phe. */
export type Faction = Side | "wild";

/** Phe chính của một phe đơn vị (thú hoang không có Sĩ khí, Lương thảo hay lượt riêng). */
export const sideOf = (f: Faction): Side | undefined => (f === "wild" ? undefined : f);

/** `flee`: chạy về `goalArea` rồi rời bản đồ. `raid`: nhắm công trình phe kia (làng, tháp, cọc). */
export type Behavior = "charge" | "hold" | "guard-area" | "in-range" | "flee" | "raid" | "march";

export interface UnitState {
  id: string;
  name: string;
  /** Chữ viết tắt trên bàn cờ (hình tạm). */
  label?: string;
  faction: Faction;
  archetypes: Archetype[];
  moveType: MoveType;
  stats: Stats;
  hp: number;
  weapon: WeaponDef;
  /** Độ bền còn lại của vũ khí đang cầm; 0 = gãy. */
  durability: number;
  pos: [number, number];
  acted: boolean;
  /** Gục thì thua (nhân vật chính, người cần bảo vệ). */
  isProtected?: boolean;
  isBoss?: boolean;
  /** Hành vi AI (chỉ phe địch). */
  behavior?: Behavior;
  /** Vùng kích hoạt của `guard-area`. */
  guardArea?: [number, number][];
  /** Đã kích hoạt (guard-area bị chạm, hoặc bị đánh). */
  triggered?: boolean;
  /** Mắc kẹt (ví dụ thuyền lớn mắc cọc khi nước rút): không di chuyển được. */
  stuck?: boolean;
  /** Di chuyển cộng thêm trong lượt này (ví dụ Tiên Phát Chế Nhân). */
  movBonus?: number;
  /** Kỹ năng riêng, ví dụ "hieu-lenh-bach-dang". */
  skills?: string[];
  /** Cấp và EXP (mặc định cấp 1, 0 EXP). */
  level?: number;
  exp?: number;
  /** Tỉ lệ tăng chỉ số mỗi lần lên cấp (%), chỉ phe ta. */
  growth?: Stats;
  /** Công trình (tháp, cổng, làng, cụm cọc, chốt nỏ): không di chuyển, không vào đội hình. */
  structure?: boolean;
  /** Không bao giờ hành động hay phản đòn (làng, cổng, ngục, cụm cọc). */
  passive?: boolean;
  /** Không ghi vào đội hình sau trận, không giữ EXP (NPC: quân không tên, khách mời, dân thường, công trình). */
  transient?: boolean;
  /** Đã chốt chỗ đứng trong lượt này (sau dùng đồ, trao đổi): không đi tiếp, vẫn hành động được. */
  moved?: boolean;
  /** Túi đồ (chỉ nhân vật chủ chốt): vũ khí dự phòng và đồ dùng, ngoài vũ khí đang cầm. */
  bag?: BagSlot[];
  /** NPC tự hành phe ta (viện binh đồng minh): máy đi sau khi người chơi kết thúc lượt, người chơi không ra lệnh. */
  auto?: boolean;
  /** Về 0 HP thì rút khỏi trận hoặc bị bắt sống thay vì gục. */
  onZeroHp?: "retreat" | "capture" | "surrender";
  /** Đã chịu hàng ở 0 HP (`onZeroHp: "surrender"`): sang phe ta, tính như đã hạ. */
  surrendered?: boolean;
  /** Thú hoang: vùng lãnh thổ. Chỉ đánh ai đứng trong vùng, không bước ra khỏi vùng. */
  territory?: [number, number][];
  /** Thú hoang: Lương thảo phe ta nhận khi đuổi hoặc hạ được nó. */
  food?: number;
  /** Luôn hiện trong trận đêm (ví dụ bị lộ vị trí khi trời mưa). */
  revealed?: boolean;
  /** Đã rời bàn cờ: trốn thoát, rút lui hoặc bị bắt. */
  gone?: "escaped" | "retreated" | "captured";
  /** Khiên binh: giảm sát thương cung, nỏ, hỏa khí (`rules.shield`); rìu khắc gấp. */
  shield?: boolean;
  /** Đang ngồi trên thuyền có id này: không đứng trên bàn cờ, vị trí đi theo thuyền. */
  aboard?: string;
  /** Rơi xuống nước khi thuyền chìm: tạm bơi như lội nước, giữ lại cách đi cũ để trả lại khi lên bờ. */
  swimming?: MoveType;
  /** Hướng mũi thuyền (theo bước đi cuối). */
  facing?: Dir;
  /** Nhãn nhóm cho bộ đếm nhiệm vụ: gục thì tăng "down:<tag>", trốn thoát thì "escaped:<tag>". */
  tag?: string;
  /** Đích của hành vi `flee`. */
  goalArea?: [number, number][];
}

export interface Grid {
  width: number;
  height: number;
  /** id địa hình theo hàng: tiles[y * width + x]. */
  tiles: string[];
  /** Hướng dòng chảy lúc này trên ô nước (xuôi dòng đi rẻ hơn, ngược dòng đắt hơn). */
  current?: Dir;
}

export type Dir = "N" | "S" | "E" | "W";

export interface Rules {
  hit: { min: number; max: number; dexMult: number; avoidSpdMult: number };
  crit: { mult: number };
  followUpSpdGap: number;
  effectiveMult: number;
  triangle: { damage: number; hit: number };
  rangedPenalty: { hit: number; narrowTerrainTags: TerrainTag[] };
  brokenWeapon: { mightMult: number; hitMult: number };
  morale: {
    start: number;
    low: number;
    high: number;
    lowMult: number;
    highMult: number;
    lowHitPenalty: number;
    events: Record<MoraleEvent, number>;
  };
  supply: {
    upkeep: Record<MoveType | "siege", number>;
    outOfSupplyPenaltyPerTurn: number;
    outOfSupplyPenaltyMax: number;
  };
  ai: AiWeights;
  aiDifficulty: Record<Difficulty, Partial<AiWeights>>;
  /** Chỉ số quân địch theo độ khó: máu nhân `hpMult` (làm tròn, tối thiểu 1), sức tấn công cộng `atk`. */
  enemyDifficulty?: Partial<Record<Difficulty, { hpMult: number; atk: number }>>;
  /** Nhân vật gục ở trận thắng trước vào trận sau với hpPercent% HP (bị thương, không chết hẳn). */
  wounded?: { hpPercent: number };
  /** Khiên binh đỡ đòn đánh xa: giảm `rangedReduction`% sát thương của cung, nỏ, hỏa khí. */
  shield?: { rangedReduction: number };
  /** Chở quân trên thuyền: số chỗ theo kiểu di chuyển của thuyền, mỗi người trên thuyền làm thuyền đi ít đi `movPenalty` ô (tối thiểu 1). */
  /** Thủy chiến: người dưới nước bị trừ né/thủ, không đánh trả; đục thuyền gây sát thương cố định. */
  naval?: { swimAvoid: number; swimDef: number; sabotageDamage: number; currentStep: number };
  boarding?: { capacity: Partial<Record<MoveType, number>>; movPenalty: number };
  progress: {
    expPerLevel: number;
    maxLevel: number;
    expHit: number;
    expKill: number;
    expKillLevelMult: number;
    expMiss: number;
    expChapterClear: number;
    expMin: number;
    expMax: number;
    /** Vật liệu rèn để sửa một vũ khí về Độ bền tối đa. */
    repairCost: number;
    /** Tiền (quan) thưởng khi thắng chương và mỗi nhiệm vụ không phải nhiệm vụ chính đạt được. */
    moneyChapterClear: number;
    moneyObjective: number;
    /** Số ô túi đồ mỗi nhân vật chủ chốt, tính cả vũ khí đang cầm. */
    bagSize: number;
    /** Bán lại cho cửa hàng: phần trăm giá mua. */
    sellPercent: number;
    /** Di sản Biên niên: % EXP cộng thêm cho mỗi Ấn Biên niên của phần khác, và mức trần. */
    legacyExpPerSeal: number;
    legacyExpMax: number;
    /** Di sản nhân vật: điểm cộng vào chỉ số cao nhất khi nhân vật đã đi trọn một phần trước. */
    legacyStat: number;
  };
  support: {
    range: number;
    maxPairs: number;
    thresholds: Record<SupportRank, number>;
    pointsAdjacentEndTurn: number;
    pointsSameTarget: number;
    pointsChapterClear: number;
    bonus: Record<SupportRank, SupportBonus>;
  };
}

export interface AiWeights {
  damage: number;
  kill: number;
  priority: number;
  risk: number;
  riskBoss: number;
  terrain: number;
  goal: number;
}

/** Độ khó chọn khi bắt đầu mỗi phần (Shan chốt 05/12/2026). */
export type Difficulty = "easy" | "normal" | "hard";

export type SupportRank = "C" | "B" | "A";

export interface SupportBonus {
  hit: number;
  avoid: number;
  crit: number;
  reduce: number;
}

export type MoraleEvent =
  | "defeatCommander"
  | "captureKeyPoint"
  | "commandOrSupportRankUp"
  | "defeatUnit"
  | "keyUnitLost"
  | "depotLost"
  | "fortificationLost"
  | "unitLost"
  | "outOfSupply";

/** Mọi thứ luật chơi cần đọc mà không nằm trong trạng thái trận. */
/** Đồ dùng trong trận (content/items/items.json). */
export interface ItemDef {
  id: string;
  name: string;
  /** `heal`: hồi HP cho người dùng; `supply`: cộng Lương thảo phe ta; `morale`: cộng Sĩ khí phe ta (một lần mỗi trận). */
  effect: { type: "heal" | "supply" | "morale"; value: number };
  /** Số lần dùng của một món mới. */
  uses: number;
}

/** Một ô trong túi đồ khi vào trận (mang đủ định nghĩa để lõi không phải tra cứu). */
export type BagSlot = { kind: "weapon"; weapon: WeaponDef; durability: number } | { kind: "item"; item: ItemDef; uses: number };

export interface RuleSet {
  rules: Rules;
  terrain: Record<string, TerrainDef>;
  triangle: [TriangleClass, TriangleClass][];
}
