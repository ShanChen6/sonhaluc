// Mô phỏng cân bằng: bot chơi lần lượt các chương của từng phần (có lên cấp qua từng chương) ở một độ khó, in tỉ lệ
// thắng, số lượt, số quân gục. Bot ở ./bot.ts chơi thận trọng, đi theo mục tiêu chính; không giải các nhiệm vụ đố mẹo.
//   pnpm sim                      mọi phần, Bình thường
//   pnpm sim -- --part 1 --difficulty hard --seeds 5
import "../tests/helpers/content";
import { nextAllyCommand, nextEnemyCommand } from "../src/core/ai/ai";
import { botCommand, goalsOf } from "./bot";
import { settleVictory, emptyProgress, type Progress } from "../src/core/progress/campaign";
import { applyCommand, type BattleState, type Command } from "../src/core/turn/battle";
import type { Difficulty } from "../src/core/types";
import { chaptersOf, fixedWeaponIds, loadChapter, PARTS, placementUnitId, rewardsFor } from "../src/data/chapters";
import { RULESET, weapon } from "../src/data/rules";

const arg = (name: string) => {
  const i = process.argv.indexOf(`--${name}`);
  return i >= 0 ? process.argv[i + 1] : undefined;
};
const difficulty = (arg("difficulty") ?? "normal") as Difficulty;
const parts = arg("part") ? [Number(arg("part"))] : PARTS.map((p) => p.part);
const seeds = Number(arg("seeds") ?? 3);
const json = process.argv.includes("--json");
/** Nhân giới hạn lượt (ví dụ 3) để đo bot cần bao nhiêu lượt, thay vì thua vì hết lượt. */
const slack = Number(arg("slack") ?? 1);

interface Row {
  id: string;
  wins: number;
  runs: number;
  turns: number[];
  limit: number;
  fallen: number;
  objective: string;
  timeouts: number;
}

const rows: Row[] = [];
for (const part of parts) {
  let progress: Progress = emptyProgress();
  const cleared: Record<string, true> = {};
  for (const def of chaptersOf(part)) {
    const row: Row = { id: def.id, wins: 0, runs: 0, turns: [], limit: def.turnLimit, fallen: 0, timeouts: 0, objective: def.objectives.primary.condition.type };
    let next: Progress | null = null;
    for (let seed = 0; seed < seeds; seed++) {
      // Mỗi lần chạy đổi seed trận (RNG giao tranh) để có phân bố, không chỉ một kết quả.
      const loaded = loadChapter(def.id, { progress, difficulty, cleared, def: { ...def, seed: def.seed + seed * 7919 } });
      const setup = { ...loaded.setup, turnLimit: Math.ceil(def.turnLimit * slack) };
      const initial = loaded.initial(seed + 1);
      const goals = goalsOf(def.objectives.primary.condition, setup.areas ?? {}, def.talks);
      let s: BattleState = initial;
      let steps = 0;
      let lastFight = 1;
      while (s.outcome === "ongoing" && steps++ < 8000) {
        const cmd = s.phase === "player" ? (botCommand(setup, s, goals, Math.max(0, s.turn - lastFight - 1)) ?? nextAllyCommand(setup, s)) : nextEnemyCommand(setup, s);
        let r;
        try {
          r = applyCommand(setup, s, cmd);
        } catch {
          // Bot ra lệnh sai luật (trường hợp chưa xử lý): đứng chờ tại chỗ thay vì dừng cả mô phỏng.
          const wait: Command = cmd.type === "act" ? { type: "act", unitId: cmd.unitId, to: s.units.find((u) => u.id === cmd.unitId)!.pos, action: { kind: "wait" } } : { type: "end-turn" };
          r = applyCommand(setup, s, wait);
        }
        if (r.events.some((e) => e.type === "combat")) lastFight = s.turn;
        s = r.state;
      }
      row.runs++;
      row.fallen += s.units.filter((u) => u.faction === "player" && !u.transient && !u.structure && u.hp <= 0).length;
      if (s.outcome === "defeat" && s.turn > def.turnLimit) row.timeouts++;
      if (s.outcome === "victory") {
        row.wins++;
        row.turns.push(s.turn);
        next ??= settleVictory(RULESET.rules, progress, loaded.setup, initial, s, {
          legacy: loaded.legacy,
          fixedWeapon: fixedWeaponIds(def),
          unitIdOf: (uid) => progress.roster[uid]?.unitId ?? placementUnitId(def, uid),
          rewards: rewardsFor(def, []),
          weaponOf: weapon,
        }).progress;
      }
    }
    // Thua hết thì vẫn đi tiếp với tiến trình cũ (người chơi thật sẽ luyện thêm rồi qua).
    if (next) progress = next;
    cleared[def.id] = true;
    rows.push(row);
  }
}

if (json) console.log(JSON.stringify(rows));
else {
  console.log(`Độ khó ${difficulty}, ${seeds} lần/chương`);
  for (const r of rows) {
    const avg = r.turns.length ? (r.turns.reduce((a, b) => a + b, 0) / r.turns.length).toFixed(1) : "-";
    console.log(`${r.id.padEnd(9)} thắng ${r.wins}/${r.runs}  lượt TB ${avg.padStart(4)} / giới hạn ${String(r.limit).padStart(2)}  gục TB ${(r.fallen / r.runs).toFixed(1)}  hết lượt ${r.timeouts}  ${r.objective}`);
  }
}
