# Đặc tả AI địch

> Trạng thái: **bản nháp** (05/12/2026). Trọng số chấm điểm là số **tạm**, chỉnh ở M6 bằng script mô phỏng.

AI nằm trong `src/core/ai/`, là TypeScript thuần như phần còn lại của `src/core`: không gọi `Math.random()` trực tiếp mà dùng RNG có seed của trận, nên cùng seed và cùng chuỗi lệnh thì AI đi giống hệt. AI chỉ được đọc những gì người chơi cũng thấy (**ngang bằng thông tin**): không biết vị trí đơn vị đang ẩn trong sương mù hay trong rạch mai phục, không biết kết quả RNG trước khi đánh.

## 1. Cấu trúc

```
EnemyPhase
  └─ với mỗi đơn vị địch, theo thứ tự ưu tiên (mục 4):
       1. Đọc hành vi (behavior) và trạng thái kích hoạt
       2. Sinh các nước đi hợp lệ: (ô đứng, hành động, mục tiêu)
       3. Chấm điểm từng nước đi (mục 3)
       4. Chọn nước điểm cao nhất (hòa điểm → RNG có seed)
       5. Áp Command như người chơi (Move, Attack, Wait, UseItem…)
```

AI dùng **cùng hàm** tìm đường, vùng tấn công và dự báo giao tranh (`combat/forecast`) với giao diện người chơi. Không có công thức riêng cho AI.

## 2. Hành vi (behavior)

Mỗi đơn vị địch trong file chương có một `behavior`. Hành vi quyết định **nơi được đi** và **khi nào bắt đầu hành động**; phần chấm điểm (mục 3) quyết định **đánh ai**.

| Hành vi | Mô tả | Ví dụ trong GDD |
| :--- | :--- | :--- |
| `charge` | Tiến về đơn vị địch gần nhất, đánh khi vào tầm | Lính đồn, quân thu thuế |
| `hold` | Đứng yên tại ô, chỉ đánh đơn vị lọt vào tầm từ ô đang đứng | Cung thủ trên tường thành, chỉ huy đồn |
| `guard-area` | Đứng yên tới khi có đơn vị ta bước vào `area`, sau đó chuyển `charge` | Trại lính Quy Nhơn, đồn Hà Hồi |
| `in-range` | Chỉ di chuyển nếu đi xong đánh được ngay; nếu không thì đứng | Kỵ binh tuần tra |
| `escort` | Bám theo một đơn vị (`target`), chặn đường đến đơn vị đó | Cận vệ bảo vệ boss |
| `retreat` | Chạy về `area` (cửa biển, mép bản đồ); thoát được là mất khỏi trận | Thuyền địch thoát ở Rạch Gầm, quân giữ thành Phú Xuân |
| `objective` | Đi tới một ô hoặc phá một mục tiêu (đốt kho, phá cổng) | Cường hào đốt kho phụ (Phần VII Ch.2) |
| `scripted` | Chỉ hành động theo `ChapterEvent` | Phạm Ngô Cầu kéo cờ trắng (Phần VII Ch.7) |

Kích hoạt (`trigger`), dùng chung cho mọi hành vi:

- `{ turn: n }`: bắt đầu từ lượt `n` (viện binh, tổng tấn công).
- `{ area }`: khi đơn vị ta vào vùng.
- `{ attacked: true }`: khi bị đánh.
- `{ event: id }`: khi một sự kiện chương xảy ra (gió đổi, cổng mở).

Trước khi kích hoạt, đơn vị dùng hành vi `hold`.

## 3. Chấm điểm nước đi

```
score = W_damage   × sát thương dự kiến (đã nhân Hit)
      + W_kill     × [hạ được mục tiêu]
      + W_priority × độ ưu tiên mục tiêu
      − W_risk     × sát thương dự kiến phải nhận ở lượt người chơi tới
      + W_terrain  × lợi thế ô đứng (Avoid, Def, công sự)
      + W_goal     × tiến gần mục tiêu của hành vi
```

| Trọng số | Giá trị tạm | Ghi chú |
| :--- | :--- | :--- |
| `W_damage` | 1.0 | |
| `W_kill` | 40 | Ưu tiên kết liễu |
| `W_priority` | 10 | Xem bảng ưu tiên bên dưới |
| `W_risk` | 0.5 | Boss và `hold` dùng 0.2: ít sợ chết hơn |
| `W_terrain` | 2 | |
| `W_goal` | 5 | Chỉ khi hành vi có mục tiêu (`objective`, `retreat`, `escort`) |

Độ ưu tiên mục tiêu (cộng dồn):

- **Chủ tướng hoặc người cần bảo vệ:** `+3`, vì hạ họ là thắng trận.
- **Đơn vị Support hoặc Tactician:** `+2`.
- **Đơn vị bị khắc chế bởi binh chủng của AI:** `+1`.
- **Đơn vị HP dưới 30%:** `+1`.

**Độ khó** chỉ đổi trọng số, không đổi chỉ số địch:

| Độ khó | Thay đổi |
| :--- | :--- |
| Dễ | `W_kill` 20, `W_priority` 0, `W_risk` 0.1 (boss 0.05), `W_terrain` 0. Không phối hợp (mục 5). |
| Thường | Như bảng trên. |
| Khó | `W_kill` 60, `W_priority` 15, `W_risk` 0.3 (boss 0.2). Phối hợp (mục 5) chưa làm. |

Người chơi chọn độ khó khi bắt đầu mỗi phần (Shan chốt 05/12/2026); số nằm ở `aiDifficulty` trong `content/rules/constants.json`.

**Chỉ số địch theo độ khó (Shan chốt 08/12/2026):** ngoài trọng số AI, quân địch (không tính công trình, quân đứng yên, thú hoang) đổi chỉ số theo `enemyDifficulty`: Dễ máu ×0.85, sức −1; Khó máu ×1.1, sức +1 (số tạm). Áp cho quân có sẵn, viện binh và quân do sự kiện đưa vào (`forDifficulty` trong `src/data/chapters.ts`). Số lượng quân không đổi.

*Ghi chú M3 (05/12/2026):* bản đầu theo đặc tả cũ (Khó chỉ tăng `W_risk` lên 0.8) làm địch **dè dặt hơn nên dễ hơn**: bot thử thắng Ch.1 nhiều hơn ở Khó so với Dễ. Bộ số mới cho thứ tự đúng ở Ch.1 (bot thắng 32/29/26 trên 40 ván ở Dễ/Thường/Khó) và Khó rõ khó hơn ở Ch.6 (15 → 8), nhưng Dễ ở Ch.6 chưa dễ hơn Thường (11/40), vì địch liều lĩnh thì ít lao vào bãi cọc theo nhịp người chơi muốn. Chỉ đổi trọng số AI có thể không đủ để tạo khác biệt rõ; xem câu hỏi mở về độ khó.

## 4. Thứ tự đi trong lượt địch

1. Đơn vị có thể **kết liễu** một đơn vị ta (tính trước bằng dự báo).
2. Tầm xa (`ranged`, `siege`): đánh trước để không bị cận chiến chặn ô.
3. Cận chiến.
4. `retreat`, `objective`.
5. Đơn vị không làm gì được: `Wait`.

## 5. Phối hợp (chỉ ở Khó)

- **Dồn mục tiêu:** khi chấm điểm, nếu một đơn vị ta đã nhận đòn trong lượt này, điểm `W_kill` được tính theo HP còn lại.
- **Vây ô:** cộng điểm nhỏ cho ô đứng chặn đường rút của đơn vị ta đang bị đánh.
- **Không tự chặn:** không đứng vào ô cuối cùng dẫn tới mục tiêu của đồng đội.

## 6. Môi trường và cơ chế riêng

AI phải hiểu các cơ chế của GDD, vì người chơi sẽ dùng chúng để bẫy địch:

| Cơ chế | Hành xử AI |
| :--- | :--- |
| Thủy triều, cọc ngầm | AI **không** biết cọc ngầm khi nước lên, nhưng biết lịch triều đã công khai. Thuyền lớn không đi vào ô cọc đã lộ. Đây là bẫy chính ở Bạch Đằng. |
| Gió, dòng chảy | Tính chi phí di chuyển đã điều chỉnh theo gió và dòng chảy. |
| Mai phục, sương mù | Không nhìn thấy đơn vị ẩn, kể cả khi đi ngang qua. Chỉ lộ ra khi bị tấn công. |
| Công sự | Ô tường, cổng có HP là mục tiêu hợp lệ cho `siege` và `objective`. |
| Sĩ khí | Đơn vị địch Sĩ khí dưới 30 giảm `W_risk` xuống còn 0.1 (liều) hoặc chuyển `retreat` nếu chương có khai báo `routAt`. |
| Lương thảo | Phe địch không dùng Lương thảo, trừ khi chương khai báo. |

## 7. Dữ liệu trong file chương

```ts
interface EnemyPlacement {
  unitId: string;                // id trong content/units hoặc mẫu lính chung
  at: [x: number, y: number];
  level: number;
  behavior: "charge" | "hold" | "guard-area" | "in-range" | "escort" | "retreat" | "objective" | "scripted";
  trigger?: { turn?: number; area?: string; attacked?: boolean; event?: string };
  target?: string;               // escort: id đơn vị; objective/retreat: id vùng hoặc vật thể
  isBoss?: boolean;
  routAt?: number;               // Sĩ khí dưới mức này thì rút
  hidden?: boolean;              // ẩn tới khi tấn công (mai phục)
}
```

`ChapterDef` có thêm trường `enemies: EnemyPlacement[]` và `reinforcements: { turn: number; units: EnemyPlacement[] }[]` (xem [data-model.md](data-model.md)).

## 8. Kiểm thử

- Cùng seed và cùng trạng thái thì AI chọn cùng nước đi (test tất định).
- AI không bao giờ chọn nước đi bất hợp lệ (test thuộc tính, chạy hàng nghìn trạng thái ngẫu nhiên).
- AI không dùng thông tin ẩn: đặt một đơn vị ẩn trong tầm, kiểm tra AI không nhắm tới.
- Kịch bản mẫu: Bạch Đằng (thuyền lớn tránh cọc đã lộ), Rạch Gầm (thuyền địch `retreat` khi bị phục), Ngọc Hồi (địch `hold` sau ván phủ rơm).
- Mô phỏng AI đấu AI bằng `pnpm sim` để đo tỉ lệ thắng theo độ khó (phục vụ M6).
