import type { MockPaper } from "../data/mock/types";
import { fixturePaper } from "../test/mockFixture";
import { LAYOUT, questionsOf, validatePaper } from "./mockLayout";

const edit = (f: (p: MockPaper) => void) => {
  const p = fixturePaper();
  f(p);
  return p;
};

test("the fixture is valid when the real layout isn't required", () => {
  expect(validatePaper(fixturePaper(), { layout: false })).toEqual([]);
});

test("questionsOf lists every question in paper order, with its kind and passage", () => {
  const qs = questionsOf(fixturePaper());
  expect(qs.map((x) => x.q.id)).toEqual(["t1", "t2", "t3", "t4"]);
  expect(qs.map((x) => x.kind)).toEqual([
    "kanji-reading",
    "kanji-reading",
    "grammar-form",
    "short",
  ]);
  expect(qs[3].passage?.id).toBe("p1");
  expect(questionsOf(fixturePaper().sections[1]).map((x) => x.q.id)).toEqual(["t3", "t4"]);
});

test("validatePaper reports each kind of problem", () => {
  const problems = (p: MockPaper, layout = false) => validatePaper(p, { layout }).join("\n");
  expect(
    problems(
      edit((p) => {
        p.sections[0].parts[0].questions![0].options[1] = "がっこう";
      }),
    ),
  ).toMatch(/t1.*option/i);
  expect(
    problems(
      edit((p) => {
        (p.sections[0].parts[0].questions![0] as { answer: number }).answer = 4;
      }),
    ),
  ).toMatch(/t1.*answer/i);
  expect(
    problems(
      edit((p) => {
        p.sections[0].parts[0].questions![1].vi = " ";
      }),
    ),
  ).toMatch(/t2.*vi/i);
  expect(
    problems(
      edit((p) => {
        p.sections[0].parts[0].questions![0].prompt = "［学校へ いきます。";
      }),
    ),
  ).toMatch(/t1.*［/);
  expect(
    problems(
      edit((p) => {
        p.sections[1].parts[0].questions![0].id = "t1";
      }),
    ),
  ).toMatch(/t1.*duplicate/i);
  expect(
    problems(
      edit((p) => {
        p.sections[1].parts[0].kind = "star";
      }),
    ),
  ).toMatch(/t3.*★/);
  expect(problems(fixturePaper(), true)).toMatch(/moji.*minutes/i);
  expect(problems(fixturePaper(), true)).toMatch(/kanji-reading.*7/);
});

test("LAYOUT holds the N5 counts and times", () => {
  expect(LAYOUT[5].moji).toEqual({
    minutes: 20,
    counts: { "kanji-reading": 7, hyouki: 5, bunmyaku: 6, iikae: 3 },
  });
  expect(LAYOUT[5]["bunpou-dokkai"]).toEqual({
    minutes: 40,
    counts: { "grammar-form": 9, star: 4, bunshou: 4, short: 2, medium: 2, info: 1 },
  });
});

test("LAYOUT holds the JLPT counts and times", () => {
  expect(LAYOUT[4].moji.minutes).toBe(25);
  expect(LAYOUT[4]["bunpou-dokkai"].minutes).toBe(55);
  expect(Object.values(LAYOUT[4].moji.counts).reduce((a, b) => a + b, 0)).toBe(28);
  expect(Object.values(LAYOUT[4]["bunpou-dokkai"].counts).reduce((a, b) => a + b, 0)).toBe(29);
  expect(Object.values(LAYOUT[3].moji.counts).reduce((a, b) => a + b, 0)).toBe(35);
  expect(Object.values(LAYOUT[3]["bunpou-dokkai"].counts).reduce((a, b) => a + b, 0)).toBe(39);
});
