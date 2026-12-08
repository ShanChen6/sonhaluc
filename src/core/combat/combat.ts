// Công thức giao tranh (combat-spec.md). Thứ tự giải quyết:
// 1. dự báo cả hai bên, 2. bên đánh ra đòn, 3. bên bị đánh phản đòn nếu còn sống và trong tầm,
// 4. Follow-up của bên nhanh hơn ≥ followUpSpdGap, 5. trừ Độ bền cho mỗi đòn đã ra tay (kể cả trượt).

import { manhattan, swimmingIn, terrainAt, type Pos } from "../grid/grid";
import type { Rng } from "../rng";
import { sideOf } from "../types";
import type { Side as Camp, Grid, RuleSet, SupportBonus, TriangleClass, UnitState } from "../types";

export interface CombatContext {
  grid: Grid;
  set: RuleSet;
  morale: Record<Camp, number>;
  /** Mức phạt ATK/DEF do hết Lương thảo (0–3). */
  supplyPenalty: Record<Camp, number>;
  /** Giảm sát thương do kỹ năng/hào quang (ví dụ Hiệu lệnh Bạch Đằng). */
  reduction?: (attacker: UnitState, defender: UnitState, defenderPos: Pos) => number;
  /** Hiệu ứng Support của đơn vị khi đứng ở `pos` (Hit, Avoid, Crit, giảm sát thương nhận). */
  support?: (unit: UnitState, pos: Pos) => SupportBonus;
  /** Sát thương cộng thêm do kỹ năng; `initiating` = bên mở giao tranh. */
  bonus?: (me: UnitState, myPos: Pos, foe: UnitState, initiating: boolean) => number;
  /** Bên bị đánh không được phản đòn (ví dụ Bóng Ma Rừng Động Giáp). */
  noCounter?: (attacker: UnitState, from: Pos, defender: UnitState) => boolean;
}

export function triangleClassOf(u: UnitState): TriangleClass | null {
  switch (u.weapon.type) {
    case "spear":
    case "sword":
    case "axe":
      return u.weapon.type;
    case "boat-light":
    case "boat-transport":
    case "boat-war":
      return u.weapon.type;
    default:
      return null;
  }
}

/** +1 nếu `a` khắc `b`, −1 nếu bị `b` khắc, 0 nếu không liên quan. */
export function triangleSign(set: RuleSet, a: UnitState, b: UnitState): -1 | 0 | 1 {
  const ca = triangleClassOf(a);
  const cb = triangleClassOf(b);
  if (!ca || !cb) return 0;
  for (const [win, lose] of set.triangle) {
    if (win === ca && lose === cb) return 1;
    if (win === cb && lose === ca) return -1;
  }
  return 0;
}

export type MoraleTier = "low" | "normal" | "high";

export function moraleTier(set: RuleSet, value: number): MoraleTier {
  const m = set.rules.morale;
  if (value < m.low) return "low";
  if (value >= m.high) return "high";
  return "normal";
}

export function moraleMult(set: RuleSet, value: number): number {
  const tier = moraleTier(set, value);
  return tier === "low" ? set.rules.morale.lowMult : tier === "high" ? set.rules.morale.highMult : 1;
}

export const clamp = (v: number, lo: number, hi: number): number => Math.min(hi, Math.max(lo, v));

export interface Side {
  unit: UnitState;
  pos: Pos;
}

export interface StrikeStats {
  /** Có ra đòn được không (trong tầm, có vũ khí). */
  canStrike: boolean;
  damage: number;
  hit: number;
  crit: number;
  /** 1 hoặc 2 (Follow-up). 0 nếu không ra đòn được. */
  strikes: number;
  triangle: -1 | 0 | 1;
  broken: boolean;
  /** Vũ khí khắc gấp mục tiêu (giáo đánh kỵ, rìu đánh khiên…). */
  effective: boolean;
  /** Mục tiêu là khiên binh, đòn đánh xa bị giảm. */
  shielded: boolean;
}

/** Chỉ số một chiều: `me` đánh `foe`. */
export function strikeStats(ctx: CombatContext, me: Side, foe: Side, durability = me.unit.durability, initiating = false): StrikeStats {
  const { set, grid } = ctx;
  const r = set.rules;
  const w = me.unit.weapon;
  const dist = manhattan(me.pos, foe.pos);
  const inReach = dist >= w.range[0] && dist <= w.range[1];

  const myTile = terrainAt(grid, set, me.pos[0], me.pos[1]);
  const foeTile = terrainAt(grid, set, foe.pos[0], foe.pos[1]);
  const broken = durability <= 0;
  const tri = triangleSign(set, me.unit, foe.unit);

  const might = broken ? Math.floor(w.might * r.brokenWeapon.mightMult) : w.might;
  const baseHitW = broken ? Math.floor(w.hit * r.brokenWeapon.hitMult) : w.hit;

  const mySide = sideOf(me.unit.faction);
  const foeSide = sideOf(foe.unit.faction);
  const myPenalty = mySide ? ctx.supplyPenalty[mySide] : 0;
  const foePenalty = foeSide ? ctx.supplyPenalty[foeSide] : 0;
  const atk = me.unit.stats.atk - myPenalty;
  const def = Math.max(0, foe.unit.stats.def - foePenalty);
  const terrainBonus = myTile.tags.includes("high-ground") && (w.type === "bow" || w.type === "crossbow") ? 1 : 0;

  const skill = ctx.bonus?.(me.unit, me.pos, foe.unit, initiating) ?? 0;
  // Người đứng dưới nước (không phải thuyền): khó né, khó đỡ.
  const foeSwim = swimmingIn(foe.unit, foeTile);
  const swimDef = foeSwim ? (r.naval?.swimDef ?? 0) : 0;
  const baseDmg = Math.max(0, atk + might + terrainBonus + skill + tri * r.triangle.damage - Math.max(0, def + foeTile.defBonus - swimDef));
  const effective = w.effectiveAgainst?.some((e) =>
    e === "fortification" ? foeTile.tags.includes("fortification") : e === "cavalry" ? foe.unit.moveType === "cavalry" : e === "beast" ? foe.unit.archetypes.includes("beast") : e === "shield" ? !!foe.unit.shield : foe.unit.moveType === "boat-heavy",
  ) ?? false;
  const shielded = !!foe.unit.shield && (w.type === "bow" || w.type === "crossbow" || w.type === "firearm");
  const special = effective ? r.effectiveMult : 1;
  // Thú hoang không có Sĩ khí: tính như mức giữa.
  const myMorale = mySide ? ctx.morale[mySide] : set.rules.morale.start;
  const mySup = ctx.support?.(me.unit, me.pos);
  const foeSup = ctx.support?.(foe.unit, foe.pos);
  const reduced = (ctx.reduction?.(me.unit, foe.unit, foe.pos) ?? 0) + (foeSup?.reduce ?? 0);
  const raw = Math.max(0, Math.round(baseDmg * moraleMult(set, myMorale) * special) - reduced);
  const damage = shielded ? Math.floor((raw * (100 - (r.shield?.rangedReduction ?? 50))) / 100) : raw;

  // Cung/nỏ bị áp sát ở ô hẹp (rừng, đầm): −Hit và không phản đòn.
  const rangedCornered =
    (w.type === "bow" || w.type === "crossbow") && dist === 1 && r.rangedPenalty.narrowTerrainTags.some((t) => myTile.tags.includes(t));

  const lowMorale = moraleTier(set, myMorale) === "low";
  const avoid = foe.unit.stats.spd * r.hit.avoidSpdMult + foe.unit.stats.lck + foeTile.avoid + (foeSup?.avoid ?? 0) - (foeSwim ? (r.naval?.swimAvoid ?? 0) : 0);
  const hitRaw =
    baseHitW +
    me.unit.stats.dex * r.hit.dexMult +
    tri * r.triangle.hit +
    (mySup?.hit ?? 0) -
    avoid -
    (rangedCornered ? r.rangedPenalty.hit : 0) -
    (lowMorale ? r.morale.lowHitPenalty : 0);
  const hit = clamp(hitRaw, r.hit.min, r.hit.max);
  const crit = broken ? 0 : clamp(w.crit + (mySup?.crit ?? 0) - foe.unit.stats.lck, 0, 100);

  const heavyTerrain = myTile.tags.includes("heavy-terrain");
  const followUp = me.unit.stats.spd - foe.unit.stats.spd >= r.followUpSpdGap && !heavyTerrain && !lowMorale;
  const canStrike = inReach;

  return { canStrike, damage, hit, crit, strikes: canStrike ? (followUp ? 2 : 1) : 0, triangle: tri, broken, effective, shielded };
}

export interface Forecast {
  attacker: StrikeStats;
  defender: StrikeStats;
}

/** Dự báo giao tranh khi `attacker` đứng ở `from` đánh `defender`. Defender phản đòn chỉ khi trong tầm. */
export function forecast(ctx: CombatContext, attacker: UnitState, from: Pos, defender: UnitState): Forecast {
  const a: Side = { unit: attacker, pos: from };
  const d: Side = { unit: defender, pos: defender.pos };
  const atk = strikeStats(ctx, a, d, attacker.durability, true);
  const def = strikeStats(ctx, d, a);
  // Cung/nỏ ở ô hẹp bị áp sát thì không phản đòn; công trình bị động không bao giờ phản đòn.
  const dTile = terrainAt(ctx.grid, ctx.set, defender.pos[0], defender.pos[1]);
  const isRanged = defender.weapon.type === "bow" || defender.weapon.type === "crossbow";
  const cornered = isRanged && manhattan(from, defender.pos) === 1 && ctx.set.rules.rangedPenalty.narrowTerrainTags.some((t) => dTile.tags.includes(t));
  // Người dưới nước chỉ lo giữ mình, không đánh trả.
  const swimming = swimmingIn(defender, dTile);
  if (cornered || swimming || defender.passive || ctx.noCounter?.(attacker, from, defender)) return { attacker: atk, defender: { ...def, canStrike: false, strikes: 0 } };
  return { attacker: atk, defender: def };
}

export interface Strike {
  by: "attacker" | "defender";
  hit: boolean;
  crit: boolean;
  damage: number;
}

export interface CombatResult {
  strikes: Strike[];
  attackerHp: number;
  defenderHp: number;
  attackerDurability: number;
  defenderDurability: number;
}

/**
 * Giải quyết một giao tranh. Thứ tự đòn: A, D (phản), rồi Follow-up của bên đủ nhanh.
 * Mỗi đòn tính lại chỉ số theo Độ bền hiện tại, nên vũ khí gãy giữa trận thì đòn sau yếu đi.
 */
export function resolveCombat(ctx: CombatContext, attacker: UnitState, from: Pos, defender: UnitState, rng: Rng): CombatResult {
  const a: Side = { unit: attacker, pos: from };
  const d: Side = { unit: defender, pos: defender.pos };
  const fc = forecast(ctx, attacker, from, defender);

  let aHp = attacker.hp;
  let dHp = defender.hp;
  let aDur = attacker.durability;
  let dDur = defender.durability;
  const strikes: Strike[] = [];

  const order: ("attacker" | "defender")[] = [];
  if (fc.attacker.strikes > 0) order.push("attacker");
  if (fc.defender.strikes > 0) order.push("defender");
  if (fc.attacker.strikes > 1) order.push("attacker");
  else if (fc.defender.strikes > 1) order.push("defender");

  for (const who of order) {
    if (aHp <= 0 || dHp <= 0) break;
    const meSide = who === "attacker" ? a : d;
    const foeSide = who === "attacker" ? d : a;
    const dur = who === "attacker" ? aDur : dDur;
    const s = strikeStats(ctx, meSide, foeSide, dur, who === "attacker");
    const cost = meSide.unit.weapon.durabilityCostPerUse;
    const hit = rng.roll(s.hit);
    const crit = hit && rng.roll(s.crit);
    const dmg = hit ? (crit ? s.damage * ctx.set.rules.crit.mult : s.damage) : 0;
    if (who === "attacker") {
      dHp = Math.max(0, dHp - dmg);
      aDur = Math.max(0, aDur - cost);
    } else {
      aHp = Math.max(0, aHp - dmg);
      dDur = Math.max(0, dDur - cost);
    }
    strikes.push({ by: who, hit, crit, damage: dmg });
  }

  return { strikes, attackerHp: aHp, defenderHp: dHp, attackerDurability: aDur, defenderDurability: dDur };
}
