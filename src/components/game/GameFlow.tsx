"use client";

// Luồng màn của bản chơi thử (ui-ux.md mục 1): tiêu đề → đặt tên người chơi → chọn độ khó của phần →
// chọn chương → hội thoại trước trận → chuẩn bị trận → trận → tổng kết → hội thoại sau trận.

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import BattleScreen, { type BattleResult } from "@/components/battle/BattleScreen";
import { DifficultySelect, Library, Prep, Report, type RosterRow, type SlotRow } from "@/components/game/Camp";
import { DIFFICULTY_LABEL } from "@/components/labels";
import Dialogue from "@/components/story/Dialogue";
import {
  applyPromotion,
  availableConversations,
  chronicleExpBonus,
  equip,
  rankUp,
  repair,
  settleVictory,
  type ConversationRef,
  emptyProgress,
  isWeaponEntry,
  type Progress,
  type RosterEntry,
  type VictoryReport,
} from "@/core/progress/campaign";
import { PROMOTION_ITEMS, promotedStats, promotionTargets } from "@/core/progress/classes";
import { replay, type BattleState } from "@/core/turn/battle";
import type { Difficulty } from "@/core/types";
import { benchFor, canStandAt, chapterLabel, chaptersOf, chapterIdsOf, chapterUnlocked, classById, getContentVersion, loadAllParts, loadedChapters, loadPart, libraryPages, partLoaded, subscribeContent, classIdOf, partInfo, PARTS, partSealed, partUnlocked, sealsBesides, fixedWeaponIds, isKeyDef, loadChapter, openSlots, placementUnitId, rewardsFor, sceneById, sceneIds, supportPair, supportsOf, unitDef } from "@/data/chapters";
import { goodsName, item, RULESET, shopFor, STOCK, weapon } from "@/data/rules";
import { buy, equipFromBag, sell, toBag, toConvoy } from "@/core/progress/shop";
import { parseTrainingId, recordTraining, TRAINING_TIERS, tierName, trainingDef, trainingId, trainingReward, trainingStage } from "@/data/training";
import type { StoryScene } from "@/data/schema";
import { campaignOf, clearSave, cleanName, loadSave, NAME_MAX, newSave, recordClear, withCampaign, writeSave, type SaveData } from "@/lib/save";
import { startCloud } from "@/lib/cloud";
import { AccountBadge, AccountScreen, ConflictDialog, useCloud } from "./Account";
import { clearSuspended, fingerprintOf, loadSuspended, writeSuspended, type Suspended } from "@/lib/suspend";
import { useArrowFocus } from "@/components/useArrowFocus";
import { Logo } from "@/components/brand/Logo";

/** Phần mới nhất đã mở trong bản lưu. */
/** Phần chơi gần nhất: phần cao nhất đã thắng chương, chưa có thì Phần I. */
const latestPart = (s: SaveData | null): number => Math.max(1, ...Object.keys(s?.cleared ?? {}).map((id) => Number(/^p(\d+)-/.exec(id)?.[1] ?? 1)).filter((p) => partUnlocked(p)));

type Screen =
  | { k: "loading" }
  | { k: "title" }
  | { k: "account" }
  | { k: "name" }
  | { k: "difficulty" }
  | { k: "chapters" }
  | { k: "library" }
  | { k: "pre"; id: string; i?: number }
  | { k: "prep"; id: string }
  | { k: "battle"; id: string; resume?: Suspended }
  | { k: "report"; id: string; report: VictoryReport }
  | { k: "post"; id: string; i?: number }
  | { k: "support"; ref: ConversationRef; back: Screen };

/** Chương theo id; trận thao luyện trả về bản dựng sơ bộ (tên, phần), bản đầy đủ dựng theo tiến trình ở màn chuẩn bị và lúc vào trận. */
const chapter = (id: string) => {
  const c = loadedChapters().find((x) => x.id === id);
  if (c) return c;
  const t = parseTrainingId(id)!;
  return trainingDef(t.part, t.tier, emptyProgress(), {});
};
/** Trận đang dở của phần này (chỉ có một ô); chương không còn thì bỏ. */
const suspendedFor = (part: number): Suspended | null => {
  const s = loadSuspended();
  return s && s.part === part && (chapterIdsOf(part).includes(s.chapterId) || parseTrainingId(s.chapterId)) ? s : null;
};
const newLootSeed = () => Math.floor(Math.random() * 0x7fffffff);
/** Bản đầy đủ của trận thao luyện theo bản lưu (chương thường: undefined). */
const trainingFor = (id: string, save: SaveData) => {
  const t = parseTrainingId(id);
  return t ? trainingDef(t.part, t.tier, campaignOf(save, t.part), save.cleared) : undefined;
};
const shortTitle = (id: string) => (chapter(id).training ? chapter(id).title : `${chapterLabel(chapter(id))}: ${chapter(id).title.split(" — ")[0]}`);

function supportScene(ref: ConversationRef): StoryScene | undefined {
  const pair = supportPair(ref.pairId);
  const conv = pair?.conversations.find((c) => c.rank === ref.rank);
  if (!pair || !conv) return undefined;
  return { id: `${ref.pairId}:${ref.rank}`, title: `Support ${ref.rank} · ${conv.title}`, setting: conv.setting, lines: conv.lines };
}

export default function GameFlow() {
  const [save, setSave] = useState<SaveData | null>(null);
  const [screen, setScreen] = useState<Screen>({ k: "loading" });
  const [deploy, setDeploy] = useState<Record<string, string>>({});
  const [expHeir, setExpHeir] = useState<string | undefined>(undefined);
  const [part, setPart] = useState(1);

  useEffect(() => {
    // localStorage chỉ có ở trình duyệt nên đọc sau khi gắn.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSave(loadSave());
    setScreen({ k: "title" });
    // Vừa đăng nhập Google/GitHub xong (/game?login=ok|error): bỏ dấu trên đường dẫn.
    if (new URLSearchParams(window.location.search).has("login")) window.history.replaceState(null, "", "/game");
    void startCloud();
    // Nạp sẵn nội dung phần sẽ "Tiếp tục" trong lúc người chơi còn ở màn đầu.
    void loadPart(latestPart(loadSave()));
  }, []);

  // Bản lưu trên máy vừa được thay bằng bản từ tài khoản: đọc lại.
  const { replaced } = useCloud();
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (replaced > 0) setSave(loadSave());
  }, [replaced]);

  const update = (s: SaveData | null) => {
    setSave(s);
    if (s) writeSave(s);
    else clearSave();
  };

  const difficulty: Difficulty = save?.difficulty[String(part)] ?? "normal";
  const toPart = (s: SaveData | null, p = latestPart(s)) => {
    setPart(p);
    setScreen(s?.difficulty[String(p)] ? { k: "chapters" } : { k: "difficulty" });
  };

  const startChapter = (id: string) => {
    // Vào chương mới (có thể sửa đội hình, mua bán) thì bỏ trận đang dở: chỉ giữ một trận dở.
    clearSuspended();
    setDeploy({});
    setExpHeir(undefined);
    const pre = sceneIds(chapter(id).dialogues.pre);
    setScreen(pre.some((x) => sceneById(x)) ? { k: "pre", id } : { k: "prep", id });
  };

  // Ngoài trận: mũi tên dời tiêu điểm giữa các nút, Enter bấm (trận có điều khiển bàn phím riêng).
  useArrowFocus(screen.k !== "battle" && screen.k !== "loading", JSON.stringify(screen).slice(0, 200));

  const available = (n: number) => (save ? availableConversations(RULESET.rules, supportsOf(part), campaignOf(save, part), n) : []);

  // Nội dung chương, cốt truyện, Support nạp theo phần: màn nào cần thì chờ phần đang chơi (thư viện: mọi phần).
  useSyncExternalStore(subscribeContent, getContentVersion, getContentVersion);
  const needsPart = !["loading", "title", "account", "name"].includes(screen.k);
  const wantAll = screen.k === "library";
  useEffect(() => {
    if (needsPart) void (wantAll ? loadAllParts() : loadPart(part));
  }, [needsPart, wantAll, part]);
  const ready = !needsPart || (wantAll ? PARTS.every((p) => partLoaded(p.part)) : partLoaded(part));
  if (!ready) return <main className="flex min-h-dvh items-center justify-center text-dam">Đang mở sách…</main>;

  switch (screen.k) {
    case "loading":
      return <main className="flex min-h-dvh items-center justify-center text-dam">Đang mở sách…</main>;
    case "title":
      return (
        <>
          <Title save={save} onContinue={() => toPart(save)} onNew={() => setScreen({ k: "name" })} onAccount={() => setScreen({ k: "account" })} />
          <ConflictDialog />
        </>
      );
    case "account":
      return (
        <>
          <AccountScreen onBack={() => setScreen({ k: "title" })} />
          <ConflictDialog />
        </>
      );
    case "name":
      return (
        <NameForm
          initial={save?.playerName ?? ""}
          onBack={() => setScreen({ k: "title" })}
          onSubmit={(name) => {
            const next = save && save.playerName === name ? save : newSave(name);
            update(next);
            toPart(next);
          }}
        />
      );
    case "difficulty":
      return (
        <DifficultySelect
          part={part}
          partName={partInfo(part).name}
          onBack={() => setScreen({ k: "title" })}
          onPick={(d) => {
            update({ ...save!, difficulty: { ...save!.difficulty, [String(part)]: d } });
            setScreen({ k: "chapters" });
          }}
        />
      );
    case "chapters":
      return (
        <ChapterSelect
          save={save!}
          part={part}
          difficulty={difficulty}
          onPart={(p) => toPart(save, p)}
          onPick={startChapter}
          suspended={suspendedFor(part)}
          onResume={(s) => setScreen({ k: "battle", id: s.chapterId, resume: s })}
          onDropSuspended={() => {
            clearSuspended();
            setScreen({ k: "chapters" });
          }}
          onLibrary={() => setScreen({ k: "library" })}
          onBack={() => setScreen({ k: "title" })}
        />
      );
    case "library":
      return <Library pages={libraryPages().filter((p) => save!.cleared[p.chapterId])} onBack={() => setScreen({ k: "chapters" })} />;
    case "pre":
    case "post": {
      const ch = chapter(screen.id);
      const ids = sceneIds(screen.k === "pre" ? ch.dialogues.pre : ch.dialogues.post);
      const i = screen.i ?? 0;
      const scene = sceneById(ids[i] ?? "");
      const done = () =>
        i + 1 < ids.length ? setScreen({ ...screen, i: i + 1 }) : setScreen(screen.k === "pre" ? { k: "prep", id: screen.id } : { k: "chapters" });
      if (!scene) return <SkipTo onDone={done} />;
      return <Dialogue key={scene.id} scene={scene} onDone={done} />;
    }
    case "support": {
      const scene = supportScene(screen.ref);
      const done = () => {
        update(withCampaign(save!, part, rankUp(campaignOf(save!, part), screen.ref)));
        setScreen(screen.back);
      };
      if (!scene) return <SkipTo onDone={() => setScreen(screen.back)} />;
      return <Dialogue key={scene.id} scene={scene} onDone={done} />;
    }
    case "prep": {
      const progress = campaignOf(save!, chapter(screen.id).part);
      const loaded = loadChapter(screen.id, { progress, difficulty, deploy, cleared: save!.cleared, def: trainingFor(screen.id, save!) });
      const def = loaded.def;
      const players = loaded.initial().units.filter((u) => u.faction === "player" && !u.structure && !u.transient);
      const fixed = fixedWeaponIds(def);
      const cleared = new Set(Object.keys(save!.cleared));
      const unitIdOf = (id: string) => progress.roster[id]?.unitId ?? placementUnitId(def, id);
      /** Bảo đảm đơn vị có mục trong đội hình đã lưu trước khi đổi đồ, sửa, thăng cấp. */
      const withEntry = (pr: Progress, id: string): Progress => {
        if (pr.roster[id]) return pr;
        const u = players.find((x) => x.id === id)!;
        const ud = unitDef(unitIdOf(id))!;
        const w = fixed.has(id) ? weapon(ud.weaponId) : u.weapon;
        const entry: RosterEntry = { unitId: ud.id, level: u.level ?? 1, exp: u.exp ?? 0, stats: { ...u.stats }, weapon: { weaponId: w.id, durability: fixed.has(id) ? w.durability : u.durability } };
        return { ...pr, roster: { ...pr.roster, [id]: entry } };
      };
      const setProgress = (pr: Progress) => update(withCampaign(save!, def.part, pr));
      const rows: RosterRow[] = players.map((u) => {
        const ud = unitDef(unitIdOf(u.id));
        const cls = classById(classIdOf(progress, u.id, ud?.id));
        const targets = promotionTargets(cls, u.level ?? 1, cleared, progress.inventory.items, ud?.id);
        const isFixed = fixed.has(u.id);
        return {
          id: u.id,
          name: u.name,
          level: u.level ?? 1,
          exp: u.exp ?? 0,
          stats: u.stats,
          className: cls?.name ?? "—",
          weaponName: u.weapon.name,
          wounded: !!progress.roster[u.id]?.wounded,
          durability: u.durability,
          maxDurability: u.weapon.durability,
          fixedWeapon: isFixed,
          promoteTo: targets.map((p) => ({ classId: p.classId, label: `${classById(p.classId)?.name ?? p.classId}${p.item ? ` (dùng ${PROMOTION_ITEMS[p.item]})` : ""}` })),
          canRepair: !isFixed && u.durability < u.weapon.durability && progress.inventory.materials >= RULESET.rules.progress.repairCost,
          equipOptions: isFixed
            ? []
            : progress.inventory.convoy
                .map((it, index) => ({ it, index }))
                .filter(({ it }) => cls?.weaponTypes.includes(weapon(it.weaponId).type) ?? false)
                .map(({ it, index }) => ({ index, label: `${weapon(it.weaponId).name} (bền ${it.durability}/${weapon(it.weaponId).durability})` })),
          bag: (progress.roster[u.id]?.bag ?? []).map((b, index) =>
            isWeaponEntry(b)
              ? { index, label: `${weapon(b.weaponId).name} (bền ${b.durability}/${weapon(b.weaponId).durability})`, canEquip: cls?.weaponTypes.includes(weapon(b.weaponId).type) ?? false }
              : { index, label: `${item(b.itemId).name} (${b.uses}/${item(b.itemId).uses})`, canEquip: false },
          ),
          bagSize: RULESET.rules.progress.bagSize,
          takeOptions: [
            ...(isFixed
              ? []
              : progress.inventory.convoy
                  .map((it, index) => ({ it, index }))
                  .filter(({ it }) => cls?.weaponTypes.includes(weapon(it.weaponId).type) ?? false)
                  .map(({ it, index }) => ({ key: `convoy:${index}`, label: `${weapon(it.weaponId).name} (bền ${it.durability})` }))),
            ...(progress.inventory.goods ?? []).map((g, index) => ({ key: `goods:${index}`, label: `${item(g.itemId).name} (${g.uses}/${item(g.itemId).uses})` })),
          ],
        };
      });
      const stock = shopFor(def.part, def.number, chapterIdsOf(def.part, { main: true }).length);
      const money = progress.inventory.money ?? 0;
      const priceOf = (id: string) => STOCK.find((r) => r.id === id)?.price ?? 0;
      const sellPercent = RULESET.rules.progress.sellPercent;
      const sellValue = (price: number, left: number, full: number) => (full > 0 ? Math.floor((Math.floor((price * Math.min(left, full)) / full) * sellPercent) / 100) : 0);
      const sellables = [
        ...progress.inventory.convoy.map((it, index) => ({ key: `convoy:${index}`, label: `${weapon(it.weaponId).name} (bền ${it.durability})`, price: sellValue(priceOf(it.weaponId), it.durability, weapon(it.weaponId).durability) })),
        ...(progress.inventory.goods ?? []).map((g, index) => ({ key: `goods:${index}`, label: `${item(g.itemId).name} (${g.uses}/${item(g.itemId).uses})`, price: sellValue(priceOf(g.itemId), g.uses, item(g.itemId).uses) })),
      ].filter((r) => r.price > 0);
      const splitKey = (key: string) => {
        const [from, i] = key.split(":");
        return { from: from as "convoy" | "goods", index: Number(i) };
      };
      const bench = benchFor(def, progress);
      const slots: SlotRow[] = openSlots(def).map((slot) => {
        const current = deploy[slot.id] ?? slot.id;
        const label = (id: string, uid: string | undefined) => {
          const ud = unitDef(uid);
          const r = progress.roster[id];
          return `${ud?.name ?? id} · ${isKeyDef(ud) ? `Cấp ${r?.level ?? 1}` : "NPC"}`;
        };
        const taken = new Set(Object.entries(deploy).filter(([k]) => k !== slot.id).map(([, v]) => v));
        return {
          slotId: slot.id,
          current,
          options: [
            { id: slot.id, label: `${label(slot.id, slot.unitId)} (mặc định)` },
            ...bench.filter((b) => !taken.has(b.id) && canStandAt(def, slot, b.unitId)).map((b) => ({ id: b.id, label: label(b.id, b.unitId) })),
          ],
        };
      });
      const heir = players.some((u) => u.id === expHeir) ? expHeir! : (players.find((u) => u.isProtected) ?? players[0])?.id;
      return (
        <Prep
          title={shortTitle(screen.id)}
          expHeir={heir}
          heirOptions={players.map((u) => ({ id: u.id, label: u.name }))}
          onExpHeir={setExpHeir}
          difficulty={difficulty}
          roster={rows}
          slots={slots.filter((sl) => sl.options.length > 1)}
          materials={progress.inventory.materials}
          items={Object.entries(progress.inventory.items ?? {})
            .filter(([, n]) => n > 0)
            .map(([k, n]) => `${PROMOTION_ITEMS[k as keyof typeof PROMOTION_ITEMS] ?? k} ×${n}`)}
          convoy={progress.inventory.convoy.map((it) => `${weapon(it.weaponId).name} (${it.durability})`)}
          repairCost={RULESET.rules.progress.repairCost}
          pairIds={(loaded.setup.supports ?? []).map((l) => l.id)}
          progress={progress}
          available={available(def.number)}
          onView={(ref) => setScreen({ k: "support", ref, back: screen })}
          onPromote={(id, classId) => {
            const pr = withEntry(progress, id);
            const entry = pr.roster[id]!;
            const cls = classById(classIdOf(progress, id, unitIdOf(id)));
            const path = promotionTargets(cls, entry.level, cleared, pr.inventory.items, unitIdOf(id)).find((p) => p.classId === classId);
            const to = classById(path?.classId);
            if (path && to) setProgress(applyPromotion(pr, id, to.id, promotedStats(entry.stats, to), path.item));
          }}
          onRepair={(id) => {
            const pr = withEntry(progress, id);
            const w = pr.roster[id]!.weapon!;
            setProgress(repair(pr, id, w, weapon(w.weaponId).durability, RULESET.rules.progress.repairCost));
          }}
          onEquip={(id, index) => {
            const pr = withEntry(progress, id);
            setProgress(equip(pr, id, index, pr.roster[id]!.weapon!));
          }}
          money={money}
          goods={(progress.inventory.goods ?? []).map((g) => `${item(g.itemId).name} (${g.uses})`)}
          shop={stock.map((e) => ({ key: e.id, label: goodsName(e.id), price: e.price, canBuy: money >= e.price }))}
          sellables={sellables}
          onBuy={(id) => {
            const e = stock.find((x) => x.id === id);
            if (!e) return;
            setProgress(buy(progress, e, e.kind === "weapon" ? { durability: weapon(id).durability } : e.kind === "item" ? { uses: item(id).uses } : {}));
          }}
          onSell={(key) => {
            const { from, index } = splitKey(key);
            const it = from === "convoy" ? progress.inventory.convoy[index] : progress.inventory.goods?.[index];
            if (!it) return;
            const [id, full] = "weaponId" in it ? [it.weaponId, weapon(it.weaponId).durability] : [it.itemId, item(it.itemId).uses];
            setProgress(sell(progress, from, index, priceOf(id), sellPercent, full));
          }}
          onToBag={(id, key) => {
            const { from, index } = splitKey(key);
            setProgress(toBag(withEntry(progress, id), id, from, index, RULESET.rules.progress.bagSize));
          }}
          onToConvoy={(id, index) => setProgress(toConvoy(progress, id, index))}
          onEquipBag={(id, index) => setProgress(equipFromBag(withEntry(progress, id), id, index))}
          onDeploy={(slotId, unitId) => setDeploy((d) => (unitId === slotId ? Object.fromEntries(Object.entries(d).filter(([k]) => k !== slotId)) : { ...d, [slotId]: unitId }))}
          onStart={() => {
            setExpHeir(heir);
            setScreen({ k: "battle", id: screen.id });
          }}
          onBack={() => setScreen({ k: "chapters" })}
        />
      );
    }
    case "battle":
      return (
        <ChapterBattle
          key={screen.id}
          id={screen.id}
          resume={screen.resume}
          save={save!}
          difficulty={difficulty}
          deploy={deploy}
          expHeir={expHeir}
          onExit={() => setScreen({ k: "chapters" })}
          onFinish={(r, report) => {
            if (r.outcome !== "victory" || !report) return;
            const t = parseTrainingId(screen.id);
            if (t) update(withCampaign(save!, t.part, recordTraining(report.progress, trainingStage(t.part, save!.cleared), t.tier)));
            else update(withCampaign(recordClear(save!, screen.id, r.turns, r.achieved), chapter(screen.id).part, report.progress));
            setScreen({ k: "report", id: screen.id, report });
          }}
        />
      );
    case "report": {
      const post = chapter(screen.id).dialogues.post;
      return (
        <Report
          report={screen.report}
          progress={campaignOf(save!, chapter(screen.id).part)}
          available={available(chapter(screen.id).number)}
          newPage={libraryPages().find((p) => p.chapterId === screen.id)}
          onView={(ref) => setScreen({ k: "support", ref, back: screen })}
          onContinue={() => setScreen(post ? { k: "post", id: screen.id } : { k: "chapters" })}
        />
      );
    }
  }
}


function ChapterBattle({
  id,
  resume,
  save,
  difficulty,
  deploy,
  expHeir,
  onFinish,
  onExit,
}: {
  id: string;
  /** Mở lại trận đang dở: dựng bằng tiến trình, đội hình lúc vào trận rồi chạy lại nhật ký lệnh. */
  resume?: Suspended;
  save: SaveData;
  difficulty: Difficulty;
  deploy: Record<string, string>;
  expHeir?: string;
  onFinish: (r: BattleResult, report?: VictoryReport) => void;
  onExit: () => void;
}) {
  // Nạp một lần khi vào trận; tiến trình đổi sau khi thắng không làm dựng lại trận đang mở.
  const [startProgress] = useState(() => resume?.progress ?? campaignOf(save, chapter(id).part));
  const [loaded] = useState(() =>
    loadChapter(id, { progress: startProgress, difficulty, deploy: resume?.deploy ?? deploy, expHeir: resume ? resume.expHeir : expHeir, cleared: save.cleared, def: trainingFor(id, save) }),
  );
  const [fingerprint] = useState(() => fingerprintOf(loaded.def));
  // Mỗi lần vào trận (kể cả "Đánh lại") rút seed mới cho đồ ghé được: đồ ngẫu nhiên lần này có, lần sau có thể không.
  const seed = useRef(resume?.lootSeed ?? newLootSeed());
  // Trận dở chỉ mở lại khi nội dung chương chưa đổi và chạy lại được; không thì vào lần mới.
  const [resumeState] = useState<BattleState | null>(() => {
    if (!resume || resume.fingerprint !== fingerprint) return null;
    try {
      const s = replay(loaded.setup, loaded.initial(resume.lootSeed), resume.log);
      return s.outcome === "ongoing" ? s : null;
    } catch {
      return null;
    }
  });
  const restarted = useRef(false);
  const initial = useCallback(
    (fresh?: boolean) => {
      if (fresh) {
        restarted.current = true;
        seed.current = newLootSeed();
      }
      return resumeState && !restarted.current ? resumeState : loaded.initial(seed.current);
    },
    [loaded, resumeState],
  );
  const onProgress = useCallback(
    (s: BattleState) => {
      if (s.outcome !== "ongoing") return clearSuspended();
      if (!s.log.length) return;
      writeSuspended({
        version: 1,
        chapterId: id,
        part: loaded.def.part,
        fingerprint,
        progress: startProgress,
        deploy: resume?.deploy ?? deploy,
        ...((resume ? resume.expHeir : expHeir) !== undefined ? { expHeir: resume ? resume.expHeir : expHeir } : {}),
        lootSeed: seed.current,
        turn: s.turn,
        log: s.log,
      });
    },
    [id, loaded, fingerprint, startProgress, resume, deploy, expHeir],
  );
  return (
    <BattleScreen
      setup={loaded.setup}
      initial={initial}
      resumed={!!resumeState}
      onProgress={onProgress}
      title={loaded.def.training ? loaded.def.title : `${loaded.def.side ? "Ngoại truyện" : `Ch.${loaded.def.number}`} · ${loaded.def.title.split(" — ")[0]}`}
      objectives={loaded.objectives}
      hints={loaded.def.hints}
      onFinish={(r) =>
        onFinish(
          r,
          r.outcome === "victory"
            ? settleVictory(RULESET.rules, startProgress, loaded.setup, loaded.initial(), r.state, {
                legacy: loaded.legacy,
                fixedWeapon: fixedWeaponIds(loaded.def),
                unitIdOf: (uid) => startProgress.roster[uid]?.unitId ?? placementUnitId(loaded.def, uid),
                rewards: rewardsFor(loaded.def, r.achieved),
                weaponOf: weapon,
              })
            : undefined,
        )
      }
      onExit={onExit}
      sceneOf={sceneById}
    />
  );
}

function Title({ save, onContinue, onNew, onAccount }: { save: SaveData | null; onContinue: () => void; onNew: () => void; onAccount: () => void }) {
  return (
    <div className="scene-cham">
      <main className="mx-auto flex min-h-dvh max-w-xl flex-col justify-center gap-8 px-6 py-12 text-center">
        <div className="space-y-3">
          <h1>
            <Logo priority className="mx-auto h-auto w-full max-w-md" />
          </h1>
          <p className="text-lg">Bảy phần sử Việt, từ Bạch Đằng 938</p>
          <p className="text-sm text-giay-cu/70">Bản chơi thử: đủ 12 chương Phần I (938–951) và các chương đầu Phần II (966–982).</p>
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
          <AccountBadge onOpen={onAccount} />
          <Link href="/" className="text-sm text-giay-cu/70 underline">
            Về trang đầu
          </Link>
        </div>
      </main>
    </div>
  );
}

function NameForm({ initial, onSubmit, onBack }: { initial: string; onSubmit: (name: string) => void; onBack: () => void }) {
  const [value, setValue] = useState(initial);
  const [error, setError] = useState<string | null>(null);
  return (
    <main className="mx-auto flex min-h-dvh max-w-xl flex-col justify-center gap-6 px-6 py-12">
      <h1 className="text-3xl font-bold text-son">Mở sách Sơn Hà Lục</h1>
      <p className="leading-relaxed">
        Mỗi phần theo một nhân vật lịch sử: Ngô Quyền, Đinh Bộ Lĩnh, Lê Hoàn… Bạn cầm quân cùng họ qua những trận đánh mà sử đã chép.
        Tên dưới đây chỉ dùng để đánh dấu bản lưu.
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
        <label htmlFor="ten-nguoi-choi" className="font-semibold">
          Tên người chơi
        </label>
        <input
          id="ten-nguoi-choi"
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

function ChapterSelect({
  save,
  part,
  difficulty,
  onPart,
  onPick,
  suspended,
  onResume,
  onDropSuspended,
  onLibrary,
  onBack,
}: {
  save: SaveData;
  part: number;
  difficulty: Difficulty;
  onPart: (part: number) => void;
  onPick: (id: string) => void;
  suspended: Suspended | null;
  onResume: (s: Suspended) => void;
  onDropSuspended: () => void;
  onLibrary: () => void;
  onBack: () => void;
}) {
  const info = partInfo(part);
  const parts = PARTS.filter((p) => partUnlocked(p.part));
  const bonus = chronicleExpBonus(RULESET.rules, sealsBesides(part, save.cleared));
  return (
    <main className="mx-auto flex min-h-dvh max-w-2xl flex-col gap-6 px-5 py-8">
      <header className="flex flex-wrap items-baseline justify-between gap-2">
        <h1 className="text-3xl font-bold text-son">
          Phần {info.roman} · {info.name}
        </h1>
        <span className="text-sm text-dam">
          {save.playerName} · Độ khó {DIFFICULTY_LABEL[difficulty].name}
        </span>
      </header>
      <p className="text-sm text-dam" data-testid="legacy">
        Ấn Biên niên: {PARTS.filter((p) => partSealed(p.part, save.cleared)).length}/{PARTS.length}
        {bonus > 0 ? ` · Di sản Biên niên: +${bonus}% EXP ở phần này` : ""}
      </p>
      {parts.length > 1 && (
        <nav className="flex flex-wrap gap-2" aria-label="Phần">
          {parts.map((p) => (
            <button key={p.part} className={p.part === part ? "btn" : "btn-ghost"} aria-current={p.part === part ? "page" : undefined} onClick={() => onPart(p.part)} data-testid={`part-${p.part}`}>
              Phần {p.roman} · {p.years}
            </button>
          ))}
        </nav>
      )}
      {suspended && (
        <section aria-labelledby="tran-do" className="flex flex-col gap-2 rounded border border-son p-4" data-testid="suspended">
          <h2 id="tran-do" className="text-lg font-semibold">
            Trận đang dở
          </h2>
          <p className="text-sm">
            {suspendedLabel(suspended.chapterId)} · đang ở lượt {suspended.turn}. Vào chương khác thì trận này bị bỏ.
          </p>
          <div className="flex flex-wrap gap-2">
            <button className="btn" onClick={() => onResume(suspended)} autoFocus data-testid="resume">
              Đánh tiếp
            </button>
            <button className="btn-ghost" onClick={onDropSuspended} data-testid="drop-suspended">
              Bỏ trận này
            </button>
          </div>
        </section>
      )}
      <ol className="flex flex-col gap-3" aria-label="Chương">
        {chaptersOf(part).map((c) => {
          const rec = save.cleared[c.id];
          const open = chapterUnlocked(c.id, save.cleared);
          const total = 1 + c.objectives.secondary.length + c.objectives.character.length + c.objectives.mastery.length;
          return (
            <li key={c.id}>
              <button
                className="flex w-full flex-col gap-1 rounded border border-dam/40 p-4 text-left hover:border-son focus-visible:outline-2 focus-visible:outline-son disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:border-dam/40"
                onClick={() => onPick(c.id)}
                disabled={!open}
                data-testid={`chapter-${c.id}`}
              >
                <span className="flex items-baseline justify-between gap-2">
                  <span className="text-lg font-semibold">
                    {chapterLabel(c)}: {c.title.split(" — ")[0]}
                  </span>
                  {!open && <span className="text-sm text-dam">Thắng chương trước để mở</span>}
                  {rec && (
                    <span className="text-sm text-son" data-testid={`cleared-${c.id}`}>
                      Đã thắng · {rec.achieved.length}/{total} nhiệm vụ
                    </span>
                  )}
                </span>
                {open && <span className="text-sm text-dam">{c.context}</span>}
              </button>
            </li>
          );
        })}
      </ol>
      <TrainingGround save={save} part={part} onPick={onPick} />
      <p className="text-sm text-dam">
        Chương mở lần lượt khi thắng chương trước. Muốn thử lõi chiến đấu trên bản đồ trống: <Link href="/game/test" className="underline">trận thử</Link>.
      </p>
      <div className="flex flex-wrap gap-2">
        <button className="btn-ghost" onClick={onLibrary}>
          Thư viện Sơn Hà Lục
        </button>
        <button className="btn-ghost" onClick={onBack}>
          Về màn đầu
        </button>
      </div>
    </main>
  );
}

/** Tên ngắn của trận dở cho ô "Trận đang dở". */
function suspendedLabel(id: string): string {
  const c = loadedChapters().find((x) => x.id === id);
  if (c) return `${chapterLabel(c)}: ${c.title.split(" — ")[0]}`;
  const t = parseTrainingId(id);
  return t ? `Diễn võ trường · ${tierName(t.tier)}` : id;
}

/** Cảnh hội thoại không tồn tại (content:check đã chặn, đây chỉ là chốt an toàn): đi tiếp ngay. */
function SkipTo({ onDone }: { onDone: () => void }) {
  useEffect(onDone, [onDone]);
  return null;
}

/** Diễn võ trường của phần: mở sau khi thắng Chương 1; ba mức, thưởng giảm dần khi đánh lại trong cùng chặng. */
function TrainingGround({ save, part, onPick }: { save: SaveData; part: number; onPick: (id: string) => void }) {
  const stage = trainingStage(part, save.cleared);
  const progress = campaignOf(save, part);
  return (
    <section aria-labelledby="dien-vo" className="flex flex-col gap-2 rounded border border-dam/40 p-4" data-testid="training">
      <h2 id="dien-vo" className="text-lg font-semibold">
        Diễn võ trường
      </h2>
      {stage < 1 ? (
        <p className="text-sm text-dam">Thắng Chương 1 để mở. Thao luyện là hư cấu, để nhân vật chủ chốt lên cấp và kiếm tiền.</p>
      ) : (
        <>
          <p className="text-sm text-dam">Thao luyện (hư cấu) với quân diễn võ theo cấp đội hình. Thua không mất gì; EXP của binh lính thao luyện chuyển cho người nhận EXP phụ.</p>
          <div className="flex flex-wrap gap-2">
            {TRAINING_TIERS.map((t) => {
              const r = trainingReward(progress, stage, t);
              return (
                <button key={t} className="btn-ghost" onClick={() => onPick(trainingId(part, t))} data-testid={`training-${t}`}>
                  {tierName(t)} · {r.money} quan{r.materials ? ` · ${r.materials} vật liệu` : ""}
                </button>
              );
            })}
          </div>
        </>
      )}
    </section>
  );
}
