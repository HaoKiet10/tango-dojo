import type { MockKind, MockPaper } from "../data/mock/types";
import { questionsOf } from "./mockLayout";
import { isObject, readJson, store, writeJson } from "./progress";

export type Choice = 0 | 1 | 2 | 3;

export interface SectionState {
  startedAt?: number;
  endedAt?: number;
  endedBy?: "submit" | "time";
  answers: Record<string, Choice>;
  flags: string[];
  position: number;
}

/** A test in progress. Times are real clock times, so the clock keeps running while the app is closed. */
export interface Attempt {
  paperId: string;
  current: number;
  sections: SectionState[];
}

export interface ScorePart {
  label: string;
  got: number;
  max: number;
  min: number;
  pass: boolean;
}
export interface ScoreReport {
  parts: ScorePart[];
  byKind: { kind: MockKind; right: number; total: number }[];
  neededListening: number | null;
}
export interface MockResult {
  paperId: string;
  finishedAt: number;
  answers: Record<string, Choice>;
  scores: ScoreReport;
}

const ATTEMPT_KEY = "tango-dojo:mock-attempt";
const RESULTS_KEY = "tango-dojo:mock-results";

// ── Storage ─────────────────────────────────────────────────────────────────────

const isChoice = (v: unknown): v is Choice => v === 0 || v === 1 || v === 2 || v === 3;

function readSection(v: unknown): SectionState | undefined {
  if (!isObject(v) || !isObject(v.answers) || !Array.isArray(v.flags)) return undefined;
  const answers: Record<string, Choice> = {};
  for (const [k, c] of Object.entries(v.answers)) if (isChoice(c)) answers[k] = c;
  const s: SectionState = {
    answers,
    flags: v.flags.filter((f): f is string => typeof f === "string"),
    position: typeof v.position === "number" ? v.position : 0,
  };
  if (typeof v.startedAt === "number") s.startedAt = v.startedAt;
  if (typeof v.endedAt === "number") s.endedAt = v.endedAt;
  if (v.endedBy === "submit" || v.endedBy === "time") s.endedBy = v.endedBy;
  return s;
}

export function loadAttempt(storage: Storage | undefined = store()): Attempt | undefined {
  const d = readJson(storage, ATTEMPT_KEY);
  if (
    !isObject(d) ||
    typeof d.paperId !== "string" ||
    typeof d.current !== "number" ||
    !Array.isArray(d.sections)
  )
    return undefined;
  const sections = d.sections.map(readSection);
  if (sections.some((s) => !s)) return undefined;
  return { paperId: d.paperId, current: d.current, sections: sections as SectionState[] };
}

export const saveAttempt = (a: Attempt, storage: Storage | undefined = store()) =>
  writeJson(storage, ATTEMPT_KEY, a);
export function clearAttempt(storage: Storage | undefined = store()): void {
  try {
    storage?.removeItem(ATTEMPT_KEY);
  } catch {
    /* storage blocked: nothing saved anyway */
  }
}

export function loadResults(storage: Storage | undefined = store()): MockResult[] {
  const d = readJson(storage, RESULTS_KEY);
  return Array.isArray(d)
    ? d.filter(
        (r): r is MockResult =>
          isObject(r) &&
          typeof r.paperId === "string" &&
          typeof r.finishedAt === "number" &&
          isObject(r.answers) &&
          isObject(r.scores) &&
          Array.isArray(r.scores.parts) &&
          Array.isArray(r.scores.byKind),
      )
    : [];
}
export const addResult = (r: MockResult, storage: Storage | undefined = store()) =>
  writeJson(storage, RESULTS_KEY, [...loadResults(storage), r]);

// ── The attempt ─────────────────────────────────────────────────────────────────

const emptySection = (): SectionState => ({ answers: {}, flags: [], position: 0 });
const withSection = (a: Attempt, f: (s: SectionState) => SectionState): Attempt => ({
  ...a,
  sections: a.sections.map((s, i) => (i === a.current ? f(s) : s)),
});

/** An attempt can only run on the paper it was made for, with the same sections; anything else is stale. */
export const fitsPaper = (a: Attempt, paper: MockPaper): boolean =>
  a.paperId === paper.id &&
  a.sections.length === paper.sections.length &&
  Number.isInteger(a.current) &&
  a.current >= 0 &&
  a.current < paper.sections.length;

export const newAttempt = (paper: MockPaper): Attempt => ({
  paperId: paper.id,
  current: 0,
  sections: paper.sections.map(emptySection),
});

export const startSection = (a: Attempt, now: number): Attempt =>
  withSection(a, (s) => (s.startedAt === undefined ? { ...s, startedAt: now } : s));

/** When the current section's time runs out, or undefined before it starts. */
export function deadline(a: Attempt, paper: MockPaper): number | undefined {
  const s = a.sections[a.current];
  return s?.startedAt === undefined
    ? undefined
    : s.startedAt + paper.sections[a.current].minutes * 60_000;
}

export function timeLeft(a: Attempt, paper: MockPaper, now: number): number {
  const end = deadline(a, paper);
  return end === undefined ? paper.sections[a.current].minutes * 60_000 : Math.max(0, end - now);
}

const open = (a: Attempt, paper: MockPaper, now: number) => {
  const s = a.sections[a.current];
  const end = deadline(a, paper);
  return !!s && end !== undefined && s.endedAt === undefined && now < end;
};

/** Record an answer, only while the section's clock runs and only for a question in this section. */
export function choose(
  a: Attempt,
  paper: MockPaper,
  qid: string,
  choice: Choice,
  now: number,
): Attempt {
  if (!open(a, paper, now) || !questionsOf(paper.sections[a.current]).some((x) => x.q.id === qid))
    return a;
  return withSection(a, (s) => ({ ...s, answers: { ...s.answers, [qid]: choice } }));
}

export const toggleFlag = (a: Attempt, qid: string): Attempt =>
  withSection(a, (s) => ({
    ...s,
    flags: s.flags.includes(qid) ? s.flags.filter((f) => f !== qid) : [...s.flags, qid],
  }));

export const moveTo = (a: Attempt, position: number): Attempt =>
  withSection(a, (s) => ({ ...s, position }));

/** End the current section (submitted or out of time) and go to the next; the last one stays current. */
export function endSection(
  a: Attempt,
  paper: MockPaper,
  now: number,
  by: "submit" | "time",
): Attempt {
  // Nộp bài pressed after the deadline (the page hadn't noticed yet) is out of time, ended at the deadline.
  const end = deadline(a, paper);
  const late = by === "submit" && end !== undefined && now >= end;
  const ended = withSection(a, (s) =>
    s.endedAt === undefined ? { ...s, endedAt: late ? end : now, endedBy: late ? "time" : by } : s,
  );
  return { ...ended, current: Math.min(a.current + 1, paper.sections.length - 1) };
}

export const isFinished = (a: Attempt): boolean => a.sections.every((s) => s.endedAt !== undefined);

/** End the current section if its time ran out (also while the app was closed). */
export const expireIfDue = (a: Attempt, paper: MockPaper, now: number): Attempt => {
  const end = deadline(a, paper);
  return end !== undefined && a.sections[a.current].endedAt === undefined && now >= end
    ? endSection(a, paper, now, "time")
    : a;
};

/** Every answer of the attempt, all sections together. */
export const allAnswers = (a: Attempt): Record<string, Choice> =>
  Object.assign({}, ...a.sections.map((s) => s.answers));

// ── Scoring (an estimate: the real JLPT equates scores statistically) ──────────

const READING: MockKind[] = ["short", "medium", "long", "info"];
const SCORING = {
  5: { pass: 80, parts: [{ label: "言語知識・読解", max: 120, min: 38, kinds: () => true }] },
  4: { pass: 90, parts: [{ label: "言語知識・読解", max: 120, min: 38, kinds: () => true }] },
  3: {
    pass: 95,
    parts: [
      { label: "言語知識", max: 60, min: 19, kinds: (k: MockKind) => !READING.includes(k) },
      { label: "読解", max: 60, min: 19, kinds: (k: MockKind) => READING.includes(k) },
    ],
  },
} as const;
const LISTENING = { max: 60, min: 19 };

export function score(paper: MockPaper, answers: Record<string, Choice>): ScoreReport {
  const qs = questionsOf(paper);
  const rule = SCORING[paper.level];
  const parts = rule.parts.map((p) => {
    const mine = qs.filter((x) => p.kinds(x.kind));
    const right = mine.filter((x) => answers[x.q.id] === x.q.answer).length;
    const got = mine.length ? Math.round((right / mine.length) * p.max) : 0;
    return { label: p.label, got, max: p.max, min: p.min, pass: got >= p.min };
  });
  const byKind: ScoreReport["byKind"] = [];
  for (const x of qs) {
    let row = byKind.find((r) => r.kind === x.kind);
    if (!row) byKind.push((row = { kind: x.kind, right: 0, total: 0 }));
    row.total++;
    if (answers[x.q.id] === x.q.answer) row.right++;
  }
  const need = Math.max(LISTENING.min, rule.pass - parts.reduce((n, p) => n + p.got, 0));
  return {
    parts,
    byKind,
    neededListening: parts.every((p) => p.pass) && need <= LISTENING.max ? need : null,
  };
}
