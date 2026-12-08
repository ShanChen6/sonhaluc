import "../helpers/content";
import assert from "node:assert/strict";
import { test } from "node:test";
import { emptyProgress } from "../../src/core/progress/campaign";
import { loadChapter } from "../../src/data/chapters";
import { parseTrainingId, recordTraining, trainingDef, trainingId, trainingReward, trainingStage } from "../../src/data/training";

const stats = { hp: 30, atk: 10, def: 8, res: 3, dex: 10, spd: 10, lck: 5, mov: 5 };
const cleared = { "p1-ch01": { bestTurns: 6, achieved: ["main"] }, "p1-ch03": { bestTurns: 8, achieved: ["main"] } };

test("Diễn võ trường: id, chặng theo số chương đã thắng", () => {
  assert.deepEqual(parseTrainingId(trainingId(3, "hard")), { part: 3, tier: "hard" });
  assert.equal(parseTrainingId("p1-ch01"), null);
  assert.equal(trainingStage(1, {}), 0);
  assert.equal(trainingStage(1, cleared), 2);
});

test("Diễn võ trường: chỉ nhân vật chủ chốt đã gặp; quân diễn võ theo cấp trung bình và mức; đội ít thì thêm binh lính thao luyện (NPC)", () => {
  const progress = { ...emptyProgress(), roster: { "ngo-quyen": { unitId: "ngo-quyen", level: 6, exp: 0, stats } } };
  const one = trainingDef(1, "normal", progress, { "p1-ch01": cleared["p1-ch01"] });
  const keys = one.player.filter((p) => !p.id.startsWith("binh-thao-luyen"));
  assert.deepEqual(keys.map((p) => p.id), ["ngo-quyen"]);
  assert.equal(one.player.length, 3, "thêm 2 binh lính thao luyện cho đủ 3");
  const s = loadChapter(one.id, { progress, def: one, cleared }).initial();
  assert.equal(s.units.find((u) => u.id === "binh-thao-luyen-1")!.transient, true);
  const foes = s.units.filter((u) => u.faction === "enemy");
  assert.equal(foes.length, 4, "mức Vừa: hơn số người xuất trận 1");
  assert.ok(foes.every((u) => u.level === 6));
  const easy = loadChapter(one.id, { progress, def: trainingDef(1, "easy", progress, cleared), cleared }).initial().units.filter((u) => u.faction === "enemy");
  assert.ok(foes[0]!.stats.hp > easy[0]!.stats.hp, "cấp cao hơn thì chỉ số cao hơn");
  const two = trainingDef(1, "hard", progress, cleared);
  assert.ok(two.player.some((p) => p.id === "duong-tam-kha") && two.player.some((p) => p.id === "dinh-cong-tru"));
  assert.equal(two.player[0]!.id, "ngo-quyen", "nhân vật chính đứng đầu");
});

test("Diễn võ trường: tiền giảm dần khi đánh lại cùng mức trong cùng chặng, vật liệu rèn chỉ lần đầu; sang chặng mới thì đếm lại", () => {
  let pr = emptyProgress();
  const first = trainingReward(pr, 2, "normal");
  assert.ok(first.money > 0 && first.materials > 0);
  pr = recordTraining(pr, 2, "normal");
  const again = trainingReward(pr, 2, "normal");
  assert.ok(again.money < first.money);
  assert.equal(again.materials, 0);
  for (let i = 0; i < 10; i++) pr = recordTraining(pr, 2, "normal");
  assert.ok(trainingReward(pr, 2, "normal").money > 0, "không xuống 0");
  assert.deepEqual(trainingReward(pr, 3, "normal"), first);
  assert.deepEqual(trainingReward(pr, 2, "easy"), trainingReward(emptyProgress(), 2, "easy"), "mức khác đếm riêng");
});
