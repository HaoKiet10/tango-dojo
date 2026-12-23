import type { MockPaper } from "../data/mock/types";
import { fixturePaper } from "../test/mockFixture";
import {
  addResult,
  choose,
  clearAttempt,
  endSection,
  expireIfDue,
  isFinished,
  loadAttempt,
  loadResults,
  moveTo,
  newAttempt,
  saveAttempt,
  score,
  startSection,
  timeLeft,
  toggleFlag,
} from "./mock";

const t0 = new Date(2026, 10, 29, 9).getTime();
const paper = fixturePaper();
const started = () => startSection(newAttempt(paper), t0);

describe("attempt", () => {
  test("a section's clock starts on Bắt đầu and counts down in real time", () => {
    const a = newAttempt(paper);
    expect(a).toMatchObject({ paperId: "test-1", current: 0 });
    expect(a.sections).toHaveLength(2);
    expect(timeLeft(a, paper, t0)).toBe(60_000); // not started: the whole section
    expect(started().sections[0].startedAt).toBe(t0);
    expect(timeLeft(started(), paper, t0 + 30_000)).toBe(30_000);
    expect(timeLeft(started(), paper, t0 + 90_000)).toBe(0);
  });

  test("answers count only while the section's clock runs", () => {
    expect(choose(newAttempt(paper), paper, "t1", 2, t0).sections[0].answers).toEqual({});
    const a = choose(started(), paper, "t1", 2, t0 + 1000);
    expect(a.sections[0].answers).toEqual({ t1: 2 });
    expect(choose(a, paper, "t2", 1, t0 + 60_000).sections[0].answers).toEqual({ t1: 2 }); // at the deadline: too late
    expect(choose(a, paper, "t3", 1, t0 + 1000).sections[0].answers).toEqual({ t1: 2 }); // not in this section
  });

  test("flags toggle and position moves", () => {
    let a = toggleFlag(started(), "t2");
    expect(a.sections[0].flags).toEqual(["t2"]);
    a = toggleFlag(a, "t2");
    expect(a.sections[0].flags).toEqual([]);
    expect(moveTo(a, 1).sections[0].position).toBe(1);
  });

  test("time running out ends the section and moves on; submitting the last section finishes", () => {
    let a = expireIfDue(started(), paper, t0 + 59_999);
    expect(a.current).toBe(0);
    a = expireIfDue(a, paper, t0 + 60_001);
    expect(a.sections[0]).toMatchObject({ endedBy: "time", endedAt: t0 + 60_001 });
    expect(a.current).toBe(1);
    expect(isFinished(a)).toBe(false);
    a = startSection(a, t0 + 70_000);
    a = endSection(a, paper, t0 + 80_000, "submit");
    expect(a.sections[1]).toMatchObject({ endedBy: "submit" });
    expect(isFinished(a)).toBe(true);
    expect(a.current).toBe(1);
  });

  test("Nộp bài pressed after time ran out counts as out of time, ended at the deadline", () => {
    const late = endSection(started(), paper, t0 + 75_000, "submit");
    expect(late.sections[0]).toMatchObject({ endedBy: "time", endedAt: t0 + 60_000 });
    const atDeadline = endSection(started(), paper, t0 + 60_000, "submit");
    expect(atDeadline.sections[0]).toMatchObject({ endedBy: "time", endedAt: t0 + 60_000 });
    const onTime = endSection(started(), paper, t0 + 30_000, "submit");
    expect(onTime.sections[0]).toMatchObject({ endedBy: "submit", endedAt: t0 + 30_000 });
  });
});

describe("storage", () => {
  test("an attempt round-trips and clears; bad data loads as none", () => {
    const a = choose(started(), paper, "t1", 0, t0 + 1);
    saveAttempt(a);
    expect(loadAttempt()).toEqual(a);
    clearAttempt();
    expect(loadAttempt()).toBeUndefined();
    localStorage.setItem("tango-dojo:mock-attempt", "{oops");
    expect(loadAttempt()).toBeUndefined();
    localStorage.setItem(
      "tango-dojo:mock-attempt",
      JSON.stringify({ paperId: "x", current: 0, sections: "no" }),
    );
    expect(loadAttempt()).toBeUndefined();
  });

  test("saved results without score parts, per-type scores or answers are dropped, so the list can't crash", () => {
    localStorage.setItem(
      "tango-dojo:mock-results",
      JSON.stringify([
        { paperId: "a", finishedAt: 1, answers: {}, scores: {} },
        { paperId: "b", finishedAt: 2, scores: { parts: [], byKind: [], neededListening: null } },
        {
          paperId: "c",
          finishedAt: 3,
          answers: {},
          scores: { parts: [], byKind: [], neededListening: null },
        },
        { paperId: "d", finishedAt: 4, answers: {}, scores: { parts: [], neededListening: null } },
      ]),
    );
    expect(loadResults().map((r) => r.paperId)).toEqual(["c"]);
  });

  test("results are kept in order", () => {
    const r = (n: number) => ({
      paperId: "test-1",
      finishedAt: n,
      answers: {},
      scores: score(paper, {}),
    });
    addResult(r(1));
    addResult(r(2));
    expect(loadResults().map((x) => x.finishedAt)).toEqual([1, 2]);
    localStorage.setItem("tango-dojo:mock-results", "{oops");
    expect(loadResults()).toEqual([]);
  });
});

describe("score", () => {
  test("N4: one part out of 120, and the listening score still needed", () => {
    const all = score(paper, { t1: 0, t2: 1, t3: 0, t4: 1 });
    expect(all.parts).toEqual([
      { label: "言語知識・読解", got: 120, max: 120, min: 38, pass: true },
    ]);
    expect(all.neededListening).toBe(19);
    expect(score(paper, { t1: 0, t2: 1 }).neededListening).toBe(30); // 60 → needs 30 of 60
    const low = score(paper, { t1: 0 }); // 30, under 38
    expect(low.parts[0].pass).toBe(false);
    expect(low.neededListening).toBeNull();
    expect(all.byKind).toEqual([
      { kind: "kanji-reading", right: 2, total: 2 },
      { kind: "grammar-form", right: 1, total: 1 },
      { kind: "short", right: 1, total: 1 },
    ]);
  });

  test("N3: 言語知識 and 読解 are scored apart", () => {
    const n3: MockPaper = { ...fixturePaper(), id: "test-n3", level: 3 };
    const s = score(n3, { t1: 0, t2: 1, t3: 0 }); // reading question t4 wrong
    expect(s.parts.map((p) => [p.label, p.got, p.max, p.min, p.pass])).toEqual([
      ["言語知識", 60, 60, 19, true],
      ["読解", 0, 60, 19, false],
    ]);
    expect(s.neededListening).toBeNull();
    const ok = score(n3, { t1: 0, t2: 1, t3: 0, t4: 1 });
    expect(ok.neededListening).toBe(19);
  });

  test("N5: one part out of 120 with minimum 38, and a pass mark of 80", () => {
    const n5: MockPaper = { ...fixturePaper(), id: "test-n5", level: 5 };
    const half = score(n5, { t1: 0, t2: 1 }); // 60 → needs 20 of 60
    expect(half.parts).toEqual([
      { label: "言語知識・読解", got: 60, max: 120, min: 38, pass: true },
    ]);
    expect(half.neededListening).toBe(20);
    expect(score(n5, { t1: 0, t2: 1, t3: 0, t4: 1 }).neededListening).toBe(19);
    expect(score(n5, { t1: 0 }).neededListening).toBeNull(); // 30, under 38
  });
});
