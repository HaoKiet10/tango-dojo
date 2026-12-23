import { ITEMS } from "../data/items";
import {
  goalDays,
  kanjiOf,
  loadDays,
  rankFor,
  recordAnswers,
  saveDays,
  stampGrid,
  streak,
  type DayRecord,
} from "./days";
import { seeded } from "../test/seeded";

const fake = (): Storage => {
  const data = new Map<string, string>();
  return {
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => void data.set(k, v),
    removeItem: (k: string) => void data.delete(k),
    clear: () => data.clear(),
    key: () => null,
    length: 0,
  } as Storage;
};
const at = (d: number, h = 12, m = 0) => new Date(2026, 10, d, h, m).getTime();
const item = (id: string) => ITEMS.find((i) => i.id === id)!;
const stamped = (...days: number[]): DayRecord[] =>
  days.map((d) => ({ day: `2026-11-${d}`, answers: 20, kanji: [], stamp: "会" }));
const add = (
  log: DayRecord[],
  now: number,
  answered: number,
  rightKanji: string[] = [],
  goal = 20,
) => recordAnswers(log, { now, answered, rightKanji, goal, rand: seeded(1) });

describe("loadDays", () => {
  test("starts empty for missing, corrupt or wrong-shaped data", () => {
    const s = fake();
    expect(loadDays(s)).toEqual([]);
    s.setItem("tango-dojo:days", "{oops");
    expect(loadDays(s)).toEqual([]);
    s.setItem("tango-dojo:days", JSON.stringify({ day: "2026-11-1" }));
    expect(loadDays(s)).toEqual([]);
  });

  test("round-trips a saved log", () => {
    const s = fake();
    const log = stamped(5, 6);
    saveDays(log, s);
    expect(loadDays(s)).toEqual(log);
  });
});

test("kanjiOf gives the kanji of kanji cards and vocab words, nothing for grammar or kana words", () => {
  expect(kanjiOf(item("k:会"))).toEqual(["会"]);
  expect(kanjiOf(item("v:歴史"))).toEqual(["歴", "史"]);
  expect(kanjiOf({ ...item("v:歴史"), word: "ちょうど" })).toEqual([]); // no kana-only words in the data yet
  expect(kanjiOf(ITEMS.find((i) => i.deck === "grammar")!)).toEqual([]);
});

describe("recordAnswers", () => {
  test("reaches the goal once, with a stamp from the day's right kanji", () => {
    let r = add([], at(7), 19, ["会", "社"]);
    expect(r.reached).toBe(false);
    expect(r.log[0]).toMatchObject({ day: "2026-11-7", answers: 19 });
    expect(r.log[0].stamp).toBeUndefined();
    r = add(r.log, at(7, 13), 1);
    expect(r.reached).toBe(true);
    expect(["会", "社"]).toContain(r.stamp);
    expect(r.log[0].stamp).toBe(r.stamp);
    expect(r.log[0].kanji).toEqual([]);
    const stamp = r.stamp;
    r = add(r.log, at(7, 14), 5, ["駅"]);
    expect(r.reached).toBe(false);
    expect(r.log[0]).toMatchObject({ answers: 25, stamp });
  });

  test("a day with no right kanji gets 道", () => {
    expect(add([], at(7), 20).stamp).toBe("道");
  });

  test("midnight starts a new day", () => {
    let r = add([], at(7, 23, 59), 3);
    r = add(r.log, at(8, 0, 1), 1);
    expect(r.log.map((d) => [d.day, d.answers])).toEqual([
      ["2026-11-7", 3],
      ["2026-11-8", 1],
    ]);
  });

  test("names a new rank only on the day it is reached", () => {
    const r3 = add(stamped(4, 5), at(7), 20);
    expect(r3.rankUp?.ja).toBe("9級");
    expect(add(stamped(3, 4, 5), at(7), 20).rankUp).toBeUndefined();
    expect(add([], at(7), 20).rankUp?.ja).toBe("10級");
  });
});

test("streak counts goal days in a row up to today, or yesterday while today isn't met", () => {
  expect(streak(stamped(5, 6, 7), at(7))).toBe(3);
  expect(streak(stamped(5, 6, 7), at(8))).toBe(3);
  expect(streak(stamped(5, 6, 7), at(9))).toBe(0);
  expect(streak(stamped(5, 7), at(7))).toBe(1);
  expect(streak([], at(7))).toBe(0);
  expect(streak([...stamped(6), { day: "2026-11-7", answers: 4, kanji: [] }], at(7))).toBe(1);
});

test("rankFor follows the goal-day steps", () => {
  expect(rankFor(0)).toBeUndefined();
  expect(rankFor(1)?.ja).toBe("10級");
  expect(rankFor(2)?.ja).toBe("10級");
  expect(rankFor(3)?.ja).toBe("9級");
  expect(rankFor(60)?.ja).toBe("1級");
  expect(rankFor(100)).toMatchObject({ ja: "初段", vi: "nhất đẳng" });
  expect(rankFor(365)?.ja).toBe("三段");
  expect(goalDays([...stamped(1, 2), { day: "2026-11-3", answers: 2, kanji: [] }])).toBe(2);
});

test("stampGrid: 8 weeks, Monday first, today in the last row, later days marked future", () => {
  const now = at(11); // Wed 11 Nov 2026
  const grid = stampGrid(stamped(9, 10), now);
  expect(grid).toHaveLength(8);
  for (const row of grid) {
    expect(row).toHaveLength(7);
    const [y, m, d] = row[0].day.split("-").map(Number);
    expect(new Date(y, m - 1, d).getDay()).toBe(1);
  }
  const last = grid[7];
  expect(last.map((c) => c.day)).toEqual([
    "2026-11-9",
    "2026-11-10",
    "2026-11-11",
    "2026-11-12",
    "2026-11-13",
    "2026-11-14",
    "2026-11-15",
  ]);
  expect(last.map((c) => c.today)).toEqual([false, false, true, false, false, false, false]);
  expect(last.map((c) => c.future)).toEqual([false, false, false, true, true, true, true]);
  expect(last.slice(0, 3).map((c) => c.stamp)).toEqual(["会", "会", undefined]);
});
