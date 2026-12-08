"use client";


// Các màn ngoài trận của bản chơi thử: chọn độ khó, chuẩn bị trận, tổng kết sau trận, Thư viện.

import { DIFFICULTY_LABEL, STAT_LABEL } from "@/components/labels";
import type { ConversationRef, Progress, VictoryReport } from "@/core/progress/campaign";
import { PROMOTION_ITEMS, type PromotionItem } from "@/core/progress/classes";
import { nextRankReady } from "@/core/progress/support";
import { STAT_KEYS } from "@/core/progress/exp";
import type { Difficulty, Stats, SupportRank } from "@/core/types";
import { supportPair } from "@/data/chapters";
import type { LibraryPage } from "@/data/schema";
import { item, RULESET, weapon } from "@/data/rules";

const weaponName = (id: string) => weapon(id).name;

const RANKS: SupportRank[] = ["C", "B", "A"];

export function DifficultySelect({
  part,
  partName,
  onPick,
  onBack,
}: {
  part: number;
  partName: string;
  onPick: (d: Difficulty) => void;
  onBack: () => void;
}) {
  return (
    <main className="mx-auto flex min-h-dvh max-w-xl flex-col justify-center gap-6 px-6 py-12">
      <h1 className="text-3xl font-bold text-son">
        Phần {["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII"][part]} · {partName}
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
  className: string;
  weaponName: string;
  durability: number;
  maxDurability: number;
  /** Vũ khí do chương cấp sẵn (ví dụ thuyền): không đổi, không sửa. */
  fixedWeapon: boolean;
  /** Các nhánh thăng lên được ngay. */
  promoteTo: { classId: string; label: string }[];
  canRepair: boolean;
  equipOptions: { index: number; label: string }[];
  /** Túi đồ (ngoài vũ khí đang cầm). `canEquip`: vũ khí cầm được. */
  bag: { index: number; label: string; canEquip: boolean }[];
  bagSize: number;
  /** Món trong kho chung cho vào túi được. */
  takeOptions: { key: string; label: string }[];
  /** Gục ở trận trước: vào trận với ít HP hơn. */
  wounded: boolean;
}

/** Một mặt hàng ở cửa hàng hoặc một món bán lại được. */
export interface ShopRow {
  key: string;
  label: string;
  price: number;
  canBuy?: boolean;
}

export interface SlotRow {
  slotId: string;
  /** id đơn vị đang đứng ở ô này. */
  current: string;
  options: { id: string; label: string }[];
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

function SupportList({ pairIds, progress, available, onView }: { pairIds: string[]; progress: Progress; available: ConversationRef[]; onView: (r: ConversationRef) => void }) {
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
          const names = pair.names.join(" ↔ ");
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
  slots,
  materials,
  items,
  convoy,
  repairCost,
  pairIds,
  progress,
  available,
  onView,
  onPromote,
  onRepair,
  onEquip,
  onDeploy,
  money,
  goods,
  shop,
  sellables,
  onBuy,
  onSell,
  onToBag,
  onToConvoy,
  onEquipBag,
  expHeir,
  heirOptions,
  onExpHeir,
  onStart,
  onBack,
}: {
  title: string;
  /** Người nhận EXP phụ từ quân đồng hành. */
  expHeir?: string;
  heirOptions: { id: string; label: string }[];
  onExpHeir: (id: string) => void;
  difficulty: Difficulty;
  roster: RosterRow[];
  slots: SlotRow[];
  materials: number;
  /** Vật phẩm thăng cấp đang có, đã kèm số lượng. */
  items: string[];
  convoy: string[];
  repairCost: number;
  pairIds: string[];
  progress: Progress;
  available: ConversationRef[];
  onView: (r: ConversationRef) => void;
  onPromote: (unitId: string, classId: string) => void;
  onRepair: (unitId: string) => void;
  onEquip: (unitId: string, index: number) => void;
  onDeploy: (slotId: string, unitId: string) => void;
  /** Tiền (quan). */
  money: number;
  /** Đồ dùng trong kho chung, đã kèm số lần dùng. */
  goods: string[];
  shop: ShopRow[];
  sellables: ShopRow[];
  onBuy: (key: string) => void;
  onSell: (key: string) => void;
  /** `key` của món trong kho: "convoy:<index>" hoặc "goods:<index>". */
  onToBag: (unitId: string, key: string) => void;
  onToConvoy: (unitId: string, index: number) => void;
  onEquipBag: (unitId: string, index: number) => void;
  onStart: () => void;
  onBack: () => void;
}) {
  return (
    <main className="mx-auto flex min-h-dvh max-w-2xl flex-col gap-6 px-5 py-8" data-testid="prep">
      <header className="space-y-1">
        <p className="text-sm text-dam">Chuẩn bị trận · Độ khó {DIFFICULTY_LABEL[difficulty].name}</p>
        <h1 className="text-2xl font-bold text-son">{title}</h1>
      </header>

      {slots.length > 0 && (
        <section aria-labelledby="xuat-tran" className="flex flex-col gap-2">
          <h2 id="xuat-tran" className="text-xl font-semibold">
            Xuất trận
          </h2>
          <p className="text-sm text-dam">Nhân vật chính và người có nhiệm vụ riêng luôn xuất trận. Các ô dưới đây đổi được người từ đội hình dự bị.</p>
          <ul className="flex flex-col gap-2">
            {slots.map((sl, i) => (
              <li key={sl.slotId} className="flex flex-wrap items-center gap-2">
                <label htmlFor={`slot-${sl.slotId}`} className="w-16 text-sm text-dam">
                  Ô {i + 1}
                </label>
                <select id={`slot-${sl.slotId}`} className="min-h-11 flex-1 rounded border border-dam/50 bg-white/60 px-2" value={sl.current} onChange={(e) => onDeploy(sl.slotId, e.target.value)}>
                  {sl.options.map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="doi-hinh" className="flex flex-col gap-2">
        <h2 id="doi-hinh" className="text-xl font-semibold">
          Đội hình
        </h2>
        <p className="text-sm text-dam" data-testid="inventory">
          Tiền: {money} quan · Vật liệu rèn: {materials}
          {items.length > 0 ? ` · Vật phẩm: ${items.join(", ")}` : ""}
          {convoy.length > 0 ? ` · Kho: ${convoy.join(", ")}` : " · Kho trống"}
          {goods.length > 0 ? ` · Đồ dùng: ${goods.join(", ")}` : ""}
        </p>
        <ul className="flex flex-col gap-2">
          {roster.map((u) => (
            <li key={u.id} className="flex flex-col gap-1 rounded border border-dam/30 p-3" data-testid={`unit-${u.id}`}>
              <span className="font-semibold">
                {u.name}{" "}
                <span className="font-normal text-dam">
                  · {u.className} · Cấp {u.level} · EXP {u.exp}/100
                </span>
                {u.wounded && (
                  <span className="font-normal text-son" data-testid="wounded">
                    {" "}
                    · Bị thương (vào trận {RULESET.rules.wounded?.hpPercent ?? 100}% HP)
                  </span>
                )}
              </span>
              <StatLine stats={u.stats} />
              <span className="text-sm">
                {u.weaponName} · Bền {u.durability}/{u.maxDurability}
                {u.durability === 0 && <span className="text-son"> (gãy)</span>}
                {u.fixedWeapon && <span className="text-dam"> · chương cấp sẵn</span>}
              </span>
              <span className="text-sm" data-testid={`bag-${u.id}`}>
                Túi ({u.bag.length + 1}/{u.bagSize}): {u.bag.length === 0 ? "trống" : ""}
              </span>
              {u.bag.length > 0 && (
                <ul className="flex flex-col gap-1 text-sm">
                  {u.bag.map((b) => (
                    <li key={b.index} className="flex flex-wrap items-center gap-2">
                      <span>{b.label}</span>
                      {b.canEquip && !u.fixedWeapon && (
                        <button className="btn-ghost" onClick={() => onEquipBag(u.id, b.index)}>
                          Cầm
                        </button>
                      )}
                      <button className="btn-ghost" onClick={() => onToConvoy(u.id, b.index)}>
                        Cất vào kho
                      </button>
                    </li>
                  ))}
                </ul>
              )}
              <span className="flex flex-wrap gap-2">
                {u.promoteTo.map((p) => (
                  <button key={p.classId} className="btn" onClick={() => onPromote(u.id, p.classId)}>
                    Thăng cấp: {p.label}
                  </button>
                ))}
                {u.canRepair && (
                  <button className="btn-ghost" onClick={() => onRepair(u.id)}>
                    Sửa vũ khí ({repairCost} vật liệu)
                  </button>
                )}
                {u.takeOptions.length > 0 && u.bag.length + 1 < u.bagSize && (
                  <select
                    aria-label={`Cho vào túi ${u.name}`}
                    className="min-h-11 rounded border border-dam/50 bg-white/60 px-2"
                    value=""
                    onChange={(e) => e.target.value !== "" && onToBag(u.id, e.target.value)}
                  >
                    <option value="">Cho vào túi…</option>
                    {u.takeOptions.map((o) => (
                      <option key={o.key} value={o.key}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                )}
                {u.equipOptions.length > 0 && (
                  <select
                    aria-label={`Đổi vũ khí cho ${u.name}`}
                    className="min-h-11 rounded border border-dam/50 bg-white/60 px-2"
                    value=""
                    onChange={(e) => e.target.value !== "" && onEquip(u.id, Number(e.target.value))}
                  >
                    <option value="">Đổi vũ khí…</option>
                    {u.equipOptions.map((o) => (
                      <option key={o.index} value={o.index}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                )}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="cua-hang" className="flex flex-col gap-2" data-testid="shop">
        <h2 id="cua-hang" className="text-xl font-semibold">
          Cửa hàng
        </h2>
        <p className="text-sm text-dam">Có {money} quan. Đồ mua vào kho chung; cho vào túi từng người ở mục Đội hình. Bán lại được một nửa giá (theo phần còn lại).</p>
        <ul className="grid gap-2 sm:grid-cols-2">
          {shop.map((r) => (
            <li key={r.key} className="flex items-center justify-between gap-2 rounded border border-dam/30 p-2 text-sm">
              <span>
                {r.label} <span className="text-dam">· {r.price} quan</span>
              </span>
              <button className="btn-ghost" disabled={!r.canBuy} onClick={() => onBuy(r.key)} aria-label={`Mua ${r.label}`}>
                Mua
              </button>
            </li>
          ))}
        </ul>
        {sellables.length > 0 && (
          <select aria-label="Bán lại" className="min-h-11 rounded border border-dam/50 bg-white/60 px-2" value="" onChange={(e) => e.target.value !== "" && onSell(e.target.value)}>
            <option value="">Bán lại…</option>
            {sellables.map((r) => (
              <option key={r.key} value={r.key}>
                {r.label} · {r.price} quan
              </option>
            ))}
          </select>
        )}
      </section>
      {heirOptions.length > 0 && (
        <section aria-labelledby="exp-phu" className="flex flex-col gap-2">
          <h2 id="exp-phu" className="text-xl font-semibold">
            Nhận EXP phụ
          </h2>
          <p className="text-sm text-dam">Chỉ nhân vật chủ chốt giữ EXP và lên cấp. NPC (quân không tên, khách mời, quân chiêu dụ, viện binh) đánh trận với chỉ số chương cấp sẵn; EXP chúng kiếm được chuyển cho nhân vật chủ chốt bạn chọn.</p>
          <select aria-label="Người nhận EXP phụ" className="min-h-11 rounded border border-dam/50 bg-white/60 px-2" value={expHeir} onChange={(e) => onExpHeir(e.target.value)}>
            {heirOptions.map((o) => (
              <option key={o.id} value={o.id}>
                {o.label}
              </option>
            ))}
          </select>
        </section>
      )}
      <SupportList pairIds={pairIds} progress={progress} available={available} onView={onView} />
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
  onView,
  onContinue,
}: {
  report: VictoryReport;
  /** Tiến trình hiện tại (đã gồm các hội thoại vừa xem). */
  progress: Progress;
  available: ConversationRef[];
  newPage?: LibraryPage;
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
              {u.wounded && <span className="block text-son">Bị thương: trận sau vào trận với {RULESET.rules.wounded?.hpPercent ?? 100}% HP.</span>}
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
          onView={onView}
        />
      )}
      {(report.rewards.money || report.rewards.materials || report.rewards.weapons?.length || Object.keys(report.rewards.items ?? {}).length || Object.keys(report.rewards.goods ?? {}).length) ? (
        <p className="rounded border border-dam/30 p-3 text-sm" data-testid="rewards">
          Phần thưởng:{" "}
          {[report.rewards.money ? `${report.rewards.money} quan` : null, report.rewards.materials ? `${report.rewards.materials} vật liệu rèn` : null, ...(report.rewards.weapons ?? []).map(weaponName), ...Object.entries(report.rewards.items ?? {}).map(([k, n]) => `${PROMOTION_ITEMS[k as PromotionItem] ?? k} ×${n}`), ...Object.entries(report.rewards.goods ?? {}).map(([k, n]) => `${item(k).name} ×${n}`)].filter(Boolean).join(", ")}
        </p>
      ) : null}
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
