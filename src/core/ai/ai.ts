// AI địch cơ bản (ai-spec.md). Dùng chung tìm đường và dự báo giao tranh với người chơi.
// Mỗi lần gọi `nextEnemyCommand` trả về lệnh cho một đơn vị (hoặc kết thúc lượt), để giao diện
// chạy hoạt cảnh từng bước. Hàm thuần: cùng trạng thái thì cùng lệnh.

import { forecast, strikeStats, triangleSign, type CombatContext } from "../combat/combat";
import { posKey, terrainAt, unKey, type Pos } from "../grid/grid";
import { attackTiles, distanceField, inRange, reachable } from "../grid/pathfinding";
import { createRng } from "../rng";
import { alive, boardOf, combatContext, grappler, grappleTargets, hiddenFrom, sabotageTargets, type BattleSetup, type BattleState, type Command } from "../turn/battle";
import { isShielded } from "../skills/skills";
import type { UnitState } from "../types";

interface Candidate {
  to: Pos;
  targetId?: string;
  score: number;
  canKill: boolean;
  /** Thuyền áp mạn mục tiêu, hoặc người dưới nước đục thuyền mục tiêu (thay cho đánh thường). */
  kind?: "grapple" | "sabotage";
}

/** Xác suất hạ mục tiêu (bỏ qua chí mạng): đủ máu sau 1 hay 2 đòn trúng. */
function killChance(dmg: number, hit: number, strikes: number, hp: number): number {
  const h = hit / 100;
  if (dmg >= hp) return strikes >= 2 ? 1 - (1 - h) ** 2 : h;
  if (strikes >= 2 && dmg * 2 >= hp) return h * h;
  return 0;
}

function priorityOf(setup: BattleSetup, me: UnitState, t: UnitState): number {
  let p = 0;
  if (t.isProtected || t.archetypes.includes("lord")) p += 3;
  if (t.archetypes.includes("support") || t.archetypes.includes("tactician")) p += 2;
  if (triangleSign(setup.set, me, t) > 0) p += 1;
  if (t.hp < t.stats.hp * 0.3) p += 1;
  return p;
}

/** Mọi đơn vị khác phe (phe ta, phe địch và thú hoang đều thù nhau). Thú hoang không đánh công trình. */
const foesOf = (s: BattleState, me: UnitState): UnitState[] => alive(s).filter((u) => u.faction !== me.faction && !(me.faction === "wild" && u.structure));

const inTiles = (tiles: readonly Pos[], p: Pos): boolean => tiles.some((t) => t[0] === p[0] && t[1] === p[1]);

/** Sát thương kỳ vọng mỗi ô phải nhận ở lượt người chơi tới, từ mọi đơn vị ta đánh tới được ô đó. */
function threatAt(ctx: CombatContext, s: BattleState, me: UnitState, threats: Map<string, Set<number>>, tile: Pos): number {
  const k = posKey(tile);
  let total = 0;
  for (const p of foesOf(s, me)) {
    if (!threats.get(p.id)?.has(k)) continue;
    const st = strikeStats(ctx, { unit: p, pos: p.pos }, { unit: me, pos: tile }, p.durability, true);
    total += (Math.min(me.hp, st.damage) * st.hit) / 100;
  }
  return total;
}

function terrainScore(setup: BattleSetup, s: BattleState, tile: Pos): number {
  const t = terrainAt(boardOf(setup, s), setup.set, tile[0], tile[1]);
  return t.avoid / 10 + t.defBonus;
}

function candidatesFor(setup: BattleSetup, s: BattleState, me: UnitState, threats: Map<string, Set<number>>): Candidate[] {
  const ctx = combatContext(setup, s);
  const w = { ...setup.set.rules.ai, ...setup.set.rules.aiDifficulty[setup.difficulty ?? "normal"] };
  const behavior = me.behavior === "guard-area" ? (me.triggered ? "charge" : "hold") : (me.behavior ?? "charge");
  const riskW = me.isBoss || behavior === "hold" ? w.riskBoss : w.risk;

  const board = boardOf(setup, s);
  const reach = reachable(board, setup.set, s.units, me);
  const all: Pos[] = behavior === "hold" || me.structure ? [me.pos] : [...reach.cost.keys()].map(unKey);
  // Thú hoang có lãnh thổ: không bước ra ngoài vùng, chỉ nhắm ai đang đứng trong vùng.
  // Thú hoang không bao giờ chủ động đi tìm người: không có vùng thì vùng chỉ là chỗ nó đang đứng.
  const territory = me.faction === "wild" ? (me.territory ?? [me.pos]) : undefined;
  const stands = territory ? all.filter((p) => inTiles(territory, p) || (p[0] === me.pos[0] && p[1] === me.pos[1])) : all;

  // Chạy trốn: không đánh, chỉ đi gần vùng đích nhất (tới nơi thì rời bản đồ).
  // Hành quân (`march`): cũng chỉ đi về vùng đích, không đánh, tới nơi thì đứng đó (ví dụ tướng địch tới nhận hàng).
  if ((behavior === "flee" || behavior === "march") && me.goalArea?.length) {
    const dist = distanceField(board, setup.set, me, me.goalArea);
    const out: Candidate[] = [];
    for (const to of stands) {
      const d = dist.get(posKey(to));
      if (d !== undefined) out.push({ to, score: -d * 10 - threatAt(ctx, s, me, threats, to), canKill: false });
    }
    return out.length > 0 ? out : [{ to: me.pos, score: 0, canKill: false }];
  }

  // Đánh phá: nhắm công trình phe ta (làng, tháp, cụm cọc) nếu còn; hết thì xông vào như `charge`.
  const structures = foesOf(s, me).filter((u) => u.structure);
  const everyone = territory ? foesOf(s, me).filter((u) => inTiles(territory, u.pos)) : foesOf(s, me);
  const foes = behavior === "raid" && structures.length > 0 ? structures : everyone;
  // Đơn vị được Phạm Lệnh Công che không bị nhắm tới (vẫn dùng làm đích khi áp sát).
  const targets = foes.filter((u) => !isShielded(s.units, u));

  const out: Candidate[] = [];
  for (const to of stands) {
    const risk = threatAt(ctx, s, me, threats, to);
    const terrain = terrainScore(setup, s, to);
    for (const t of targets) {
      if (!inRange(to, t.pos, me.weapon.range) || hiddenFrom(setup, s, to, t)) continue;
      const fc = forecast(ctx, me, to, t);
      if (!fc.attacker.canStrike) continue;
      const a = fc.attacker;
      const expDmg = (Math.min(t.hp, a.damage * a.strikes) * a.hit) / 100;
      const pKill = killChance(a.damage, a.hit, a.strikes, t.hp);
      const counter = fc.defender.strikes > 0 && pKill < 1 ? (Math.min(me.hp, fc.defender.damage * fc.defender.strikes) * fc.defender.hit) / 100 : 0;
      const score =
        w.damage * expDmg + w.kill * pKill + w.priority * priorityOf(setup, me, t) - riskW * (risk + counter) + w.terrain * terrain;
      out.push({ to, targetId: t.id, score, canKill: pKill > 0 });
    }
    // Thủy chiến: thuyền chở lính áp mạn thuyền đối phương (hạ được thì cướp luôn thuyền).
    const fighter = grappler(s, me);
    if (fighter)
      for (const t of grappleTargets(setup, s, me, to)) {
        if (isShielded(s.units, t)) continue;
        const fc = forecast(ctx, fighter, to, t);
        if (!fc.attacker.canStrike) continue;
        const a = fc.attacker;
        const expDmg = (Math.min(t.hp, a.damage * a.strikes) * a.hit) / 100;
        const pKill = killChance(a.damage, a.hit, a.strikes, t.hp);
        const counter = fc.defender.strikes > 0 && pKill < 1 ? (Math.min(fighter.hp, fc.defender.damage * fc.defender.strikes) * fc.defender.hit) / 100 : 0;
        const score = w.damage * expDmg + w.kill * pKill * 1.5 + w.priority * priorityOf(setup, me, t) - riskW * (risk + counter) + w.terrain * terrain;
        out.push({ to, targetId: t.id, score, canKill: pKill > 0, kind: "grapple" });
      }
    for (const t of sabotageTargets(setup, s, me, to)) {
      const dmg = Math.min(t.hp, setup.set.rules.naval?.sabotageDamage ?? 6);
      out.push({ to, targetId: t.id, score: w.damage * dmg + (dmg >= t.hp ? w.kill : 0) - riskW * risk, canKill: dmg >= t.hp, kind: "sabotage" });
    }
  }
  if (out.length > 0) return out;

  // Không đánh được ai. Thú hoang không ai trong lãnh thổ thì đứng yên.
  if (behavior === "hold" || behavior === "in-range" || (territory && foes.length === 0)) return [{ to: me.pos, score: 0, canKill: false }];
  const dist = distanceField(board, setup.set, me, foes.map((f) => f.pos));
  for (const to of stands) {
    const d = dist.get(posKey(to));
    if (d === undefined) continue;
    const risk = threatAt(ctx, s, me, threats, to);
    out.push({ to, score: -w.goal * d - riskW * risk + w.terrain * terrainScore(setup, s, to), canKill: false });
  }
  return out.length > 0 ? out : [{ to: me.pos, score: 0, canKill: false }];
}

function rank(me: UnitState, best: Candidate): number {
  if (best.canKill) return 0;
  const ranged = me.weapon.range[1] > 1 || me.archetypes.includes("ranged") || me.archetypes.includes("siege");
  if (best.targetId && ranged) return 1;
  if (best.targetId) return 2;
  return 3;
}

/** Lệnh kế tiếp cho các đơn vị máy điều khiển của `side`: quân địch ở lượt địch, NPC tự hành phe ta (`auto`) ở cuối lượt ta. */
function nextAiCommand(setup: BattleSetup, s: BattleState, side: "enemy" | "ally"): Command {
  const pending = side === "enemy" ? alive(s).filter((u) => (u.faction === "enemy" || u.faction === "wild") && !u.acted && !u.passive) : alive(s, "player").filter((u) => u.auto && !u.acted && !u.passive && !u.gone);
  if (s.phase !== (side === "enemy" ? "enemy" : "player") || pending.length === 0 || s.outcome !== "ongoing") return { type: "end-turn" };

  // Vùng đe dọa của từng đơn vị có thể là đối thủ, tính một lần theo vị trí hiện tại.
  const threats = new Map<string, Set<number>>();
  const wild = s.units.some((u) => u.faction === "wild");
  for (const p of alive(s).filter((u) => !u.passive && (wild ? true : u.faction === (side === "enemy" ? "player" : "enemy")))) {
    const board = boardOf(setup, s);
    const r = reachable(board, setup.set, s.units, p);
    const set = attackTiles(board, r, p.weapon.range);
    for (const k of r.cost.keys()) set.add(k);
    threats.set(p.id, set);
  }

  let chosen: { me: UnitState; c: Candidate; r: number } | undefined;
  for (const me of pending) {
    const cands = candidatesFor(setup, s, me, threats);
    const top = Math.max(...cands.map((c) => c.score));
    const ties = cands.filter((c) => c.score >= top - 1e-9);
    // Hòa điểm: chọn bằng RNG suy ra từ trạng thái, không làm tiến RNG của trận.
    const pick = ties.length === 1 ? ties[0]! : ties[createRng(s.rngState ^ (s.turn * 7919) ^ me.id.length).int(0, ties.length - 1)]!;
    const r = rank(me, pick);
    if (!chosen || r < chosen.r || (r === chosen.r && pick.score > chosen.c.score) || (r === chosen.r && pick.score === chosen.c.score && me.id < chosen.me.id)) {
      chosen = { me, c: pick, r };
    }
  }

  const { me, c } = chosen!;
  const action = !c.targetId ? ({ kind: "wait" } as const) : c.kind ? { kind: c.kind, targetId: c.targetId } : { kind: "attack" as const, targetId: c.targetId };
  return { type: "act", unitId: me.id, to: c.to, action };
}

export function nextEnemyCommand(setup: BattleSetup, s: BattleState): Command {
  return nextAiCommand(setup, s, "enemy");
}

/**
 * NPC tự hành phe ta (`auto`): gọi lặp lại sau khi người chơi bấm kết thúc lượt, cho tới khi trả về `end-turn`
 * (lúc đó mới gửi lệnh `end-turn` thật để sang lượt địch).
 */
export function nextAllyCommand(setup: BattleSetup, s: BattleState): Command {
  return nextAiCommand(setup, s, "ally");
}
