import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { nextAllyCommand, nextEnemyCommand } from "../../../src/core/ai/ai";
import { alive, applyCommand, createBattle, type BattleState, type Command } from "../../../src/core/turn/battle";
import { newTestBattle, TEST_SETUP } from "../../../src/data/test-battle";
import { mkSetup, mkUnit, OPEN_5X5 } from "../../helpers/units";

const enemyPhase = (s: BattleState) => ({ ...s, phase: "enemy" as const });

describe("AI địch", () => {
  it("đánh được thì đánh, ưu tiên đòn kết liễu", () => {
    const setup = mkSetup(OPEN_5X5);
    const s = enemyPhase(
      createBattle(
        [
          mkUnit("tank", "player", [2, 2], { stats: { hp: 40, def: 10 } }),
          mkUnit("weak", "player", [0, 4], { hp: 2 }),
          mkUnit("e", "enemy", [2, 4], { stats: { dex: 30 } }),
        ],
        { seed: 1, morale: 50, playerSupply: 10 },
      ),
    );
    const cmd = nextEnemyCommand(setup, s);
    assert.equal(cmd.type, "act");
    assert.deepEqual(cmd.type === "act" && cmd.action, { kind: "attack", targetId: "weak" });
  });

  it("hold: không rời ô, chỉ đánh mục tiêu trong tầm", () => {
    const setup = mkSetup(OPEN_5X5);
    const s = enemyPhase(
      createBattle([mkUnit("p", "player", [0, 0]), mkUnit("e", "enemy", [3, 3], { behavior: "hold" })], { seed: 1, morale: 50, playerSupply: 10 }),
    );
    const cmd = nextEnemyCommand(setup, s);
    assert.deepEqual(cmd, { type: "act", unitId: "e", to: [3, 3], action: { kind: "wait" } });
  });

  it("guard-area chưa kích hoạt thì đứng yên; kích hoạt rồi thì xông lên", () => {
    const setup = mkSetup(OPEN_5X5);
    const units = [mkUnit("p", "player", [0, 0]), mkUnit("g", "enemy", [4, 4], { behavior: "guard-area", guardArea: [[3, 3]] })];
    const idle = nextEnemyCommand(setup, enemyPhase(createBattle(units, { seed: 1, morale: 50, playerSupply: 10 })));
    assert.deepEqual(idle.type === "act" && idle.to, [4, 4]);
    const awake = createBattle(units, { seed: 1, morale: 50, playerSupply: 10 });
    awake.units[1]!.triggered = true;
    const go = nextEnemyCommand(setup, enemyPhase(awake));
    assert.notDeepEqual(go.type === "act" && go.to, [4, 4]);
  });

  it("charge: tiến về phía địch khi chưa đánh tới", () => {
    const setup = mkSetup([".........."]);
    const s = enemyPhase(createBattle([mkUnit("p", "player", [0, 0]), mkUnit("e", "enemy", [9, 0], { stats: { mov: 3 } })], { seed: 1, morale: 50, playerSupply: 10 }));
    const cmd = nextEnemyCommand(setup, s);
    assert.deepEqual(cmd.type === "act" && cmd.to, [6, 0]);
  });

  it("tất định và luôn hợp lệ trên trận thử, qua nhiều seed", () => {
    for (let seed = 1; seed <= 30; seed++) {
      let s = newTestBattle(seed);
      for (let step = 0; step < 400 && s.outcome === "ongoing"; step++) {
        let cmd: Command;
        if (s.phase === "enemy") {
          cmd = nextEnemyCommand(TEST_SETUP, s);
          assert.deepEqual(nextEnemyCommand(TEST_SETUP, s), cmd, "cùng trạng thái, cùng lệnh");
        } else {
          // Người chơi giả: mọi đơn vị đứng chờ tại chỗ, rồi kết thúc lượt.
          const mine = alive(s, "player").filter((u) => !u.acted);
          const u = mine[0];
          cmd = u ? { type: "act", unitId: u.id, to: u.pos, action: { kind: "wait" } } : { type: "end-turn" };
        }
        s = applyCommand(TEST_SETUP, s, cmd).state; // ném lỗi nếu AI ra lệnh sai luật
      }
      assert.notEqual(s.outcome, "victory", "người chơi đứng yên thì không thể thắng");
    }
  });

  it("NPC tự hành phe ta: máy đánh quân địch ở lượt ta, bỏ qua quân người chơi điều khiển, xong thì end-turn", () => {
    const setup = mkSetup(OPEN_5X5);
    let s = createBattle(
      [mkUnit("p", "player", [0, 0]), mkUnit("ally", "player", [2, 2], { auto: true, stats: { dex: 30 } }), mkUnit("e", "enemy", [2, 4], { hp: 2 })],
      { seed: 1, morale: 50, playerSupply: 10 },
    );
    const cmd = nextAllyCommand(setup, s);
    assert.equal(cmd.type === "act" && cmd.unitId, "ally");
    assert.deepEqual(cmd.type === "act" && cmd.action, { kind: "attack", targetId: "e" });
    s = applyCommand(setup, s, cmd).state;
    assert.deepEqual(nextAllyCommand(setup, s), { type: "end-turn" });
    // Lượt địch không điều khiển NPC phe ta.
    assert.deepEqual(nextAllyCommand(setup, enemyPhase(s)), { type: "end-turn" });
  });
});
