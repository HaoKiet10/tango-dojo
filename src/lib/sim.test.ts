import { gapFor, poolFor } from "./picker";
import { simulate } from "./sim";
import { JLPT_ITEMS } from "../data/jlpt";
import { ITEMS } from "../data/items";

const CASES = [
  ["vocab", "4", true],
  ["vocab", "4", false],
  ["kanji", "5", true],
  ["grammar", "5", true],
  ["grammar", "5", false],
] as const;

test.each(CASES)(
  "%s N%s (mixed %s): no word comes back within the gap, even one you keep missing",
  (deck, level, mixed) => {
    const r = simulate({ deck, level, mixed, questions: 600, seed: 7 });
    expect(r.minGap).toBeGreaterThanOrEqual(gapFor(poolFor(r.all, deck, level).length));
    expect(r.missedEvery).toBeGreaterThanOrEqual(gapFor(poolFor(r.all, deck, level).length));
  },
);

test("a missed word still comes up more often than one you got right", () => {
  const r = simulate({ deck: "vocab", level: "4", mixed: false, questions: 3000, seed: 3 });
  expect(r.missedEvery).toBeLessThan(r.knownEvery);
});

test("the simulator plays the Đọc hiểu deck from its own passages", () => {
  const r = simulate({ deck: "reading", level: "both", mixed: false, questions: 200, seed: 5 });
  expect(r.pool).toBe(poolFor(JLPT_ITEMS, "reading", "both").length);
  expect(r.pool).toBeGreaterThan(0);
  expect(r.minGap).toBeGreaterThanOrEqual(gapFor(r.pool) - 1);
});

test("the simulator plays Từ vựng at N5 from its own words", () => {
  for (const mixed of [true, false]) {
    const r = simulate({ deck: "vocab", level: "5", mixed, questions: 300, seed: 4 });
    expect(r.pool).toBe(poolFor(ITEMS, "vocab", "5").length);
    expect(r.pool).toBeGreaterThan(0);
  }
});
