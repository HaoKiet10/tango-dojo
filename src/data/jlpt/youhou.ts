import type { JlptQuestion } from "./types";

/** 用法 practice: the word as the prompt; four sentences use it, one correctly. */
export const YOUHOU: JlptQuestion[] = [
  // ── N4 ──
  { id: "yh-n4-01", level: 4, prompt: "こしょう", options: ["パソコンが こしょうして、使えません。", "こしょうに 手紙を 書きました。", "こしょうな 部屋ですね。", "毎朝 こしょうを 走ります。"], answer: 0, vi: "故障 (こしょう): hỏng hóc (máy móc). パソコンが故障する: máy tính bị hỏng." },
  { id: "yh-n4-02", level: 4, prompt: "ねむい", options: ["この 部屋は ねむいです。", "ゆうべ あまり 寝なかったので、とても ねむい。", "ねむい 料理を 食べました。", "電車が ねむくて、すわれませんでした。"], answer: 1, vi: "眠い: buồn ngủ, chỉ dùng cho người. Đêm qua ngủ ít nên rất buồn ngủ." },
  { id: "yh-n4-03", level: 4, prompt: "しんぱい", options: ["この ケーキは しんぱいです。", "しんぱいに 電車に 乗りました。", "母は いつも わたしの 体の ことを しんぱいして います。", "友だちに しんぱいを 書きました。"], answer: 2, vi: "心配する: lo lắng (cho ai/điều gì). Mẹ luôn lo cho sức khoẻ của tôi." },
  { id: "yh-n4-04", level: 4, prompt: "ひきだし", options: ["毎朝 ひきだしを 食べます。", "ひきだしで 駅へ 行きます。", "ひきだしが 降って います。", "書類は つくえの ひきだしに 入れて あります。"], answer: 3, vi: "引き出し: ngăn kéo. Tài liệu đã cất trong ngăn kéo bàn." },
  { id: "yh-n4-05", level: 4, prompt: "にあう", options: ["その ぼうし、あなたに よく にあいますね。", "駅で 友だちに にあいました。", "毎日 にあって 運動します。", "この 答えは 問題に にあいません。"], answer: 0, vi: "似合う: hợp (trang phục với người). Gặp bạn là 会う; đáp án khớp là 合う." },
  { id: "yh-n4-06", level: 4, prompt: "おくれる", options: ["友だちに 本を おくれました。", "寝坊して、会社に おくれました。", "雨が おくれて、晴れました。", "この りんごは おくれて おいしい。"], answer: 1, vi: "遅れる: muộn, trễ. Ngủ quên nên đi làm muộn. Gửi sách là 送る." },
  { id: "yh-n4-07", level: 4, prompt: "ちょうど", options: ["ちょうど 雨が 降るでしょう。", "彼は ちょうど まじめな 人です。", "今 ちょうど 十二時です。", "ちょうど 毎日 来て ください。"], answer: 2, vi: "ちょうど: vừa đúng (giờ, số lượng). Bây giờ là đúng 12 giờ." },
  { id: "yh-n4-08", level: 4, prompt: "さいきん", options: ["さいきん 十年 前に 来ました。", "来年の さいきんに 行きます。", "さいきんな 人ですね。", "さいきん、夜 よく 眠れません。"], answer: 3, vi: "最近: dạo gần đây (quá khứ gần đến nay). Không dùng cho tương lai hay 10 năm trước." },
  { id: "yh-n4-09", level: 4, prompt: "たのしみ", options: ["来週の 旅行が たのしみです。", "この 料理は たのしみな 味です。", "たのしみに 雨が 降りました。", "部屋が たのしみで 広いです。"], answer: 0, vi: "楽しみ: mong chờ (việc sắp tới). Mong chờ chuyến du lịch tuần sau." },
  { id: "yh-n4-10", level: 4, prompt: "すてる", options: ["友だちに 手紙を すてました。", "いらない 紙は ごみばこに すてて ください。", "毎朝 シャワーを すてます。", "駅で 電車を すてました。"], answer: 1, vi: "捨てる: vứt bỏ. Giấy không cần thì vứt vào thùng rác." },
  { id: "yh-n4-11", level: 4, prompt: "よごれる", options: ["時計が よごれて、動きません。", "天気が よごれて きました。", "雨の 中を 歩いて、くつが よごれました。", "試験に よごれました。"], answer: 2, vi: "汚れる: bị bẩn. Đi trong mưa nên giày bẩn. Đồng hồ hỏng là 壊れる." },
  { id: "yh-n4-12", level: 4, prompt: "きびしい", options: ["この ケーキは きびしい 味です。", "きびしい 部屋で 寝ました。", "毎日 きびしく 起きます。", "父は 時間に とても きびしい 人です。"], answer: 3, vi: "厳しい: nghiêm khắc. Bố rất nghiêm khắc về giờ giấc." },
  { id: "yh-n4-13", level: 4, prompt: "てつだう", options: ["母が 料理を するのを てつだいました。", "毎朝 自分の 顔を てつだいます。", "電車に てつだって 帰りました。", "雨が てつだって います。"], answer: 0, vi: "手伝う: giúp (việc của người khác). Giúp mẹ nấu ăn." },
  { id: "yh-n4-14", level: 4, prompt: "るす", options: ["るすな 料理を 食べました。", "友だちの 家に 行きましたが、るすでした。", "毎朝 るすを 飲みます。", "駅まで るすで 行きます。"], answer: 1, vi: "留守: vắng nhà. Đến nhà bạn nhưng bạn đi vắng." },
  { id: "yh-n4-15", level: 4, prompt: "ひえる", options: ["熱が ひえて、元気に なりました。", "お金が ひえて、何も 買えません。", "冷蔵庫で ビールが よく ひえて います。", "かぜを ひえて、学校を 休みました。"], answer: 2, vi: "冷える: lạnh đi, được ướp lạnh. Bia trong tủ lạnh đã lạnh. Hạ sốt là 熱が下がる; bị cảm là かぜをひく, không phải ひえる." },
  { id: "yh-n4-16", level: 4, prompt: "えんりょ", options: ["えんりょな 天気ですね。", "えんりょに 電車が 来ました。", "雨が えんりょして います。", "どうぞ、えんりょしないで たくさん 食べて ください。"], answer: 3, vi: "遠慮する: ngại, khách sáo. Đừng khách sáo, cứ ăn nhiều vào." },
  // ── N3 ──
  { id: "yh-n3-01", level: 3, prompt: "めったに", options: ["兄は めったに 怒らない。", "彼は めったに 来る。", "めったに 毎日 会う。", "昨日 めったに 遅刻した。"], answer: 0, vi: "めったに〜ない: hiếm khi. Luôn đi với thể phủ định: anh trai hiếm khi giận." },
  { id: "yh-n3-02", level: 3, prompt: "むかえる", options: ["友だちに 手紙を むかえた。", "空港へ 友だちを むかえに 行った。", "試験に むかえて 勉強した。", "新しい 服に むかえた。"], answer: 1, vi: "迎える: đón (người). Ra sân bay đón bạn. Hướng tới kỳ thi là 向けて." },
  { id: "yh-n3-03", level: 3, prompt: "ゆずる", options: ["雨が ゆずって きた。", "毎朝 顔を ゆずる。", "電車で お年寄りに 席を ゆずった。", "試験に ゆずって 合格した。"], answer: 2, vi: "譲る: nhường. Nhường ghế cho người già trên tàu." },
  { id: "yh-n3-04", level: 3, prompt: "まとめる", options: ["友だちと 駅で まとめた。", "熱が まとめて 下がった。", "毎朝 顔を まとめる。", "会議の 内容を レポートに まとめた。"], answer: 3, vi: "まとめる: tóm tắt, gom lại. Tóm tắt nội dung cuộc họp thành báo cáo." },
  { id: "yh-n3-05", level: 3, prompt: "さっぱり", options: ["シャワーを 浴びて、さっぱりした。", "彼は さっぱり 毎日 来る。", "さっぱり 雨が 強く なった。", "この 本は さっぱり 高い。"], answer: 0, vi: "さっぱりする: thấy sảng khoái, sạch sẽ. Tắm xong thấy sảng khoái." },
  { id: "yh-n3-06", level: 3, prompt: "くわしい", options: ["この 部屋は くわしくて 暗い。", "彼は 日本の 歴史に くわしい。", "くわしい 雨が 降って いる。", "毎朝 くわしく 起きる。"], answer: 1, vi: "〜にくわしい: am hiểu, rành về. Anh ấy rành lịch sử Nhật." },
  { id: "yh-n3-07", level: 3, prompt: "ちっとも", options: ["ちっとも 雨が 降った。", "彼は ちっとも 来る。", "この 映画は ちっとも おもしろくない。", "ちっとも 毎日 勉強して いる。"], answer: 2, vi: "ちっとも〜ない: chẳng… chút nào. Luôn đi với phủ định." },
  { id: "yh-n3-08", level: 3, prompt: "うっかり", options: ["うっかり 毎日 運動して いる。", "うっかり 準備して、試験に 合格した。", "この スープは うっかり おいしい。", "うっかり 傘を 電車に 忘れて しまった。"], answer: 3, vi: "うっかり: lơ đễnh, sơ ý (dẫn đến lỗi). Sơ ý để quên ô trên tàu." },
  { id: "yh-n3-09", level: 3, prompt: "からかう", options: ["弟を からかったら、怒られた。", "からかった 料理を 食べた。", "雨が からかって いる。", "駅で 電車を からかった。"], answer: 0, vi: "からかう: trêu chọc (người). Trêu em trai thì bị giận." },
  { id: "yh-n3-10", level: 3, prompt: "はずす", options: ["雨が はずして 晴れた。", "眼鏡を はずして 顔を 洗った。", "友だちに 手紙を はずした。", "毎日 はずして 運動する。"], answer: 1, vi: "外す: tháo ra (kính, đồng hồ…). Tháo kính ra rồi rửa mặt." },
  { id: "yh-n3-11", level: 3, prompt: "にぎやか", options: ["にぎやかな 雨が 降って いる。", "この 料理は にぎやかな 味だ。", "祭りの 日は 町が にぎやかだ。", "彼は にぎやかに 薬を 飲んだ。"], answer: 2, vi: "にぎやか: náo nhiệt, đông vui. Ngày lễ hội thị trấn náo nhiệt." },
  { id: "yh-n3-12", level: 3, prompt: "すっかり", options: ["すっかり 雨が 降るかも しれない。", "彼は すっかり 毎日 来る。", "すっかり 少し 待って ください。", "病気は もう すっかり 治った。"], answer: 3, vi: "すっかり: hoàn toàn (đã thay đổi xong). Bệnh đã khỏi hẳn." },
  { id: "yh-n3-13", level: 3, prompt: "とりあえず", options: ["とりあえず ビールを ください。", "とりあえず 十年 前の ことだ。", "とりあえず 来年の 今ごろ 結婚した。", "とりあえず 雨が 降った。"], answer: 0, vi: "とりあえず: trước mắt, tạm thời. Trước tiên cho tôi bia đã." },
  { id: "yh-n3-14", level: 3, prompt: "なかなか", options: ["なかなか 毎朝 走って いる。", "バスが なかなか 来ない。", "昨日 なかなか 雨が やんだ。", "なかなか 十分 待って ください。"], answer: 1, vi: "なかなか〜ない: mãi mà không… Xe buýt mãi không đến." },
  { id: "yh-n3-15", level: 3, prompt: "混乱", options: ["混乱な 料理を 食べた。", "雨が 混乱して いる。", "事故の せいで、駅が 混乱した。", "彼は 混乱に 本を 読む。"], answer: 2, vi: "混乱する: hỗn loạn. Vì tai nạn mà nhà ga hỗn loạn." },
  { id: "yh-n3-16", level: 3, prompt: "迷う", options: ["雨が 迷って 降った。", "料理が 迷って おいしい。", "毎朝 顔を 迷う。", "どちらを 買うか まだ 迷って いる。"], answer: 3, vi: "迷う: phân vân, do dự (hoặc lạc đường). Vẫn đang phân vân mua cái nào." },
];
