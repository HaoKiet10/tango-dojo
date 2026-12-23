import { useCallback, useEffect, useRef, useState } from "react";
import { GoalReached } from "../components/GoalReached";
import { PageTitle } from "../components/PageTitle";
import { KIND_LABELS, SECTION_LABELS } from "../components/mock/kindLabels";
import { MarkedText } from "../components/mock/MarkedText";
import { KindProgress } from "../components/mock/KindProgress";
import { MockResults } from "../components/mock/MockResults";
import { MockReview } from "../components/mock/MockReview";
import { QuestionGrid } from "../components/mock/QuestionGrid";
import { TimerBar } from "../components/mock/TimerBar";
import { MOCK_PAPERS } from "../data/mock";
import type { MockPaper } from "../data/mock/types";
import { loadDays, recordAnswers, saveDays, type Rank } from "../lib/days";
import {
  addResult,
  allAnswers,
  choose,
  clearAttempt,
  endSection,
  expireIfDue,
  fitsPaper,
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
  type Attempt,
  type Choice,
  type MockResult,
} from "../lib/mock";
import { questionsOf } from "../lib/mockLayout";
import { isAnswerKey } from "../modes/keys";

type View =
  | { name: "list" }
  | { name: "history"; paperId: string }
  | { name: "run" }
  | { name: "timeup" }
  | { name: "results"; result: MockResult; from?: string }
  | { name: "review"; result: MockResult; from?: string };

/** A result's estimated score summed over its parts (out of 120 for N4 and N3). */
const totalScore = (r: MockResult) =>
  r.scores.parts.reduce((t, p) => ({ got: t.got + p.got, max: t.max + p.max }), { got: 0, max: 0 });
/** Đạt: every part met its minimum and the pass mark is still reachable with the listening score. */
const passed = (r: MockResult) => r.scores.neededListening !== null;
const dateOf = (t: number) =>
  new Date(t).toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" });

/** The card line for a paper in progress: its section, and the minutes left (or that time ran out). */
function progressText(a: Attempt, p: MockPaper, now: number) {
  const s = a.sections[a.current];
  const head = `Đang làm · Phần ${a.current + 1}/${p.sections.length}`;
  if (s.startedAt === undefined) return `${head} · chưa bắt đầu`;
  const left = timeLeft(a, p, now);
  return left > 0 ? `${head} · còn ${Math.ceil(left / 60_000)} phút` : `${head} · hết giờ`;
}

const totalOf = (p: MockPaper) => ({
  questions: questionsOf(p).length,
  minutes: p.sections.reduce((n, s) => n + s.minutes, 0),
});

/** Thi thử: timed mock papers in the JLPT format (no listening). The attempt is saved, the clock is real time. */
export function MockPage({
  papers = MOCK_PAPERS,
  goal,
  now = Date.now,
}: {
  papers?: MockPaper[];
  goal: number;
  now?: () => number;
}) {
  const [attempt, setAttempt] = useState<Attempt | undefined>(() => loadAttempt());
  const [view, setView] = useState<View>({ name: "list" });
  const [clock, setClock] = useState(now);
  const [gridOpen, setGridOpen] = useState(false);
  const [goalMsg, setGoalMsg] = useState<{ stamp: string; rankUp?: Rank } | null>(null);
  const [results, setResults] = useState(() => loadResults());
  // A saved attempt that no longer fits its paper (corrupt, or the paper changed) counts as lost: it can be cleared.
  const paper = attempt && papers.find((p) => fitsPaper(attempt, p));

  const save = useCallback((a: Attempt | undefined) => {
    setAttempt(a);
    if (a) saveAttempt(a);
    else clearAttempt();
  }, []);

  // The attempt last ended. A timer tick and a tap in the same moment both see the same attempt; the second
  // end is a repeat: nothing is saved or counted again, and the screen the first end showed stays.
  // (The writes can't throw: storage errors are swallowed, so marking the end first never blocks a retry.)
  const lastEnd = useRef<Attempt | null>(null);

  /**
   * A section just ended: count its answers toward the daily goal; finish the paper after the last one.
   * Returns the finished paper's result, or "repeat" when this end was already handled.
   */
  const afterSectionEnd = useCallback(
    (
      before: Attempt,
      after: Attempt,
      p: MockPaper,
      t: number,
    ): MockResult | undefined | "repeat" => {
      if (lastEnd.current === before) return "repeat";
      lastEnd.current = before;
      const answered = Object.keys(before.sections[before.current].answers).length;
      if (answered) {
        const g = recordAnswers(loadDays(), {
          now: t,
          answered,
          rightKanji: [],
          goal,
          rand: Math.random,
        });
        saveDays(g.log);
        if (g.reached && g.stamp) setGoalMsg({ stamp: g.stamp, rankUp: g.rankUp });
      }
      if (isFinished(after)) {
        const answers = allAnswers(after);
        const result: MockResult = {
          paperId: p.id,
          finishedAt: t,
          answers,
          scores: score(p, answers),
        };
        addResult(result);
        setResults(loadResults());
        save(undefined);
        return result;
      }
      save(after);
      return undefined;
    },
    [goal, save],
  );

  /** What the Hết giờ screen reports, and the result to show after it when the last section ran out. */
  const [timeUp, setTimeUp] = useState<{
    answered: number;
    total: number;
    result: MockResult | null;
  } | null>(null);
  const timedOut = useCallback(
    (before: Attempt, after: Attempt, p: MockPaper, t: number) => {
      const s = p.sections[before.current];
      const result = afterSectionEnd(before, after, p, t);
      if (result === "repeat") return;
      setTimeUp({
        answered: Object.keys(before.sections[before.current].answers).length,
        total: questionsOf(s).length,
        result: result ?? null,
      });
      setView({ name: "timeup" });
    },
    [afterSectionEnd],
  );

  /** Check the clock: end the section if its time ran out (also while the app was closed). */
  const checkTime = useCallback(() => {
    const t = now();
    setClock(t);
    if (!attempt || !paper || view.name !== "run") return;
    const after = expireIfDue(attempt, paper, t);
    if (after !== attempt) timedOut(attempt, after, paper, t);
  }, [attempt, paper, view.name, now, timedOut]);

  // The list's time-left line follows the clock while it is open.
  useEffect(() => {
    if (view.name !== "list" || !attempt) return;
    const id = setInterval(() => setClock(now()), 1000);
    return () => clearInterval(id);
  }, [view.name, attempt, now]);

  useEffect(() => {
    if (view.name !== "run") return;
    const id = setInterval(checkTime, 1000);
    return () => clearInterval(id);
  }, [view.name, checkTime]);

  const section = attempt && paper ? paper.sections[attempt.current] : undefined;
  const state = attempt?.sections[attempt.current];
  const qs = section ? questionsOf(section) : [];
  const position = Math.min(state?.position ?? 0, Math.max(qs.length - 1, 0));
  const here = qs[position];

  /** Choose an option; the clock is checked at the tap, not only by the ticking display. */
  const pick = (c: Choice) => {
    if (!attempt || !paper || !here) return;
    const t = now();
    if (expireIfDue(attempt, paper, t) !== attempt) {
      checkTime();
      return;
    }
    save(choose(attempt, paper, here.q.id, c, t));
  };

  // Keys 1–4 choose, as in practice. Re-attached each render so it always sees the current question.
  useEffect(() => {
    if (view.name !== "run" || !state?.startedAt) return;
    const onKey = (e: KeyboardEvent) => {
      const n = Number(e.key);
      if (n >= 1 && n <= 4 && isAnswerKey(e)) pick((n - 1) as Choice);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  });

  const open = (p: MockPaper) => {
    if (attempt && attempt.paperId !== p.id) {
      if (!window.confirm("Bỏ bài đang làm dở?")) return;
      save(undefined);
    }
    let a = attempt && fitsPaper(attempt, p) ? attempt : newAttempt(p);
    const t = now();
    const after = expireIfDue(a, p, t);
    setGoalMsg(null);
    setGridOpen(false);
    if (after !== a) {
      timedOut(a, after, p, t);
      return;
    }
    a = after;
    save(a);
    setClock(t);
    setView({ name: "run" });
  };

  const submit = () => {
    if (!attempt || !paper) return;
    const left = qs.filter((x) => state?.answers[x.q.id] === undefined).length;
    if (!window.confirm(`Nộp phần này? Còn ${left} câu chưa làm.`)) return;
    const t = now();
    const after = endSection(attempt, paper, t, "submit");
    setGridOpen(false);
    const result = afterSectionEnd(attempt, after, paper, t);
    if (result && result !== "repeat") setView({ name: "results", result });
  };

  const paperOf = (id: string) => papers.find((p) => p.id === id);

  // ── Screens ──

  // A result or history whose paper is gone (it can't be shown) falls through to the list.
  const resultPaper =
    view.name === "results" || view.name === "review" ? paperOf(view.result.paperId) : undefined;
  if ((view.name === "results" || view.name === "review") && resultPaper) {
    const p = resultPaper;
    // Opened from a paper's Kết quả: back goes to that history, otherwise to the list.
    const back = () =>
      setView(view.from ? { name: "history", paperId: view.from } : { name: "list" });
    return (
      <>
        <PageTitle>Thi thử 模擬試験</PageTitle>
        {goalMsg && <GoalReached stamp={goalMsg.stamp} rankUp={goalMsg.rankUp} />}
        {view.name === "results" ? (
          <MockResults
            title={p.title}
            scores={view.result.scores}
            onReview={() => setView({ name: "review", result: view.result, from: view.from })}
            onBack={back}
          />
        ) : (
          <MockReview paper={p} answers={view.result.answers} onBack={back} />
        )}
      </>
    );
  }

  const historyPaper = view.name === "history" ? paperOf(view.paperId) : undefined;
  if (view.name === "history" && historyPaper) {
    const p = historyPaper;
    const mine = results.filter((r) => r.paperId === view.paperId).reverse();
    return (
      <>
        <PageTitle>Thi thử 模擬試験</PageTitle>
        <div data-testid="mock-history">
          <h2 className="mb-2 mt-2 text-base font-semibold">{p.title} · Các lần làm</h2>
          <ul className="m-0 grid list-none gap-2 p-0">
            {mine.map((r, i) => {
              const t = totalScore(r);
              return (
                <li key={`${r.finishedAt}-${i}`}>
                  <button
                    type="button"
                    data-testid="history-item"
                    onClick={() => setView({ name: "results", result: r, from: p.id })}
                    className="flex min-h-11 w-full flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-card border border-line bg-surface px-4 py-2 text-left hover:border-ink"
                  >
                    <span className="num text-sm text-muted">{dateOf(r.finishedAt)}</span>
                    <span className="num font-semibold">
                      {t.got}/{t.max}
                    </span>
                    <span className={`text-sm ${passed(r) ? "text-positive" : "text-negative"}`}>
                      {passed(r) ? "✓ đạt" : "✗ chưa đạt"}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          <p className="m-0 mt-2 text-xs text-muted">
            Đạt: mọi phần đạt mức tối thiểu và vẫn có thể đậu nhờ phần nghe.
          </p>
          <KindProgress results={results.filter((r) => r.paperId === p.id)} />
          <button
            type="button"
            onClick={() => setView({ name: "list" })}
            className="mt-3 min-h-11 rounded-control border border-line px-4"
          >
            Về danh sách
          </button>
        </div>
      </>
    );
  }

  if (view.name === "timeup") {
    return (
      <>
        <PageTitle>Thi thử 模擬試験</PageTitle>
        <div data-testid="mock-timeup" className="rounded-card border border-line bg-surface p-4">
          <p className="m-0 text-lg font-semibold">Hết giờ · 時間です</p>
          <p className="m-0 mt-1 text-sm text-muted">
            Phần này đã kết thúc; các câu đã chọn được giữ lại
            {timeUp && (
              <span className="num">
                {" "}
                ({timeUp.answered} / {timeUp.total} câu đã làm)
              </span>
            )}
            .
          </p>
          {goalMsg && (
            <div className="mt-3">
              <GoalReached stamp={goalMsg.stamp} rankUp={goalMsg.rankUp} />
            </div>
          )}
          <button
            type="button"
            onClick={() => {
              const result = timeUp?.result;
              setTimeUp(null);
              setView(result ? { name: "results", result } : { name: "run" });
            }}
            className="mt-3 min-h-11 rounded-control bg-primary px-4 font-semibold text-on-primary"
          >
            Tiếp tục
          </button>
        </div>
      </>
    );
  }

  if (view.name === "run" && attempt && paper && section && state) {
    if (state.startedAt === undefined) {
      const counts = new Map<string, number>();
      for (const x of qs) counts.set(x.kind, (counts.get(x.kind) ?? 0) + 1);
      return (
        <>
          <PageTitle>Thi thử 模擬試験</PageTitle>
          {goalMsg && <GoalReached stamp={goalMsg.stamp} rankUp={goalMsg.rankUp} />}
          <div data-testid="mock-intro" className="rounded-card border border-line bg-surface p-4">
            <p className="m-0 text-xs text-muted">
              {paper.title} · Phần {attempt.current + 1} / {paper.sections.length}
            </p>
            <h2 className="m-0 mt-1 text-lg font-semibold">{SECTION_LABELS[section.id]}</h2>
            <p className="m-0 mt-1 text-sm">
              <span className="num">
                {qs.length} câu · {section.minutes} phút
              </span>
              . Đồng hồ chạy theo giờ thật, kể cả khi bạn đóng trang.
            </p>
            <ul className="m-0 mt-2 pl-5 text-sm text-muted">
              {[...counts].map(([k, n]) => (
                <li key={k}>
                  {KIND_LABELS[k as keyof typeof KIND_LABELS]}: {n} câu
                </li>
              ))}
            </ul>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  const t = now();
                  setClock(t);
                  setGoalMsg(null);
                  save(startSection(attempt, t));
                }}
                className="min-h-11 rounded-control bg-primary px-4 font-semibold text-on-primary"
              >
                Bắt đầu
              </button>
              <button
                type="button"
                onClick={() => setView({ name: "list" })}
                className="min-h-11 rounded-control border border-line px-4"
              >
                Về danh sách
              </button>
            </div>
          </div>
        </>
      );
    }
    const part = section.parts.find((p) => p.kind === here?.kind);
    const answered = new Set(Object.keys(state.answers));
    const flagged = here ? state.flags.includes(here.q.id) : false;
    return (
      <>
        <TimerBar
          left={timeLeft(attempt, paper, clock)}
          section={SECTION_LABELS[section.id]}
          position={position}
          total={qs.length}
        />
        {here && (
          <div
            data-testid="mock-question"
            className="mt-3 rounded-card border border-line bg-surface p-4"
          >
            {part && (
              <p className="m-0 text-xs text-muted">
                <span className="font-jp">{part.instructions}</span>
              </p>
            )}
            {here.passage && (
              <details
                data-testid="mock-passage"
                open
                className="mt-2 rounded-control border border-line p-3"
              >
                <summary className="min-h-11 cursor-pointer content-center text-sm text-muted">
                  Đoạn văn
                </summary>
                <div className="max-h-[45vh] overflow-y-auto text-base leading-relaxed">
                  <MarkedText text={here.passage.text} />
                </div>
              </details>
            )}
            <p className="m-0 mt-3 text-xl leading-relaxed">
              <MarkedText text={here.q.prompt} />
            </p>
            <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {here.q.options.map((o, i) => (
                <button
                  key={i}
                  type="button"
                  data-testid="mock-option"
                  aria-pressed={state.answers[here.q.id] === i}
                  onClick={() => pick(i as Choice)}
                  className={`flex min-h-12 items-center gap-3 rounded-control border-2 px-4 py-2 text-left font-jp text-lg ${
                    state.answers[here.q.id] === i
                      ? "border-ink bg-active font-semibold"
                      : "border-line hover:border-ink"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="num rounded border border-line px-1.5 font-sans text-xs text-muted"
                  >
                    {i + 1}
                  </span>
                  <span>{o}</span>
                </button>
              ))}
            </div>
          </div>
        )}
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            disabled={position === 0}
            onClick={() => save(moveTo(attempt, position - 1))}
            className="min-h-11 rounded-control border border-line px-4 disabled:opacity-40"
          >
            Trước
          </button>
          <button
            type="button"
            disabled={position >= qs.length - 1}
            onClick={() => save(moveTo(attempt, position + 1))}
            className="min-h-11 rounded-control border border-line px-4 disabled:opacity-40"
          >
            Tiếp
          </button>
          <button
            type="button"
            aria-pressed={flagged}
            onClick={() => here && save(toggleFlag(attempt, here.q.id))}
            className={`min-h-11 rounded-control border border-line px-4 ${flagged ? "bg-active font-semibold" : ""}`}
          >
            Đánh dấu
          </button>
          <button
            type="button"
            aria-expanded={gridOpen}
            onClick={() => setGridOpen((v) => !v)}
            className="min-h-11 rounded-control border border-line px-4"
          >
            Danh sách câu
          </button>
          <button
            type="button"
            onClick={submit}
            className="ml-auto min-h-11 rounded-control bg-primary px-4 font-semibold text-on-primary"
          >
            Nộp bài
          </button>
        </div>
        {gridOpen && (
          <QuestionGrid
            ids={qs.map((x) => x.q.id)}
            answered={answered}
            flags={state.flags}
            current={position}
            onPick={(i) => {
              save(moveTo(attempt, i));
              setGridOpen(false);
            }}
          />
        )}
      </>
    );
  }

  // ── List ──
  const lost = attempt && !paper;
  return (
    <>
      <PageTitle>Thi thử 模擬試験</PageTitle>
      <p className="m-0 mb-3 text-sm text-muted">
        Đề thi thử theo đúng dạng JLPT (không có phần nghe), câu hỏi tự soạn. Mỗi phần có giới hạn
        thời gian như thi thật.
      </p>
      <div data-testid="mock-list" className="grid gap-2 sm:grid-cols-2">
        {lost && (
          <div className="rounded-card border border-dashed border-line p-4 text-sm">
            <p className="m-0">Đề đã bị thay — bài đang làm dở không còn dùng được.</p>
            <button
              type="button"
              onClick={() => save(undefined)}
              className="mt-2 min-h-11 rounded-control border border-line px-4"
            >
              Xóa
            </button>
          </div>
        )}
        {papers.map((p) => {
          const size = totalOf(p);
          const done = results.filter((r) => r.paperId === p.id);
          const best = done
            .map(totalScore)
            .reduce<{ got: number; max: number } | undefined>(
              (b, t) => (!b || t.got > b.got ? t : b),
              undefined,
            );
          const inProgress = !!attempt && fitsPaper(attempt, p);
          return (
            <div key={p.id} className="rounded-card border border-line bg-surface p-4">
              <b id={`mock-title-${p.id}`} className="font-semibold">
                {p.title}
              </b>
              <p className="num m-0 mt-1 text-sm text-muted">
                {size.questions} câu · {size.minutes} phút
              </p>
              {inProgress && attempt && (
                <p className="num m-0 mt-1 text-sm font-semibold">
                  {progressText(attempt, p, clock)}
                </p>
              )}
              <p className="num m-0 mt-1 text-sm">
                {best ? `Đã làm ${done.length} lần · cao nhất ${best.got}/${best.max}` : "Chưa làm"}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => open(p)}
                  aria-describedby={`mock-title-${p.id}`}
                  className="min-h-11 rounded-control bg-primary px-4 font-semibold text-on-primary"
                >
                  {inProgress ? "Làm tiếp" : "Bắt đầu"}
                </button>
                {done.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setView({ name: "history", paperId: p.id })}
                    aria-describedby={`mock-title-${p.id}`}
                    className="min-h-11 rounded-control border border-line px-4"
                  >
                    Kết quả
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
