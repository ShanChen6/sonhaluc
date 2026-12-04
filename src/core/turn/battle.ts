// Trạng thái trận và vòng lặp lượt. Mọi thay đổi đi qua `applyCommand`, nên cùng seed và cùng
// chuỗi lệnh luôn cho ra cùng một trận (phát lại, test, mô phỏng).

import { resolveCombat, type CombatContext, type CombatResult } from "../combat/combat";
import { tideAt, tilesFor, type Tide, type TideRule } from "../environment/tide";
import { manhattan, posKey, terrainAt, type Pos } from "../grid/grid";
import { inRange, pathTo, reachable } from "../grid/pathfinding";
import { evaluate, inArea, type Condition } from "../objectives/objectives";
import { applyMorale, supplyCost, tickSupply } from "../resources/resources";
import { createRng } from "../rng";
import type { Faction, Grid, MoraleEvent, RuleSet, UnitState } from "../types";

export interface Item {
  id: string;
  /** Dùng cho điều kiện `collect`, ví dụ "supply-chest". */
  tag: string;
  name: string;
  at: Pos;
  /** Lương thảo nhận được khi nhặt. */
  supply?: number;
}

export interface BattleSetup {
  grid: Grid;
  set: RuleSet;
  victory: Condition;
  /** Quá số lượt này mà chưa thắng thì thua. Đơn vị `isProtected` gục cũng là thua. */
  turnLimit?: number;
  areas?: Record<string, Pos[]>;
  environment?: TideRule;
  reinforcements?: { turn: number; units: UnitState[] }[];
  items?: Item[];
}

export type Outcome = "ongoing" | "victory" | "defeat";

export interface BattleState {
  turn: number;
  phase: Faction;
  rngState: number;
  units: UnitState[];
  morale: Record<Faction, number>;
  /** null = phe này không dùng Lương thảo (mặc định của phe địch). */
  supply: Record<Faction, number | null>;
  supplyPenalty: Record<Faction, number>;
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
  log: Command[];
}

export type Action = { kind: "wait" } | { kind: "attack"; targetId: string };

export type Command =
  /** Đi tới `to` rồi làm `action`. Xem trước đường đi là việc của giao diện, chưa thành lệnh. */
  | { type: "act"; unitId: string; to: Pos; action: Action }
  | { type: "end-turn" };

export type BattleEvent =
  | { type: "turn-start"; faction: Faction; turn: number }
  | { type: "move"; unitId: string; path: Pos[] }
  | { type: "combat"; attackerId: string; defenderId: string; result: CombatResult }
  | { type: "defeated"; unitId: string }
  | { type: "morale"; faction: Faction; value: number; reason: MoraleEvent }
  | { type: "supply"; faction: Faction; cost: number; remaining: number; starved: boolean }
  | { type: "heal"; unitId: string; amount: number }
  | { type: "tide"; tide: Tide }
  | { type: "trapped"; unitId: string; damage: number }
  | { type: "skill"; unitId: string; skill: string }
  | { type: "reinforce"; unitIds: string[] }
  | { type: "item"; unitId: string; itemId: string }
  | { type: "outcome"; outcome: Outcome };

export class CommandError extends Error {}

/** Kỹ năng của Ngô Quyền (GDD 4.1). Số là số tạm. */
export const HIEU_LENH = { id: "hieu-lenh-bach-dang", radius: 2, reduceVsBoatWar: 2 } as const;

export function createBattle(
  units: UnitState[],
  opts: { seed: number; morale: number; playerSupply: number; enemySupply?: number | null },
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
    log: [],
  };
  if (setup?.environment) {
    s.tide = tideAt(setup.environment, 1);
    s.tiles = tilesFor(setup.environment, setup.grid, s.tide);
  }
  if (setup) markReached(setup, s);
  return s;
}

/** Lưới địa hình đang có hiệu lực (đã áp thủy triều). */
export function boardOf(setup: BattleSetup, s: BattleState): Grid {
  return s.tiles ? { width: setup.grid.width, height: setup.grid.height, tiles: s.tiles } : setup.grid;
}

export const alive = (s: BattleState, f?: Faction): UnitState[] => s.units.filter((u) => u.hp > 0 && (f === undefined || u.faction === f));

export function unitById(s: BattleState, id: string): UnitState {
  const u = s.units.find((x) => x.id === id);
  if (!u) throw new CommandError(`Không có đơn vị ${id}`);
  return u;
}

export function combatContext(setup: BattleSetup, s: BattleState): CombatContext {
  const commanders = alive(s).filter((u) => u.skills?.includes(HIEU_LENH.id));
  return {
    grid: boardOf(setup, s),
    set: setup.set,
    morale: s.morale,
    supplyPenalty: s.supplyPenalty,
    reduction: commanders.length
      ? (attacker, defender, defPos) =>
          attacker.weapon.type === "boat-war" &&
          commanders.some((c) => c.faction === defender.faction && manhattan(c.pos, defPos) <= HIEU_LENH.radius)
            ? HIEU_LENH.reduceVsBoatWar
            : 0
      : undefined,
  };
}

const other = (f: Faction): Faction => (f === "player" ? "enemy" : "player");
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
    log: [...s.log],
  };
}

function shiftMorale(setup: BattleSetup, s: BattleState, f: Faction, reason: MoraleEvent, events: BattleEvent[]): void {
  s.morale[f] = applyMorale(setup.set, s.morale[f], reason);
  events.push({ type: "morale", faction: f, value: s.morale[f], reason });
}

function onDefeated(setup: BattleSetup, s: BattleState, dead: UnitState, events: BattleEvent[]): void {
  events.push({ type: "defeated", unitId: dead.id });
  shiftMorale(setup, s, other(dead.faction), isKey(dead) ? "defeatCommander" : "defeatUnit", events);
  shiftMorale(setup, s, dead.faction, isKey(dead) ? "keyUnitLost" : "unitLost", events);
}

function markReached(setup: BattleSetup, s: BattleState): void {
  if (!setup.areas) return;
  for (const u of alive(s, "player")) {
    for (const [name, area] of Object.entries(setup.areas)) {
      const k = `${u.id}@${name}`;
      if (inArea(area, u.pos) && !s.reached.includes(k)) s.reached.push(k);
    }
  }
}

export function evaluateOutcome(setup: BattleSetup, s: BattleState): Outcome {
  if (s.units.some((u) => u.faction === "player" && u.isProtected && u.hp <= 0)) return "defeat";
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
  s.tiles = tilesFor(rule, setup.grid, tide);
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
    shiftMorale(setup, s, c.faction, "commandOrSupportRankUp", events);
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

function startTurn(setup: BattleSetup, s: BattleState, f: Faction, events: BattleEvent[]): void {
  s.phase = f;
  for (const u of s.units) if (u.faction === f) u.acted = false;
  events.push({ type: "turn-start", faction: f, turn: s.turn });
  if (f === "player") applyEnvironment(setup, s, events);

  if (f === "enemy") {
    const ids: string[] = [];
    for (const wave of setup.reinforcements ?? []) {
      if (wave.turn !== s.turn) continue;
      for (const r of wave.units) {
        if (s.units.some((u) => u.id === r.id)) continue;
        const spot = freeTileNear(setup, s, r);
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

  const supply = s.supply[f];
  if (supply !== null) {
    const cost = supplyCost(board, setup.set, alive(s, f));
    const t = tickSupply(setup.set, supply, s.supplyPenalty[f], cost);
    s.supply[f] = t.supply;
    s.supplyPenalty[f] = t.penalty;
    if (f === "player") s.supplyUsed += t.used;
    events.push({ type: "supply", faction: f, cost, remaining: t.supply, starved: t.starved });
    if (t.starved) shiftMorale(setup, s, f, "outOfSupply", events);
  }
}

/** Hết lượt ta: cập nhật số lượt liên tiếp mỗi đơn vị đứng trong từng vùng (cho nhiệm vụ "giữ ô"). */
function updateHoldStreaks(setup: BattleSetup, s: BattleState): void {
  if (!setup.areas) return;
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

/** Áp một lệnh. Lệnh sai luật ném `CommandError` và không đổi trạng thái. */
export function applyCommand(setup: BattleSetup, prev: BattleState, cmd: Command): { state: BattleState; events: BattleEvent[] } {
  if (prev.outcome !== "ongoing") throw new CommandError("Trận đã kết thúc");
  const s = cloneState(prev);
  const events: BattleEvent[] = [];

  if (cmd.type === "end-turn") {
    if (s.phase === "player") {
      updateHoldStreaks(setup, s);
      startTurn(setup, s, "enemy", events);
    } else {
      s.turn += 1;
      startTurn(setup, s, "player", events);
    }
  } else {
    const u = unitById(s, cmd.unitId);
    if (u.hp <= 0) throw new CommandError(`${u.name} đã gục`);
    if (u.faction !== s.phase) throw new CommandError(`Chưa tới lượt của ${u.name}`);
    if (u.acted) throw new CommandError(`${u.name} đã hành động`);

    const board = boardOf(setup, s);
    const reach = reachable(board, setup.set, s.units, u);
    const path = pathTo(reach, u.pos, cmd.to);
    if (!path) throw new CommandError(`${u.name} không tới được (${cmd.to.join(", ")})`);

    let target: UnitState | undefined;
    if (cmd.action.kind === "attack") {
      target = unitById(s, cmd.action.targetId);
      if (target.hp <= 0 || target.faction === u.faction) throw new CommandError("Mục tiêu không hợp lệ");
      if (!inRange(cmd.to, target.pos, u.weapon.range)) throw new CommandError("Mục tiêu ngoài tầm");
    }

    if (path.length > 1) events.push({ type: "move", unitId: u.id, path });
    u.pos = [cmd.to[0], cmd.to[1]];
    u.acted = true;
    markReached(setup, s);

    // Nhặt vật phẩm (chỉ phe ta).
    if (u.faction === "player") {
      for (const it of setup.items ?? []) {
        if (s.taken.includes(it.id) || it.at[0] !== u.pos[0] || it.at[1] !== u.pos[1]) continue;
        s.taken.push(it.id);
        s.collected[it.tag] = (s.collected[it.tag] ?? 0) + 1;
        if (it.supply && s.supply.player !== null) s.supply.player += it.supply;
        events.push({ type: "item", unitId: u.id, itemId: it.id });
      }
    }

    // Bước vào vùng canh gác thì đánh thức đơn vị địch canh vùng đó.
    const here = posKey(u.pos);
    for (const e of alive(s, other(u.faction))) {
      if (!e.triggered && e.guardArea?.some((p) => posKey(p) === here)) e.triggered = true;
    }

    if (target) {
      const rng = createRng(s.rngState);
      const result = resolveCombat(combatContext(setup, s), u, u.pos, target, rng);
      s.rngState = rng.state();
      u.hp = result.attackerHp;
      u.durability = result.attackerDurability;
      target.hp = result.defenderHp;
      target.durability = result.defenderDurability;
      target.triggered = true;
      events.push({ type: "combat", attackerId: u.id, defenderId: target.id, result });
      if (target.hp <= 0) onDefeated(setup, s, target, events);
      if (u.hp <= 0) onDefeated(setup, s, u, events);
    }
  }

  s.log.push(cmd);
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
