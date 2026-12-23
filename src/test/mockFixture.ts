import type { MockPaper } from "../data/mock/types";

/** A tiny valid paper for engine and page tests: 2 one-minute sections, 4 questions, one on a passage. */
export function fixturePaper(): MockPaper {
  return {
    id: "test-1",
    level: 4,
    title: "Đề thử nghiệm",
    sections: [
      {
        id: "moji",
        minutes: 1,
        parts: [
          {
            kind: "kanji-reading",
            instructions: "＿＿の ことばの よみかたを えらんで ください。",
            questions: [
              {
                id: "t1",
                prompt: "［学校］へ いきます。",
                options: ["がっこう", "がこう", "がっこ", "かっこう"],
                answer: 0,
                vi: "学校 đọc là がっこう: trường học.",
              },
              {
                id: "t2",
                prompt: "［毎朝］ パンを たべます。",
                options: ["まいにち", "まいあさ", "まいばん", "けさ"],
                answer: 1,
                vi: "毎朝 đọc là まいあさ: mỗi sáng.",
              },
            ],
          },
        ],
      },
      {
        id: "bunpou-dokkai",
        minutes: 1,
        parts: [
          {
            kind: "grammar-form",
            instructions: "（　）に 入る ものを えらんで ください。",
            questions: [
              {
                id: "t3",
                prompt: "雨が ふって いる（　）、出かけません。",
                options: ["から", "まで", "より", "だけ"],
                answer: 0,
                vi: "から: vì … nên.",
              },
            ],
          },
          {
            kind: "short",
            instructions: "文章を 読んで、質問に こたえて ください。",
            passages: [
              {
                id: "p1",
                text: "きのうは 友だちと 山へ 行きました。\nとても さむかったです。",
                questions: [
                  {
                    id: "t4",
                    prompt: "きのうは どうでしたか。",
                    options: ["あつかった", "さむかった", "雨だった", "いそがしかった"],
                    answer: 1,
                    vi: "Đoạn văn nói とても さむかったです: rất lạnh.",
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  };
}
