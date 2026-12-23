import { ITEMS } from "../data/items";
import { JLPT_ITEMS } from "../data/jlpt";
import { NEAR_SYNONYMS, nearSynonyms } from "../data/synonyms";
import { VOCAB } from "../data/vocab";
import { emptyProgress } from "./progress";
import { poolFor } from "./picker";
import {
  availableModes,
  barePattern,
  playableMode,
  buildQuestion,
  choiceField,
  fullSentence,
  isKanjiFirst,
  pickMode,
  defaultMode,
  jlptOnly,
} from "./question";
import { kanaUnits } from "./romaji";
import { seeded } from "../test/seeded";
import type { Deck, Grammar, Item } from "../data/types";
import type { LevelFilter } from "./progress";

const ctx = (deck: Deck, level: LevelFilter, rand: () => number) => ({
  pool: poolFor(ITEMS, deck, level),
  all: ITEMS,
  progress: emptyProgress(),
  recent: [],
  rand,
});

test("availableModes", () => {
  expect(availableModes("kanji")).not.toContain("fill");
  expect(availableModes("vocab")).toContain("fill");
});

test("pickMode never gives fill for kanji", () => {
  for (let s = 0; s < 200; s++) expect(pickMode("kanji", seeded(s))).not.toBe("fill");
});

test("buildQuestion choice always has 4 unique options including the answer", () => {
  for (const deck of ["kanji", "vocab"] as const)
    for (let s = 0; s < 200; s++) {
      const q = buildQuestion("choice", ctx(deck, "4", seeded(s)));
      expect(new Set(q.options).size).toBe(4);
      expect(q.options).toContain(q.answer);
      expect(q.answer).toBe(choiceField(q.kind!)(q.items[0]));
    }
});

test("buildQuestion match always has 5 unique values", () => {
  for (const deck of ["kanji", "vocab"] as const)
    for (let s = 0; s < 200; s++) {
      const q = buildQuestion("match", ctx(deck, "4", seeded(s)));
      expect(q.items).toHaveLength(5);
      const field = q.matchField!;
      expect(new Set(q.items.map((i) => i[field])).size).toBe(5);
      expect(deck === "kanji" ? ["meaning", "hanViet"] : ["meaning", "reading"]).toContain(field);
    }
});

test("buildQuestion fill uses an item with a sentence and same-pos options", () => {
  for (let s = 0; s < 200; s++) {
    const q = buildQuestion("fill", ctx("vocab", "4", seeded(s)));
    const it = q.items[0];
    expect(it.sentence).toBeDefined();
    expect(new Set(q.options).size).toBe(4);
    expect(q.answer).toBe(it.word);
    for (const o of q.options!)
      expect(ITEMS.find((x) => x.deck === "vocab" && x.word === o)?.pos).toBe(it.pos);
  }
});

test("spell tiles contain every unit of the reading plus 3 decoys", () => {
  for (let s = 0; s < 100; s++) {
    const q = buildQuestion("spell", ctx("vocab", "both", seeded(s)));
    const units = kanaUnits(q.items[0].reading);
    expect(q.tiles).toHaveLength(units.length + 3);
    for (const u of units) expect(q.tiles).toContain(u);
  }
});

test("isKanjiFirst", () => {
  const k = ITEMS.find((i) => i.deck === "kanji")!;
  const v = ITEMS.find((i) => i.deck === "vocab")!;
  expect(isKanjiFirst({ mode: "choice", items: [k], kind: "meaning" })).toBe(true);
  expect(isKanjiFirst({ mode: "choice", items: [k], kind: "reading" })).toBe(false);
  expect(isKanjiFirst({ mode: "cards", items: [k] })).toBe(true);
  expect(isKanjiFirst({ mode: "type", items: [k] })).toBe(false);
  expect(isKanjiFirst({ mode: "choice", items: [v], kind: "meaning" })).toBe(false);
});

test("availableModes for grammar", () => {
  expect(availableModes("grammar")).toEqual(["choice", "grammar", "order", "star", "bunshou"]);
});

test("pickMode for grammar draws grammar ×2, order, choice, star", () => {
  const seq = [0, 0.2, 0.4, 0.6, 0.8];
  expect(seq.map((r) => pickMode("grammar", () => r))).toEqual([
    "grammar",
    "grammar",
    "order",
    "choice",
    "star",
  ]);
});

const gItem = (
  id: string,
  answer: string,
  confusables: string[] = [],
  level: 3 | 4 | 5 = 4,
): Item => {
  const ex = { ja: `AA＿＿BB。`, answer, pieces: ["AA", answer, "BB。"], vi: "v" };
  const g: Grammar = {
    id,
    pattern: "〜" + answer,
    level,
    form: "f",
    meaning: "m " + id,
    note: "n",
    confusables,
    examples: [ex, ex],
  };
  return {
    id: "g:" + id,
    deck: "grammar",
    level,
    prompt: g.pattern,
    meaning: g.meaning,
    word: g.pattern,
    reading: "",
    wordMeaning: g.meaning,
    grammar: g,
  };
};
const G = [
  gItem("nagara", "ながら", ["tsutsu"]),
  gItem("tsutsu", "つつ"),
  gItem("a", "ため"),
  gItem("b", "よう"),
  gItem("c", "ばかり"),
  gItem("d", "ところ"),
  gItem("same", "ながら"),
];
const gctx = (pool: Item[], rand: () => number) => ({
  pool,
  all: G,
  progress: emptyProgress(),
  recent: [],
  rand,
});

test("grammar options never offer a look-alike's answer, in either direction", () => {
  for (let s = 0; s < 50; s++) {
    const q = buildQuestion("grammar", gctx([G[0]], seeded(s)));
    expect(q.options).toHaveLength(4);
    expect(q.options).not.toContain("つつ");
    // tsutsu lists no look-alikes, but nagara lists tsutsu: its answer is still kept out.
    expect(buildQuestion("grammar", gctx([G[1]], seeded(s))).options).not.toContain("ながら");
    expect(q.options!.filter((o) => o === "ながら")).toHaveLength(1);
    expect(q.answer).toBe("ながら");
    expect([0, 1]).toContain(q.example);
  }
});

test("grammar options never repeat the answer, even when another pattern shares it", () => {
  const nagara = { ...G[0], grammar: { ...G[0].grammar!, confusables: ["same", "tsutsu"] } };
  for (let s = 0; s < 50; s++) {
    const q = buildQuestion("grammar", gctx([nagara], seeded(s)));
    expect(new Set(q.options).size).toBe(4);
    expect(q.options!.filter((o) => o === "ながら")).toHaveLength(1);
  }
});

test("order tiles are the pieces shuffled, never already in order", () => {
  for (let s = 0; s < 50; s++) {
    const q = buildQuestion("order", gctx([G[0]], seeded(s)));
    const ex = G[0].grammar!.examples[q.example!];
    expect([...q.tiles!].sort()).toEqual([...ex.pieces].sort());
    expect(q.tiles!.join("")).not.toBe(fullSentence(ex));
  }
  const q = buildQuestion(
    "order",
    gctx([G[0]], () => 0.999),
  );
  expect(q.tiles!.join("")).not.toBe("AAながらBB。");
});

test("choice on grammar asks for the meaning or the pattern only", () => {
  const kinds = new Set<string>();
  for (let s = 0; s < 100; s++) {
    const q = buildQuestion("choice", gctx(G, seeded(s)));
    kinds.add(q.kind!);
    expect(new Set(q.options).size).toBe(4);
  }
  expect([...kinds].sort()).toEqual(["meaning", "prompt"]);
});

test("real grammar questions never offer an answer of a linked look-alike", () => {
  const grammar = ITEMS.filter((i) => i.grammar);
  const byId = new Map(grammar.map((i) => [i.grammar!.id, i]));
  const linked = (it: Item) => {
    const ids = new Set(it.grammar!.confusables);
    for (const x of grammar)
      if (x.grammar!.confusables.includes(it.grammar!.id)) ids.add(x.grammar!.id);
    return new Set([...ids].flatMap((id) => byId.get(id)!.grammar!.examples.map((e) => e.answer)));
  };
  for (const it of grammar)
    for (let s = 0; s < 6; s++) {
      const q = buildQuestion("grammar", {
        pool: [it],
        all: ITEMS,
        progress: emptyProgress(),
        recent: [],
        rand: seeded(s),
      });
      const bad = linked(it);
      expect(new Set(q.options).size, `${it.grammar!.id}: links must leave 3 wrong options`).toBe(
        4,
      );
      for (const o of q.options!)
        if (o !== q.answer) expect(bad.has(o), `${it.grammar!.id}: ${o}`).toBe(false);
    }
});

test("grammar choice shows bare patterns: no bracketed note, no two options with the same pattern", () => {
  const grammar = ITEMS.filter((i) => i.grammar);
  for (let s = 0; s < 300; s++) {
    const q = buildQuestion("choice", {
      pool: grammar,
      all: ITEMS,
      progress: emptyProgress(),
      recent: [],
      rand: seeded(s),
    });
    if (q.kind === "prompt") {
      for (const o of q.options!) expect(o).not.toMatch(/[()]/);
      expect(new Set(q.options).size).toBe(4);
    } else {
      const bare = barePattern(q.items[0].prompt);
      const owners = q
        .options!.filter((o) => o !== q.answer)
        .map((o) => grammar.find((g) => g.meaning === o)!);
      for (const g of owners)
        expect(barePattern(g.prompt), `${bare} vs ${g.prompt}`).not.toBe(bare);
    }
  }
});

describe("JLPT practice modes", () => {
  const jlptFor = (deck: Deck, level: LevelFilter) => poolFor(JLPT_ITEMS, deck, level);

  test("表記 and ★ pick JLPT items with their 4 options", () => {
    const h = buildQuestion("hyouki", {
      ...ctx("vocab", "4", seeded(1)),
      jlpt: jlptFor("vocab", "4"),
    });
    expect(h.items[0].jlpt?.kind).toBe("hyouki");
    expect(h.options).toEqual(h.items[0].jlpt!.q.options);
    expect(h.options).toContain(h.answer);
    const s = buildQuestion("star", {
      ...ctx("grammar", "5", seeded(2)),
      jlpt: jlptFor("grammar", "5"),
    });
    expect(s.items[0].jlpt?.kind).toBe("star");
    expect(s.answer).toBe(s.items[0].word);
  });

  test("ordinary modes never ask a JLPT item", () => {
    for (let s = 0; s < 300; s++)
      for (const mode of ["choice", "fill", "match", "type", "spell"] as const) {
        const q = buildQuestion(mode, {
          ...ctx("vocab", "4", seeded(s)),
          jlpt: jlptFor("vocab", "4"),
        });
        expect(q.items.some((i) => i.jlpt)).toBe(false);
      }
  }, 20_000); // 1500 questions over the whole deck: slow when the e2e suite runs alongside

  test("playableMode: a JLPT mode with nothing to ask, or (in Hỗn hợp) nothing out of its wait, becomes Trắc nghiệm", () => {
    const c = { ...ctx("vocab", "4", seeded(1)), jlpt: jlptFor("vocab", "4") };
    expect(playableMode("hyouki", c, false)).toBe("hyouki");
    expect(playableMode("hyouki", { ...c, jlpt: [] }, false)).toBe("choice");
    const waiting = { ...c, recent: [c.jlpt.map((i) => i.id)] }; // all asked in the last question: all inside the gap
    expect(playableMode("hyouki", waiting, true)).toBe("choice");
    expect(playableMode("hyouki", waiting, false)).toBe("hyouki"); // 表記 only: repeat the oldest
    expect(playableMode("choice", waiting, true)).toBe("choice");
  });

  test("Hỗn hợp can draw the new modes in their decks", () => {
    const vocab = new Set(Array.from({ length: 400 }, (_, s) => pickMode("vocab", seeded(s))));
    const grammar = new Set(Array.from({ length: 400 }, (_, s) => pickMode("grammar", seeded(s))));
    expect(vocab.has("hyouki")).toBe(true);
    expect(grammar.has("star")).toBe(true);
    expect(availableModes("kanji")).not.toContain("hyouki");
  });
});

test("言い換え and 用法 pick JLPT items of their kind; an empty kind falls back", () => {
  for (const kind of ["iikae", "youhou"] as const) {
    const c = { ...ctx("vocab", "4", seeded(3)), jlpt: poolFor(JLPT_ITEMS, "vocab", "4") };
    expect(buildQuestion(kind, c).items[0].jlpt?.kind).toBe(kind);
    expect(playableMode(kind, { ...c, jlpt: [] }, false)).toBe("choice");
  }
});

describe("passage questions", () => {
  test("文章の文法 and Đọc hiểu ask one of a passage's questions, not always the same one", () => {
    for (const [mode, deck] of [
      ["bunshou", "grammar"],
      ["dokkai", "reading"],
    ] as const) {
      const jlpt = poolFor(JLPT_ITEMS, deck, "4");
      const seen = new Set<number>();
      for (let s = 0; s < 60; s++) {
        const q = buildQuestion(mode, {
          pool: jlpt,
          all: ITEMS,
          progress: emptyProgress(),
          recent: [],
          rand: seeded(s),
          jlpt,
        });
        const p = q.items[0].jlpt!.passage!;
        expect(q.example).toBeGreaterThanOrEqual(0);
        expect(q.example).toBeLessThan(p.questions.length);
        const asked = p.questions[q.example!];
        expect(q.options).toEqual(asked.options);
        expect(q.answer).toBe(asked.options[asked.answer]);
        if (p.questions.length > 1) seen.add(q.example!);
      }
      expect(seen.size).toBeGreaterThan(1);
    }
  });

  test("Hỗn hợp in Đọc hiểu only draws reading passages", () => {
    for (let s = 0; s < 50; s++) expect(pickMode("reading", seeded(s))).toBe("dokkai");
  });
});

test("vocab at N5 has its word types and the JLPT types except 用法 (N5 has none), and Hỗn hợp never draws 用法", () => {
  expect(availableModes("vocab", "5")).toEqual([
    "choice",
    "match",
    "type",
    "spell",
    "fill",
    "cards",
    "hyouki",
    "iikae",
  ]);
  expect(availableModes("vocab", "4")).toContain("youhou");
  expect(jlptOnly("vocab")).toBe(false);
  const drawn = new Set(Array.from({ length: 300 }, (_, s) => pickMode("vocab", seeded(s), "5")));
  expect(drawn.has("youhou")).toBe(false);
  expect(drawn.has("choice")).toBe(true);
});

test("a deck made only of JLPT items never falls back to Trắc nghiệm while its items wait", () => {
  const jlpt = poolFor(JLPT_ITEMS, "vocab", "5");
  const c = { ...ctx("vocab", "5", seeded(2)), pool: jlpt, jlpt };
  const waiting = {
    ...c,
    recent: [jlpt.filter((i) => i.jlpt?.kind === "hyouki").map((i) => i.id)],
  };
  expect(playableMode("hyouki", waiting, true)).toBe("hyouki");
});

test("a deck made only of JLPT items asks another of its types when one has no items, never Trắc nghiệm", () => {
  const onlyHyouki = poolFor(JLPT_ITEMS, "vocab", "5").filter((i) => i.jlpt?.kind === "hyouki");
  const c = { ...ctx("vocab", "5", seeded(2)), pool: onlyHyouki, jlpt: onlyHyouki };
  expect(playableMode("iikae", c, false)).toBe("hyouki");
  expect(playableMode("iikae", c, true)).toBe("hyouki");
});

test("the default type is the first one a deck has at that level", () => {
  expect(defaultMode("kanji", "4")).toBe("choice");
  expect(defaultMode("vocab", "5")).toBe("choice");
  expect(defaultMode("reading", "5")).toBe("dokkai");
});

test("every near-synonym is a word in the deck, in one kind of word per group", () => {
  const pos = new Map(VOCAB.map((v) => [v.word, v.pos]));
  for (const group of NEAR_SYNONYMS) {
    expect(
      group.filter((w) => !pos.has(w)),
      group.join(),
    ).toEqual([]);
    expect(new Set(group.map((w) => pos.get(w))).size, group.join()).toBe(1);
  }
});

test("Điền chỗ trống never offers a near-synonym of the answer", () => {
  const vocab = ITEMS.filter((i) => i.deck === "vocab");
  for (const group of NEAR_SYNONYMS) {
    const members = vocab.filter((i) => group.includes(i.word));
    const near = nearSynonyms(group[0]); // once per group: the list is long, and the deck longer
    const others = vocab.filter((i) => i.pos === members[0].pos && !near.has(i.word)).slice(0, 4);
    const pool = [...members, ...others];
    for (let s = 0; s < 20; s++) {
      const q = buildQuestion("fill", {
        pool,
        all: ITEMS,
        progress: emptyProgress(),
        recent: [],
        rand: seeded(s),
      });
      const wrong = nearSynonyms(q.answer!);
      expect(
        q.options!.filter((o) => wrong.has(o)),
        q.answer,
      ).toEqual([]);
      expect(new Set(q.options).size).toBe(4);
    }
  }
});
