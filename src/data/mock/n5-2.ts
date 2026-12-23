import type { MockPaper } from "./types";

/** N5 · Đề 2. Original questions in the JLPT N5 format (言語知識 + 読解, no listening). Frozen once published. */
export const N5_2: MockPaper = {
  id: "n5-2",
  level: 5,
  title: "N5 · Đề 2 · 模擬試験",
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
              id: "n5-2-01",
              prompt: "あしたは ［水よう日］です。",
              options: ["すいようび", "みずようび", "もくようび", "すいようひ"],
              answer: 0,
              vi: "水よう日 đọc là すいようび: thứ Tư. 木よう日 もくようび là thứ Năm.",
            },
            {
              id: "n5-2-02",
              prompt: "［毎日］ 日本語を べんきょうします。",
              options: ["まいび", "めいにち", "まいにち", "まいひ"],
              answer: 2,
              vi: "毎日 đọc là まいにち: mỗi ngày.",
            },
            {
              id: "n5-2-03",
              prompt: "ぎんこうの ［右］に ゆうびんきょくが あります。",
              options: ["ひだり", "まえ", "うしろ", "みぎ"],
              answer: 3,
              vi: "右 đọc là みぎ: bên phải. 左 ひだり là bên trái.",
            },
            {
              id: "n5-2-04",
              prompt: "この ［魚］は とても おいしいです。",
              options: ["さかな", "にく", "たまご", "やさい"],
              answer: 0,
              vi: "魚 đọc là さかな: cá. 肉 にく là thịt.",
            },
            {
              id: "n5-2-05",
              prompt: "［先週］ ともだちと えいがを 見ました。",
              options: ["せんしゅ", "せんしゅう", "さきしゅう", "ぜんしゅう"],
              answer: 1,
              vi: "先週 đọc là せんしゅう (có trường âm う): tuần trước.",
            },
            {
              id: "n5-2-06",
              prompt: "［午前］ 十時に あいましょう。",
              options: ["ごご", "ごぜん", "ごせん", "ござん"],
              answer: 1,
              vi: "午前 đọc là ごぜん: buổi sáng (trước 12 giờ trưa). 午後 ごご là buổi chiều.",
            },
            {
              id: "n5-2-07",
              prompt: "わたしの かぞくは ［五人］です。",
              options: ["ごじん", "いつにん", "ごにん", "ごひと"],
              answer: 2,
              vi: "五人 đọc là ごにん: năm người. Lưu ý các cách đọc đặc biệt: 一人 ひとり, 二人 ふたり, 四人 よにん.",
            },
          ],
        },
        {
          kind: "hyouki",
          instructions: "＿＿の ことばは どう かきますか。いちばん いい ものを えらんで ください。",
          questions: [
            {
              id: "n5-2-08",
              prompt: "まいあさ ［しゃわー］を あびます。",
              options: ["シャワ", "シャワー", "ジャワー", "シヤワー"],
              answer: 1,
              vi: "しゃわー viết là シャワー: ャ nhỏ và có trường âm ー ở cuối.",
            },
            {
              id: "n5-2-09",
              prompt: "［いぬ］が すきですか。",
              options: ["大", "太", "犬", "天"],
              answer: 2,
              vi: "いぬ viết là 犬: con chó. 大, 太, 天 trông giống nhưng sai.",
            },
            {
              id: "n5-2-10",
              prompt: "よる ははに ［でんわ］を かけます。",
              options: ["電話", "雷話", "電語", "電詁"],
              answer: 0,
              vi: "でんわ viết là 電話: điện thoại. 雷 là sấm; 語 là ngữ (ngôn ngữ).",
            },
            {
              id: "n5-2-11",
              prompt: "［みなみ］の まどから うみが みえます。",
              options: ["面", "商", "西", "南"],
              answer: 3,
              vi: "みなみ viết là 南: phía nam. 西 にし là phía tây; 面 và 商 trông giống 南.",
            },
            {
              id: "n5-2-12",
              prompt: "［あたらしい］ かさを かいました。",
              options: ["親しい", "斤しい", "薪しい", "新しい"],
              answer: 3,
              vi: "あたらしい viết là 新しい: mới. 親 (thân) và 薪 (củi) trông giống 新.",
            },
          ],
        },
        {
          kind: "bunmyaku",
          instructions: "（　）に なにを いれますか。いちばん いい ものを えらんで ください。",
          questions: [
            {
              id: "n5-2-13",
              prompt: "のどが かわきましたから、みずを （　）。",
              options: ["たべました", "あらいました", "のみました", "あびました"],
              answer: 2,
              vi: "みずをのむ: uống nước. Khát nước nên đã uống nước.",
            },
            {
              id: "n5-2-14",
              prompt: "えんぴつを 二（　） かいました。",
              options: ["さつ", "まい", "ほん", "だい"],
              answer: 2,
              vi: "Bút chì là vật dài, đếm bằng 〜ほん (本): 二ほん. さつ cho sách, まい cho vật mỏng, だい cho máy móc.",
            },
            {
              id: "n5-2-15",
              prompt: "あめが ふって いますから、（　）を もって いきます。",
              options: ["かさ", "とけい", "めがね", "くつした"],
              answer: 0,
              vi: "かさ: cái ô. Trời đang mưa nên mang ô đi.",
            },
            {
              id: "n5-2-16",
              prompt: "この へやは （　）ですから、でんきを つけましょう。",
              options: ["あかるい", "くらい", "ひろい", "しずか"],
              answer: 1,
              vi: "くらい: tối. Phòng tối nên bật đèn lên.",
            },
            {
              id: "n5-2-17",
              prompt: "きれいな やまの しゃしんを （　）。",
              options: ["かきました", "とりました", "みがきました", "あらいました"],
              answer: 1,
              vi: "しゃしんをとる: chụp ảnh.",
            },
            {
              id: "n5-2-18",
              prompt: "ギターを （　）のが すきです。",
              options: ["ひく", "ふく", "たたく", "うたう"],
              answer: 0,
              vi: "ギターをひく: chơi (đánh) đàn guitar. ふく dùng cho sáo, kèn; うたう là hát.",
            },
          ],
        },
        {
          kind: "iikae",
          instructions:
            "＿＿の ぶんと だいたい おなじ いみの ぶんが あります。いちばん いい ものを えらんで ください。",
          questions: [
            {
              id: "n5-2-19",
              prompt: "［にもつが かるいです］。",
              options: [
                "にもつは おもくないです。",
                "にもつは おおきいです。",
                "にもつは おもいです。",
                "にもつは ちいさくないです。",
              ],
              answer: 0,
              vi: "かるい: nhẹ = おもくない (không nặng).",
            },
            {
              id: "n5-2-20",
              prompt: "［あしたは やすみです］。",
              options: [
                "あしたは いそがしいです。",
                "あしたは がっこうへ いきます。",
                "あしたは がっこうも しごとも ありません。",
                "あしたは はやく おきます。",
              ],
              answer: 2,
              vi: "やすみ: ngày nghỉ = không phải đi học, không phải đi làm.",
            },
            {
              id: "n5-2-21",
              prompt: "［わたしは さかなが きらいです］。",
              options: [
                "わたしは さかなが すきです。",
                "わたしは さかなを よく たべます。",
                "わたしは さかなを かいます。",
                "わたしは さかなが すきでは ありません。",
              ],
              answer: 3,
              vi: "きらい: ghét, không thích = すきではありません.",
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
              id: "n5-2-22",
              prompt: "わたしは バス（　） がっこうへ いきます。",
              options: ["を", "で", "に", "と"],
              answer: 1,
              vi: "Phương tiện đi lại dùng で: バスでいきます (đi bằng xe buýt).",
            },
            {
              id: "n5-2-23",
              prompt: "つくえの 上に ほん（　） ノートが あります。",
              options: ["や", "を", "で", "へ"],
              answer: 0,
              vi: "〜や〜: … và … (liệt kê vài thứ tiêu biểu). ほんやノート: sách, vở…",
            },
            {
              id: "n5-2-24",
              prompt: "きのう どこ（　） いきましたか。",
              options: ["が", "を", "へ", "の"],
              answer: 2,
              vi: "Chỉ hướng đi dùng へ: どこへいきましたか (đã đi đâu?).",
            },
            {
              id: "n5-2-25",
              prompt: "この りんごは 一つ （　）ですか。",
              options: ["いくら", "いくつ", "なに", "どれ"],
              answer: 0,
              vi: "いくら: bao nhiêu tiền. Một quả táo giá bao nhiêu? いくつ là bao nhiêu cái.",
            },
            {
              id: "n5-2-26",
              prompt: "へやに だれ（　） いません。",
              options: ["も", "が", "を", "で"],
              answer: 0,
              vi: "だれも + phủ định: không có ai cả.",
            },
            {
              id: "n5-2-27",
              prompt: "あさごはんを （　）から、がっこうへ いきます。",
              options: ["たべる", "たべて", "たべた", "たべ"],
              answer: 1,
              vi: "Vて + から: sau khi làm … rồi mới … たべてから: ăn sáng xong rồi đi học.",
            },
            {
              id: "n5-2-28",
              prompt: "あには わたし（　） 三さい 上です。",
              options: ["から", "まで", "より", "ほど"],
              answer: 2,
              vi: "AはBより〜: A … hơn B. Anh tôi hơn tôi ba tuổi.",
            },
            {
              id: "n5-2-29",
              prompt: "しずか（　） へやで べんきょうします。",
              options: ["の", "に", "で", "な"],
              answer: 3,
              vi: "Tính từ な đứng trước danh từ giữ な: しずかなへや (căn phòng yên tĩnh).",
            },
            {
              id: "n5-2-30",
              prompt: "A「あした こうえんへ 行きませんか。」\nB「いいですね。（　）。」",
              options: ["行きましょう", "行きました", "行きません", "行って いました"],
              answer: 0,
              vi: "Đáp lời rủ: いいですね。行きましょう (hay đấy, cùng đi nào).",
            },
          ],
        },
        {
          kind: "star",
          instructions: "★に 入る ものは どれですか。いちばん いい ものを えらんで ください。",
          questions: [
            {
              id: "n5-2-31",
              prompt: "へやの ＿＿ ＿＿ ＿★＿ ＿＿ あります。",
              options: ["ほんが", "上に", "日本語の", "つくえの"],
              answer: 2,
              vi: "Câu đúng: へやの つくえの 上に 日本語の ほんが あります. Vị trí ★ là 日本語の. Trên bàn trong phòng có quyển sách tiếng Nhật.",
            },
            {
              id: "n5-2-32",
              prompt: "わたしは ＿＿ ＿＿ ＿★＿ ＿＿ 行きます。",
              options: ["見に", "あした", "ともだちと", "えいがを"],
              answer: 3,
              vi: "Câu đúng: わたしは あした ともだちと えいがを 見に 行きます. Vị trí ★ là えいがを. Ngày mai tôi đi xem phim với bạn.",
            },
            {
              id: "n5-2-33",
              prompt: "これは わたしが ＿＿ ＿＿ ＿★＿ ＿＿ です。",
              options: ["とけい", "かった", "きのう", "デパートで"],
              answer: 1,
              vi: "Câu đúng: これは わたしが きのう デパートで かった とけい です. Vị trí ★ là かった. Đây là cái đồng hồ hôm qua tôi mua ở cửa hàng bách hóa.",
            },
            {
              id: "n5-2-34",
              prompt: "わたしは あさ ＿＿ ＿＿ ＿★＿ ＿＿ たべます。",
              options: ["あびて", "ごはんを", "シャワーを", "から"],
              answer: 3,
              vi: "Câu đúng: わたしは あさ シャワーを あびて から ごはんを たべます. Vị trí ★ là から. Buổi sáng tôi tắm xong rồi mới ăn cơm.",
            },
          ],
        },
        {
          kind: "bunshou",
          instructions:
            "ぶんしょうを 読んで、（１）から（４）に 何を 入れますか。いちばん いい ものを えらんで ください。",
          passages: [
            {
              id: "n5-2-p1",
              text: "わたしの 一日\n　　　　　　　　　ホア\n　わたしは 毎朝 六時に おきます。（１）、うちで コーヒーを のんで、七時半に うちを 出ます。\n　かいしゃは えきから とおいですから、えきから バス（２） 行きます。かいしゃでは コンピューターで しごとを します。\n　しごとの あと、よく かいしゃの 人と ばんごはんを 食べに 行きます。でも、きのうは つかれて いましたから、（３） うちへ かえりました。そして、はやく （４）。",
              questions: [
                {
                  id: "n5-2-35",
                  prompt: "（１）",
                  options: ["でも", "じゃ", "それから", "だから"],
                  answer: 2,
                  vi: "それから: sau đó. Dậy lúc 6 giờ, sau đó uống cà phê ở nhà.",
                },
                {
                  id: "n5-2-36",
                  prompt: "（２）",
                  options: ["を", "に", "が", "で"],
                  answer: 3,
                  vi: "Phương tiện dùng で: バスで行きます (đi bằng xe buýt).",
                },
                {
                  id: "n5-2-37",
                  prompt: "（３）",
                  options: ["とても", "たくさん", "すぐ", "あまり"],
                  answer: 2,
                  vi: "すぐ: ngay. Hôm qua mệt nên về nhà ngay. あまり đi với phủ định.",
                },
                {
                  id: "n5-2-38",
                  prompt: "（４）",
                  options: ["ねます", "ねて", "ねません", "ねました"],
                  answer: 3,
                  vi: "Chuyện hôm qua nên dùng quá khứ: はやくねました (đã ngủ sớm).",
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
              id: "n5-2-p2",
              text: "リンさんへ\n　あしたの パーティーは 六時からです。でも、わたしは しごとが ありますから、七時ごろ 行きます。さきに はじめて ください。\n　　　　　　　　やまだ",
              questions: [
                {
                  id: "n5-2-39",
                  prompt: "やまださんは あした 何時ごろ パーティーに 行きますか。",
                  options: ["五時ごろ", "六時ごろ", "七時ごろ", "八時ごろ"],
                  answer: 2,
                  vi: "Tiệc bắt đầu 6 giờ nhưng Yamada có việc nên khoảng 7 giờ mới đến (七時ごろ行きます).",
                },
              ],
            },
            {
              id: "n5-2-p3",
              text: "　日よう日に ともだちと うみへ 行きました。うみで およぎたかったですが、水が つめたかったですから、およぎませんでした。ともだちと ボールで あそんで、ひるは さかなの りょうりを 食べました。",
              questions: [
                {
                  id: "n5-2-40",
                  prompt: "この 人は どうして およぎませんでしたか。",
                  options: [
                    "あめが ふったから",
                    "つかれて いたから",
                    "ともだちが いなかったから",
                    "水が つめたかったから",
                  ],
                  answer: 3,
                  vi: "水がつめたかったですから、およぎませんでした: nước lạnh nên không bơi.",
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
              id: "n5-2-p4",
              text: "わたしの すきな みせ\n　　　　　　　　　ロイ\n　大学の ちかくに 小さい 本やが あります。古い 本が たくさん あって、やすいです。わたしは 毎週 金よう日に その みせへ 行きます。\n　みせの おじいさんは とても やさしいです。わたしと いつも ゆっくり 日本語で 話します。\n　わたしは らいげつ 国へ かえります。かえる まえに、おじいさんに てがみを 書きたいです。",
              questions: [
                {
                  id: "n5-2-41",
                  prompt: "ロイさんは いつ 本やへ 行きますか。",
                  options: ["毎日", "毎週 金よう日", "毎週 土よう日", "毎月 一日"],
                  answer: 1,
                  vi: "毎週金よう日にそのみせへ行きます: thứ Sáu hằng tuần đến hiệu sách đó.",
                },
                {
                  id: "n5-2-42",
                  prompt: "ロイさんは 国へ かえる まえに 何を したいですか。",
                  options: [
                    "古い 本を たくさん かいたい",
                    "日本語で 本を 書きたい",
                    "おじいさんと 国へ 行きたい",
                    "おじいさんに てがみを 書きたい",
                  ],
                  answer: 3,
                  vi: "かえるまえに、おじいさんにてがみを書きたいです: trước khi về nước muốn viết thư cho ông chủ tiệm.",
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
              id: "n5-2-p5",
              text: "あおば としょかん\n\nあいて いる 時間\n　火よう日〜金よう日　9:00〜19:00\n　土よう日・日よう日　9:00〜17:00\n　月よう日は やすみです。\n\n本は 一人 五さつまで かりる ことが できます。",
              questions: [
                {
                  id: "n5-2-43",
                  prompt:
                    "キムさんは まいにち 6時に しごとが おわります。しごとの あとで としょかんへ 行きたいです。何よう日に 行きますか。",
                  options: ["月よう日", "火よう日", "土よう日", "日よう日"],
                  answer: 1,
                  vi: "Sau 6 giờ chỉ còn thứ Ba đến thứ Sáu mở tới 19:00. Thứ Hai nghỉ; thứ Bảy, Chủ nhật đóng lúc 17:00.",
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};
