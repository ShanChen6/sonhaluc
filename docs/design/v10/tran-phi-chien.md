# Trận phi chiến đấu và phe thú hoang

> **Kết quả chốt (08/12/2026):** Shan "đồng ý và triển khai" theo các đề xuất ★ bên dưới (★1 thú rơi lương; ★2 chưa thuần thú; ★3 thêm làm chương chính, bản lưu cũ tự đổi id; ★4 giữ danh sách). Shan thêm: **thú hoang không chủ động tấn công**, chỉ vồ ai bước vào lãnh thổ của nó. Khi làm, bỏ trận "Thuyền nhỏ ra Tam Trĩ" vì P6 Ch.7 (Thoát Vòng Vây Vạn Kiếp) đã là đúng trận ấy; thay bằng thêm cá mập vào P6 Ch.7. Luật trong code: [combat-spec.md](../../implementation/combat-spec.md#phe-thú-hoang-shan-chốt-08122026).

Shan chốt 08/12/2026: mỗi phần có 1–2 trận không lấy đánh quân địch làm mục tiêu chính (vượt biển, kiếm lương, hộ tống, xây dựng…), và thêm một **phe thú hoang**.

## 1. Phe thú hoang (`wild`)

**Luật chung (đề xuất):**

- Phe thứ ba, đi sau phe địch mỗi lượt. Thú hoang thù cả quân ta lẫn quân địch, và quân địch cũng đánh thú (AI địch coi thú là mục tiêu như quân ta).
- Mỗi con có **vùng lãnh thổ** (`territory`: một vùng tên trên bản đồ). Thú **không chủ động tấn công**: chỉ đánh ai đang đứng trong vùng, không bước ra khỏi vùng. Không ai trong vùng thì nó đứng yên.
- Về 0 HP thì nó bỏ chạy (`onZeroHp: "retreat"` như tướng địch tháo chạy), không chết. Đuổi được thú đi cũng tính là xong việc.
- Thú không cầm vũ khí, nên không nằm trong vòng khắc chế Kiếm > Rìu > Giáo. Dù vậy, giáo vẫn khắc chế thú lớn (hổ, voi) như khắc chế kỵ binh, vì người xưa săn thú lớn bằng giáo.
- Thú không chiếm ô, không nhặt đồ và không kích hoạt sự kiện `reached`.

**Các loài:**

| Loài | Nơi ở | Kiểu | Ghi chú |
|---|---|---|---|
| Hổ | rừng, núi | nhanh (di chuyển 6), đòn mạnh | thú nguy hiểm nhất trên cạn |
| Báo | rừng | nhanh, né cao, máu ít | đi một mình, hay núp trong rừng |
| Lợn rừng | rừng, ruộng | húc rồi lùi một ô (dùng lại hiệu ứng đẩy lùi) | phá ruộng, hay đi theo đàn 2–3 con |
| Gấu | núi | máu trâu, chậm | |
| Voi rừng | rừng thưa | lãnh thổ nhỏ, rất trâu | nên đi vòng |
| Cá sấu | sông, đầm, bãi lầy | chỉ ở dưới nước và trên bãi bùn; đánh người đang bơi hoặc đang đứng ven bờ | có sử: cá sấu ở sông Lô năm 1282 (Toàn thư) |
| Cá mập | biển | chỉ ở dưới nước; đánh người bơi, gặm thuyền nhẹ (dùng lại luật đục thuyền) | |
| Thuồng luồng | sông, biển | như cá mập nhưng to hơn, có thể quấn giữ một thuyền (thuyền đó đứng yên 1 lượt) | **truyền thuyết**, chỉ xuất hiện trong trận có ghi chú truyền thuyết |

★1. Đánh thú có rơi lương không? Hiện luật là địch không rơi gì. Đề xuất: **chỉ thú hoang rơi lương** (Lương thảo +N khi đuổi hoặc hạ được), để trận kiếm lương có cách thứ hai ngoài lục làng.

★2. Có cho thuần thú (bắt voi, ngựa hoang về dùng) không? Đề xuất: **chưa làm**, để sau. Riêng voi chiến của các phần sau vẫn là quân lính bình thường.

## 2. Danh sách trận đề xuất

Có hai cách đưa vào game. Cách A là **thêm chương mới**. Cách B là **làm lại một chương đã có** mà vốn ít đánh nhau, thay phần lớn quân địch bằng thú và địa hình.

| Phần | Trận | Năm | Cách | Mục tiêu | Thú và trở ngại | Nguồn |
|---|---|---|---|---|---|---|
| 1 Ngô Quyền | **Đường vào Ái Châu** | khoảng 930 | A | Đưa đoàn người Đường Lâm qua rừng núi tới trại của Dương Đình Nghệ ở Ái Châu | hổ, lợn rừng, suối lũ | Ngô Quyền theo Dương Đình Nghệ, được giao coi Ái Châu (Toàn thư); chuyến đi là **hư cấu** |
| 2 Đinh Bộ Lĩnh | **Giữ đàn trâu Đào Áo** | thuở nhỏ | A (trước Ch.1) | Lùa đủ đàn trâu về làng trước tối, mỗi con trâu là một đơn vị NPC tự đi | hổ rình ven rừng, đầm lầy | Chuyện chăn trâu theo truyền thống dân gian; trận là **hư cấu** |
| 3 Lê Hoàn | **Đào kênh Đồng Cổ – Bà Hòa** | 983 | A (sau Ch.9) | Đào 5 đoạn kênh xuyên núi (đứng ở chỗ đào đủ lượt, như xây tường ở P2 Ch.9) rồi đưa thuyền qua | hổ trên núi, đá lở, sóng biển ngoài cửa | Toàn thư năm 983: đường núi hiểm, đường biển sóng to, vua sai đào kênh |
| 4 Lý Công Uẩn | **Hành Quân Dời Đô** (Ch.5 có sẵn) | 1010 | B | Như cũ: đưa 4 thuyền ngự tới bến Đại La | Thay bớt quân cướp bằng cá sấu và ghềnh nước; giữ cảnh rồng vàng (**truyền thuyết**) | Toàn thư năm 1010 |
| 5 Lý Thường Kiệt | **Vượt biển sang Khâm Châu** | 1075 | A (trước Ch.3) | Đưa đoàn thuyền chở quân qua vịnh tới bãi đổ bộ trước lượt N, không để thuyền tuần của Tống thấy | cá mập, gió ngược, bão nhỏ (hiệu ứng `damage` đã có) | Quân thủy bộ cùng tiến năm 1075 (Toàn thư); chi tiết đường biển là **hư cấu** |
| 6 Trần | **Văn tế cá sấu sông Lô** | 1282 | A (cạnh Ch.5 Bình Than) | Hộ tống Nguyễn Thuyên tới bờ sông đọc văn tế. Trong lúc chờ đọc xong (3 lượt), phải giữ dân chài và thuyền | cá sấu | Toàn thư năm 1282: cá sấu đến sông Lô, Nguyễn Thuyên làm văn ném xuống sông, cá sấu bỏ đi |
| 6 Trần | ~~Thuyền nhỏ ra Tam Trĩ~~ (bỏ: P6 Ch.7 đã là trận này, chỉ thêm cá mập) | 1285 | B | Hai vua đi thuyền nhỏ tới Tam Trĩ, thuyền ngự đi hướng khác về Ngọc Sơn để đánh lừa. Người chơi lái cả hai: thuyền ngự phải kéo thuyền giặc đi xa, thuyền nhỏ phải lọt qua | cá mập, đá ngầm; quân Nguyên chỉ đi tuần, không cần đánh | Toàn thư năm 1285 |
| 7 Hồ Quý Ly | **Đá cho thành Tây Đô** | 1397 | A (trước Ch.8) | Chở đá từ mỏ về, xếp đủ các đoạn tường thành | hổ, gấu trên núi đá; đường lầy | Toàn thư năm 1397 chép việc xây thành ở động An Tôn; chuyện chở đá trong trận là **hư cấu** |
| 8 Lam Sơn | **Linh Sơn hết lương** | 1418 | A (sau Ch.2) | Gom đủ N lương trong rừng trước khi Sĩ khí cạn: lục hang, đào củ, săn thú, tránh quân Minh đi lùng | hổ, lợn rừng, gấu; toán lính Minh đi lùng (nên né, không cần đánh) | Toàn thư năm 1418: "vua hết lương, không còn gì nổi lửa"; *Bình Ngô đại cáo*: "Khi Linh Sơn lương hết mấy tuần" |
| 9 Chúa Nguyễn | **Chăn trâu ở Tùng Châu** | khoảng 1625 | A (sau Ch.1) | Đào Duy Từ chăn trâu cho nhà phú hộ: lùa đàn về chuồng, giữ đàn khỏi thú dữ | hổ, lợn rừng | Đào Duy Từ ở chăn trâu cho nhà giàu ở Tùng Châu (theo ĐNTL, **cần đối chiếu** bản dịch); trận là **hư cấu** |
| 10 Tây Sơn | **Xuất Quân Thần Tốc** (Ch.8 có sẵn) | 1788 | B | Như cũ: Huệ ra Tam Điệp trong 7 lượt, kén lính ở 3 làng | Thêm hổ trên đèo và suối lũ; giữ toán do thám nhưng bớt quân địch | Hoàng Lê nhất thống chí hồi 14 |

★3. Cách A thêm chương mới thì số chương trong phần đó đổi (ví dụ Phần 8 Ch.3 cũ thành Ch.4). Đề xuất: **thêm làm chương chính**, rồi đổi id các chương sau. Bản lưu cũ của phần đó được tự chuyển id, không mất tiến độ. Phương án khác là thêm làm **Ngoại truyện** (`side: true`, như P6 Ch.15): không đổi số chương, nhưng không bắt buộc chơi.

★4. Có muốn cắt bớt cho đúng 1–2 trận mỗi phần không? Danh sách trên có 11 trận: Phần 6 có 2, các phần khác có 1. Có thể bỏ "Văn tế cá sấu" hoặc "Tam Trĩ".

## 3. Việc code (đã làm 08/12/2026)

- Phe `wild`: lượt riêng sau phe địch, AI theo vùng lãnh thổ, AI địch nhắm được thú, thắng thua không tính thú.
- Đơn vị thú: `content/units/wild.json`, kiểu di chuyển `swim-only` cho cá sấu, cá mập, thuồng luồng. Cá sấu đi được cả bãi bùn.
- Đàn trâu, đoàn người: NPC tự đi tới vùng đích (dùng lại `flee` + `goalArea`, nhưng là phe ta). Thú đánh trúng thì con trâu chạy loạn một lượt.
- Điều kiện mới `supply-at-least` (gom đủ lương), và thêm bộ đếm `escaped:<tag>` cho phe ta (đếm số đến nơi).
- Lương rơi khi đuổi được thú (nếu ★1 chọn có).
- Ghi một dòng vào `decisions.md` và thêm bài về phe thú vào `combat-spec.md`.

## 4. Đã làm (08/12/2026)

| Chương mới | Trận |
|---|---|
| `p1-ch02` | Đường Vào Ái Châu |
| `p2-ch01` | Giữ Đàn Trâu Đào Áo |
| `p3-ch11` | Đào Kênh Đồng Cổ – Bà Hòa (983) |
| `p5-ch03` | Vượt Biển Sang Khâm Châu (1075) |
| `p6-ch05` | Văn Tế Cá Sấu Sông Lô (1282) |
| `p7-ch08` | Đá Cho Thành Tây Đô (1397) |
| `p8-ch02` | Linh Sơn Hết Lương (1418) |
| `p9-ch02` | Chăn Trâu Ở Hoài Nhân |

Thêm thú vào chương có sẵn: `p4-ch05` (cá sấu ở bãi cạn), `p6-ch07` (cá mập ở lạch sâu và cửa Tam Trĩ), `p10-ch08` (hổ ở đèo, lợn rừng ở rừng giữa). Các chương sau chỗ chèn đều lùi một số; bảng chuyển id ở `src/lib/save.ts` (`INSERTED_V6`, bản lưu v6).
