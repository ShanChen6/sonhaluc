"use client";

// Màn trận: giữ BattleState, chuyển thao tác người chơi thành Command (ui-ux.md mục 2), chạy lượt địch
// bằng AI từng bước để người chơi theo kịp. Bàn cờ PixiJS chỉ vẽ; HUD và menu là React.

import { Button } from "@/components/ui";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { nextAllyCommand, nextEnemyCommand } from "@/core/ai/ai";
import { forecast, moraleTier, type Forecast } from "@/core/combat/combat";
import { manhattan, posKey, terrainAt, unKey, type Pos } from "@/core/grid/grid";
import { attackTiles, inRange, reachable } from "@/core/grid/pathfinding";
import { turnsUntilChange } from "@/core/environment/tide";
import { evaluate, type Objective, type Objectives } from "@/core/objectives/objectives";
import {
  alive,
  applyCommand,
  boardOf,
  combatContext,
  hiddenFrom,
  skillTargets,
  visibleEnemies,
  visionOf,
  boatsFor,
  dropTiles,
  grappleTargets,
  sabotageTargets,
  passengersOf,
  visitAt,
  windAt,
  type BattleEvent,
  type BattleSetup,
  type BattleState,
  type Command,
  type SkillAction,
  type Wind,
} from "@/core/turn/battle";
import { isShielded, SKILL } from "@/core/skills/skills";
import type { BagSlot, UnitState } from "@/core/types";
import { STAT_LABEL } from "@/components/labels";
import { PROMOTION_ITEMS, type PromotionItem } from "@/core/progress/classes";
import { shortName, type BoardLayout, type StageView } from "@/app/game/stage/BattleStage";
import Dialogue from "@/components/story/Dialogue";
import type { StoryScene } from "@/data/schema";

const BattleStage = dynamic(() => import("@/app/game/stage/BattleStage"), {
  ssr: false,
  loading: () => <div className="flex h-full items-center justify-center text-muted">Đang trải bàn cờ…</div>,
});

type Mode =
  | { k: "idle" }
  | { k: "selected"; id: string }
  /** Menu hành động ở ô `to` (ô đã chọn đi tới; chưa chốt, trừ khi đơn vị đã `moved`). */
  | { k: "menu"; id: string; to: Pos }
  /** Chọn mục tiêu: con trỏ trên mục tiêu thì hiện dự báo, chạm lần nữa (hoặc Enter) là đánh. */
  | { k: "target"; id: string; to: Pos }
  | { k: "skill"; id: string; to: Pos; skill: SkillAction }
  | { k: "items"; id: string; to: Pos }
  | { k: "equip"; id: string; to: Pos }
  | { k: "partner"; id: string; to: Pos }
  | { k: "trade"; id: string; to: Pos; withId: string }
  | { k: "info"; id: string; to: Pos }
  /** Thuyền thả người đang chở: chọn ô kề (tô xanh). */
  | { k: "drop"; id: string; to: Pos; passengerId: string }
  /** Menu bàn cờ (Enter ở ô trống): kết thúc lượt, vùng nguy hiểm. */
  | { k: "map" };

/** Một dòng trong menu hành động (bấm chuột hoặc mũi tên lên/xuống + Enter). */
interface MenuEntry {
  key: string;
  label: string;
  act: () => void;
}

const SKILL_BUTTON: Record<SkillAction, { label: string; hint: string }> = {
  recruit: { label: "Chiêu dụ", hint: "Chạm vào một đơn vị địch đứng kề có viền đỏ để chiêu dụ về phe ta." },
  fire: { label: "Hỏa công", hint: "Chạm vào một thuyền địch có viền đỏ để bắn tên lửa; lửa lan sang thuyền đứng xuôi chiều gió." },
  talk: { label: "Đối thoại", hint: "Chạm vào người đứng kề có viền đỏ để nói chuyện, chiêu hàng về phe ta." },
  heal: { label: "An Dân", hint: "Chạm vào một đồng minh bị thương đứng kề có viền đỏ để hồi HP." },
};
const WIND_LABEL: Record<Wind, string> = { n: "bắc", s: "nam", e: "đông", w: "tây" };

export interface BattleResult {
  outcome: "victory" | "defeat";
  turns: number;
  /** id các nhiệm vụ đã đạt (chỉ tính khi thắng). */
  achieved: string[];
  /** Trạng thái cuối trận, để chốt EXP và Support. */
  state: BattleState;
}

interface Props {
  setup: BattleSetup;
  /** Trạng thái đầu trận. `fresh` = "Đánh lại": bỏ trận dở đã mở lại, vào lần mới. */
  initial: (fresh?: boolean) => BattleState;
  /** Trận mở lại từ trận đang dở: cảnh giữa trận đã xem thì không hiện lại. */
  resumed?: boolean;
  /** Gọi mỗi khi trạng thái trận đổi (để lưu trận đang dở). */
  onProgress?: (s: BattleState) => void;
  title: string;
  objectives?: Objectives;
  /** Mẹo hiện ở đầu trận. */
  hints?: string[];
  /** Có thì màn kết quả hiện nút "Tiếp tục". */
  onFinish?: (r: BattleResult) => void;
  onExit?: () => void;
  /** Tra cảnh hội thoại giữa trận theo id (sự kiện kịch bản). */
  sceneOf?: (id: string) => StoryScene | undefined;
}

const TIER_LABEL: Record<Exclude<keyof Objectives, "primary">, string> = {
  secondary: "Phụ",
  character: "Nhân vật",
  mastery: "Tinh thông",
};

function objectiveList(o: Objectives): { tier: string; obj: Objective }[] {
  return [
    { tier: "Chính", obj: o.primary },
    ...(["secondary", "character", "mastery"] as const).flatMap((t) => o[t].map((obj) => ({ tier: TIER_LABEL[t], obj }))),
  ];
}

const SPEEDS = [
  { label: "×1", ms: 450 },
  { label: "×2", ms: 200 },
  { label: "×4", ms: 60 },
] as const;

function describe(e: BattleEvent, s: BattleState): string | null {
  const name = (id: string) => s.units.find((u) => u.id === id)?.name ?? id;
  switch (e.type) {
    case "turn-start":
      return `Lượt ${e.turn} · ${e.faction === "player" ? "Phe ta" : "Phe địch"}`;
    case "combat": {
      const parts = e.result.strikes.map((st) => {
        const who = name(st.by === "attacker" ? e.attackerId : e.defenderId);
        return st.hit ? `${who} ${st.crit ? "chí mạng" : "trúng"} ${st.damage}` : `${who} trượt`;
      });
      return `${name(e.attackerId)} đánh ${name(e.defenderId)}: ${parts.join(", ")}`;
    }
    case "defeated":
      return e.how === "retreated"
        ? `${name(e.unitId)} rút lui khỏi trận`
        : e.how === "captured"
          ? `${name(e.unitId)} bị bắt sống`
          : e.how === "surrendered"
            ? `${name(e.unitId)} chịu hàng`
            : `${name(e.unitId)} gục`;
    case "fire":
      return `${name(e.unitId)} bắn tên lửa: ${e.burned.map(name).join(", ")} bốc cháy (gió ${WIND_LABEL[e.wind]})`;
    case "escaped":
      return `${name(e.unitId)} đã thoát khỏi bản đồ`;
    case "notice":
      return e.text;
    case "switch":
      return `${e.unitIds.map(name).join(", ")} ${e.faction === "player" ? "về phe ta" : e.faction === "wild" ? "thành thú hoang" : "theo phe địch"}`;
    case "supply":
      return e.starved ? `Hết Lương thảo: toàn quân suy yếu` : `Lương thảo −${e.cost} (còn ${e.remaining})`;
    case "heal":
      return `${name(e.unitId)} hồi ${e.amount} HP`;
    case "tide":
      return e.tide === "low" ? "Nước rút: bãi cọc lộ ra" : "Nước lên: cọc chìm dưới mặt sông";
    case "trapped":
      return `${name(e.unitId)} mắc cọc, mất ${e.damage} HP`;
    case "skill":
      switch (e.skill) {
        case SKILL.hieuLenh:
          return `${name(e.unitId)} phát Hiệu lệnh Bạch Đằng: sĩ khí +5`;
        case SKILL.quayGiao:
          return `${name(e.unitId)} dùng Quay giáo Từ Liêm`;
        case SKILL.anDan:
          return `${name(e.unitId)} dùng An Dân`;
        case SKILL.vanThang:
          return `${name(e.unitId)} thêm một trận thắng: sĩ khí tăng`;
        case SKILL.truCot:
          return `${name(e.unitId)} giữ vững hàng ngũ: sĩ khí tăng`;
        case SKILL.nghiaPhu:
          return `${name(e.unitId)} vỗ về quân sĩ: sĩ khí tăng`;
        default:
          return `${name(e.unitId)} dùng kỹ năng`;
      }
    case "reinforce": {
      const mine = s.units.find((u) => u.id === e.unitIds[0])?.faction === "player";
      return mine ? `Quân ta thêm ${e.unitIds.length} đơn vị: ${e.unitIds.map(name).join(", ")}` : `Viện binh địch kéo tới (${e.unitIds.length} đơn vị)`;
    }
    case "item": {
      const l = e.loot;
      const what = !l ? "" : l.supply ? `Lương thảo +${l.supply}` : l.money ? `${l.money} quan` : l.materials ? `${l.materials} vật liệu rèn` : l.promo ? (PROMOTION_ITEMS[l.promo as PromotionItem] ?? l.promo) : (e.lootName ?? "một món đồ");
      return `${name(e.unitId)} nhặt được ${e.name ?? "vật phẩm"}${l ? `: ${what}${e.stored ? " (về kho chung khi thắng trận)" : l.item || l.weapon ? " (vào túi)" : ""}` : ""}`;
    }
    case "board":
      return `${name(e.unitId)} lên thuyền ${name(e.boatId)}`;
    case "drop":
      return `${name(e.boatId)} thả ${name(e.unitId)} lên bờ`;
    case "overboard":
      return e.at ? `Thuyền chìm: ${name(e.unitId)} rơi xuống nước` : `Thuyền chìm: ${name(e.unitId)} gục`;
    case "grapple":
      return `${name(e.boatId)} áp mạn ${name(e.targetId)}: ${name(e.unitId)} nhảy sang đánh`;
    case "seized":
      return `${name(e.by)} cướp được ${name(e.unitId)}: thuyền sang phe ta`;
    case "sabotage":
      return `${name(e.unitId)} đục ${name(e.targetId)}: thuyền mất ${e.damage} HP`;
    case "visit": {
      const l = e.loot;
      const what = !l ? "không có gì" : l.supply ? `Lương thảo +${l.supply}` : l.money ? `${l.money} quan` : l.materials ? `${l.materials} vật liệu rèn` : l.promo ? (PROMOTION_ITEMS[l.promo as PromotionItem] ?? l.promo) : (e.name ?? "một món đồ");
      return `${name(e.unitId)} ${e.label.charAt(0).toLowerCase()}${e.label.slice(1)}: ${l ? "nhận " : ""}${what}${e.stored ? " (về kho chung khi thắng trận)" : l && (l.item || l.weapon) ? " (vào túi)" : ""}`;
    }
    case "use-item":
      return `${name(e.unitId)} dùng ${e.name}${e.amount ? ` (+${e.amount})` : ""}`;
    case "swap":
      return `${name(e.unitId)} đổi vũ khí`;
    case "exp": {
      const ups = e.levelUps.map((g) => {
        const parts = Object.entries(g).map(([k, v]) => `${STAT_LABEL[k as keyof typeof STAT_LABEL]} +${v}`);
        return parts.length ? parts.join(", ") : "không tăng chỉ số";
      });
      const lv = s.units.find((u) => u.id === e.unitId)?.level ?? 1;
      return `${name(e.unitId)} +${e.amount} EXP${e.from ? ` (phụ, từ ${name(e.from)})` : ""}${ups.length ? ` · lên cấp ${lv} (${ups.join("; ")})` : ""}`;
    }
    case "outcome":
      return e.outcome === "victory" ? "Thắng trận" : e.outcome === "defeat" ? "Thua trận" : null;
    default:
      return null;
  }
}

export default function BattleScreen({ setup, initial, resumed, onProgress, title, objectives, hints, onFinish, onExit, sceneOf }: Props) {
  const [state, setState] = useState<BattleState>(initial);
  /** Số cảnh giữa trận đã xem; cảnh mới (state.scenes dài hơn) hiện đè lên bàn cờ và tạm dừng lượt địch. */
  const [seenScenes, setSeenScenes] = useState(() => (resumed ? state.scenes.length : 0));
  const pendingScene = sceneOf && seenScenes < state.scenes.length ? sceneOf(state.scenes[seenScenes]!) : undefined;
  const [mode, setMode] = useState<Mode>({ k: "idle" });
  // Con trỏ ô (chuột lướt qua hoặc phím mũi tên). Mở trận đặt ở chủ tướng để bàn cờ cuộn tới đó.
  const [inspect, setInspect] = useState<Pos | null>(() => {
    const s0 = state;
    const lead = s0.units.find((u) => u.faction === "player" && u.isProtected) ?? s0.units.find((u) => u.faction === "player");
    return lead ? [lead.pos[0], lead.pos[1]] : null;
  });
  const [menuSel, setMenuSel] = useState({ key: "", i: 0 });
  const [showDanger, setShowDanger] = useState(false);
  const [board, setBoard] = useState<BoardLayout | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [speed, setSpeed] = useState(0);
  const [log, setLog] = useState<string[]>(() => [resumed ? `Lượt ${state.turn} · Mở lại trận đang dở` : "Lượt 1 · Phe ta", ...(hints ?? []).map((h) => `Mẹo: ${h}`)]);
  const [confirmEnd, setConfirmEnd] = useState(false);
  /** Người chơi đã bấm kết thúc lượt: NPC tự hành phe ta đang đi, xong thì sang lượt địch. */
  const [alliesMoving, setAlliesMoving] = useState(false);

  useEffect(() => onProgress?.(state), [state, onProgress]);

  const ctx = useMemo(() => combatContext(setup, state), [setup, state]);
  const grid = useMemo(() => boardOf(setup, state), [setup, state]);
  // Trận đêm: quân địch ngoài tầm nhìn bị ẩn khỏi bàn cờ và không chọn được.
  const seen = useMemo(() => visibleEnemies(setup, state), [setup, state]);
  const shown = useCallback((u: UnitState) => u.faction === "player" || !seen || seen.has(u.id), [seen]);
  const unitAt = useCallback((p: Pos) => alive(state).find((u) => u.pos[0] === p[0] && u.pos[1] === p[1] && shown(u)), [state, shown]);

  const run = useCallback(
    (cmd: Command) => {
      const { state: next, events } = applyCommand(setup, state, cmd);
      const lines = events.map((e) => describe(e, next)).filter((x): x is string => !!x);
      setState(next);
      if (lines.length) setLog((l) => [...lines.reverse(), ...l].slice(0, 30));
    },
    [setup, state],
  );

  // Lượt địch: AI ra từng lệnh một, cách nhau theo tốc độ đã chọn.
  useEffect(() => {
    if (state.phase !== "enemy" || state.outcome !== "ongoing" || pendingScene) return;
    const t = setTimeout(() => run(nextEnemyCommand(setup, state)), SPEEDS[speed]!.ms);
    return () => clearTimeout(t);
  }, [state, setup, run, speed, pendingScene]);

  // Cuối lượt ta: NPC tự hành (viện binh đồng minh) đi từng bước, rồi mới kết thúc lượt.
  useEffect(() => {
    if (!alliesMoving || pendingScene) return;
    const t = setTimeout(() => {
      if (state.phase !== "player" || state.outcome !== "ongoing") return setAlliesMoving(false);
      const cmd = nextAllyCommand(setup, state);
      if (cmd.type === "end-turn") setAlliesMoving(false);
      run(cmd);
    }, SPEEDS[speed]!.ms);
    return () => clearTimeout(t);
  }, [alliesMoving, state, setup, run, speed, pendingScene]);

  const selected = mode.k === "idle" || mode.k === "map" ? undefined : state.units.find((u) => u.id === mode.id);
  const reach = useMemo(
    () => (selected && mode.k === "selected" && !selected.moved ? reachable(grid, setup.set, state.units, selected) : undefined),
    [selected, mode.k, grid, setup.set, state.units],
  );
  const standPos: Pos | undefined = "to" in mode ? mode.to : undefined;
  const skillMode = mode.k === "skill" ? mode.skill : undefined;

  const targetsFrom = useCallback(
    (u: UnitState, from: Pos) =>
      alive(state).filter((e) => e.faction !== u.faction && shown(e) && inRange(from, e.pos, u.weapon.range) && !isShielded(state.units, e) && !hiddenFrom(setup, state, from, e)),
    [setup, state, shown],
  );
  /** Đồng đội chủ chốt đứng kề `from` để trao đổi đồ (NPC không có túi). */
  const partnersFrom = useCallback(
    (u: UnitState, from: Pos) => (u.transient ? [] : alive(state, "player").filter((o) => o.id !== u.id && !o.transient && !o.structure && manhattan(from, o.pos) === 1)),
    [state],
  );

  const inspectUnit = inspect ? unitAt(inspect) : undefined;
  const enemyReach = useMemo(() => {
    if (!inspectUnit || inspectUnit.faction === "player" || selected) return undefined;
    const r = reachable(grid, setup.set, state.units, inspectUnit);
    const at = attackTiles(grid, r, inspectUnit.weapon.range);
    return { move: new Set(r.cost.keys()), attack: at };
  }, [inspectUnit, selected, grid, setup.set, state.units]);

  const danger = useMemo(() => {
    if (!showDanger) return undefined;
    const out = new Set<number>();
    for (const e of alive(state).filter((x) => x.faction !== "player" && shown(x))) {
      const r = reachable(grid, setup.set, state.units, e);
      // Thú hoang chỉ đánh ai đứng trong lãnh thổ của nó.
      const home = e.territory ? new Set(e.territory.map(posKey)) : undefined;
      for (const k of attackTiles(grid, r, e.weapon.range)) if (!home || home.has(k)) out.add(k);
    }
    return out;
  }, [showDanger, grid, setup.set, state, shown]);

  const view: StageView = useMemo(() => {
    const items = (setup.items ?? []).filter((it) => !state.taken.includes(it.id)).map((it) => it.at);
    const visited = state.visited.map(unKey);
    // Người ngồi thuyền không vẽ; thuyền có người chở ghi thêm số người.
    const onBoard = (u: UnitState) => state.units.filter((p) => p.aboard === u.id && p.hp > 0).length;
    const units = state.units.filter((u) => !u.aboard && shown(u)).map((u) => (onBoard(u) ? { ...u, label: `${u.label ?? shortName(u.name)}+${onBoard(u)}` } : u));
    const v: StageView = { grid, units, dangerTiles: danger, cursor: inspect ?? undefined, phase: state.phase, items, visited };
    const vision = visionOf(setup, state);
    if (vision !== undefined) {
      const eyes = alive(state, "player");
      const fog = new Set<number>();
      for (let y = 0; y < grid.height; y++) for (let x = 0; x < grid.width; x++) if (!eyes.some((p) => Math.abs(p.pos[0] - x) + Math.abs(p.pos[1] - y) <= vision)) fog.add(posKey([x, y]));
      v.fogTiles = fog;
    }
    if (selected && reach) {
      v.selectedId = selected.id;
      v.moveTiles = new Set(reach.cost.keys());
      const at = attackTiles(grid, reach, selected.weapon.range);
      for (const k of v.moveTiles) at.delete(k);
      v.attackTiles = at;
      v.targetIds = new Set(targetsFrom(selected, selected.pos).map((t) => t.id));
    } else if (selected && standPos) {
      v.selectedId = selected.id;
      v.previewPos = standPos;
      if (skillMode) v.targetIds = new Set(skillTargets(setup, state, selected, standPos, skillMode).map((t) => t.id));
      else if (mode.k === "target") v.targetIds = new Set(targetsFrom(selected, standPos).map((t) => t.id));
      else if (mode.k === "partner" || mode.k === "trade") v.targetIds = new Set(partnersFrom(selected, standPos).map((t) => t.id));
      else if (mode.k === "drop") {
        const p = state.units.find((u) => u.id === mode.passengerId);
        if (p) v.moveTiles = new Set(dropTiles(setup, state, selected, standPos, p).map(posKey));
      }
    } else if (enemyReach) {
      v.moveTiles = undefined;
      v.attackTiles = new Set([...enemyReach.attack, ...enemyReach.move]);
    }
    return v;
  }, [grid, setup, state, danger, inspect, selected, reach, standPos, mode, skillMode, targetsFrom, partnersFrom, enemyReach, shown]);

  /** Mục tiêu dưới con trỏ khi đang chọn mục tiêu đánh. */
  const previewTarget = mode.k === "target" && selected && inspectUnit && targetsFrom(selected, mode.to).some((t) => t.id === inspectUnit.id) ? inspectUnit : undefined;
  const fc: Forecast | undefined = useMemo(
    () => (mode.k === "target" && selected && previewTarget ? forecast(ctx, selected, mode.to, previewTarget) : undefined),
    [mode, selected, previewTarget, ctx],
  );

  const playerTurn = state.phase === "player" && state.outcome === "ongoing" && !alliesMoving;

  /** Chạy lệnh; lệnh sai luật thì ghi lý do vào nhật ký thay vì làm hỏng màn. */
  const tryRun = useCallback(
    (cmd: Command): boolean => {
      try {
        run(cmd);
        return true;
      } catch (e) {
        setLog((l) => [(e as Error).message, ...l].slice(0, 30));
        return false;
      }
    },
    [run],
  );

  const onTile = useCallback(
    (x: number, y: number) => {
      const p: Pos = [x, y];
      const prev = inspect;
      setInspect(p);
      setConfirmEnd(false);
      if (!playerTurn) return;
      const who = unitAt(p);
      const freshOwn = who && who.faction === "player" && !who.acted && !who.auto ? who : undefined;
      const pick = (u: UnitState): Mode => (u.moved ? { k: "menu", id: u.id, to: u.pos } : { k: "selected", id: u.id });

      if (mode.k === "idle" || mode.k === "map") {
        if (freshOwn) setMode(pick(freshOwn));
        else if (mode.k === "map") setMode({ k: "idle" });
        return;
      }
      const me = state.units.find((u) => u.id === mode.id)!;

      if (mode.k === "selected") {
        // Chạm lại chính mình: ra lệnh tại chỗ. Chạm ô xanh: đi tới đó, menu hành động hiện ngay.
        if (p[0] === me.pos[0] && p[1] === me.pos[1]) return setMode({ k: "menu", id: me.id, to: p });
        const r = reachable(grid, setup.set, state.units, me);
        if (r.cost.has(posKey(p))) return setMode({ k: "menu", id: me.id, to: p });
        if (who && who.faction !== "player") {
          // Chạm thẳng vào địch: chọn ô đứng gần nhất đánh tới được, hiện dự báo; chạm lần nữa là đánh.
          const stands = [...r.cost.entries()].filter(([k]) => inRange(unKey(k), who.pos, me.weapon.range)).sort((a, b) => a[1] - b[1] || a[0] - b[0]);
          const best = stands[0];
          if (best) return setMode({ k: "target", id: me.id, to: unKey(best[0]) });
        }
        if (freshOwn) return setMode(pick(freshOwn));
        return setMode({ k: "idle" });
      }

      const to = mode.to;
      if (mode.k === "target") {
        const t = who && targetsFrom(me, to).find((e) => e.id === who.id);
        if (!t) return setMode({ k: "menu", id: me.id, to });
        // Con trỏ đã ở trên mục tiêu (rê chuột, phím mũi tên, hoặc chạm lần trước): đánh luôn.
        if (prev && prev[0] === p[0] && prev[1] === p[1] && tryRun({ type: "act", unitId: me.id, to, action: { kind: "attack", targetId: t.id } })) setMode({ k: "idle" });
        return;
      }
      if (mode.k === "skill") {
        if (who && skillTargets(setup, state, me, to, mode.skill).some((t) => t.id === who.id)) {
          if (tryRun({ type: "act", unitId: me.id, to, action: { kind: "skill", skill: mode.skill, targetId: who.id } })) setMode({ k: "idle" });
          return;
        }
        return setMode({ k: "menu", id: me.id, to });
      }
      if (mode.k === "partner") {
        if (who && partnersFrom(me, to).some((o) => o.id === who.id)) return setMode({ k: "trade", id: me.id, to, withId: who.id });
        return setMode({ k: "menu", id: me.id, to });
      }
      if (mode.k === "trade") return;
      if (mode.k === "drop") {
        const pas = state.units.find((u) => u.id === mode.passengerId);
        if (pas && dropTiles(setup, state, me, to, pas).some((t) => t[0] === p[0] && t[1] === p[1])) {
          if (tryRun({ type: "act", unitId: me.id, to, action: { kind: "drop", passengerId: pas.id, at: p } })) setMode({ k: "idle" });
          return;
        }
        return setMode({ k: "menu", id: me.id, to });
      }
      // Menu đang mở, chưa chốt chỗ đứng: chạm ô xanh khác để đổi ô đi tới.
      if (!me.moved && reachable(grid, setup.set, state.units, me).cost.has(posKey(p))) setMode({ k: "menu", id: me.id, to: p });
    },
    [playerTurn, unitAt, mode, state, grid, setup, inspect, targetsFrom, partnersFrom, tryRun],
  );

  /** Lùi một bước: menu con → menu hành động → bỏ ô đã chọn (quay lại, khi chưa chốt chỗ đứng) → bỏ chọn. */
  const back = useCallback(() => {
    setMode((m) => {
      switch (m.k) {
        case "target":
        case "skill":
        case "items":
        case "equip":
        case "partner":
        case "trade":
        case "info":
        case "drop":
          return { k: "menu", id: m.id, to: m.to };
        case "menu":
          return state.units.find((u) => u.id === m.id)?.moved ? { k: "idle" } : { k: "selected", id: m.id };
        default:
          return { k: "idle" };
      }
    });
  }, [state.units]);

  const pendingCount = alive(state, "player").filter((u) => !u.acted && !u.auto && !u.structure && !u.passive).length;

  // Menu đang mở và các dòng của nó.
  const entries: MenuEntry[] | undefined = (() => {
    if (mode.k === "map") {
      return [
        {
          key: "end",
          label: pendingCount ? `Kết thúc lượt (còn ${pendingCount} quân chưa đi)` : "Kết thúc lượt",
          act: () => {
            setMode({ k: "idle" });
            setAlliesMoving(true);
          },
        },
        { key: "danger", label: `Vùng nguy hiểm: ${showDanger ? "tắt đi" : "bật lên"} (D)`, act: () => setShowDanger((d) => !d) },
        { key: "speed", label: `Tốc độ địch: ${SPEEDS[speed]!.label} (S)`, act: () => setSpeed((v) => (v + 1) % SPEEDS.length) },
        ...(onExit ? [{ key: "exit", label: "Rời trận", act: onExit }] : []),
        { key: "close", label: "Đóng", act: () => setMode({ k: "idle" }) },
      ];
    }
    if (!selected || !("to" in mode)) return undefined;
    const to = mode.to;
    const toMenu = () => setMode({ k: "menu", id: selected.id, to });
    const backRow: MenuEntry = { key: "back", label: "Trở lại", act: toMenu };
    const bag = selected.bag ?? [];
    switch (mode.k) {
      case "menu": {
        const out: MenuEntry[] = [];
        const foes = targetsFrom(selected, to);
        if (foes.length)
          out.push({
            key: "attack",
            label: "Đánh",
            act: () => {
              setInspect([foes[0]!.pos[0], foes[0]!.pos[1]]);
              setMode({ k: "target", id: selected.id, to });
            },
          });
        for (const k of ["talk", "heal", "recruit", "fire"] as const) {
          if (skillTargets(setup, state, selected, to, k).length) out.push({ key: `skill-${k}`, label: SKILL_BUTTON[k].label, act: () => setMode({ k: "skill", id: selected.id, to, skill: k }) });
        }
        const spot = visitAt(setup, state, to);
        if (spot)
          out.push({
            key: "visit",
            label: spot.label,
            act: () => void tryRun({ type: "free", unitId: selected.id, to, action: { kind: "visit" } }),
          });
        for (const b of boatsFor(setup, state, selected, to))
          out.push({
            key: `board-${b.id}`,
            label: `Lên thuyền: ${b.name}`,
            act: () => {
              if (tryRun({ type: "act", unitId: selected.id, to, action: { kind: "board", boatId: b.id } })) setMode({ k: "idle" });
            },
          });
        for (const pas of passengersOf(state, selected))
          if (dropTiles(setup, state, selected, to, pas).length) out.push({ key: `drop-${pas.id}`, label: `Thả ${pas.name} lên bờ`, act: () => setMode({ k: "drop", id: selected.id, to, passengerId: pas.id }) });
        for (const t of grappleTargets(setup, state, selected, to))
          out.push({
            key: `grapple-${t.id}`,
            label: `Áp mạn: ${t.name}`,
            act: () => {
              if (tryRun({ type: "act", unitId: selected.id, to, action: { kind: "grapple", targetId: t.id } })) setMode({ k: "idle" });
            },
          });
        for (const t of sabotageTargets(setup, state, selected, to))
          out.push({
            key: `sabotage-${t.id}`,
            label: `Đục thuyền: ${t.name}`,
            act: () => {
              if (tryRun({ type: "act", unitId: selected.id, to, action: { kind: "sabotage", targetId: t.id } })) setMode({ k: "idle" });
            },
          });
        if (bag.some((b) => b.kind === "item")) out.push({ key: "items", label: "Dùng đồ", act: () => setMode({ k: "items", id: selected.id, to }) });
        if (bag.some((b) => b.kind === "weapon")) out.push({ key: "equip", label: "Trang bị", act: () => setMode({ k: "equip", id: selected.id, to }) });
        const mates = partnersFrom(selected, to);
        if (mates.length)
          out.push({ key: "trade", label: "Trao đổi", act: () => setMode(mates.length === 1 ? { k: "trade", id: selected.id, to, withId: mates[0]!.id } : { k: "partner", id: selected.id, to }) });
        out.push({ key: "info", label: "Thông tin", act: () => setMode({ k: "info", id: selected.id, to }) });
        out.push({
          key: "wait",
          label: "Chờ",
          act: () => {
            if (tryRun({ type: "act", unitId: selected.id, to, action: { kind: "wait" } })) setMode({ k: "idle" });
          },
        });
        if (!selected.moved) out.push({ key: "undo", label: "↩ Quay lại", act: back });
        return out;
      }
      case "items":
        return [
          ...bag.flatMap((b, index) =>
            b.kind === "item"
              ? [{ key: `item-${index}`, label: `${b.item.name} (${b.uses})`, act: () => tryRun({ type: "free", unitId: selected.id, to, action: { kind: "item", index } }) && toMenu() }]
              : [],
          ),
          backRow,
        ];
      case "equip":
        return [
          ...bag.flatMap((b, index) =>
            b.kind === "weapon"
              ? [{ key: `weapon-${index}`, label: `Cầm ${b.weapon.name} (bền ${b.durability})`, act: () => tryRun({ type: "swap", unitId: selected.id, index }) && toMenu() }]
              : [],
          ),
          backRow,
        ];
      case "trade": {
        const mate = state.units.find((u) => u.id === mode.withId)!;
        const name = (b: BagSlot) => (b.kind === "weapon" ? `${b.weapon.name} (bền ${b.durability})` : `${b.item.name} (${b.uses})`);
        return [
          ...bag.map((b, give) => ({ key: `give-${give}`, label: `Đưa ${mate.name}: ${name(b)}`, act: () => void tryRun({ type: "free", unitId: selected.id, to, action: { kind: "trade", withId: mate.id, give } }) })),
          ...(mate.bag ?? []).map((b, take) => ({ key: `take-${take}`, label: `Nhận: ${name(b)}`, act: () => void tryRun({ type: "free", unitId: selected.id, to, action: { kind: "trade", withId: mate.id, take } }) })),
          { key: "done", label: "Xong", act: toMenu },
        ];
      }
      case "target":
      case "skill":
      case "partner":
      case "info":
      case "drop":
        return [backRow];
      default:
        return undefined;
    }
  })();
  const modeKey = JSON.stringify(mode);
  const menuIndex = entries && menuSel.key === modeKey ? Math.min(menuSel.i, entries.length - 1) : 0;

  // Bàn phím: mũi tên dời con trỏ ô (hoặc dòng menu), Enter/Space chọn, Esc lùi lại.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (pendingScene || state.outcome !== "ongoing") return;
      const el = e.target as HTMLElement | null;
      if (el && ["INPUT", "SELECT", "TEXTAREA"].includes(el.tagName)) return;
      const enter = e.key === "Enter" || e.key === " ";
      const dir = ({ ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] } as Record<string, [number, number]>)[e.key];
      if (e.key === "Escape") {
        e.preventDefault();
        return back();
      }
      // Menu có dòng để chọn (trừ khi đang chọn mục tiêu trên bàn cờ): lên/xuống chọn dòng.
      const menuKeys = entries && !(mode.k === "target" || mode.k === "skill" || mode.k === "partner" || mode.k === "drop");
      if (menuKeys && (e.key === "ArrowUp" || e.key === "ArrowDown")) {
        e.preventDefault();
        const n = entries.length;
        setMenuSel({ key: modeKey, i: (menuIndex + (e.key === "ArrowUp" ? n - 1 : 1)) % n });
        return;
      }
      if (menuKeys && enter) {
        e.preventDefault();
        entries[menuIndex]?.act();
        return;
      }
      if (!e.ctrlKey && !e.metaKey && !e.altKey) {
        const k = e.key.toLowerCase();
        if (k === "d") return setShowDanger((d) => !d);
        if (k === "s") return setSpeed((v) => (v + 1) % SPEEDS.length);
        if (k === "e" && playerTurn) return setMode({ k: "map" });
        if (k === "n" && playerTurn && (mode.k === "idle" || mode.k === "selected" || mode.k === "map")) {
          // Quân kế tiếp chưa đi (Shift + N: quân trước).
          const ready = alive(state, "player").filter((u) => !u.acted && !u.auto && !u.structure && !u.passive);
          if (!ready.length) return;
          const cur = ready.findIndex((u) => u.id === selected?.id || (inspect && u.pos[0] === inspect[0] && u.pos[1] === inspect[1]));
          const step = e.shiftKey ? ready.length - 1 : 1;
          const next = ready[cur < 0 ? (e.shiftKey ? ready.length - 1 : 0) : (cur + step) % ready.length]!;
          setInspect([next.pos[0], next.pos[1]]);
          return setMode({ k: "selected", id: next.id });
        }
      }
      if (dir) {
        e.preventDefault();
        const c = inspect ?? selected?.pos ?? [0, 0];
        setInspect([Math.max(0, Math.min(grid.width - 1, c[0] + dir[0])), Math.max(0, Math.min(grid.height - 1, c[1] + dir[1]))]);
        return;
      }
      if (enter && inspect) {
        e.preventDefault();
        if (el && el.tagName === "BUTTON") el.blur();
        const who = unitAt(inspect);
        const own = who && who.faction === "player" && !who.acted && !who.auto;
        if (mode.k === "idle" && playerTurn && !own) setMode({ k: "map" });
        else onTile(inspect[0], inspect[1]);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [back, entries, menuIndex, modeKey, mode.k, inspect, selected, grid, unitAt, playerTurn, onTile, pendingScene, state]);

  const endTurn = () => {
    const pending = alive(state, "player").some((u) => !u.acted && !u.auto);
    if (pending && !confirmEnd) return setConfirmEnd(true);
    setConfirmEnd(false);
    setMode({ k: "idle" });
    setAlliesMoving(true);
  };

  const restart = () => {
    setState(initial(true));
    setAlliesMoving(false);
    setSeenScenes(0);
    setMode({ k: "idle" });
    setLog(["Lượt 1 · Phe ta"]);
  };

  const objStatus = useMemo(() => (objectives ? objectiveList(objectives).map((x) => ({ ...x, done: evaluate(state, x.obj.condition) })) : []), [objectives, state]);
  const result: BattleResult | undefined =
    state.outcome === "ongoing"
      ? undefined
      : { outcome: state.outcome, turns: state.turn, achieved: state.outcome === "victory" ? objStatus.filter((x) => x.done).map((x) => x.obj.id) : [], state };
  const seer = alive(state, "player").find((u) => u.skills?.includes(SKILL.thienVan));
  const tideInfo = setup.environment && state.tide ? { tide: state.tide, next: turnsUntilChange(setup.environment, state.turn) } : undefined;

  const info = (selected && mode.k !== "idle" ? selected : inspectUnit) ?? undefined;
  const tile = inspect ? terrainAt(grid, setup.set, inspect[0], inspect[1]) : undefined;

  return (
    <div className="flex min-h-dvh flex-col lg:h-dvh lg:flex-row">
      <section ref={sectionRef} className="relative h-[62dvh] w-full flex-none overflow-hidden lg:h-auto lg:flex-1">
        <BattleStage view={view} onTile={onTile} onHover={(x, y) => setInspect([x, y])} onLayout={setBoard} />
        {entries && (
          <div
            className="absolute z-10 flex w-60 max-w-[80%] flex-col gap-1 rounded border-2 border-son bg-giay/95 p-2 text-sm shadow-lg"
            style={menuStyle(board, mode.k === "map" ? inspect : standPos, sectionRef.current)}
            role="group"
            aria-label="Lệnh"
            data-testid="action-menu"
          >
            {mode.k === "target" && (fc && previewTarget ? <ForecastPanel fc={fc} me={selected!} foe={previewTarget} /> : <p>Chọn một địch có viền đỏ. Rê chuột hoặc dùng phím mũi tên để xem dự báo; bấm lần nữa hoặc Enter để đánh.</p>)}
            {mode.k === "skill" && <p>{SKILL_BUTTON[mode.skill].hint}</p>}
            {mode.k === "partner" && <p>Chọn đồng đội đứng kề có viền đỏ để trao đổi đồ.</p>}
            {mode.k === "drop" && <p>Chọn ô bờ tô xanh cạnh thuyền để thả quân (chuột hoặc mũi tên + Enter).</p>}
            {mode.k === "trade" && <p className="text-muted">Trao đổi không hết lượt. Bấm một món để chuyển; xong thì vẫn đánh hoặc chờ được.</p>}
            {mode.k === "info" && selected && <UnitCard u={selected} cargo={passengersOf(state, selected).map((p) => p.name)} />}
            {entries.map((en, i) => (
              <button
                key={en.key}
                type="button"
                className={`rounded px-2 py-1.5 text-left ${i === menuIndex ? "bg-son text-giay" : "hover:bg-son/15"}`}
                data-testid={`menu-${en.key}`}
                onMouseEnter={() => setMenuSel({ key: modeKey, i })}
                onClick={en.act}
              >
                {en.label}
              </button>
            ))}
          </div>
        )}
        {state.phase === "enemy" && state.outcome === "ongoing" && (
          <div className="pointer-events-none absolute top-2 left-1/2 -translate-x-1/2 rounded bg-son px-3 py-1 text-sm text-giay">Lượt địch…</div>
        )}
      </section>

      <aside className="flex flex-col gap-3 border-t border-line/30 bg-giay p-3 text-base lg:w-96 lg:overflow-y-auto lg:border-t-0 lg:border-l">
        <header className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <h1 className="flex-1 text-lg font-bold text-heading">{title}</h1>
          <span data-testid="turn" className="text-sm whitespace-nowrap">
            Lượt {state.turn} · {state.phase === "player" ? "Phe ta" : "Phe địch"}
          </span>
          {onExit && (
            <Button variant="secondary" className="text-sm whitespace-nowrap" onClick={onExit}>
              Rời trận
            </Button>
          )}
        </header>

        <dl className="grid grid-cols-3 gap-2 text-sm">
          <Meter label="Sĩ khí ta" value={state.morale.player} tier={moraleTier(setup.set, state.morale.player)} />
          <Meter label="Sĩ khí địch" value={state.morale.enemy} tier={moraleTier(setup.set, state.morale.enemy)} />
          <div className="rounded-lg border border-line/30 p-2">
            <dt className="text-muted">Lương thảo</dt>
            <dd className="font-semibold" data-testid="supply">
              {state.supply.player ?? "—"}
              {state.supplyPenalty.player > 0 && <span className="text-accent-text"> (−{state.supplyPenalty.player})</span>}
            </dd>
          </div>
        </dl>

        {setup.practice && (
          <p className="rounded-lg border border-line/30 p-2 text-sm" data-testid="practice">
            <b>Diễn tập:</b> binh khí gỗ, không mất Độ bền; đơn vị về 0 HP chỉ rời sân tập.
          </p>
        )}
        {windAt(setup, state) && (
          <p className="rounded-lg border border-line/30 p-2 text-sm" data-testid="wind">
            <b>Gió {WIND_LABEL[windAt(setup, state)!]}</b>: lửa hỏa công lan sang thuyền đứng ngay phía {WIND_LABEL[windAt(setup, state)!]} của thuyền đang cháy.
            {seer && (
              <span data-testid="wind-forecast">
                {" "}
                Thiên Văn ({seer.name}): lượt sau gió {WIND_LABEL[windAt(setup, state, 1)!]}, lượt sau nữa gió {WIND_LABEL[windAt(setup, state, 2)!]}.
              </span>
            )}
          </p>
        )}
        {tideInfo && (
          <p className="rounded-lg border border-line/30 p-2 text-sm" data-testid="tide">
            <b>{tideInfo.tide === "high" ? "Nước lên" : "Nước rút"}</b>
            {tideInfo.tide === "high" ? ": cọc chìm, thuyền đi qua được." : ": bãi cọc lộ, thuyền lớn trên cọc bị mắc."}
            <span className="text-muted"> Đổi con nước sau {tideInfo.next} lượt.</span>
          </p>
        )}

        {objStatus.length > 0 && (
          <section aria-label="Nhiệm vụ" className="rounded-lg border border-line/30 p-2 text-sm" data-testid="objectives">
            <h2 className="mb-1 font-semibold">Nhiệm vụ</h2>
            <ul className="flex flex-col gap-0.5">
              {objStatus.map(({ tier, obj, done }) => (
                <li key={obj.id} className={done ? "text-muted line-through decoration-son/60" : ""}>
                  <span aria-hidden>{done ? "✓" : "○"}</span> <span className="text-xs text-muted">{tier}:</span> {obj.text}
                  <span className="sr-only">{done ? " (đạt)" : " (chưa đạt)"}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {mode.k === "selected" && selected && <p className="text-sm">Chạm ô xanh để đi (menu hành động hiện ngay), chạm lại chính mình để ra lệnh tại chỗ.</p>}
        <KeyHelp />
        {info && <UnitCard u={info} cargo={passengersOf(state, info).map((p) => p.name)} />}
        {!info && tile && (
          <p className="text-sm">
            <b>{tile.name}</b> · Né +{tile.avoid} · Thủ +{tile.defBonus}
            {tile.heal ? ` · Hồi ${tile.heal}%` : ""}
          </p>
        )}

        <div className="flex flex-wrap gap-2">
          <Button onClick={endTurn} disabled={!playerTurn}>
            {confirmEnd ? "Còn quân chưa đi. Vẫn kết thúc?" : "Kết thúc lượt (E)"}
          </Button>
          <Button variant="secondary" aria-pressed={showDanger} onClick={() => setShowDanger((d) => !d)}>
            Vùng nguy hiểm: {showDanger ? "bật" : "tắt"} (D)
          </Button>
          <Button variant="secondary" onClick={() => setSpeed((s) => (s + 1) % SPEEDS.length)}>
            Tốc độ địch {SPEEDS[speed]!.label} (S)
          </Button>
        </div>

        <ol className="max-h-40 overflow-y-auto text-sm text-muted lg:max-h-none" aria-label="Nhật ký trận" data-testid="log">
          {log.map((l, i) => (
            <li key={`${i}-${l}`}>{l}</li>
          ))}
        </ol>
      </aside>

      {pendingScene && (
        <div className="fixed inset-0 z-20 overflow-y-auto bg-giay" role="dialog" aria-modal="true" aria-label="Hội thoại giữa trận">
          <Dialogue key={`${seenScenes}-${pendingScene.id}`} scene={pendingScene} onDone={() => setSeenScenes((n) => n + 1)} />
        </div>
      )}

      {result && !pendingScene && (
        <div className="fixed inset-0 z-10 flex items-center justify-center bg-muc/50 p-6" role="dialog" aria-modal="true" aria-labelledby="ket-qua">
          <div className="w-full max-w-sm rounded bg-giay p-6 text-center shadow-lg">
            <h2 id="ket-qua" className="mb-2 text-2xl font-bold text-heading">
              {result.outcome === "victory" ? "Thắng trận" : "Thua trận"}
            </h2>
            <p className="mb-3">
              Sau {state.turn} lượt. Lương thảo đã dùng: {state.supplyUsed}.
            </p>
            {result.outcome === "victory" && objStatus.length > 1 && (
              <ul className="mb-4 text-left text-sm" data-testid="result-objectives">
                {objStatus.map(({ tier, obj, done }) => (
                  <li key={obj.id}>
                    <span aria-hidden>{done ? "✓" : "✗"}</span> <span className="text-xs text-muted">{tier}:</span> {obj.text}
                  </li>
                ))}
              </ul>
            )}
            <div className="flex flex-wrap justify-center gap-2">
              {onFinish && result.outcome === "victory" ? (
                <Button onClick={() => onFinish(result)} autoFocus>
                  Tiếp tục
                </Button>
              ) : null}
              <Button variant={onFinish && result.outcome === "victory" ? "secondary" : "primary"} onClick={restart} autoFocus={!(onFinish && result.outcome === "victory")}>
                Đánh lại
              </Button>
              {onExit && (
                <Button variant="secondary" onClick={onExit}>
                  Về danh sách chương
                </Button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * Đặt menu ở mép khung bàn cờ phía đối diện với quân (quân nửa trái thì menu bên phải và ngược lại), ngang hàng với quân:
 * gần mắt nhìn mà không che quân và các ô quanh nó (mục tiêu thường đứng kề).
 */
function menuStyle(board: BoardLayout | null, at: Pos | null | undefined, box: HTMLElement | null): React.CSSProperties {
  if (!board || !at || !box) return { top: 8, right: 8 };
  const gap = 8;
  const h = box.clientHeight;
  if (box.clientWidth < 640) {
    // Khung hẹp (điện thoại): menu nằm nửa trên hoặc nửa dưới, phía không có quân.
    const cy = board.oy + (at[1] + 0.5) * board.size;
    return cy > h / 2 ? { top: gap, right: gap, maxHeight: h / 2 - 2 * gap, overflowY: "auto" } : { bottom: gap, right: gap, maxHeight: h / 2 - 2 * gap, overflowY: "auto" };
  }
  const cx = board.ox + (at[0] + 0.5) * board.size;
  const top = Math.max(gap, Math.min(h - gap - 160, board.oy + at[1] * board.size - board.size));
  const side = cx < box.clientWidth / 2 ? { right: gap } : { left: gap };
  return { ...side, top, maxHeight: h - top - gap, overflowY: "auto" };
}

function KeyHelp() {
  return (
    <details className="text-xs text-muted" data-testid="key-help" open>
      <summary className="cursor-pointer">Điều khiển (chuột hoặc bàn phím)</summary>
      <ul className="mt-1 flex flex-col gap-0.5">
        <li>Chuột: chạm quân để chọn, chạm ô xanh để đi, kéo hoặc lăn chuột để cuộn bàn cờ.</li>
        <li>
          <kbd>↑↓←→</kbd> dời con trỏ ô (khi menu mở: chọn dòng) · <kbd>Enter</kbd>/<kbd>Space</kbd> chọn · <kbd>Esc</kbd> lùi một bước
        </li>
        <li>
          <kbd>N</kbd> quân kế tiếp chưa đi (<kbd>Shift</kbd>+<kbd>N</kbd>: quân trước) · <kbd>E</kbd> menu kết thúc lượt · <kbd>D</kbd> vùng nguy hiểm · <kbd>S</kbd> tốc độ địch
        </li>
      </ul>
    </details>
  );
}

function Meter({ label, value, tier }: { label: string; value: number; tier: "low" | "normal" | "high" }) {
  return (
    <div className="rounded-lg border border-line/30 p-2">
      <dt className="text-muted">{label}</dt>
      <dd className="font-semibold">
        {value}
        <span className="ml-1 text-xs font-normal text-muted">{tier === "low" ? "suy kiệt" : tier === "high" ? "hưng phấn" : ""}</span>
      </dd>
    </div>
  );
}

function UnitCard({ u, cargo }: { u: UnitState; cargo?: string[] }) {
  const s = u.stats;
  return (
    <div className="rounded-lg border border-line/30 p-2 text-sm" data-testid="unit-card">
      <p className="font-semibold">
        {u.name} <span className="font-normal text-muted">({u.faction === "player" ? "ta" : u.faction === "wild" ? "thú hoang" : "địch"})</span>
        {u.moveType === "cavalry" && <span data-testid="role" className="font-normal"> · Kỵ binh</span>}
        {u.shield && <span data-testid="role" className="font-normal"> · Khiên binh</span>}
        {u.swimming && <span data-testid="swimming" className="font-normal"> · Đang bơi (đi chậm, không đánh trả)</span>}
        {(u.isProtected || u.isBoss) && <span className="ml-1 text-heading">★</span>}
        {u.stuck && <span className="ml-1 text-heading">(mắc cọc)</span>}
        {u.structure && <span className="ml-1 text-muted">(công trình)</span>}
        {u.faction === "player" && !u.structure && u.transient && <span className="ml-1 text-muted">{u.auto ? "(NPC tự hành)" : "(NPC)"}</span>}
      </p>
      {u.faction === "player" && u.level !== undefined && (
        <p>
          Cấp {u.level}
          {u.transient ? " · EXP chuyển cho người nhận EXP phụ" : ` · EXP ${u.exp ?? 0}/100`}
        </p>
      )}
      <p>
        HP {u.hp}/{s.hp} · Công {s.atk} · Thủ {s.def} · Khéo {s.dex} · Tốc {s.spd} · May {s.lck} · Đi {s.mov}
      </p>
      {cargo && cargo.length > 0 && <p data-testid="cargo">Chở: {cargo.join(", ")} (thuyền đi chậm hơn)</p>}
      <p>
        {u.weapon.name} · Bền {u.durability}/{u.weapon.durability}
        {u.durability === 0 && <span className="text-accent-text"> (gãy)</span>}
      </p>
    </div>
  );
}

function ForecastPanel({ fc, me, foe }: { fc: Forecast; me: UnitState; foe: UnitState }) {
  const col = (u: UnitState, st: Forecast["attacker"], other: Forecast["attacker"]) => {
    const after = Math.max(0, u.hp - (other.strikes > 0 ? other.damage * other.strikes : 0));
    return (
      <div>
        <p className="font-semibold">{u.name}</p>
        <p>
          HP {u.hp} → {after}
        </p>
        <p>
          Sát thương {st.canStrike ? st.damage : "—"}
          {st.strikes > 1 && " ×2"}
          {st.triangle > 0 && " ▲"}
          {st.triangle < 0 && " ▼"}
          {st.effective && <span data-testid="effective"> · khắc chế</span>}
          {st.shielded && <span data-testid="shielded"> · khiên đỡ</span>}
        </p>
        <p>Trúng {st.canStrike ? `${st.hit}%` : "—"}</p>
        <p>Chí mạng {st.canStrike ? `${st.crit}%` : "—"}</p>
        <p>
          Bền {u.durability}
          {st.broken && " (gãy)"}
        </p>
      </div>
    );
  };
  return (
    <div className="rounded border border-son/50 p-2 text-xs" data-testid="forecast">
      <div className="grid grid-cols-2 gap-2">
        {col(me, fc.attacker, fc.defender)}
        {col(foe, fc.defender, fc.attacker)}
      </div>
      <p className="mt-1 text-muted">Bấm lần nữa vào mục tiêu hoặc Enter để đánh.</p>
    </div>
  );
}
