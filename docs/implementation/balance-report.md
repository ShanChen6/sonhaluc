# Báo cáo cân bằng (bot tự chơi, 08/12/2026)

Số liệu từ `pnpm sim` (scripts/sim.ts + scripts/bot.ts), 3 lần/chương, giới hạn lượt nới ×2 để thấy bot thắng sau bao lâu. `scripts/turns.ts` đo số lượt đi thẳng tới đích (chỉ địa hình, không tính quân chặn).

## Bot làm được gì, không làm được gì

- Bot người chơi chấm điểm từng ô đi được: đánh (sát thương kỳ vọng, cơ hội hạ, phản đòn), nói chuyện, chữa, tiến về mục tiêu; tránh ô có thể bị đánh chết; giữ máu cho quân `isProtected`. Phe địch và đồng minh tự động dùng đúng AI trong game (`nextEnemyCommand`, `nextAllyCommand`).
- Bot **không** giải câu đố: mở cổng bằng chìa, nhổ cọc, hộ tống, lên thuyền, gom đồ rồi rút. Chương có mục tiêu như vậy gần như luôn hết lượt.
- Vì vậy tỉ lệ thắng của bot là **cận dưới**: bot thắng dễ thì người chơi chắc chắn thắng dễ; bot thua chưa chắc chương khó.

## Kết quả độ Thường (bot thắng 88/357 lượt chạy; 40/119 chương thắng ít nhất 1 lần)

Có thể **quá dễ** (bot thắng 3/3, sớm hơn giới hạn, không gục ai): p2-ch01, p3-ch06, p6-ch02, p6-ch03, p7-ch03, p8-ch05, p8-ch12, p9-ch08.

Bot **thắng nhưng quá giới hạn lượt** (đã nới, xem dưới): p1-ch05 (25/15), p2-ch02 (9/7), p2-ch03 (15/12), p2-ch04 (24/14), p2-ch05 (18/14), p2-ch12 (8.7/8), p3-ch09 (22.5/14), p6-ch06 (23.7/14), p7-ch07 (15/12), p7-ch08 (15.3/12), p8-ch09 (13/12), p9-ch10 (12/10), p9-ch11 (19/12).

Thua vì **quân chủ chốt gục** dù còn lượt (đáng xem có quá khó không): p1-ch03, p1-ch09, p2-ch09, p3-ch12, p4-ch01, p4-ch10, p5-ch05, p5-ch07, p5-ch11, p6-ch07, p7-ch05, p7-ch11, p8-ch10, p8-ch13, p9-ch01, p9-ch04, p10-ch02, p10-ch03, p10-ch11.

Chương trận **thủ đủ lượt** (`turn-reached`) bot đều sống sót: p1-ch10, p3-ch03, p3-ch04, p6-ch08, p7-ch01, p7-ch02, p7-ch04 (p6-ch01 thua 2/3, p9-ch09 thua cả 3).

Còn lại: bot hết lượt hoặc kẹt ở câu đố, chưa kết luận được.

Quan sát riêng:
- p1-ch01: lính kiếm tinh nhuệ (21 HP, đánh 7–9) áp đảo hương binh (18 HP, đánh 4); AI dồn đánh Ngô Quyền.
- Đường đi tới đích không tới được nếu không qua câu đố (thuyền, cổng): p3-ch07, p4-ch08, p5-ch01/03/05/08, p6-ch04, p6-ch15, p7-ch06, p10-ch02, p10-ch04.

## Độ Dễ

Cùng cách chạy, độ Dễ (địch −15% HP, −1 công): bot thắng **121/357** lượt chạy, **52/119** chương thắng ít nhất 1 lần (Thường: 88/357, 40/119). Hệ số độ khó có tác dụng rõ: các chương bot thua sạch ở Thường mà thắng ở Dễ gồm p1-ch03, p1-ch09, p4-ch01, p8-ch07, p9-ch03, p9-ch06, p9-ch09, p10-ch05.

Vài chương Dễ thắng ít hơn Thường (p2-ch05, p2-ch12, p8-ch03, p10-ch07, p6-ch16): 3 lần/chương quá ít nên dao động lớn, chưa phải lỗi.

## Đã chỉnh (08/12/2026, Shan chọn "chỉnh ngay theo số liệu bot")

- **Giới hạn lượt** (33 chương, chỉ tăng, không giảm): lấy số lớn nhất giữa giới hạn cũ, lượt TB bot thắng + 1, và 1,5 × số lượt đi thẳng + 4. Chương thủ đủ lượt (`turn-reached`) giữ nguyên. Lời nhiệm vụ "trong N lượt" đổi theo.
- **`enemyScale`** (trường mới trong file chương, cộng dồn với độ khó): `{ "hpMult": 1, "atk": -1 }` ở 20 chương: p1-ch01, p1-ch03, p1-ch09, p2-ch09, p3-ch12, p4-ch01, p4-ch10, p5-ch05, p5-ch07, p5-ch11, p6-ch07, p7-ch05, p7-ch11, p8-ch10, p8-ch13, p9-ch01, p9-ch04, p10-ch02, p10-ch03, p10-ch11.
- **Bật lại thua do hết lượt** (`TURN_LIMIT_ENFORCED = true`).
- Chạy lại bot với giới hạn thật (không nới): thắng 87/357, 43/119 chương (trước khi chỉnh, dù được gấp đôi lượt: 88/357, 40/119). p4-ch01 từ 0/3 lên 3/3.

## Vòng 2 (08/12/2026 chiều)

- **Làm khó chương quá dễ** bằng `enemyScale`: `{ hpMult 1.1, atk +1 }` ở p2-ch01, p6-ch02, p6-ch03, p8-ch05, p8-ch12, p9-ch08; p7-ch03 `{ 1.2, +1 }`; p3-ch06 chỉ `{ 1.1, 0 }` (thử +1 công thì bot thua cả 3). Bot vẫn thắng các chương này, nhưng chậm hơn hoặc có người gục.
- **Thử nới 12 chương bot thua cả ở Dễ** (p2-ch09, p4-ch05, p5-ch07, p5-ch11, p6-ch07, p6-ch10, p7-ch11, p8-ch10, p9-ch04, p10-ch01/02/03) bằng `{ 0.9, −1 }`: bot vẫn thua cả, nhiều trận thua mà không ai gục, không hết lượt (thua vì điều kiện nhiệm vụ: để địch tới đích, mất công trình, người được hộ tống…). Chỉ số không phải nguyên nhân nên đã trả lại như cũ. Mấy chương này cần người chơi thử.

## Chưa làm

- Chương câu đố cần người chơi thử, bot không đo được.
- Hệ số độ khó (`enemyDifficulty`) và `enemyScale` vẫn là số tạm.
