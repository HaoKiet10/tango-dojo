import type { Deck, GrammarExample, Item } from "../data/types";
import type { JlptKind } from "../data/jlpt/types";
import { nearSynonyms } from "../data/synonyms";
import { distractors, gapFor, pickWeighted, shuffle, type Rand } from "./picker";
import { bag, CHOICE_KINDS, MATCH_PAIRS, MIXED_BAG } from "./tuning";
import type { LevelFilter, Mode, Progress } from "./progress";
import { kanaUnits } from "./romaji";

export type ConcreteMode = Exclude<Mode, "mixed">;
/** prompt = show the meaning, pick the kanji/word */
export type ChoiceKind = "meaning" | "hanViet" | "prompt" | "reading";
export type MatchField = "meaning" | "hanViet" | "reading";

export interface Question {
  mode: ConcreteMode;
  items: Item[];
  kind?: ChoiceKind;
  matchField?: MatchField;
  options?: string[];
  answer?: string;
  tiles?: string[];
  /** Which of a grammar pattern's two examples the question uses. */
  example?: number;
}

/** A grammar pattern without its bracketed Vietnamese note: "〜と (cùng với)" → "〜と". */
export const barePattern = (p: string): string => p.replace(/\s*\(.*?\)/g, "");

/**
 * Ids of the patterns linked to this one as look-alikes, in either direction. Their answers often fit
 * the same blank, so they are never offered as wrong options.
 */
function linkedIds(it: Item, all: Item[]): Set<string> {
  const g = it.grammar!;
  const ids = new Set(g.confusables);
  for (const x of all) if (x.grammar?.confusables.includes(g.id)) ids.add(x.grammar.id);
  return ids;
}

/** A grammar example with its blank filled in. */
export const fullSentence = (ex: GrammarExample): string => ex.ja.replace("＿＿", ex.answer);

export interface QuestionContext {
  pool: Item[];
  all: Item[];
  progress: Progress;
  recent: string[][];
  rand?: Rand;
  /** JLPT practice items (表記, ★) for the current deck and level; only the JLPT modes use them. */
  jlpt?: Item[];
}

const DECK_MODES: Record<Deck, ConcreteMode[]> = {
  kanji: ["choice", "match", "type", "spell", "cards"],
  vocab: ["choice", "match", "type", "spell", "fill", "cards", "hyouki", "iikae", "youhou"],
  grammar: ["choice", "grammar", "order", "star", "bunshou"],
  reading: ["dokkai"],
};
/** The real N5 paper has no 用法, so Từ vựng at N5 offers every type but that one. */
const notAtN5 = (deck: Deck, level?: LevelFilter) => (m: ConcreteMode) =>
  !(deck === "vocab" && level === "5" && m === "youhou");

/** A deck and level whose pool is its JLPT-format items alone (Đọc hiểu). */
export const jlptOnly = (deck: Deck): boolean => deck === "reading";

export const availableModes = (deck: Deck, level?: LevelFilter): ConcreteMode[] =>
  DECK_MODES[deck].filter(notAtN5(deck, level));

/** The type a pinned setting falls back to when the deck doesn't offer it at this level. */
export const defaultMode = (deck: Deck, level?: LevelFilter): ConcreteMode =>
  availableModes(deck, level)[0] ?? "choice";

const pickOne = <T>(xs: readonly T[], rand: Rand): T => xs[Math.floor(rand() * xs.length)];

/** Hỗn hợp: draw a question type from the deck's bag in tuning.ts. */
export const pickMode = (deck: Deck, rand: Rand = Math.random, level?: LevelFilter): ConcreteMode =>
  pickOne(bag(MIXED_BAG[deck]).filter(notAtN5(deck, level)), rand);

export const choiceField =
  (kind: ChoiceKind) =>
  (i: Item): string =>
    kind === "meaning"
      ? i.meaning
      : kind === "hanViet"
        ? (i.hanViet ?? "")
        : kind === "prompt"
          ? i.prompt
          : i.reading;

const sameDeck = (all: Item[], it: Item) => all.filter((x) => x.deck === it.deck);

/** Modes that ask JLPT practice items (JLPT_ITEMS) rather than words. */
export const isJlptMode = (m: ConcreteMode): m is JlptKind =>
  m === "hyouki" ||
  m === "star" ||
  m === "iikae" ||
  m === "youhou" ||
  m === "bunshou" ||
  m === "dokkai";

/**
 * The mode to actually ask. A deck of words: a JLPT mode with no questions at this level becomes Trắc
 * nghiệm, and in Hỗn hợp so does one whose questions are all still inside their gap, rather than repeating one.
 * A deck of JLPT items alone (Đọc hiểu) has nothing for Trắc nghiệm: it asks the mode (its
 * oldest item if all are waiting), or another of its types when this one has no questions.
 */
export function playableMode(
  mode: ConcreteMode,
  ctx: QuestionContext,
  mixed: boolean,
): ConcreteMode {
  if (!isJlptMode(mode)) return mode;
  const jlptPool = ctx.pool.length > 0 && ctx.pool.every((i) => i.jlpt);
  const mine = (ctx.jlpt ?? []).filter((i) => i.jlpt?.kind === mode);
  if (!mine.length) return jlptPool ? ctx.pool[0].jlpt!.kind : "choice";
  if (jlptPool) return mode;
  if (mixed) {
    const gap = gapFor(ctx.pool.length);
    const waiting = new Set(ctx.recent.slice(Math.max(0, ctx.recent.length - gap)).flat());
    if (mine.every((i) => waiting.has(i.id))) return "choice";
  }
  return mode;
}

export function buildQuestion(mode: ConcreteMode, ctx: QuestionContext): Question {
  const { pool, all, progress, recent } = ctx;
  const rand = ctx.rand ?? Math.random;
  const one = (from: Item[]) => pickWeighted(from, 1, progress, recent, rand)[0];

  switch (mode) {
    case "choice": {
      const it = one(pool);
      const kind = pickOne(bag(CHOICE_KINDS[it.deck]), rand);
      if (it.grammar) {
        // Bare patterns only: the bracketed note would give the meaning away, and two "〜そうだ" can't both be options.
        const field = (i: Item) => (kind === "prompt" ? barePattern(i.prompt) : i.meaning);
        const other = (i: Item) => barePattern(i.prompt) !== barePattern(it.prompt);
        const answer = field(it);
        const options = shuffle(
          [
            answer,
            ...distractors(it, field, 3, pool.filter(other), sameDeck(all, it).filter(other), rand),
          ],
          rand,
        );
        return { mode, items: [it], kind, options, answer };
      }
      const field = choiceField(kind);
      const answer = field(it);
      const options = shuffle(
        [answer, ...distractors(it, field, 3, pool, sameDeck(all, it), rand)],
        rand,
      );
      return { mode, items: [it], kind, options, answer };
    }
    case "fill": {
      const withSentence = pool.filter((i) => i.sentence);
      const it = one(withSentence.length ? withSentence : all.filter((i) => i.sentence));
      const field = (i: Item) => i.word;
      const near = nearSynonyms(it.word);
      const fits = (i: Item) => i.pos === it.pos && !near.has(i.word);
      const options = shuffle(
        [it.word, ...distractors(it, field, 3, pool.filter(fits), all.filter(fits), rand)],
        rand,
      );
      return { mode, items: [it], options, answer: it.word };
    }
    case "match": {
      const deck = pool[0]?.deck ?? "vocab";
      const matchField: MatchField = pickOne(
        deck === "kanji" ? ["meaning", "hanViet"] : ["meaning", "reading"],
        rand,
      );
      const items: Item[] = [];
      const seen = new Set<string>();
      const candidates = [
        ...pickWeighted(pool, pool.length, progress, recent, rand),
        ...shuffle(
          all.filter((i) => i.deck === deck && !pool.includes(i)),
          rand,
        ),
      ];
      for (const x of candidates) {
        const v = x[matchField] ?? "";
        if (v && !seen.has(v)) {
          seen.add(v);
          items.push(x);
        }
        if (items.length === MATCH_PAIRS) break;
      }
      return { mode, items, matchField };
    }
    case "spell": {
      const it = one(pool);
      const target = kanaUnits(it.reading);
      const decoys = shuffle(
        [...new Set(all.flatMap((x) => kanaUnits(x.reading)))].filter((u) => !target.includes(u)),
        rand,
      ).slice(0, 3);
      return { mode, items: [it], tiles: shuffle([...target, ...decoys], rand) };
    }
    case "grammar": {
      const it = one(pool);
      const example: 0 | 1 = rand() < 0.5 ? 0 : 1;
      const g = it.grammar!;
      const answer = g.examples[example].answer;
      const answersOf = (xs: Item[]) => xs.flatMap((x) => x.grammar!.examples.map((e) => e.answer));
      const linked = linkedIds(it, all);
      const linkedAnswers = new Set(
        answersOf(all.filter((x) => x.grammar && linked.has(x.grammar.id))),
      );
      const others = all.filter((x) => x.grammar && x.id !== it.id && !linked.has(x.grammar.id));
      const sameLevel = others.filter((x) => x.level === it.level);
      const wrong: string[] = [];
      for (const a of [
        ...shuffle(answersOf(sameLevel), rand),
        ...shuffle(answersOf(others), rand),
      ]) {
        if (a !== answer && !linkedAnswers.has(a) && !wrong.includes(a)) wrong.push(a);
        if (wrong.length === 3) break;
      }
      return { mode, items: [it], example, options: shuffle([answer, ...wrong], rand), answer };
    }
    case "hyouki":
    case "star":
    case "iikae":
    case "youhou":
    case "bunshou":
    case "dokkai": {
      // The gap comes from the whole deck's pool: a JLPT question waits like any word.
      const it = pickWeighted(
        (ctx.jlpt ?? []).filter((i) => i.jlpt?.kind === mode),
        1,
        progress,
        recent,
        rand,
        gapFor(pool.length),
      )[0];
      const { q, passage } = it.jlpt!;
      if (passage) {
        // A passage asks one of its questions, picked at random each time.
        const example = Math.floor(rand() * passage.questions.length);
        const pq = passage.questions[example];
        return {
          mode,
          items: [it],
          example,
          options: [...pq.options],
          answer: pq.options[pq.answer],
        };
      }
      return { mode, items: [it], options: [...q.options], answer: q.options[q.answer] };
    }
    case "order": {
      const it = one(pool);
      const example: 0 | 1 = rand() < 0.5 ? 0 : 1;
      const ex = it.grammar!.examples[example];
      const target = fullSentence(ex);
      let tiles = shuffle(ex.pieces, rand);
      for (let i = 0; i < 10 && tiles.join("") === target; i++) tiles = shuffle(ex.pieces, rand);
      if (tiles.join("") === target) {
        // Still in order (e.g. a rand stuck at one value): swap the first piece with the first one that differs.
        const j = tiles.findIndex((t) => t !== tiles[0]);
        tiles = [...tiles];
        [tiles[0], tiles[j]] = [tiles[j], tiles[0]];
      }
      return { mode, items: [it], example, tiles };
    }
    case "type":
    case "cards":
      return { mode, items: [one(pool)] };
  }
}

/** Questions about a single kanji (not its example word's reading) lead the explanation with the kanji. */
export const isKanjiFirst = (q: Question): boolean =>
  q.items[0]?.deck === "kanji" &&
  (q.mode === "cards" || (q.mode === "choice" && q.kind !== "reading"));
