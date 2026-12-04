"use client";

// Hội thoại cốt truyện trước và sau trận (ui-ux.md mục Hội thoại). Chạm hoặc Enter/Space để sang câu,
// có nút Bỏ qua. Ghi chú lịch sử (nếu có) mở bằng nút "Ghi chú" để không chen vào lời thoại.

import { useCallback, useEffect, useState } from "react";
import type { StoryScene } from "@/data/schema";

interface Props {
  scene: StoryScene;
  /** Tên người chơi đặt cho quân sư; thay cho "Quân sư" trong kịch bản. */
  playerName: string;
  onDone: () => void;
}

export const AVATAR_SPEAKER = "Quân sư";

export default function Dialogue({ scene, playerName, onDone }: Props) {
  const [i, setI] = useState(0);
  const [showNote, setShowNote] = useState(false);
  const line = scene.lines[i]!;
  const last = i === scene.lines.length - 1;
  const speaker = line.speaker === AVATAR_SPEAKER ? playerName : line.speaker;

  const next = useCallback(() => {
    setShowNote(false);
    if (last) onDone();
    else setI((n) => n + 1);
  }, [last, onDone]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.key === "Enter" || e.key === " ") && !(e.target instanceof HTMLButtonElement)) {
        e.preventDefault();
        next();
      }
      if (e.key === "Escape") onDone();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, onDone]);

  return (
    <main className="mx-auto flex min-h-dvh max-w-2xl flex-col gap-6 px-5 py-8" data-testid="dialogue">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold text-son">{scene.title}</h1>
        <p className="text-dam italic">{scene.setting}</p>
      </header>

      <button
        type="button"
        onClick={next}
        className="flex min-h-48 flex-1 flex-col items-start gap-3 rounded border border-dam/40 bg-giay p-5 text-left focus-visible:outline-2 focus-visible:outline-son"
        aria-label={last ? "Kết thúc hội thoại" : "Câu tiếp theo"}
      >
        <span className="text-lg font-semibold text-son" data-testid="speaker">
          {speaker}
        </span>
        <span className="text-lg leading-relaxed" aria-live="polite">
          {line.text}
        </span>
        <span className="mt-auto self-end text-sm text-dam">
          {i + 1}/{scene.lines.length} · {last ? "Chạm để kết thúc" : "Chạm để tiếp"}
        </span>
      </button>

      {showNote && line.note && (
        <p className="rounded border-l-4 border-son bg-giay p-3 text-sm" role="note">
          {line.note}
        </p>
      )}

      <div className="flex flex-wrap gap-2">
        {line.note && (
          <button type="button" className="btn-ghost" aria-expanded={showNote} onClick={() => setShowNote((v) => !v)}>
            Ghi chú lịch sử
          </button>
        )}
        <button type="button" className="btn-ghost ml-auto" onClick={onDone}>
          Bỏ qua
        </button>
      </div>
    </main>
  );
}
