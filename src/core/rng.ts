// RNG tất định theo seed (thuật toán mulberry32). Mọi ngẫu nhiên trong luật chơi đi qua đây,
// để cùng seed và cùng chuỗi lệnh luôn cho ra cùng một trận (phát lại, test, mô phỏng cân bằng).

export interface Rng {
  /** Số thực trong [0, 1). */
  next(): number;
  /** Số nguyên trong [min, max], gồm cả hai đầu. */
  int(min: number, max: number): number;
  /** Trả về true với xác suất `percent`% (0–100), dùng cho Hit/Crit. */
  roll(percent: number): boolean;
  /** Trạng thái hiện tại, để lưu giữa chừng rồi khôi phục bằng `createRng(state)`. */
  state(): number;
}

export function createRng(seed: number): Rng {
  if (!Number.isFinite(seed)) throw new RangeError(`Seed không hợp lệ: ${seed}`);
  let s = seed >>> 0;

  const next = (): number => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  return {
    next,
    int(min, max) {
      if (!Number.isInteger(min) || !Number.isInteger(max) || max < min) {
        throw new RangeError(`Khoảng không hợp lệ: [${min}, ${max}]`);
      }
      return min + Math.floor(next() * (max - min + 1));
    },
    roll(percent) {
      if (percent <= 0) return false;
      if (percent >= 100) return true;
      return next() * 100 < percent;
    },
    state: () => s,
  };
}
