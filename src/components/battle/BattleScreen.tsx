"use client";

// Màn trận: giữ BattleState, chuyển thao tác người chơi thành Command (ui-ux.md mục 2), chạy lượt địch
// bằng AI từng bước để người chơi theo kịp. Bàn cờ PixiJS chỉ vẽ; HUD và menu là React.

import dynamic from "next/dynamic";
import { useCallback, useEffect, useMemo, useState } from "react";
import { nextAllyCommand, nextEnemyCommand } from "@/core/ai/ai";
import { forecast, moraleTier, type Forecast } from "@/core/combat/combat";
import { posKey, terrainAt, unKey, type Pos } from "@/core/grid/grid";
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
  windAt,
  type BattleEvent,
  type BattleSetup,
  type BattleState,
  type Command,
  type SkillAction,
  type Wind,
} from "@/core/turn/battle";
import { isShielded, SKILL } from "@/core/skills/skills";
import type { UnitState } from "@/core/types";
import { STAT_LABEL } from "@/components/labels";
import type { StageView } from "@/app/game/stage/BattleStage";
import Dialogue from "@/components/story/Dialogue";
import type { StoryScene } from "@/data/schema";

const BattleStage = dynamic(() => import("@/app/game/stage/BattleStage"), {
  ssr: false,
  loading: () => <div className="flex h-full items-center justify-center text-dam">Đang trải bàn cờ…</div>,
});

type Mode =
  | { k: "idle" }
  | { k: "selected"; id: string }
  | { k: "moved"; id: string; to: Pos }
  | { k: "target"; id: string; to: Pos }
  | { k: "forecast"; id: string; to: Pos; targetId: string }
  | { k: "skill"; id: string; to: Pos; skill: SkillAction };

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
  initial: () => BattleState;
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
      return `${e.unitIds.map(name).join(", ")} ${e.faction === "player" ? "về phe ta" : "theo phe địch"}`;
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
    case "item":
      return `${name(e.unitId)} nhặt được vật phẩm`;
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

export default function BattleScreen({ setup, initial, title, objectives, hints, onFinish, onExit, sceneOf }: Props) {
  const [state, setState] = useState<BattleState>(initial);
  /** Số cảnh giữa trận đã xem; cảnh mới (state.scenes dài hơn) hiện đè lên bàn cờ và tạm dừng lượt địch. */
  const [seenScenes, setSeenScenes] = useState(0);
  const pendingScene = sceneOf && seenScenes < state.scenes.length ? sceneOf(state.scenes[seenScenes]!) : undefined;
  const [mode, setMode] = useState<Mode>({ k: "idle" });
  const [inspect, setInspect] = useState<Pos | null>(null);
  const [showDanger, setShowDanger] = useState(false);
  const [speed, setSpeed] = useState(0);
  const [log, setLog] = useState<string[]>(() => ["Lượt 1 · Phe ta", ...(hints ?? []).map((h) => `Mẹo: ${h}`)]);
  const [confirmEnd, setConfirmEnd] = useState(false);
  /** Người chơi đã bấm kết thúc lượt: NPC tự hành phe ta đang đi, xong thì sang lượt địch. */
  const [alliesMoving, setAlliesMoving] = useState(false);

  const ctx = useMemo(() => combatContext(setup, state), [setup, state]);
  const grid = useMemo(() => boardOf(setup, state), [setup, state]);
  // Trận đêm: quân địch ngoài tầm nhìn bị ẩn khỏi bàn cờ và không chọn được.
  const seen = useMemo(() => visibleEnemies(setup, state), [setup, state]);
  const shown = useCallback((u: UnitState) => u.faction !== "enemy" || !seen || seen.has(u.id), [seen]);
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

  const selected = mode.k === "idle" ? undefined : state.units.find((u) => u.id === mode.id);
  const reach = useMemo(() => (selected && mode.k === "selected" ? reachable(grid, setup.set, state.units, selected) : undefined), [selected, mode.k, grid, setup.set, state.units]);
  const standPos: Pos | undefined = mode.k === "moved" || mode.k === "target" || mode.k === "forecast" || mode.k === "skill" ? mode.to : undefined;
  const skillMode = mode.k === "skill" ? mode.skill : undefined;

  const targetsFrom = useCallback(
    (u: UnitState, from: Pos) =>
      alive(state, u.faction === "player" ? "enemy" : "player").filter((e) => shown(e) && inRange(from, e.pos, u.weapon.range) && !isShielded(state.units, e) && !hiddenFrom(setup, state, from, e)),
    [setup, state, shown],
  );

  const inspectUnit = inspect ? unitAt(inspect) : undefined;
  const enemyReach = useMemo(() => {
    if (!inspectUnit || inspectUnit.faction !== "enemy") return undefined;
    const r = reachable(grid, setup.set, state.units, inspectUnit);
    const at = attackTiles(grid, r, inspectUnit.weapon.range);
    return { move: new Set(r.cost.keys()), attack: at };
  }, [inspectUnit, grid, setup.set, state.units]);

  const danger = useMemo(() => {
    if (!showDanger) return undefined;
    const out = new Set<number>();
    for (const e of alive(state, "enemy").filter(shown)) {
      const r = reachable(grid, setup.set, state.units, e);
      for (const k of attackTiles(grid, r, e.weapon.range)) out.add(k);
    }
    return out;
  }, [showDanger, grid, setup.set, state, shown]);

  const view: StageView = useMemo(() => {
    const items = (setup.items ?? []).filter((it) => !state.taken.includes(it.id)).map((it) => it.at);
    const v: StageView = { grid, units: state.units.filter(shown), dangerTiles: danger, cursor: inspect ?? undefined, phase: state.phase, items };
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
      else if (mode.k !== "moved") v.targetIds = new Set(targetsFrom(selected, standPos).map((t) => t.id));
    } else if (enemyReach) {
      v.moveTiles = undefined;
      v.attackTiles = new Set([...enemyReach.attack, ...enemyReach.move]);
    }
    return v;
  }, [grid, setup, state, danger, inspect, selected, reach, standPos, mode.k, skillMode, targetsFrom, enemyReach, shown]);

  const fc: Forecast | undefined = useMemo(() => {
    if (mode.k !== "forecast" || !selected) return undefined;
    const t = state.units.find((u) => u.id === mode.targetId);
    return t ? forecast(ctx, selected, mode.to, t) : undefined;
  }, [mode, selected, state.units, ctx]);

  const playerTurn = state.phase === "player" && state.outcome === "ongoing" && !alliesMoving;

  const onTile = useCallback(
    (x: number, y: number) => {
      const p: Pos = [x, y];
      setInspect(p);
      setConfirmEnd(false);
      if (!playerTurn) return;
      const who = unitAt(p);
      const freshOwn = who && who.faction === "player" && !who.acted && !who.auto ? who : undefined;

      if (mode.k === "idle") {
        if (freshOwn) setMode({ k: "selected", id: freshOwn.id });
        return;
      }
      const me = state.units.find((u) => u.id === mode.id)!;

      if (mode.k === "selected") {
        const r = reachable(grid, setup.set, state.units, me);
        if (r.cost.has(posKey(p))) return setMode({ k: "moved", id: me.id, to: p });
        if (who && who.faction === "enemy") {
          // Chạm thẳng vào địch: chọn ô đứng gần nhất đánh tới được.
          const stands = [...r.cost.entries()].filter(([k]) => inRange(unKey(k), who.pos, me.weapon.range)).sort((a, b) => a[1] - b[1] || a[0] - b[0]);
          const best = stands[0];
          if (best) return setMode({ k: "forecast", id: me.id, to: unKey(best[0]), targetId: who.id });
        }
        if (freshOwn) return setMode({ k: "selected", id: freshOwn.id });
        return setMode({ k: "idle" });
      }

      const to = mode.to;
      if (mode.k === "skill") {
        if (who && skillTargets(setup, state, me, to, mode.skill).some((t) => t.id === who.id)) {
          run({ type: "act", unitId: me.id, to, action: { kind: "skill", skill: mode.skill, targetId: who.id } });
          return setMode({ k: "idle" });
        }
        return setMode({ k: "moved", id: me.id, to });
      }
      const canHit = who && who.faction === "enemy" && inRange(to, who.pos, me.weapon.range) && !isShielded(state.units, who) && !hiddenFrom(setup, state, to, who);
      if (mode.k === "forecast" && who && who.id === mode.targetId) {
        run({ type: "act", unitId: me.id, to, action: { kind: "attack", targetId: who.id } });
        return setMode({ k: "idle" });
      }
      if (canHit) return setMode({ k: "forecast", id: me.id, to, targetId: who.id });
      if (mode.k === "moved") {
        const r = reachable(grid, setup.set, state.units, me);
        if (r.cost.has(posKey(p))) return setMode({ k: "moved", id: me.id, to: p });
        return setMode({ k: "selected", id: me.id });
      }
      setMode({ k: "moved", id: me.id, to });
    },
    [playerTurn, unitAt, mode, state, grid, setup, run],
  );

  const cancel = useCallback(() => {
    setMode((m) => (m.k === "forecast" || m.k === "target" || m.k === "skill" ? { k: "moved", id: m.id, to: m.to } : m.k === "moved" ? { k: "selected", id: m.id } : { k: "idle" }));
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") cancel();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cancel]);

  const endTurn = () => {
    const pending = alive(state, "player").some((u) => !u.acted && !u.auto);
    if (pending && !confirmEnd) return setConfirmEnd(true);
    setConfirmEnd(false);
    setMode({ k: "idle" });
    setAlliesMoving(true);
  };

  const restart = () => {
    setState(initial());
    setAlliesMoving(false);
    setSeenScenes(0);
    setMode({ k: "idle" });
    setInspect(null);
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
  // Ô ra lệnh: ô vừa chọn đi tới, hoặc chính chỗ đang đứng (đánh hay chờ tại chỗ, không cần đi).
  const cmdPos: Pos | undefined = mode.k === "moved" ? mode.to : mode.k === "selected" && selected ? selected.pos : undefined;
  const targets = selected && cmdPos ? targetsFrom(selected, cmdPos) : [];

  return (
    <div className="flex min-h-dvh flex-col lg:h-dvh lg:flex-row">
      <section
        className="relative max-h-[70dvh] w-full flex-none aspect-(--board) lg:max-h-none lg:flex-1 lg:aspect-auto"
        style={{ "--board": `${grid.width} / ${grid.height}` } as React.CSSProperties}
      >
        <BattleStage view={view} onTile={onTile} />
        {state.phase === "enemy" && state.outcome === "ongoing" && (
          <div className="pointer-events-none absolute top-2 left-1/2 -translate-x-1/2 rounded bg-son px-3 py-1 text-sm text-giay">Lượt địch…</div>
        )}
      </section>

      <aside className="flex flex-col gap-3 border-t border-dam/30 bg-giay p-3 text-base lg:w-96 lg:overflow-y-auto lg:border-t-0 lg:border-l">
        <header className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <h1 className="flex-1 text-lg font-bold text-son">{title}</h1>
          <span data-testid="turn" className="text-sm whitespace-nowrap">
            Lượt {state.turn} · {state.phase === "player" ? "Phe ta" : "Phe địch"}
          </span>
          {onExit && (
            <button className="btn-ghost text-sm whitespace-nowrap" onClick={onExit}>
              Rời trận
            </button>
          )}
        </header>

        <dl className="grid grid-cols-3 gap-2 text-sm">
          <Meter label="Sĩ khí ta" value={state.morale.player} tier={moraleTier(setup.set, state.morale.player)} />
          <Meter label="Sĩ khí địch" value={state.morale.enemy} tier={moraleTier(setup.set, state.morale.enemy)} />
          <div className="rounded border border-dam/30 p-2">
            <dt className="text-dam">Lương thảo</dt>
            <dd className="font-semibold" data-testid="supply">
              {state.supply.player ?? "—"}
              {state.supplyPenalty.player > 0 && <span className="text-son"> (−{state.supplyPenalty.player})</span>}
            </dd>
          </div>
        </dl>

        {setup.practice && (
          <p className="rounded border border-dam/30 p-2 text-sm" data-testid="practice">
            <b>Diễn tập:</b> binh khí gỗ, không mất Độ bền; đơn vị về 0 HP chỉ rời sân tập.
          </p>
        )}
        {windAt(setup, state) && (
          <p className="rounded border border-dam/30 p-2 text-sm" data-testid="wind">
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
          <p className="rounded border border-dam/30 p-2 text-sm" data-testid="tide">
            <b>{tideInfo.tide === "high" ? "Nước lên" : "Nước rút"}</b>
            {tideInfo.tide === "high" ? ": cọc chìm, thuyền đi qua được." : ": bãi cọc lộ, thuyền lớn trên cọc bị mắc."}
            <span className="text-dam"> Đổi con nước sau {tideInfo.next} lượt.</span>
          </p>
        )}

        {objStatus.length > 0 && (
          <section aria-label="Nhiệm vụ" className="rounded border border-dam/30 p-2 text-sm" data-testid="objectives">
            <h2 className="mb-1 font-semibold">Nhiệm vụ</h2>
            <ul className="flex flex-col gap-0.5">
              {objStatus.map(({ tier, obj, done }) => (
                <li key={obj.id} className={done ? "text-dam line-through decoration-son/60" : ""}>
                  <span aria-hidden>{done ? "✓" : "○"}</span> <span className="text-xs text-dam">{tier}:</span> {obj.text}
                  <span className="sr-only">{done ? " (đạt)" : " (chưa đạt)"}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {mode.k === "selected" && selected && <p className="text-sm">Chạm một ô xanh để đi, hoặc ra lệnh ngay tại chỗ.</p>}
        {cmdPos && selected && (
          <div className="flex flex-wrap gap-2" role="group" aria-label="Lệnh">
            {targets.length > 0 && (
              <button className="btn" data-testid="cmd-attack" onClick={() => setMode({ k: "target", id: selected.id, to: cmdPos })}>
                Đánh
              </button>
            )}
            {(["talk", "heal", "recruit", "fire"] as const)
              .filter((k) => skillTargets(setup, state, selected, cmdPos, k).length > 0)
              .map((k) => (
                <button key={k} className="btn" data-testid={`skill-${k}`} onClick={() => setMode({ k: "skill", id: selected.id, to: cmdPos, skill: k })}>
                  {SKILL_BUTTON[k].label}
                </button>
              ))}
            {(selected.bag ?? []).map((b, index) =>
              b.kind === "item" ? (
                <button
                  key={index}
                  className="btn-ghost"
                  data-testid={`use-item-${index}`}
                  onClick={() => {
                    try {
                      run({ type: "act", unitId: selected.id, to: cmdPos, action: { kind: "item", index } });
                      setMode({ k: "idle" });
                    } catch (e) {
                      setLog((l) => [(e as Error).message, ...l].slice(0, 30));
                    }
                  }}
                >
                  Dùng {b.item.name} ({b.uses})
                </button>
              ) : (
                <button key={index} className="btn-ghost" data-testid={`swap-${index}`} onClick={() => run({ type: "swap", unitId: selected.id, index })}>
                  Cầm {b.weapon.name}
                </button>
              ),
            )}
            <button
              className="btn"
              onClick={() => {
                run({ type: "act", unitId: selected.id, to: cmdPos, action: { kind: "wait" } });
                setMode({ k: "idle" });
              }}
            >
              Chờ
            </button>
            <button className="btn-ghost" onClick={cancel}>
              Hủy
            </button>
          </div>
        )}
        {mode.k === "target" && <p className="text-sm">Chạm vào một đơn vị địch có viền đỏ để xem dự báo.</p>}
        {mode.k === "skill" && (
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <p className="flex-1">{SKILL_BUTTON[mode.skill].hint}</p>
            <button className="btn-ghost" onClick={cancel}>
              Hủy
            </button>
          </div>
        )}

        {fc && selected && mode.k === "forecast" && (
          <ForecastPanel
            fc={fc}
            me={selected}
            foe={state.units.find((u) => u.id === mode.targetId)!}
            onConfirm={() => {
              run({ type: "act", unitId: selected.id, to: mode.to, action: { kind: "attack", targetId: mode.targetId } });
              setMode({ k: "idle" });
            }}
            onCancel={cancel}
          />
        )}

        {info && <UnitCard u={info} />}
        {!info && tile && (
          <p className="text-sm">
            <b>{tile.name}</b> · Né +{tile.avoid} · Thủ +{tile.defBonus}
            {tile.heal ? ` · Hồi ${tile.heal}%` : ""}
          </p>
        )}

        <div className="flex flex-wrap gap-2">
          <button className="btn" onClick={endTurn} disabled={!playerTurn}>
            {confirmEnd ? "Còn quân chưa đi. Vẫn kết thúc?" : "Kết thúc lượt"}
          </button>
          <button className="btn-ghost" aria-pressed={showDanger} onClick={() => setShowDanger((d) => !d)}>
            Vùng nguy hiểm: {showDanger ? "bật" : "tắt"}
          </button>
          <button className="btn-ghost" onClick={() => setSpeed((s) => (s + 1) % SPEEDS.length)}>
            Tốc độ địch {SPEEDS[speed]!.label}
          </button>
        </div>

        <ol className="max-h-40 overflow-y-auto text-sm text-dam lg:max-h-none" aria-label="Nhật ký trận" data-testid="log">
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
            <h2 id="ket-qua" className="mb-2 text-2xl font-bold text-son">
              {result.outcome === "victory" ? "Thắng trận" : "Thua trận"}
            </h2>
            <p className="mb-3">
              Sau {state.turn} lượt. Lương thảo đã dùng: {state.supplyUsed}.
            </p>
            {result.outcome === "victory" && objStatus.length > 1 && (
              <ul className="mb-4 text-left text-sm" data-testid="result-objectives">
                {objStatus.map(({ tier, obj, done }) => (
                  <li key={obj.id}>
                    <span aria-hidden>{done ? "✓" : "✗"}</span> <span className="text-xs text-dam">{tier}:</span> {obj.text}
                  </li>
                ))}
              </ul>
            )}
            <div className="flex flex-wrap justify-center gap-2">
              {onFinish && result.outcome === "victory" ? (
                <button className="btn" onClick={() => onFinish(result)} autoFocus>
                  Tiếp tục
                </button>
              ) : null}
              <button className={onFinish && result.outcome === "victory" ? "btn-ghost" : "btn"} onClick={restart} autoFocus={!(onFinish && result.outcome === "victory")}>
                Đánh lại
              </button>
              {onExit && (
                <button className="btn-ghost" onClick={onExit}>
                  Về danh sách chương
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Meter({ label, value, tier }: { label: string; value: number; tier: "low" | "normal" | "high" }) {
  return (
    <div className="rounded border border-dam/30 p-2">
      <dt className="text-dam">{label}</dt>
      <dd className="font-semibold">
        {value}
        <span className="ml-1 text-xs font-normal text-dam">{tier === "low" ? "suy kiệt" : tier === "high" ? "hưng phấn" : ""}</span>
      </dd>
    </div>
  );
}

function UnitCard({ u }: { u: UnitState }) {
  const s = u.stats;
  return (
    <div className="rounded border border-dam/30 p-2 text-sm" data-testid="unit-card">
      <p className="font-semibold">
        {u.name} <span className="font-normal text-dam">({u.faction === "player" ? "ta" : "địch"})</span>
        {(u.isProtected || u.isBoss) && <span className="ml-1 text-son">★</span>}
        {u.stuck && <span className="ml-1 text-son">(mắc cọc)</span>}
        {u.structure && <span className="ml-1 text-dam">(công trình)</span>}
        {u.faction === "player" && !u.structure && u.transient && <span className="ml-1 text-dam">{u.auto ? "(NPC tự hành)" : "(NPC)"}</span>}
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
      <p>
        {u.weapon.name} · Bền {u.durability}/{u.weapon.durability}
        {u.durability === 0 && <span className="text-son"> (gãy)</span>}
      </p>
    </div>
  );
}

function ForecastPanel({ fc, me, foe, onConfirm, onCancel }: { fc: Forecast; me: UnitState; foe: UnitState; onConfirm: () => void; onCancel: () => void }) {
  const col = (u: UnitState, s: Forecast["attacker"], other: Forecast["attacker"]) => {
    const after = Math.max(0, u.hp - (other.strikes > 0 ? other.damage * other.strikes : 0));
    return (
      <div>
        <p className="font-semibold">{u.name}</p>
        <p>
          HP {u.hp} → {after}
        </p>
        <p>
          Sát thương {s.canStrike ? s.damage : "—"}
          {s.strikes > 1 && " ×2"}
          {s.triangle > 0 && " ▲"}
          {s.triangle < 0 && " ▼"}
        </p>
        <p>Trúng {s.canStrike ? `${s.hit}%` : "—"}</p>
        <p>Chí mạng {s.canStrike ? `${s.crit}%` : "—"}</p>
        <p>
          Bền {u.durability}
          {s.broken && " (gãy)"}
        </p>
      </div>
    );
  };
  return (
    <div className="rounded border-2 border-son p-2 text-sm" data-testid="forecast">
      <div className="grid grid-cols-2 gap-2">
        {col(me, fc.attacker, fc.defender)}
        {col(foe, fc.defender, fc.attacker)}
      </div>
      <div className="mt-2 flex gap-2">
        <button className="btn" onClick={onConfirm}>
          Xác nhận đánh
        </button>
        <button className="btn-ghost" onClick={onCancel}>
          Hủy
        </button>
      </div>
      <p className="mt-1 text-xs text-dam">Chạm lại vào mục tiêu cũng là xác nhận.</p>
    </div>
  );
}
