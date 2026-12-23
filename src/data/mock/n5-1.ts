import type { MockPaper } from "./types";

/** N5 · Đề 1. Original questions in the JLPT N5 format (言語知識 + 読解, no listening). Frozen once published. */
export const N5_1: MockPaper = {
  id: "n5-1",
  level: 5,
  title: "N5 · Đề 1 · 模擬試験",
  sections: [
    {
      id: "moji",
      minutes: 20,
      parts: [
        {
          kind: "kanji-reading",
          instructions:
            "＿＿の ことばは ひらがなで どう かきますか。いちばん いい ものを えらんで ください。",
          questions: [
            {
              id: "n5-1-01",
              prompt: "なつやすみに ［山］に のぼりました。",
              options: ["さん", "やま", "せん", "やね"],
              answer: 1,
              vi: "山 đọc là やま: núi. さん là âm On (như 富士山), không đọc riêng khi đứng một mình.",
            },
            {
              id: "n5-1-02",
              prompt: "まいあさ ［六時］に おきます。",
              options: ["ろくじ", "ろっじ", "むじ", "ろくし"],
              answer: 0,
              vi: "六時 đọc là ろくじ: 6 giờ.",
            },
            {
              id: "n5-1-03",
              prompt: "この ［店］の ケーキは おいしいです。",
              options: ["いえ", "へや", "みせ", "まち"],
              answer: 2,
              vi: "店 đọc là みせ: cửa hàng, quán.",
            },
            {
              id: "n5-1-04",
              prompt: "［北］の ほうへ あるいて ください。",
              options: ["みなみ", "にし", "ひがし", "きた"],
              answer: 3,
              vi: "北 đọc là きた: phía bắc. 南 みなみ, 西 にし, 東 ひがし.",
            },
            {
              id: "n5-1-05",
              prompt: "［学校］の となりに こうえんが あります。",
              options: ["がこう", "がっこう", "がっこ", "かっこう"],
              answer: 1,
              vi: "学校 đọc là がっこう (có っ nhỏ và trường âm う): trường học.",
            },
            {
              id: "n5-1-06",
              prompt: "［外国］の ともだちに てがみを かきました。",
              options: ["かいこく", "がいごく", "がいこく", "そとくに"],
              answer: 2,
              vi: "外国 đọc là がいこく: nước ngoài.",
            },
            {
              id: "n5-1-07",
              prompt: "ベッドの ［上］で ねこが ねて います。",
              options: ["した", "うえ", "なか", "よこ"],
              answer: 1,
              vi: "上 đọc là うえ: phía trên. 下 した, 中 なか, 横 よこ.",
            },
          ],
        },
        {
          kind: "hyouki",
          instructions: "＿＿の ことばは どう かきますか。いちばん いい ものを えらんで ください。",
          questions: [
            {
              id: "n5-1-08",
              prompt: "よる ［てれび］を みます。",
              options: ["テレビ", "テレピ", "テルビ", "デレビ"],
              answer: 0,
              vi: "てれび viết bằng katakana là テレビ (ビ có hai chấm, không phải ピ).",
            },
            {
              id: "n5-1-09",
              prompt: "［しろい］ くつを かいました。",
              options: ["百い", "自い", "日い", "白い"],
              answer: 3,
              vi: "しろい viết là 白い: màu trắng. 百 là trăm, 自 là tự, 日 là ngày.",
            },
            {
              id: "n5-1-10",
              prompt: "えきの ［まえ］で まって います。",
              options: ["後", "先", "前", "今"],
              answer: 2,
              vi: "まえ viết là 前: phía trước. 後 là sau, 先 là trước (thời gian), 今 là bây giờ.",
            },
            {
              id: "n5-1-11",
              prompt: "きのうから ［みみ］が いたいです。",
              options: ["目", "口", "耳", "手"],
              answer: 2,
              vi: "みみ viết là 耳: tai. 目 め là mắt, 口 くち là miệng, 手 て là tay.",
            },
            {
              id: "n5-1-12",
              prompt: "［らいしゅう］ テストが あります。",
              options: ["米週", "来周", "来過", "来週"],
              answer: 3,
              vi: "らいしゅう viết là 来週: tuần sau. Chú ý 来 (khác 米) và 週 (khác 周, 過).",
            },
          ],
        },
        {
          kind: "bunmyaku",
          instructions: "（　）に なにを いれますか。いちばん いい ものを えらんで ください。",
          questions: [
            {
              id: "n5-1-13",
              prompt: "さむいですから、まどを （　） ください。",
              options: ["あけて", "つけて", "きって", "しめて"],
              answer: 3,
              vi: "まどをしめる: đóng cửa sổ. Trời lạnh nên đóng cửa sổ lại.",
            },
            {
              id: "n5-1-14",
              prompt: "としょかんで ほんを 三（　） かりました。",
              options: ["まい", "さつ", "ほん", "だい"],
              answer: 1,
              vi: "Sách đếm bằng 〜さつ (冊): 三さつ là ba quyển. まい cho vật mỏng, ほん cho vật dài, だい cho máy móc, xe.",
            },
            {
              id: "n5-1-15",
              prompt: "（　）を わすれたので、いま じかんが わかりません。",
              options: ["とけい", "かばん", "めがね", "さいふ"],
              answer: 0,
              vi: "とけい: đồng hồ. Quên đồng hồ nên không biết bây giờ là mấy giờ.",
            },
            {
              id: "n5-1-16",
              prompt: "ねる まえに はを （　）。",
              options: ["あらいます", "みがきます", "あびます", "はきます"],
              answer: 1,
              vi: "はをみがく: đánh răng. あびる dùng cho シャワー, はく cho giày, quần.",
            },
            {
              id: "n5-1-17",
              prompt: "コーヒーに さとうを （　）か。",
              options: ["のみます", "たべます", "はります", "いれます"],
              answer: 3,
              vi: "さとうをいれる: cho đường vào. Bạn có cho đường vào cà phê không?",
            },
            {
              id: "n5-1-18",
              prompt: "へやが （　）ですから、そうじを します。",
              options: ["きれい", "しずか", "ひろい", "きたない"],
              answer: 3,
              vi: "きたない: bẩn. Phòng bẩn nên dọn dẹp.",
            },
          ],
        },
        {
          kind: "iikae",
          instructions:
            "＿＿の ぶんと だいたい おなじ いみの ぶんが あります。いちばん いい ものを えらんで ください。",
          questions: [
            {
              id: "n5-1-19",
              prompt: "［おととい］ デパートへ いきました。",
              options: [
                "ふつか まえに デパートへ いきました。",
                "きのう デパートへ いきました。",
                "あさって デパートへ いきました。",
                "きょう デパートへ いきました。",
              ],
              answer: 0,
              vi: "おととい: hôm kia = ふつかまえ (hai ngày trước).",
            },
            {
              id: "n5-1-20",
              prompt: "［この へやは くらいです］。",
              options: [
                "この へやは ひろくないです。",
                "この へやは しずかです。",
                "この へやは あかるくないです。",
                "この へやは あかるいです。",
              ],
              answer: 2,
              vi: "くらい: tối = あかるくない (không sáng).",
            },
            {
              id: "n5-1-21",
              prompt: "［りょうしんは いなかに すんで います］。",
              options: [
                "そふと そぼは いなかに すんで います。",
                "ちちと ははは いなかに すんで います。",
                "あにと あねは いなかに すんで います。",
                "おじと おばは いなかに すんで います。",
              ],
              answer: 1,
              vi: "りょうしん (両親): bố mẹ = ちちとはは.",
            },
          ],
        },
      ],
    },
    {
      id: "bunpou-dokkai",
      minutes: 40,
      parts: [
        {
          kind: "grammar-form",
          instructions: "（　）に 何を 入れますか。いちばん いい ものを えらんで ください。",
          questions: [
            {
              id: "n5-1-22",
              prompt: "わたしは まいあさ パン（　） たべます。",
              options: ["に", "へ", "を", "で"],
              answer: 2,
              vi: "Tân ngữ của động từ たべる đi với を: パンをたべます.",
            },
            {
              id: "n5-1-23",
              prompt: "ゆうべ ともだち（　） でんわを かけました。",
              options: ["を", "に", "で", "が"],
              answer: 1,
              vi: "でんわをかける: gọi điện cho ai thì người đó đi với に: ともだちにでんわをかけました.",
            },
            {
              id: "n5-1-24",
              prompt: "きのうは さむかったです（　）、きょうは あたたかいです。",
              options: ["から", "と", "も", "が"],
              answer: 3,
              vi: "〜が: nhưng (nối hai ý trái ngược). Hôm qua lạnh nhưng hôm nay ấm.",
            },
            {
              id: "n5-1-25",
              prompt: "A「いっしょに ひるごはんを たべ（　）。」\nB「ええ、たべましょう。」",
              options: ["ました", "ませんか", "ませんでした", "て います"],
              answer: 1,
              vi: "〜ませんか: rủ rê (cùng … nhé?). B trả lời ええ、たべましょう.",
            },
            {
              id: "n5-1-26",
              prompt: "あした えいがを （　）に いきます。",
              options: ["みる", "みて", "みた", "み"],
              answer: 3,
              vi: "Vます bỏ ます + に いきます: đi để làm gì. みます → みに いきます: đi xem phim.",
            },
            {
              id: "n5-1-27",
              prompt: "この かばんは （　） かるいです。",
              options: ["おおきい", "おおきく", "おおきくて", "おおきいで"],
              answer: 2,
              vi: "Nối hai tính từ い: bỏ い thêm くて. おおきくて かるい: to mà nhẹ.",
            },
            {
              id: "n5-1-28",
              prompt: "A「しゅくだいは もう おわりましたか。」\nB「いいえ、（　）です。」",
              options: ["もう", "まだ", "すぐ", "よく"],
              answer: 1,
              vi: "いいえ、まだです: chưa, vẫn chưa xong. Câu hỏi もう…ましたか thì trả lời phủ định bằng まだです.",
            },
            {
              id: "n5-1-29",
              prompt: "きょうは いそがしいので、どこ（　） いきません。",
              options: ["へが", "へを", "へと", "へも"],
              answer: 3,
              vi: "どこへも + phủ định: không đi đâu cả.",
            },
            {
              id: "n5-1-30",
              prompt: "しゅくだいを した （　）、テレビを みます。",
              options: ["あとで", "まえに", "ながら", "ほうが"],
              answer: 0,
              vi: "Vた + あとで: sau khi làm … Làm bài tập xong rồi xem tivi. まえに đi với thể từ điển (する まえに), ながら đi với Vます bỏ ます.",
            },
          ],
        },
        {
          kind: "star",
          instructions: "★に 入る ものは どれですか。いちばん いい ものを えらんで ください。",
          questions: [
            {
              id: "n5-1-31",
              prompt: "きのう ＿＿ ＿＿ ＿★＿ ＿＿ を よみました。",
              options: ["かりた", "ほん", "で", "としょかん"],
              answer: 0,
              vi: "Câu đúng: きのう としょかん で かりた ほん を よみました. Vị trí ★ là かりた. Hôm qua đọc cuốn sách mượn ở thư viện.",
            },
            {
              id: "n5-1-32",
              prompt: "わたしの へやは ＿＿ ＿＿ ＿★＿ ＿＿ です。",
              options: ["右", "いちばん", "の", "二かい"],
              answer: 1,
              vi: "Câu đúng: わたしの へやは 二かい の いちばん 右 です. Vị trí ★ là いちばん. Phòng tôi ở ngoài cùng bên phải tầng hai.",
            },
            {
              id: "n5-1-33",
              prompt: "あねは ＿＿ ＿＿ ＿★＿ ＿＿ います。",
              options: ["で", "おしえて", "ちかくの", "しょうがっこう"],
              answer: 0,
              vi: "Câu đúng: あねは ちかくの しょうがっこう で おしえて います. Vị trí ★ là で. Chị tôi dạy ở trường tiểu học gần đây.",
            },
            {
              id: "n5-1-34",
              prompt: "この ＿＿ ＿＿ ＿★＿ ＿＿ ですか。",
              options: ["いくら", "は", "ぜんぶで", "りんご"],
              answer: 2,
              vi: "Câu đúng: この りんご は ぜんぶで いくら ですか. Vị trí ★ là ぜんぶで. Chỗ táo này tất cả bao nhiêu tiền?",
            },
          ],
        },
        {
          kind: "bunshou",
          instructions:
            "ぶんしょうを 読んで、（１）から（４）に 何を 入れますか。いちばん いい ものを えらんで ください。",
          passages: [
            {
              id: "n5-1-p1",
              text: "すきな りょうり\n　　　　　　　　　マイ\n　わたしは ベトナムから 来ました。日本の りょうりの 中で、てんぷらが いちばん すきです。（１）、つくりかたが わかりません。\n　きのう、ともだちの ゆきさんに つくりかたを （２）。ゆきさんは 「こんどの 日よう日、いっしょに つくりましょう」と 言いました。\n　わたしは 日よう日が とても （３）。てんぷらを つくった あとで、しゃしんを とって、ベトナムの かぞくに （４）。",
              questions: [
                {
                  id: "n5-1-35",
                  prompt: "（１）",
                  options: ["でも", "それから", "だから", "では"],
                  answer: 0,
                  vi: "でも: nhưng. Thích tempura nhất, nhưng không biết cách làm.",
                },
                {
                  id: "n5-1-36",
                  prompt: "（２）",
                  options: ["おしえました", "ききました", "いいました", "かきました"],
                  answer: 1,
                  vi: "つくりかたをききました: đã hỏi cách làm. Mai không biết cách làm nên là người hỏi, không phải người dạy.",
                },
                {
                  id: "n5-1-37",
                  prompt: "（３）",
                  options: [
                    "たのしかったです",
                    "たのしくないです",
                    "たのしみです",
                    "たのしいでした",
                  ],
                  answer: 2,
                  vi: "〜がたのしみです: mong chờ điều sắp tới. Chủ nhật chưa đến nên không dùng thì quá khứ; たのしいでした là sai ngữ pháp.",
                },
                {
                  id: "n5-1-38",
                  prompt: "（４）",
                  options: [
                    "おくりました",
                    "おくって いました",
                    "おくりませんでした",
                    "おくりたいです",
                  ],
                  answer: 3,
                  vi: "おくりたいです: muốn gửi. Làm tempura là việc của Chủ nhật tới, nên gửi ảnh sau đó (〜あとで) cũng là việc tương lai, dùng 〜たい.",
                },
              ],
            },
          ],
        },
        {
          kind: "short",
          instructions: "つぎの ぶんしょうを 読んで、しつもんに こたえて ください。",
          passages: [
            {
              id: "n5-1-p2",
              text: "（がっこうで）\nキムさんへ\n　あしたの じゅぎょうは きょうしつで しません。三かいの コンピューターしつで します。じしょは いりません。ノートと ペンを もって きて ください。\n　　　　　　　　　たなか",
              questions: [
                {
                  id: "n5-1-39",
                  prompt: "キムさんは あした なにを もって いきますか。",
                  options: ["じしょと ノート", "ノートと ペン", "じしょと ペン", "コンピューター"],
                  answer: 1,
                  vi: "じしょはいりません。ノートとペンをもってきてください: không cần từ điển, mang vở và bút.",
                },
              ],
            },
            {
              id: "n5-1-p3",
              text: "　きょうは あさから あめでした。ともだちと こうえんで テニスを する やくそくが ありましたが、やめました。ひるごはんの あと、うちで ともだちと ゲームを しました。ゆうがた、はれたので、いっしょに スーパーへ かいものに 行きました。",
              questions: [
                {
                  id: "n5-1-40",
                  prompt: "きょう、この 人が しなかった ことは どれですか。",
                  options: ["ゲーム", "かいもの", "テニス", "ひるごはん"],
                  answer: 2,
                  vi: "Trời mưa nên hủy hẹn chơi tennis (やめました). Vẫn ăn trưa, chơi game và đi siêu thị.",
                },
              ],
            },
          ],
        },
        {
          kind: "medium",
          instructions: "つぎの ぶんしょうを 読んで、しつもんに こたえて ください。",
          passages: [
            {
              id: "n5-1-p4",
              text: "わたしの アパート\n　　　　　　　　　チャン\n　わたしは 先月から、えきの ちかくの アパートに すんで います。へやは 小さいですが、まどから こうえんが 見えます。\n　アパートの 一かいに パンやが あります。まいあさ、そこで パンを 二つ かって、あさごはんに たべます。とても おいしいです。\n　でも、いやな ことも あります。となりの へやの 人が よる おそくまで おんがくを きくので、うるさいです。こんど、となりの 人に はなしに 行きたいです。",
              questions: [
                {
                  id: "n5-1-41",
                  prompt: "チャンさんは まいあさ なにを しますか。",
                  options: [
                    "こうえんを さんぽします",
                    "パンやで パンを かいます",
                    "えきまで はしります",
                    "おんがくを ききます",
                  ],
                  answer: 1,
                  vi: "まいあさ、そこ(パンや)でパンを二つかって…: mỗi sáng mua hai cái bánh mì ở tiệm bánh tầng một.",
                },
                {
                  id: "n5-1-42",
                  prompt: "チャンさんは なにが いやですか。",
                  options: [
                    "へやが 小さい こと",
                    "まどから こうえんが 見える こと",
                    "となりの 人が よる おそくまで おんがくを きく こと",
                    "パンやが あさ はやくから あいて いる こと",
                  ],
                  answer: 2,
                  vi: "となりのへやの人がよるおそくまでおんがくをきくので、うるさいです: người phòng bên nghe nhạc tới khuya nên ồn.",
                },
              ],
            },
          ],
        },
        {
          kind: "info",
          instructions: "つぎの ページを 見て、しつもんに こたえて ください。",
          passages: [
            {
              id: "n5-1-p5",
              text: "さくらこうえん スポーツセンター\nこんしゅうの よてい\n\n・テニス\n　月よう日 ごぜん\n　水よう日 ごご\n　金よう日 ごぜん\n・ピンポン\n　火よう日 ごご\n　水よう日 ごぜん\n　金よう日 ごご\n・バドミントン\n　火よう日 ごぜん\n　木よう日 ごご\n\nごぜん 9:00〜12:00\nごご 1:00〜5:00\n1かい 300えん",
              questions: [
                {
                  id: "n5-1-43",
                  prompt:
                    "リーさんは 木よう日の ごごだけ ひまです。リーさんが できるのは どれですか。",
                  options: ["テニス", "ピンポン", "バドミントン", "テニスと ピンポン"],
                  answer: 2,
                  vi: "Chiều thứ Năm (木よう日 ごご) chỉ có cầu lông (バドミントン).",
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};
