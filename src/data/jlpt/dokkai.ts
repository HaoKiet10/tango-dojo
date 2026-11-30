import type { JlptPassage } from "./types";

/** Đọc hiểu practice: reading passages (short, medium, long, information search); each time, one question is asked. */
export const DOKKAI: JlptPassage[] = [
  {
    id: "dk-n4-01", level: 4, kind: "medium",
    text: "　わたしは 毎週 土曜日に 近くの 図書館へ 行きます。図書館では 本を 読んだり、宿題を したり します。家では テレビを 見て しまうので、図書館の ほうが よく 勉強できます。\n　先週、図書館で 小学校の ときの 友だちに 会いました。十年ぶりでしたが、すぐに わかりました。今度 いっしょに 食事を する ことに なりました。",
    questions: [
      { id: "dk-n4-01-1", prompt: "この 人は どうして 図書館で 勉強しますか。", options: ["家では テレビを 見て しまうから", "図書館に 友だちが いるから", "家に 本が ないから", "図書館の ほうが 近いから"], answer: 0, vi: "家ではテレビを見てしまうので、図書館のほうがよく勉強できます: ở nhà hay xem TV nên học ở thư viện tốt hơn." },
      { id: "dk-n4-01-2", prompt: "先週、図書館で 何が ありましたか。", options: ["新しい 本を 借りた", "昔の 友だちに 会った", "宿題を わすれた", "友だちと 食事を した"], answer: 1, vi: "小学校のときの友だちに会いました: gặp lại bạn hồi tiểu học. Đi ăn là chuyện sẽ làm sau (今度)." },
    ],
  },
];
