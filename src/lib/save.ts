// Bản lưu trong localStorage: một khối JSON có số phiên bản (decisions.md: lưu localStorage trước,
// sau này đồng bộ tài khoản bằng chính khối này). Đọc lỗi hay sai phiên bản thì coi như chưa có.

export const SAVE_KEY = "sonhaluc.save";
export const SAVE_VERSION = 1;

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
}

export const NAME_MAX = 16;

/** Chuẩn hóa tên quân sư: bỏ khoảng trắng thừa, tối đa 16 ký tự. Rỗng thì trả về null. */
export function cleanName(raw: string): string | null {
  const n = raw.normalize("NFC").replace(/\s+/g, " ").trim();
  if (!n) return null;
  return [...n].slice(0, NAME_MAX).join("");
}

export function parseSave(text: string | null): SaveData | null {
  if (!text) return null;
  try {
    const d = JSON.parse(text) as Partial<SaveData>;
    if (d.version !== SAVE_VERSION || typeof d.playerName !== "string" || typeof d.cleared !== "object" || d.cleared === null) return null;
    return { version: SAVE_VERSION, playerName: d.playerName, cleared: d.cleared };
  } catch {
    return null;
  }
}

export function newSave(playerName: string): SaveData {
  return { version: SAVE_VERSION, playerName, cleared: {} };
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
