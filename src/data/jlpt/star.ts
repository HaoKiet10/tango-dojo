import type { JlptQuestion } from "./types";

/**
 * ★ practice (文の組み立て): fixed text around four blanks; the options are the pieces and the
 * answer is the piece at ★ (the third blank). Each has one valid order, or the same ★ piece in every order.
 */
export const STAR: JlptQuestion[] = [
  // ── N5 ──
  { id: "st-n5-01", level: 5, prompt: "これは ＿＿ ＿＿ ＿★＿ ＿＿ です。", options: ["本", "かりた", "先生", "に"], answer: 1, vi: "Câu đúng: これは 先生 に かりた 本 です. Vị trí ★ là かりた. Đây là sách mượn của thầy." },
  { id: "st-n5-02", level: 5, prompt: "わたしは まいあさ 七時に ＿＿ ＿＿ ＿★＿ ＿＿ 行きます。", options: ["うちを", "出て", "がっこう", "へ"], answer: 2, vi: "Câu đúng: まいあさ七時に うちを 出て がっこう へ 行きます. Vị trí ★ là がっこう. Mỗi sáng 7 giờ ra khỏi nhà đi tới trường." },
  { id: "st-n5-03", level: 5, prompt: "つくえの ＿＿ ＿＿ ＿★＿ ＿＿ あります。", options: ["ペンが", "上", "に", "あかい"], answer: 3, vi: "Câu đúng: つくえの 上 に あかい ペンが あります. Vị trí ★ là あかい." },
  { id: "st-n5-04", level: 5, prompt: "わたしは ＿＿ ＿＿ ＿★＿ ＿＿ が すきです。", options: ["の", "見る", "ともだちと", "えいがを"], answer: 1, vi: "Câu đúng: ともだちと えいがを 見る の が すきです (đổi chỗ ともだちと/えいがを thì ★ vẫn là 見る)." },
  { id: "st-n5-05", level: 5, prompt: "これは ＿＿ ＿＿ ＿★＿ ＿＿ です。", options: ["とった", "あに", "しゃしん", "が"], answer: 0, vi: "Câu đúng: これは あに が とった しゃしん です. Vị trí ★ là とった. Đây là ảnh anh trai chụp." },
  { id: "st-n5-06", level: 5, prompt: "あそこに いる ＿＿ ＿＿ ＿★＿ ＿＿ が 田中さんです。", options: ["人", "きて いる", "あかい", "シャツを"], answer: 1, vi: "Câu đúng: あかい シャツを きている 人 が 田中さんです. Vị trí ★ là きている." },
  { id: "st-n5-07", level: 5, prompt: "わたしの ＿＿ ＿＿ ＿★＿ ＿＿ です。", options: ["こと", "しゅみは", "かく", "えを"], answer: 2, vi: "Câu đúng: わたしの しゅみは えを かく こと です. Vị trí ★ là かく. Sở thích của tôi là vẽ tranh." },
  { id: "st-n5-08", level: 5, prompt: "それは ＿＿ ＿＿ ＿★＿ ＿＿ です。", options: ["から", "てがみ", "ともだち", "もらった"], answer: 3, vi: "Câu đúng: それは ともだち から もらった てがみ です. Vị trí ★ là もらった." },
  // ── N4 ──
  { id: "st-n4-01", level: 4, prompt: "この ＿＿ ＿＿ ＿★＿ ＿＿ ください。", options: ["に", "名前を", "紙", "書いて"], answer: 1, vi: "Câu đúng: この 紙 に 名前を 書いて ください. Vị trí ★ là 名前を." },
  { id: "st-n4-02", level: 4, prompt: "あしたの ＿＿ ＿＿ ＿★＿ ＿＿ 教えて ください。", options: ["を", "会議が", "何時に", "始まるか"], answer: 3, vi: "Câu đúng: あしたの 会議が 何時に 始まるか を 教えてください. Vị trí ★ là 始まるか." },
  { id: "st-n4-03", level: 4, prompt: "雨が ＿＿ ＿＿ ＿★＿ ＿＿ 行きません。", options: ["ので", "どこへも", "いる", "ふって"], answer: 0, vi: "Câu đúng: 雨が ふって いる ので どこへも 行きません. Vị trí ★ là ので." },
  { id: "st-n4-04", level: 4, prompt: "日本語が ＿＿ ＿＿ ＿★＿ ＿＿ 、毎日 練習して います。", options: ["なりたいので", "上手に", "ように", "話せる"], answer: 2, vi: "Câu đúng: 日本語が 上手に 話せる ように なりたいので、毎日練習しています. Vị trí ★ là ように." },
  { id: "st-n4-05", level: 4, prompt: "音楽を ＿＿ ＿＿ ＿★＿ ＿＿ のは よくないですよ。", options: ["する", "勉強", "ながら", "聞き"], answer: 1, vi: "Câu đúng: 音楽を 聞き ながら 勉強 する のはよくないですよ. Vị trí ★ là 勉強." },
  { id: "st-n4-06", level: 4, prompt: "母は わたしに ＿＿ ＿＿ ＿★＿ ＿＿ 言いました。", options: ["と", "寝", "早く", "なさい"], answer: 3, vi: "Câu đúng: 母はわたしに 早く 寝 なさい と 言いました. Vị trí ★ là なさい." },
  { id: "st-n4-07", level: 4, prompt: "この ＿＿ ＿＿ ＿★＿ ＿＿ やすいです。", options: ["書き", "字が", "軽くて", "ペンは"], answer: 1, vi: "Câu đúng: この ペンは 軽くて 字が 書き やすいです. Vị trí ★ là 字が." },
  { id: "st-n4-08", level: 4, prompt: "わたしが ＿＿ ＿＿ ＿★＿ ＿＿ 、もう 電車は 出て いました。", options: ["には", "駅に", "とき", "着いた"], answer: 2, vi: "Câu đúng: わたしが 駅に 着いた とき には、もう電車は出ていました. Vị trí ★ là とき." },
  { id: "st-n4-09", level: 4, prompt: "この 料理は 辛すぎて、＿＿ ＿＿ ＿★＿ ＿＿ 。", options: ["食べられ", "ません", "わたし", "には"], answer: 0, vi: "Câu đúng: この料理は辛すぎて、わたし には 食べられ ません. Vị trí ★ là 食べられ. Món này cay quá, tôi không ăn được." },
  { id: "st-n4-10", level: 4, prompt: "来週の ＿＿ ＿＿ ＿★＿ ＿＿ まだ わかりません。", options: ["どうか", "パーティーに", "行ける", "か"], answer: 3, vi: "Câu đúng: 来週の パーティーに 行ける か どうか まだわかりません. Vị trí ★ là か." },
  { id: "st-n4-11", level: 4, prompt: "わたしは ＿＿ ＿＿ ＿★＿ ＿＿ 思います。", options: ["と", "ふる", "あした", "雨が"], answer: 1, vi: "Câu đúng: わたしは あした 雨が ふる と 思います (đổi chỗ あした/雨が thì ★ vẫn là ふる)." },
  { id: "st-n4-12", level: 4, prompt: "子どもが ＿＿ ＿＿ ＿★＿ ＿＿ に、母は 料理を 作りました。", options: ["まえ", "帰って", "くる", "学校から"], answer: 2, vi: "Câu đúng: 子どもが 学校から 帰って くる まえ に、母は料理を作りました. Vị trí ★ là くる." },
  { id: "st-n4-13", level: 4, prompt: "この 写真を ＿＿ ＿＿ ＿★＿ ＿＿ 思い出します。", options: ["国に いる", "見る", "家族を", "と"], answer: 0, vi: "Câu đúng: この写真を 見る と 国にいる 家族を 思い出します. Vị trí ★ là 国にいる." },
  { id: "st-n4-14", level: 4, prompt: "しゅくだいを ＿＿ ＿＿ ＿★＿ ＿＿ 、先生に しかられました。", options: ["ので", "家に", "わすれて", "しまった"], answer: 3, vi: "Câu đúng: しゅくだいを 家に わすれて しまった ので、先生にしかられました. Vị trí ★ là しまった." },
  { id: "st-n4-15", level: 4, prompt: "ここに ＿＿ ＿＿ ＿★＿ ＿＿ はずです。", options: ["ある", "おいた", "かぎが", "きのう"], answer: 2, vi: "Câu đúng: ここに きのう おいた かぎが ある はずです. Vị trí ★ là かぎが." },
  { id: "st-n4-16", level: 4, prompt: "日曜日は 海へ ＿＿ ＿＿ ＿★＿ ＿＿ に 行く つもりです。", options: ["と", "いっしょに", "友だち", "およぎ"], answer: 1, vi: "Câu đúng: 海へ 友だち と いっしょに およぎ に行くつもりです. Vị trí ★ là いっしょに." },
  // ── N3 ──
  { id: "st-n3-01", level: 3, prompt: "日本に ＿＿ ＿＿ ＿★＿ ＿＿ 日本語が 上手に なった。", options: ["うちに", "住んで", "だんだん", "いる"], answer: 0, vi: "Câu đúng: 日本に 住んで いる うちに だんだん 日本語が上手になった. Vị trí ★ là うちに." },
  { id: "st-n3-02", level: 3, prompt: "彼は 約束の ＿＿ ＿＿ ＿★＿ ＿＿ 来て いなかった。", options: ["まだ", "一時間", "時間を", "過ぎても"], answer: 3, vi: "Câu đúng: 約束の 時間を 一時間 過ぎても まだ 来ていなかった. Vị trí ★ là 過ぎても. Quá giờ hẹn một tiếng mà anh ấy vẫn chưa đến." },
  { id: "st-n3-03", level: 3, prompt: "この 店は 値段が ＿＿ ＿＿ ＿★＿ ＿＿ 多い。", options: ["客が", "わりに", "来る", "高い"], answer: 2, vi: "Câu đúng: 値段が 高い わりに 来る 客が 多い. Vị trí ★ là 来る. Giá cao mà khách đến vẫn đông." },
  { id: "st-n3-04", level: 3, prompt: "弟は 試験に ＿＿ ＿＿ ＿★＿ ＿＿ 遅くまで 勉強して いる。", options: ["合格", "する", "ために", "毎晩"], answer: 2, vi: "Câu đúng: 弟は試験に 合格 する ために 毎晩 遅くまで勉強している. Vị trí ★ là ために." },
  { id: "st-n3-05", level: 3, prompt: "部屋の ＿＿ ＿＿ ＿★＿ ＿＿ 寝て しまった。", options: ["父は", "電気を", "まま", "つけた"], answer: 2, vi: "Câu đúng: 部屋の 電気を つけた まま 父は 寝てしまった. Vị trí ★ là まま." },
  { id: "st-n3-06", level: 3, prompt: "先生に ＿＿ ＿＿ ＿★＿ ＿＿ 、発音が よく なった。", options: ["練習", "言われた", "したら", "とおりに"], answer: 0, vi: "Câu đúng: 先生に 言われた とおりに 練習 したら、発音がよくなった. Vị trí ★ là 練習." },
  { id: "st-n3-07", level: 3, prompt: "妹は ＿＿ ＿＿ ＿★＿ ＿＿ 上手だ。", options: ["年", "の", "わりに", "料理が"], answer: 2, vi: "Câu đúng: 妹は 年 の わりに 料理が 上手だ. Vị trí ★ là わりに. So với tuổi thì em gái nấu ăn giỏi." },
  { id: "st-n3-08", level: 3, prompt: "この ＿＿ ＿＿ ＿★＿ ＿＿ どこにも ない。", options: ["ような 会社が", "働ける", "町には", "若い 人が"], answer: 1, vi: "Câu đúng: この 町には 若い人が 働ける ような会社が どこにもない. Vị trí ★ là 働ける." },
  { id: "st-n3-09", level: 3, prompt: "国へ ＿＿ ＿＿ ＿★＿ ＿＿ 、両親に 電話を した。", options: ["なったので", "帰る", "に", "こと"], answer: 2, vi: "Câu đúng: 国へ 帰る こと に なったので、両親に電話をした. Vị trí ★ là に." },
  { id: "st-n3-10", level: 3, prompt: "この 本は ＿＿ ＿＿ ＿★＿ ＿＿ 書かれて いる。", options: ["わかる ように", "子ども", "も", "に"], answer: 2, vi: "Câu đúng: この本は 子ども に も わかるように 書かれている. Vị trí ★ là も." },
  { id: "st-n3-11", level: 3, prompt: "社長が ＿＿ ＿＿ ＿★＿ ＿＿ 、会議を 始めましょう。", options: ["を", "いらっしゃる", "待って", "の"], answer: 0, vi: "Câu đúng: 社長が いらっしゃる の を 待って、会議を始めましょう. Vị trí ★ là を." },
  { id: "st-n3-12", level: 3, prompt: "彼が ＿＿ ＿＿ ＿★＿ ＿＿ 、みんな 驚いた。", options: ["ニュースに", "会社を", "やめる", "という"], answer: 3, vi: "Câu đúng: 彼が 会社を やめる という ニュースに、みんな驚いた. Vị trí ★ là という." },
  { id: "st-n3-13", level: 3, prompt: "宿題を ＿＿ ＿＿ ＿★＿ ＿＿ 、遊びに 行っては いけません。", options: ["でないと", "全部", "から", "終わらせて"], answer: 2, vi: "Câu đúng: 宿題を 全部 終わらせて から でないと、遊びに行ってはいけません. Vị trí ★ là から." },
  { id: "st-n3-14", level: 3, prompt: "この ゲームは ＿＿ ＿＿ ＿★＿ ＿＿ 人気が ある。", options: ["なく 大人にも", "で", "だけ", "子ども"], answer: 1, vi: "Câu đúng: このゲームは 子ども だけ で なく大人にも 人気がある. Vị trí ★ là で." },
  { id: "st-n3-15", level: 3, prompt: "道が ＿＿ ＿＿ ＿★＿ ＿＿ 遅刻して しまった。", options: ["せいで", "いた", "こんで", "会議に"], answer: 0, vi: "Câu đúng: 道が こんで いた せいで 会議に 遅刻してしまった. Vị trí ★ là せいで." },
  { id: "st-n3-16", level: 3, prompt: "母が ＿＿ ＿＿ ＿★＿ ＿＿ おかげで、家族は みんな 元気だ。", options: ["料理の", "作って", "毎日", "くれる"], answer: 3, vi: "Câu đúng: 母が 毎日 作って くれる 料理の おかげで、家族はみんな元気だ. Vị trí ★ là くれる." },
];
