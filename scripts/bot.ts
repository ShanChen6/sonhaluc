// Bot người chơi cho mô phỏng cân bằng (scripts/sim.ts). Không nằm trong game: chơi kiểu thận trọng của người chơi
// bình thường. Không đứng vào ô địch đánh chết được trong lượt sau, dồn đánh mục tiêu nhiệm vụ, giữ người phải bảo vệ
// ở sau, đi tới vùng/vật phẩm nhiệm vụ, nói chuyện khi chương có cặp `talks`. Không giải các nhiệm vụ đố mẹo khác.

import { forecast, strikeStats } from "../src/core/combat/combat";
import type { Condition } from "../src/core/objectives/objectives";
import { inBounds, posKey, unKey, type Pos } from "../src/core/grid/grid";
import { attackTiles, distanceField, inRange, reachable } from "../src/core/grid/pathfinding";
import { alive, boardOf, combatContext, hiddenFrom, skillTargets, visibleEnemies, type BattleSetup, type BattleState, type Command } from "../src/core/turn/battle";
import type { UnitState } from "../src/core/types";

export interface Goals {
  /** Đơn vị địch phải hạ. */
  defeat: Set<string>;
  /** Vùng đích theo đơn vị ("*": ai cũng được). */
  reach: Map<string, Pos[]>;
  /** Đơn vị phải nói chuyện: người nói → người nghe. */
  talk: Map<string, string>;
  /** Tag vật phẩm phải nhặt. */
  collect: Set<string>;
}

export function goalsOf(cond: Condition, areas: Readonly<Record<string, Pos[]>>, talks: readonly { by: string; target: string }[] = []): Goals {
  const g: Goals = { defeat: new Set(), reach: new Map(), talk: new Map(), collect: new Set() };
  const walk = (c: Condition) => {
    switch (c.type) {
      case "defeat-unit":
        g.defeat.add(c.unitId);
        break;
      case "reach-tile":
        g.reach.set(c.unitId, areas[c.area] ?? []);
        break;
      case "units-in-area":
        for (const u of c.units ?? ["*"]) g.reach.set(u, areas[c.area] ?? []);
        break;
      case "area-reached":
        g.reach.set("*", areas[c.area] ?? []);
        break;
      case "collect":
        g.collect.add(c.itemTag);
        break;
      case "counter-at-least": {
        const m = /^talk:(.+)$/.exec(c.counter);
        if (m) for (const t of talks) if (t.target === m[1] || t.by === m[1]) g.talk.set(t.by, t.target);
        if (c.counter === "talked") for (const t of talks) g.talk.set(t.by, t.target);
        break;
      }
      case "all":
      case "any":
        c.of.forEach(walk);
        break;
      default:
    }
  };
  walk(cond);
  return g;
}

interface Choice {
  cmd: Command;
  score: number;
  rank: number;
}

/** Ô có thể bị đánh và sát thương địch gây ra được nếu đứng đó (kỳ vọng và tối đa). */
function dangerMap(setup: BattleSetup, s: BattleState) {
  const board = boardOf(setup, s);
  const seen = visibleEnemies(setup, s);
  const foes = alive(s).filter((u) => u.faction !== "player" && !u.passive && !u.structure && (!seen || seen.has(u.id)));
  const zones = foes.map((f) => {
    const still = f.behavior === "hold" || (f.behavior === "guard-area" && !f.triggered) || (f.faction === "wild" && !f.territory);
    const r = reachable(board, setup.set, s.units, f, still ? 0 : undefined);
    const tiles = attackTiles(board, r, f.weapon.range);
    return { f, tiles };
  });
  const ctx = combatContext(setup, s);
  const allies = alive(s, "player");
  return (me: UnitState, to: Pos) => {
    const k = posKey(to);
    // Quân cận chiến cần một ô trống kề bên mới đánh được: đồng đội đứng kề che bớt chỗ.
    const adj: Pos[] = [[to[0] + 1, to[1]], [to[0] - 1, to[1]], [to[0], to[1] + 1], [to[0], to[1] - 1]];
    let slots = adj.filter((a) => !allies.some((u) => u.id !== me.id && u.pos[0] === a[0] && u.pos[1] === a[1])).length;
    const hits: { exp: number; max: number; melee: boolean }[] = [];
    for (const z of zones) {
      if (!z.tiles.has(k)) continue;
      if (z.f.faction === "wild" && z.f.territory && !z.f.territory.some((t) => t[0] === to[0] && t[1] === to[1])) continue;
      // Giả định địch đứng đúng tầm đánh tới ô này (vị trí thật lúc đánh chưa biết).
      const r0 = z.f.weapon.range[0];
      const cands: Pos[] = [[to[0] + r0, to[1]], [to[0] - r0, to[1]], [to[0], to[1] + r0], [to[0], to[1] - r0]];
      const from = cands.find((c) => inBounds(setup.grid, c[0], c[1])) ?? to;
      const st = strikeStats(ctx, { unit: z.f, pos: from }, { unit: me, pos: to }, z.f.durability, true);
      const n = Math.max(1, st.strikes);
      hits.push({ exp: (st.damage * n * st.hit) / 100, max: st.damage * n, melee: z.f.weapon.range[0] <= 1 });
    }
    hits.sort((a, b) => b.max - a.max);
    let exp = 0;
    let max = 0;
    for (const h of hits) {
      if (h.melee && slots-- <= 0) continue;
      exp += h.exp;
      max += h.max;
    }
    return { exp, max };
  };
}

function killChance(dmg: number, hit: number, strikes: number, hp: number): number {
  const h = hit / 100;
  if (dmg >= hp) return strikes >= 2 ? 1 - (1 - h) ** 2 : h;
  if (strikes >= 2 && dmg * 2 >= hp) return h * h;
  return 0;
}

const near = (a: Pos, b: Pos) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]);

/** Lệnh kế tiếp của bot trong lượt ta; hết quân bot điều khiển thì trả về null (để NPC tự hành và kết thúc lượt). */
export function botCommand(setup: BattleSetup, s: BattleState, goals: Goals, stall = 0): Command | null {
  const mine = alive(s, "player").filter((u) => !u.acted && !u.passive && !u.structure && !u.auto && !u.gone);
  if (mine.length === 0) return null;
  const board = boardOf(setup, s);
  const ctx = combatContext(setup, s);
  const danger = dangerMap(setup, s);
  const seen = visibleEnemies(setup, s);
  const foes = alive(s).filter((u) => u.faction !== "player" && !u.passive && (!seen || seen.has(u.id)) && (u.faction !== "wild" || goals.defeat.has(u.id)));
  const targets = foes.filter((u) => u.faction !== "wild" || goals.defeat.has(u.id));
  const friends = alive(s, "player");
  const items = (setup.items ?? []).filter((it) => goals.collect.has(it.tag) && !s.taken.includes(it.id)).map((it) => it.at as Pos);
  const occupied = new Set(alive(s).map((u) => posKey(u.pos)));

  let best: Choice | undefined;
  const offer = (c: Choice) => {
    if (!best || c.rank < best.rank || (c.rank === best.rank && c.score > best.score)) best = c;
  };

  for (const me of mine) {
    const reach = reachable(board, setup.set, s.units, me);
    const stands = [...reach.cost.keys()].map(unKey).filter((p) => !occupied.has(posKey(p)) || (p[0] === me.pos[0] && p[1] === me.pos[1]));
    // Càng ít máu càng giữ mình; người phải bảo vệ vẫn đánh nhưng không bao giờ đứng vào chỗ chết.
    // Đứng im nhiều lượt không đánh nhau thì liều hơn (người chơi thật sẽ dồn lên).
    const care = ((me.isProtected ? 1.5 : 1) * (me.hp < me.stats.hp * 0.5 ? 2 : 1)) / (1 + stall);
    // Dùng thuốc khi máu dưới một nửa (không hết lượt, đứng tại chỗ).
    const heal = (me.bag ?? []).findIndex((b) => b.kind === "item" && b.item.effect.type === "heal" && b.uses > 0);
    if (heal >= 0 && me.hp < me.stats.hp * 0.5 && !me.moved) return { type: "free", unitId: me.id, to: me.pos, action: { kind: "item", index: heal } };
    const goalArea = goals.reach.get(me.id) ?? (me.isProtected ? undefined : goals.reach.get("*"));
    const talkTo = goals.talk.get(me.id);
    const talkTarget = talkTo ? s.units.find((u) => u.id === talkTo && u.hp > 0) : undefined;
    const goalTiles = goalArea?.length ? goalArea : talkTarget ? [talkTarget.pos] : !me.isProtected && items.length ? items : undefined;
    const goalDist = goalTiles ? distanceField(board, setup.set, me, goalTiles) : undefined;
    const foeDist = targets.length ? distanceField(board, setup.set, me, (goals.defeat.size ? targets.filter((t) => goals.defeat.has(t.id)) : targets).map((t) => t.pos)) : undefined;

    // Đứng kề người phải bảo vệ để che bớt chỗ cho quân cận chiến địch.
    const guardAt = (to: Pos) => (!me.isProtected && friends.some((f) => f.isProtected && f.id !== me.id && near(f.pos, to) === 1) ? 3 : 0);
    for (const to of stands) {
      const d = danger(me, to);
      const unsafe = d.max >= me.hp - (me.isProtected && stall < 2 ? me.stats.hp * 0.4 : 0);
      const base = -care * d.exp - (unsafe ? (me.isProtected ? 1e5 : 60) : 0);
      // Đánh.
      for (const t of targets) {
        if (!inRange(to, t.pos, me.weapon.range) || hiddenFrom(setup, s, to, t)) continue;
        const fc = forecast(ctx, me, to, t);
        if (!fc.attacker.canStrike) continue;
        const a = fc.attacker;
        const expDmg = (Math.min(t.hp, a.damage * a.strikes) * a.hit) / 100;
        const pKill = killChance(a.damage, a.hit, a.strikes, t.hp);
        const counter = fc.defender.strikes > 0 ? (Math.min(me.hp, fc.defender.damage * fc.defender.strikes) * fc.defender.hit) / 100 : 0;
        const counterMax = pKill >= 0.9 ? 0 : fc.defender.damage * fc.defender.strikes;
        // Người phải bảo vệ còn chừa một khoảng máu để lượt sau vẫn còn đường lui.
        const reserve = me.isProtected && stall < 2 ? me.stats.hp * 0.4 : 0;
        const deadly = counterMax >= me.hp || d.max >= me.hp - counterMax - reserve;
        const goal = goals.defeat.has(t.id) ? 3 : 1;
        const score = goal * (expDmg + 30 * pKill) - care * counter * (1 - pKill) - care * d.exp - (deadly ? (me.isProtected ? 1e5 : 60) : 0) + guardAt(to);
        offer({ cmd: { type: "act", unitId: me.id, to, action: { kind: "attack", targetId: t.id } }, score, rank: pKill > 0.5 && score > 0 ? 0 : 1 });
      }
      // Nói chuyện, chữa.
      for (const t of skillTargets(setup, s, me, to, "talk")) offer({ cmd: { type: "act", unitId: me.id, to, action: { kind: "skill", skill: "talk", targetId: t.id } }, score: 500 + base, rank: 0 });
      for (const t of skillTargets(setup, s, me, to, "heal")) {
        const missing = t.stats.hp - t.hp;
        if (missing >= 8) offer({ cmd: { type: "act", unitId: me.id, to, action: { kind: "skill", skill: "heal", targetId: t.id } }, score: missing + base, rank: 1 });
      }
      // Đi rồi chờ: tới đích nhiệm vụ, hoặc tiến dần về phía địch mà không đứng vào chỗ chết, giữ gần đồng đội.
      const gd = goalDist?.get(posKey(to));
      const fd = foeDist?.get(posKey(to));
      const buddy = Math.min(...friends.filter((f) => f.id !== me.id).map((f) => near(f.pos, to)), 99);
      let score = base + guardAt(to) - (buddy > 3 ? buddy - 3 : 0);
      if (gd !== undefined) score += -gd * 2;
      // Tiến về phía địch; người phải bảo vệ đi sau, chậm hơn.
      else if (fd !== undefined) score += -fd * (me.isProtected ? 0.6 : 1.2);
      offer({ cmd: { type: "act", unitId: me.id, to, action: { kind: "wait" } }, score, rank: 1 });
    }
  }
  return best!.cmd;
}
