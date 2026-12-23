import { useCallback, useEffect, useMemo, useRef, useState, type ComponentType } from "react";
import { AnswerPanel } from "../components/AnswerPanel";
import { Explanation } from "../components/Explanation";
import { MatchSummary } from "../components/MatchSummary";
import { MODE_LABELS } from "../components/labels";
import { PageTitle } from "../components/PageTitle";
import { SettingsControls } from "../components/SettingsControls";
import { SettingsSheet } from "../components/SettingsSheet";
import { SettingsSummary } from "../components/SettingsSummary";
import { GoalBar } from "../components/GoalBar";
import { GoalReached } from "../components/GoalReached";
import { StatsLine } from "../components/StatsLine";
import {
  goalDays,
  kanjiOf,
  loadDays,
  noonOf,
  rankFor,
  recordAnswers,
  saveDays,
  streak,
  type Rank,
} from "../lib/days";
import { ITEMS } from "../data/items";
import { JLPT_ITEMS } from "../data/jlpt";
import { poolFor, remember, type Rand } from "../lib/picker";
import {
  dayOf,
  loadProgress,
  loadRecent,
  loadToday,
  recordAnswer,
  saveProgress,
  saveRecent,
  saveToday,
  type Settings,
} from "../lib/progress";
import {
  availableModes,
  buildQuestion,
  defaultMode,
  jlptOnly,
  playableMode,
  fullSentence,
  isKanjiFirst,
  pickMode,
  type ConcreteMode,
  type Question,
} from "../lib/question";
import { speak } from "../lib/speech";
import { CardsMode } from "../modes/CardsMode";
import { ChoiceMode } from "../modes/ChoiceMode";
import { FillMode } from "../modes/FillMode";
import { GrammarMode } from "../modes/GrammarMode";
import { JlptMode } from "../modes/JlptMode";
import { MatchMode } from "../modes/MatchMode";
import { OrderMode } from "../modes/OrderMode";
import { SpellMode } from "../modes/SpellMode";
import { TypeMode } from "../modes/TypeMode";
import { isAnswerKey } from "../modes/keys";
import type { AnswerResult, ModeProps } from "../modes/types";

const MODES: Partial<Record<ConcreteMode, ComponentType<ModeProps>>> = {
  choice: ChoiceMode,
  type: TypeMode,
  spell: SpellMode,
  fill: FillMode,
  cards: CardsMode,
  match: MatchMode,
  grammar: GrammarMode,
  order: OrderMode,
  hyouki: JlptMode,
  star: JlptMode,
  iikae: JlptMode,
  youhou: JlptMode,
  bunshou: JlptMode,
  dokkai: JlptMode,
};

interface Props {
  settings: Settings;
  onSettings: (p: Partial<Settings>) => void;
  rand?: Rand;
}

export function PracticePage({ settings, onSettings, rand = Math.random }: Props) {
  const progressRef = useRef(loadProgress());
  const recent = useRef(loadRecent(settings.deck, settings.level)); // last questions, kept through a refresh
  // Today's running count, kept through refreshes. `day` tells a tab left open past midnight to start over.
  const [session, setSession] = useState(() => ({ ...loadToday(), day: dayOf(Date.now()) }));
  const [answer, setAnswer] = useState<AnswerResult | null>(null);
  const [days, setDays] = useState(() => loadDays());
  const [reachedNow, setReachedNow] = useState<{ stamp: string; rankUp?: Rank } | null>(null);
  const answered = useRef<{ at: number } | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [qid, setQid] = useState(0);

  const jlpt = useMemo(
    () => poolFor(JLPT_ITEMS, settings.deck, settings.level),
    [settings.deck, settings.level],
  );
  // Đọc hiểu has no words of its own: its JLPT items are the pool (and size its gap).
  const pool = useMemo(
    () => (jlptOnly(settings.deck) ? jlpt : poolFor(ITEMS, settings.deck, settings.level)),
    [settings.deck, settings.level, jlpt],
  );

  const makeQuestion = useCallback((): Question => {
    let mode: ConcreteMode =
      settings.mode === "mixed" ? pickMode(settings.deck, rand, settings.level) : settings.mode;
    if (!availableModes(settings.deck, settings.level).includes(mode) || !MODES[mode])
      mode = defaultMode(settings.deck, settings.level);
    const ctx = {
      pool,
      all: ITEMS,
      jlpt,
      progress: progressRef.current,
      recent: recent.current,
      rand,
    };
    const q = buildQuestion(playableMode(mode, ctx, settings.mode === "mixed"), ctx);
    recent.current = remember(
      recent.current,
      q.items.map((i) => i.id),
    );
    saveRecent(settings.deck, settings.level, recent.current);
    return q;
  }, [settings.mode, settings.deck, settings.level, pool, jlpt, rand]);

  // Lazy initializer: runs once on mount, reading the progress/recent refs is intended here.
  // eslint-disable-next-line react-hooks/refs
  const [question, setQuestion] = useState<Question>(makeQuestion);

  const next = useCallback(() => {
    answered.current = null;
    setAnswer(null);
    setReachedNow(null);
    setQuestion(makeQuestion());
    setQid((n) => n + 1);
  }, [makeQuestion]);

  // Deck or level change: new pool, forget recent items. Mode change keeps the recent memory.
  const firstRun = useRef(true);
  useEffect(() => {
    if (!firstRun.current) recent.current = [];
  }, [settings.deck, settings.level]);
  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }
    next();
  }, [settings.deck, settings.level, settings.mode]); // eslint-disable-line react-hooks/exhaustive-deps

  // A tab left open past midnight (common on phones): when the page is looked at again, or once a
  // minute, move to the new day so the goal bar and count don't show yesterday. Also picks up other tabs.
  useEffect(() => {
    const check = () => {
      const day = dayOf(Date.now());
      setSession((s) => (s.day === day ? s : { correct: 0, total: 0, streak: 0, day }));
      setDays(loadDays());
    };
    const onVisible = () => {
      if (document.visibilityState !== "hidden") check();
    };
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("focus", check);
    const timer = setInterval(check, 60_000);
    return () => {
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("focus", check);
      clearInterval(timer);
    };
  }, []);

  const onAnswer = useCallback(
    (r: AnswerResult) => {
      if (answered.current) return; // one answer per question, however fast the taps
      answered.current = { at: Date.now() };
      let p = progressRef.current;
      const now = Date.now();
      const day = dayOf(now);
      let { correct, total, streak } =
        day === session.day ? session : { correct: 0, total: 0, streak: 0 };
      for (const { item, correct: ok } of r.results) {
        total++;
        if (ok) {
          correct++;
          streak++;
        } else streak = 0;
        p = recordAnswer(p, item.id, ok, streak, Date.now());
      }
      progressRef.current = p;
      saveProgress(p);
      saveToday({ correct, total, streak }, now);
      // Start from storage, not state: another tab may have saved today's stamp since this page loaded.
      const goal = recordAnswers(loadDays(), {
        now,
        answered: r.results.length,
        goal: settings.goal,
        rand,
        rightKanji: r.results.filter((x) => x.correct).flatMap((x) => kanjiOf(x.item)),
      });
      setDays(goal.log);
      saveDays(goal.log);
      setReachedNow(
        goal.reached && goal.stamp && !r.skipPanel
          ? { stamp: goal.stamp, rankUp: goal.rankUp }
          : null,
      );
      setSession({ correct, total, streak, day });
      speak(r.speakText ?? r.results[0]?.item.reading ?? "", settings.sound);
      if (r.skipPanel) next();
      else setAnswer(r);
    },
    [session, settings.sound, settings.goal, rand, next],
  );

  useEffect(() => {
    if (!answer) return;
    const onKey = (e: KeyboardEvent) => {
      if (
        (e.key === "Enter" || e.key === " ") &&
        isAnswerKey(e) &&
        answered.current &&
        Date.now() - answered.current.at > 300
      ) {
        e.preventDefault();
        next();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [answer, next]);

  // Không biết: give up on the question. Counts as wrong and shows the answer; Next is still a tap away.
  // Flashcards rate themselves and match rounds hold several words, so neither gets the button.
  const canGiveUp = !answer && question.mode !== "cards" && question.mode !== "match";
  const giveUp = useCallback(() => {
    const it = question.items[0];
    const ex = it.grammar?.examples[question.example ?? 0];
    onAnswer({
      results: [{ item: it, correct: false }],
      speakText: ex ? fullSentence(ex) : undefined,
    });
  }, [question, onAnswer]);

  useEffect(() => {
    if (!canGiveUp) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "0" && isAnswerKey(e)) giveUp();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [canGiveUp, giveUp]);

  const Mode = MODES[question.mode] ?? ChoiceMode;
  const label = MODE_LABELS[question.mode];
  const allRight = !!answer && answer.results.every((x) => x.correct);

  return (
    <>
      <PageTitle>Luyện tập 練習</PageTitle>
      <SettingsSummary settings={settings} onOpen={() => setSheetOpen(true)} />
      <SettingsSheet open={sheetOpen} onClose={() => setSheetOpen(false)}>
        <SettingsControls settings={settings} onChange={onSettings} />
      </SettingsSheet>
      <div className="hidden sm:block">
        <SettingsControls settings={settings} onChange={onSettings} />
      </div>

      <GoalBar
        record={days.find((d) => d.day === session.day)}
        goal={settings.goal}
        streak={streak(days, noonOf(session.day))}
        rank={rankFor(goalDays(days))}
      />

      <section
        data-testid="question"
        className="mt-3 rounded-card border border-line bg-surface p-4 sm:p-6"
      >
        <span
          data-testid="mode-tag"
          className="inline-block rounded-full bg-active px-2.5 py-0.5 text-xs text-muted"
        >
          {settings.mode === "mixed" ? "Hỗn hợp · " : ""}
          {label.vi} · {label.ja}
        </span>
        <Mode key={qid} question={question} locked={!!answer} onAnswer={onAnswer} />
        {canGiveUp && (
          <div className="mt-4 flex justify-center">
            <button
              type="button"
              data-testid="idk-button"
              onClick={giveUp}
              className="flex min-h-11 items-center gap-2 rounded-control px-4 text-sm text-muted underline-offset-4 hover:text-ink hover:underline"
            >
              <span
                aria-hidden="true"
                className="hidden rounded border border-line px-1.5 text-xs [@media(pointer:fine)]:inline"
              >
                0
              </span>
              Không biết · 分からない
            </button>
          </div>
        )}
      </section>

      {answer && (
        <AnswerPanel correct={allRight} onNext={next}>
          {reachedNow && <GoalReached stamp={reachedNow.stamp} rankUp={reachedNow.rankUp} />}
          {answer.summary === "match" ? (
            <MatchSummary results={answer.results} />
          ) : (
            <Explanation
              item={answer.results[0].item}
              kanjiFirst={isKanjiFirst(question)}
              example={question.example}
            />
          )}
        </AnswerPanel>
      )}
      <StatsLine correct={session.correct} total={session.total} streak={session.streak} />
    </>
  );
}
