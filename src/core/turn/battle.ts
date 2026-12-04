// Trạng thái trận và vòng lặp lượt. Mọi thay đổi đi qua `applyCommand`, nên cùng seed và cùng
// chuỗi lệnh luôn cho ra cùng một trận (phát lại, test, mô phỏng).

import { resolveCombat, type CombatContext, type CombatResult } from "../combat/combat";
import { posKey, terrainAt, type Pos } from "../grid/grid";
import { inRange, pathTo, reachable } from "../grid/pathfinding";
import { applyMorale, supplyCost, tickSupply } from "../resources/resources";
import { createRng } from "../rng";
import type { Faction, Grid, MoraleEvent, RuleSet, UnitState } from "../types";

export type VictoryCondition = { type: "defeat-all" } | { type: "defeat-unit"; unitId: string };

export interface BattleSetup {
  grid: Grid;
  set: RuleSet;
  victory: VictoryCondition;
  turnLimit?: number;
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
  | { type: "outcome"; outcome: Outcome };

export class CommandError extends Error {}

export function createBattle(units: UnitState[], opts: { seed: number; morale: number; playerSupply: number; enemySupply?: number | null }): BattleState {
  return {
    turn: 1,
    phase: "player",
    rngState: opts.seed >>> 0,
    units: units.map((u) => ({ ...u, pos: [...u.pos] as Pos })),
    morale: { player: opts.morale, enemy: opts.morale },
    supply: { player: opts.playerSupply, enemy: opts.enemySupply ?? null },
    supplyPenalty: { player: 0, enemy: 0 },
    supplyUsed: 0,
    outcome: "ongoing",
    log: [],
  };
}

export const alive = (s: BattleState, f?: Faction): UnitState[] => s.units.filter((u) => u.hp > 0 && (f === undefined || u.faction === f));

export function unitById(s: BattleState, id: string): UnitState {
  const u = s.units.find((x) => x.id === id);
  if (!u) throw new CommandError(`Không có đơn vị ${id}`);
  return u;
}

export function combatContext(setup: BattleSetup, s: BattleState): CombatContext {
  return { grid: setup.grid, set: setup.set, morale: s.morale, supplyPenalty: s.supplyPenalty };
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

export function evaluateOutcome(setup: BattleSetup, s: BattleState): Outcome {
  if (s.units.some((u) => u.faction === "player" && u.isProtected && u.hp <= 0)) return "defeat";
  if (alive(s, "player").length === 0) return "defeat";
  const v = setup.victory;
  if (v.type === "defeat-all" && alive(s, "enemy").length === 0) return "victory";
  if (v.type === "defeat-unit" && s.units.some((u) => u.id === v.unitId && u.hp <= 0)) return "victory";
  if (setup.turnLimit !== undefined && s.turn > setup.turnLimit) return "defeat";
  return "ongoing";
}

function startTurn(setup: BattleSetup, s: BattleState, f: Faction, events: BattleEvent[]): void {
  s.phase = f;
  for (const u of s.units) if (u.faction === f) u.acted = false;
  events.push({ type: "turn-start", faction: f, turn: s.turn });

  // Hồi máu trên làng, đồn (heal tính theo % HP tối đa).
  for (const u of alive(s, f)) {
    const heal = terrainAt(setup.grid, setup.set, u.pos[0], u.pos[1]).heal ?? 0;
    if (heal > 0 && u.hp < u.stats.hp) {
      const amount = Math.min(u.stats.hp - u.hp, Math.ceil((u.stats.hp * heal) / 100));
      u.hp += amount;
      events.push({ type: "heal", unitId: u.id, amount });
    }
  }

  const supply = s.supply[f];
  if (supply !== null) {
    const cost = supplyCost(setup.grid, setup.set, alive(s, f));
    const t = tickSupply(setup.set, supply, s.supplyPenalty[f], cost);
    s.supply[f] = t.supply;
    s.supplyPenalty[f] = t.penalty;
    if (f === "player") s.supplyUsed += t.used;
    events.push({ type: "supply", faction: f, cost, remaining: t.supply, starved: t.starved });
    if (t.starved) shiftMorale(setup, s, f, "outOfSupply", events);
  }
}

/** Áp một lệnh. Lệnh sai luật ném `CommandError` và không đổi trạng thái. */
export function applyCommand(setup: BattleSetup, prev: BattleState, cmd: Command): { state: BattleState; events: BattleEvent[] } {
  if (prev.outcome !== "ongoing") throw new CommandError("Trận đã kết thúc");
  const s = cloneState(prev);
  const events: BattleEvent[] = [];

  if (cmd.type === "end-turn") {
    if (s.phase === "player") {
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

    const reach = reachable(setup.grid, setup.set, s.units, u);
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
