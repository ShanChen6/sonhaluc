"use client";

// Hội thoại cốt truyện trước và sau trận (ui-ux.md mục Hội thoại). Chạm hoặc Enter/Space để sang câu,
// có nút Bỏ qua. Ghi chú lịch sử (nếu có) mở bằng nút "Ghi chú" để không chen vào lời thoại.

import { useCallback, useEffect, useState } from "react";
import type { StoryScene } from "@/data/schema";
import { Actions, Button, Callout, Screen, ScreenHeader } from "@/components/ui";

interface Props {
  scene: StoryScene;
  onDone: () => void;
}

export default function Dialogue({ scene, onDone }: Props) {
  const [i, setI] = useState(0);
  const [showNote, setShowNote] = useState(false);
  const line = scene.lines[i]!;
  const last = i === scene.lines.length - 1;
  const speaker = line.speaker;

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
    <Screen data-testid="dialogue">
      <ScreenHeader size="md" title={scene.title}>
        <p className="text-muted italic">{scene.setting}</p>
      </ScreenHeader>

      <button
        type="button"
        onClick={next}
        className="flex min-h-48 flex-1 flex-col items-start gap-3 rounded-lg border border-line/40 bg-raised/70 p-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
        aria-label={last ? "Kết thúc hội thoại" : "Câu tiếp theo"}
      >
        <span className="text-lg font-semibold text-heading" data-testid="speaker">
          {speaker}
        </span>
        <span className="text-lg leading-relaxed" aria-live="polite">
          {line.text}
        </span>
        <span className="mt-auto self-end text-sm text-muted">
          {i + 1}/{scene.lines.length} · {last ? "Chạm để kết thúc" : "Chạm để tiếp"}
        </span>
      </button>

      {showNote && line.note && <Callout role="note">{line.note}</Callout>}

      <Actions>
        {line.note && (
          <Button variant="secondary" aria-expanded={showNote} onClick={() => setShowNote((v) => !v)}>
            Ghi chú lịch sử
          </Button>
        )}
        <Button variant="secondary" className="ml-auto" onClick={onDone}>
          Bỏ qua
        </Button>
      </Actions>
    </Screen>
  );
}
