import type { MockPaper } from "../mock/types";
import { validatePaper } from "../../lib/mockLayout";
import { ITEMS } from "../items";
import { HYOUKI, IIKAE, JLPT_ITEMS, JLPT_KINDS, STAR, YOUHOU } from ".";

const asPaper = (kind: "hyouki" | "star" | "iikae" | "youhou", qs: typeof HYOUKI): MockPaper => ({
  id: "practice", level: 4, title: "practice",
  sections: [{ id: "moji", minutes: 1, parts: [{ kind, instructions: "-", questions: qs }] }],
});

test("every JLPT practice question is well formed", () => {
  expect(validatePaper(asPaper("hyouki", HYOUKI), { layout: false })).toEqual([]);
  expect(validatePaper(asPaper("star", STAR), { layout: false })).toEqual([]);
});

test("JLPT items have their own ids, the right deck, and stay out of ITEMS", () => {
  const ids = JLPT_ITEMS.map(i => i.id);
  expect(new Set(ids).size).toBe(ids.length);
  const itemIds = new Set(ITEMS.map(i => i.id));
  expect(ids.filter(id => itemIds.has(id))).toEqual([]);
  for (const it of JLPT_ITEMS) {
    expect(it.jlpt).toBeDefined();
    expect(it.deck).toBe(JLPT_KINDS[it.jlpt!.kind].deck);
    expect(it.id.startsWith(JLPT_KINDS[it.jlpt!.kind].prefix)).toBe(true);
    expect(it.word).toBe(it.jlpt!.q.options[it.jlpt!.q.answer]);
  }
  expect(ITEMS.some(i => i.jlpt)).toBe(false);
});

test("levels: 表記 only N4/N3 (vocab has no N5), ★ N5/N4/N3", () => {
  expect(HYOUKI.every(q => q.level === 4 || q.level === 3)).toBe(true);
  expect(STAR.every(q => [5, 4, 3].includes(q.level))).toBe(true);
});

test("question counts per kind and level", () => {
  const count = (qs: typeof HYOUKI, level: number) => qs.filter(q => q.level === level).length;
  expect([count(HYOUKI, 4), count(HYOUKI, 3)]).toEqual([24, 24]);
  expect([count(STAR, 5), count(STAR, 4), count(STAR, 3)]).toEqual([8, 16, 16]);
});

test("言い換え and 用法 are vocab items at N4/N3 with their own prefixes", () => {
  for (const [kind, prefix, qs] of [["iikae", "ik:", IIKAE], ["youhou", "yh:", YOUHOU]] as const) {
    expect(validatePaper(asPaper(kind as never, qs), { layout: false })).toEqual([]);
    const items = JLPT_ITEMS.filter(i => i.jlpt?.kind === kind);
    expect(items.length).toBe(qs.length);
    for (const it of items) { expect(it.deck).toBe("vocab"); expect(it.id.startsWith(prefix)).toBe(true); }
    expect(qs.every(q => q.level === 4 || q.level === 3)).toBe(true);
  }
});

test("言い換え and 用法 counts per level", () => {
  const count = (qs: typeof IIKAE, level: number) => qs.filter(q => q.level === level).length;
  expect([count(IIKAE, 4), count(IIKAE, 3)]).toEqual([24, 24]);
  expect([count(YOUHOU, 4), count(YOUHOU, 3)]).toEqual([16, 16]);
});
