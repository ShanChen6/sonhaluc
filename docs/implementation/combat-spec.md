# Đặc tả cơ chế chiến đấu

Chuyển công thức trong [GDD mục 2](../design/game-design-document.md#2-cơ-chế-chiến-đấu-công-thức--tài-nguyên-cốt-lõi) thành quy tắc có thể lập trình. > **Hằng số cân bằng chưa chốt.** Mọi con số dưới đây (hệ số chí mạng, thưởng khắc chế, mức tăng giảm Sĩ khí, upkeep Lương thảo, thưởng Support, EXP…) chỉ là **giá trị tạm** để prototype chạy được. Việc cân bằng sẽ làm ở giai đoạn sau. Code luôn đọc các giá trị này từ `content/rules/constants.json`, không viết cứng, để đổi số không cần sửa code.

Công thức và thứ tự giải quyết thì bám đúng GDD và coi như đã chốt.

## Thứ tự giải quyết một lượt giao tranh

1. Tính dự báo (forecast) cho cả hai bên: Hit, Crit, FinalDmg, số đòn.
2. Bên tấn công đánh đòn 1.
3. Bên phòng thủ phản đòn nếu còn sống và mục tiêu trong tầm.
4. Follow-up của bên có `SPD - EnemySPD >= 4` (tối đa 1 đòn thêm mỗi bên).
5. Trừ Độ bền vũ khí cho mỗi đòn **đã ra tay** (kể cả trượt).
6. Cập nhật EXP, Sĩ khí, điểm Support, kiểm tra nhiệm vụ.

## Công thức

```
BaseDmg   = max(0, (ATK + WeaponMight + TerrainBonus + TriangleBonus) - (DefOrRes + CoverBonus))
FinalDmg  = round(BaseDmg × MoraleMult × CritMult × SpecialMult)
HitChance = clamp(BaseHit + DEX×2 + SupportHit - (EnemyAvoid + TerrainAvoid + SupportAvoid), 5, 100)
CritChance= clamp(BaseCrit + SkillCrit + SupportCrit - EnemyCritAvoid, 0, 100)
FollowUp  = (SPD - EnemySPD >= 4) && !heavyTerrain && !moraleBroken
```

| Biến | Nguồn | Giá trị tạm |
| :--- | :--- | :--- |
| `DefOrRes` | `def` với đòn vật lý, `res` với hỏa công/mưu lược | — |
| `BaseHit` | `weapon.hit` | — |
| `EnemyAvoid` | `SPD × 2 + LCK` | — |
| `EnemyCritAvoid` | `LCK` | — |
| `CritMult` | 1 nếu không chí mạng | `3` khi chí mạng |
| `SpecialMult` | Kỹ năng, `effectiveAgainst` | `1`; hiệu quả đặc biệt `1.5` |
| `round` | Làm tròn | Làm tròn nửa lên (`Math.round`) |

## Vòng khắc chế

`TriangleBonus` áp dụng cho sát thương; đồng thời cộng/trừ Hit. Từ 05/12/2026 theo [thiết kế 10 phần](../design/v10/gdd-10-phan.md): Kiếm > Rìu > Thương > Kiếm, tính theo vũ khí đang cầm.

| Bên lợi thế | Bên bất lợi | Sát thương | Hit |
| :--- | :--- | :--- | :--- |
| Kiếm / Đao (`sword`) | Rìu / Chùy (`axe`) | `+1` | `+15` |
| Rìu / Chùy (`axe`) | Thương / Giáo (`spear`) | `+1` | `+15` |
| Thương / Giáo (`spear`) | Kiếm / Đao (`sword`) | `+1` | `+15` |
| Thuyền nhẹ / Thủy kích | Thuyền vận tải | `+1` | `+15` |
| Thuyền vận tải | Chiến thuyền lớn / Pháo thuyền | `+1` | `+15` |
| Chiến thuyền lớn | Thuyền nhẹ | `+1` | `+15` |

Bên bất lợi nhận giá trị âm tương ứng.

**Ngoại lệ:**
- Cung/Nỏ ngoài vòng: không có khắc chế nhưng chịu `-20 Hit` và không phản đòn khi bị áp sát ở ô `forest` / `swamp` / đường hẹp.
- Thuyền nhẹ **mất** lợi thế trước Chiến thuyền lớn khi đứng trên ô cọc ngầm bị lộ hoặc trúng hỏa công (đúng ghi chú “khi bị bắt bài” trong GDD).
- Đòn công sự (`siege`, `firearm`) nhân `SpecialMult = 1.5` lên ô `fortification`, đổi lại `durabilityCostPerUse = 2`.

### Lớp vai trò (Shan chốt 07/12/2026)

Đặt chồng lên vòng 3, không thay vòng. Tính theo `effectiveAgainst` của vũ khí (`SpecialMult = effectiveMult`, hiện `1.5`) và cờ `shield` của đơn vị.

| Vai trò | Ưu | Khắc nó |
| :--- | :--- | :--- |
| Kỵ binh (`moveType: cavalry`) | Đi xa | Mọi vũ khí giáo (`spear`) có `effectiveAgainst: ["cavalry"]`: sát thương ×1.5 |
| Khiên binh (`shield: true` ở UnitDef) | Cung, nỏ, hỏa khí chỉ gây `100 − shield.rangedReduction` % sát thương (hiện còn 50%, làm tròn xuống) | Vũ khí rìu (`axe`) có `effectiveAgainst: ["shield"]`: sát thương ×1.5 |

Dự báo hiện `· khắc chế` khi vũ khí khắc gấp mục tiêu, `· khiên đỡ` khi bị khiên giảm. Thẻ đơn vị ghi “Kỵ binh” / “Khiên binh”. Quân mẫu: `linh-khien-don` (Lính khiên, Phần 1) giữ trang trại Ch.1. Ghi chú: p8-ch07 đổi Trần Hiệp, Lý Lượng sang `in-range` vì giáo khắc kỵ khiến trận đứng yên tự thắng ở mức Khó.

## Sĩ khí (Morale, 0–100)

Mỗi phe có một chỉ số Sĩ khí chung.

| Sự kiện | Thay đổi (tạm) |
| :--- | :--- |
| Hạ chỉ huy địch | `+10` |
| Chiếm mục tiêu then chốt | `+8` |
| Kích hoạt hiệu lệnh / lên bậc Support | `+5` |
| Hạ một đơn vị địch thường | `+2` |
| Đơn vị chủ chốt (lord, nhân vật lịch sử) gục | `-15` |
| Mất kho / tuyến tiếp tế | `-10` |
| Công sự trọng yếu bị phá | `-8` |
| Đơn vị thường gục | `-4` |

| Ngưỡng | Hiệu ứng | `MoraleMult` |
| :--- | :--- | :--- |
| `< 30` | Suy kiệt: `-10 Hit`, không Follow-up, có nguy cơ vỡ trận (đơn vị thường tự rút) | `0.9` |
| `30–69` | Bình thường | `1.0` |
| `>= 70` | Hưng phấn: mở đòn phối hợp | `1.1` |

## Lương thảo (Supply)

- Đầu mỗi lượt của phe: `cost = Σ unit.upkeep × terrain.supplyCostMult`.
- `upkeep` (tạm): bộ binh `1`, kỵ / bộ binh nặng `2`, thủy quân `2`, công binh/pháo `3`.
- `supplyCostMult`: đường thường `1`, đèo dốc / đường dài `1.5`, vùng tiêu thổ `2`.
- Khi `supply = 0`: mỗi lượt toàn quân `-1` ATK/DEF (cộng dồn tối đa `-3`) và Sĩ khí `-5`, cho tới khi tiếp tế hoặc chiếm kho / bến đò.
- Thử thách “tiêu hao ít hơn N Lương thảo” đọc từ `supplyUsed`.

## Độ bền vũ khí

- Mỗi đòn đã ra tay: `durability -= durabilityCostPerUse`.
- Khi `durability = 0`: vũ khí **gãy** — `might` và `hit` giảm 50%, không thể Crit, cho tới khi sửa (Prep Phase, vật liệu rèn) hoặc đổi vũ khí dự phòng.
- Sửa vũ khí tiêu tốn *Vật liệu rèn* thu được từ nhiệm vụ phụ.

## Support trên chiến trường

Hiệu ứng khi hai nhân vật có liên kết đứng trong phạm vi `≤ 2` ô (cộng dồn tối đa 3 cặp):

| Bậc | Hit | Avoid | Crit | Giảm sát thương nhận |
| :--- | :--- | :--- | :--- | :--- |
| C | `+5` | `+5` | `0` | `0` |
| B | `+10` | `+10` | `+5` | `0` |
| A | `+15` | `+15` | `+10` | `-1` |

Điểm Support: `+1` mỗi lượt kết thúc đứng kề nhau, `+2` khi cùng tham gia một giao tranh (tấn công cùng mục tiêu hoặc hỗ trợ), `+3` khi cùng hoàn thành chương. Ngưỡng (tạm): C = `10`, B = `25`, A = `45`.

## Lên cấp & thăng cấp

- `100 EXP` → `+1 Level`. Mỗi chỉ số tăng 1 với xác suất `growthRate%`.
- EXP (tạm): đánh trúng `10 + Δlevel`, hạ gục `30 + 2×Δlevel`, hồi phục/sửa chữa `12`, hoàn thành nhiệm vụ chương `20` cho đơn vị tham chiến (giới hạn `1–100`).
- Thăng cấp khi đạt `minLevel` của `ClassDef.promotesTo` (theo GDD: `Lv.10`) và thỏa điều kiện cốt truyện / vật phẩm; nhận chênh lệch chỉ số nền giữa hai binh chủng.

## Ca kiểm thử bắt buộc

- `HitChance` không dưới `5` và không vượt `100`.
- `BaseDmg` không âm.
- Follow-up đúng ở `ΔSPD = 3` (không) và `ΔSPD = 4` (có).
- Sĩ khí đúng ranh giới `29 / 30` và `69 / 70`.
- Vũ khí ở `durability = 1` đánh xong thì gãy ở đòn tiếp theo.
- Cùng seed RNG cho cùng kết quả giao tranh.

## Ghi chú triển khai (M1, 05/12/2026)

Những chỗ spec chưa nói rõ, code đang làm như sau (đều là lựa chọn tạm, đổi được):

- **Lương thảo** bắt đầu trừ từ lượt 2 của phe ta; lượt 1 không tốn. Lượt nào trừ xong còn đúng 0 thì chưa phạt, lượt sau mới phạt.
- **Hồi máu trên ô** (`heal` của địa hình) tính theo `%` HP tối đa, làm tròn lên, đầu lượt của phe đó.
- **Hit/Crit** dùng một lần quay RNG cho mỗi đòn (chưa dùng kiểu trung bình hai số).
- **Dự báo** hiện HP sau trận theo giả định mọi đòn đều trúng.
- **Cung/nỏ trên gò đồi** được `TerrainBonus = +1`.
- **Nhóm khắc chế** suy ra từ loại vũ khí đang cầm (`sword`, `axe`, `spear`, thuyền theo loại thuyền); kỵ binh không còn là nhóm riêng.

## Ghi chú triển khai (M2, 05/12/2026)

- **Thủy triều Ch.6:** nước lên 3 lượt, rút 2 lượt, đổi ở đầu lượt ta. Khi nước rút, thuyền `boat-heavy` đang đứng trên bãi cọc mất **40%** HP tối đa và bị mắc (không di chuyển, vẫn đánh được) tới khi nước lên lại. Mỗi thuyền địch mắc cọc cộng bộ đếm `stake-trap`.
- **Hiệu lệnh Bạch Đằng:** mỗi lần con nước đổi mà Ngô Quyền còn sống, Sĩ khí phe ta +5 (dùng mức `commandOrSupportRankUp`). Thuyền chiến (`boat-war`) đánh đồng minh đứng trong 2 ô quanh Ngô Quyền bị trừ 2 sát thương. Nếu lúc đổi nước có đồng minh trong 2 ô thì cộng bộ đếm cho nhiệm vụ Nhân vật.
- **Chưa làm:** thuyền nhẹ mất lợi thế khi đứng trên cọc lộ; thuyền lớn +MOV khi nước lên.
- **Kiểm tra độ khó M2 (số tạm):** bot đơn giản thắng Ch.1 khoảng 16/30 ván; ở Ch.6 bot biết lùi qua bãi cọc khi nước lên thắng khoảng 6/30. Đứng yên chỉ bấm hết lượt thì thua cả hai chương.

## Ghi chú triển khai (M3, 05/12/2026)

- **EXP** chỉ cho phe ta, cả khi đánh lẫn khi bị đánh mà còn sống: trúng ít nhất một đòn `10 + Δcấp`, hạ gục `30 + 2×Δcấp`, không trúng `1`; kẹp `1–100`. Hoàn thành chương: `+20` cho mọi đơn vị ta tham chiến, kể cả đơn vị đã gục. Cấp tối đa tạm là 20; MOV không tăng theo cấp. Số nằm ở `progress` trong `constants.json`.
- **Lên cấp** quay RNG của trận (tất định theo seed); thưởng cuối chương dùng RNG suy ra từ trạng thái cuối trận.
- **Đơn vị gục** quay lại ở chương sau với HP đầy, giữ cấp và chỉ số (Shan chốt 05/12/2026).
- **Đội hình** lưu theo id đặt quân của phe ta (`ngo-quyen`, `nghia-binh-1`…), nên lính không định danh cùng id ở hai chương là cùng một người.
- **Support:** điểm “đứng kề” tính khi hai đơn vị cách nhau đúng 1 ô lúc hết lượt ta; “cùng giao tranh” là cùng đánh một mục tiêu trong một lượt ta (`+2` mỗi lần đơn vị thứ hai ra đòn). Hiệu ứng bậc tính khi bạn đồng hành đứng trong `2` ô quanh đơn vị (cả khi đánh lẫn khi bị đánh), tối đa 3 cặp, ưu tiên bậc cao. Bậc chỉ lên khi xem hội thoại; điểm trong trận chỉ được cộng khi thắng.
- **Chưa làm:** điểm Support khi “hỗ trợ” (chưa có lệnh hồi máu/hỗ trợ), Sĩ khí `commandOrSupportRankUp` khi lên bậc giữa trận (bậc chỉ lên ngoài trận).
- **Độ bền giữa các chương:** vũ khí đang cầm giữ Độ bền sau trận. Sửa ở màn chuẩn bị tốn `1` vật liệu rèn (`progress.repairCost`), về Độ bền tối đa. Vật liệu rèn và vũ khí dự phòng đến từ thưởng chương và thưởng nhiệm vụ. Vũ khí/phương tiện chương cấp sẵn (thuyền ở Bạch Đằng) không tính vào kho.
- **Thăng cấp** giữ nguyên cấp và EXP, cộng `promotionBonus` của binh chủng mới, mở thêm loại vũ khí.


## Ghi chú triển khai: kỹ năng riêng Phần I (M4, 05/12/2026)

Mã ở `src/core/skills/skills.ts`; mọi số là số tạm. Kỹ năng bị động cộng vào công thức qua hai móc của `CombatContext`: `bonus` (cộng vào sát thương gốc, biết bên nào mở giao tranh) và `reduction` (trừ sau, cùng chỗ với Hiệu lệnh và Support).

| Kỹ năng | Ai | Bản M4 làm gì | Chưa làm so với GDD |
| --- | --- | --- | --- |
| Giữ thành cố thủ | Dương Tam Kha (cả khi là Bình Vương phe địch) | Đứng trên ô có thẻ `fortification` (lũy, cổng, đồn, điện, tường thành) nhận ít hơn 2 sát thương. | "Không bị đẩy lùi": game chưa có cơ chế *Push*. |
| Quân Hoan Châu | Đinh Công Trứ | Mở giao tranh từ ô `high-ground` (đồi, núi, lũy) +2 sát thương. Đầu lượt, mỗi đồng minh (không phải công trình) đứng kề ông bớt 1 Lương thảo tiêu hao. | — |
| Càn quét mặt nước | Thủy tướng ven sông | +2 sát thương lên thuyền `boat-light` hoặc vũ khí `boat-transport`. | Tăng tốc độ cơ động; đánh bến đỗ. |
| Che chở dòng chính | Phạm Lệnh Công | Đồng minh đứng kề ông (không gồm chính ông) không bị nhắm đánh: lệnh đánh bị từ chối, AI bỏ khỏi danh sách mục tiêu nhưng vẫn áp sát. Hiệu lực liên tục khi còn đứng kề, không giới hạn 1 lượt. | Giảm sụt Sĩ khí khi rút qua núi, động. |
| Dòng đích trưởng | Ngô Xương Ngập | Đồng minh đứng kề nhận ít hơn 1 sát thương (thay cho "+Def", cùng tác dụng). | Không chịu phạt Sĩ khí khi rút lui. |
| Quay giáo Từ Liêm | Ngô Xương Văn | Lệnh "Chiêu dụ", một lần mỗi trận, khi Sĩ khí ta từ 60: một địch đứng kề (không phải boss, nhân vật được bảo vệ, công trình hay đơn vị bị động) sang phe ta, đã hành động lượt này, `transient` (không vào đội sau trận). Cộng bộ đếm `quay-giao-tu-liem`. | — |

Lệnh kỹ năng là `{ kind: "skill", skill: "recruit", targetId }` trong `act`; số lần đã dùng lưu ở bộ đếm `used:<id kỹ năng>`. (*Ghi vào sử sách* của quân sư đã bỏ ngày 05/12/2026.)

Lệnh mới cho thiết kế 10 phần (05/12/2026):

- **Đối thoại** `{ kind: "skill", skill: "talk", targetId }`: chỉ cặp chương khai báo trong `talks` (`by`, `target`, `tag?`, `join?`, `scene?`), người nói đứng kề mục tiêu địch. Mục tiêu và mọi địch cùng `tag` sang phe ta, đã hành động lượt này; quân tạm trừ khi `join`. Chiếu `scene` nếu có, cộng bộ đếm `talk:<target>` và `talked`.
- **An Dân** (Dương Như Ngọc, kỹ năng `an-dan`) `{ kind: "skill", skill: "heal", targetId }`: hồi `SKILL_NUM.anDanHeal` (8, số tạm) HP cho một đồng minh bị thương đứng kề, không quá HP tối đa. Dùng mỗi lượt; cộng bộ đếm `healed`.
- **Thiên Văn** (Hồng Hiến, kỹ năng `thien-van`, Phần 3): không phải lệnh. Khi ông còn trên bàn cờ ở trận có `fire`, bảng trận hiện hướng gió của 2 lượt tới (`windAt(setup, state, ahead)`).
- **Bão** (hiệu ứng kịch bản `damage { area, value, faction?, text? }`, Phần 3 Ch.3): mọi đơn vị (của `faction` nếu có) đứng trên các ô của vùng mất `value` HP nhưng còn ít nhất 1. Không tính là bị hạ, không cộng bộ đếm.
- **Kỹ năng Phần 4** (06/12/2026, số tạm): *Thiên Đô Chiếu* (Lý Công Uẩn, `thien-do-chieu`) làm **bản tạm**: mỗi đồng minh đứng trong 2 ô bớt 1 Lương thảo tiêu hao mỗi lượt (cộng vào `supplyRelief`). Bản GDD (+2 Di chuyển và bỏ qua địa hình xấu cho cả đội trong 1 lượt) cần lệnh chủ động một lần mỗi trận và cộng Di chuyển trong tìm đường; chưa làm. *Sấm Ký* (Vạn Hạnh, `sam-ky`): trận có `vision`, ông nhìn thấy địch trong ít nhất 4 ô. *Thần Lực Băng Sơn* (Lê Phụng Hiểu, `than-luc-bang-son`): đánh địch có Phòng thủ cao hơn mình thì +3 sát thương. *Khai Thiên* (Lý Phật Mã, `khai-thien`): mở giao tranh với boss thì +2 sát thương. Lý Nhân Nghĩa dùng lại `dong-dich-truong` (đồng minh đứng kề nhận ít hơn 1).
- **Kỹ năng Phần 5** (06/12/2026, số tạm): *Tiên Phát Chế Nhân* (Lý Thường Kiệt, `tien-phat-che-nhan`): lượt 1–3, khi ông còn trên bàn cờ, mọi quân phe ông +1 Di chuyển (trường `movBonus` của đơn vị, đặt ở đầu lượt, `reachable` cộng vào). *Sơn Cước Mãnh Tướng* (Tông Đản, `son-cuoc-manh-tuong`) bản tạm: đứng trên đồi, núi thì +2 sát thương và nhận ít hơn 1 (GDD: +25% sát thương/né tránh). *Bóng Ma Rừng Động Giáp* (Thân Cảnh Phúc, `bong-ma-rung-dong-giap`): mở giao tranh từ ô rừng, lau sậy thì địch không phản đòn (`CombatContext.noCounter`). *Bá Chủ Sông Nước* (Lý Kế Nguyên, `ba-chu-song-nuoc`): đánh thuyền địch mà thuyền còn nổi thì đẩy lùi 1 ô thẳng hướng nếu ô sau trống và thuyền đi được; bộ đếm `ba-chu-song-nuoc` tăng mỗi lần đẩy. *Phiên Thần Biên Giới* (Hoàng Kim Mãn, Lưu Kỷ, `phien-than-bien-gioi`) bản tạm: đứng kề người kia nhận ít hơn 2 sát thương (GDD: +4 Phòng thủ). *Nam Quốc Sơn Hà* (GDD: hồi 30% HP toàn đội, gây Hoảng Loạn) chưa làm thành lệnh; Ch.9 dùng sự kiện Sĩ khí. Lý Nhân Tông (Buffer) không ra trận.
- **Kỹ năng Phần 6** (06/12/2026, số tạm): *Hịch Tướng Sĩ* (Trần Hưng Đạo, `hich-tuong-si`) bản tạm: quân ta trong 2 ô quanh ông (cả ông) +1 sát thương (GDD: +15% chí mạng, né tránh, miễn Hoảng Loạn). *Đục Thuyền* (Yết Kiêu, `duc-thuyen`): đánh thuyền địch +3 sát thương; Yết Kiêu dùng kiểu đi `amphibious`. *Tượng Binh Xung Kích* (Dã Tượng, `tuong-binh-xung-kich`): đánh kỵ binh còn đứng thì húc lùi 1 ô (dùng chung hàm đẩy lùi với Bá Chủ Sông Nước; bộ đếm `tuong-binh-xung-kich`). *Song Kiếm Đông A* (Trần Quang Khải, `song-kiem-dong-a`): đứng kề Trần Hưng Đạo +2 sát thương. *Hoành Sóc* (Phạm Ngũ Lão, `hoanh-soc`): đánh kề thẳng hàng thì địch đứng ngay sau mục tiêu mất 3 HP, còn ít nhất 1 (GDD: đánh xuyên 2 ô). *Chiêu Văn* (Trần Nhật Duật, `chieu-van`): quân đồng hành đứng kề ông +2 sát thương. *Phá Cường Địch* (Trần Quốc Toản, `pha-cuong-dich`) bản tạm: đánh địch cấp cao hơn +2 sát thương (GDD: +30% chí mạng). *Phục Kích Đường Biển* (Trần Khánh Dư, `phuc-kich-duong-bien`): mở giao tranh từ ô lau sậy thì địch không phản đòn. *Vạn Kiếp Tông Bí Truyền Thư* (nhìn trước bước đi địch) chưa làm.
- **Kỹ năng Phần 7** (06/12/2026, số tạm): *Hỏa Lôi Xung Thiên* (Trần Khát Chân, `hoa-loi-xung-thien`): đánh xong mà còn đứng thì mọi địch (không phải công trình) đứng sát bốn phía mục tiêu mất 2 HP, còn ít nhất 1 (GDD: hỏa pháo diện rộng chữ thập; bản tạm gắn vào mọi đòn đánh). *Khí Tiết Đốn Sơn* (`khi-tiet-don-son`): còn nửa HP trở xuống thì +2 sát thương gây ra, −2 sát thương nhận. *Song Vệ* (Phạm Ngưu Tất, Phạm Tổ Thu, `song-ve`): đứng kề Trần Khát Chân (id đặt quân `tran-khat-chan`) thì ông nhận ít hơn 2 sát thương (GDD: đỡ đòn chí tử, chưa làm). *Thần Cơ Pháo* (Hồ Nguyên Trừng, `than-co-phao`): đánh công trình hoặc thuyền lớn +3. Vũ khí mới `hoa-sung` (firearm, tầm 1–2) và `hoa-phao` (siege, tầm 2–3); chưa có sát thương diện rộng chung cho hỏa khí.
- **Kỹ năng Phần 8** (06/12/2026, số tạm): *Thuận Thiên Kiếm Khí* (Lê Lợi, `thuan-thien-kiem-khi`): cộng nửa Phòng thủ của địch (làm tròn xuống) vào sát thương, thay cho "xuyên 50% giáp". *Đột Kích Thần Tốc* (Nguyễn Xí, `dot-kich-than-toc`) bản tạm: mở giao tranh từ ô rừng thì +2 sát thương (GDD: +2 Di chuyển trong rừng, đêm). *Song Tiên Phong* (Đinh Lễ, Lý Triện, `song-tien-phong`) bản tạm: đứng kề người kia (id đặt quân `dinh-le`, `ly-trien`) thì +2 sát thương (GDD: đòn thứ hai chắc chắn chí mạng). *Bắn Chặn Sơn Cước* (Phạm Văn Xảo, `ban-chan-son-cuoc`) bản tạm: đánh địch đứng trên đồi, núi thì +2 sát thương (GDD: khóa chân). Lê Lai dùng lại Hộ Giá (`che-cho-dong-chinh`), Trần Nguyên Hãn dùng lại Vạn Thắng; *Tâm Công* của Nguyễn Trãi là lệnh Đối thoại chung. *Chí Lớn Lam Sơn*, *Bình Ngô Sách* chưa làm.
- **Kỹ năng Phần 9** (06/12/2026, số tạm): *Hổ Trướng Khu Cơ* (Đào Duy Từ, `ho-truong-khu-co`): đơn vị cầm vũ khí `firearm` hoặc `siege` cùng phe, đứng trong 2 ô quanh ông (kể cả ông), +2 sát thương (GDD: +25% sát thương pháo binh). *Xung Phong Vượt Lũy* (Nguyễn Hữu Tiến, `xung-phong-vuot-luy`): đánh địch đứng trên ô có thẻ `fortification` (lũy, đồn, cổng, cung điện, tường thành) +2. Nguyễn Hữu Dật dùng lại `dong-dich-truong` thay cho *Nghi Binh Kế*, Mạc Cảnh Huống dùng lại `giu-thanh-co-thu` (Trấn Biên). *Kiến Tạo Trường Lũy* làm bằng sự kiện `set-tiles` khi tới mốc, chưa là lệnh.
- **Kỹ năng Phần 10** (06/12/2026, số tạm): *Hành Quân Thần Tốc* (Nguyễn Huệ, `hanh-quan-than-toc`): đầu mỗi lượt, bản thân +2 Di chuyển, đồng minh đứng kề ông +1 (cộng vào `movBonus` cùng Tiên Phát Chế Nhân; hàm `unitMoveBonus`). Ngô Thì Nhậm dùng lại `che-cho-dong-chinh` thay cho *Kế Sách Tam Điệp* (lui 3 ô sau khi đánh: chưa làm); đội khiêng ván rơm dùng `dong-dich-truong`. Vũ khí `hoa-ho` (Hỏa hổ, firearm, tầm 1, uy lực 10). *Thần Uy Quang Trung* chưa làm.

## Ghi chú triển khai: kỹ năng riêng Phần II (M5, 05/12/2026)

Cùng cách làm với Phần I; mọi số là số tạm.

| Kỹ năng | Ai | Bản M5 làm gì |
| --- | --- | --- |
| Vạn thắng vương | Đinh Bộ Lĩnh | Mỗi lần ông hạ một địch, phe ta nhận thêm một lần Sĩ khí "hạ địch". |
| Trụ cột triều cương | Nguyễn Bặc | Đứng trên ô `fortification` nhận ít hơn 1 sát thương. Đầu lượt có đồng minh đứng kề thì Sĩ khí +2. |
| Con trưởng cùng gian khổ | Đinh Liễn | Đứng kề Đinh Bộ Lĩnh thì +2 sát thương. |
| Nghĩa phụ | Trần Lãm | Đầu lượt ta, nếu Sĩ khí dưới mức khởi đầu thì +3. |
| Thân vệ | Phạm Phòng Át | Đứng kề một đơn vị `lord` nhận ít hơn 2 sát thương. |
| Thập đạo gánh sơn hà | Lê Hoàn | Khi Sĩ khí dưới ngưỡng cao (70) hoặc đang thiếu Lương thảo: +2 sát thương và nhận ít hơn 2. |
| Vách đá Hoa Lư | Phạm Hạp | Đứng trên núi, đầm lầy, vách đá hay cửa động nhận ít hơn 2 sát thương. |
| Nghĩa lớn trước danh phận | Phạm Cự Lạng | Đứng kề chủ tướng hoặc người cần bảo vệ, hay trên ô cổng hoặc ô hẹp: +1 sát thương và nhận ít hơn 1. |
| Hỏa công (lệnh) | Đơn vị cầm cung hoặc nỏ, chỉ ở chương có `fire` | Mỗi đơn vị một lần mỗi trận: bắn lửa vào một thuyền địch trong tầm. Lửa gây `fire.damage` rồi lan sang thuyền địch kề theo chiều gió của lượt. |

Lệnh *Hỏa công* là `{ kind: "skill", skill: "fire", targetId }`. Thuyền Chiêm ở Phần III Ch.3 bị bão đánh đắm theo kịch bản, không cần đánh.

## Ghi chú triển khai: ra lệnh tại chỗ (05/12/2026)

- Chọn một quân phe ta thì bảng lệnh hiện ngay cho chỗ đang đứng (Đánh nếu có địch trong tầm, kỹ năng, Chờ). Địch đánh được từ chỗ đứng có viền đỏ; chạm vào là xem dự báo. Chạm ô xanh vẫn đi như cũ.

## Ghi chú triển khai: EXP phụ (05/12/2026)

Ở màn chuẩn bị, người chơi chọn một đơn vị trong đội hình làm người nhận EXP phụ (mặc định là chủ tướng). Trong trận, EXP mà quân đồng hành (`transient`: sứ giả, quân chiêu dụ, quân phục binh… không ở lại đội hình) kiếm được sẽ cộng cho người ấy (`BattleSetup.expHeir`); nhật ký ghi "EXP (phụ, từ …)". Người nhận đã gục hoặc rời trận thì quân đồng hành tự giữ EXP như cũ.

**NPC (Shan chốt 06/12/2026).** Chỉ nhân vật chủ chốt (`isHistorical` và không `transient`, không công trình) nhận EXP, vào đội hình, ngồi ghế dự bị. Đơn vị phe ta không phải nhân vật chủ chốt (quân không tên) được nạp với `transient: true`: cấp và chỉ số theo chương, EXP chuyển cho người nhận EXP phụ, gục không tính vào nhiệm vụ "Không ai gục", mục đội hình cũ của chúng trong bản lưu bị bỏ qua. Ô đặt quân có `auto: true` là **NPC tự hành**: người chơi không chọn được, vẽ màu xanh lá; khi người chơi bấm kết thúc lượt, `nextAllyCommand` cho chúng đi từng bước theo `behavior` (dùng chung AI với quân địch, nhắm quân địch), xong mới sang lượt địch. *Chiêu Văn* (Trần Nhật Duật) nay cộng cho cả NPC đứng kề.

## Ghi chú triển khai: menu hành động, ô cố định (Shan chốt 06/12/2026)

- **Bàn cờ không zoom.** Ô có cỡ cố định (48px; 40px khi khung bàn cờ hẹp dưới 640px). Bản đồ lớn hơn khung thì kéo chuột/ngón tay, lăn chuột (Shift + lăn: cuộn ngang), hoặc di con trỏ ô bằng phím mũi tên; bàn cờ tự cuộn theo con trỏ.
- **Menu hành động** hiện ngay trên bàn cờ khi quân ta đi tới ô mới (hoặc chạm lại chính nó để ra lệnh tại chỗ): Đánh, kỹ năng, Dùng đồ, Trang bị, Trao đổi, Thông tin, Chờ. Chọn Đánh/kỹ năng/Chờ là xong lượt của quân, không hỏi lại. Chạm ô trống khi chưa chọn quân mở menu bản đồ (Kết thúc lượt, Vùng nguy hiểm).
- **Quay lại**: nút "↩ Quay lại" trả quân về chỗ cũ, chỉ hiện khi quân chưa làm gì ở ô mới (cờ `moved` chưa bật).
- **Dùng đồ và Trao đổi không hết lượt** (lệnh core `{type:"free", unitId, to, action}`, `action` là `{kind:"item", index}` hoặc `{kind:"trade", withId, give?, take?}`): lệnh chốt bước đi và bật `moved`, sau đó quân chỉ còn đánh/kỹ năng/chờ tại chỗ. Trao đổi chỉ giữa hai nhân vật chủ chốt đứng kề, đưa/nhận một món trong túi, không vượt sức chứa túi. Đổi vũ khí (`swap`, Trang bị) không chốt bước đi. `moved` xóa khi bắt đầu lượt.
- **Chuột và bàn phím đều chơi trọn vẹn**: chuột rê để xem ô, chạm/nhấn để chọn; phím mũi tên di con trỏ (hoặc dòng menu khi menu mở), Enter/Space chọn, Esc lùi một bước. Đang ở chế độ chọn mục tiêu, chạm/Enter lần đầu xem dự báo, lần hai (hoặc khi con trỏ đã nằm trên mục tiêu) là đánh.

## Ghi chú triển khai: bàn phím trọn vẹn, cỡ ô theo màn hình (07/12/2026)

- **Cỡ ô** chỉ phụ thuộc màn hình, không phụ thuộc bản đồ: lấy cỡ để khung chứa vừa 20×14 ô, bội số của 4, trong 40–64px (màn 1920×1080 được 64px). Bản đồ lớn hơn (Ch.4 Phần 1 nay 30×20) thì cuộn.
- **Menu hành động** đặt cùng hàng với quân, ở mép khung phía đối diện (quân nửa trái thì menu bên phải), để không che quân và ô quanh nó; khung hẹp (điện thoại) thì menu ở nửa trên hoặc dưới, phía không có quân.
- **Phím tắt trong trận**: `N` quân kế tiếp chưa đi (`Shift+N` quân trước), `E` menu bản đồ (Kết thúc lượt, Vùng nguy hiểm, Tốc độ địch, Rời trận), `D` vùng nguy hiểm, `S` tốc độ địch.
- **Màn ngoài trận** (chọn chương, chuẩn bị, báo cáo…): mũi tên dời tiêu điểm giữa các nút, Enter/Space bấm; mỗi màn mới tự đặt tiêu điểm vào nút chính đầu tiên (`useArrowFocus`).

## Ghi chú triển khai: Ghé (07/12/2026)

`FreeAction` thêm `{kind:"visit"}` (lệnh `free`, không hết lượt). `visitAt(setup, state, pos)` trả chỗ ghé: đồ đặt sẵn (`BattleSetup.finds`) ưu tiên, sau đó địa hình có `visit`. Đồ ngẫu nhiên dùng RNG riêng `BattleState.lootRng`, seed `createBattle(..., { lootSeed })`: giao diện rút seed mới mỗi lần vào trận/đánh lại, nên giao tranh vẫn tất định theo seed chương. Ô đã ghé ở `state.visited` (vẽ mờ; ô có đồ chưa ghé không đánh dấu); đồ không vào túi được dồn vào `state.found`, `settleVictory` chuyển về kho chung (`goods`, `convoy`, tiền, vật liệu). Bảng đồ và mẫu: [dia-hinh-va-vat-pham.md](../design/v10/dia-hinh-va-vat-pham.md).

## Ghi chú triển khai: chở quân bằng thuyền (07/12/2026)

`Action` thêm `{kind:"board", boatId}` (người lên thuyền, hết lượt) và `{kind:"drop", passengerId, at}` (thuyền thả người, hết lượt của thuyền). `UnitState.aboard` = id thuyền; `alive()` và ô chiếm chỗ bỏ qua người trên thuyền, vị trí đi theo thuyền (`moveAlong`). `moveBudget()` trừ `rules.boarding.movPenalty` cho mỗi người chở. Sau mỗi lệnh, `overboard()` cho người trên thuyền đã chìm/rời trận bơi vào bờ. Địch chưa dùng thuyền chở quân (AI chưa có).

## Ghi chú triển khai: cỡ bản đồ Phần 1 (07/12/2026)

Shan đồng ý cỡ bản đồ theo loại chương. Phần 1: Ch.1 20×14, Ch.2 20×14, Ch.3 24×16, Ch.4 30×20 (vẽ lại), Ch.5 20×14, Ch.6 24×16, Ch.7 24×14, Ch.8 28×16, Ch.9 24×16, Ch.10 26×16. Các chương trừ Ch.1 và Ch.4 được phóng to bằng cách nhân đôi đều một số hàng, cột (giữ bố cục cũ), vị trí quân, vùng, vật phẩm dời theo; giới hạn lượt và nhiệm vụ "xong trong N lượt" nhân theo tỉ lệ phóng (số tạm). Lượt sự kiện, lượt viện binh, nhiệm vụ "giữ N lượt" giữ nguyên.

## Ghi chú triển khai: mẫu bản đồ khám phá Ch.1 (07/12/2026)

Shan chốt cỡ 32×22 (chương thường) và 40×28 (trận lớn), thay cho cỡ ở mục trên. Ch.1 vẽ tay 32×22: túi đồi tây bắc chỉ vào qua cửa động (rương lúa); suối chia đôi bản đồ, ba chỗ qua (đầu nguồn cạn, cầu tre, chỗ cạn nam); trang hào trưởng có tường bao, cổng nam khóa (`gate-closed`). Hai cách vào: nhặt "Chìa khóa cổng trang" ở lều quản trang (sự kiện `collected:chia-khoa` → `set-tiles` cổng thành `gate` + cảnh `p1-ch01-chia-khoa`), hoặc tới xóm Mía nghe ông lão kể (sự kiện `reached: xom-mia` → mở hang ở tường đông + cảnh `p1-ch01-loi-mon`). Không cần cơ chế mới: dùng `items`, `events`, `areas` sẵn có.

## Thủy chiến (Shan chốt 07/12/2026)

Số trong `constants.json` → `naval` (số tạm).

- **Người dưới nước** (không phải thuyền, không ngồi trên thuyền, đứng ở ô có thẻ `water` trừ bến đò): bên đánh vào được `+swimAvoid` Hit (khó né) và mục tiêu mất `swimDef` Thủ; người dưới nước **không đánh trả**.
- **Bơi chậm:** `amphibious` đi sông sâu và bãi cọc 4 điểm/ô, nước nông 2 điểm/ô (bộ binh thường vẫn 3 điểm ở nước nông, không vào sông sâu).
- **Dòng chảy:** `map.current` là hướng xuôi dòng (`N/S/E/W`). Trên ô nước, bước xuôi dòng bớt `currentStep` điểm (tối thiểu 1), ngược dòng thêm `currentStep`. Chương có thủy triều: lúc nước lên dòng chảy đảo chiều (triều đẩy vào). Đang đặt ở p1-ch08, p1-ch09, p3-ch04, p3-ch07, p6-ch15 (đều xuôi về phía đông).
- **Áp mạn** (`action: grapple`): thuyền đang chở quân đứng kề thuyền địch; người trên thuyền có vũ khí đánh gần, Công cao nhất nhảy sang đánh (giao tranh thường, thuyền địch phản đòn). Hạ được thuyền thường (không phải chủ tướng, không chở ai) thì **cướp thuyền**: thuyền sang phe ta với nửa HP, tính như đã hạ (`down:<tag>`, đếm `seized`).
- **Đục thuyền** (`action: sabotage`): người đứng dưới nước kề thuyền địch gây `sabotageDamage` sát thương cố định, không bị đánh trả. Đếm `sabotage:<id>`.
- **Thuyền chìm:** người trên thuyền rơi xuống nước ngay chỗ thuyền (hoặc ô kề). Ai không đứng được dưới nước thì tạm bơi như lội nước (`swimming` giữ cách đi cũ) tới khi bước lên ô không phải nước.
- **Hình ảnh:** thuyền vẽ thân nhọn mũi, quay theo bước đi cuối (`facing`); lâu thuyền to và có lầu, thuyền vận tải có hòm, hỏa thuyền có lửa. Ô nước có mũi tên trắng chỉ hướng dòng chảy lúc này. Đồng hồ con nước ở cột bên.
- **AI địch** áp mạn khi thuyền có lính (chấm điểm như đánh thường, thưởng thêm vì cướp được thuyền) và đục thuyền khi có người dưới nước. Lính thủy đặt sẵn trên thuyền bằng trường `aboard` của đặt quân (cùng ô với thuyền, kể cả trong đợt viện binh). Đã thêm lính thủy cho thuyền lớn ở p1-ch09, p3-ch04, p3-ch07, p6-ch15.

## Phe thú hoang (Shan chốt 08/12/2026)

- Phe thứ ba `wild` (`Faction = Side | "wild"`; Sĩ khí, Lương thảo, lượt chỉ có ở `Side`). Thú đi trong lượt địch, thù cả phe ta lẫn phe địch; quân địch cũng đánh thú.
- **Không chủ động tấn công:** mỗi con có `territory` (tên vùng ở đặt quân). Nó chỉ nhắm ai đang đứng trong vùng và không bước ra ngoài vùng; không có vùng thì vùng chỉ là ô nó đứng (đứng yên, chỉ phản đòn). Vùng nguy hiểm trên bàn cờ của thú chỉ tô các ô trong lãnh thổ. Thú không đánh công trình.
- Thú về 0 HP thì bỏ chạy (`onZeroHp: "retreat"`), đếm `down:<tag>`, không đổi Sĩ khí. Phe ta đuổi được thú có `food` thì thêm Lương thảo và cộng bộ đếm `food` (đồ ghé được có `supply` cũng cộng `food`). Người bị thú hạ chỉ trừ Sĩ khí phe mình.
- Vũ khí của thú có `type: "natural"`, ngoài vòng khắc chế; thú lớn có archetype `beast`, giáo khắc chế (`effectiveAgainst: "beast"`).
- Thú nước `moveType: "aquatic"`: chỉ đi ô nước, đầm, lau (cá sấu thêm bãi bùn), không bị phạt bơi, gặm được thuyền như đục thuyền.
- Trâu, người đi theo là NPC phe ta `auto` + `flee` tới `goalArea` (đếm `escaped:<tag>`). Sự kiện mới `held` (`{ held, unitId, turns }`): đơn vị đứng liền trong vùng đủ số lượt.
- Đơn vị thú ở `content/units/wild.json` (hổ, báo, lợn rừng, gấu, voi rừng, cá sấu, cá mập, thuồng luồng là truyền thuyết). Số tạm.

## Bị thương

Shan chốt 08/12/2026: không có permadeath. Nhân vật chính chỉ chết khi cốt truyện chép như vậy; gục trong trận thì ghi là **bị thương**.

- Khi thắng trận, nhân vật phe ta có HP 0 (gục, rút lui hay bị bắt; không tính thoát khỏi bản đồ theo nhiệm vụ) được ghi `wounded` trong đội hình (`RosterEntry.wounded`).
- Trận kế tiếp (chương chính hay Diễn võ trường), nhân vật đó vào trận với `rules.wounded.hpPercent`% HP tối đa (tạm 70%). Trận đó thắng mà không gục thì lành, gục nữa thì vẫn bị thương.
- Trận tập (`practice`) không gây bị thương. Màn chuẩn bị và báo cáo chương ghi "Bị thương".
- Chữa ngoài trận (Shan 08/12/2026): ở màn chuẩn bị, nút "Chữa thương" tiêu một lượt dùng của thuốc hồi máu (đồ dùng có hiệu ứng `heal`), lấy trong túi nhân vật trước rồi tới kho; chữa xong vào trận đủ HP (`treatWound`).

