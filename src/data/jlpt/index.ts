import type { Deck, Item } from "../types";
import { BUNSHOU } from "./bunshou";
import { DOKKAI } from "./dokkai";
import { HYOUKI } from "./hyouki";
import { IIKAE } from "./iikae";
import { STAR } from "./star";
import type { JlptKind, JlptPassage, JlptQuestion } from "./types";
import { YOUHOU } from "./youhou";

export { BUNSHOU, DOKKAI, HYOUKI, IIKAE, STAR, YOUHOU };

/** Each JLPT practice kind: its id prefix and the deck it belongs to. */
export const JLPT_KINDS: Record<JlptKind, { prefix: string; deck: Deck }> = {
  hyouki: { prefix: "hy:", deck: "vocab" },
  iikae: { prefix: "ik:", deck: "vocab" },
  youhou: { prefix: "yh:", deck: "vocab" },
  star: { prefix: "st:", deck: "grammar" },
  bunshou: { prefix: "bs:", deck: "grammar" },
  dokkai: { prefix: "dk:", deck: "reading" },
};

const toItem =
  (kind: JlptKind) =>
  (q: JlptQuestion): Item => ({
    id: JLPT_KINDS[kind].prefix + q.id,
    deck: JLPT_KINDS[kind].deck,
    level: q.level,
    prompt: q.prompt,
    meaning: q.vi,
    word: q.options[q.answer],
    reading: "",
    wordMeaning: "",
    jlpt: { kind, q },
  });

/** A passage becomes one item; which of its questions is asked is chosen per question (Question.example). */
const passageItem =
  (kind: "bunshou" | "dokkai") =>
  (p: JlptPassage): Item => {
    const first = p.questions[0];
    return {
      id: JLPT_KINDS[kind].prefix + p.id,
      deck: JLPT_KINDS[kind].deck,
      level: p.level,
      prompt: first.prompt,
      meaning: first.vi,
      word: first.options[first.answer],
      reading: "",
      wordMeaning: "",
      jlpt: { kind, q: { ...first, level: p.level }, passage: p },
    };
  };

/** JLPT-format practice items. Kept apart from ITEMS so ordinary modes never meet them. */
export const JLPT_ITEMS: Item[] = [
  ...HYOUKI.map(toItem("hyouki")),
  ...IIKAE.map(toItem("iikae")),
  ...YOUHOU.map(toItem("youhou")),
  ...STAR.map(toItem("star")),
  ...BUNSHOU.map(passageItem("bunshou")),
  ...DOKKAI.map(passageItem("dokkai")),
];
