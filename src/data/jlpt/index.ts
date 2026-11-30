import type { Deck, Item } from "../types";
import { HYOUKI } from "./hyouki";
import { IIKAE } from "./iikae";
import { STAR } from "./star";
import type { JlptKind, JlptQuestion } from "./types";
import { YOUHOU } from "./youhou";

export { HYOUKI, IIKAE, STAR, YOUHOU };

/** Each JLPT practice kind: its id prefix and the deck it belongs to. */
export const JLPT_KINDS: Record<JlptKind, { prefix: string; deck: Deck }> = {
  hyouki: { prefix: "hy:", deck: "vocab" },
  iikae: { prefix: "ik:", deck: "vocab" },
  youhou: { prefix: "yh:", deck: "vocab" },
  star: { prefix: "st:", deck: "grammar" },
};

const toItem = (kind: JlptKind) => (q: JlptQuestion): Item => ({
  id: JLPT_KINDS[kind].prefix + q.id, deck: JLPT_KINDS[kind].deck, level: q.level,
  prompt: q.prompt, meaning: q.vi, word: q.options[q.answer], reading: "", wordMeaning: "", jlpt: { kind, q },
});

/** JLPT-format practice items. Kept apart from ITEMS so ordinary modes never meet them. */
export const JLPT_ITEMS: Item[] = [
  ...HYOUKI.map(toItem("hyouki")), ...IIKAE.map(toItem("iikae")), ...YOUHOU.map(toItem("youhou")), ...STAR.map(toItem("star")),
];
