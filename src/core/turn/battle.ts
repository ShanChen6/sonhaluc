// Trạng thái trận và vòng lặp lượt. Mọi thay đổi đi qua `applyCommand`, nên cùng seed và cùng
// chuỗi lệnh luôn cho ra cùng một trận (phát lại, test, mô phỏng).

import { resolveCombat, type CombatContext, type CombatResult } from "../combat/combat";
import { tideAt, tilesFor, type Tide, type TideRule } from "../environment/tide";
import { DIR_STEP, inWater, isWaterTile, manhattan, OPPOSITE, posKey, terrainAt, type Pos } from "../grid/grid";
import { inRange, pathTo, reachable } from "../grid/pathfinding";
import { evaluate, inArea, type Condition } from "../objectives/objectives";
import { combatExp, gainExp, withExpBonus, type StatGains } from "../progress/exp";
import { pairId, supportBonus, type SupportLink } from "../progress/support";
import { blocksCounter, has, isShielded, SKILL, SKILL_NUM, skillDamageBonus, skillReduction, supplyRelief, unitMoveBonus, turnStartMorale, type SkillView } from "../skills/skills";
import { applyMorale, supplyCost, tickSupply, upkeepOf } from "../resources/resources";
import { createRng } from "../rng";
import { sideOf } from "../types";
import type { Difficulty, Dir, Faction, Side, Grid, ItemDef, Loot, MoraleEvent, RuleSet, UnitState, VisitRule, WeaponDef } from "../types";
import type { Effect, ScriptEvent, Trigger } from "./script";

export interface Item {
  id: string;
  /** Dùng cho điều kiện `collect`, ví dụ "supply-chest". */
  tag: string;
  name: string;
  at: Pos;
  /** Lương thảo nhận được khi nhặt. */
  supply?: number;
  /** Rương: món đồ hiếm chắc chắn có bên trong. */
  loot?: Loot;
}

/** Đồ đặt sẵn ở một ô (luôn có): ghé ô đó là nhận, không phụ thuộc may rủi. */
export interface FindDef {
  id: string;
  at: Pos;
  /** Tên chỗ ghé, hiện trong menu và nhật ký, ví dụ "Nhà trưởng làng". */
  name: string;
  loot: Loot;
}

/** Đồ ghé được trong trận mà túi không còn chỗ (hoặc tiền, vật liệu): về kho chung khi thắng trận. */
export interface Found {
  money: number;
  materials: number;
  goods: { itemId: string; uses: number }[];
  weapons: string[];
  /** Vật phẩm thăng cấp theo id. */
  promos: Record<string, number>;
}

export interface BattleSetup {
  grid: Grid;
  set: RuleSet;
  victory: Condition;
  /** Quá số lượt này mà chưa thắng thì thua. Đơn vị `isProtected` gục cũng là thua. */
  turnLimit?: number;
  areas?: Record<string, Pos[]>;
  environment?: TideRule;
  /** Hướng xuôi dòng của sông. Có thủy triều thì lúc nước lên dòng chảy đảo ngược (triều đẩy vào). */
  current?: Dir;
  reinforcements?: { turn: number; units: UnitState[] }[];
  items?: Item[];
  /** Đồ đặt sẵn (ghé là có). */
  finds?: FindDef[];
  /** Tra định nghĩa đồ dùng và vũ khí cho đồ ghé được. Thiếu thì chỉ nhận Lương thảo, tiền, vật liệu. */
  lootDefs?: { items: Record<string, ItemDef>; weapons: Record<string, WeaponDef> };
  /** Độ khó của phần đang chơi; chỉ đổi trọng số AI. */
  difficulty?: Difficulty;
  /** Các cặp Support của phe ta (bậc lấy từ tiến trình). */
  supports?: SupportLink[];
  /** Sự kiện kịch bản của chương. */
  script?: ScriptEvent[];
  /** Trận đêm: chỉ thấy quân địch trong bán kính này quanh quân ta (giao diện ẩn phần còn lại). */
  vision?: number;
  /** Trận diễn tập: vũ khí gỗ, không mất Độ bền. */
  practice?: boolean;
  /** Hỏa công: cung nỏ đốt thuyền, lửa lan sang thuyền kề theo chiều gió (đổi theo lượt). */
  fire?: FireRule;
  /** Người nhận EXP phụ: EXP mà quân đồng hành (`transient`, không ở lại đội hình) kiếm được trong trận chuyển cho đơn vị này. */
  expHeir?: string;
  talks?: TalkDef[];
  /** Di sản Biên niên: % EXP cộng thêm cho phe ta (0 nếu thiếu). */
  expBonus?: number;
}

export type Wind = "n" | "s" | "e" | "w";
export interface FireRule {
  damage: number;
  /** Chiều gió theo lượt, lặp vòng: lượt 1 dùng phần tử đầu. Gió "e" thổi về phía đông (x tăng). */
  winds: Wind[];
}

const WIND_STEP: Record<Wind, Pos> = { n: [0, -1], s: [0, 1], e: [1, 0], w: [-1, 0] };

/** Chiều gió ở lượt hiện tại (không có hỏa công thì undefined). */
export function windAt(setup: BattleSetup, s: BattleState, ahead = 0): Wind | undefined {
  const w = setup.fire?.winds;
  return w?.length ? w[(s.turn - 1 + ahead) % w.length] : undefined;
}

export type Outcome = "ongoing" | "victory" | "defeat";

export interface BattleState {
  turn: number;
  phase: Side;
  rngState: number;
  units: UnitState[];
  morale: Record<Side, number>;
  /** null = phe này không dùng Lương thảo (mặc định của phe địch). */
  supply: Record<Side, number | null>;
  supplyPenalty: Record<Side, number>;
  supplyUsed: number;
  outcome: Outcome;
  /** Địa hình thật theo môi trường (thủy triều); không có thì dùng `setup.grid`. */
  tiles?: string[];
  tide?: Tide;
  counters: Record<string, number>;
  reached: string[];
  holdStreak: Record<string, number>;
  collected: Record<string, number>;
  /** id vật phẩm đã nhặt. */
  taken: string[];
  /** Ô đã ghé (`posKey`). */
  visited: number[];
  /** RNG riêng cho đồ ghé được: seed đổi mỗi lần vào trận (đồ ngẫu nhiên có lần có lần không), không ảnh hưởng giao tranh. */
  lootRng: number;
  found: Found;
  /** Điểm Support kiếm được trong trận, theo id cặp. */
  supportPoints: Record<string, number>;
  /** Trong lượt ta hiện tại: id mục tiêu → các đơn vị ta đã đánh nó (để cộng điểm "cùng đánh một mục tiêu"). */
  attackedBy: Record<string, string[]>;
  /** Ô bị kịch bản đổi địa hình ("x,y" → id địa hình), ví dụ cổng thành đóng. */
  tileOverride: Record<string, string>;
  /** id sự kiện kịch bản đã chạy (sự kiện lặp: "id@lượt"). */
  fired: string[];
  /** Cảnh hội thoại giữa trận đã kích hoạt, theo thứ tự. */
  scenes: string[];
  moraleMin: number;
  supplyExtra: number;
  feats: Record<string, number>;
  present: Record<string, string[]>;
  /** Tầm nhìn do kịch bản đổi (null = thấy hết); undefined = theo `setup.vision`. */
  vision?: number | null;
  log: Command[];
}

/** `skill`: kỹ năng chủ động. `recruit` = Chiêu dụ (Ngô Xương Văn), `fire` = Hỏa công. */
/** `talk`: Đối thoại theo cặp chương khai báo (`BattleSetup.talks`). `heal`: An Dân. */
export type SkillAction = "recruit" | "fire" | "talk" | "heal";

/** Cặp Đối thoại của chương: `by` đứng kề `target` thì mục tiêu (và quân cùng `tag`) theo về phe người nói. */
export interface TalkDef {
  by: string;
  target: string;
  /** Đơn vị địch cùng thẻ này đổi phe theo. */
  tag?: string;
  /** Vào đội hình lâu dài (mặc định là quân tạm, không ghi vào đội hình). */
  join?: boolean;
  /** Cảnh chiếu khi đối thoại. */
  scene?: string;
}
/** `board`: lên thuyền phe mình đứng kề (hết lượt). `drop`: thuyền thả người đang chở xuống ô kề `at` (hết lượt của thuyền). */
export type Action =
  | { kind: "wait" }
  | { kind: "attack"; targetId: string }
  | { kind: "skill"; skill: SkillAction; targetId: string }
  | { kind: "board"; boatId: string }
  | { kind: "drop"; passengerId: string; at: Pos }
  /** Áp mạn: thuyền đang chở quân áp sát thuyền địch kề bên, người trên thuyền đánh sang; hạ được thì cướp thuyền. */
  | { kind: "grapple"; targetId: string }
  /** Đục thuyền: người đứng dưới nước kề thuyền địch, gây sát thương cố định, không bị đánh trả. */
  | { kind: "sabotage"; targetId: string };

/** `item`: dùng đồ ở ô `index` trong túi. `trade`: đưa ô `give` của mình cho `withId` và/hoặc nhận ô `take` của người ấy. */
/** `visit`: ghé ô đang đứng (làng, lò rèn… hoặc ô có đồ đặt sẵn). */
export type FreeAction = { kind: "item"; index: number } | { kind: "trade"; withId: string; give?: number; take?: number } | { kind: "visit" };

export type Command =
  /** Đi tới `to` rồi làm `action`. Xem trước đường đi là việc của giao diện, chưa thành lệnh. */
  | { type: "act"; unitId: string; to: Pos; action: Action }
  /** Đổi vũ khí đang cầm với vũ khí ở ô `index` trong túi; không mất lượt. */
  | { type: "swap"; unitId: string; index: number }
  /**
   * Việc phụ không hết lượt: đi tới `to` (chốt chỗ đứng, không đi tiếp được) rồi dùng đồ hoặc trao đổi đồ với đồng đội kề bên.
   * Sau đó vẫn đánh, dùng kỹ năng hay chờ tại chỗ bằng lệnh `act`.
   */
  | { type: "free"; unitId: string; to: Pos; action: FreeAction }
  | { type: "end-turn" };

export type BattleEvent =
  | { type: "turn-start"; faction: Side; turn: number }
  | { type: "move"; unitId: string; path: Pos[] }
  | { type: "combat"; attackerId: string; defenderId: string; result: CombatResult }
  | { type: "defeated"; unitId: string; how?: "retreated" | "captured" | "surrendered" }
  | { type: "escaped"; unitId: string }
  | { type: "scene"; id: string }
  | { type: "notice"; text: string }
  | { type: "switch"; unitIds: string[]; faction: Faction }
  | { type: "morale"; faction: Side; value: number; reason: MoraleEvent }
  | { type: "supply"; faction: Side; cost: number; remaining: number; starved: boolean }
  | { type: "heal"; unitId: string; amount: number }
  | { type: "tide"; tide: Tide }
  | { type: "trapped"; unitId: string; damage: number }
  | { type: "skill"; unitId: string; skill: string }
  | { type: "fire"; unitId: string; burned: string[]; wind: Wind }
  | { type: "reinforce"; unitIds: string[] }
  | { type: "item"; unitId: string; itemId: string; name?: string; loot?: Loot; lootName?: string; stored?: boolean }
  | { type: "use-item"; unitId: string; itemId: string; name: string; amount: number }
  | { type: "swap"; unitId: string; weaponId: string }
  | { type: "trade"; unitId: string; withId: string }
  | { type: "board"; unitId: string; boatId: string }
  | { type: "drop"; unitId: string; boatId: string; at: Pos }
  /** Thuyền chìm: người trên thuyền bơi vào ô `at`, hoặc gục nếu không còn chỗ. */
  | { type: "overboard"; unitId: string; at?: Pos }
  | { type: "grapple"; boatId: string; unitId: string; targetId: string }
  /** Thuyền địch bị áp mạn hạ: sang phe ta. */
  | { type: "seized"; unitId: string; by: string }
  | { type: "sabotage"; unitId: string; targetId: string; damage: number }
  /** Ghé một ô; `loot` thiếu là không có gì; `stored` = túi đầy hoặc là tiền/vật liệu nên về kho chung khi thắng. */
  | { type: "visit"; unitId: string; label: string; loot?: Loot; name?: string; stored?: boolean }
  | { type: "exp"; unitId: string; amount: number; levelUps: StatGains[]; /** Có khi là EXP phụ chuyển từ quân đồng hành. */ from?: string }
  | { type: "outcome"; outcome: Outcome };

export class CommandError extends Error {}

/** Kỹ năng của Ngô Quyền (GDD 4.1). Số là số tạm. */
export const HIEU_LENH = { id: "hieu-lenh-bach-dang", radius: 2, reduceVsBoatWar: 2 } as const;

export function createBattle(
  units: UnitState[],
  opts: { seed: number; morale: number; playerSupply: number; enemySupply?: number | null; lootSeed?: number },
  setup?: BattleSetup,
): BattleState {
  const s: BattleState = {
    turn: 1,
    phase: "player",
    rngState: opts.seed >>> 0,
    units: units.map((u) => ({ ...u, pos: [...u.pos] as Pos })),
    morale: { player: opts.morale, enemy: opts.morale },
    supply: { player: opts.playerSupply, enemy: opts.enemySupply ?? null },
    supplyPenalty: { player: 0, enemy: 0 },
    supplyUsed: 0,
    outcome: "ongoing",
    counters: {},
    reached: [],
    holdStreak: {},
    collected: {},
    taken: [],
    visited: [],
    lootRng: (opts.lootSeed ?? opts.seed ^ 0x10075) >>> 0,
    found: { money: 0, materials: 0, goods: [], weapons: [], promos: {} },
    supportPoints: {},
    attackedBy: {},
    tileOverride: {},
    fired: [],
    scenes: [],
    moraleMin: opts.morale,
    supplyExtra: 0,
    feats: {},
    present: {},
    log: [],
  };
  for (const u of s.units) if (u.passive) u.acted = true;
  for (const u of s.units) if (u.faction === "player") u.movBonus = unitMoveBonus(s.units, u, 1) || undefined;
  if (setup?.environment) s.tide = tideAt(setup.environment, 1);
  if (setup) {
    refreshTiles(setup, s);
    markReached(setup, s);
    runScript(setup, s, [], "player");
  }
  return s;
}

/** Tính lại lưới địa hình thật: thủy triều rồi tới các ô kịch bản đổi. */
function refreshTiles(setup: BattleSetup, s: BattleState): void {
  const overrides = Object.entries(s.tileOverride);
  if (!setup.environment && overrides.length === 0) {
    s.tiles = undefined;
    return;
  }
  const tiles = setup.environment && s.tide ? tilesFor(setup.environment, setup.grid, s.tide) : [...setup.grid.tiles];
  for (const [k, id] of overrides) {
    const [x, y] = k.split(",").map(Number) as [number, number];
    tiles[y * setup.grid.width + x] = id;
  }
  s.tiles = tiles;
}

/** id quân địch phe ta đang nhìn thấy (trận đêm); null = thấy hết. */
/** Đơn vị đứng trên ô ẩn nấp (thẻ `conceal`, ví dụ bãi lau) chỉ bị đánh từ ô kề. */
export function hiddenFrom(setup: BattleSetup, s: BattleState, from: Pos, target: UnitState): boolean {
  return manhattan(from, target.pos) > 1 && terrainAt(boardOf(setup, s), setup.set, target.pos[0], target.pos[1]).tags.includes("conceal");
}

/** Tầm nhìn đang có hiệu lực (undefined = thấy hết). */
export function visionOf(setup: BattleSetup, s: BattleState): number | undefined {
  return s.vision === undefined ? setup.vision : (s.vision ?? undefined);
}

export function visibleEnemies(setup: BattleSetup, s: BattleState): Set<string> | null {
  const v = visionOf(setup, s);
  if (v === undefined) return null;
  const eyes = alive(s, "player");
  return new Set(alive(s).filter((e) => e.faction !== "player").filter((e) => e.revealed || eyes.some((p) => manhattan(p.pos, e.pos) <= (has(p, SKILL.samKy) ? Math.max(v, SKILL_NUM.samKyVision) : v))).map((e) => e.id));
}

/** Lưới địa hình đang có hiệu lực (đã áp thủy triều). */
export function boardOf(setup: BattleSetup, s: BattleState): Grid {
  const base = s.tiles ? { width: setup.grid.width, height: setup.grid.height, tiles: s.tiles } : setup.grid;
  const current = currentOf(setup, s);
  return current ? { ...base, current } : base;
}

/** Hướng dòng chảy lúc này: xuôi dòng, trừ lúc triều lên thì đảo lại. */
export function currentOf(setup: BattleSetup, s: BattleState): Dir | undefined {
  if (!setup.current) return undefined;
  return setup.environment && s.tide === "high" ? OPPOSITE[setup.current] : setup.current;
}

/** Đơn vị còn trên bàn cờ (người đang ngồi thuyền không tính: không đánh, không bị đánh, không tỏa hiệu ứng). */
export const alive = (s: BattleState, f?: Faction): UnitState[] => s.units.filter((u) => u.hp > 0 && !u.gone && !u.aboard && (f === undefined || u.faction === f));

export function unitById(s: BattleState, id: string): UnitState {
  const u = s.units.find((x) => x.id === id);
  if (!u) throw new CommandError(`Không có đơn vị ${id}`);
  return u;
}

export function combatContext(setup: BattleSetup, s: BattleState): CombatContext {
  const commanders = alive(s).filter((u) => u.skills?.includes(HIEU_LENH.id));
  const grid = boardOf(setup, s);
  const view: SkillView = { grid, set: setup.set, units: s.units, morale: s.morale, supplyPenalty: s.supplyPenalty };
  return {
    grid,
    set: setup.set,
    morale: s.morale,
    supplyPenalty: s.supplyPenalty,
    reduction: (attacker, defender, defPos) =>
      (attacker.weapon.type === "boat-war" && commanders.some((c) => c.faction === defender.faction && manhattan(c.pos, defPos) <= HIEU_LENH.radius)
        ? HIEU_LENH.reduceVsBoatWar
        : 0) + skillReduction(view, defender, defPos),
    bonus: (me, myPos, foe, initiating) => skillDamageBonus(view, me, myPos, foe, initiating),
    noCounter: (attacker, from) => blocksCounter(view, attacker, from),
    support: setup.supports?.length ? (u, pos) => supportBonus(setup.set.rules, setup.supports!, s.units, u, pos) : undefined,
  };
}

const other = (f: Side): Side => (f === "player" ? "enemy" : "player");
/** Phe chính của đơn vị chắc chắn không phải thú hoang (người dùng kỹ năng, thuyền, người dùng đồ). */
const side = (u: UnitState): Side => sideOf(u.faction) ?? "enemy";
const isKey = (u: UnitState): boolean => !!(u.isProtected || u.isBoss);

function cloneState(s: BattleState): BattleState {
  return {
    ...s,
    units: s.units.map((u) => ({ ...u, pos: [...u.pos] as Pos })),
    morale: { ...s.morale },
    supply: { ...s.supply },
    supplyPenalty: { ...s.supplyPenalty },
    counters: { ...s.counters },
    reached: [...s.reached],
    holdStreak: { ...s.holdStreak },
    collected: { ...s.collected },
    taken: [...s.taken],
    visited: [...s.visited],
    found: { ...s.found, goods: [...s.found.goods], weapons: [...s.found.weapons], promos: { ...s.found.promos } },
    supportPoints: { ...s.supportPoints },
    attackedBy: Object.fromEntries(Object.entries(s.attackedBy).map(([k, v]) => [k, [...v]])),
    tileOverride: { ...s.tileOverride },
    fired: [...s.fired],
    scenes: [...s.scenes],
    feats: { ...s.feats },
    present: { ...s.present },
    log: [...s.log],
  };
}

function shiftMorale(setup: BattleSetup, s: BattleState, f: Side, reason: MoraleEvent, events: BattleEvent[]): void {
  s.morale[f] = applyMorale(setup.set, s.morale[f], reason);
  events.push({ type: "morale", faction: f, value: s.morale[f], reason });
}

/** Lương kiếm được trong trận (săn thú, lục hang, ghé làng): cộng vào Lương thảo nếu trận có tính, luôn cộng bộ đếm `food`. */
function gainFood(s: BattleState, value: number, events: BattleEvent[]): void {
  bump(s, "food", value);
  if (s.supply.player === null) return;
  s.supply.player += value;
  events.push({ type: "supply", faction: "player", cost: -value, remaining: s.supply.player, starved: false });
}

function bump(s: BattleState, name: string, by = 1): void {
  s.counters[name] = (s.counters[name] ?? 0) + by;
}

function onDefeated(setup: BattleSetup, s: BattleState, dead: UnitState, events: BattleEvent[], killer?: UnitState): void {
  // Ai hạ ai: "down-by:<id người hạ>:<id bị hạ>" (cho nhiệm vụ kiểu "Nguyễn Bặc bắt Đỗ Thích").
  if (killer) bump(s, `down-by:${killer.id}:${dead.id}`);
  if (dead.onZeroHp === "surrender" && dead.faction === "enemy") {
    // Chịu hàng: hồi nửa máu, sang phe ta đến hết trận, tính như đã hạ.
    Object.assign(dead, { hp: Math.ceil(dead.stats.hp / 2), surrendered: true, faction: "player", acted: true, transient: true, triggered: true, behavior: undefined, guardArea: undefined, onZeroHp: undefined });
    events.push({ type: "defeated", unitId: dead.id, how: "surrendered" });
    events.push({ type: "switch", unitIds: [dead.id], faction: "player" });
    if (dead.tag) bump(s, `down:${dead.tag}`);
    bump(s, `surrender:${dead.id}`);
    shiftMorale(setup, s, "player", isKey(dead) ? "defeatCommander" : "defeatUnit", events);
    shiftMorale(setup, s, "enemy", isKey(dead) ? "keyUnitLost" : "unitLost", events);
    return;
  }
  const how = dead.onZeroHp === "retreat" ? "retreated" : dead.onZeroHp === "capture" ? "captured" : undefined;
  if (how) {
    dead.gone = how;
    dead.hp = 0;
  }
  events.push(how ? { type: "defeated", unitId: dead.id, how } : { type: "defeated", unitId: dead.id });
  if (dead.tag) bump(s, `down:${dead.tag}`);
  if (dead.structure) {
    if (dead.faction === "player") shiftMorale(setup, s, "player", "fortificationLost", events);
    else shiftMorale(setup, s, "player", "captureKeyPoint", events);
    return;
  }
  if (dead.faction === "wild") {
    // Đuổi hoặc hạ được thú hoang: không đổi Sĩ khí; phe ta được thêm lương nếu thú có `food`.
    if (killer?.faction === "player" && dead.food) gainFood(s, dead.food, events);
    bump(s, "down:wild");
    return;
  }
  if (dead.transient && dead.faction === "player") {
    shiftMorale(setup, s, "player", "unitLost", events);
    return;
  }
  if (killer?.faction === "wild") {
    shiftMorale(setup, s, dead.faction, "unitLost", events);
    return;
  }
  shiftMorale(setup, s, other(dead.faction), isKey(dead) ? "defeatCommander" : "defeatUnit", events);
  shiftMorale(setup, s, dead.faction, isKey(dead) ? "keyUnitLost" : "unitLost", events);
  if (killer && killer.faction === "player" && dead.faction === "enemy" && has(killer, SKILL.vanThang)) {
    // Vạn thắng vương: mỗi lần hạ địch, Sĩ khí phe ta tăng thêm một lần.
    shiftMorale(setup, s, "player", "defeatUnit", events);
    events.push({ type: "skill", unitId: killer.id, skill: SKILL.vanThang });
    bump(s, SKILL.vanThang);
  }
}

/** Kiểm tra kỹ năng chủ động. `to`: ô người dùng đứng sau khi đi. */
const SKILL_OF: Record<SkillAction, string> = { recruit: SKILL.quayGiao, fire: SKILL.hoaCong, talk: "talk", heal: SKILL.anDan };
const usedKey = (u: UnitState, skill: SkillAction) => (skill === "fire" ? `used:${SKILL.hoaCong}:${u.id}` : `used:${SKILL_OF[skill]}`);
const isBoat = (u: UnitState) => u.moveType === "boat-light" || u.moveType === "boat-heavy";

/** Bá Chủ Sông Nước, Tượng Binh Xung Kích: đẩy `target` lùi 1 ô theo hướng từ `u` tới nó (chỉ khi thẳng hàng, ô sau trống và nó đi được). */
function pushBack(setup: BattleSetup, s: BattleState, u: UnitState, target: UnitState, events: BattleEvent[], skill: string): void {
  const dx = Math.sign(target.pos[0] - u.pos[0]);
  const dy = Math.sign(target.pos[1] - u.pos[1]);
  if (dx !== 0 && dy !== 0) return;
  const to: Pos = [target.pos[0] + dx, target.pos[1] + dy];
  const board = boardOf(setup, s);
  if (to[1] < 0 || to[1] >= board.height || to[0] < 0 || to[0] >= board.width) return;
  if (terrainAt(board, setup.set, to[0], to[1]).moveCost[target.moveType] == null) return;
  if (alive(s).some((o) => o.pos[0] === to[0] && o.pos[1] === to[1])) return;
  events.push({ type: "move", unitId: target.id, path: [[target.pos[0], target.pos[1]], to] });
  target.pos = to;
  events.push({ type: "skill", unitId: u.id, skill });
  bump(s, skill);
}

/** Hoành Sóc: đánh kề, thẳng hàng thì địch đứng ngay sau mục tiêu mất HP (còn ít nhất 1). */
function pierce(s: BattleState, u: UnitState, target: UnitState, events: BattleEvent[]): void {
  const dx = target.pos[0] - u.pos[0];
  const dy = target.pos[1] - u.pos[1];
  if (Math.abs(dx) + Math.abs(dy) !== 1) return;
  const behind = alive(s).find((o) => o.pos[0] === target.pos[0] + dx && o.pos[1] === target.pos[1] + dy && o.faction !== u.faction && !o.structure);
  if (!behind) return;
  behind.hp = Math.max(1, behind.hp - SKILL_NUM.hoanhSocDamage);
  events.push({ type: "skill", unitId: u.id, skill: SKILL.hoanhSoc });
  bump(s, SKILL.hoanhSoc);
}

/** Hỏa Lôi Xung Thiên: mọi địch đứng sát bốn phía mục tiêu (trừ người đánh) mất HP (còn ít nhất 1). */
function crossBlast(s: BattleState, u: UnitState, target: UnitState, events: BattleEvent[]): void {
  const hit = alive(s).filter((o) => o.faction !== u.faction && o.id !== target.id && !o.structure && manhattan(o.pos, target.pos) === 1);
  if (!hit.length) return;
  for (const o of hit) o.hp = Math.max(1, o.hp - SKILL_NUM.hoaLoiDamage);
  events.push({ type: "skill", unitId: u.id, skill: SKILL.hoaLoi });
  bump(s, SKILL.hoaLoi);
}

const talkOf = (setup: BattleSetup, u: UnitState, target: UnitState) => setup.talks?.find((t) => t.by === u.id && t.target === target.id);

function checkSkill(setup: BattleSetup, s: BattleState, u: UnitState, to: Pos, skill: SkillAction, target: UnitState): void {
  if (skill === "talk") {
    if (target.hp <= 0 || target.gone || target.faction === u.faction) throw new CommandError("Mục tiêu không hợp lệ");
    if (!talkOf(setup, u, target)) throw new CommandError(`${u.name} không có gì để nói với ${target.name}`);
    if (manhattan(to, target.pos) !== 1) throw new CommandError("Phải đứng kề mục tiêu");
    return;
  }
  if (skill === "heal") {
    if (!has(u, SKILL.anDan)) throw new CommandError(`${u.name} không có kỹ năng này`);
    if (target.hp <= 0 || target.gone || target.faction !== u.faction || target.id === u.id || target.structure) throw new CommandError("Mục tiêu không hợp lệ");
    if (target.hp >= target.stats.hp) throw new CommandError(`${target.name} không bị thương`);
    if (manhattan(to, target.pos) !== 1) throw new CommandError("Phải đứng kề mục tiêu");
    return;
  }
  if (s.counters[usedKey(u, skill)]) throw new CommandError("Kỹ năng này đã dùng trong trận");
  if (target.hp <= 0 || target.gone) throw new CommandError("Mục tiêu không hợp lệ");
  if (skill === "fire") {
    // Hỏa công: chương có luật lửa, người bắn cầm cung/nỏ, mục tiêu là thuyền địch trong tầm. Mỗi người một lần mỗi trận.
    if (!setup.fire) throw new CommandError("Chương này không dùng hỏa công");
    if (u.weapon.type !== "bow" && u.weapon.type !== "crossbow") throw new CommandError("Chỉ cung, nỏ mới bắn tên lửa");
    if (target.faction === u.faction || !isBoat(target)) throw new CommandError("Chỉ đốt được thuyền địch");
    if (!inRange(to, target.pos, u.weapon.range)) throw new CommandError("Mục tiêu ngoài tầm");
    return;
  }
  const id = SKILL_OF[skill];
  if (!has(u, id)) throw new CommandError(`${u.name} không có kỹ năng này`);
  if (target.faction === u.faction || target.isBoss || target.isProtected || target.structure || target.passive)
    throw new CommandError("Không chiêu dụ được mục tiêu này");
  if (manhattan(to, target.pos) !== 1) throw new CommandError("Phải đứng kề mục tiêu");
  if (s.morale[side(u)] < SKILL_NUM.quayGiaoMorale) throw new CommandError(`Sĩ khí cần từ ${SKILL_NUM.quayGiaoMorale}`);
}

/** Mục tiêu hợp lệ của kỹ năng chủ động nếu `u` đứng ở `to` (rỗng nếu không có kỹ năng hoặc đã dùng). */
export function skillTargets(setup: BattleSetup, s: BattleState, u: UnitState, to: Pos, skill: SkillAction): UnitState[] {
  return alive(s).filter((t) => {
    try {
      checkSkill(setup, s, u, to, skill, t);
      return true;
    } catch {
      return false;
    }
  });
}

function runSkill(setup: BattleSetup, s: BattleState, u: UnitState, skill: SkillAction, target: UnitState, events: BattleEvent[]): void {
  const id = SKILL_OF[skill];
  if (skill === "heal") {
    const amount = Math.min(SKILL_NUM.anDanHeal, target.stats.hp - target.hp);
    target.hp += amount;
    events.push({ type: "skill", unitId: u.id, skill: id });
    events.push({ type: "heal", unitId: target.id, amount });
    bump(s, "healed", amount);
    return;
  }
  if (skill === "talk") {
    const t = talkOf(setup, u, target)!;
    if (t.scene) events.push({ type: "scene", id: t.scene });
    const group = alive(s, target.faction).filter((x) => x.id === target.id || (t.tag && x.tag === t.tag));
    for (const x of group) {
      Object.assign(x, { faction: u.faction, acted: true, transient: x.id === target.id ? !t.join : true, triggered: true, behavior: undefined, guardArea: undefined });
    }
    bump(s, `talk:${target.id}`);
    bump(s, "talked");
    events.push({ type: "switch", unitIds: group.map((x) => x.id), faction: u.faction });
    return;
  }
  bump(s, usedKey(u, skill));
  if (skill === "fire") {
    // Lửa bén thuyền trúng tên rồi lan sang thuyền địch đứng ngay xuôi chiều gió, nối tiếp nhau.
    const wind = windAt(setup, s)!;
    const [dx, dy] = WIND_STEP[wind];
    const burned: UnitState[] = [target];
    for (let b = target; ; ) {
      const next = alive(s, target.faction).find((x) => isBoat(x) && !burned.includes(x) && x.pos[0] === b.pos[0] + dx && x.pos[1] === b.pos[1] + dy);
      if (!next) break;
      burned.push(next);
      b = next;
    }
    events.push({ type: "fire", unitId: u.id, burned: burned.map((x) => x.id), wind });
    bump(s, "burned", burned.length);
    s.counters["fire-max"] = Math.max(s.counters["fire-max"] ?? 0, burned.length);
    for (const b of burned) {
      b.hp = Math.max(0, b.hp - setup.fire!.damage);
      b.triggered = true;
      if (b.hp <= 0) onDefeated(setup, s, b, events, u);
    }
    return;
  }
  events.push({ type: "skill", unitId: u.id, skill: id });
  // Chiêu dụ: địch đổi phe, thành quân tạm.
  Object.assign(target, { faction: u.faction, acted: true, transient: true, triggered: true, behavior: undefined, guardArea: undefined });
  bump(s, id);
  events.push({ type: "switch", unitIds: [target.id], faction: u.faction });
}

function markReached(setup: BattleSetup, s: BattleState): void {
  if (!setup.areas) return;
  const present: Record<string, string[]> = {};
  for (const [name, area] of Object.entries(setup.areas)) {
    const here = alive(s, "player").filter((u) => !u.structure && inArea(area, u.pos));
    present[name] = here.map((u) => u.id);
    for (const u of here) {
      for (const k of [`${u.id}@${name}`, `*@${name}`]) if (!s.reached.includes(k)) s.reached.push(k);
    }
    // Đơn vị địch chỉ ghi theo id (cho sự kiện kiểu "tướng địch tới thung lũng"), không tính vào "*".
    for (const u of alive(s, "enemy").filter((x) => !x.structure && inArea(area, x.pos))) {
      const k = `${u.id}@${name}`;
      if (!s.reached.includes(k)) s.reached.push(k);
    }
  }
  s.present = present;
}

// ---- Kịch bản ----

function triggerReady(s: BattleState, ev: ScriptEvent, turnStart: Side | null): string | null {
  const t: Trigger = ev.trigger;
  if ("turn" in t) {
    if (turnStart !== (t.phase ?? "player")) return null;
    if (t.every) {
      if (s.turn < t.turn || (s.turn - t.turn) % t.every !== 0) return null;
      const key = `${ev.id}@${s.turn}`;
      return s.fired.includes(key) ? null : key;
    }
    return s.turn === t.turn && !s.fired.includes(ev.id) ? ev.id : null;
  }
  if (s.fired.includes(ev.id)) return null;
  if ("defeated" in t) {
    const u = s.units.find((x) => x.id === t.defeated);
    return u && (u.hp <= 0 || u.gone || u.surrendered) ? ev.id : null;
  }
  if ("reached" in t) return s.reached.includes(`${t.unitId ?? "*"}@${t.reached}`) ? ev.id : null;
  if ("held" in t) return (s.holdStreak[`${t.unitId}@${t.held}`] ?? 0) >= t.turns ? ev.id : null;
  return (s.counters[t.counter] ?? 0) >= t.atLeast ? ev.id : null;
}

function applyEffect(setup: BattleSetup, s: BattleState, e: Effect, events: BattleEvent[]): void {
  switch (e.type) {
    case "scene":
      s.scenes.push(e.id);
      events.push({ type: "scene", id: e.id });
      return;
    case "notice":
      events.push({ type: "notice", text: e.text });
      return;
    case "spawn": {
      const ids: string[] = [];
      for (const r of e.units) {
        const old = s.units.find((u) => u.id === r.id);
        if (old && !old.gone && old.hp > 0) continue;
        const occupied = alive(s).some((u) => u.pos[0] === r.pos[0] && u.pos[1] === r.pos[1]);
        const spot = e.exact ? (occupied ? null : r.pos) : freeTileNear(setup, s, r);
        if (!spot) continue;
        const fresh: UnitState = { ...r, pos: [spot[0], spot[1]], acted: !!r.passive, hp: r.stats.hp, gone: undefined };
        if (old) s.units[s.units.indexOf(old)] = { ...fresh, stats: old.stats, hp: old.stats.hp, level: old.level, exp: old.exp, weapon: old.weapon, durability: old.durability };
        else s.units.push(fresh);
        ids.push(r.id);
      }
      if (ids.length) {
        events.push({ type: "reinforce", unitIds: ids });
        markReached(setup, s);
      }
      return;
    }
    case "set-tiles":
      for (const p of e.tiles) s.tileOverride[`${p[0]},${p[1]}`] = e.terrain;
      refreshTiles(setup, s);
      return;
    case "set-faction": {
      const ids: string[] = [];
      for (const u of alive(s).filter((x) => e.units.includes(x.id))) {
        u.faction = e.faction;
        u.acted = false;
        u.triggered = true;
        if (e.faction === "player") u.behavior = undefined;
        ids.push(u.id);
      }
      if (ids.length) events.push({ type: "switch", unitIds: ids, faction: e.faction });
      markReached(setup, s);
      return;
    }
    case "set-behavior":
      for (const u of alive(s).filter((x) => e.units.includes(x.id))) {
        u.behavior = e.behavior;
        u.triggered = true;
        if (e.goalArea) u.goalArea = e.goalArea;
      }
      return;
    case "supply":
      if (s.supply.player === null) return;
      s.supply.player = Math.max(0, s.supply.player + e.value);
      if (e.value < 0) s.supplyUsed += -e.value;
      events.push({ type: "supply", faction: "player", cost: -e.value, remaining: s.supply.player, starved: false });
      return;
    case "morale":
      s.morale[e.faction] = Math.min(100, Math.max(0, s.morale[e.faction] + e.value));
      return;
    case "counter":
      bump(s, e.name, e.add);
      return;
    case "remove-items":
      for (const id of e.ids) if (!s.taken.includes(id)) s.taken.push(id);
      return;
    case "set-vision":
      s.vision = e.value;
      return;
    case "reveal":
      for (const u of alive(s).filter((x) => e.units.includes(x.id))) u.revealed = true;
      return;
    case "remove":
      if (e.text) events.push({ type: "notice", text: e.text });
      for (const u of alive(s).filter((x) => e.units.includes(x.id))) {
        u.gone = "retreated";
        u.hp = 0;
        events.push({ type: "defeated", unitId: u.id, how: "retreated" });
      }
      return;
    case "damage": {
      if (e.text) events.push({ type: "notice", text: e.text });
      const on = new Set(e.tiles.map((p) => `${p[0]},${p[1]}`));
      for (const u of alive(s).filter((x) => (!e.faction || x.faction === e.faction) && on.has(`${x.pos[0]},${x.pos[1]}`))) u.hp = Math.max(1, u.hp - e.value);
      return;
    }
  }
}

/** Chạy mọi sự kiện kịch bản đã đủ điều kiện. `turnStart`: phe vừa bắt đầu lượt (null nếu đang giữa lượt). */
function runScript(setup: BattleSetup, s: BattleState, events: BattleEvent[], turnStart: Side | null): void {
  for (let pass = 0; pass < 4; pass++) {
    let any = false;
    for (const ev of setup.script ?? []) {
      const key = triggerReady(s, ev, turnStart);
      if (!key) continue;
      s.fired.push(key);
      if (ev.if && !evaluate(s, ev.if)) continue;
      any = true;
      for (const e of ev.effects) applyEffect(setup, s, e, events);
    }
    if (!any) break;
  }
}

export function evaluateOutcome(setup: BattleSetup, s: BattleState): Outcome {
  // Diễn tập: người cần bảo vệ bị đánh ra khỏi sân chỉ là rời sân, không thua.
  if (!setup.practice && s.units.some((u) => u.faction === "player" && u.isProtected && u.hp <= 0)) return "defeat";
  if (alive(s, "player").length === 0) return "defeat";
  if (evaluate(s, setup.victory)) return "victory";
  if (setup.turnLimit !== undefined && s.turn > setup.turnLimit) return "defeat";
  return "ongoing";
}

function applyEnvironment(setup: BattleSetup, s: BattleState, events: BattleEvent[]): void {
  const rule = setup.environment;
  if (!rule) return;
  const tide = tideAt(rule, s.turn);
  if (tide === s.tide) return;
  s.tide = tide;
  refreshTiles(setup, s);
  events.push({ type: "tide", tide });

  for (const u of alive(s)) {
    if (tide === "high") {
      u.stuck = false;
      continue;
    }
    const baseId = setup.grid.tiles[u.pos[1] * setup.grid.width + u.pos[0]];
    if (baseId === rule.trapTile && rule.trapMoveTypes.includes(u.moveType)) {
      const damage = Math.max(1, Math.floor((u.stats.hp * rule.trapDamagePct) / 100));
      u.hp = Math.max(0, u.hp - damage);
      u.stuck = true;
      events.push({ type: "trapped", unitId: u.id, damage });
      if (u.faction === "enemy") s.counters["stake-trap"] = (s.counters["stake-trap"] ?? 0) + 1;
      if (u.hp <= 0) onDefeated(setup, s, u, events);
    }
  }

  // Hiệu lệnh Bạch Đằng: con nước đổi mà chủ tướng còn đứng vững thì Sĩ khí phe đó tăng.
  for (const c of alive(s).filter((u) => u.skills?.includes(HIEU_LENH.id))) {
    shiftMorale(setup, s, side(c), "commandOrSupportRankUp", events);
    const allies = alive(s, c.faction).filter((u) => u.id !== c.id && manhattan(u.pos, c.pos) <= HIEU_LENH.radius);
    events.push({ type: "skill", unitId: c.id, skill: HIEU_LENH.id });
    if (allies.length > 0 && c.faction === "player") s.counters[HIEU_LENH.id] = (s.counters[HIEU_LENH.id] ?? 0) + 1;
  }
}

function freeTileNear(setup: BattleSetup, s: BattleState, u: UnitState): Pos | null {
  const board = boardOf(setup, s);
  const taken = new Set(alive(s).map((x) => posKey(x.pos)));
  for (let r = 0; r <= 4; r++) {
    for (let dy = -r; dy <= r; dy++) {
      for (let dx = -r; dx <= r; dx++) {
        if (Math.abs(dx) + Math.abs(dy) !== r) continue;
        const x = u.pos[0] + dx;
        const y = u.pos[1] + dy;
        if (x < 0 || y < 0 || x >= board.width || y >= board.height || taken.has(posKey([x, y]))) continue;
        if (terrainAt(board, setup.set, x, y).moveCost[u.moveType] == null) continue;
        return [x, y];
      }
    }
  }
  return null;
}

function startTurn(setup: BattleSetup, s: BattleState, f: Side, events: BattleEvent[]): void {
  s.phase = f;
  s.attackedBy = {};
  // Thú hoang đi trong lượt địch.
  for (const u of s.units) if (u.faction === f || (f === "enemy" && u.faction === "wild")) Object.assign(u, { acted: !!u.passive, moved: undefined });
  for (const u of s.units) if (u.faction === f) u.movBonus = unitMoveBonus(s.units, u, s.turn) || undefined;
  events.push({ type: "turn-start", faction: f, turn: s.turn });
  if (f === "player") applyEnvironment(setup, s, events);

  if (f === "enemy") {
    const ids: string[] = [];
    for (const wave of setup.reinforcements ?? []) {
      if (wave.turn !== s.turn) continue;
      for (const r of wave.units) {
        if (s.units.some((u) => u.id === r.id)) continue;
        // Lính ngồi sẵn trên thuyền: theo thuyền, thuyền không tới thì thôi.
        const boat = r.aboard ? s.units.find((u) => u.id === r.aboard && u.hp > 0) : undefined;
        if (r.aboard && !boat) continue;
        const spot = boat ? boat.pos : freeTileNear(setup, s, r);
        if (!spot) continue;
        s.units.push({ ...r, pos: spot, acted: false });
        ids.push(r.id);
      }
    }
    if (ids.length) events.push({ type: "reinforce", unitIds: ids });
  }

  const board = boardOf(setup, s);
  // Hồi máu trên làng, đồn (heal tính theo % HP tối đa).
  for (const u of alive(s, f)) {
    const heal = terrainAt(board, setup.set, u.pos[0], u.pos[1]).heal ?? 0;
    if (heal > 0 && u.hp < u.stats.hp) {
      const amount = Math.min(u.stats.hp - u.hp, Math.ceil((u.stats.hp * heal) / 100));
      u.hp += amount;
      events.push({ type: "heal", unitId: u.id, amount });
    }
  }

  // Kỹ năng cộng Sĩ khí đầu lượt (Trụ cột triều cương, Nghĩa phụ).
  for (const [unitId, skill, add] of turnStartMorale(s.units, f, s.morale[f], setup.set.rules.morale.start)) {
    s.morale[f] = Math.min(100, s.morale[f] + add);
    events.push({ type: "skill", unitId, skill });
    events.push({ type: "morale", faction: f, value: s.morale[f], reason: "commandOrSupportRankUp" });
  }

  const supply = s.supply[f];
  if (supply !== null) {
    const relief = supplyRelief(s.units, f);
    const cost = Math.max(0, supplyCost(board, setup.set, alive(s, f)) - relief);
    const t = tickSupply(setup.set, supply, s.supplyPenalty[f], cost);
    s.supply[f] = t.supply;
    s.supplyPenalty[f] = t.penalty;
    if (f === "player") {
      s.supplyUsed += t.used;
      const base = Math.max(0, Math.round(alive(s, f).reduce((n, u) => n + upkeepOf(setup.set, u), 0)) - relief);
      s.supplyExtra += Math.max(0, Math.min(t.used, cost) - base);
    }
    events.push({ type: "supply", faction: f, cost, remaining: t.supply, starved: t.starved });
    if (t.starved) shiftMorale(setup, s, f, "outOfSupply", events);
  }
  runScript(setup, s, events, f);
}

/** Hết lượt ta: cập nhật số lượt liên tiếp mỗi đơn vị đứng trong từng vùng (cho nhiệm vụ "giữ ô"). */
function updateHoldStreaks(setup: BattleSetup, s: BattleState): void {
  const mine = alive(s, "player").filter((u) => !u.structure);
  for (let i = 0; i < mine.length; i++) {
    for (let j = i + 1; j < mine.length; j++) {
      if (manhattan(mine[i]!.pos, mine[j]!.pos) !== 1) continue;
      const k = `adj:${[mine[i]!.id, mine[j]!.id].sort().join("--")}`;
      s.holdStreak[k] = (s.holdStreak[k] ?? 0) + 1;
    }
  }
  if (!setup.areas) return;
  for (const [name, area] of Object.entries(setup.areas)) if (mine.some((u) => inArea(area, u.pos))) bump(s, `presence:${name}`);
  for (const u of s.units.filter((x) => x.faction === "player")) {
    for (const [name, area] of Object.entries(setup.areas)) {
      const k = `${u.id}@${name}`;
      const inside = u.hp > 0 && inArea(area, u.pos);
      // Giữ kỷ lục cao nhất đã đạt, để nhiệm vụ không bị mất khi đơn vị rời vùng sau đó.
      const cur = inside ? (s.holdStreak[`${k}#run`] ?? 0) + 1 : 0;
      s.holdStreak[`${k}#run`] = cur;
      s.holdStreak[k] = Math.max(s.holdStreak[k] ?? 0, cur);
    }
  }
}

function addSupport(s: BattleState, a: string, b: string, pts: number): void {
  const id = pairId(a, b);
  s.supportPoints[id] = (s.supportPoints[id] ?? 0) + pts;
}

/** Hết lượt ta: mỗi cặp Support còn sống đứng kề nhau được điểm. */
function awardAdjacency(setup: BattleSetup, s: BattleState): void {
  for (const l of setup.supports ?? []) {
    const a = s.units.find((u) => u.id === l.a && u.hp > 0);
    const b = s.units.find((u) => u.id === l.b && u.hp > 0);
    if (a && b && manhattan(a.pos, b.pos) === 1) addSupport(s, l.a, l.b, setup.set.rules.support.pointsAdjacentEndTurn);
  }
}

/** Hai đơn vị của một cặp Support cùng đánh một mục tiêu trong lượt ta. */
function awardSameTarget(setup: BattleSetup, s: BattleState, u: UnitState, target: UnitState): void {
  if (u.faction !== "player") return;
  const before = s.attackedBy[target.id] ?? [];
  for (const l of setup.supports ?? []) {
    const partner = l.a === u.id ? l.b : l.b === u.id ? l.a : null;
    if (partner && before.includes(partner)) addSupport(s, l.a, l.b, setup.set.rules.support.pointsSameTarget);
  }
  if (!before.includes(u.id)) s.attackedBy[target.id] = [...before, u.id];
}

/** Đi theo `path` (đã kiểm tra hợp lệ): nhặt vật phẩm, đánh thức quân canh vùng, `flee` tới đích thì rời trận. */
function moveAlong(setup: BattleSetup, s: BattleState, u: UnitState, path: Pos[], events: BattleEvent[]): void {
  const to = path.at(-1)!;
  if (path.length > 1) events.push({ type: "move", unitId: u.id, path });
  u.pos = [to[0], to[1]];
  for (const p of s.units) if (p.aboard === u.id) p.pos = [to[0], to[1]];
  if (isBoat(u) && path.length > 1) {
    const from = path.at(-2)!;
    const d = (Object.keys(DIR_STEP) as Dir[]).find((k) => DIR_STEP[k][0] === to[0] - from[0] && DIR_STEP[k][1] === to[1] - from[1]);
    if (d) u.facing = d;
  }
  // Người rơi xuống nước bơi được tới bờ thì đi lại như cũ.
  if (u.swimming && !isWaterTile(terrainAt(boardOf(setup, s), setup.set, to[0], to[1]))) {
    u.moveType = u.swimming;
    u.swimming = undefined;
  }
  markReached(setup, s);

  // Nhặt vật phẩm (chỉ phe ta).
  if (u.faction === "player") {
    for (const it of setup.items ?? []) {
      if (s.taken.includes(it.id) || it.at[0] !== u.pos[0] || it.at[1] !== u.pos[1]) continue;
      s.taken.push(it.id);
      s.collected[it.tag] = (s.collected[it.tag] ?? 0) + 1;
      bump(s, `collected:${it.tag}`);
      if (it.supply && s.supply.player !== null) s.supply.player += it.supply;
      const got = it.loot ? grantLoot(setup, s, u, it.loot) : undefined;
      events.push({ type: "item", unitId: u.id, itemId: it.id, name: it.name, ...(it.loot ? { loot: it.loot } : {}), ...(got?.name ? { lootName: got.name } : {}), ...(got?.stored ? { stored: true } : {}) });
    }
  }

  // Bước vào vùng canh gác thì đánh thức đơn vị địch canh vùng đó.
  const here = posKey(u.pos);
  for (const e of alive(s).filter((x) => x.faction !== u.faction)) {
    if (!e.triggered && e.guardArea?.some((p) => posKey(p) === here)) e.triggered = true;
  }

  // Hành vi `flee`: tới vùng đích thì rời bản đồ.
  if (u.behavior === "flee" && inArea(u.goalArea, u.pos)) {
    u.gone = "escaped";
    bump(s, "escaped");
    if (u.tag) bump(s, `escaped:${u.tag}`);
    events.push({ type: "escaped", unitId: u.id });
  }
}

/** Đường đi hợp lệ tới `to`. Đơn vị đã chốt chỗ đứng (`moved`) chỉ được đứng yên. */
function pathFor(setup: BattleSetup, s: BattleState, u: UnitState, to: Pos): Pos[] {
  if (u.moved) {
    if (to[0] !== u.pos[0] || to[1] !== u.pos[1]) throw new CommandError(`${u.name} đã đứng chỗ này rồi, không đi tiếp được`);
    return [u.pos];
  }
  const path = pathTo(reachable(boardOf(setup, s), setup.set, s.units, u), u.pos, to);
  if (!path) throw new CommandError(`${u.name} không tới được (${to.join(", ")})`);
  return path;
}

/** Số chỗ chở quân của thuyền (0 = không chở được). */
export function boatCapacity(setup: BattleSetup, u: UnitState): number {
  return setup.set.rules.boarding?.capacity[u.moveType] ?? 0;
}

export const passengersOf = (s: BattleState, boat: UnitState): UnitState[] => s.units.filter((p) => p.aboard === boat.id && p.hp > 0);

const isLander = (u: UnitState) => u.moveType === "foot" || u.moveType === "cavalry" || u.moveType === "heavy" || u.moveType === "amphibious";

/** Thuyền phe mình đứng kề ô `at` mà `u` lên được. */
export function boatsFor(setup: BattleSetup, s: BattleState, u: UnitState, at: Pos): UnitState[] {
  if (!isLander(u) || u.structure || u.passive) return [];
  return alive(s, u.faction).filter((b) => b.id !== u.id && manhattan(at, b.pos) === 1 && passengersOf(s, b).length < boatCapacity(setup, b));
}

/** Ô kề `at` mà người trên thuyền xuống được: trống, đứng được. */
export function dropTiles(setup: BattleSetup, s: BattleState, boat: UnitState, at: Pos, p: UnitState): Pos[] {
  const board = boardOf(setup, s);
  const taken = new Set(alive(s).filter((o) => o.id !== boat.id).map((o) => posKey(o.pos)));
  return (
    [
      [at[0] + 1, at[1]],
      [at[0] - 1, at[1]],
      [at[0], at[1] + 1],
      [at[0], at[1] - 1],
    ] as Pos[]
  ).filter(([x, y]) => x >= 0 && y >= 0 && x < board.width && y < board.height && !taken.has(posKey([x, y])) && terrainAt(board, setup.set, x, y).moveCost[p.moveType] != null);
}

function checkBoard(setup: BattleSetup, s: BattleState, u: UnitState, at: Pos, boatId: string): void {
  if (!boatsFor(setup, s, u, at).some((b) => b.id === boatId)) throw new CommandError("Không lên được thuyền này (phải đứng kề, thuyền còn chỗ)");
}

function checkDrop(setup: BattleSetup, s: BattleState, boat: UnitState, at: Pos, passengerId: string, to: Pos): void {
  const p = unitById(s, passengerId);
  if (p.aboard !== boat.id) throw new CommandError(`${p.name} không ở trên thuyền này`);
  if (!dropTiles(setup, s, boat, at, p).some((t) => t[0] === to[0] && t[1] === to[1])) throw new CommandError("Không thả quân xuống ô này được");
}

/**
 * Thuyền chìm hay rời trận: người trên thuyền rơi xuống nước ngay chỗ thuyền (hoặc ô kề còn trống).
 * Ai không đứng được dưới nước thì tạm bơi như người lội nước (đi chậm, không đánh trả) tới khi lên bờ.
 * Không còn chỗ nào thì gục.
 */
function overboard(setup: BattleSetup, s: BattleState, events: BattleEvent[]): void {
  for (const p of s.units) {
    if (!p.aboard || p.hp <= 0) continue;
    const boat = s.units.find((b) => b.id === p.aboard);
    if (boat && boat.hp > 0 && !boat.gone) continue;
    p.aboard = undefined;
    const board = boardOf(setup, s);
    const taken = new Set(alive(s).filter((o) => o.id !== p.id).map((o) => posKey(o.pos)));
    const swimType = p.moveType === "amphibious" ? p.moveType : "amphibious";
    let spot: Pos | undefined;
    for (let r = 0; r <= 1 && !spot; r++)
      for (let dy = -r; dy <= r && !spot; dy++)
        for (let dx = -r; dx <= r && !spot; dx++) {
          const x = p.pos[0] + dx;
          const y = p.pos[1] + dy;
          if (Math.abs(dx) + Math.abs(dy) !== r || x < 0 || y < 0 || x >= board.width || y >= board.height || taken.has(posKey([x, y]))) continue;
          if (terrainAt(board, setup.set, x, y).moveCost[swimType] != null) spot = [x, y];
        }
    if (spot) {
      p.pos = spot;
      if (terrainAt(board, setup.set, spot[0], spot[1]).moveCost[p.moveType] == null) {
        p.swimming = p.moveType;
        p.moveType = "amphibious";
      }
      events.push({ type: "overboard", unitId: p.id, at: spot });
      continue;
    }
    for (let r = 1; r <= 2 && !spot; r++)
      for (let dy = -r; dy <= r && !spot; dy++)
        for (let dx = -r; dx <= r && !spot; dx++) {
          const x = p.pos[0] + dx;
          const y = p.pos[1] + dy;
          if (Math.abs(dx) + Math.abs(dy) !== r || x < 0 || y < 0 || x >= board.width || y >= board.height || taken.has(posKey([x, y]))) continue;
          if (terrainAt(board, setup.set, x, y).moveCost[p.moveType] != null) spot = [x, y];
        }
    if (spot) p.pos = spot;
    else p.hp = 0;
    events.push({ type: "overboard", unitId: p.id, ...(spot ? { at: spot } : {}) });
  }
}

/** Người trên thuyền `boat` ra đánh khi áp mạn: người có vũ khí đánh gần, Công cao nhất. */
export function grappler(s: BattleState, boat: UnitState): UnitState | undefined {
  return passengersOf(s, boat)
    .filter((p) => p.weapon.range[0] <= 1 && 1 <= p.weapon.range[1])
    .sort((a, b) => b.stats.atk - a.stats.atk || a.id.localeCompare(b.id))[0];
}

/** Thuyền địch kề ô `at` mà thuyền `u` áp mạn được (thuyền phải có người đánh gần). */
export function grappleTargets(setup: BattleSetup, s: BattleState, u: UnitState, at: Pos): UnitState[] {
  if (!isBoat(u) || !grappler(s, u)) return [];
  return alive(s)
    .filter((t) => t.faction !== u.faction && isBoat(t) && manhattan(at, t.pos) === 1 && !hiddenFrom(setup, s, at, t));
}

/** Thuyền địch kề ô `at` mà `u` (đứng dưới nước) đục được. */
export function sabotageTargets(setup: BattleSetup, s: BattleState, u: UnitState, at: Pos): UnitState[] {
  if (isBoat(u) || u.structure || u.passive) return [];
  if (!inWater(u, terrainAt(boardOf(setup, s), setup.set, at[0], at[1]))) return [];
  return alive(s).filter((t) => t.faction !== u.faction && isBoat(t) && manhattan(at, t.pos) === 1);
}

function grapple(setup: BattleSetup, s: BattleState, boat: UnitState, target: UnitState, events: BattleEvent[]): void {
  const fighter = grappler(s, boat)!;
  fighter.pos = [boat.pos[0], boat.pos[1]];
  const rng = createRng(s.rngState);
  const result = resolveCombat(combatContext(setup, s), fighter, boat.pos, target, rng);
  s.rngState = rng.state();
  fighter.hp = result.attackerHp;
  fighter.durability = result.attackerDurability;
  target.hp = result.defenderHp;
  target.durability = result.defenderDurability;
  target.triggered = true;
  events.push({ type: "grapple", boatId: boat.id, unitId: fighter.id, targetId: target.id });
  events.push({ type: "combat", attackerId: fighter.id, defenderId: target.id, result });
  if (fighter.hp <= 0) onDefeated(setup, s, fighter, events, target);
  if (target.hp > 0) return;
  bump(s, `down-by:${fighter.id}:${target.id}`);
  if (target.isBoss || target.structure || passengersOf(s, target).length > 0) {
    onDefeated(setup, s, target, events, fighter);
    return;
  }
  // Cướp thuyền: thuyền sang phe ta với nửa máu, đứng yên tới lượt sau.
  Object.assign(target, { hp: Math.ceil(target.stats.hp / 2), faction: boat.faction, acted: true, transient: true, behavior: undefined, guardArea: undefined, onZeroHp: undefined });
  if (target.tag) bump(s, `down:${target.tag}`);
  bump(s, "seized");
  events.push({ type: "seized", unitId: target.id, by: fighter.id });
  events.push({ type: "switch", unitIds: [target.id], faction: boat.faction });
  shiftMorale(setup, s, side(boat), "defeatUnit", events);
  shiftMorale(setup, s, other(side(boat)), "unitLost", events);
}

function sabotage(setup: BattleSetup, s: BattleState, u: UnitState, target: UnitState, events: BattleEvent[]): void {
  const damage = Math.min(target.hp, setup.set.rules.naval?.sabotageDamage ?? 6);
  target.hp -= damage;
  target.triggered = true;
  events.push({ type: "sabotage", unitId: u.id, targetId: target.id, damage });
  bump(s, `sabotage:${u.id}`);
  if (target.hp <= 0) onDefeated(setup, s, target, events, u);
}

/** Chỗ ghé được ở ô `at` (chưa ghé): đồ đặt sẵn ưu tiên, sau đó tới địa hình có `visit`. */
export function visitAt(setup: BattleSetup, s: BattleState, at: Pos): { label: string; find?: FindDef; rule?: VisitRule } | undefined {
  const key = posKey(at);
  if (s.visited.includes(key)) return undefined;
  const find = setup.finds?.find((f) => posKey(f.at) === key);
  const rule = terrainAt(boardOf(setup, s), setup.set, at[0], at[1]).visit;
  if (find) return { label: rule?.label ?? `Ghé ${find.name}`, find, ...(rule ? { rule } : {}) };
  return rule ? { label: rule.label, rule } : undefined;
}

function rollLoot(s: BattleState, rule: VisitRule): Loot | undefined {
  const rng = createRng(s.lootRng);
  let out: Loot | undefined;
  if (rng.roll(rule.chance)) {
    const total = rule.loot.reduce((n, l) => n + l.weight, 0);
    let r = rng.next() * total;
    out = rule.loot.find((l) => (r -= l.weight) < 0)?.loot ?? rule.loot.at(-1)?.loot;
  }
  s.lootRng = rng.state();
  return out;
}

/** Trao một món đồ cho `u`: Lương thảo cộng ngay; đồ dùng, vũ khí vào túi nếu còn chỗ; còn lại (và tiền, vật liệu, vật phẩm thăng cấp) về kho khi thắng. */
function grantLoot(setup: BattleSetup, s: BattleState, u: UnitState, loot: Loot): { name?: string; stored: boolean } {
  const cap = setup.set.rules.progress.bagSize - 1;
  const room = !u.transient && (u.bag?.length ?? 0) < cap;
  if (loot.supply) {
    if (s.supply.player !== null) s.supply.player += loot.supply;
    bump(s, "food", loot.supply);
    return { stored: false };
  }
  if (loot.money) {
    s.found.money += loot.money;
    return { stored: true };
  }
  if (loot.materials) {
    s.found.materials += loot.materials;
    return { stored: true };
  }
  if (loot.promo) {
    s.found.promos[loot.promo] = (s.found.promos[loot.promo] ?? 0) + 1;
    return { name: loot.promo, stored: true };
  }
  if (loot.item) {
    const def = setup.lootDefs?.items[loot.item];
    if (def && room) {
      u.bag = [...(u.bag ?? []), { kind: "item", item: def, uses: def.uses }];
      return { name: def.name, stored: false };
    }
    s.found.goods.push({ itemId: loot.item, uses: def?.uses ?? 1 });
    return { name: def?.name ?? loot.item, stored: true };
  }
  if (loot.weapon) {
    const def = setup.lootDefs?.weapons[loot.weapon];
    if (def && room) {
      u.bag = [...(u.bag ?? []), { kind: "weapon", weapon: def, durability: def.durability }];
      return { name: def.name, stored: false };
    }
    s.found.weapons.push(loot.weapon);
    return { name: def?.name ?? loot.weapon, stored: true };
  }
  return { stored: false };
}

function applyVisit(setup: BattleSetup, s: BattleState, u: UnitState, events: BattleEvent[]): void {
  const v = visitAt(setup, s, u.pos)!;
  s.visited.push(posKey(u.pos));
  bump(s, "visited");
  const loot = v.find ? v.find.loot : rollLoot(s, v.rule!);
  const got = loot ? grantLoot(setup, s, u, loot) : undefined;
  const stored = got?.stored;
  const name = got?.name;
  events.push({ type: "visit", unitId: u.id, label: v.find?.name ?? v.label, ...(loot ? { loot } : {}), ...(name ? { name } : {}), ...(stored ? { stored } : {}) });
}

/** Trao đổi: hai nhân vật chủ chốt (có túi đồ) đứng kề; túi người nhận còn chỗ. */
function checkTrade(setup: BattleSetup, s: BattleState, u: UnitState, at: Pos, a: Extract<FreeAction, { kind: "trade" }>): void {
  const o = unitById(s, a.withId);
  if (o.id === u.id || o.faction !== u.faction || o.hp <= 0 || o.gone || o.transient || u.transient || manhattan(at, o.pos) !== 1) throw new CommandError("Chỉ trao đổi với đồng đội chủ chốt đứng kề");
  const give = a.give !== undefined ? u.bag?.[a.give] : undefined;
  const take = a.take !== undefined ? o.bag?.[a.take] : undefined;
  if ((a.give !== undefined && !give) || (a.take !== undefined && !take) || (!give && !take)) throw new CommandError("Không có món để trao đổi");
  const cap = setup.set.rules.progress.bagSize - 1;
  if (give && !take && (o.bag?.length ?? 0) >= cap) throw new CommandError(`Túi ${o.name} đã đầy`);
  if (take && !give && (u.bag?.length ?? 0) >= cap) throw new CommandError(`Túi ${u.name} đã đầy`);
}

function applyTrade(s: BattleState, u: UnitState, a: Extract<FreeAction, { kind: "trade" }>, events: BattleEvent[]): void {
  const o = unitById(s, a.withId);
  const give = a.give !== undefined ? u.bag![a.give]! : undefined;
  const take = a.take !== undefined ? o.bag![a.take]! : undefined;
  u.bag = [...(u.bag ?? []).filter((_, i) => i !== a.give), ...(take ? [take] : [])];
  o.bag = [...(o.bag ?? []).filter((_, i) => i !== a.take), ...(give ? [give] : [])];
  events.push({ type: "trade", unitId: u.id, withId: o.id });
}

/** Kiểm tra dùng đồ trước khi đi: ô túi có đồ còn lượt dùng, và đồ có tác dụng ở trận này. */
function checkItem(s: BattleState, u: UnitState, index: number): void {
  const slot = u.bag?.[index];
  if (!slot || slot.kind !== "item" || slot.uses <= 0) throw new CommandError("Ô túi không có đồ dùng");
  const e = slot.item.effect;
  if (e.type === "heal" && u.hp >= u.stats.hp) throw new CommandError(`${u.name} còn đầy máu`);
  if (e.type === "supply" && s.supply[side(u)] === null) throw new CommandError("Trận này không tính Lương thảo");
  if (e.type === "morale" && s.counters["item-morale"]) throw new CommandError("Mỗi trận chỉ khao quân một lần");
}

function applyItem(s: BattleState, u: UnitState, index: number, events: BattleEvent[]): void {
  const slot = u.bag![index]!;
  if (slot.kind !== "item") return;
  const e = slot.item.effect;
  let amount = e.value;
  if (e.type === "heal") {
    amount = Math.min(e.value, u.stats.hp - u.hp);
    u.hp += amount;
  } else if (e.type === "supply") {
    s.supply[side(u)] = s.supply[side(u)]! + e.value;
  } else {
    s.morale[side(u)] = Math.min(100, s.morale[side(u)] + e.value);
    bump(s, "item-morale");
    events.push({ type: "morale", faction: side(u), value: s.morale[side(u)], reason: "commandOrSupportRankUp" });
  }
  const uses = slot.uses - 1;
  u.bag = uses > 0 ? u.bag!.map((b, i) => (i === index ? { ...slot, uses } : b)) : u.bag!.filter((_, i) => i !== index);
  bump(s, `item:${slot.item.id}`);
  events.push({ type: "use-item", unitId: u.id, itemId: slot.item.id, name: slot.item.name, amount });
}

/** Áp một lệnh. Lệnh sai luật ném `CommandError` và không đổi trạng thái. */
export function applyCommand(setup: BattleSetup, prev: BattleState, cmd: Command): { state: BattleState; events: BattleEvent[] } {
  if (prev.outcome !== "ongoing") throw new CommandError("Trận đã kết thúc");
  const s = cloneState(prev);
  const events: BattleEvent[] = [];

  if (cmd.type === "end-turn") {
    if (s.phase === "player") {
      updateHoldStreaks(setup, s);
      awardAdjacency(setup, s);
      startTurn(setup, s, "enemy", events);
    } else {
      s.turn += 1;
      startTurn(setup, s, "player", events);
    }
  } else if (cmd.type === "swap") {
    const u = unitById(s, cmd.unitId);
    if (u.hp <= 0 || u.gone || u.faction !== s.phase || u.acted) throw new CommandError(`${u.name} không đổi vũ khí được lúc này`);
    const slot = u.bag?.[cmd.index];
    if (!slot || slot.kind !== "weapon") throw new CommandError("Ô túi không có vũ khí");
    u.bag = u.bag!.map((b, i) => (i === cmd.index ? { kind: "weapon" as const, weapon: u.weapon, durability: u.durability } : b));
    u.weapon = slot.weapon;
    u.durability = slot.durability;
    events.push({ type: "swap", unitId: u.id, weaponId: slot.weapon.id });
  } else if (cmd.type === "free") {
    const u = unitById(s, cmd.unitId);
    if (u.hp <= 0 || u.gone || u.faction !== s.phase || u.acted) throw new CommandError(`${u.name} không làm được việc này lúc này`);
    const path = pathFor(setup, s, u, cmd.to);
    const a = cmd.action;
    if (a.kind === "item") checkItem(s, u, a.index);
    else if (a.kind === "trade") checkTrade(setup, s, u, cmd.to, a);
    else if (!visitAt(setup, s, cmd.to)) throw new CommandError("Không có chỗ để ghé ở ô này");
    moveAlong(setup, s, u, path, events);
    u.moved = true;
    if (a.kind === "item") applyItem(s, u, a.index, events);
    else if (a.kind === "trade") applyTrade(s, u, a, events);
    else applyVisit(setup, s, u, events);
  } else {
    const u = unitById(s, cmd.unitId);
    if (u.hp <= 0) throw new CommandError(`${u.name} đã gục`);
    if (u.faction !== s.phase && !(u.faction === "wild" && s.phase === "enemy")) throw new CommandError(`Chưa tới lượt của ${u.name}`);
    if (u.gone) throw new CommandError(`${u.name} đã rời trận`);
    if (u.acted) throw new CommandError(`${u.name} đã hành động`);

    const path = pathFor(setup, s, u, cmd.to);

    let target: UnitState | undefined;
    if (cmd.action.kind === "attack") {
      target = unitById(s, cmd.action.targetId);
      if (target.hp <= 0 || target.gone || target.faction === u.faction) throw new CommandError("Mục tiêu không hợp lệ");
      if (!inRange(cmd.to, target.pos, u.weapon.range)) throw new CommandError("Mục tiêu ngoài tầm");
      if (isShielded(s.units, target)) throw new CommandError(`${target.name} đang được che chở`);
      if (hiddenFrom(setup, s, cmd.to, target)) throw new CommandError(`${target.name} nấp trong lau, phải đứng kề mới đánh được`);
    }
    const skillTarget = cmd.action.kind === "skill" ? unitById(s, cmd.action.targetId) : undefined;
    if (cmd.action.kind === "skill") checkSkill(setup, s, u, cmd.to, cmd.action.skill, skillTarget!);
    if (cmd.action.kind === "board") checkBoard(setup, s, u, cmd.to, cmd.action.boatId);
    if (cmd.action.kind === "drop") checkDrop(setup, s, u, cmd.to, cmd.action.passengerId, cmd.action.at);
    if (cmd.action.kind === "grapple") {
      const id = cmd.action.targetId;
      if (!grappleTargets(setup, s, u, cmd.to).some((t) => t.id === id)) throw new CommandError("Không áp mạn được (phải là thuyền địch kề bên, thuyền ta có người đánh gần)");
    }
    if (cmd.action.kind === "sabotage") {
      const id = cmd.action.targetId;
      if (!sabotageTargets(setup, s, u, cmd.to).some((t) => t.id === id)) throw new CommandError("Không đục được (phải đứng dưới nước, kề thuyền địch)");
    }

    moveAlong(setup, s, u, path, events);
    u.acted = true;

    if (cmd.action.kind === "board") {
      const boat = unitById(s, cmd.action.boatId);
      u.aboard = boat.id;
      u.pos = [boat.pos[0], boat.pos[1]];
      events.push({ type: "board", unitId: u.id, boatId: boat.id });
    }
    if (cmd.action.kind === "drop") {
      const p = unitById(s, cmd.action.passengerId);
      p.aboard = undefined;
      p.pos = [cmd.action.at[0], cmd.action.at[1]];
      markReached(setup, s);
      events.push({ type: "drop", unitId: p.id, boatId: u.id, at: p.pos });
    }

    if (cmd.action.kind === "skill") runSkill(setup, s, u, cmd.action.skill, skillTarget!, events);
    if (cmd.action.kind === "grapple") grapple(setup, s, u, unitById(s, cmd.action.targetId), events);
    if (cmd.action.kind === "sabotage") sabotage(setup, s, u, unitById(s, cmd.action.targetId), events);

    if (target) {
      const rng = createRng(s.rngState);
      const ctx = combatContext(setup, s);
      const durBefore = { [u.id]: u.durability, [target.id]: target.durability };
      const result = resolveCombat(ctx, u, u.pos, target, rng);
      s.rngState = rng.state();
      u.hp = result.attackerHp;
      u.durability = result.attackerDurability;
      target.hp = result.defenderHp;
      target.durability = result.defenderDurability;
      if (setup.practice) {
        // Diễn tập bằng binh khí gỗ: không mất Độ bền.
        u.durability = durBefore[u.id]!;
        target.durability = durBefore[target.id]!;
      }
      target.triggered = true;
      events.push({ type: "combat", attackerId: u.id, defenderId: target.id, result });
      for (const [me, foe, by] of [
        [u, target, "attacker"],
        [target, u, "defender"],
      ] as const) {
        if (me.faction !== "player") continue;
        if (durBefore[me.id]! > 0 && me.durability === 0) bump(s, "weapon-broken");
        const mine = result.strikes.filter((st) => st.by === by);
        const hits = mine.filter((st) => st.hit).length;
        const feat = (k: string, n = 1) => (s.feats[`${k}:${me.id}`] = (s.feats[`${k}:${me.id}`] ?? 0) + n);
        if (hits) {
          feat("hit", hits);
          feat(`hit-on:${terrainAt(ctx.grid, setup.set, foe.pos[0], foe.pos[1]).id}`, hits);
        }
        if (mine.length >= 2) feat("followup");
        if (by === "attacker") feat("attack");
        if (foe.hp <= 0) feat("kill");
      }
      const downed = new Set([u, target].filter((x) => x.hp <= 0).map((x) => x.id));
      if (target.hp <= 0) onDefeated(setup, s, target, events, u);
      if (u.hp <= 0) onDefeated(setup, s, u, events, target);
      else {
        if (has(u, SKILL.hoanhSoc)) pierce(s, u, target, events);
        if (has(u, SKILL.hoaLoi)) crossBlast(s, u, target, events);
        if (target.hp > 0 && has(u, SKILL.baChu) && isBoat(target)) pushBack(setup, s, u, target, events, SKILL.baChu);
        else if (target.hp > 0 && has(u, SKILL.tuongBinh) && target.moveType === "cavalry") pushBack(setup, s, u, target, events, SKILL.tuongBinh);
      }
      awardSameTarget(setup, s, u, target);
      for (const [me, foe, by] of [
        [u, target, "attacker"],
        [target, u, "defender"],
      ] as const) {
        if (me.faction !== "player" || me.hp <= 0 || me.surrendered) continue;
        const hit = result.strikes.some((st) => st.by === by && st.hit);
        const amount = withExpBonus(combatExp(setup.set.rules, me, foe, { hit, killed: downed.has(foe.id) }), setup.expBonus);
        // Quân đồng hành không ở lại đội hình: EXP chuyển cho người nhận EXP phụ đã chọn ở màn chuẩn bị.
        const heir = me.transient && setup.expHeir ? s.units.find((x) => x.id === setup.expHeir && x.faction === "player" && !x.transient && x.hp > 0 && !x.gone) : undefined;
        const who = heir ?? me;
        const r = gainExp(setup.set.rules, who, amount, rng);
        s.rngState = rng.state();
        Object.assign(who, { level: r.unit.level, exp: r.unit.exp, stats: r.unit.stats, hp: r.unit.hp });
        events.push({ type: "exp", unitId: who.id, amount, levelUps: r.levelUps, ...(heir ? { from: me.id } : {}) });
      }
    }
  }

  overboard(setup, s, events);
  s.log.push(cmd);
  runScript(setup, s, events, null);
  s.moraleMin = Math.min(s.moraleMin, s.morale.player);
  const outcome = evaluateOutcome(setup, s);
  if (outcome !== s.outcome) {
    s.outcome = outcome;
    events.push({ type: "outcome", outcome });
  }
  return { state: s, events };
}

/** Phát lại từ trạng thái đầu và danh sách lệnh (dùng cho lưu tạm và test tất định). */
export function replay(setup: BattleSetup, initial: BattleState, log: readonly Command[]): BattleState {
  let s = initial;
  for (const c of log) s = applyCommand(setup, s, c).state;
  return s;
}
