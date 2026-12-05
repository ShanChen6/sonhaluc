// Kỹ năng riêng của nhân vật (GDD 4.0, 4.1). Số là số tạm, cân bằng sau.
// Hàm thuần: nhận đơn vị và vị trí, trả số cộng/giảm. `battle.ts` ghép chúng vào CombatContext.

import { manhattan, terrainAt, type Pos } from "../grid/grid";
import type { Grid, RuleSet, UnitState } from "../types";

export const SKILL = {
  /** Ngô Quyền: giảm sát thương lâu thuyền cho đồng minh trong 2 ô; con nước đổi thì Sĩ khí +5. */
  hieuLenh: "hieu-lenh-bach-dang",
  /** Dương Tam Kha: đứng trên ô công sự (lũy, cổng, đồn, điện) nhận ít sát thương hơn. */
  giuThanh: "giu-thanh-co-thu",
  /** Đinh Công Trứ: mở giao tranh từ ô cao (đồi, núi, lũy) gây thêm sát thương; đồng minh đứng kề giảm tiêu hao Lương thảo. */
  hoanChau: "quan-hoan-chau",
  /** Thủy tướng ven sông: đánh thuyền nhẹ, thuyền vận tải gây thêm sát thương. */
  canQuet: "can-quet-mat-nuoc",
  /** Phạm Lệnh Công: đồng minh đứng kề không bị địch nhắm tới. */
  cheCho: "che-cho-dong-chinh",
  /** Ngô Xương Ngập: đồng minh đứng kề nhận ít sát thương hơn. */
  dongDich: "dong-dich-truong",
  /** Ngô Xương Văn: một lần mỗi trận, chiêu dụ một địch thường đứng kề khi Sĩ khí ta đủ cao. */
  quayGiao: "quay-giao-tu-liem",
  /** Quân sư: một lần mỗi trận, ghi tên một đồng minh; người đó hạ chỉ huy địch thì Sĩ khí tăng thêm. */
  ghiSu: "ghi-vao-su-sach",
} as const;

export const SKILL_NUM = {
  giuThanhReduce: 2,
  hoanChauDamage: 2,
  hoanChauSupplyRelief: 1,
  canQuetDamage: 2,
  dongDichReduce: 1,
  quayGiaoMorale: 60,
} as const;

export const has = (u: UnitState, skill: string): boolean =>
  !!u.skills?.includes(skill);

const living = (units: readonly UnitState[]) =>
  units.filter((u) => u.hp > 0 && !u.gone);

/** Sát thương cộng thêm khi `me` (đứng ở `myPos`) đánh `foe`. `initiating`: `me` là bên mở giao tranh. */
export function skillDamageBonus(
  grid: Grid,
  set: RuleSet,
  me: UnitState,
  myPos: Pos,
  foe: UnitState,
  initiating: boolean,
): number {
  let b = 0;
  if (
    initiating &&
    has(me, SKILL.hoanChau) &&
    terrainAt(grid, set, myPos[0], myPos[1]).tags.includes("high-ground")
  )
    b += SKILL_NUM.hoanChauDamage;
  if (
    has(me, SKILL.canQuet) &&
    (foe.moveType === "boat-light" || foe.weapon.type === "boat-transport")
  )
    b += SKILL_NUM.canQuetDamage;
  return b;
}

/** Sát thương giảm cho `defender` đứng ở `defPos` (không gồm Hiệu lệnh và Support). */
export function skillReduction(
  grid: Grid,
  set: RuleSet,
  units: readonly UnitState[],
  defender: UnitState,
  defPos: Pos,
): number {
  let r = 0;
  if (
    has(defender, SKILL.giuThanh) &&
    terrainAt(grid, set, defPos[0], defPos[1]).tags.includes("fortification")
  )
    r += SKILL_NUM.giuThanhReduce;
  const heir = living(units).some(
    (u) =>
      u.id !== defender.id &&
      u.faction === defender.faction &&
      has(u, SKILL.dongDich) &&
      manhattan(u.pos, defPos) === 1,
  );
  if (heir) r += SKILL_NUM.dongDichReduce;
  return r;
}

/** Đơn vị được Phạm Lệnh Công che (đứng kề ông, không phải chính ông): địch không nhắm tới được. */
export function isShielded(units: readonly UnitState[], u: UnitState): boolean {
  return living(units).some(
    (p) =>
      p.id !== u.id &&
      p.faction === u.faction &&
      has(p, SKILL.cheCho) &&
      manhattan(p.pos, u.pos) === 1,
  );
}

/** Lương thảo bớt đi mỗi lượt nhờ Quân Hoan Châu: mỗi đồng minh đứng kề Đinh Công Trứ bớt 1. */
export function supplyRelief(
  units: readonly UnitState[],
  faction: UnitState["faction"],
): number {
  const mine = living(units).filter((u) => u.faction === faction);
  let n = 0;
  for (const c of mine.filter((u) => has(u, SKILL.hoanChau)))
    n +=
      mine.filter(
        (u) => u.id !== c.id && !u.structure && manhattan(u.pos, c.pos) === 1,
      ).length * SKILL_NUM.hoanChauSupplyRelief;
  return n;
}
