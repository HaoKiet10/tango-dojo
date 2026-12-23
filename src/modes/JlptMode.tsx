import { useEffect, useState } from "react";
import { MarkedText } from "../components/mock/MarkedText";
import { isAnswerKey } from "./keys";
import { OptionList } from "./OptionList";
import type { ModeProps } from "./types";

const INSTRUCTIONS = {
  hyouki: "＿＿の ことばを 漢字で 書くと、どれが 正しいですか。",
  star: "★に 入る ものを えらんで ください。",
  iikae: "＿＿の ことばに 意味が いちばん 近い ものを えらんで ください。",
  youhou: "つぎの ことばの 使い方として いちばん 正しい 文を えらんで ください。",
  bunshou: "文章を 読んで、（　）に 入る ものを えらんで ください。",
  dokkai: "文章を 読んで、質問に 答えて ください。",
} as const;

/** JLPT-format practice (表記, ★): the exam's instruction, the prompt, four options. */
export function JlptMode({ question, locked, onAnswer }: ModeProps) {
  const it = question.items[0];
  const { kind, passage } = it.jlpt!;
  const q = passage ? passage.questions[question.example ?? 0] : it.jlpt!.q;
  const [picked, setPicked] = useState<string | null>(null);

  const choose = (o: string) => {
    if (locked || picked !== null) return;
    setPicked(o);
    onAnswer({ results: [{ item: it, correct: o === question.answer }], speakText: "" });
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const o = question.options?.[Number(e.key) - 1];
      if (o !== undefined && isAnswerKey(e)) choose(o);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  });

  return (
    <>
      <p className="m-0 mt-4 text-center text-sm text-muted">
        <span className="font-jp">{INSTRUCTIONS[kind]}</span>
      </p>
      {passage && (
        <div
          data-testid="passage"
          className="mx-auto mt-3 max-h-[40vh] max-w-xl overflow-y-auto rounded-control border border-line p-3 text-base leading-relaxed"
        >
          <MarkedText text={passage.text} />
        </div>
      )}
      <p
        data-testid="jlpt-prompt"
        className={`m-0 mt-3 text-center leading-relaxed ${passage ? "text-lg" : "text-2xl sm:text-3xl"}`}
      >
        <MarkedText text={q.prompt} />
      </p>
      <OptionList
        options={question.options ?? []}
        answer={question.answer}
        picked={picked ?? (locked ? "" : null)}
        jp
        onPick={choose}
      />
    </>
  );
}
