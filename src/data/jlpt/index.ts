import type { Item } from "../types";
import { HYOUKI } from "./hyouki";
import { STAR } from "./star";
import type { JlptKind, JlptQuestion } from "./types";

export { HYOUKI, STAR };

const toItem = (kind: JlptKind) => (q: JlptQuestion): Item => ({
  id: (kind === "hyouki" ? "hy:" : "st:") + q.id, deck: kind === "hyouki" ? "vocab" : "grammar", level: q.level,
  prompt: q.prompt, meaning: q.vi, word: q.options[q.answer], reading: "", wordMeaning: "", jlpt: { kind, q },
});

/** JLPT-format practice items (表記, ★). Kept apart from ITEMS so ordinary modes never meet them. */
export const JLPT_ITEMS: Item[] = [...HYOUKI.map(toItem("hyouki")), ...STAR.map(toItem("star"))];
