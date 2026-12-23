import type { JlptPassage } from "./types";

/** 文章の文法 practice: a passage with numbered gaps; each time, one gap is asked. */
export const BUNSHOU: JlptPassage[] = [
  // ── N5 ──
  {
    id: "bs-n5-01", level: 5, kind: "bunshou",
    text: "わたしの かぞく\n　　　　　　アン\n　わたしの かぞくは 四人です。父と 母と 妹と わたしです。父は 会社員です。母は （１） 先生です。\n　妹は 十さいです。わたしは 妹と よく いっしょに こうえんへ （２）。\n　日よう日は、かぞく みんなで ばんごはんを （３）。わたしは その 日が いちばん （４）。",
    questions: [
      { id: "bs-n5-01-1", prompt: "（１）", options: ["がっこうの", "がっこうへ", "がっこうで", "がっこうに"], answer: 0, vi: "がっこうの先生: giáo viên của trường. Danh từ bổ nghĩa cho danh từ dùng の." },
      { id: "bs-n5-01-2", prompt: "（２）", options: ["いきません", "いきます", "いきたかったです", "いきませんでした"], answer: 1, vi: "よく … いきます: hay đi (thói quen). Phủ định và quá khứ không hợp với よく ở đây." },
      { id: "bs-n5-01-3", prompt: "（３）", options: ["たべます", "のみます", "よみます", "ききます"], answer: 0, vi: "ばんごはんを たべます: ăn cơm tối." },
      { id: "bs-n5-01-4", prompt: "（４）", options: ["すきな", "すきに", "すきでは ありません", "すきです"], answer: 3, vi: "その日が いちばん すきです: thích ngày đó nhất. すきな phải đi trước danh từ." },
    ],
  },
  {
    id: "bs-n5-02", level: 5, kind: "bunshou",
    text: "日よう日の こと\n　きのうは 日よう日でした。（１） いい 天気でしたから、友だちと 山へ 行きました。山の 上で おべんとうを 食べました。とても （２）。\n　山を おりる とき、雨が ふりました。わたしは かさを もって いませんでした。（３）、ちかくの みせで かさを かいました。\n　つぎは かさを （４） 行きます。",
    questions: [
      { id: "bs-n5-02-1", prompt: "（１）", options: ["とても", "あまり", "ぜんぜん", "もう"], answer: 0, vi: "とても いい天気: thời tiết rất đẹp. あまり, ぜんぜん đi với phủ định." },
      { id: "bs-n5-02-2", prompt: "（２）", options: ["おいしいです", "おいしかったです", "おいしくないです", "おいしく"], answer: 1, vi: "Chuyện hôm qua nên dùng quá khứ: おいしかったです (đã rất ngon)." },
      { id: "bs-n5-02-3", prompt: "（３）", options: ["でも", "それに", "だから", "では"], answer: 2, vi: "だから: vì vậy. Không mang ô nên đã mua ô ở cửa hàng gần đó." },
      { id: "bs-n5-02-4", prompt: "（４）", options: ["もつ", "もった", "もち", "もって"], answer: 3, vi: "Vて + 行きます: mang theo rồi đi. かさを もって 行きます: lần sau sẽ mang ô theo." },
    ],
  },
  {
    id: "bs-n5-03", level: 5, kind: "bunshou",
    text: "ヤンさんへ\n　こんにちは。わたしは いま 日本に います。日本の まいにちは （１）です。\n　毎朝 七時に おきて、九時から 十二時まで 学校で 日本語を べんきょうします。ごごは じゅぎょうが （２）から、ひまです。\n　日本の たべものは みんな おいしいです。（３）、すしが いちばん すきです。\n　ヤンさんも ぜひ 日本へ （４） ください。\n　　　　　　リー",
    questions: [
      { id: "bs-n5-03-1", prompt: "（１）", options: ["たのしく", "たのしい", "たのしくて", "たのしくなくて"], answer: 1, vi: "たのしいです: vui. Cuộc sống bây giờ vui: たのしいです. たのしく, たのしくて, たのしくなくて không đứng ngay trước です." },
      { id: "bs-n5-03-2", prompt: "（２）", options: ["ありません", "あります", "ありました", "あって"], answer: 0, vi: "Buổi chiều không có giờ học nên rảnh: じゅぎょうが ありませんから、ひまです." },
      { id: "bs-n5-03-3", prompt: "（３）", options: ["でも", "だから", "その 中で", "それから"], answer: 2, vi: "その中で: trong số đó. Trong các món Nhật, thích sushi nhất." },
      { id: "bs-n5-03-4", prompt: "（４）", options: ["くる", "き", "こない", "きて"], answer: 3, vi: "Vて + ください: hãy … きてください: hãy đến." },
    ],
  },
  {
    id: "bs-n5-04", level: 5, kind: "bunshou",
    text: "わたしの へや\n　わたしの へやは アパートの 三かいに あります。へやには つくえと ベッドが あります。つくえの 上には パソコンが （１）。\n　まどの ちかくに 小さい テーブルが あります。わたしは そこで よく 本を （２）。\n　へやは あまり （３）が、とても あかるいです。わたしは この へやが （４）。",
    questions: [
      { id: "bs-n5-04-1", prompt: "（１）", options: ["あります", "います", "おきます", "です"], answer: 0, vi: "Đồ vật dùng あります; います dùng cho người, con vật." },
      { id: "bs-n5-04-2", prompt: "（２）", options: ["よんで", "よみます", "よみ", "よまない"], answer: 1, vi: "よく 本を よみます: hay đọc sách ở đó." },
      { id: "bs-n5-04-3", prompt: "（３）", options: ["ひろいです", "しずかです", "ひろくないです", "あかるいです"], answer: 2, vi: "あまり + phủ định: không … lắm. へやは あまり ひろくないですが: phòng không rộng lắm nhưng rất sáng." },
      { id: "bs-n5-04-4", prompt: "（４）", options: ["きらいです", "すきでは ありません", "すきでした", "すきです"], answer: 3, vi: "Phòng sáng sủa, nên tôi thích căn phòng này: すきです (hiện tại)." },
    ],
  },
  {
    id: "bs-n5-05", level: 5, kind: "bunshou",
    text: "わたしの 学校\n　わたしの 学校は 駅（１） 近くに あります。うちから 学校まで バスで 二十分 かかります。\n　クラスには 学生が 十五人 います。先生は とても やさしいです。（２）、じゅぎょうは すこし むずかしいです。\n　きのう、みんなで 日本の うたを うたいました。その うたは みじかいですから、すぐに おぼえ（３）。とても たのしかったです。来週も みんなと うたい（４）。",
    questions: [
      { id: "bs-n5-05-1", prompt: "（１）", options: ["の", "で", "を", "に"], answer: 0, vi: "駅の近く: gần ga. Danh từ + の + 近く." },
      { id: "bs-n5-05-2", prompt: "（２）", options: ["じゃあ", "どうして", "でも", "だから"], answer: 2, vi: "でも: nhưng. Thầy cô hiền, nhưng giờ học hơi khó." },
      { id: "bs-n5-05-3", prompt: "（３）", options: ["ません", "ましょう", "ませんか", "ました"], answer: 3, vi: "おぼえました: đã nhớ được. Bài hát ngắn nên nhớ ngay (chuyện hôm qua)." },
      { id: "bs-n5-05-4", prompt: "（４）", options: ["ました", "たいです", "たかったです", "ませんでした"], answer: 1, vi: "〜たいです: muốn. 来週 (tuần sau) là tương lai nên không dùng quá khứ." },
    ],
  },
  {
    id: "bs-n5-06", level: 5, kind: "bunshou",
    text: "たんじょう日\n　きのうは わたしの たんじょう日でした。友だちが 三人 わたしの うち（１） 来ました。\n　母は 大きい ケーキを つくりました。みんなで ケーキを 食べた（２）、ゲームを しました。とても にぎやかでした。\n　友だちは わたしに プレゼントを （３）。日本の 本です。まだ 読んで いません。とても ゆうめいな 本です（４）、早く 読みたいです。",
    questions: [
      { id: "bs-n5-06-1", prompt: "（１）", options: ["で", "に", "を", "が"], answer: 1, vi: "うちに 来ました: đến nhà. に chỉ nơi đến." },
      { id: "bs-n5-06-2", prompt: "（２）", options: ["ながら", "まで", "あとで", "まえに"], answer: 2, vi: "Vた + あとで: sau khi. まえに và まで đi với thể từ điển, ながら đi với thể ます." },
      { id: "bs-n5-06-3", prompt: "（３）", options: ["あげました", "かえしました", "かりました", "くれました"], answer: 3, vi: "友だちは わたしに … くれました: bạn tặng tôi. あげる dùng khi mình tặng người khác." },
      { id: "bs-n5-06-4", prompt: "（４）", options: ["から", "ね", "が", "か"], answer: 0, vi: "〜から: vì. Sách rất nổi tiếng nên muốn đọc sớm." },
    ],
  },
  // ── N4 ──
  {
    id: "bs-n4-01", level: 4, kind: "bunshou",
    text: "わたしの 町\n　わたしの 町は 海の 近くに あります。夏は 海で 泳ぐ 人が 多くて、とても にぎやかです。（１）、冬は 人が 少なくて、静かに なります。\n　わたしは 冬の 海が 好きです。寒いですが、空気が きれいで、遠くの 山まで よく 見える（２）。\n　週末は 友だちと 海の 近くの 店で 魚料理を 食べます。その 店の 魚は とても 新しくて、おいしい（３）。みなさんも ぜひ わたしの 町へ 遊びに 来て（４）。",
    questions: [
      { id: "bs-n4-01-1", prompt: "（１）", options: ["それから", "でも", "だから", "たとえば"], answer: 1, vi: "でも: nhưng. Mùa hè đông vui, nhưng mùa đông vắng: hai ý trái ngược." },
      { id: "bs-n4-01-2", prompt: "（２）", options: ["からです", "までです", "ことです", "ばかりです"], answer: 0, vi: "〜からです: là vì… (giải thích lý do thích biển mùa đông)." },
      { id: "bs-n4-01-3", prompt: "（３）", options: ["でした", "でしょうか", "です", "ません"], answer: 2, vi: "Cả đoạn kể thói quen ở hiện tại nên dùng です. おいしいません là sai ngữ pháp." },
      { id: "bs-n4-01-4", prompt: "（４）", options: ["いけません", "しまいます", "みます", "ください"], answer: 3, vi: "〜てください: hãy… Lời mời người đọc đến chơi." },
    ],
  },
  {
    id: "bs-n4-02", level: 4, kind: "bunshou",
    text: "はじめての アルバイト\n　わたしは 先月から コンビニで アルバイトを して います。はじめは レジの 使い方が わからなくて、こまりました。（１）、店長が ていねいに 教えて くれたので、すぐに できる（２）。\n　アルバイトは 大変ですが、いろいろな 人と 話せるので 楽しいです。お金を ためて、夏休みに 国へ 帰る（３）です。それまで がんばって 働き（４）。",
    questions: [
      { id: "bs-n4-02-1", prompt: "（１）", options: ["それに", "それとも", "でも", "たとえば"], answer: 2, vi: "でも: nhưng. Lúc đầu gặp khó, nhưng nhờ quản lý dạy nên làm được." },
      { id: "bs-n4-02-2", prompt: "（２）", options: ["ように なりました", "ように しました", "そうです", "ところです"], answer: 0, vi: "Vれる + ようになりました: đã trở nên làm được." },
      { id: "bs-n4-02-3", prompt: "（３）", options: ["ほう", "まま", "ばかり", "つもり"], answer: 3, vi: "〜つもりです: định, dự định. Định dành tiền để hè về nước." },
      { id: "bs-n4-02-4", prompt: "（４）", options: ["ました", "たいです", "ません", "ましょうか"], answer: 1, vi: "〜たいです: muốn. Từ giờ đến lúc đó muốn cố gắng làm việc. ました (quá khứ) không hợp với それまで." },
    ],
  },
  {
    id: "bs-n4-03", level: 4, kind: "bunshou",
    text: "雨の 日\n　きのうは 朝から 雨でした。わたしは かさを 持たないで 家を 出て しまいました。駅に 着いた とき、服が ぬれて（１）。\n　会社の 近くの 店で かさを 買おうと 思いましたが、店は まだ 開いて（２）。（３）、会社まで 走って 行きました。\n　これからは、出かける 前に 天気予報を 見る（４）と 思います。",
    questions: [
      { id: "bs-n4-03-1", prompt: "（１）", options: ["いきました", "いました", "みました", "おきました"], answer: 1, vi: "〜ていました: trạng thái lúc đó. Tới ga thì quần áo đã ướt." },
      { id: "bs-n4-03-2", prompt: "（２）", options: ["いました", "ありました", "いませんでした", "ありませんでした"], answer: 2, vi: "開いていませんでした: cửa hàng chưa mở. 開いてありません là sai ngữ pháp." },
      { id: "bs-n4-03-3", prompt: "（３）", options: ["しかたが ないので", "それに", "たとえば", "それとも"], answer: 0, vi: "しかたがないので: không còn cách nào nên… Cửa hàng chưa mở nên đành chạy tới công ty." },
      { id: "bs-n4-03-4", prompt: "（４）", options: ["ことが ある", "ところだ", "ように なろう", "ように しよう"], answer: 3, vi: "〜ようにしよう: sẽ cố gắng (tạo thói quen). Từ nay sẽ xem dự báo thời tiết trước khi ra ngoài." },
    ],
  },
  {
    id: "bs-n4-04", level: 4, kind: "bunshou",
    text: "わたしの 家族\n　わたしの 家族は 四人です。父は 銀行で 働いて います。母は 料理が とても 上手で、毎日 おいしい ごはんを 作って（１）。\n　妹は 高校生です。歌うのが 好きで、将来は 歌手に なりたいと 言って います。妹は わたし（２） ずっと 歌が 上手です。\n　わたしは 今、日本に 住んで いるので、家族に なかなか 会えません。（３）、毎週 日曜日に 電話で 話す（４）。",
    questions: [
      { id: "bs-n4-04-1", prompt: "（１）", options: ["あげます", "もらいます", "くれます", "やります"], answer: 2, vi: "〜てくれます: (người khác) làm cho mình. Mẹ nấu cơm cho (gia đình) tôi." },
      { id: "bs-n4-04-2", prompt: "（２）", options: ["より", "ほど", "まで", "だけ"], answer: 0, vi: "AはBより…: A hơn B. Em gái hát hay hơn tôi nhiều." },
      { id: "bs-n4-04-3", prompt: "（３）", options: ["たとえば", "それで", "ところで", "それとも"], answer: 1, vi: "それで: vì thế. Ít gặp được gia đình nên mỗi Chủ nhật gọi điện." },
      { id: "bs-n4-04-4", prompt: "（４）", options: ["ことが できません", "ところです", "ばかりです", "ことに して います"], answer: 3, vi: "〜ことにしています: tự đặt thói quen. Mỗi Chủ nhật đều gọi điện nói chuyện." },
    ],
  },
  {
    id: "bs-n4-05", level: 4, kind: "bunshou",
    text: "日本の 電車\n　日本の 電車は 時間に 正確です。わたしの 国では、電車が 十分（１） 遅れる ことが よく あります。\n　日本に 来た ばかりの とき、朝の 電車が とても こんで いて、びっくりしました。人が 多すぎて、乗れない（２）でした。\n　でも、今は もう 慣れました。電車の 中で 本を 読んだり、音楽を 聞いたり（３）、時間を 使って います。日本の 電車は 便利（４）、朝は もう 少し すいて いると うれしいです。",
    questions: [
      { id: "bs-n4-05-1", prompt: "（１）", options: ["だけ", "ぐらい", "しか", "より"], answer: 1, vi: "十分ぐらい: khoảng mười phút. Tàu ở nước tôi hay trễ chừng mười phút." },
      { id: "bs-n4-05-2", prompt: "（２）", options: ["より", "まで", "ほど", "ので"], answer: 2, vi: "〜ないほどでした: đến mức không… Đông tới mức không lên được." },
      { id: "bs-n4-05-3", prompt: "（３）", options: ["して", "する", "した", "しない"], answer: 0, vi: "〜たり〜たりして: làm những việc như… rồi (dùng thời gian)." },
      { id: "bs-n4-05-4", prompt: "（４）", options: ["ですから", "ですので", "だったら", "ですが"], answer: 3, vi: "〜ですが: nhưng. Tàu tiện lợi, nhưng buổi sáng vắng hơn chút thì vui hơn." },
    ],
  },
  {
    id: "bs-n4-06", level: 4, kind: "bunshou",
    text: "わたしの しゅみ\n　わたしの しゅみは 写真を とる ことです。去年、父に カメラを 買って（１）。\n　週末に なると、カメラを 持って 公園や 山へ 出かけます。花や 鳥の 写真を とるのが 特に 好きです。きれいな 写真が とれた ときは、とても うれしく（２）。\n　来月、町の 写真コンテストが あります。わたしも 出して みる（３）。賞を もらえる かどうか わかりませんが、いちばん いい 写真を 選んで（４）と 思います。",
    questions: [
      { id: "bs-n4-06-1", prompt: "（１）", options: ["くれました", "あげました", "やりました", "もらいました"], answer: 3, vi: "父に〜てもらいました: được bố mua cho. Với 父に thì dùng もらう; くれる đi với 父が." },
      { id: "bs-n4-06-2", prompt: "（２）", options: ["なります", "します", "あります", "います"], answer: 0, vi: "うれしくなります: trở nên vui, thấy vui." },
      { id: "bs-n4-06-3", prompt: "（３）", options: ["はずです", "つもりです", "そうです", "ところでした"], answer: 1, vi: "〜つもりです: định. Tôi cũng định thử gửi ảnh dự thi." },
      { id: "bs-n4-06-4", prompt: "（４）", options: ["出した", "出さない", "出したい", "出して"], answer: 2, vi: "〜たいと思います: muốn. Muốn chọn tấm ảnh đẹp nhất để gửi." },
    ],
  },
  {
    id: "bs-n4-07", level: 4, kind: "bunshou",
    text: "新しい 図書館\n　わたしの うちの 近くに、新しい 図書館が できました。前の 図書館は 古くて 暗かったですが、新しい 図書館は 明るくて、とても 使い（１）です。\n　この 図書館では、一人 十冊（２） 本を 借りる ことが できます。借りた 本は、二週間 以内に 返さなければ （３）。\n　先週、わたしは 料理の 本を 借りました。その 本を 見（４） ケーキを 作って みたら、とても おいしく できました。",
    questions: [
      { id: "bs-n4-07-1", prompt: "（１）", options: ["やすい", "たい", "すぎ", "にくい"], answer: 0, vi: "使いやすい: dễ dùng. Thư viện mới sáng sủa, là điều tốt." },
      { id: "bs-n4-07-2", prompt: "（２）", options: ["より", "まで", "しか", "までに"], answer: 1, vi: "十冊まで: tối đa 10 cuốn. までに là hạn chót về thời gian; しか phải đi với phủ định." },
      { id: "bs-n4-07-3", prompt: "（３）", options: ["ありません", "できません", "いけます", "なりません"], answer: 3, vi: "〜なければ なりません: phải." },
      { id: "bs-n4-07-4", prompt: "（４）", options: ["たがって", "たり", "ながら", "すぎて"], answer: 2, vi: "Vます + ながら: vừa… vừa… Vừa xem sách vừa làm bánh." },
    ],
  },
  {
    id: "bs-n4-08", level: 4, kind: "bunshou",
    text: "なくした さいふ\n　きのう、電車に さいふを 忘れて しまいました。家に 帰って（１）、さいふが ない ことに 気が つきました。\n　すぐに 駅に 電話を しました。駅の 人は「しらべますから、少し お待ち（２）」と 言いました。三十分 後に、「さいふが 見つかりました」（３） 電話が ありました。\n　本当に うれしかったです。これからは、電車を 降りる 前に、忘れ物が ない（４） 見る ように します。",
    questions: [
      { id: "bs-n4-08-1", prompt: "（１）", options: ["ので", "まで", "から", "しか"], answer: 2, vi: "Vて + から: sau khi. Về đến nhà rồi mới nhận ra." },
      { id: "bs-n4-08-2", prompt: "（２）", options: ["します", "いたします", "しましょう", "ください"], answer: 3, vi: "お + Vます + ください: xin mời, xin hãy (kính ngữ)." },
      { id: "bs-n4-08-3", prompt: "（３）", options: ["ように", "という", "ばかり", "とおり"], answer: 1, vi: "「…」という 電話: cuộc gọi nói rằng… という nối nội dung với danh từ." },
      { id: "bs-n4-08-4", prompt: "（４）", options: ["かどうか", "ために", "のに", "ところ"], answer: 0, vi: "〜か どうか: có… hay không. Kiểm tra xem có quên đồ không." },
    ],
  },
  {
    id: "bs-n4-09", level: 4, kind: "bunshou",
    text: "弟と 野菜\n　わたしの 弟は 十歳です。サッカーが 好きで、学校が 終わる（１）、すぐに 友だちと 公園へ 行きます。そして、暗く なる（２） 遊んで います。\n　弟は 野菜が きらいです。母は 弟に 野菜を （３）と しますが、弟は なかなか 食べません。\n　（４）、先週 テレビで 有名な サッカー選手が「毎日 野菜を たくさん 食べます」と 話して いました。それを 見てから、弟は 野菜を 食べる ように なりました。",
    questions: [
      { id: "bs-n4-09-1", prompt: "（１）", options: ["と", "より", "まで", "のに"], answer: 0, vi: "V + と、すぐに: hễ… là. Tan học là đi công viên ngay." },
      { id: "bs-n4-09-2", prompt: "（２）", options: ["しか", "より", "までに", "まで"], answer: 3, vi: "暗くなるまで: cho đến khi trời tối. までに là trước hạn, không đi với hành động kéo dài 遊んでいる." },
      { id: "bs-n4-09-3", prompt: "（３）", options: ["食べよう", "食べられよう", "食べさせよう", "食べたがろう"], answer: 2, vi: "Thể sai khiến + ようとする: cố cho ăn. Mẹ cố cho em ăn rau." },
      { id: "bs-n4-09-4", prompt: "（４）", options: ["それとも", "でも", "だから", "たとえば"], answer: 1, vi: "でも: nhưng. Trước không chịu ăn, nhưng từ tuần trước đã thay đổi." },
    ],
  },
  // ── N3 ──
  {
    id: "bs-n3-01", level: 3, kind: "bunshou",
    text: "家で 働く\n　最近、会社に 行かないで 家で 仕事を する 人が 増えて いる。通勤の 時間が いらない（１）、朝 ゆっくり 準備が できるし、疲れも 少ない。\n　（２）、問題も ある。家に いると、仕事と 生活の 区別が つきにくい。夜 遅くまで パソコンに 向かって しまう 人も 少なく（３）。\n　家で 働く 場合は、仕事を 始める 時間と 終わる 時間を 決めて おく ことが 大切だ（４）。",
    questions: [
      { id: "bs-n3-01-1", prompt: "（１）", options: ["のに", "ので", "までに", "ように"], answer: 1, vi: "〜ので: vì. Không mất thời gian đi làm nên sáng được thong thả." },
      { id: "bs-n3-01-2", prompt: "（２）", options: ["そのうえ", "つまり", "しかし", "たとえば"], answer: 2, vi: "しかし: tuy nhiên. Đoạn trước nói mặt tốt, đoạn này nói vấn đề." },
      { id: "bs-n3-01-3", prompt: "（３）", options: ["ない", "ある", "なる", "する"], answer: 0, vi: "少なくない: không ít. Người ngồi máy tới khuya không ít." },
      { id: "bs-n3-01-4", prompt: "（４）", options: ["と 言えない", "では ない", "に すぎない", "と 言える"], answer: 3, vi: "〜と言える: có thể nói rằng. Kết luận của đoạn." },
    ],
  },
  {
    id: "bs-n3-02", level: 3, kind: "bunshou",
    text: "ごみの 出し方\n　日本では、ごみを 出す とき、燃える ごみと 燃えない ごみを 分けなければ ならない。町（１） 出す 曜日も 決まって いる。\n　日本に 来た ばかりの ころ、わたしは この ルールを よく 知らなかった。（２）、燃えない ごみを 燃える ごみの 日に 出して しまい、近所の 人に 注意された。\n　それ以来、ごみの 出し方を 書いた 紙を 冷蔵庫に はって おく（３）。今では 間違える ことは ほとんど ない。ルールを 守る ことは、町を きれいに する（４） 大切な ことだと 思う。",
    questions: [
      { id: "bs-n3-02-1", prompt: "（１）", options: ["について", "によって", "に対して", "にとって"], answer: 1, vi: "〜によって: tuỳ theo. Ngày đổ rác khác nhau tuỳ khu phố." },
      { id: "bs-n3-02-2", prompt: "（２）", options: ["ところが", "それとも", "そのため", "なお"], answer: 2, vi: "そのため: vì thế. Không biết luật nên đổ nhầm rác." },
      { id: "bs-n3-02-3", prompt: "（３）", options: ["ことに した", "ことに なった", "ばかりだ", "ところだった"], answer: 0, vi: "〜ことにした: đã quyết định (tự mình). Từ đó quyết định dán tờ giấy lên tủ lạnh." },
      { id: "bs-n3-02-4", prompt: "（４）", options: ["ばかりに", "うちに", "かわりに", "ために"], answer: 3, vi: "〜ために: để. Giữ luật là việc quan trọng để thị trấn sạch đẹp." },
    ],
  },
  {
    id: "bs-n3-03", level: 3, kind: "bunshou",
    text: "はじめての 一人旅\n　去年の 秋、わたしは 初めて 一人で 旅行を した。最初は 不安だったが、行って みる（１）、思って いた より ずっと 楽しかった。\n　一人だと、行きたい 所に 自由に 行ける。（２）、地元の 人と 話す 機会も 多い。小さな 食堂で 隣に 座った おばあさんが、おすすめの 店を 教えて くれた（３）。\n　次の 休みにも、また 一人旅を し（４）と 思って いる。",
    questions: [
      { id: "bs-n3-03-1", prompt: "（１）", options: ["のに", "と", "ても", "ながら"], answer: 1, vi: "Vてみると: thử… thì (phát hiện). Đi thử rồi thì vui hơn mình nghĩ." },
      { id: "bs-n3-03-2", prompt: "（２）", options: ["ところが", "それとも", "それに", "つまり"], answer: 2, vi: "それに: hơn nữa. Thêm một điểm tốt của đi một mình." },
      { id: "bs-n3-03-3", prompt: "（３）", options: ["ことに した", "ところだ", "はずだ", "ことも あった"], answer: 3, vi: "〜こともあった: cũng có lần. Kể một ví dụ đã xảy ra." },
      { id: "bs-n3-03-4", prompt: "（４）", options: ["よう", "そう", "らしい", "ながら"], answer: 0, vi: "Vよう + と思っている: định, có ý định. しようと思っている: đang định đi một mình nữa." },
    ],
  },
  {
    id: "bs-n3-04", level: 3, kind: "bunshou",
    text: "健康の ための 習慣\n　健康の ために、わたしは 毎日 一万歩 歩く ことに して いる。最初は 大変だったが、続けて いる（１）、体が 軽く なって きた。\n　忙しい 日は、エレベーター（２） 階段を 使ったり、一つ 前の 駅で 降りて 歩いたり して いる。\n　医者に よると、毎日 少しずつ でも 体を 動かす ことが 大切だ（３）。無理を しないで、長く 続けられる 方法を 見つけた（４） いい だろう。",
    questions: [
      { id: "bs-n3-04-1", prompt: "（１）", options: ["までに", "とたんに", "たびに", "うちに"], answer: 3, vi: "〜ているうちに: trong khi đang… thì dần dần. Tiếp tục đi bộ thì người nhẹ dần." },
      { id: "bs-n3-04-2", prompt: "（２）", options: ["の かわりに", "の ために", "の とおりに", "に よって"], answer: 0, vi: "〜のかわりに: thay vì. Đi cầu thang thay cho thang máy." },
      { id: "bs-n3-04-3", prompt: "（３）", options: ["ことだ", "そうだ", "ものだ", "わけだ"], answer: 1, vi: "〜によると…そうだ: theo… thì nghe nói. Truyền đạt lời bác sĩ." },
      { id: "bs-n3-04-4", prompt: "（４）", options: ["ばかり", "まま", "ほうが", "ところ"], answer: 2, vi: "Vた + ほうがいい: nên. Nên tìm cách có thể duy trì lâu dài." },
    ],
  },
  {
    id: "bs-n3-05", level: 3, kind: "bunshou",
    text: "日本語の 勉強\n　日本語を 勉強し 始めて 三年に なる。最初は ひらがなを 覚える（１） 大変だったが、今では 新聞も 少し 読める ように なった。\n　わたしが 特に 気を つけて いるのは、毎日 日本語に 触れる ことだ。忙しくて 勉強する 時間が ない 日（２）、日本語の ラジオを 聞く ように して いる。\n　来年の 七月には N3を 受ける つもりだ。合格できる（３） わからないが、（４） 頑張りたい。",
    questions: [
      { id: "bs-n3-05-1", prompt: "（１）", options: ["までで", "だけで", "ほどで", "ばかりで"], answer: 1, vi: "〜だけで大変: chỉ riêng… thôi đã vất vả. Chỉ việc nhớ hiragana đã vất vả." },
      { id: "bs-n3-05-2", prompt: "（２）", options: ["しか", "より", "から", "でも"], answer: 3, vi: "N + でも: ngay cả. Ngay cả hôm bận không có thời gian học cũng nghe radio." },
      { id: "bs-n3-05-3", prompt: "（３）", options: ["か どうか", "ように", "ために", "はずが"], answer: 0, vi: "〜かどうかわからない: không biết có… hay không." },
      { id: "bs-n3-05-4", prompt: "（４）", options: ["なかなか", "ちっとも", "できるだけ", "めったに"], answer: 2, vi: "できるだけ: hết sức có thể. なかなか/ちっとも/めったに đi với thể phủ định." },
    ],
  },
  {
    id: "bs-n3-06", level: 3, kind: "bunshou",
    text: "町の お祭り\n　わたしの 町では、毎年 八月に 大きな お祭りが ある。この 祭りは 三百年 以上 前から 続いて いる（１）。\n　祭りの 日には、町じゅうに 屋台が 並び、夜には 花火も 上がる。毎年 たくさんの 観光客が 訪れるので、町は 人で いっぱいに なる。（２）、町に 住む 人が 減って、祭りを 手伝う 若い 人が 少なく なって いる（３）。\n　祭りを これからも 続けて いく ために、わたしも 来年から 準備を 手伝う（４）。",
    questions: [
      { id: "bs-n3-06-1", prompt: "（１）", options: ["はずが ない", "そうだ", "ところだ", "ことに する"], answer: 1, vi: "〜そうだ: nghe nói. Lễ hội được kể là đã có từ hơn 300 năm trước." },
      { id: "bs-n3-06-2", prompt: "（２）", options: ["そこで", "それに", "つまり", "ところが"], answer: 3, vi: "ところが: thế nhưng (trái với điều vừa nói). Đông khách nhưng người địa phương lại giảm." },
      { id: "bs-n3-06-3", prompt: "（３）", options: ["という", "として", "について", "に対して"], answer: 0, vi: "Câu kết thúc bằng という: nghe nói là, người ta bảo là." },
      { id: "bs-n3-06-4", prompt: "（４）", options: ["わけが ない", "ように なる", "ことに した", "ところだ"], answer: 2, vi: "〜ことにした: đã quyết định (tự mình). Tôi quyết định từ năm sau sẽ giúp chuẩn bị." },
    ],
  },
  {
    id: "bs-n3-07", level: 3, kind: "bunshou",
    text: "電車の 中で\n　電車に 乗ると、ほとんどの 人が スマートフォンを 見て いる。わたしも その 一人だったが、先月から 電車の 中では 見ない（１）。\n　最初の 二、三日は、する ことが なくて 落ち着かなかった。（２）、だんだん 窓の 外の 景色を 楽しめる ように なった。毎日 通って いる 道な（３）、知らない 店や 公園が たくさん ある ことに 驚いた。\n　スマートフォンは 確かに 便利だ。だが、ときどき 画面から 目を 離して みる（４） 大切では ないだろうか。",
    questions: [
      { id: "bs-n3-07-1", prompt: "（１）", options: ["はずだった", "ことに した", "ところだった", "ままだった"], answer: 1, vi: "〜ことにした: đã quyết định (tự mình). Quyết định không xem điện thoại trên tàu nữa." },
      { id: "bs-n3-07-2", prompt: "（２）", options: ["それとも", "だから", "しかし", "つまり"], answer: 2, vi: "しかし: tuy nhiên. Lúc đầu bứt rứt, nhưng dần thấy vui." },
      { id: "bs-n3-07-3", prompt: "（３）", options: ["のか", "のは", "ので", "のに"], answer: 3, vi: "道なのに: dù là con đường đi hằng ngày mà vẫn có nhiều nơi không biết." },
      { id: "bs-n3-07-4", prompt: "（４）", options: ["ことも", "わけも", "ものも", "はずも"], answer: 0, vi: "V + こと: biến động từ thành danh từ, \"việc rời mắt khỏi màn hình cũng quan trọng\"." },
    ],
  },
  {
    id: "bs-n3-08", level: 3, kind: "bunshou",
    text: "祖母の パソコン\n　わたしの 祖母は 今年で 八十歳に なるが、とても 元気だ。毎朝 六時に 起きて 散歩を し、家の 仕事も ほとんど 一人で して いる。\n　去年、祖母は パソコン教室に 通い始めた。家族は みんな「今から 習うのは 難しい（１）」と 心配した。（２）祖母は あきらめず、今では 遠くに 住む 孫に メールを 送れる ほどに なった。\n　新しい ことを 始める（３）、遅すぎると いう ことは ないと 祖母は 言う。祖母を 見て いると、わたしも がんばら（４）と いう 気持ちに なる。",
    questions: [
      { id: "bs-n3-08-1", prompt: "（１）", options: ["ことに しよう", "のでは ないか", "ように なった", "ところだった"], answer: 1, vi: "〜のではないか: chẳng phải là… sao, e là… Cả nhà lo là khó." },
      { id: "bs-n3-08-2", prompt: "（２）", options: ["そこで", "それで", "それでも", "そのうえ"], answer: 2, vi: "それでも: dù vậy. Dù cả nhà lo, bà vẫn không bỏ cuộc." },
      { id: "bs-n3-08-3", prompt: "（３）", options: ["のに", "ほど", "まま", "ので"], answer: 0, vi: "V + のに: để làm việc gì đó, đối với việc… (chỉ mục đích). Để bắt đầu điều mới thì không bao giờ là quá muộn." },
      { id: "bs-n3-08-4", prompt: "（４）", options: ["ずに", "なくても", "ないで", "なければ"], answer: 3, vi: "〜なければ (ならない): phải. がんばらなければという 気持ち: cảm giác mình phải cố gắng." },
    ],
  },
  {
    id: "bs-n3-09", level: 3, kind: "bunshou",
    text: "傘の 忘れ物\n　日本の 駅には、毎日 たくさんの 忘れ物が 届く。ある 駅の 人の 話に よると、雨の 日は 特に 傘が 多い（１）。\n　どうして 傘は 忘れられやすい（２）。雨が やむと、傘は もう 必要 なくなるからだ。（３）、最近は 安い 傘が どこでも 買えるので、なくしても 探さない 人が 多いと いう。\n　しかし、まだ 使える 物が 捨てられて しまうのは もったいない。傘を 買う ときは、値段（４）、長く 使えるか どうかも 考えて 選びたい。",
    questions: [
      { id: "bs-n3-09-1", prompt: "（１）", options: ["ことだ", "そうだ", "ところだ", "つもりだ"], answer: 1, vi: "〜によると…そうだ: nghe nói, theo như… thì." },
      { id: "bs-n3-09-2", prompt: "（２）", options: ["のだろうか", "にちがいない", "ことに しよう", "はずがない"], answer: 0, vi: "どうして … のだろうか: tại sao lại… nhỉ? Câu sau trả lời bằng からだ." },
      { id: "bs-n3-09-3", prompt: "（３）", options: ["ところが", "それなら", "また", "つまり"], answer: 2, vi: "また: ngoài ra. Nêu thêm một lý do nữa." },
      { id: "bs-n3-09-4", prompt: "（４）", options: ["の おかげで", "に とって", "に したがって", "だけで なく"], answer: 3, vi: "〜だけでなく…も: không chỉ… mà còn. Không chỉ giá mà cả độ bền." },
    ],
  },
];
