import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { createRng } from "../../src/core/rng";

describe("createRng", () => {
  it("cùng seed cho cùng chuỗi số", () => {
    const a = createRng(42);
    const b = createRng(42);
    for (let i = 0; i < 100; i++) assert.equal(a.next(), b.next());
  });

  it("seed khác cho chuỗi khác", () => {
    const a = createRng(1);
    const b = createRng(2);
    const sa = Array.from({ length: 10 }, () => a.next());
    const sb = Array.from({ length: 10 }, () => b.next());
    assert.notDeepEqual(sa, sb);
  });

  it("next() nằm trong [0, 1)", () => {
    const r = createRng(7);
    for (let i = 0; i < 10_000; i++) {
      const x = r.next();
      assert.ok(x >= 0 && x < 1, `ngoài khoảng: ${x}`);
    }
  });

  it("int() gồm cả hai đầu và không vượt khoảng", () => {
    const r = createRng(123);
    const seen = new Set<number>();
    for (let i = 0; i < 5_000; i++) {
      const x = r.int(1, 6);
      assert.ok(x >= 1 && x <= 6);
      seen.add(x);
    }
    assert.deepEqual([...seen].sort(), [1, 2, 3, 4, 5, 6]);
  });

  it("int() từ chối khoảng sai", () => {
    const r = createRng(0);
    assert.throws(() => r.int(5, 1), RangeError);
    assert.throws(() => r.int(0.5, 2), RangeError);
  });

  it("roll() ở 0 và 100 là chắc chắn", () => {
    const r = createRng(9);
    for (let i = 0; i < 200; i++) {
      assert.equal(r.roll(0), false);
      assert.equal(r.roll(100), true);
    }
  });

  it("khôi phục từ state() tiếp tục đúng chuỗi", () => {
    const a = createRng(2026);
    for (let i = 0; i < 37; i++) a.next();
    const b = createRng(a.state());
    for (let i = 0; i < 50; i++) assert.equal(a.next(), b.next());
  });

  it("từ chối seed không hữu hạn", () => {
    assert.throws(() => createRng(Number.NaN), RangeError);
  });
});
