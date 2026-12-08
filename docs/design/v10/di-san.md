# Chiến dịch độc lập và Di sản gián tiếp

> Trạng thái: **nguyên tắc đã chốt** (Shan, 05/12/2026). Các con số và danh sách thưởng bên dưới là **bản phác, số tạm**; phần chưa chốt ghi ở [open-questions.md](../../implementation/open-questions.md) câu 11.

## 1. Nguyên tắc

Mười phần trải qua nhiều triều đại và người chơi được **nhảy cóc tự do** giữa các phần, nên **không** kế thừa nhân vật kiểu truyền thống (mang nguyên cấp, chỉ số, vũ khí, kho đồ từ phần trước sang phần sau). Thay vào đó:

- **Chiến dịch độc lập về sức mạnh** (*Standalone Campaign*): mỗi phần tự cân bằng từ đầu. Cấp, EXP, chỉ số, binh chủng, vũ khí, kho đồ, vật phẩm thăng cấp và điểm Support chỉ sống trong phần đó.
- **Di sản gián tiếp** (*Legacy / Chronicle Bonus*): hoàn thành một phần để lại dấu trong cuốn Sơn Hà Lục, cho các phần khác một chút lợi thế **nhỏ, không bắt buộc**. Chơi phần nào trước cũng thắng được mà không cần Di sản.

## 2. Mở phần

- Mọi phần đã có chương đều mở ngay từ đầu, chọn bằng thanh "Phần" ở màn chọn chương.
- Trong một phần, chương vẫn mở lần lượt (Chương 1 luôn mở).
- Độ khó vẫn chọn trước khi vào mỗi phần và khóa trong phần đó.

## 3. Ấn Biên niên

Thắng chương cuối của một phần thì phần đó được đóng **Ấn Biên niên**. Màn chọn chương hiện số ấn đã có (ví dụ "Ấn Biên niên: 1/10").

**Di sản Biên niên** (số tạm): mỗi ấn của **phần khác** cho **+10% EXP** trong phần đang chơi, tối đa **+30%**. Áp cho EXP giao tranh và EXP hoàn thành chương. Ấn của chính phần đang chơi không tính, nên chơi lại một phần đã xong không tự mạnh lên.

## 4. Di sản nhân vật

Một số nhân vật có mặt ở hai phần liền nhau (Lê Hoàn ở Phần 2 và 3; Lý Công Uẩn ở Phần 3 và 4; Trần Nguyên Hãn ở Phần 7 và 8). Ở phần sau, nhân vật **bắt đầu từ mức cân bằng riêng của phần đó**, không mang cấp hay chỉ số cũ.

Nếu phần trước (nơi nhân vật đã xuất hiện) đã có Ấn Biên niên, nhân vật được **+1 vào chỉ số chiến đấu cao nhất** (Công, Thủ, Kháng, Kỹ, Tốc, May) một lần, khi vào trận đầu tiên của phần sau. Đây là dấu tích "đã từng trải", không phải kế thừa.

## 5. Những gì không chuyển giữa các phần

Cấp, EXP, chỉ số, binh chủng đã thăng, vũ khí và Độ bền, kho vũ khí, vật liệu rèn, vật phẩm thăng cấp (Binh Phù, Chiến Mã Lệnh, Ấn Triện, Thiên Mệnh Ấn), điểm và bậc Support.

Thư viện Sơn Hà Lục và các trang đã mở là chung cho cả cuốn sách.

## 6. Bản lưu

Bản lưu v3 tách tiến trình theo phần (`campaigns`, theo số phần). Bản v2 có một tiến trình chung được chép sang mọi phần đã có chương thắng. Chi tiết kỹ thuật ở [data-model.md](../../implementation/data-model.md#bổ-sung-chiến-dịch-độc-lập).

## 7. Gợi ý thêm cho Di sản (chưa làm, chờ Shan)

- Trang Thư viện riêng cho mỗi Ấn Biên niên (tóm tắt phần, lời bình).
- Tranh hoặc khung trang trí mở theo số ấn.
- Thưởng nhỏ đầu phần theo số ấn (ví dụ 1 vật liệu rèn mỗi ấn).
