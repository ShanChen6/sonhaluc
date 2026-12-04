"use client";

// Các màn ngoài trận của bản chơi thử: chọn độ khó, chuẩn bị trận, tổng kết sau trận, Thư viện.

import { DIFFICULTY_LABEL, STAT_LABEL } from "@/components/labels";
import type { ConversationRef, Progress, VictoryReport } from "@/core/progress/campaign";
import { nextRankReady } from "@/core/progress/support";
import { STAT_KEYS } from "@/core/progress/exp";
import type { Difficulty, Stats, SupportRank } from "@/core/types";
import { supportPair } from "@/data/chapters";
import type { LibraryPage } from "@/data/schema";
import { RULESET } from "@/data/rules";

const RANKS: SupportRank[] = ["C", "B", "A"];

export function DifficultySelect({ part, partName, onPick, onBack }: { part: number; partName: string; onPick: (d: Difficulty) => void; onBack: () => void }) {
  return (
    <main className="mx-auto flex min-h-dvh max-w-xl flex-col justify-center gap-6 px-6 py-12">
      <h1 className="text-3xl font-bold text-son">
        Phần {["", "I", "II", "III", "IV", "V", "VI", "VII"][part]} · {partName}
      </h1>
      <p>Chọn độ khó cho phần này. Độ khó chỉ đổi cách địch tính nước đi, không đổi chỉ số của địch, và giữ nguyên tới hết phần.</p>
      <ul className="flex flex-col gap-3" aria-label="Độ khó">
        {(["easy", "normal", "hard"] as const).map((d) => (
          <li key={d}>
            <button className="flex w-full flex-col gap-1 rounded border border-dam/40 p-4 text-left hover:border-son focus-visible:outline-2 focus-visible:outline-son" onClick={() => onPick(d)} autoFocus={d === "normal"}>
              <span className="text-lg font-semibold">{DIFFICULTY_LABEL[d].name}</span>
              <span className="text-sm text-dam">{DIFFICULTY_LABEL[d].text}</span>
            </button>
          </li>
        ))}
      </ul>
      <button className="btn-ghost self-start" onClick={onBack}>
        Quay lại
      </button>
    </main>
  );
}

export interface RosterRow {
  id: string;
  name: string;
  level: number;
  exp: number;
  stats: Stats;
}

function StatLine({ stats }: { stats: Stats }) {
  return (
    <span className="text-sm text-dam">
      {STAT_KEYS.map((k) => `${STAT_LABEL[k]} ${stats[k]}`).join(" · ")}
    </span>
  );
}

function rankText(p: { points: number; rank: SupportRank | null }): string {
  const next = p.rank === null ? "C" : p.rank === "A" ? null : RANKS[RANKS.indexOf(p.rank) + 1]!;
  const cur = p.rank ? `Bậc ${p.rank}` : "Chưa có bậc";
  return next ? `${cur} · ${p.points}/${RULESET.rules.support.thresholds[next]} điểm tới ${next}` : `${cur} · ${p.points} điểm`;
}

function SupportList({ pairIds, progress, available, playerName, onView }: { pairIds: string[]; progress: Progress; available: ConversationRef[]; playerName: string; onView: (r: ConversationRef) => void }) {
  if (pairIds.length === 0) return null;
  return (
    <section aria-labelledby="support-h" className="flex flex-col gap-2">
      <h2 id="support-h" className="text-xl font-semibold">
        Support
      </h2>
      <ul className="flex flex-col gap-2">
        {pairIds.map((id) => {
          const pair = supportPair(id);
          if (!pair) return null;
          const names = pair.names.map((n) => (n === "Quân sư" ? playerName : n)).join(" ↔ ");
          const ready = available.find((a) => a.pairId === id);
          const sp = progress.supports[id] ?? { points: 0, rank: null };
          const next = nextRankReady(RULESET.rules, sp.rank, sp.points);
          const waiting = !ready && next ? pair.conversations.find((c) => c.rank === next) : undefined;
          return (
            <li key={id} className="flex flex-wrap items-center justify-between gap-2 rounded border border-dam/30 p-3" data-testid={`support-${id}`}>
              <span className="flex flex-col">
                <span className="font-semibold">{names}</span>
                <span className="text-sm text-dam">{rankText(sp)}</span>
                {waiting && (
                  <span className="text-xs text-dam">
                    Đủ điểm; hội thoại {waiting.rank} mở ở Chương {waiting.chapterRange[0]}
                    {waiting.chapterRange[1] > waiting.chapterRange[0] ? `–${waiting.chapterRange[1]}` : ""}.
                  </span>
                )}
              </span>
              {ready && (
                <button className="btn" onClick={() => onView(ready)}>
                  Xem hội thoại {ready.rank}
                </button>
              )}
            </li>
          );
        })}
      </ul>
      <p className="text-xs text-dam">Đứng kề nhau khi hết lượt, cùng đánh một mục tiêu và cùng thắng chương thì cặp Support được điểm. Đủ điểm và đúng chương thì mở hội thoại; xem xong cặp lên bậc.</p>
    </section>
  );
}

export function Prep({
  title,
  difficulty,
  roster,
  pairIds,
  progress,
  available,
  playerName,
  onView,
  onStart,
  onBack,
}: {
  title: string;
  difficulty: Difficulty;
  roster: RosterRow[];
  pairIds: string[];
  progress: Progress;
  available: ConversationRef[];
  playerName: string;
  onView: (r: ConversationRef) => void;
  onStart: () => void;
  onBack: () => void;
}) {
  return (
    <main className="mx-auto flex min-h-dvh max-w-2xl flex-col gap-6 px-5 py-8" data-testid="prep">
      <header className="space-y-1">
        <p className="text-sm text-dam">Chuẩn bị trận · Độ khó {DIFFICULTY_LABEL[difficulty].name}</p>
        <h1 className="text-2xl font-bold text-son">{title}</h1>
      </header>
      <section aria-labelledby="doi-hinh" className="flex flex-col gap-2">
        <h2 id="doi-hinh" className="text-xl font-semibold">
          Đội hình
        </h2>
        <ul className="flex flex-col gap-2">
          {roster.map((u) => (
            <li key={u.id} className="flex flex-col rounded border border-dam/30 p-3">
              <span className="font-semibold">
                {u.name} <span className="font-normal text-dam">· Cấp {u.level} · EXP {u.exp}/100</span>
              </span>
              <StatLine stats={u.stats} />
            </li>
          ))}
        </ul>
        <p className="text-xs text-dam">Đội hình của chương này là cố định. Chọn quân xuất trận sẽ có ở các chương có nhiều tướng hơn.</p>
      </section>
      <SupportList pairIds={pairIds} progress={progress} available={available} playerName={playerName} onView={onView} />
      <div className="flex flex-wrap gap-2">
        <button className="btn" onClick={onStart} autoFocus>
          Vào trận
        </button>
        <button className="btn-ghost" onClick={onBack}>
          Về danh sách chương
        </button>
      </div>
    </main>
  );
}

export function Report({
  report,
  progress,
  available,
  newPage,
  playerName,
  onView,
  onContinue,
}: {
  report: VictoryReport;
  /** Tiến trình hiện tại (đã gồm các hội thoại vừa xem). */
  progress: Progress;
  available: ConversationRef[];
  newPage?: LibraryPage;
  playerName: string;
  onView: (r: ConversationRef) => void;
  onContinue: () => void;
}) {
  return (
    <main className="mx-auto flex min-h-dvh max-w-2xl flex-col gap-6 px-5 py-8" data-testid="report">
      <h1 className="text-2xl font-bold text-son">Tổng kết chương</h1>
      <section aria-labelledby="exp-h" className="flex flex-col gap-2">
        <h2 id="exp-h" className="text-xl font-semibold">
          Kinh nghiệm
        </h2>
        <ul className="flex flex-col gap-2">
          {report.units.map((u) => (
            <li key={u.unitId} className="rounded border border-dam/30 p-3 text-sm">
              <span className="font-semibold">{u.name}</span> · +{u.clearExp} EXP hoàn thành chương · Cấp {u.levelBefore}
              {u.level > u.levelBefore ? ` → ${u.level}` : ""} · EXP {u.exp}/100
              {u.levelUps.map((g, i) => (
                <span key={i} className="block text-son">
                  Lên cấp:{" "}
                  {Object.keys(g).length
                    ? Object.entries(g)
                        .map(([k, v]) => `${STAT_LABEL[k as keyof Stats]} +${v}`)
                        .join(", ")
                    : "không tăng chỉ số"}
                </span>
              ))}
            </li>
          ))}
        </ul>
      </section>
      {report.supportGains.length > 0 && (
        <SupportList
          pairIds={report.supportGains.map((g) => g.pairId)}
          progress={progress}
          available={available}
          playerName={playerName}
          onView={onView}
        />
      )}
      {newPage && (
        <p className="rounded border-l-4 border-son bg-giay p-3 text-sm">
          Thư viện <em>Sơn Hà Lục</em> có trang mới: <b>{newPage.title}</b>.
        </p>
      )}
      <button className="btn self-start" onClick={onContinue} autoFocus>
        Tiếp tục
      </button>
    </main>
  );
}

export function Library({ pages, onBack }: { pages: LibraryPage[]; onBack: () => void }) {
  return (
    <main className="mx-auto flex min-h-dvh max-w-2xl flex-col gap-6 px-5 py-8" data-testid="library">
      <h1 className="text-3xl font-bold text-son">
        Thư viện <em>Sơn Hà Lục</em>
      </h1>
      {pages.length === 0 && <p className="text-dam">Chưa có trang nào. Thắng một chương để mở trang ghi chép về trận ấy.</p>}
      {pages.map((p) => (
        <article key={p.chapterId} className="flex flex-col gap-2 border-b border-dam/30 pb-4">
          <h2 className="text-xl font-semibold">{p.title}</h2>
          {p.paragraphs.map((t, i) => (
            <p key={i} className="leading-relaxed">
              {t}
            </p>
          ))}
          <p className="text-sm text-dam">
            <b>Nguồn:</b> {p.source}
          </p>
          <p className="text-sm text-dam">
            <b>Trong game:</b> {p.inGame}
          </p>
        </article>
      ))}
      <button className="btn-ghost self-start" onClick={onBack}>
        Về danh sách chương
      </button>
    </main>
  );
}
