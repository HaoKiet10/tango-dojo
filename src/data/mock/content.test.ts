import { GRAMMAR } from "../grammar";
import { JLPT_ITEMS } from "../jlpt";
import { VOCAB } from "../vocab";
import { fullSentence } from "../../lib/question";
import { questionsOf, validatePaper } from "../../lib/mockLayout";
import { MOCK_PAPERS } from ".";

const WIDE_SPACE = String.fromCharCode(0x3000);
const norm = (t: string) =>
  t
    .replace(/[\s［］]/g, "")
    .split(WIDE_SPACE)
    .join("");
const practiceText = [
  ...VOCAB.flatMap((v) => (v.sentence ? [v.sentence.ja] : [])),
  ...GRAMMAR.flatMap((g) => g.examples.map(fullSentence)),
  ...JLPT_ITEMS.flatMap((i) => [i.jlpt!.q.prompt, ...i.jlpt!.q.options]),
  ...JLPT_ITEMS.flatMap((i) =>
    i.jlpt!.passage
      ? [
          i.jlpt!.passage.text,
          ...i.jlpt!.passage.questions.flatMap((q) => [q.prompt, ...q.options]),
        ]
      : [],
  ),
]
  .map(norm)
  .filter((t) => t.length >= 6);

test("the published papers", () => {
  expect(MOCK_PAPERS.map((p) => p.id)).toEqual([
    "n5-1",
    "n5-2",
    "n4-1",
    "n4-2",
    "n4-3",
    "n3-1",
    "n3-2",
    "n3-3",
  ]);
});

test.each(MOCK_PAPERS.map((p) => [p.id, p] as const))(
  "%s matches the JLPT layout and is well formed",
  (_, p) => {
    expect(validatePaper(p)).toEqual([]);
  },
);

test("question ids are unique across papers", () => {
  const ids = MOCK_PAPERS.flatMap((p) => questionsOf(p).map((x) => x.q.id));
  expect(new Set(ids).size).toBe(ids.length);
});

test("papers reuse no practice sentence, and practice reuses no paper text", () => {
  const paperText = MOCK_PAPERS.flatMap((p) =>
    questionsOf(p).flatMap(({ q, passage }) => [q.prompt, ...q.options, passage?.text ?? ""]),
  )
    .map(norm)
    .filter((t) => t.length >= 6);
  // The same text, or a stretch of 12+ characters of one inside the other. Short grammar endings
  // (ようになりました) are options in both and occur inside sentences everywhere; they aren't reuse.
  const clashes = paperText.flatMap((t) =>
    practiceText
      .filter(
        (s) =>
          (t.length >= 10 && t === s) ||
          (s.length >= 12 && t.includes(s)) ||
          (t.length >= 12 && s.includes(t)),
      )
      .map((s) => `${t} ⇄ ${s}`),
  );
  expect(clashes).toEqual([]);
});
