import type { MockPaper } from "../mock/types";
import { validatePaper } from "../../lib/mockLayout";
import { ITEMS } from "../items";
import { BUNSHOU, DOKKAI, HYOUKI, IIKAE, JLPT_ITEMS, JLPT_KINDS, STAR, YOUHOU } from ".";
import type { JlptPassage } from "./types";

const asPaper = (kind: "hyouki" | "star" | "iikae" | "youhou", qs: typeof HYOUKI): MockPaper => ({
  id: "practice",
  level: 4,
  title: "practice",
  sections: [{ id: "moji", minutes: 1, parts: [{ kind, instructions: "-", questions: qs }] }],
});

test("every JLPT practice question is well formed", () => {
  expect(validatePaper(asPaper("hyouki", HYOUKI), { layout: false })).toEqual([]);
  expect(validatePaper(asPaper("star", STAR), { layout: false })).toEqual([]);
});

test("JLPT items have their own ids, the right deck, and stay out of ITEMS", () => {
  const ids = JLPT_ITEMS.map((i) => i.id);
  expect(new Set(ids).size).toBe(ids.length);
  const itemIds = new Set(ITEMS.map((i) => i.id));
  expect(ids.filter((id) => itemIds.has(id))).toEqual([]);
  for (const it of JLPT_ITEMS) {
    expect(it.jlpt).toBeDefined();
    expect(it.deck).toBe(JLPT_KINDS[it.jlpt!.kind].deck);
    expect(it.id.startsWith(JLPT_KINDS[it.jlpt!.kind].prefix)).toBe(true);
    expect(it.word).toBe(it.jlpt!.q.options[it.jlpt!.q.answer]);
  }
  expect(ITEMS.some((i) => i.jlpt)).toBe(false);
});

test("levels: 表記 and ★ at N5/N4/N3", () => {
  expect(HYOUKI.every((q) => [5, 4, 3].includes(q.level))).toBe(true);
  expect(STAR.every((q) => [5, 4, 3].includes(q.level))).toBe(true);
});

test("question counts per kind and level", () => {
  const count = (qs: typeof HYOUKI, level: number) => qs.filter((q) => q.level === level).length;
  expect([count(HYOUKI, 5), count(HYOUKI, 4), count(HYOUKI, 3)]).toEqual([40, 40, 40]);
  expect([count(STAR, 5), count(STAR, 4), count(STAR, 3)]).toEqual([20, 30, 30]);
});

test("言い換え (N5/N4/N3) and 用法 (N4/N3, not part of N5) are vocab items with their own prefixes", () => {
  for (const [kind, prefix, qs] of [
    ["iikae", "ik:", IIKAE],
    ["youhou", "yh:", YOUHOU],
  ] as const) {
    expect(validatePaper(asPaper(kind as never, qs), { layout: false })).toEqual([]);
    const items = JLPT_ITEMS.filter((i) => i.jlpt?.kind === kind);
    expect(items.length).toBe(qs.length);
    for (const it of items) {
      expect(it.deck).toBe("vocab");
      expect(it.id.startsWith(prefix)).toBe(true);
    }
    expect(qs.every((q) => (kind === "iikae" ? [5, 4, 3] : [4, 3]).includes(q.level))).toBe(true);
  }
});

test("言い換え and 用法 counts per level", () => {
  const count = (qs: typeof IIKAE, level: number) => qs.filter((q) => q.level === level).length;
  expect([count(IIKAE, 5), count(IIKAE, 4), count(IIKAE, 3)]).toEqual([40, 40, 40]);
  expect([count(YOUHOU, 4), count(YOUHOU, 3)]).toEqual([30, 30]);
});

test("passages: 文章の文法 6 at N5 and 9 at N4/N3, Đọc hiểu with the planned mix", () => {
  const n = (ps: JlptPassage[], level: number, kind?: string) =>
    ps.filter((p) => p.level === level && (!kind || p.kind === kind)).length;
  expect([n(BUNSHOU, 5), n(BUNSHOU, 4), n(BUNSHOU, 3)]).toEqual([6, 9, 9]);
  for (const p of BUNSHOU) expect(p.questions.length).toBeGreaterThanOrEqual(4);
  expect([n(DOKKAI, 4, "short"), n(DOKKAI, 4, "medium"), n(DOKKAI, 4, "info")]).toEqual([11, 9, 8]);
  expect([
    n(DOKKAI, 3, "short"),
    n(DOKKAI, 3, "medium"),
    n(DOKKAI, 3, "long"),
    n(DOKKAI, 3, "info"),
  ]).toEqual([10, 9, 6, 6]);
  expect([n(DOKKAI, 5, "short"), n(DOKKAI, 5, "medium"), n(DOKKAI, 5, "info")]).toEqual([8, 5, 5]);
  const per = { short: 1, medium: 3, long: 4, info: 2 } as const;
  const perN5 = { short: 1, medium: 2, info: 1 } as const; // N5 passages are shorter, with fewer questions
  for (const p of DOKKAI)
    expect(p.questions.length).toBe((p.level === 5 ? perN5 : per)[p.kind as keyof typeof perN5]);
});

test("every passage question is well formed", () => {
  const paper: MockPaper = {
    id: "p",
    level: 4,
    title: "p",
    sections: [
      {
        id: "moji",
        minutes: 1,
        parts: [
          {
            kind: "bunshou",
            instructions: "-",
            passages: BUNSHOU.map((p) => ({ id: p.id, text: p.text, questions: p.questions })),
          },
          {
            kind: "short",
            instructions: "-",
            passages: DOKKAI.map((p) => ({ id: p.id, text: p.text, questions: p.questions })),
          },
        ],
      },
    ],
  };
  expect(validatePaper(paper, { layout: false })).toEqual([]);
});
