import type { JlptQuestion } from "./types";

/**
 * ★ practice (文の組み立て): fixed text around four blanks; the options are the pieces and the
 * answer is the piece at ★ (the third blank). Each has one valid order, or the same ★ piece in every order.
 */
export const STAR: JlptQuestion[] = [
  { id: "st-n5-01", level: 5, prompt: "わたしは ＿＿ ＿＿ ＿★＿ ＿＿ のみます。", options: ["コーヒーを", "毎朝", "あつい", "いっぱい"], answer: 0, vi: "Câu đúng: わたしは 毎朝 あつい コーヒーを いっぱい のみます. Vị trí ★ là コーヒーを." },
  { id: "st-n4-01", level: 4, prompt: "この ＿＿ ＿＿ ＿★＿ ＿＿ ください。", options: ["に", "名前を", "紙", "書いて"], answer: 1, vi: "Câu đúng: この 紙 に 名前を 書いて ください. Vị trí ★ là 名前を." },
];
