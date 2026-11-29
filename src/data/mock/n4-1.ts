import type { MockPaper } from "./types";

/** N4 · Đề 1. Original questions in the JLPT N4 format (言語知識 + 読解, no listening). Frozen once published. */
export const N4_1: MockPaper = {
  id: "n4-1", level: 4, title: "N4 · Đề 1 · 模擬試験",
  sections: [
    {
      id: "moji", minutes: 25,
      parts: [
        {
          kind: "kanji-reading", instructions: "＿＿の ことばの 読み方として 正しい ものを えらんで ください。",
          questions: [
            { id: "n4-1-01", prompt: "兄は 車の ［工場］で はたらいて います。", options: ["こうしょう", "こうじょう", "ごうじょう", "こうじょ"], answer: 1, vi: "工場 đọc là こうじょう: nhà máy. 工 (CÔNG) = こう, 場 (TRƯỜNG) = じょう." },
            { id: "n4-1-02", prompt: "母は ［料理］が とても 上手です。", options: ["りょうり", "りょり", "りゅうり", "りょうりい"], answer: 0, vi: "料理 đọc là りょうり: món ăn, nấu ăn. 料 đọc りょう (trường âm), 理 đọc り." },
            { id: "n4-1-03", prompt: "あしたは わたしの ［特別］な 日です。", options: ["どくべつ", "とくへつ", "とくべち", "とくべつ"], answer: 3, vi: "特別 đọc là とくべつ: đặc biệt. 特 đọc とく, 別 đọc べつ." },
            { id: "n4-1-04", prompt: "この 町は ［交通］が べんりです。", options: ["こうつう", "こつう", "こうず", "こうとう"], answer: 0, vi: "交通 đọc là こうつう: giao thông. 交 = こう, 通 = つう." },
            { id: "n4-1-05", prompt: "時間が ありませんから、［急いで］ ください。", options: ["およいで", "さわいで", "いそいで", "ぬいで"], answer: 2, vi: "急いで đọc là いそいで (急ぐ: vội, khẩn trương). およいで là bơi, さわいで là làm ồn, ぬいで là cởi." },
            { id: "n4-1-06", prompt: "この 部屋は ちょっと ［暗い］ですね。", options: ["くろい", "くらい", "からい", "かるい"], answer: 1, vi: "暗い đọc là くらい: tối. くろい là màu đen (黒い), からい là cay, かるい là nhẹ." },
            { id: "n4-1-07", prompt: "駅の ［近く］に 銀行が あります。", options: ["ちがく", "きんく", "ちかく", "じかく"], answer: 2, vi: "近く đọc là ちかく: gần, chỗ gần. Âm On きん (Hán Việt CẬN) dùng trong từ ghép như 近所 (きんじょ)." },
          ],
        },
        {
          kind: "hyouki", instructions: "＿＿の ことばを 漢字で 書くと、どれが 正しいですか。",
          questions: [
            { id: "n4-1-08", prompt: "きのう ［しゅくだい］を 家に わすれました。", options: ["宿第", "縮題", "宿題", "宿代"], answer: 2, vi: "しゅくだい = 宿題 (TÚC ĐỀ): bài tập về nhà. 第 (ĐỆ) là thứ tự, 代 (ĐẠI) là tiền/đời." },
            { id: "n4-1-09", prompt: "毎朝 公園で ［うんどう］して います。", options: ["運動", "運働", "連動", "運同"], answer: 0, vi: "うんどう = 運動 (VẬN ĐỘNG). 働 là làm việc, 連 (LIÊN) trông giống 運 nhưng đọc là れん." },
            { id: "n4-1-10", prompt: "今日は 空が とても ［あおい］です。", options: ["晴い", "青い", "清い", "静い"], answer: 1, vi: "あおい = 青い: xanh. 晴, 清, 静 đều có bộ 青 nhưng không đọc là あおい." },
            { id: "n4-1-11", prompt: "駅まで ［あるいて］ 十分ぐらいです。", options: ["走いて", "足いて", "少いて", "歩いて"], answer: 3, vi: "あるいて = 歩いて (歩く: đi bộ). 走る là chạy, 足 là chân." },
            { id: "n4-1-12", prompt: "この ［ちず］を 見て ください。", options: ["地図", "池図", "地区", "他図"], answer: 0, vi: "ちず = 地図 (ĐỊA ĐỒ): bản đồ. 池 (TRÌ) là cái ao, 地区 (ちく) là khu vực." },
          ],
        },
        {
          kind: "bunmyaku", instructions: "（　）に 入る ことばとして いちばん 合う ものを えらんで ください。",
          questions: [
            { id: "n4-1-13", prompt: "寒いので、まどを （　） ください。", options: ["あけて", "しめて", "つけて", "かけて"], answer: 1, vi: "Trời lạnh nên đóng cửa sổ: しめて (閉める). あけて là mở, つけて là bật, かけて là treo/gọi." },
            { id: "n4-1-14", prompt: "先生に しゅくだいを （　）。", options: ["出しました", "入れました", "取りました", "開けました"], answer: 0, vi: "宿題を出す: nộp bài tập. Các động từ còn lại (cho vào, lấy, mở) không đi với 宿題 theo nghĩa này." },
            { id: "n4-1-15", prompt: "この 本は （　）ので、すぐ 読めました。", options: ["むずかしかった", "おもかった", "やさしかった", "ふるかった"], answer: 2, vi: "Sách dễ nên đọc xong ngay: やさしかった. Khó (むずかしい) thì ngược nghĩa; nặng, cũ không liên quan tới việc đọc nhanh." },
            { id: "n4-1-16", prompt: "電車が （　）いて、すわれませんでした。", options: ["すいて", "あいて", "ないて", "こんで"], answer: 3, vi: "Tàu đông (こむ: đông đúc) nên không ngồi được. すいて (vắng) thì ngược nghĩa." },
            { id: "n4-1-17", prompt: "友だちの 誕生日に プレゼントを （　）、とても よろこんで くれました。", options: ["あげたら", "もらったら", "かりたら", "おくれたら"], answer: 0, vi: "Tặng quà cho bạn (あげる) thì bạn vui: よろこんでくれました. もらう là mình nhận, không hợp với くれました." },
            { id: "n4-1-18", prompt: "あしたの 会議の （　）を 教えて ください。", options: ["道具", "時間", "気分", "天気"], answer: 1, vi: "Hỏi giờ họp: 会議の時間. Dụng cụ, tâm trạng, thời tiết của cuộc họp đều không tự nhiên." },
            { id: "n4-1-19", prompt: "道が わからなかったので、交番で （　）。", options: ["言いました", "答えました", "聞きました", "話しました"], answer: 2, vi: "Không biết đường nên hỏi ở đồn cảnh sát: 聞きました (聞く: hỏi). 言う, 話す, 答える không có nghĩa hỏi đường." },
            { id: "n4-1-20", prompt: "この カレーは とても （　）ので、水を たくさん 飲みました。", options: ["からい", "ひくい", "わかい", "せまい"], answer: 0, vi: "からい: cay. Cay quá nên uống nhiều nước. Thấp, trẻ, hẹp không dùng để nói về vị." },
          ],
        },
        {
          kind: "iikae", instructions: "＿＿の 文と だいたい 同じ 意味の 文を えらんで ください。",
          questions: [
            { id: "n4-1-21", prompt: "［この 部屋は きたないです。］", options: ["この 部屋は ひろく ありません。", "この 部屋は あかるいです。", "この 部屋は きれいじゃ ありません。", "この 部屋は しずかです。"], answer: 2, vi: "きたない (bẩn) ≈ きれいじゃない (không sạch)." },
            { id: "n4-1-22", prompt: "［父は いま 出かけて います。］", options: ["父は いま 家に いません。", "父は いま 家に います。", "父は いま ねて います。", "父は いま 帰って きました。"], answer: 0, vi: "出かけている: đang ra ngoài, tức là không có ở nhà (家にいません)." },
            { id: "n4-1-23", prompt: "［あしたは ひまです。］", options: ["あしたは 用事が あります。", "あしたは いそがしく ありません。", "あしたは 天気が いいです。", "あしたは 休みでは ありません。"], answer: 1, vi: "ひま: rảnh ≈ いそがしくない (không bận). Có việc bận (用事がある) là ngược nghĩa." },
            { id: "n4-1-24", prompt: "［レストランは すいて いました。］", options: ["レストランは しまって いました。", "レストランの 料理は おいしかったです。", "レストランには 人が 多かったです。", "レストランには 人が 少なかったです。"], answer: 3, vi: "すいている: vắng ≈ 人が少ない (ít người). 人が多い là đông (こんでいる)." },
          ],
        },
        {
          kind: "youhou", instructions: "つぎの ことばの 使い方として いちばん 正しい 文を えらんで ください。",
          questions: [
            { id: "n4-1-25", prompt: "ねっしん", options: ["今日は ねっしんな 天気ですね。", "弟は ねっしんに ピアノを 練習して います。", "この スープは ねっしんで、飲めません。", "部屋が ねっしんで、よく ねむれませんでした。"], answer: 1, vi: "熱心 (nhiệt tình, chăm chỉ) dùng cho thái độ của người: 熱心に練習する. Thời tiết, súp, phòng nóng thì dùng あつい." },
            { id: "n4-1-26", prompt: "おれる", options: ["コップが おれて しまいました。", "電気が おれて います。", "強い 風で 木の えだが おれました。", "服が おれて しまいました。"], answer: 2, vi: "折れる: gãy (cành cây, xương…). Cốc vỡ là 割れる, quần áo rách là 破れる, đèn tắt là 消える." },
            { id: "n4-1-27", prompt: "たりる", options: ["お金が たりなくて、買えませんでした。", "雨が たりて きました。", "電車に たりて 会社へ 行きます。", "友だちに 本を たりました。"], answer: 0, vi: "足りる: đủ. 足りない: không đủ. Đi tàu là 乗る, mượn sách là 借りる." },
            { id: "n4-1-28", prompt: "ひさしぶり", options: ["ひさしぶりに 毎朝 パンを 食べます。", "ひさしぶりに 三分 待って ください。", "きのう 買った くつを ひさしぶりに はきました。", "ひさしぶりに 国の 友だちに 会いました。"], answer: 3, vi: "久しぶり: lâu rồi mới… Dùng cho việc lâu ngày mới lặp lại. Mỗi sáng, ba phút, giày mua hôm qua đều không phải lâu ngày." },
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
            { id: "n4-1-29", prompt: "雨が ふって いる（　）、かさを 持って いきましょう。", options: ["のに", "ので", "けど", "まで"], answer: 1, vi: "〜ので: vì … nên. Trời mưa nên mang ô. のに/けど là nhưng, ngược ý." },
            { id: "n4-1-30", prompt: "わたしは 日本へ 行った （　）が あります。", options: ["こと", "もの", "ところ", "ほう"], answer: 0, vi: "Vた + ことがある: đã từng làm gì." },
            { id: "n4-1-31", prompt: "健康の ために、毎日 野菜を 食べる （　）に して います。", options: ["もの", "わけ", "ところ", "こと"], answer: 3, vi: "Vる + ことにしている: tự đặt ra thói quen, cố gắng làm đều đặn." },
            { id: "n4-1-32", prompt: "帰る とちゅうで 雨に （　）、服が ぬれて しまいました。", options: ["ふって", "ふらせて", "ふられて", "ふらないで"], answer: 2, vi: "雨に降られる: bị mưa (bị động gây phiền). Bị mưa nên quần áo ướt." },
            { id: "n4-1-33", prompt: "あの 店の ケーキは とても おいし（　）ですね。", options: ["そう", "よう", "らしい", "みたい"], answer: 0, vi: "Aい bỏ い + そう: trông có vẻ… おいしそう: trông ngon. よう/らしい/みたい không gắn trực tiếp vào gốc おいし." },
            { id: "n4-1-34", prompt: "電気を （　） まま、寝て しまいました。", options: ["つける", "つけた", "つけて", "つけない"], answer: 1, vi: "Vた + まま: để nguyên trạng thái. 電気をつけたまま: để nguyên đèn bật." },
            { id: "n4-1-35", prompt: "宿題が 終わ（　）、遊んでも いいですよ。", options: ["るまで", "るのに", "ったのに", "ったら"], answer: 3, vi: "〜たら: khi/nếu xong… thì. Làm xong bài tập thì được đi chơi." },
            { id: "n4-1-36", prompt: "田中さんの かばんが ありません。もう 帰った （　）。", options: ["ようです", "つもりです", "ほうが いいです", "はずが ありません"], answer: 0, vi: "〜ようです: hình như (suy đoán từ dấu hiệu). Không thấy cặp nên đoán đã về. つもり chỉ ý định của chính mình." },
            { id: "n4-1-37", prompt: "この 本を 読ん（　） ことが ありますか。", options: ["で", "だ", "では", "だら"], answer: 1, vi: "読む → 読んだ (thể た) + ことがある: đã từng đọc chưa." },
            { id: "n4-1-38", prompt: "先週 買った ばかりの かさを （　）。", options: ["なくして おきました", "なくして みました", "なくして しまいました", "なくして あります"], answer: 2, vi: "〜てしまう: lỡ làm (đáng tiếc). Lỡ làm mất cái ô vừa mua." },
            { id: "n4-1-39", prompt: "来年、日本の 大学に 留学する （　）です。", options: ["つもり", "ため", "ばかり", "まま"], answer: 0, vi: "Vる + つもりです: định, dự định làm." },
            { id: "n4-1-40", prompt: "弟は わたし（　） 背が 高いです。", options: ["ほど", "まで", "だけ", "より"], answer: 3, vi: "A は B より…: A … hơn B. Em trai cao hơn tôi." },
            { id: "n4-1-41", prompt: "先生、その 荷物、重そうですね。わたしが （　）。", options: ["お持ちに なります", "お持ちします", "持って いらっしゃいます", "お持ちください"], answer: 1, vi: "お + Vます + する: khiêm nhường ngữ, mình làm cho người trên. お持ちします: để em xách giúp." },
          ],
        },
        {
          kind: "star", instructions: "★に 入る ものを えらんで ください。",
          questions: [
            { id: "n4-1-42", prompt: "わたしは 毎晩 ＿＿ ＿＿ ＿★＿ ＿＿ 好きです。", options: ["のが", "本を 読む", "寝る 前に", "ベッドで"], answer: 1, vi: "Câu đúng: 毎晩 寝る前に ベッドで 本を読む のが 好きです. Vị trí ★ là 本を読む. Thích đọc sách trên giường trước khi ngủ." },
            { id: "n4-1-43", prompt: "この ケーキは 母が ＿＿ ＿＿ ＿★＿ ＿＿ 作って くれました。", options: ["ために", "の", "わたしの", "誕生日"], answer: 1, vi: "Câu đúng: 母が わたしの 誕生日 の ために 作ってくれました. Vị trí ★ là の. Mẹ làm cho sinh nhật tôi." },
            { id: "n4-1-44", prompt: "この 町には 子どもが ＿＿ ＿＿ ＿★＿ ＿＿ が ありません。", options: ["公園", "ような", "遊べる", "広い"], answer: 3, vi: "Câu đúng: 子どもが 遊べる ような 広い 公園 がありません. Vị trí ★ là 広い. Không có công viên nào đủ rộng để trẻ con chơi." },
            { id: "n4-1-45", prompt: "きのう ＿＿ ＿＿ ＿★＿ ＿＿ 電車に わすれて しまいました。", options: ["本を", "借りた", "先生", "に"], answer: 1, vi: "Câu đúng: きのう 先生 に 借りた 本を 電車にわすれてしまいました. Vị trí ★ là 借りた. Để quên trên tàu cuốn sách mượn của thầy." },
          ],
        },
        {
          kind: "bunshou", instructions: "文章を 読んで、（１）〜（４）に 入る ものを えらんで ください。",
          passages: [
            {
              id: "n4-1-p1",
              text: "日本の 生活\n　　　　　　　　　リン\n　わたしは 去年の 四月に 日本へ 来ました。来た ばかりの ころは、日本語が あまり わからなくて、こまりました。買い物の とき、店の 人が 何を 言って いるか、わかりませんでした。\n　（１）、毎日 テレビの ニュースを 見て、わからない ことばを ノートに 書く （２）。\n　今は、店の 人とも 話せる （３）。来年は 日本の 大学に 入りたいと 思って います。その ために、もっと 勉強 （４）。",
              questions: [
                { id: "n4-1-46", prompt: "（１）", options: ["それに", "でも", "そこで", "たとえば"], answer: 2, vi: "そこで: vì vậy, thế là (đưa ra cách giải quyết cho khó khăn vừa nói). Không hiểu tiếng Nhật → nên xem tin tức mỗi ngày." },
                { id: "n4-1-47", prompt: "（２）", options: ["ように しました", "ところでした", "そうです", "ことが あります"], answer: 0, vi: "〜ようにしました: đã cố gắng tạo thói quen (do ý chí của mình). ところでした là suýt nữa thì, そうです là nghe nói, ことがあります là có khi/đã từng: đều không hợp." },
                { id: "n4-1-48", prompt: "（３）", options: ["ように しました", "ところです", "ように なりました", "はずです"], answer: 2, vi: "Vれる + ようになりました: đã trở nên có thể. Giờ đã nói chuyện được với người bán hàng." },
                { id: "n4-1-49", prompt: "（４）", options: ["しては いけません", "しなければ なりません", "しなくても いいです", "した ことが あります"], answer: 1, vi: "〜なければなりません: phải làm. Để vào đại học thì phải học nhiều hơn." },
              ],
            },
          ],
        },
        {
          kind: "short", instructions: "つぎの 文章を 読んで、質問に 答えて ください。",
          passages: [
            {
              id: "n4-1-p2",
              text: "田中さんへ\n　きょう、山下さんから 電話が ありました。あしたの 会議は 十時からではなく、十一時からに なったそうです。会議の 前に、資料を 五部 コピーして おいて ください。\n　　　　　　　　　　　　　　　　佐藤",
              questions: [
                { id: "n4-1-50", prompt: "田中さんは あした、会議の 前に 何を しなければ なりませんか。", options: ["山下さんに 電話する。", "十時に 会議室へ 行く。", "資料を コピーする。", "佐藤さんに 資料を わたす。"], answer: 2, vi: "Lời nhắn bảo: 会議の前に、資料を五部コピーしておいてください: trước cuộc họp, photo sẵn 5 bộ tài liệu. Cuộc họp đã dời sang 11 giờ." },
              ],
            },
            {
              id: "n4-1-p3",
              text: "　わたしは 毎朝 七時に 起きて、近くの 公園を 三十分 散歩します。前は バスで 会社へ 行って いましたが、先月から 自転車で 行って います。自転車は バスより 時間が かかりますが、朝の 空気の 中を 走るのは 気持ちが いいです。",
              questions: [
                { id: "n4-1-51", prompt: "この 人は 今、どうやって 会社へ 行って いますか。", options: ["バスで 行って いる。", "自転車で 行って いる。", "歩いて 行って いる。", "電車で 行って いる。"], answer: 1, vi: "先月から自転車で行っています: từ tháng trước đi bằng xe đạp. Xe buýt là cách đi trước kia (前は)." },
              ],
            },
            {
              id: "n4-1-p4",
              text: "さくら図書館からの お知らせ\n　十二月二十八日から 一月三日まで、図書館は 休みです。この 間に 本を 返したい 人は、入り口の 前の 本を 返す ポストに 入れて ください。CDと DVDは ポストに 入れないで、一月四日からは カウンターへ 持って きて ください。",
              questions: [
                { id: "n4-1-52", prompt: "十二月三十日に 図書館の CDを 返したい 人は、どう しますか。", options: ["入り口の 前の ポストに 入れる。", "一月三日に カウンターへ 持って いく。", "一月四日からは カウンターへ 持って いく。", "十二月二十八日までに 図書館へ 行く。"], answer: 2, vi: "CD và DVD không được bỏ vào hòm trả sách; phải mang tới quầy từ ngày 4/1 trở đi. Ngày 30/12 đã là ngày nghỉ rồi." },
              ],
            },
          ],
        },
        {
          kind: "medium", instructions: "つぎの 文章を 読んで、質問に 答えて ください。",
          passages: [
            {
              id: "n4-1-p5",
              text: "わたしの しゅみ\n　　　　　　　　　キム・ミンジュン\n　わたしの しゅみは 料理です。国に いた ときは、母が いつも 料理を 作って くれたので、自分で 作った ことは ほとんど ありませんでした。\n　日本に 来てから、一人で 生活する ように なりました。はじめは 毎日 コンビニで お弁当を 買って いましたが、お金も かかるし、野菜も あまり 食べられなかったので、自分で 作って みる ことに しました。\n　はじめて 作ったのは カレーでした。インターネットで 作り方を 調べて 作りましたが、からすぎて、ぜんぶは 食べられませんでした。でも、何回も 作って いる うちに、だんだん 上手に なりました。\n　今は、週末に 友だちを 家に よんで、いっしょに 料理を 作って 食べるのが 楽しみです。先週は 友だちに 国の 料理を 教えて あげました。みんな「おいしい」と 言って くれて、とても うれしかったです。",
              questions: [
                { id: "n4-1-53", prompt: "この 人は どうして 自分で 料理を 作る ことに しましたか。", options: ["母に 作り方を 教えて もらったから。", "インターネットで おもしろい 作り方を 見たから。", "友だちが 家に 来る ことに なったから。", "お弁当は お金が かかって、野菜も 少ないから。"], answer: 3, vi: "Đoạn 2: mua cơm hộp tốn tiền (お金がたくさんかかる) và ít rau (野菜もあまり食べられませんでした), nên quyết định tự nấu." },
                { id: "n4-1-54", prompt: "はじめて カレーを 作った とき、どうでしたか。", options: ["からすぎて、ぜんぶは 食べられなかった。", "とても おいしく できた。", "作り方が わからなくて、作れなかった。", "友だちが ぜんぶ 食べて くれた。"], answer: 0, vi: "からすぎて、ぜんぶは食べられませんでした: cay quá nên không ăn hết được." },
                { id: "n4-1-55", prompt: "この 人が 今 楽しみに して いる ことは 何ですか。", options: ["国へ 帰って 母の 料理を 食べる こと。", "週末に 友だちと いっしょに 料理を して 食べる こと。", "コンビニで 新しい お弁当を 買う こと。", "インターネットで 料理の 作り方を 調べる こと。"], answer: 1, vi: "今は、週末に友だちを家によんで、いっしょに料理を作って食べるのが楽しみです: giờ niềm vui là cuối tuần mời bạn về cùng nấu và ăn." },
              ],
            },
          ],
        },
        {
          kind: "info", instructions: "つぎの 案内を 読んで、質問に 答えて ください。",
          passages: [
            {
              id: "n4-1-p6",
              text: "みどり市スポーツセンター　四月の 教室\n\n・水泳（子ども）\n　月・水　16:00〜17:00　3,000円\n・水泳（大人）\n　火・木　19:00〜20:30　4,000円\n・テニス\n　土　10:00〜12:00　5,000円\n・ヨガ\n　水・金　10:00〜11:00　3,500円\n（お金は 一か月の ものです）\n\n※ はじめての 人は、教室が はじまる 一週間前までに 受付で 申し込んで ください。\n※ 二つの 教室に 申し込むと、合計から 1,000円 安く なります。",
              questions: [
                { id: "n4-1-56", prompt: "会社員の 山田さんは、月曜日から 金曜日まで 十八時まで 仕事が あります。山田さんが 出られる 教室は どれですか。", options: ["水泳（子ども）と ヨガ", "テニスと ヨガ", "水泳（大人）と テニス", "水泳（子ども）と テニス"], answer: 2, vi: "Ngày thường làm tới 18 giờ, nên chỉ học được buổi tối ngày thường hoặc cuối tuần: bơi người lớn (thứ 3, 5, 19:00) và tennis (thứ 7). Yoga và bơi trẻ em là ban ngày, và bơi trẻ em dành cho trẻ con." },
                { id: "n4-1-57", prompt: "山田さんが その 二つの 教室に 申し込むと、一か月 いくらに なりますか。", options: ["9,000円", "8,000円", "7,000円", "10,000円"], answer: 1, vi: "4,000円 + 5,000円 = 9,000円, đăng ký 2 lớp được giảm 1,000円 → 8,000円." },
              ],
            },
          ],
        },
      ],
    },
  ],
};
