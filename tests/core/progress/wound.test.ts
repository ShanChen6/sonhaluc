import assert from "node:assert/strict";
import { test } from "node:test";
import { emptyProgress, treatWound, type Progress } from "../../../src/core/progress/campaign";

const isHeal = (id: string) => id === "thuoc-tri-thuong";
const base = (): Progress => {
  const p = emptyProgress();
  return {
    ...p,
    roster: { a: { level: 1, exp: 0, stats: { hp: 20, atk: 5, skl: 5, spd: 5, def: 5, res: 5, mov: 5, lck: 5 } as never, wounded: true, bag: [{ itemId: "thuoc-tri-thuong", uses: 1 }] } },
    inventory: { ...p.inventory, goods: [{ itemId: "thuoc-tri-thuong", uses: 3 }] },
  };
};

test("chữa bị thương: dùng thuốc trong túi trước, hết lượt thì bỏ khỏi túi", () => {
  const p = treatWound(base(), "a", isHeal);
  assert.equal(p.roster.a?.wounded, undefined);
  assert.deepEqual(p.roster.a?.bag, []);
  assert.deepEqual(p.inventory.goods, [{ itemId: "thuoc-tri-thuong", uses: 3 }]);
});

test("chữa bị thương: túi không có thì lấy kho; không thuốc hay không bị thương thì giữ nguyên", () => {
  const b = base();
  const p = treatWound({ ...b, roster: { a: { ...b.roster.a!, bag: [] } } }, "a", isHeal);
  assert.equal(p.roster.a?.wounded, undefined);
  assert.deepEqual(p.inventory.goods, [{ itemId: "thuoc-tri-thuong", uses: 2 }]);
  const none = { ...b, roster: { a: { ...b.roster.a!, bag: [] } }, inventory: { ...b.inventory, goods: [] } };
  assert.equal(treatWound(none, "a", isHeal), none);
  const healthy = treatWound(p, "a", isHeal);
  assert.equal(healthy, p);
});
