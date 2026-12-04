import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { posKey } from "../../../src/core/grid/grid";
import { attackTiles, pathTo, reachable, tilesInRange } from "../../../src/core/grid/pathfinding";
import { mkSetup, mkUnit, OPEN_5X5 } from "../../helpers/units";

describe("reachable", () => {
  it("đồng bằng: vùng đi là hình thoi bán kính MOV", () => {
    const setup = mkSetup(OPEN_5X5);
    const u = mkUnit("a", "player", [2, 2], { stats: { mov: 2 } });
    const r = reachable(setup.grid, setup.set, [u], u);
    assert.equal(r.cost.size, 13);
    assert.equal(r.cost.get(posKey([2, 0])), 2);
    assert.equal(r.cost.has(posKey([0, 0])), false);
  });

  it("rừng tốn 2 MOV với bộ binh", () => {
    const setup = mkSetup([".f...", "....."]);
    const u = mkUnit("a", "player", [0, 0], { stats: { mov: 2 } });
    const r = reachable(setup.grid, setup.set, [u], u);
    assert.equal(r.cost.get(posKey([1, 0])), 2);
    assert.equal(r.cost.has(posKey([2, 0])), false);
  });

  it("kỵ binh không lên núi, bộ binh không xuống sông sâu", () => {
    const setup = mkSetup(["M.R"]);
    const cav = mkUnit("c", "player", [1, 0], { moveType: "cavalry", stats: { mov: 5 } });
    const r = reachable(setup.grid, setup.set, [cav], cav);
    assert.equal(r.cost.has(posKey([0, 0])), false);
    assert.equal(r.cost.has(posKey([2, 0])), false);
  });

  it("đi xuyên đồng đội, không xuyên địch, không dừng trên ô có người", () => {
    const setup = mkSetup(["....."]);
    const a = mkUnit("a", "player", [0, 0], { stats: { mov: 4 } });
    const ally = mkUnit("b", "player", [1, 0]);
    const foe = mkUnit("e", "enemy", [3, 0]);
    const r = reachable(setup.grid, setup.set, [a, ally, foe], a);
    assert.equal(r.cost.has(posKey([1, 0])), false, "không dừng trên đồng đội");
    assert.equal(r.cost.get(posKey([2, 0])), 2, "đi xuyên đồng đội");
    assert.equal(r.cost.has(posKey([4, 0])), false, "không xuyên địch");
  });

  it("pathTo trả về đường đi liền mạch từ đầu tới đích", () => {
    const setup = mkSetup(OPEN_5X5);
    const u = mkUnit("a", "player", [0, 0]);
    const r = reachable(setup.grid, setup.set, [u], u);
    const path = pathTo(r, u.pos, [2, 3])!;
    assert.deepEqual(path[0], [0, 0]);
    assert.deepEqual(path.at(-1), [2, 3]);
    assert.equal(path.length, 6);
  });
});

describe("tầm đánh", () => {
  it("cung tầm 2–2 không đánh ô kề", () => {
    const setup = mkSetup(OPEN_5X5);
    const tiles = tilesInRange(setup.grid, [2, 2], [2, 2]).map(posKey);
    assert.equal(tiles.includes(posKey([2, 1])), false);
    assert.equal(tiles.includes(posKey([2, 0])), true);
    assert.equal(tiles.includes(posKey([3, 1])), true);
  });

  it("vùng đánh bao quanh vùng đi", () => {
    const setup = mkSetup(OPEN_5X5);
    const u = mkUnit("a", "player", [0, 0], { stats: { mov: 1 } });
    const r = reachable(setup.grid, setup.set, [u], u);
    const at = attackTiles(setup.grid, r, [1, 1]);
    assert.ok(at.has(posKey([2, 0])));
    assert.ok(!at.has(posKey([3, 0])));
  });
});
