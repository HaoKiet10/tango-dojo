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
];
