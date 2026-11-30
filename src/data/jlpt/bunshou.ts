import type { JlptPassage } from "./types";

/** 文章の文法 practice: a passage with numbered gaps; each time, one gap is asked. */
export const BUNSHOU: JlptPassage[] = [
  {
    id: "bs-n4-01", level: 4, kind: "bunshou",
    text: "わたしの 町\n　わたしの 町は 海の 近くに あります。夏は 海で 泳ぐ 人が 多くて、とても にぎやかです。（１）、冬は 人が 少なくて、静かに なります。\n　わたしは 冬の 海が 好きです。寒いですが、空気が きれいで、遠くの 山まで よく 見える（２）。",
    questions: [
      { id: "bs-n4-01-1", prompt: "（１）", options: ["それから", "でも", "だから", "たとえば"], answer: 1, vi: "でも: nhưng. Mùa hè đông vui, nhưng mùa đông vắng: hai ý trái ngược." },
      { id: "bs-n4-01-2", prompt: "（２）", options: ["からです", "ためです", "ことです", "ところです"], answer: 0, vi: "〜からです: là vì… (giải thích lý do thích biển mùa đông)." },
    ],
  },
];
