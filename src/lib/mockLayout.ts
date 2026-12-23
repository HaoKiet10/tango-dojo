import type {
  MockKind,
  MockPaper,
  MockPassage,
  MockQuestion,
  MockSection,
} from "../data/mock/types";

type SectionLayout = { minutes: number; counts: Partial<Record<MockKind, number>> };

/**
 * The JLPT layout per level (post-2020 test, without listening): minutes per section and questions per 大問.
 * To be re-checked against jlpt.jp's 問題構成 page (it was down on 2026-11-29 and 2026-12-05).
 * N5 has no 用法 part; its counts are the post-2020 ones as best known, unconfirmed.
 */
export const LAYOUT: Record<MockPaper["level"], Record<MockSection["id"], SectionLayout>> = {
  5: {
    moji: { minutes: 20, counts: { "kanji-reading": 7, hyouki: 5, bunmyaku: 6, iikae: 3 } },
    "bunpou-dokkai": {
      minutes: 40,
      counts: { "grammar-form": 9, star: 4, bunshou: 4, short: 2, medium: 2, info: 1 },
    },
  },
  4: {
    moji: {
      minutes: 25,
      counts: { "kanji-reading": 7, hyouki: 5, bunmyaku: 8, iikae: 4, youhou: 4 },
    },
    "bunpou-dokkai": {
      minutes: 55,
      counts: { "grammar-form": 13, star: 4, bunshou: 4, short: 3, medium: 3, info: 2 },
    },
  },
  3: {
    moji: {
      minutes: 30,
      counts: { "kanji-reading": 8, hyouki: 6, bunmyaku: 11, iikae: 5, youhou: 5 },
    },
    "bunpou-dokkai": {
      minutes: 70,
      counts: { "grammar-form": 13, star: 5, bunshou: 5, short: 4, medium: 6, long: 4, info: 2 },
    },
  },
};

export interface PlacedQuestion {
  q: MockQuestion;
  kind: MockKind;
  passage?: MockPassage;
}

/** Every question of a paper or section, in paper order, with its kind and passage. */
export function questionsOf(x: MockPaper | MockSection): PlacedQuestion[] {
  const sections = "sections" in x ? x.sections : [x];
  return sections.flatMap((s) =>
    s.parts.flatMap((p) => [
      ...(p.questions ?? []).map((q) => ({ q, kind: p.kind })),
      ...(p.passages ?? []).flatMap((passage) =>
        passage.questions.map((q) => ({ q, kind: p.kind, passage })),
      ),
    ]),
  );
}

const openClose = (t: string) => {
  let depth = 0;
  for (const c of t) {
    if (c === "［") depth++;
    if (c === "］") depth--;
    if (depth < 0 || depth > 1) return false;
  }
  return depth === 0;
};

/** Problems with a paper, empty when it's valid. `layout` also checks minutes and counts against LAYOUT. */
export function validatePaper(
  paper: MockPaper,
  { layout = true }: { layout?: boolean } = {},
): string[] {
  const out: string[] = [];
  const seen = new Set<string>();
  for (const { q, kind, passage } of questionsOf(paper)) {
    if (seen.has(q.id)) out.push(`${q.id}: duplicate question id`);
    seen.add(q.id);
    if (q.options.length !== 4 || new Set(q.options).size !== 4 || q.options.some((o) => !o.trim()))
      out.push(`${q.id}: options must be 4 different non-empty strings`);
    if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3)
      out.push(`${q.id}: answer must be 0–3`);
    if (!q.vi.trim()) out.push(`${q.id}: vi explanation is empty`);
    if (!q.prompt.trim()) out.push(`${q.id}: prompt is empty`);
    if (!openClose(q.prompt) || !(passage ? openClose(passage.text) : true))
      out.push(`${q.id}: unclosed ［ mark`);
    if (kind === "star" && [...q.prompt].filter((c) => c === "★").length !== 1)
      out.push(`${q.id}: a ★ question needs exactly one ★`);
  }
  if (layout) {
    for (const s of paper.sections) {
      const want = LAYOUT[paper.level][s.id];
      if (s.minutes !== want.minutes)
        out.push(`${s.id}: minutes ${s.minutes}, layout says ${want.minutes}`);
      const got: Partial<Record<MockKind, number>> = {};
      for (const { kind } of questionsOf(s)) got[kind] = (got[kind] ?? 0) + 1;
      for (const kind of new Set([
        ...Object.keys(want.counts),
        ...Object.keys(got),
      ]) as Set<MockKind>)
        if ((got[kind] ?? 0) !== (want.counts[kind] ?? 0))
          out.push(
            `${s.id}: ${kind} has ${got[kind] ?? 0} questions, layout says ${want.counts[kind] ?? 0}`,
          );
    }
    const ids = paper.sections.map((s) => s.id).join(",");
    if (ids !== "moji,bunpou-dokkai") out.push(`sections must be moji, bunpou-dokkai (got ${ids})`);
  }
  return out;
}
