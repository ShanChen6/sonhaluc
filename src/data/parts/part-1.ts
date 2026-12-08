// Nội dung Phần 1, nạp khi người chơi vào phần này (src/data/chapters.ts, loadPart). Thêm chương mới thì thêm vào đây và vào src/data/partIndex.ts.

import p1ch01 from "../../../content/chapters/part-1/p1-ch01.json";
import p1ch02 from "../../../content/chapters/part-1/p1-ch02.json";
import p1ch03 from "../../../content/chapters/part-1/p1-ch03.json";
import p1ch04 from "../../../content/chapters/part-1/p1-ch04.json";
import p1ch05 from "../../../content/chapters/part-1/p1-ch05.json";
import p1ch06 from "../../../content/chapters/part-1/p1-ch06.json";
import p1ch07 from "../../../content/chapters/part-1/p1-ch07.json";
import p1ch08 from "../../../content/chapters/part-1/p1-ch08.json";
import p1ch09 from "../../../content/chapters/part-1/p1-ch09.json";
import p1ch10 from "../../../content/chapters/part-1/p1-ch10.json";
import p1ch11 from "../../../content/chapters/part-1/p1-ch11.json";
import story from "../../../content/dialogues/story/part-1.json";
import support from "../../../content/dialogues/support/part-1.json";
import library from "../../../content/library/part-1.json";

const content = { chapters: [p1ch01, p1ch02, p1ch03, p1ch04, p1ch05, p1ch06, p1ch07, p1ch08, p1ch09, p1ch10, p1ch11], story, support, library };
export default content;
