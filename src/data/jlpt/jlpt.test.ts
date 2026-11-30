import type { MockPaper } from "../mock/types";
import { validatePaper } from "../../lib/mockLayout";
import { ITEMS } from "../items";
import { HYOUKI, JLPT_ITEMS, STAR } from ".";

const asPaper = (kind: "hyouki" | "star", qs: typeof HYOUKI): MockPaper => ({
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
    expect(it.deck).toBe(it.jlpt!.kind === "hyouki" ? "vocab" : "grammar");
    expect(it.id.startsWith(it.jlpt!.kind === "hyouki" ? "hy:" : "st:")).toBe(true);
    expect(it.word).toBe(it.jlpt!.q.options[it.jlpt!.q.answer]);
  }
  expect(ITEMS.some(i => i.jlpt)).toBe(false);
});

test("levels: 表記 only N4/N3 (vocab has no N5), ★ N5/N4/N3", () => {
  expect(HYOUKI.every(q => q.level === 4 || q.level === 3)).toBe(true);
  expect(STAR.every(q => [5, 4, 3].includes(q.level))).toBe(true);
});
