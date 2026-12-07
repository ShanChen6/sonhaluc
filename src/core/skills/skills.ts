// Kỹ năng riêng của nhân vật (GDD 4.0–4.2). Số là số tạm, cân bằng sau.
// Hàm thuần: nhận đơn vị, vị trí và trạng thái cần thiết, trả số cộng/giảm. `battle.ts` ghép chúng vào CombatContext.

import { manhattan, terrainAt, type Pos } from "../grid/grid";
import { sideOf } from "../types";
import type { Faction, Side, Grid, RuleSet, UnitState } from "../types";

export const SKILL = {
  // Phần I
  /** Ngô Quyền: giảm sát thương lâu thuyền cho đồng minh trong 2 ô; con nước đổi thì Sĩ khí +5. */
  hieuLenh: "hieu-lenh-bach-dang",
  /** Dương Tam Kha: đứng trên ô công sự (lũy, cổng, đồn, điện) nhận ít sát thương hơn. */
  giuThanh: "giu-thanh-co-thu",
  /** Đinh Công Trứ: mở giao tranh từ ô cao gây thêm sát thương; đồng minh đứng kề giảm tiêu hao Lương thảo. */
  hoanChau: "quan-hoan-chau",
  /** Thủy tướng ven sông: đánh thuyền nhẹ, thuyền vận tải gây thêm sát thương. */
  canQuet: "can-quet-mat-nuoc",
  /** Phạm Lệnh Công: đồng minh đứng kề không bị địch nhắm tới. */
  cheCho: "che-cho-dong-chinh",
  /** Ngô Xương Ngập: đồng minh đứng kề nhận ít sát thương hơn. */
  dongDich: "dong-dich-truong",
  /** Ngô Xương Văn: một lần mỗi trận, chiêu dụ một địch thường đứng kề khi Sĩ khí ta đủ cao. */
  quayGiao: "quay-giao-tu-liem",
  // Phần II
  /** Đinh Bộ Lĩnh: hạ địch thì Sĩ khí tăng thêm. */
  vanThang: "van-thang-vuong",
  /** Nguyễn Bặc: đứng trên công sự nhận ít sát thương hơn; đầu lượt có đồng minh đứng kề thì Sĩ khí tăng. */
  truCot: "tru-cot-trieu-cuong",
  /** Đinh Liễn: đứng kề Đinh Bộ Lĩnh thì gây thêm sát thương. */
  conTruong: "con-truong-cung-gian-kho",
  /** Trần Lãm: đầu lượt ta, Sĩ khí phe ta hồi thêm khi còn dưới mức khởi đầu. */
  nghiaPhu: "nghia-phu",
  /** Phạm Phòng Át: đứng kề chủ tướng (lord) thì nhận ít sát thương hơn. */
  thanVe: "than-ve",
  /** Lê Hoàn: Sĩ khí phe mình dưới mức cao, hoặc đang thiếu lương, thì mạnh hơn cả công lẫn thủ. */
  thapDao: "thap-dao-ganh-son-ha",
  /** Phạm Hạp: đứng trên núi đá, vách, đầm lầy nhận ít sát thương hơn. */
  vachDa: "vach-da-hoa-lu",
  /** Phạm Cự Lạng: đứng kề chủ tướng hoặc giữ cổng, ô hẹp thì mạnh hơn cả công lẫn thủ. */
  nghiaLon: "nghia-lon-truoc-danh-phan",
  /** Lệnh chung của chương có `fire` (Ch.8 Phần II): cung nỏ đốt thuyền, lửa lan theo chiều gió. */
  hoaCong: "hoa-cong",
  // Phần 1 (thiết kế 10 phần)
  /** Dương Như Ngọc: hồi HP cho một đồng minh đứng kề (lệnh chủ động, dùng mỗi lượt). */
  anDan: "an-dan",
  // Phần 3
  /** Hồng Hiến: còn trên bàn cờ thì bảng trận báo trước hướng gió 2 lượt tới. */
  thienVan: "thien-van",
  // Phần 4
  /** Lý Công Uẩn (bản tạm của Thiên Đô Chiếu): mỗi đồng minh đứng trong 2 ô bớt 1 Lương thảo tiêu hao mỗi lượt. */
  thienDo: "thien-do-chieu",
  /** Vạn Hạnh: trận đêm, sương mù thì nhìn thấy địch trong ít nhất 4 ô quanh mình. */
  samKy: "sam-ky",
  /** Lê Phụng Hiểu: đánh địch có Phòng thủ cao hơn mình thì gây thêm sát thương (cả công trình). */
  banSon: "than-luc-bang-son",
  /** Lý Phật Mã: mở giao tranh với tướng địch (boss) thì gây thêm sát thương. */
  khaiThien: "khai-thien",
  // Phần 5
  /** Lý Thường Kiệt: ba lượt đầu, mọi quân ta +1 Di chuyển. */
  tienPhat: "tien-phat-che-nhan",
  /** Tông Đản: đứng trên đồi, núi thì gây thêm sát thương và nhận ít sát thương hơn. */
  sonCuoc: "son-cuoc-manh-tuong",
  /** Thân Cảnh Phúc: mở giao tranh từ ô rừng, lau sậy thì địch không phản đòn được. */
  bongMa: "bong-ma-rung-dong-giap",
  /** Lý Kế Nguyên: đánh thuyền địch mà thuyền còn nổi thì đẩy nó lùi 1 ô (nếu ô sau lưng trống, thuyền đi được). */
  baChu: "ba-chu-song-nuoc",
  /** Hoàng Kim Mãn, Lưu Kỷ: đứng kề người kia thì nhận ít sát thương hơn. */
  phienThan: "phien-than-bien-gioi",
  // Phần 6
  /** Trần Hưng Đạo (bản tạm của Hịch Tướng Sĩ): quân ta trong 2 ô quanh ông (cả ông) gây thêm sát thương. */
  hichTuong: "hich-tuong-si",
  /** Yết Kiêu: đánh thuyền địch gây thêm sát thương (đục thuyền). */
  ducThuyen: "duc-thuyen",
  /** Dã Tượng: đánh kỵ binh địch mà nó còn đứng thì húc nó lùi 1 ô (như Bá Chủ Sông Nước). */
  tuongBinh: "tuong-binh-xung-kich",
  /** Trần Quang Khải: đứng kề Trần Hưng Đạo thì gây thêm sát thương. */
  songKiem: "song-kiem-dong-a",
  /** Phạm Ngũ Lão: đánh thẳng hàng thì địch đứng ngay sau mục tiêu cũng mất HP (còn ít nhất 1). */
  hoanhSoc: "hoanh-soc",
  /** Trần Nhật Duật: quân về hàng (quân đồng hành) đứng kề ông gây thêm sát thương. */
  chieuVan: "chieu-van",
  /** Trần Quốc Toản: đánh địch cấp cao hơn mình thì gây thêm sát thương. */
  phaCuong: "pha-cuong-dich",
  /** Trần Khánh Dư: mở giao tranh từ ô lau sậy thì địch không phản đòn được. */
  phucKich: "phuc-kich-duong-bien",
  // Phần 7
  /** Trần Khát Chân: đánh xong mà còn đứng thì mọi địch đứng sát bốn phía mục tiêu mất HP (còn ít nhất 1). */
  hoaLoi: "hoa-loi-xung-thien",
  /** Trần Khát Chân: còn nửa HP trở xuống thì gây thêm và nhận ít sát thương hơn. */
  khiTiet: "khi-tiet-don-son",
  /** Phạm Ngưu Tất, Phạm Tổ Thu: đứng kề Trần Khát Chân thì ông nhận ít sát thương hơn. */
  songVe: "song-ve",
  /** Hồ Nguyên Trừng: đánh công trình hoặc thuyền lớn gây thêm sát thương. */
  thanCo: "than-co-phao",
  // Phần 8
  /** Lê Lợi (bản tạm của Thuận Thiên Kiếm Khí): đánh địch thì bỏ qua một nửa Phòng thủ của nó. */
  thuanThien: "thuan-thien-kiem-khi",
  /** Nguyễn Xí (bản tạm của Đột Kích Thần Tốc): mở giao tranh từ ô rừng thì gây thêm sát thương. */
  dotKich: "dot-kich-than-toc",
  /** Đinh Lễ, Lý Triện: đứng kề người kia thì gây thêm sát thương. */
  songTien: "song-tien-phong",
  /** Phạm Văn Xảo: đánh địch đứng trên đồi, núi thì gây thêm sát thương. */
  banChan: "ban-chan-son-cuoc",
  // Phần 9
  /** Đào Duy Từ (bản tạm của Hổ Trướng Khu Cơ): hỏa khí, hỏa pháo phe ông đứng trong 2 ô quanh ông gây thêm sát thương. */
  hoTruong: "ho-truong-khu-co",
  /** Nguyễn Hữu Tiến: đánh địch đứng trên công sự (lũy, đồn, cổng) gây thêm sát thương. */
  xungPhong: "xung-phong-vuot-luy",
  // Phần 10
  /** Nguyễn Huệ: bản thân +2 Di chuyển, đồng minh đứng kề ông lúc đầu lượt +1 Di chuyển. */
  thanToc: "hanh-quan-than-toc",
} as const;

export const SKILL_NUM = {
  thanTocSelf: 2,
  thanTocAlly: 1,
  giuThanhReduce: 2,
  hoanChauDamage: 2,
  hoanChauSupplyRelief: 1,
  canQuetDamage: 2,
  dongDichReduce: 1,
  quayGiaoMorale: 60,
  truCotReduce: 1,
  truCotMorale: 2,
  conTruongDamage: 2,
  nghiaPhuMorale: 3,
  thanVeReduce: 2,
  thapDaoBonus: 2,
  vachDaReduce: 2,
  nghiaLonBonus: 1,
  anDanHeal: 8,
  thienDoRange: 2,
  samKyVision: 4,
  banSonDamage: 3,
  khaiThienDamage: 2,
  tienPhatTurns: 3,
  tienPhatMove: 1,
  sonCuocDamage: 2,
  sonCuocReduce: 1,
  phienThanReduce: 2,
  hichTuongRange: 2,
  hichTuongDamage: 1,
  ducThuyenDamage: 3,
  songKiemDamage: 2,
  hoanhSocDamage: 3,
  chieuVanDamage: 2,
  phaCuongDamage: 2,
  hoaLoiDamage: 2,
  khiTietBonus: 2,
  songVeReduce: 2,
  thanCoDamage: 3,
  dotKichDamage: 2,
  songTienDamage: 2,
  banChanDamage: 2,
  hoTruongDamage: 2,
  hoTruongRange: 2,
  xungPhongDamage: 2,
} as const;

/** Đồng đội mà kỹ năng cần đứng kề (theo id đặt quân). */
const PARTNER: Record<string, string> = { [SKILL.conTruong]: "dinh-bo-linh", [SKILL.songKiem]: "tran-hung-dao" };
/** Người mà Song Vệ che (theo id đặt quân). */
const SONG_VE_LORD = "tran-khat-chan";
/** Cặp Song Tiên Phong (theo id đặt quân). */
const SONG_TIEN: Record<string, string> = { "dinh-le": "ly-trien", "ly-trien": "dinh-le" };
/** Cặp Phiên thần biên giới (theo id đặt quân). */
const PHIEN_THAN: Record<string, string> = { "hoang-kim-man": "luu-ky", "luu-ky": "hoang-kim-man" };
const HIGH = new Set(["hill", "mountain"]);

export const has = (u: UnitState, skill: string): boolean => !!u.skills?.includes(skill);

const living = (units: readonly UnitState[]) => units.filter((u) => u.hp > 0 && !u.gone);
const adjacentAllies = (units: readonly UnitState[], u: UnitState, at: Pos = u.pos) =>
  living(units).filter((o) => o.id !== u.id && o.faction === u.faction && !o.structure && manhattan(o.pos, at) === 1);

/** Trạng thái trận mà kỹ năng cần đọc. */
export interface SkillView {
  grid: Grid;
  set: RuleSet;
  units: readonly UnitState[];
  morale: Record<Side, number>;
  supplyPenalty: Record<Side, number>;
}

const tagsAt = (v: SkillView, p: Pos) => terrainAt(v.grid, v.set, p[0], p[1]);

/** Khí Tiết Đốn Sơn: còn nửa HP trở xuống. */
const khiTietActive = (u: UnitState): boolean => has(u, SKILL.khiTiet) && u.hp * 2 <= u.stats.hp;

/** Lê Hoàn mạnh lên khi phe mình chưa ở thế cao (Sĩ khí dưới mức `high`) hoặc đang thiếu lương. */
function thapDaoActive(v: SkillView, u: UnitState): boolean {
  const side = sideOf(u.faction);
  return !!side && (v.morale[side] < v.set.rules.morale.high || v.supplyPenalty[side] > 0);
}

/** Phạm Cự Lạng: đứng kề chủ tướng (lord hoặc đơn vị được bảo vệ) hoặc đứng ở cổng, ô hẹp. */
function nghiaLonActive(v: SkillView, u: UnitState, at: Pos): boolean {
  const t = tagsAt(v, at);
  if (t.id === "gate" || t.tags.includes("narrow")) return true;
  return adjacentAllies(v.units, u, at).some((o) => o.archetypes.includes("lord") || o.isProtected);
}

/** Sát thương cộng thêm khi `me` (đứng ở `myPos`) đánh `foe`. `initiating`: `me` là bên mở giao tranh. */
export function skillDamageBonus(v: SkillView, me: UnitState, myPos: Pos, foe: UnitState, initiating: boolean): number {
  let b = 0;
  if (initiating && has(me, SKILL.hoanChau) && tagsAt(v, myPos).tags.includes("high-ground")) b += SKILL_NUM.hoanChauDamage;
  if (has(me, SKILL.canQuet) && (foe.moveType === "boat-light" || foe.weapon.type === "boat-transport")) b += SKILL_NUM.canQuetDamage;
  if (has(me, SKILL.conTruong) && adjacentAllies(v.units, me, myPos).some((o) => o.id === PARTNER[SKILL.conTruong])) b += SKILL_NUM.conTruongDamage;
  if (has(me, SKILL.thapDao) && thapDaoActive(v, me)) b += SKILL_NUM.thapDaoBonus;
  if (has(me, SKILL.nghiaLon) && nghiaLonActive(v, me, myPos)) b += SKILL_NUM.nghiaLonBonus;
  if (has(me, SKILL.banSon) && foe.stats.def > me.stats.def) b += SKILL_NUM.banSonDamage;
  if (initiating && has(me, SKILL.khaiThien) && foe.isBoss) b += SKILL_NUM.khaiThienDamage;
  if (has(me, SKILL.sonCuoc) && HIGH.has(tagsAt(v, myPos).id)) b += SKILL_NUM.sonCuocDamage;
  if (has(me, SKILL.songKiem) && adjacentAllies(v.units, me, myPos).some((o) => o.id === PARTNER[SKILL.songKiem])) b += SKILL_NUM.songKiemDamage;
  if (has(me, SKILL.ducThuyen) && (foe.moveType === "boat-light" || foe.moveType === "boat-heavy")) b += SKILL_NUM.ducThuyenDamage;
  if (has(me, SKILL.phaCuong) && (foe.level ?? 1) > (me.level ?? 1)) b += SKILL_NUM.phaCuongDamage;
  if (living(v.units).some((o) => o.faction === me.faction && has(o, SKILL.hichTuong) && manhattan(o.id === me.id ? myPos : o.pos, myPos) <= SKILL_NUM.hichTuongRange))
    b += SKILL_NUM.hichTuongDamage;
  if (me.transient && adjacentAllies(v.units, me, myPos).some((o) => has(o, SKILL.chieuVan))) b += SKILL_NUM.chieuVanDamage;
  if (khiTietActive(me)) b += SKILL_NUM.khiTietBonus;
  if (has(me, SKILL.thanCo) && (foe.structure || foe.moveType === "boat-heavy")) b += SKILL_NUM.thanCoDamage;
  if (has(me, SKILL.thuanThien)) b += Math.floor(foe.stats.def / 2);
  if (initiating && has(me, SKILL.dotKich) && tagsAt(v, myPos).id === "forest") b += SKILL_NUM.dotKichDamage;
  if (has(me, SKILL.songTien) && adjacentAllies(v.units, me, myPos).some((o) => o.id === SONG_TIEN[me.id])) b += SKILL_NUM.songTienDamage;
  if (has(me, SKILL.banChan) && HIGH.has(tagsAt(v, foe.pos).id)) b += SKILL_NUM.banChanDamage;
  if ((me.weapon.type === "firearm" || me.weapon.type === "siege") && living(v.units).some((o) => o.faction === me.faction && has(o, SKILL.hoTruong) && manhattan(o.id === me.id ? myPos : o.pos, myPos) <= SKILL_NUM.hoTruongRange))
    b += SKILL_NUM.hoTruongDamage;
  if (has(me, SKILL.xungPhong) && tagsAt(v, foe.pos).tags.includes("fortification")) b += SKILL_NUM.xungPhongDamage;
  return b;
}

/** Sát thương giảm cho `defender` đứng ở `defPos` (không gồm Hiệu lệnh và Support). */
export function skillReduction(v: SkillView, defender: UnitState, defPos: Pos): number {
  let r = 0;
  const t = tagsAt(v, defPos);
  if (has(defender, SKILL.giuThanh) && t.tags.includes("fortification")) r += SKILL_NUM.giuThanhReduce;
  if (has(defender, SKILL.truCot) && t.tags.includes("fortification")) r += SKILL_NUM.truCotReduce;
  if (has(defender, SKILL.vachDa) && (t.id === "mountain" || t.id === "swamp" || t.id === "cliff" || t.id === "cave")) r += SKILL_NUM.vachDaReduce;
  if (has(defender, SKILL.thanVe) && adjacentAllies(v.units, defender, defPos).some((o) => o.archetypes.includes("lord"))) r += SKILL_NUM.thanVeReduce;
  if (has(defender, SKILL.thapDao) && thapDaoActive(v, defender)) r += SKILL_NUM.thapDaoBonus;
  if (has(defender, SKILL.nghiaLon) && nghiaLonActive(v, defender, defPos)) r += SKILL_NUM.nghiaLonBonus;
  if (has(defender, SKILL.sonCuoc) && HIGH.has(t.id)) r += SKILL_NUM.sonCuocReduce;
  if (has(defender, SKILL.phienThan) && adjacentAllies(v.units, defender, defPos).some((o) => o.id === PHIEN_THAN[defender.id])) r += SKILL_NUM.phienThanReduce;
  const heir = living(v.units).some((u) => u.id !== defender.id && u.faction === defender.faction && has(u, SKILL.dongDich) && manhattan(u.pos, defPos) === 1);
  if (heir) r += SKILL_NUM.dongDichReduce;
  if (khiTietActive(defender)) r += SKILL_NUM.khiTietBonus;
  if (defender.id === SONG_VE_LORD && adjacentAllies(v.units, defender, defPos).some((o) => has(o, SKILL.songVe))) r += SKILL_NUM.songVeReduce;
  return r;
}

/** Đơn vị được Phạm Lệnh Công che (đứng kề ông, không phải chính ông): địch không nhắm tới được. */
export function isShielded(units: readonly UnitState[], u: UnitState): boolean {
  return living(units).some((p) => p.id !== u.id && p.faction === u.faction && has(p, SKILL.cheCho) && manhattan(p.pos, u.pos) === 1);
}

/** Lương thảo bớt đi mỗi lượt nhờ Quân Hoan Châu (mỗi đồng minh đứng kề Đinh Công Trứ bớt 1) và Thiên Đô Chiếu (mỗi đồng minh trong 2 ô quanh Lý Công Uẩn bớt 1). */
export function supplyRelief(units: readonly UnitState[], faction: Faction): number {
  const mine = living(units).filter((u) => u.faction === faction);
  let n = 0;
  for (const c of mine.filter((u) => has(u, SKILL.hoanChau))) n += adjacentAllies(units, c).length * SKILL_NUM.hoanChauSupplyRelief;
  for (const c of mine.filter((u) => has(u, SKILL.thienDo))) n += mine.filter((o) => o.id !== c.id && manhattan(o.pos, c.pos) <= SKILL_NUM.thienDoRange).length;
  return n;
}

/** Sĩ khí cộng đầu lượt nhờ kỹ năng (Trụ cột triều cương, Nghĩa phụ). Trả về [id người dùng, id kỹ năng, số cộng]. */
export function turnStartMorale(units: readonly UnitState[], faction: Faction, morale: number, start: number): [string, string, number][] {
  const out: [string, string, number][] = [];
  for (const u of living(units).filter((x) => x.faction === faction)) {
    if (has(u, SKILL.truCot) && adjacentAllies(units, u).length > 0) out.push([u.id, SKILL.truCot, SKILL_NUM.truCotMorale]);
    if (has(u, SKILL.nghiaPhu) && morale < start) out.push([u.id, SKILL.nghiaPhu, SKILL_NUM.nghiaPhuMorale]);
  }
  return out;
}

/** Thân Cảnh Phúc mở giao tranh từ rừng, lau sậy; Trần Khánh Dư mở giao tranh từ lau sậy: địch không phản đòn. */
export function blocksCounter(v: SkillView, attacker: UnitState, from: Pos): boolean {
  const id = tagsAt(v, from).id;
  if (has(attacker, SKILL.phucKich) && id === "reeds") return true;
  return has(attacker, SKILL.bongMa) && (id === "forest" || id === "reeds");
}

/** Di chuyển cộng thêm riêng cho `u` lúc đầu lượt: chung của phe (`turnMoveBonus`) cộng Hành Quân Thần Tốc. */
export function unitMoveBonus(units: readonly UnitState[], u: UnitState, turn: number): number {
  let b = turnMoveBonus(units, u.faction, turn);
  if (has(u, SKILL.thanToc)) b += SKILL_NUM.thanTocSelf;
  else if (living(units).some((o) => o.faction === u.faction && o.id !== u.id && has(o, SKILL.thanToc) && manhattan(o.pos, u.pos) === 1)) b += SKILL_NUM.thanTocAlly;
  return b;
}

/** Di chuyển cộng thêm cho quân phe `faction` ở lượt `turn` (Tiên Phát Chế Nhân: ba lượt đầu, khi Lý Thường Kiệt còn trên bàn cờ). */
export function turnMoveBonus(units: readonly UnitState[], faction: Faction, turn: number): number {
  if (turn > SKILL_NUM.tienPhatTurns) return 0;
  return living(units).some((u) => u.faction === faction && has(u, SKILL.tienPhat)) ? SKILL_NUM.tienPhatMove : 0;
}
