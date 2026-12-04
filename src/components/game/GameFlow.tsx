"use client";

// Luồng màn của bản chơi thử (ui-ux.md mục 1): tiêu đề → đặt tên quân sư → chọn chương →
// hội thoại trước trận → trận → kết quả → hội thoại sau trận → về danh sách chương.

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import BattleScreen, { type BattleResult } from "@/components/battle/BattleScreen";
import Dialogue from "@/components/story/Dialogue";
import { CHAPTERS, loadChapter, sceneById } from "@/data/chapters";
import { clearSave, cleanName, loadSave, NAME_MAX, newSave, recordClear, writeSave, type SaveData } from "@/lib/save";

type Screen =
  | { k: "loading" }
  | { k: "title" }
  | { k: "name" }
  | { k: "chapters" }
  | { k: "pre"; id: string }
  | { k: "battle"; id: string }
  | { k: "post"; id: string };

export default function GameFlow() {
  const [save, setSave] = useState<SaveData | null>(null);
  const [screen, setScreen] = useState<Screen>({ k: "loading" });

  useEffect(() => {
    // localStorage chỉ có ở trình duyệt nên đọc sau khi gắn.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSave(loadSave());
    setScreen({ k: "title" });
  }, []);

  const update = (s: SaveData | null) => {
    setSave(s);
    if (s) writeSave(s);
    else clearSave();
  };

  const startChapter = (id: string) => {
    const pre = CHAPTERS.find((c) => c.id === id)?.dialogues.pre;
    setScreen(pre && sceneById(pre) ? { k: "pre", id } : { k: "battle", id });
  };

  switch (screen.k) {
    case "loading":
      return <main className="flex min-h-dvh items-center justify-center text-dam">Đang mở sách…</main>;
    case "title":
      return (
        <Title
          save={save}
          onContinue={() => setScreen({ k: "chapters" })}
          onNew={() => setScreen({ k: "name" })}
        />
      );
    case "name":
      return (
        <NameForm
          initial={save?.playerName ?? ""}
          onBack={() => setScreen({ k: "title" })}
          onSubmit={(name) => {
            update(save && save.playerName === name ? save : newSave(name));
            setScreen({ k: "chapters" });
          }}
        />
      );
    case "chapters":
      return (
        <ChapterSelect
          save={save!}
          onPick={startChapter}
          onBack={() => setScreen({ k: "title" })}
        />
      );
    case "pre":
    case "post": {
      const ch = CHAPTERS.find((c) => c.id === screen.id)!;
      const scene = sceneById((screen.k === "pre" ? ch.dialogues.pre : ch.dialogues.post) ?? "");
      const done = () => setScreen(screen.k === "pre" ? { k: "battle", id: screen.id } : { k: "chapters" });
      if (!scene) return <SkipTo onDone={done} />;
      return <Dialogue key={scene.id} scene={scene} playerName={save!.playerName} onDone={done} />;
    }
    case "battle":
      return (
        <ChapterBattle
          key={screen.id}
          id={screen.id}
          playerName={save!.playerName}
          onExit={() => setScreen({ k: "chapters" })}
          onFinish={(r) => {
            if (r.outcome === "victory") update(recordClear(save!, screen.id, r.turns, r.achieved));
            const post = CHAPTERS.find((c) => c.id === screen.id)?.dialogues.post;
            setScreen(post ? { k: "post", id: screen.id } : { k: "chapters" });
          }}
        />
      );
  }
}

function ChapterBattle({ id, playerName, onFinish, onExit }: { id: string; playerName: string; onFinish: (r: BattleResult) => void; onExit: () => void }) {
  const loaded = useMemo(() => loadChapter(id, playerName), [id, playerName]);
  return (
    <BattleScreen
      setup={loaded.setup}
      initial={loaded.initial}
      title={`Ch.${loaded.def.number} · ${loaded.def.title.split(" — ")[0]}`}
      objectives={loaded.objectives}
      hints={loaded.def.hints}
      onFinish={onFinish}
      onExit={onExit}
    />
  );
}

function Title({ save, onContinue, onNew }: { save: SaveData | null; onContinue: () => void; onNew: () => void }) {
  return (
    <main className="mx-auto flex min-h-dvh max-w-xl flex-col justify-center gap-8 px-6 py-12 text-center">
      <div className="space-y-3">
        <h1 className="text-5xl font-bold text-son sm:text-6xl">Sơn Hà Lục</h1>
        <p className="text-lg">Phần I · Nhà Ngô · 938</p>
        <p className="text-sm text-dam">Bản chơi thử: Chương 1 và Chương 6 (Bạch Đằng).</p>
      </div>
      <div className="flex flex-col items-center gap-3">
        {save && (
          <button className="btn w-64" onClick={onContinue} autoFocus>
            Tiếp tục ({save.playerName})
          </button>
        )}
        <button className={save ? "btn-ghost w-64" : "btn w-64"} onClick={onNew} autoFocus={!save}>
          {save ? "Đổi tên / chơi mới" : "Bắt đầu"}
        </button>
        <Link href="/" className="text-sm text-dam underline">
          Về trang đầu
        </Link>
      </div>
    </main>
  );
}

function NameForm({ initial, onSubmit, onBack }: { initial: string; onSubmit: (name: string) => void; onBack: () => void }) {
  const [value, setValue] = useState(initial);
  const [error, setError] = useState<string | null>(null);
  return (
    <main className="mx-auto flex min-h-dvh max-w-xl flex-col justify-center gap-6 px-6 py-12">
      <h1 className="text-3xl font-bold text-son">Quân sư của Sơn Hà Lục</h1>
      <p className="leading-relaxed">
        Dòng họ bạn đời đời giữ cuốn sách <em>Sơn Hà Lục</em>. Năm 938, người mang sách là một quân sư trẻ ở Ái Châu,
        theo Ngô Quyền. Quân sư là nhân vật hư cấu: chỉ bày mưu, không đổi được kết cục lịch sử.
      </p>
      <form
        className="flex flex-col gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          const n = cleanName(value);
          if (!n) return setError("Hãy đặt một cái tên.");
          onSubmit(n);
        }}
      >
        <label htmlFor="ten-quan-su" className="font-semibold">
          Tên quân sư
        </label>
        <input
          id="ten-quan-su"
          className="rounded border border-dam/50 bg-white/60 px-3 py-2 text-lg"
          value={value}
          maxLength={NAME_MAX}
          autoComplete="off"
          autoFocus
          aria-describedby="ten-goi-y"
          aria-invalid={!!error}
          onChange={(e) => {
            setValue(e.target.value);
            setError(null);
          }}
        />
        <p id="ten-goi-y" className={error ? "text-sm text-son" : "text-sm text-dam"}>
          {error ?? `Tối đa ${NAME_MAX} ký tự. Tên lưu trên máy này.`}
        </p>
        <div className="mt-2 flex gap-2">
          <button type="submit" className="btn">
            Vào truyện
          </button>
          <button type="button" className="btn-ghost" onClick={onBack}>
            Quay lại
          </button>
        </div>
      </form>
    </main>
  );
}

function ChapterSelect({ save, onPick, onBack }: { save: SaveData; onPick: (id: string) => void; onBack: () => void }) {
  return (
    <main className="mx-auto flex min-h-dvh max-w-2xl flex-col gap-6 px-5 py-8">
      <header className="flex items-baseline justify-between gap-2">
        <h1 className="text-3xl font-bold text-son">Phần I · Nhà Ngô</h1>
        <span className="text-sm text-dam">Quân sư {save.playerName}</span>
      </header>
      <ol className="flex flex-col gap-3" aria-label="Chương">
        {CHAPTERS.map((c) => {
          const rec = save.cleared[c.id];
          const total = 1 + c.objectives.secondary.length + c.objectives.character.length + c.objectives.mastery.length;
          return (
            <li key={c.id}>
              <button
                className="flex w-full flex-col gap-1 rounded border border-dam/40 p-4 text-left hover:border-son focus-visible:outline-2 focus-visible:outline-son"
                onClick={() => onPick(c.id)}
              >
                <span className="flex items-baseline justify-between gap-2">
                  <span className="text-lg font-semibold">
                    Chương {c.number}: {c.title.split(" — ")[0]}
                  </span>
                  {rec && (
                    <span className="text-sm text-son" data-testid={`cleared-${c.id}`}>
                      Đã thắng · {rec.achieved.length}/{total} nhiệm vụ
                    </span>
                  )}
                </span>
                <span className="text-sm text-dam">{c.context}</span>
              </button>
            </li>
          );
        })}
      </ol>
      <p className="text-sm text-dam">
        Các chương 2–5 và 7–12 chưa làm. Muốn thử lõi chiến đấu trên bản đồ trống: <Link href="/game/test" className="underline">trận thử</Link>.
      </p>
      <button className="btn-ghost self-start" onClick={onBack}>
        Về màn đầu
      </button>
    </main>
  );
}

/** Cảnh hội thoại không tồn tại (content:check đã chặn, đây chỉ là chốt an toàn): đi tiếp ngay. */
function SkipTo({ onDone }: { onDone: () => void }) {
  useEffect(onDone, [onDone]);
  return null;
}
