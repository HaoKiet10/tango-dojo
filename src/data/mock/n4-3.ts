import type { MockPaper } from "./types";

/** N4 · Đề 3. Original questions in the JLPT N4 format (言語知識 + 読解, no listening). Frozen once published. */
export const N4_3: MockPaper = {
  id: "n4-3", level: 4, title: "N4 · Đề 3 · 模擬試験",
  sections: [
    {
      id: "moji", minutes: 25,
      parts: [
        {
          kind: "kanji-reading", instructions: "＿＿の ことばの 読み方として 正しい ものを えらんで ください。",
          questions: [
            { id: "n4-3-01", prompt: "毎朝 ［公園］を 走って います。", options: ["こうえん", "こえん", "こうえい", "ごうえん"], answer: 0, vi: "公園 đọc là こうえん: công viên. 公 = こう (trường âm), 園 = えん." },
            { id: "n4-3-02", prompt: "この ［料理］は 母が 作りました。", options: ["りょり", "りょうり", "りょうし", "りゅうり"], answer: 1, vi: "料理 đọc là りょうり: món ăn, nấu ăn. 料 = りょう (trường âm), 理 = り." },
            { id: "n4-3-03", prompt: "［写真］を 一枚 とって もらえませんか。", options: ["しゃじん", "さしん", "しゃしん", "しゃっしん"], answer: 2, vi: "写真 đọc là しゃしん: ảnh. 真 đọc しん (không có ゛)." },
            { id: "n4-3-04", prompt: "［今朝］は 雨が ふって いました。", options: ["いまあさ", "こんちょう", "きょうあさ", "けさ"], answer: 3, vi: "今朝 có cách đọc đặc biệt けさ: sáng nay." },
            { id: "n4-3-05", prompt: "かぜを ひいて、［熱］が あります。", options: ["ねつ", "あつ", "ねち", "せつ"], answer: 0, vi: "熱 đọc là ねつ: sốt, nhiệt. 熱い đọc あつい (nóng), nhưng một mình 熱 là ねつ." },
            { id: "n4-3-06", prompt: "国の 家族に 荷物を ［送りました］。", options: ["うりました", "おくりました", "かえりました", "とりました"], answer: 1, vi: "送りました đọc là おくりました (送る: gửi). 売る うる là bán." },
            { id: "n4-3-07", prompt: "駅の 前で 友だちと ［別れました］。", options: ["はなれました", "わすれました", "われました", "わかれました"], answer: 3, vi: "別れました đọc là わかれました (別れる: chia tay, chào tạm biệt). 忘れる わすれる là quên." },
          ],
        },
        {
          kind: "hyouki", instructions: "＿＿の ことばを 漢字で 書くと、どれが 正しいですか。",
          questions: [
            { id: "n4-3-08", prompt: "ゆうびんきょくで ［きって］を 三枚 買いました。", options: ["切手", "切物", "刀手", "功手"], answer: 0, vi: "きって viết là 切手: tem thư. 刀 (đao) trông giống bộ trong 切." },
            { id: "n4-3-09", prompt: "［おもい］ 荷物を 一人で 運びました。", options: ["軽い", "主い", "重い", "動い"], answer: 2, vi: "おもい viết là 重い: nặng. 軽い かるい là nhẹ (trái nghĩa); 主 và 動 trông giống 重 nhưng sai." },
            { id: "n4-3-10", prompt: "［ちず］を 見ながら 歩きました。", options: ["池図", "地図", "地国", "他図"], answer: 1, vi: "ちず viết là 地図: bản đồ. 池 (ao) và 他 (khác) trông giống 地; 国 trông giống 図." },
            { id: "n4-3-11", prompt: "わたしの 町は 海に ［ちかい］です。", options: ["返い", "遠い", "追い", "近い"], answer: 3, vi: "ちかい viết là 近い: gần. 遠い とおい là xa; 返, 追 cùng bộ 辶 nhưng sai." },
            { id: "n4-3-12", prompt: "週末は ［えいが］を 見に 行きます。", options: ["英画", "映書", "映画", "央画"], answer: 2, vi: "えいが viết là 映画: phim. 英 (えい) đọc giống nhưng sai chữ; 央 (おう) trông giống 映; 書 trông giống 画." },
          ],
        },
        {
          kind: "bunmyaku", instructions: "（　）に 入る ことばとして いちばん 合う ものを えらんで ください。",
          questions: [
            { id: "n4-3-13", prompt: "かぜを ひいたので、くすりを （　）。", options: ["のみました", "たべました", "かけました", "あびました"], answer: 0, vi: "くすりをのむ: uống thuốc. Tiếng Nhật dùng のむ cho thuốc, kể cả thuốc viên." },
            { id: "n4-3-14", prompt: "この 本は ひらがなで 書いて あるので、子どもでも （　） 読めます。", options: ["ていねいに", "かんたんに", "ねっしんに", "しんせつに"], answer: 1, vi: "かんたんに: dễ dàng. Sách viết bằng hiragana nên trẻ con cũng đọc dễ dàng." },
            { id: "n4-3-15", prompt: "道が （　）いて、車が ぜんぜん 動きません。", options: ["すいて", "まがって", "こんで", "ならんで"], answer: 2, vi: "道がこむ: đường đông, kẹt xe. すく là vắng, ngược nghĩa." },
            { id: "n4-3-16", prompt: "テストの 前に、ならった ことを もう 一度 （　）しました。", options: ["ふくしゅう", "よしゅう", "しゅっせき", "れんらく"], answer: 0, vi: "ふくしゅう (復習): ôn lại bài đã học. よしゅう (予習) là chuẩn bị bài mới trước khi học." },
            { id: "n4-3-17", prompt: "日本の 生活に （　）まで、少し 時間が かかりました。", options: ["おぼえる", "まにあう", "しらべる", "なれる"], answer: 3, vi: "〜になれる: quen với… Mất một thời gian mới quen với cuộc sống ở Nhật." },
            { id: "n4-3-18", prompt: "駅まで 走ったので、電車に （　）。", options: ["おくれました", "さがしました", "まにあいました", "はこびました"], answer: 2, vi: "電車にまにあう: kịp tàu. Đã chạy ra ga nên kịp tàu; おくれる là bị trễ, ngược nghĩa." },
            { id: "n4-3-19", prompt: "毎日 じてんしゃで 会社に （　）います。", options: ["はこんで", "かよって", "まがって", "わたって"], answer: 1, vi: "〜にかよう: đi lại thường xuyên (đi làm, đi học). Hằng ngày đi làm bằng xe đạp." },
            { id: "n4-3-20", prompt: "この 道は 夜に なると くらくて （　）です。", options: ["あまい", "にがい", "からい", "あぶない"], answer: 3, vi: "あぶない: nguy hiểm. Con đường này buổi tối tối và nguy hiểm. あまい, にがい, からい là vị của đồ ăn." },
          ],
        },
        {
          kind: "iikae", instructions: "＿＿の 文と だいたい 同じ 意味の 文を えらんで ください。",
          questions: [
            { id: "n4-3-21", prompt: "［この 店は いつも すいて います］。", options: ["この 店は いつも 人が 少ないです。", "この 店は いつも 人が 多いです。", "この 店は いつも 高いです。", "この 店は いつも しまって います。"], answer: 0, vi: "すいている: vắng = người ít (人が少ない)." },
            { id: "n4-3-22", prompt: "［あの 人は ゆうめいです］。", options: ["あの 人を 知って いる 人は 少ないです。", "あの 人を みんなが 知って います。", "あの 人は いつも いそがしいです。", "あの 人は 何でも 知って います。"], answer: 1, vi: "ゆうめい (有名): nổi tiếng = ai cũng biết người đó (みんなが知っている)." },
            { id: "n4-3-23", prompt: "［友だちの そうじを てつだいました］。", options: ["友だちに そうじを たのみました。", "友だちは 一人で そうじを しました。", "友だちと いっしょに そうじを しました。", "友だちは そうじを しませんでした。"], answer: 2, vi: "てつだう (手伝う): giúp = cùng làm với bạn (いっしょにそうじをした)." },
            { id: "n4-3-24", prompt: "［弟は 父に しかられました］。", options: ["父は 弟に 『よく できたね』と 言いました。", "弟は 父に 『ごめんなさい』と 言いました。", "父は 弟を ほめました。", "父は 弟に 『だめじゃないか』と 言いました。"], answer: 3, vi: "しかられる: bị mắng = bố nói với em 『だめじゃないか』 (Thế là không được đâu!). ほめる là khen, ngược nghĩa." },
          ],
        },
        {
          kind: "youhou", instructions: "つぎの ことばの 使い方として いちばん 正しい 文を えらんで ください。",
          questions: [
            { id: "n4-3-25", prompt: "ひっこす", options: ["先週、駅の 近くの アパートに ひっこしました。", "毎朝 電車で 会社に ひっこします。", "この 箱を あちらの 机に ひっこして ください。", "かばんを 右手から 左手に ひっこしました。"], answer: 0, vi: "引っ越す: chuyển nhà. Chuyển đồ vật là 運ぶ, đi làm là 通う." },
            { id: "n4-3-26", prompt: "るす", options: ["この 店は 日曜日が るすです。", "るすな 部屋で 本を 読みました。", "日曜日に 先生の お宅へ 行きましたが、るすでした。", "わたしは あした るすに 行きます。"], answer: 2, vi: "留守 (るす): vắng nhà, không có ai ở nhà. Cửa hàng nghỉ thì dùng 休み." },
            { id: "n4-3-27", prompt: "ちょうど", options: ["ちょうど 雨が ふるでしょう。", "駅に 着いた とき、ちょうど 電車が 来ました。", "この りょうりは ちょうど からいです。", "あした ちょうど 会いましょう。"], answer: 1, vi: "ちょうど: vừa đúng lúc. Vừa tới ga thì tàu đến." },
            { id: "n4-3-28", prompt: "さわぐ", options: ["雨が 一日中 さわいで います。", "この 時計は よく さわぎます。", "わたしは 毎朝 顔を さわぎます。", "図書館で さわがないで ください。"], answer: 3, vi: "騒ぐ (さわぐ): làm ồn, nhốn nháo (người). Mưa, đồng hồ không さわぐ; rửa mặt là 洗う." },
          ],
        },
      ],
    },
    {
      id: "bunpou-dokkai", minutes: 55,
      parts: [
        {
          kind: "grammar-form", instructions: "（　）に 入る ものとして いちばん 正しい ものを えらんで ください。",
          questions: [
            { id: "n4-3-29", prompt: "空が くらく なって きました。雨が ふり（　）です。", options: ["そう", "よう", "らしい", "みたい"], answer: 0, vi: "Vます bỏ ます + そうです: trông như sắp… (dựa vào điều nhìn thấy). ふりそうです: trông như sắp mưa." },
            { id: "n4-3-30", prompt: "これは 母が わたしの たんじょうびに 作って （　） ケーキです。", options: ["あげた", "くれた", "やった", "もらった"], answer: 1, vi: "Mẹ làm bánh cho tôi nhân sinh nhật: 母が（わたしに）作ってくれた. Người khác làm cho mình thì dùng 〜てくれる; あげる là làm cho người khác." },
            { id: "n4-3-31", prompt: "かぎを かけ（　） 出かけて しまいました。", options: ["なくて", "なかったら", "ないで", "ないと"], answer: 2, vi: "Vないで: mà không… Đã ra ngoài mà không khóa cửa." },
            { id: "n4-3-32", prompt: "先生に 作文を 見て （　）。", options: ["くださいました", "さしあげました", "あげました", "いただきました"], answer: 3, vi: "先生に〜ていただく: được thầy cô làm cho (kính ngữ của 〜てもらう). くださいました cần chủ ngữ 先生が." },
            { id: "n4-3-33", prompt: "この 薬は ご飯を 食べた （　） 飲んで ください。", options: ["あとで", "まえに", "ながら", "うちに"], answer: 0, vi: "Vた + あとで: sau khi… Uống thuốc sau khi ăn cơm. まえに đi với thể từ điển (食べる まえに)." },
            { id: "n4-3-34", prompt: "雨が ふって いる （　）、サッカーの 練習は 中止に なりました。", options: ["のに", "ので", "ても", "けど"], answer: 1, vi: "〜ので: vì… Vì trời mưa nên buổi tập bóng đá bị hủy. のに, ても, けど mang nghĩa trái ngược." },
            { id: "n4-3-35", prompt: "もっと 早く 起き（　）、学校に おくれなかったのに。", options: ["ても", "ながら", "たら", "て"], answer: 2, vi: "〜たら、〜のに: giá mà… thì đã… Giá mà dậy sớm hơn thì đã không bị muộn học." },
            { id: "n4-3-36", prompt: "教室で 先生に 名前を （　）、「はい」と 答えました。", options: ["よんで", "よばせて", "よませて", "よばれて"], answer: 3, vi: "Bị động: 先生に名前をよばれて: được thầy gọi tên, nên trả lời「はい」." },
            { id: "n4-3-37", prompt: "電気を つけた （　） ねて しまいました。", options: ["まま", "ながら", "あいだ", "ばかり"], answer: 0, vi: "Vた + まま: để nguyên trạng thái… Đã ngủ quên mà vẫn để đèn sáng." },
            { id: "n4-3-38", prompt: "日本語が 話せる （　）、毎日 練習して います。", options: ["ために", "ように", "のに", "ので"], answer: 1, vi: "Thể khả năng (話せる) + ように: để có thể… ために không đi với thể khả năng (không nói 話せるために)." },
            { id: "n4-3-39", prompt: "この 部屋は 静かで、勉強（　） ちょうど いいです。", options: ["したり", "して", "すると", "するのに"], answer: 3, vi: "Vる + のに + いい: tốt cho việc… Phòng này yên tĩnh, vừa hợp để học." },
            { id: "n4-3-40", prompt: "A「田中さんは 来ますか。」\nB「さっき 電話が ありましたから、もうすぐ 来る （　）ですよ。」", options: ["はず", "つもり", "ため", "まま"], answer: 0, vi: "〜はずです: chắc chắn là… (suy luận có căn cứ). Vừa có điện thoại nên chắc sắp đến. つもり chỉ dự định của chính mình." },
            { id: "n4-3-41", prompt: "子どもの とき、野菜が きらいでしたが、母に 毎日 食べ（　）。", options: ["られました", "させられました", "させました", "ました"], answer: 1, vi: "Thể bắt buộc bị động 〜させられる: bị bắt làm. Bị mẹ bắt ăn rau mỗi ngày." },
          ],
        },
        {
          kind: "star", instructions: "★に 入る ものを えらんで ください。",
          questions: [
            { id: "n4-3-42", prompt: "雨が ふって ＿＿ ＿＿ ＿★＿ ＿＿ 行って ください。", options: ["持って", "いる", "かさを", "ときは"], answer: 2, vi: "Câu đúng: 雨が ふって いる ときは かさを 持って 行って ください. Vị trí ★ là かさを. Khi trời mưa hãy mang ô theo." },
            { id: "n4-3-43", prompt: "母が ＿＿ ＿＿ ＿★＿ ＿＿ おいしかったです。", options: ["とても", "ケーキは", "作って", "くれた"], answer: 1, vi: "Câu đúng: 母が 作って くれた ケーキは とても おいしかったです. Vị trí ★ là ケーキは. Cái bánh mẹ làm cho rất ngon." },
            { id: "n4-3-44", prompt: "マイクを 使う ときは、＿＿ ＿＿ ＿★＿ ＿＿ ください。", options: ["から", "話して", "この ボタンを", "おして"], answer: 0, vi: "Câu đúng: マイクを使うときは、この ボタンを おして から 話して ください. Vị trí ★ là から. Khi dùng micro, hãy bấm nút này rồi mới nói." },
            { id: "n4-3-45", prompt: "姉は ＿＿ ＿＿ ＿★＿ ＿＿ です。", options: ["上手", "ひく", "ピアノを", "のが"], answer: 3, vi: "Câu đúng: 姉は ピアノを ひく のが 上手 です. Vị trí ★ là のが. Chị tôi chơi piano giỏi." },
          ],
        },
        {
          kind: "bunshou", instructions: "文章を 読んで、（１）〜（４）に 入る ものを えらんで ください。",
          passages: [
            {
              id: "n4-3-p1",
              text: "雨の 日の 楽しみ\n　　　　　　　　　リン\n　わたしは 雨の 日が あまり 好きでは ありませんでした。外で 遊べないし、くつも ぬれて しまうからです。\n　（１）、去年の 夏から 雨の 日が 少し 好きに なりました。友だちに 近くの カフェを 教えて （２） からです。その カフェは 雨の 日だけ コーヒーが 百円 安く なります。\n　雨の 日は お客さんが 少ないので、静かに 本が 読めます。まどから 雨を 見ながら 本を 読んで いると、時間が たつのを わすれて （３）。\n　今では、天気予報で 雨だと 聞くと、「あしたは あの カフェに 行こう」と （４）。",
              questions: [
                { id: "n4-3-46", prompt: "（１）", options: ["でも", "だから", "それに", "たとえば"], answer: 0, vi: "でも: nhưng. Trước không thích ngày mưa, nhưng từ mùa hè năm ngoái lại hơi thích." },
                { id: "n4-3-47", prompt: "（２）", options: ["あげた", "もらった", "くれた", "やった"], answer: 1, vi: "友だちに教えてもらった: được bạn chỉ cho. Có 友だちに nên dùng 〜てもらう; 〜てくれた cần 友だちが." },
                { id: "n4-3-48", prompt: "（３）", options: ["おきます", "みます", "しまいます", "あります"], answer: 2, vi: "〜てしまいます: lỡ… mất (không cố ý). Đọc sách rồi quên cả thời gian." },
                { id: "n4-3-49", prompt: "（４）", options: ["思うように します", "思って いました", "思う ことが ありません", "思う ように なりました"], answer: 3, vi: "今では + 〜ようになりました: bây giờ đã trở nên… Giờ hễ nghe dự báo mưa là nghĩ「mai đến quán đó thôi」." },
              ],
            },
          ],
        },
        {
          kind: "short", instructions: "つぎの 文章を 読んで、質問に 答えて ください。",
          passages: [
            {
              id: "n4-3-p2",
              text: "アンさんへ\n　来週の 金曜日の 日本語クラブですが、場所が 変わりました。いつもの 二階の 部屋では なく、一階の 食堂で します。時間は 同じです。飲み物は クラブで 用意しますから、持って こないで ください。\n　　　　　　　　　　　　　　　　佐藤",
              questions: [
                { id: "n4-3-50", prompt: "アンさんは 来週の 金曜日、どう しますか。", options: ["二階の 部屋に 飲み物を 持って 行く。", "一階の 食堂に 飲み物を 持って 行く。", "二階の 部屋に 行く。", "一階の 食堂に 行く。"], answer: 3, vi: "Địa điểm đổi sang nhà ăn tầng một (一階の食堂でします), đồ uống câu lạc bộ chuẩn bị nên đừng mang đồ uống theo (持ってこないでください)." },
              ],
            },
            {
              id: "n4-3-p3",
              text: "　最近、自転車で 会社に 通う ように なりました。前は バスを 使って いましたが、朝は いつも こんで いて、立った まま 四十分も 乗らなければ なりませんでした。自転車だと 三十分で 着くし、体にも いいです。ただ、雨の 日は 自転車に 乗れないので、バスで 行きます。",
              questions: [
                { id: "n4-3-51", prompt: "この 人は 雨の 日、どうやって 会社へ 行きますか。", options: ["自転車で 行く。", "バスで 行く。", "歩いて 行く。", "電車で 行く。"], answer: 1, vi: "雨の日は自転車に乗れないので、バスで行きます: ngày mưa không đi xe đạp được nên đi xe buýt." },
              ],
            },
            {
              id: "n4-3-p4",
              text: "学生の みなさんへ\n　来週の 月曜日から 水曜日まで、三階の 教室の エアコンを 新しく します。この 三日間、三階の 授業は 四階の 教室で 行います。四階の 教室は 少し せまいので、いすが 足りない ときは 二階の 事務所に 言って ください。\n　　　　　　　　　　　　　　　　事務所",
              questions: [
                { id: "n4-3-52", prompt: "来週の 火曜日、三階で 授業が ある 学生は どう しますか。", options: ["四階の 教室で 授業を 受ける。", "三階の 教室で 授業を 受ける。", "二階の 事務所で 授業を 受ける。", "授業を 休む。"], answer: 0, vi: "Từ thứ Hai đến thứ Tư, các giờ học ở tầng ba chuyển lên phòng học tầng bốn. Thứ Ba nằm trong khoảng đó." },
              ],
            },
          ],
        },
        {
          kind: "medium", instructions: "つぎの 文章を 読んで、質問に 答えて ください。",
          passages: [
            {
              id: "n4-3-p5",
              text: "祖母の スープ\n　　　　　　　　　チャン・ミン\n　わたしの 祖母は 料理が とても 上手です。子どもの ころ、学校から 帰ると、祖母が いつも 温かい スープを 作って 待って いて くれました。\n　日本に 来てから、祖母の スープが 飲みたく なりましたが、作り方が わかりませんでした。そこで、電話で 祖母に 聞いて みました。祖母は「メモしないで、何度も 作って おぼえなさい」と 言いました。\n　はじめは 何回 作っても 祖母の 味に なりませんでした。でも、十回目に 作った とき、やっと 同じ 味に なりました。とても うれしくて、すぐ 祖母に 電話を かけました。\n　今度 国に 帰ったら、わたしが 祖母に スープを 作って あげたいと 思って います。",
              questions: [
                { id: "n4-3-53", prompt: "この 人は はじめ、何の ために 祖母に 電話を しましたか。", options: ["スープの 作り方を 聞く ため", "国に 帰る ことを 話す ため", "スープが できた ことを 話す ため", "祖母の 体の ことを 聞く ため"], answer: 0, vi: "Đoạn 2: muốn uống súp của bà nhưng không biết cách nấu, nên gọi điện hỏi bà. Cuộc gọi báo đã nấu được là lần sau." },
                { id: "n4-3-54", prompt: "祖母は 何と 言いましたか。", options: ["作り方を メモして おきなさい。", "国に 帰って きなさい。", "何度も 作って おぼえなさい。", "日本の 料理を 作りなさい。"], answer: 2, vi: "Bà nói: đừng ghi chép, hãy nấu nhiều lần mà nhớ (メモしないで、何度も作っておぼえなさい)." },
                { id: "n4-3-55", prompt: "この 人は これから 何を したいですか。", options: ["祖母に スープの 作り方を 教えて もらいたい。", "日本で 料理の 店を 開きたい。", "祖母の スープを 日本の 友だちに 作りたい。", "国で 祖母に スープを 作って あげたい。"], answer: 3, vi: "Câu cuối: lần tới về nước, muốn tự nấu súp cho bà (祖母にスープを作ってあげたい)." },
              ],
            },
          ],
        },
        {
          kind: "info", instructions: "つぎの 案内を 読んで、質問に 答えて ください。",
          passages: [
            {
              id: "n4-3-p6",
              text: "みどり市 スポーツセンター　プール\n\n時間\n　月〜金　10:00〜21:00\n　土・日　9:00〜18:00\n　※ 毎月 第二火曜日は 休みです。\n\n料金（一回）\n　大人　500円\n　中学生・高校生　300円\n　小学生　200円\n　※ 小学生は 大人と いっしょに 来て ください。",
              questions: [
                { id: "n4-3-56", prompt: "大人 一人と 小学生 二人で 一回 プールに 入ります。ぜんぶで いくらですか。", options: ["700円", "900円", "1,000円", "1,200円"], answer: 1, vi: "Người lớn 500円 + học sinh tiểu học 200円 × 2 = 900円." },
                { id: "n4-3-57", prompt: "小学生の ゆうたくんは、土曜日の 午後、小学生の 友だちと 二人だけで プールに 行きたいです。行く ことが できますか。", options: ["できる。", "できない。土曜日は 休みだから。", "できない。小学生は 大人と いっしょに 来なければ ならないから。", "できない。土曜日は 午前だけだから。"], answer: 2, vi: "Học sinh tiểu học phải đi cùng người lớn (小学生は大人といっしょに来てください), nên hai bạn nhỏ đi một mình thì không được. Thứ Bảy vẫn mở tới 18:00." },
              ],
            },
          ],
        },
      ],
    },
  ],
};
