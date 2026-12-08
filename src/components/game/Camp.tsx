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
import { Actions, ActionSelect, Button, Callout, Card, ChoiceCard, Screen, ScreenHeader, Section, SelectField } from "@/components/ui";

const weaponName = (id: string) => weapon(id).name;

const RANKS: SupportRank[] = ["C", "B", "A"];

export function DifficultySelect({
  roman,
  partName,
  onPick,
  onBack,
}: {
  roman: string;
  partName: string;
  onPick: (d: Difficulty) => void;
  onBack: () => void;
}) {
  return (
    <Screen width="narrow" centered>
      <ScreenHeader
        title={
          <>
            Phần {roman} · {partName}
          </>
        }
      >
        <p>Chọn độ khó cho phần này. Độ khó đổi chỉ số và cách tính nước đi của quân địch, giữ nguyên tới hết phần.</p>
      </ScreenHeader>
      <ul className="flex flex-col gap-3" aria-label="Độ khó">
        {(["easy", "normal", "hard"] as const).map((d) => (
          <li key={d}>
            <ChoiceCard title={DIFFICULTY_LABEL[d].name} description={DIFFICULTY_LABEL[d].text} onClick={() => onPick(d)} autoFocus={d === "normal"} />
          </li>
        ))}
      </ul>
      <Button variant="secondary" className="self-start" onClick={onBack}>
        Quay lại
      </Button>
    </Screen>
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
  /** Tên thuốc sẽ dùng để chữa (trong túi hoặc kho); không có thì không chữa được. */
  treatWith?: string;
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
  return <span className="text-sm text-muted">{STAT_KEYS.map((k) => `${STAT_LABEL[k]} ${stats[k]}`).join(" · ")}</span>;
}

function rankText(p: { points: number; rank: SupportRank | null }): string {
  const next = p.rank === null ? "C" : p.rank === "A" ? null : RANKS[RANKS.indexOf(p.rank) + 1]!;
  const cur = p.rank ? `Bậc ${p.rank}` : "Chưa có bậc";
  return next ? `${cur} · ${p.points}/${RULESET.rules.support.thresholds[next]} điểm tới ${next}` : `${cur} · ${p.points} điểm`;
}

function SupportList({ pairIds, progress, available, onView }: { pairIds: string[]; progress: Progress; available: ConversationRef[]; onView: (r: ConversationRef) => void }) {
  if (pairIds.length === 0) return null;
  return (
    <Section
      title="Support"
    >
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
            <Card as="li" key={id} className="flex flex-wrap items-center justify-between gap-2" data-testid={`support-${id}`}>
              <span className="flex flex-col">
                <span className="font-semibold">{names}</span>
                <span className="text-sm text-muted">{rankText(sp)}</span>
                {waiting && (
                  <span className="text-xs text-muted">
                    Đủ điểm; hội thoại {waiting.rank} mở ở Chương {waiting.chapterRange[0]}
                    {waiting.chapterRange[1] > waiting.chapterRange[0] ? `–${waiting.chapterRange[1]}` : ""}.
                  </span>
                )}
              </span>
              {ready && <Button onClick={() => onView(ready)}>Xem hội thoại {ready.rank}</Button>}
            </Card>
          );
        })}
      </ul>
      <p className="text-xs text-muted">Đứng kề nhau khi hết lượt, cùng đánh một mục tiêu và cùng thắng chương thì cặp Support được điểm. Đủ điểm và đúng chương thì mở hội thoại; xem xong cặp lên bậc.</p>
    </Section>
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
  onTreat,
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
  onTreat: (unitId: string) => void;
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
    <Screen data-testid="prep">
      <ScreenHeader size="md" eyebrow={<>Chuẩn bị trận · Độ khó {DIFFICULTY_LABEL[difficulty].name}</>} title={title} />

      {slots.length > 0 && (
        <Section title="Xuất trận" description="Nhân vật chính và người có nhiệm vụ riêng luôn xuất trận. Các ô dưới đây đổi được người từ đội hình dự bị.">
          <ul className="flex flex-col gap-2">
            {slots.map((sl, i) => (
              <li key={sl.slotId}>
                <SelectField
                  inline
                  id={`slot-${sl.slotId}`}
                  label={`Ô ${i + 1}`}
                  value={sl.current}
                  onChange={(e) => onDeploy(sl.slotId, e.target.value)}
                  options={sl.options.map((o) => ({ value: o.id, label: o.label }))}
                />
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section title="Đội hình">
        <p className="text-sm text-muted" data-testid="inventory">
          Tiền: {money} quan · Vật liệu rèn: {materials}
          {items.length > 0 ? ` · Vật phẩm: ${items.join(", ")}` : ""}
          {convoy.length > 0 ? ` · Kho: ${convoy.join(", ")}` : " · Kho trống"}
          {goods.length > 0 ? ` · Đồ dùng: ${goods.join(", ")}` : ""}
        </p>
        <ul className="flex flex-col gap-2">
          {roster.map((u) => (
            <Card as="li" key={u.id} className="flex flex-col gap-1" data-testid={`unit-${u.id}`}>
              <span className="font-semibold">
                {u.name}{" "}
                <span className="font-normal text-muted">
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
                {u.durability === 0 && <span className="text-accent-text"> (gãy)</span>}
                {u.fixedWeapon && <span className="text-muted"> · chương cấp sẵn</span>}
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
                        <Button variant="secondary" onClick={() => onEquipBag(u.id, b.index)}>
                          Cầm
                        </Button>
                      )}
                      <Button variant="secondary" onClick={() => onToConvoy(u.id, b.index)}>
                        Cất vào kho
                      </Button>
                    </li>
                  ))}
                </ul>
              )}
              <Actions>
                {u.promoteTo.map((p) => (
                  <Button key={p.classId} onClick={() => onPromote(u.id, p.classId)}>
                    Thăng cấp: {p.label}
                  </Button>
                ))}
                {u.wounded && u.treatWith && (
                  <Button variant="secondary" onClick={() => onTreat(u.id)}>
                    Chữa thương ({u.treatWith})
                  </Button>
                )}
                {u.canRepair && (
                  <Button variant="secondary" onClick={() => onRepair(u.id)}>
                    Sửa vũ khí ({repairCost} vật liệu)
                  </Button>
                )}
                {u.takeOptions.length > 0 && u.bag.length + 1 < u.bagSize && (
                  <ActionSelect
                    label={`Cho vào túi ${u.name}`}
                    placeholder="Cho vào túi…"
                    options={u.takeOptions.map((o) => ({ value: o.key, label: o.label }))}
                    onPick={(key) => onToBag(u.id, key)}
                  />
                )}
                {u.equipOptions.length > 0 && (
                  <ActionSelect
                    label={`Đổi vũ khí cho ${u.name}`}
                    placeholder="Đổi vũ khí…"
                    options={u.equipOptions.map((o) => ({ value: String(o.index), label: o.label }))}
                    onPick={(v) => onEquip(u.id, Number(v))}
                  />
                )}
              </Actions>
            </Card>
          ))}
        </ul>
      </Section>

      <Section
        title="Cửa hàng"
        description={<>Có {money} quan. Đồ mua vào kho chung; cho vào túi từng người ở mục Đội hình. Bán lại được một nửa giá (theo phần còn lại).</>}
        data-testid="shop"
      >
        <ul className="grid gap-2 sm:grid-cols-2">
          {shop.map((r) => (
            <Card as="li" compact key={r.key} className="flex items-center justify-between gap-2">
              <span>
                {r.label} <span className="text-muted">· {r.price} quan</span>
              </span>
              <Button variant="secondary" disabled={!r.canBuy} onClick={() => onBuy(r.key)} aria-label={`Mua ${r.label}`}>
                Mua
              </Button>
            </Card>
          ))}
        </ul>
        {sellables.length > 0 && (
          <ActionSelect label="Bán lại" placeholder="Bán lại…" options={sellables.map((r) => ({ value: r.key, label: `${r.label} · ${r.price} quan` }))} onPick={onSell} />
        )}
      </Section>
      {heirOptions.length > 0 && (
        <Section
          title="Nhận EXP phụ"
          description="Chỉ nhân vật chủ chốt giữ EXP và lên cấp. NPC (quân không tên, khách mời, quân chiêu dụ, viện binh) đánh trận với chỉ số chương cấp sẵn; EXP chúng kiếm được chuyển cho nhân vật chủ chốt bạn chọn."
        >
          <SelectField
            hideLabel
            label="Người nhận EXP phụ"
            value={expHeir}
            onChange={(e) => onExpHeir(e.target.value)}
            options={heirOptions.map((o) => ({ value: o.id, label: o.label }))}
          />
        </Section>
      )}
      <SupportList pairIds={pairIds} progress={progress} available={available} onView={onView} />
      <Actions>
        <Button onClick={onStart} autoFocus>
          Vào trận
        </Button>
        <Button variant="secondary" onClick={onBack}>
          Về danh sách chương
        </Button>
      </Actions>
    </Screen>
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
    <Screen data-testid="report">
      <ScreenHeader size="md" title="Tổng kết chương" />
      <Section title="Kinh nghiệm">
        <ul className="flex flex-col gap-2">
          {report.units.map((u) => (
            <Card as="li" key={u.unitId} className="text-sm">
              <span className="font-semibold">{u.name}</span> · +{u.clearExp} EXP hoàn thành chương · Cấp {u.levelBefore}
              {u.level > u.levelBefore ? ` → ${u.level}` : ""} · EXP {u.exp}/100
              {u.wounded && <span className="block text-son">Bị thương: trận sau vào trận với {RULESET.rules.wounded?.hpPercent ?? 100}% HP.</span>}
              {u.levelUps.map((g, i) => (
                <span key={i} className="block text-accent-text">
                  Lên cấp:{" "}
                  {Object.keys(g).length
                    ? Object.entries(g)
                        .map(([k, v]) => `${STAT_LABEL[k as keyof Stats]} +${v}`)
                        .join(", ")
                    : "không tăng chỉ số"}
                </span>
              ))}
            </Card>
          ))}
        </ul>
      </Section>
      {report.supportGains.length > 0 && (
        <SupportList
          pairIds={report.supportGains.map((g) => g.pairId)}
          progress={progress}
          available={available}
          onView={onView}
        />
      )}
      {(report.rewards.money || report.rewards.materials || report.rewards.weapons?.length || Object.keys(report.rewards.items ?? {}).length || Object.keys(report.rewards.goods ?? {}).length) ? (
        <Card className="text-sm" data-testid="rewards">
          Phần thưởng:{" "}
          {[report.rewards.money ? `${report.rewards.money} quan` : null, report.rewards.materials ? `${report.rewards.materials} vật liệu rèn` : null, ...(report.rewards.weapons ?? []).map(weaponName), ...Object.entries(report.rewards.items ?? {}).map(([k, n]) => `${PROMOTION_ITEMS[k as PromotionItem] ?? k} ×${n}`), ...Object.entries(report.rewards.goods ?? {}).map(([k, n]) => `${item(k).name} ×${n}`)].filter(Boolean).join(", ")}
        </Card>
      ) : null}
      {newPage && (
        <Callout>
          Thư viện <em>Sơn Hà Lục</em> có trang mới: <b>{newPage.title}</b>.
        </Callout>
      )}
      <Button className="self-start" onClick={onContinue} autoFocus>
        Tiếp tục
      </Button>
    </Screen>
  );
}

export function Library({ pages, onBack }: { pages: LibraryPage[]; onBack: () => void }) {
  return (
    <Screen data-testid="library">
      <ScreenHeader
        title={
          <>
            Thư viện <em>Sơn Hà Lục</em>
          </>
        }
      />
      {pages.length === 0 && <p className="text-muted">Chưa có trang nào. Thắng một chương để mở trang ghi chép về trận ấy.</p>}
      {pages.map((p) => (
        <article key={p.chapterId} className="flex flex-col gap-2 border-b border-line/30 pb-4">
          <h2 className="text-xl font-semibold text-heading">{p.title}</h2>
          {p.paragraphs.map((t, i) => (
            <p key={i} className="leading-relaxed">
              {t}
            </p>
          ))}
          <p className="text-sm text-muted">
            <b>Nguồn:</b> {p.source}
          </p>
          <p className="text-sm text-muted">
            <b>Trong game:</b> {p.inGame}
          </p>
        </article>
      ))}
      <Button variant="secondary" className="self-start" onClick={onBack}>
        Về danh sách chương
      </Button>
    </Screen>
  );
}
