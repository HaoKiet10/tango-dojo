import type { JlptQuestion } from "./types";

/**
 * 表記 practice: a sentence with a word in hiragana (［…］); pick its kanji spelling.
 * Wrong spellings read the same or look alike. Hand-checked.
 */
export const HYOUKI: JlptQuestion[] = [
  { id: "hy-n4-01", level: 4, prompt: "あしたは ［しけん］が あります。", options: ["試験", "試検", "式験", "誌験"], answer: 0, vi: "しけん = 試験 (THÍ NGHIỆM): kỳ thi. 検 (KIỂM) trông giống 験 nhưng là kiểm tra." },
  { id: "hy-n3-01", level: 3, prompt: "この 町の ［じんこう］は 増えて いる。", options: ["人口", "人工", "仁口", "人校"], answer: 0, vi: "じんこう = 人口 (NHÂN KHẨU): dân số. 人工 cũng đọc じんこう nhưng là nhân tạo." },
];
