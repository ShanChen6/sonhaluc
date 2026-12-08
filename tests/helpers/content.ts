// Nạp sẵn nội dung cả mười phần cho test (trong game mỗi phần nạp riêng khi cần, xem loadPart).
import { registerParts } from "../../src/data/chapters";
import p1 from "../../src/data/parts/part-1";
import p2 from "../../src/data/parts/part-2";
import p3 from "../../src/data/parts/part-3";
import p4 from "../../src/data/parts/part-4";
import p5 from "../../src/data/parts/part-5";
import p6 from "../../src/data/parts/part-6";
import p7 from "../../src/data/parts/part-7";
import p8 from "../../src/data/parts/part-8";
import p9 from "../../src/data/parts/part-9";
import p10 from "../../src/data/parts/part-10";

registerParts({ 1: p1, 2: p2, 3: p3, 4: p4, 5: p5, 6: p6, 7: p7, 8: p8, 9: p9, 10: p10 });
