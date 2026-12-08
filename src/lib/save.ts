// Bản lưu trong localStorage: một khối JSON có số phiên bản (decisions.md: lưu localStorage trước,
// sau này đồng bộ tài khoản bằng chính khối này). Bản cũ được nâng phiên bản; đọc lỗi thì coi như chưa có.

import { emptyProgress, type Progress } from "@/core/progress/campaign";
import type { Difficulty } from "@/core/types";
import { notifyLocalSave } from "./localEvents";

export const SAVE_KEY = "sonhaluc.save";
/**
 * v1 (M2): tên + chương đã thắng. v2 (M3): thêm độ khó từng phần và tiến trình đội hình/Support.
 * v3: tiến trình tách theo phần (chiến dịch độc lập, decisions.md 05/12/2026).
 * v4: Phần 2 làm lại thành 11 chương mới (docs/design/v10/phan-2.md): bỏ tiến độ cũ của Phần 2 và 3.
 * v5: Phần 3 làm lại thành 11 chương mới (docs/design/v10/phan-3.md): bỏ tiến độ cũ của Phần 3.
 */
export const SAVE_VERSION = 6;

export interface ChapterRecord {
  /** Số lượt ít nhất khi thắng. */
  bestTurns: number;
  /** id nhiệm vụ đã từng đạt (hợp các lần thắng). */
  achieved: string[];
}

export interface SaveData {
  version: typeof SAVE_VERSION;
  playerName: string;
  cleared: Record<string, ChapterRecord>;
  /** Độ khó chọn khi bắt đầu mỗi phần, theo số phần. */
  difficulty: Record<string, Difficulty>;
  /** Tiến trình đội hình, Support, kho của từng phần, theo số phần. Mỗi phần là một chiến dịch độc lập. */
  campaigns: Record<string, Progress>;
}

/** Tiến trình của một phần (rỗng nếu chưa chơi). */
export const campaignOf = (s: SaveData, part: number): Progress => s.campaigns[String(part)] ?? emptyProgress();

export const withCampaign = (s: SaveData, part: number, progress: Progress): SaveData => ({ ...s, campaigns: { ...s.campaigns, [String(part)]: progress } });

function cleanProgress(raw: unknown): Progress {
  const progress = (typeof raw === "object" && raw ? raw : {}) as Partial<Progress>;
  return {
    roster: progress.roster ?? {},
    supports: progress.supports ?? {},
    ...(progress.training && typeof progress.training.stage === "number" ? { training: { stage: progress.training.stage, runs: { ...progress.training.runs } } } : {}),
    inventory: {
      convoy: progress.inventory?.convoy ?? [],
      materials: progress.inventory?.materials ?? 0,
      ...(progress.inventory?.items ? { items: progress.inventory.items } : {}),
      ...(typeof progress.inventory?.money === "number" ? { money: progress.inventory.money } : {}),
      ...(Array.isArray(progress.inventory?.goods) ? { goods: progress.inventory.goods } : {}),
    },
  };
}

const DIFFICULTIES: readonly Difficulty[] = ["easy", "normal", "hard"];

export const NAME_MAX = 16;

/** Chuẩn hóa tên người chơi: bỏ khoảng trắng thừa, tối đa 16 ký tự. Rỗng thì trả về null. */
export function cleanName(raw: string): string | null {
  const n = raw.normalize("NFC").replace(/\s+/g, " ").trim();
  if (!n) return null;
  return [...n].slice(0, NAME_MAX).join("");
}

/**
 * Bản cũ: Phần I còn 10 chương (bỏ Ch.11–12 cũ); Phần 2 (từ v4) và Phần 3 (từ v5) đã làm lại chương mới,
 * id cũ không còn ứng với chương nào nên bỏ cả chương đã thắng, độ khó lẫn tiến trình của các phần ấy.
 */
const outdatedParts = (version: number): string[] => (version < 4 ? ["2", "3"] : version < 5 ? ["3"] : []);

function dropOutdated(cleared: SaveData["cleared"], parts: string[]): SaveData["cleared"] {
  return Object.fromEntries(Object.entries(cleared).filter(([id]) => id !== "p1-ch11" && id !== "p1-ch12" && !parts.some((p) => id.startsWith(`p${p}-`))));
}

/**
 * v6 chèn chương mới (trận phi chiến đấu) vào giữa các phần: mỗi cặp [phần, số chương mới] đẩy các chương từ số đó
 * trở đi lên 1, theo đúng thứ tự đã chèn. Bản lưu cũ đổi id chương đã thắng theo bảng này, không mất tiến độ.
 */
const INSERTED_V6: [number, number][] = [[1, 2], [2, 1], [3, 11], [5, 3], [6, 5], [7, 8], [8, 2], [9, 2]];

export function renameChapterV6(id: string): string {
  const m = /^p(\d+)-ch(\d\d)$/.exec(id);
  if (!m) return id;
  const part = Number(m[1]);
  let n = Number(m[2]);
  for (const [p, at] of INSERTED_V6) if (p === part && n >= at) n += 1;
  return `p${part}-ch${String(n).padStart(2, "0")}`;
}

export function parseSave(text: string | null): SaveData | null {
  if (!text) return null;
  try {
    const d = JSON.parse(text) as Record<string, unknown>;
    if (typeof d.playerName !== "string" || typeof d.cleared !== "object" || d.cleared === null) return null;
    if (typeof d.version !== "number" || !Number.isInteger(d.version) || d.version < 1 || d.version > SAVE_VERSION) return null;
    const drop = outdatedParts(d.version);
    const rawCleared = d.cleared as SaveData["cleared"];
    const kept = d.version === SAVE_VERSION ? rawCleared : dropOutdated(rawCleared, drop);
    const cleared = d.version < 6 ? Object.fromEntries(Object.entries(kept).map(([id, rec]) => [renameChapterV6(id), rec])) : kept;
    const base = { version: SAVE_VERSION as typeof SAVE_VERSION, playerName: d.playerName, cleared };
    if (d.version === 1) return { ...base, difficulty: {}, campaigns: {} };
    const diff = (typeof d.difficulty === "object" && d.difficulty ? d.difficulty : {}) as Record<string, unknown>;
    const difficulty = Object.fromEntries(Object.entries(diff).filter((e): e is [string, Difficulty] => DIFFICULTIES.includes(e[1] as Difficulty) && !drop.includes(e[0])));
    let campaigns: SaveData["campaigns"];
    if (d.version === 2) {
      // Bản v2 có một tiến trình chung: chép sang mọi phần đã chơi (đơn vị phần khác bị bỏ qua khi nạp).
      const shared = cleanProgress(d.progress);
      const played = [...new Set(Object.keys(base.cleared).map((id) => /^p(\d+)-/.exec(id)?.[1]).filter((x): x is string => !!x))];
      campaigns = Object.fromEntries((played.length ? played : ["1"]).map((p) => [p, shared]));
    } else {
      const raw = (typeof d.campaigns === "object" && d.campaigns ? d.campaigns : {}) as Record<string, unknown>;
      campaigns = Object.fromEntries(Object.entries(raw).filter(([k]) => /^\d+$/.test(k) && !drop.includes(k)).map(([k, v]) => [k, cleanProgress(v)]));
    }
    return { ...base, difficulty, campaigns };
  } catch {
    return null;
  }
}

export function newSave(playerName: string): SaveData {
  return { version: SAVE_VERSION, playerName, cleared: {}, difficulty: {}, campaigns: {} };
}

/** Ghi nhận một lần thắng chương. */
export function recordClear(s: SaveData, chapterId: string, turns: number, achieved: string[]): SaveData {
  const prev = s.cleared[chapterId];
  const rec: ChapterRecord = {
    bestTurns: prev ? Math.min(prev.bestTurns, turns) : turns,
    achieved: [...new Set([...(prev?.achieved ?? []), ...achieved])].sort(),
  };
  return { ...s, cleared: { ...s.cleared, [chapterId]: rec } };
}

export function loadSave(): SaveData | null {
  try {
    return parseSave(window.localStorage.getItem(SAVE_KEY));
  } catch {
    return null;
  }
}

export function writeSave(s: SaveData): void {
  try {
    window.localStorage.setItem(SAVE_KEY, JSON.stringify(s));
    notifyLocalSave("campaign");
  } catch {
    // Trình duyệt chặn lưu (chế độ riêng tư): vẫn chơi được, chỉ không giữ tiến độ.
  }
}

export function clearSave(): void {
  try {
    window.localStorage.removeItem(SAVE_KEY);
    notifyLocalSave("campaign");
  } catch {
    // bỏ qua
  }
}
