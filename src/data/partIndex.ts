// Danh sách chương của mọi phần (chỉ id, thứ tự, ngoại truyện), luôn nạp sẵn: mở chương, Ấn Biên niên, di sản cần biết
// chương của phần chưa nạp. tests/data/chapters.test.ts kiểm tra khớp với nội dung chương.

export const PART_INDEX: Readonly<Record<number, readonly { readonly id: string; readonly side?: true }[]>> = {
  1: [{ id: "p1-ch01" }, { id: "p1-ch02" }, { id: "p1-ch03" }, { id: "p1-ch04" }, { id: "p1-ch05" }, { id: "p1-ch06" }, { id: "p1-ch07" }, { id: "p1-ch08" }, { id: "p1-ch09" }, { id: "p1-ch10" }, { id: "p1-ch11" }],
  2: [{ id: "p2-ch01" }, { id: "p2-ch02" }, { id: "p2-ch03" }, { id: "p2-ch04" }, { id: "p2-ch05" }, { id: "p2-ch06" }, { id: "p2-ch07" }, { id: "p2-ch08" }, { id: "p2-ch09" }, { id: "p2-ch10" }, { id: "p2-ch11" }, { id: "p2-ch12" }],
  3: [{ id: "p3-ch01" }, { id: "p3-ch02" }, { id: "p3-ch03" }, { id: "p3-ch04" }, { id: "p3-ch05" }, { id: "p3-ch06" }, { id: "p3-ch07" }, { id: "p3-ch08" }, { id: "p3-ch09" }, { id: "p3-ch10" }, { id: "p3-ch11" }, { id: "p3-ch12" }],
  4: [{ id: "p4-ch01" }, { id: "p4-ch02" }, { id: "p4-ch03" }, { id: "p4-ch04" }, { id: "p4-ch05" }, { id: "p4-ch06" }, { id: "p4-ch07" }, { id: "p4-ch08" }, { id: "p4-ch09" }, { id: "p4-ch10" }],
  5: [{ id: "p5-ch01" }, { id: "p5-ch02" }, { id: "p5-ch03" }, { id: "p5-ch04" }, { id: "p5-ch05" }, { id: "p5-ch06" }, { id: "p5-ch07" }, { id: "p5-ch08" }, { id: "p5-ch09" }, { id: "p5-ch10" }, { id: "p5-ch11" }],
  6: [{ id: "p6-ch01" }, { id: "p6-ch02" }, { id: "p6-ch03" }, { id: "p6-ch04" }, { id: "p6-ch05" }, { id: "p6-ch06" }, { id: "p6-ch07" }, { id: "p6-ch08" }, { id: "p6-ch09" }, { id: "p6-ch10" }, { id: "p6-ch11" }, { id: "p6-ch12" }, { id: "p6-ch13" }, { id: "p6-ch14" }, { id: "p6-ch15" }, { id: "p6-ch16", side: true }],
  7: [{ id: "p7-ch01" }, { id: "p7-ch02" }, { id: "p7-ch03" }, { id: "p7-ch04" }, { id: "p7-ch05" }, { id: "p7-ch06" }, { id: "p7-ch07" }, { id: "p7-ch08" }, { id: "p7-ch09" }, { id: "p7-ch10" }, { id: "p7-ch11" }],
  8: [{ id: "p8-ch01" }, { id: "p8-ch02" }, { id: "p8-ch03" }, { id: "p8-ch04" }, { id: "p8-ch05" }, { id: "p8-ch06" }, { id: "p8-ch07" }, { id: "p8-ch08" }, { id: "p8-ch09" }, { id: "p8-ch10" }, { id: "p8-ch11" }, { id: "p8-ch12" }, { id: "p8-ch13" }],
  9: [{ id: "p9-ch01" }, { id: "p9-ch02" }, { id: "p9-ch03" }, { id: "p9-ch04" }, { id: "p9-ch05" }, { id: "p9-ch06" }, { id: "p9-ch07" }, { id: "p9-ch08" }, { id: "p9-ch09" }, { id: "p9-ch10" }, { id: "p9-ch11" }],
  10: [{ id: "p10-ch01" }, { id: "p10-ch02" }, { id: "p10-ch03" }, { id: "p10-ch04" }, { id: "p10-ch05" }, { id: "p10-ch06" }, { id: "p10-ch07" }, { id: "p10-ch08" }, { id: "p10-ch09" }, { id: "p10-ch10" }, { id: "p10-ch11" }, { id: "p10-ch12" }],
};
