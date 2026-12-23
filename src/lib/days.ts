import type { Item } from "../data/types";
import type { Rand } from "./picker";
import { dayOf, isObject, readJson, store, writeJson } from "./progress";
import { FALLBACK_STAMP, RANKS, STAMP_WEEKS, type Rank } from "./tuning";

export type { Rank };

/**
 * One day of practice. `kanji` collects the kanji answered right that day until the stamp is drawn;
 * `stamp` is set on the answer that reaches the goal, and its presence is what makes a goal day.
 */
export interface DayRecord {
  day: string;
  answers: number;
  kanji: string[];
  stamp?: string;
}

const DAYS_KEY = "tango-dojo:days";

const toDate = (day: string) => {
  const [y, m, d] = day.split("-").map(Number);
  return new Date(y, m - 1, d);
};
const shift = (day: string, by: number) => {
  const d = toDate(day);
  d.setDate(d.getDate() + by);
  return dayOf(d.getTime());
};
/** Noon of a day, as a time: lets the page work from its stored day without reading the clock while rendering. */
export const noonOf = (day: string): number => toDate(day).getTime() + 12 * 3600 * 1000;
const byDate = (a: DayRecord, b: DayRecord) => toDate(a.day).getTime() - toDate(b.day).getTime();

export function loadDays(storage: Storage | undefined = store()): DayRecord[] {
  const d = readJson(storage, DAYS_KEY);
  if (!Array.isArray(d)) return [];
  const out: DayRecord[] = [];
  for (const r of d) {
    if (
      !isObject(r) ||
      typeof r.day !== "string" ||
      !/^\d{4}-\d{1,2}-\d{1,2}$/.test(r.day) ||
      typeof r.answers !== "number"
    )
      continue;
    const rec: DayRecord = {
      day: r.day,
      answers: r.answers,
      kanji: Array.isArray(r.kanji)
        ? r.kanji.filter((k): k is string => typeof k === "string")
        : [],
    };
    if (typeof r.stamp === "string") rec.stamp = r.stamp;
    out.push(rec);
  }
  return out.sort(byDate);
}

export function saveDays(log: DayRecord[], storage: Storage | undefined = store()): void {
  writeJson(storage, DAYS_KEY, log);
}

/** The kanji a right answer can put on a stamp: a kanji card's kanji, a vocab word's kanji, nothing for grammar. */
export function kanjiOf(item: Item): string[] {
  if (item.deck === "grammar" || item.jlpt?.passage) return [];
  return [
    ...new Set((item.deck === "kanji" ? item.prompt : item.word).match(/\p{Script=Han}/gu) ?? []),
  ];
}

export const goalDays = (log: readonly DayRecord[]): number => log.filter((d) => d.stamp).length;

/** The highest rank reached with this many goal days, or undefined before the first. */
export function rankFor(days: number): Rank | undefined {
  let rank: Rank | undefined;
  for (const r of RANKS) if (days >= r.from) rank = r;
  return rank;
}

/** The next rank to reach, if any. */
export const nextRank = (days: number): Rank | undefined => RANKS.find((r) => r.from > days);

export const today = (log: readonly DayRecord[], now: number): DayRecord | undefined =>
  log.find((d) => d.day === dayOf(now));

/** Goal days in a row ending today, or ending yesterday while today's goal isn't met yet. */
export function streak(log: readonly DayRecord[], now: number): number {
  const goal = new Set(log.filter((d) => d.stamp).map((d) => d.day));
  let day = dayOf(now);
  if (!goal.has(day)) day = shift(day, -1);
  let n = 0;
  while (goal.has(day)) {
    n++;
    day = shift(day, -1);
  }
  return n;
}

/**
 * Add answers to today's record. On the answer that first brings the day to the goal, draw the stamp
 * from the day's right kanji (FALLBACK_STAMP if none) and report it, with the new rank if one was reached.
 */
export function recordAnswers(
  log: readonly DayRecord[],
  opts: { now: number; answered: number; rightKanji: string[]; goal: number; rand: Rand },
): { log: DayRecord[]; reached: boolean; stamp?: string; rankUp?: Rank } {
  const day = dayOf(opts.now);
  const prev = log.find((d) => d.day === day) ?? { day, answers: 0, kanji: [] };
  const rec: DayRecord = { ...prev, answers: prev.answers + opts.answered };
  if (!rec.stamp) rec.kanji = [...new Set([...prev.kanji, ...opts.rightKanji])];
  let reached = false;
  let rankUp: Rank | undefined;
  if (!rec.stamp && rec.answers >= opts.goal) {
    const before = rankFor(goalDays(log));
    rec.stamp = rec.kanji.length
      ? rec.kanji[Math.floor(opts.rand() * rec.kanji.length)]
      : FALLBACK_STAMP;
    rec.kanji = [];
    reached = true;
    const after = rankFor(goalDays(log) + 1);
    if (after && after !== before) rankUp = after;
  }
  const next = [...log.filter((d) => d.day !== day), rec].sort(byDate);
  return { log: next, reached, stamp: reached ? rec.stamp : undefined, rankUp };
}

export interface StampCell {
  day: string;
  stamp?: string;
  today: boolean;
  future: boolean;
}

/** The stamp card: `weeks` rows of Monday–Sunday, the last row holding today. */
export function stampGrid(
  log: readonly DayRecord[],
  now: number,
  weeks = STAMP_WEEKS,
): StampCell[][] {
  const todayKey = dayOf(now);
  const stamps = new Map(log.filter((d) => d.stamp).map((d) => [d.day, d.stamp!]));
  const t = toDate(todayKey);
  const monday = shift(todayKey, -((t.getDay() + 6) % 7));
  const start = shift(monday, -7 * (weeks - 1));
  const rows: StampCell[][] = [];
  let future = false;
  for (let w = 0; w < weeks; w++) {
    const row: StampCell[] = [];
    for (let i = 0; i < 7; i++) {
      const day = shift(start, w * 7 + i);
      const isToday = day === todayKey;
      row.push({ day, stamp: stamps.get(day), today: isToday, future });
      if (isToday) future = true;
    }
    rows.push(row);
  }
  return rows;
}
