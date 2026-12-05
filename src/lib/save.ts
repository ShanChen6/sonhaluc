// Bản lưu trong localStorage: một khối JSON có số phiên bản (decisions.md: lưu localStorage trước,
// sau này đồng bộ tài khoản bằng chính khối này). Bản cũ được nâng phiên bản; đọc lỗi thì coi như chưa có.

import { emptyProgress, type Progress } from "@/core/progress/campaign";
import type { Difficulty } from "@/core/types";

export const SAVE_KEY = "sonhaluc.save";
/**
 * v1 (M2): tên + chương đã thắng. v2 (M3): thêm độ khó từng phần và tiến trình đội hình/Support.
 * v3: tiến trình tách theo phần (chiến dịch độc lập, decisions.md 05/12/2026).
 */
export const SAVE_VERSION = 3;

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
    inventory: { convoy: progress.inventory?.convoy ?? [], materials: progress.inventory?.materials ?? 0, ...(progress.inventory?.items ? { items: progress.inventory.items } : {}) },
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
 * Chương 6–12 cũ của Phần II nay là Phần III, Chương 1–7 (05/12/2026).
 * Phần I còn 10 chương theo thiết kế 10 phần: bỏ Ch.11–12 cũ.
 */
function renameCleared(cleared: SaveData["cleared"]): SaveData["cleared"] {
  return Object.fromEntries(
    Object.entries(cleared).filter(([id]) => id !== "p1-ch11" && id !== "p1-ch12").map(([id, v]) => {
      const m = /^p2-ch(\d{2})$/.exec(id);
      const n = m ? Number(m[1]) : 0;
      return [n >= 6 ? `p3-ch${String(n - 5).padStart(2, "0")}` : id, v];
    }),
  );
}

export function parseSave(text: string | null): SaveData | null {
  if (!text) return null;
  try {
    const d = JSON.parse(text) as Record<string, unknown>;
    if (typeof d.playerName !== "string" || typeof d.cleared !== "object" || d.cleared === null) return null;
    const base = { version: SAVE_VERSION as typeof SAVE_VERSION, playerName: d.playerName, cleared: renameCleared(d.cleared as SaveData["cleared"]) };
    if (d.version === 1) return { ...base, difficulty: {}, campaigns: {} };
    if (d.version !== 2 && d.version !== SAVE_VERSION) return null;
    const diff = (typeof d.difficulty === "object" && d.difficulty ? d.difficulty : {}) as Record<string, unknown>;
    const difficulty = Object.fromEntries(Object.entries(diff).filter((e): e is [string, Difficulty] => DIFFICULTIES.includes(e[1] as Difficulty)));
    let campaigns: SaveData["campaigns"];
    if (d.version === 2) {
      // Bản v2 có một tiến trình chung: chép sang mọi phần đã chơi (đơn vị phần khác bị bỏ qua khi nạp).
      const shared = cleanProgress(d.progress);
      const played = [...new Set(Object.keys(base.cleared).map((id) => /^p(\d+)-/.exec(id)?.[1]).filter((x): x is string => !!x))];
      campaigns = Object.fromEntries((played.length ? played : ["1"]).map((p) => [p, shared]));
    } else {
      const raw = (typeof d.campaigns === "object" && d.campaigns ? d.campaigns : {}) as Record<string, unknown>;
      campaigns = Object.fromEntries(Object.entries(raw).filter(([k]) => /^\d+$/.test(k)).map(([k, v]) => [k, cleanProgress(v)]));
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
  } catch {
    // Trình duyệt chặn lưu (chế độ riêng tư): vẫn chơi được, chỉ không giữ tiến độ.
  }
}

export function clearSave(): void {
  try {
    window.localStorage.removeItem(SAVE_KEY);
  } catch {
    // bỏ qua
  }
}
