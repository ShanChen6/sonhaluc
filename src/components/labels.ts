// Nhãn tiếng Việt dùng chung cho giao diện.

import type { Difficulty, Stats } from "@/core/types";

export const STAT_LABEL: Record<keyof Stats, string> = {
  hp: "HP",
  atk: "Công",
  def: "Thủ",
  res: "Kháng",
  dex: "Khéo",
  spd: "Tốc",
  lck: "May",
  mov: "Đi",
};

export const DIFFICULTY_LABEL: Record<Difficulty, { name: string; text: string }> = {
  easy: { name: "Dễ", text: "Địch ít dồn đánh để kết liễu, không nhắm riêng chủ tướng hay quân sư, không tính lợi thế địa hình." },
  normal: { name: "Bình thường", text: "Địch đánh theo đúng thiết kế của từng chương." },
  hard: { name: "Khó", text: "Địch dồn đánh để kết liễu và nhắm chủ tướng, quân sư nhiều hơn." },
};
