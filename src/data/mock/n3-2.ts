import type { MockPaper } from "./types";

/** N3 · Đề 2. Original questions in the JLPT N3 format (言語知識 + 読解, no listening). Frozen once published. */
export const N3_2: MockPaper = {
  id: "n3-2", level: 3, title: "N3 · Đề 2 · 模擬試験",
  sections: [
    {
      id: "moji", minutes: 30,
      parts: [
        {
          kind: "kanji-reading", instructions: "＿＿の ことばの 読み方として 正しい ものを えらんで ください。",
          questions: [
            { id: "n3-2-01", prompt: "この 地域は ［人口］が 少しずつ 減って いる。", options: ["じんこう", "にんこう", "じんこ", "ひとぐち"], answer: 0, vi: "人口 đọc là じんこう: dân số. 人 đọc じん, 口 đọc こう." },
            { id: "n3-2-02", prompt: "会議の ［準備］は もう できましたか。", options: ["じゅんぴ", "じゅんび", "しゅんび", "じゅうび"], answer: 1, vi: "準備 đọc là じゅんび: chuẩn bị. 備 đọc び (không phải ぴ)." },
            { id: "n3-2-03", prompt: "子どもの ［成長］は 本当に 早い。", options: ["せいじょう", "せいちょ", "せいちょう", "じょうちょう"], answer: 2, vi: "成長 đọc là せいちょう: sự trưởng thành, lớn lên. 長 đọc ちょう (trường âm)." },
            { id: "n3-2-04", prompt: "この 店の ［営業］時間は 十時から 八時までです。", options: ["えいごう", "えいぎょ", "けいぎょう", "えいぎょう"], answer: 3, vi: "営業 đọc là えいぎょう: kinh doanh, mở cửa buôn bán. 業 đọc ぎょう (trường âm)." },
            { id: "n3-2-05", prompt: "わたしは 彼の 意見に ［賛成］です。", options: ["さんぜい", "ざんせい", "さんせい", "さんしょう"], answer: 2, vi: "賛成 đọc là さんせい: tán thành. 成 đọc せい (không có ゛)." },
            { id: "n3-2-06", prompt: "道が ［混んで］ いて、約束に 遅れて しまった。", options: ["すんで", "こんで", "からんで", "ならんで"], answer: 1, vi: "混んで đọc là こんで (混む: đông, tắc). すむ là sống/xong, ならぶ là xếp hàng." },
            { id: "n3-2-07", prompt: "この 皿は ［割れ］やすいので、気を つけて ください。", options: ["われ", "おれ", "やぶれ", "くずれ"], answer: 0, vi: "割れ đọc là われ (割れる: vỡ). おれる là gãy, やぶれる là rách, くずれる là sụp đổ." },
            { id: "n3-2-08", prompt: "駅の 前で 交通 ［事故］が あった。", options: ["しこ", "じご", "じこう", "じこ"], answer: 3, vi: "事故 đọc là じこ: tai nạn. 事 = じ, 故 = こ (âm ngắn)." },
          ],
        },
        {
          kind: "hyouki", instructions: "＿＿の ことばを 漢字で 書くと、どれが 正しいですか。",
          questions: [
            { id: "n3-2-09", prompt: "この 店は ほかの 店より ［ねだん］が 安い。", options: ["値段", "値談", "植段", "置段"], answer: 0, vi: "ねだん = 値段 (TRỊ ĐOẠN): giá cả. 植 (THỰC) và 置 (TRÍ) trông giống 値." },
            { id: "n3-2-10", prompt: "姉は 大学で 経済を ［せんこう］して いる。", options: ["先行", "専攻", "専功", "選考"], answer: 1, vi: "Chuyên ngành ở đại học: 専攻 (CHUYÊN CÔNG). 先行 (đi trước) và 選考 (tuyển chọn) cũng đọc せんこう nhưng sai nghĩa." },
            { id: "n3-2-11", prompt: "夏休みの 旅行の ［けいかく］を 立てる。", options: ["計面", "係画", "計画", "計絵"], answer: 2, vi: "けいかく = 計画 (KẾ HOẠCH). 面 trông giống 画 nhưng sai." },
            { id: "n3-2-12", prompt: "最近、体の ［ちょうし］が よく ない。", options: ["長子", "調仕", "朝子", "調子"], answer: 3, vi: "Tình trạng cơ thể: 調子 (ĐIỀU TỬ). 長子 (con cả) cũng đọc ちょうし nhưng sai nghĩa." },
            { id: "n3-2-13", prompt: "出す 前に、答えを もう 一度 ［たしかめた］。", options: ["碓かめた", "確かめた", "確めた", "硬かめた"], answer: 1, vi: "たしかめる = 確かめる (kiểm tra lại cho chắc). 確めた thiếu okurigana か; 碓, 硬 là chữ khác." },
            { id: "n3-2-14", prompt: "部屋の ［かべ］に 家族の 写真を かけた。", options: ["壁", "璧", "癖", "避"], answer: 0, vi: "かべ = 壁 (BÍCH): bức tường. 璧 (ngọc), 癖 (thói quen), 避 (tránh) trông giống nhưng sai." },
          ],
        },
        {
          kind: "bunmyaku", instructions: "（　）に 入る ことばとして いちばん 合う ものを えらんで ください。",
          questions: [
            { id: "n3-2-15", prompt: "雨の ため、試合は 来週に （　）された。", options: ["延期", "中止", "予約", "変化"], answer: 0, vi: "延期 (えんき): hoãn lại (sang ngày khác). 中止 là hủy hẳn, không đi với 来週に." },
            { id: "n3-2-16", prompt: "彼は いつも 約束の 時間を きちんと （　）。", options: ["止める", "守る", "持つ", "決まる"], answer: 1, vi: "約束を守る: giữ lời hẹn, đúng giờ hẹn." },
            { id: "n3-2-17", prompt: "この 薬は （　）が 高いが、飲みすぎないで ください。", options: ["結果", "原因", "効果", "理由"], answer: 2, vi: "効果が高い: hiệu quả cao. Thuốc hiệu quả cao nhưng đừng uống quá liều." },
            { id: "n3-2-18", prompt: "新しい 仕事に まだ （　）いないので、時間が かかる。", options: ["慣れて", "似て", "向いて", "生きて"], answer: 0, vi: "慣れる (なれる): quen. Chưa quen việc mới nên tốn thời gian." },
            { id: "n3-2-19", prompt: "財布を 落としたが、親切な 人が 交番に （　）くれた。", options: ["届いて", "送って", "渡って", "届けて"], answer: 3, vi: "届ける (tha động từ): mang đến, nộp. Người tốt bụng mang ví nộp đồn cảnh sát. 届く là tự động từ." },
            { id: "n3-2-20", prompt: "駅に 着いたら、（　）電話して ください。", options: ["やっと", "すぐに", "だんだん", "ちっとも"], answer: 1, vi: "すぐに: ngay lập tức. Tới ga thì gọi điện ngay." },
            { id: "n3-2-21", prompt: "この くつは 小さくて、はくと 足が （　）。", options: ["にがい", "こわい", "いたい", "まぶしい"], answer: 2, vi: "Giày chật nên đi vào thấy đau chân: 足がいたい." },
            { id: "n3-2-22", prompt: "引っ越しの 前に、いらない 物を （　）した。", options: ["整理", "準備", "出発", "相談"], answer: 0, vi: "整理 (せいり): sắp xếp, dọn dẹp bớt. Dọn bớt đồ không cần trước khi chuyển nhà." },
            { id: "n3-2-23", prompt: "彼の 話は いつも おもしろくて、聞いて いて （　）しない。", options: ["心配", "退屈", "失敗", "安心"], answer: 1, vi: "退屈 (たいくつ): chán. Chuyện thú vị nên nghe không thấy chán." },
            { id: "n3-2-24", prompt: "この レストランは 人気が あるので、（　）しないと 入れない。", options: ["注文", "説明", "返事", "予約"], answer: 3, vi: "予約 (よやく): đặt chỗ trước. Nhà hàng đông khách nên phải đặt trước." },
            { id: "n3-2-25", prompt: "電車の ドアに 指を （　）、けがを した。", options: ["はさんで", "つつんで", "たたんで", "しばって"], answer: 0, vi: "指をはさむ: bị kẹp ngón tay. つつむ là gói, たたむ là gấp, しばる là buộc." },
          ],
        },
        {
          kind: "iikae", instructions: "＿＿の ことばに 意味が いちばん 近い ものを えらんで ください。",
          questions: [
            { id: "n3-2-26", prompt: "彼女は ［たまに］ 映画を 見に 行く。", options: ["いつも", "ときどき", "よく", "ぜんぜん"], answer: 1, vi: "たまに: thỉnh thoảng ≈ ときどき." },
            { id: "n3-2-27", prompt: "彼の 説明は ［あいまいだった］。", options: ["長かった", "おもしろかった", "はっきりしなかった", "短かった"], answer: 2, vi: "あいまい: mập mờ, không rõ ràng ≈ はっきりしない." },
            { id: "n3-2-28", prompt: "弟は 大学の 試験に ［合格した］。", options: ["失敗した", "受かった", "申し込んだ", "落ちた"], answer: 1, vi: "合格する: đỗ ≈ 受かる. 落ちる là trượt, ngược nghĩa." },
            { id: "n3-2-29", prompt: "この 建物の 中は ［禁煙です］。", options: ["たばこを 吸っては いけません", "たばこを 売って います", "たばこを 吸う ことが できます", "たばこが 安いです"], answer: 0, vi: "禁煙: cấm hút thuốc ≈ たばこを吸ってはいけません." },
            { id: "n3-2-30", prompt: "彼は わたしに ［うそを ついた］。", options: ["大きな 声で 話した", "何も 言わなかった", "人の 悪口を 言った", "本当の ことを 言わなかった"], answer: 3, vi: "うそをつく: nói dối ≈ không nói sự thật (本当のことを言わなかった)." },
          ],
        },
        {
          kind: "youhou", instructions: "つぎの ことばの 使い方として いちばん 正しい 文を えらんで ください。",
          questions: [
            { id: "n3-2-31", prompt: "そろそろ", options: ["きのうは そろそろ 雨が 降って いた。", "この かばんは そろそろ 重い。", "もう 十一時だ。そろそろ 帰らないと、終電に 間に合わない。", "そろそろ 去年の 夏に 海へ 行った。"], answer: 2, vi: "そろそろ: sắp sửa, đã đến lúc (làm gì). そろそろ không dùng để miêu tả tính chất (nặng, nhẹ…) hay việc đã xảy ra." },
            { id: "n3-2-32", prompt: "解決", options: ["電車が 駅に 解決した。", "みんなで 話し合って、問題が 解決した。", "この 箱を 解決して ください。", "大学を 解決して 就職した。"], answer: 1, vi: "解決 (かいけつ): giải quyết (vấn đề). Tàu tới ga là 到着, tốt nghiệp đại học là 卒業." },
            { id: "n3-2-33", prompt: "似合う", options: ["この 鍵は ドアに 似合わない。", "彼の 意見は わたしの 意見と 似合う。", "計算が 似合わなくて、困った。", "その 赤い セーター、あなたに よく 似合って いますね。"], answer: 3, vi: "似合う: hợp (quần áo, kiểu tóc với người). Ý kiến giống nhau là 合う/同じ, chìa khóa vừa ổ là 合う." },
            { id: "n3-2-34", prompt: "うっかり", options: ["うっかり して、かさを 電車に 忘れて しまった。", "うっかり 勉強して、試験に 合格した。", "今日は うっかり 晴れて いる。", "彼は うっかり 背が 高い。"], answer: 0, vi: "うっかり: lơ đãng, sơ ý (dẫn tới lỗi). Không dùng cho việc tốt hay trạng thái thời tiết." },
            { id: "n3-2-35", prompt: "ふだん", options: ["ふだん 今から 出発します。", "ふだんは 自転車で 通勤して いるが、雨の 日は バスに 乗る。", "この ケーキは ふだん おいしかった。", "わたしたちは ふだん 来年 結婚する。"], answer: 1, vi: "ふだん: thường ngày, bình thường (đối lập với dịp đặc biệt). Ngày thường đi xe đạp, ngày mưa đi xe buýt." },
          ],
        },
      ],
    },
    {
      id: "bunpou-dokkai", minutes: 70,
      parts: [
        {
          kind: "grammar-form", instructions: "（　）に 入る ものとして いちばん 正しい ものを えらんで ください。",
          questions: [
            { id: "n3-2-36", prompt: "会社の 決定で、来月から 大阪の 支店で 働く （　）。", options: ["ことに なった", "ように なった", "ことが ある", "ところだ"], answer: 0, vi: "〜ことになった: được quyết định (không phải do mình). Công ty quyết định nên từ tháng sau làm ở chi nhánh Osaka." },
            { id: "n3-2-37", prompt: "肉が きらいな （　）が、あまり 食べない。", options: ["はずが ない", "わけでは ない", "ところだ", "ものだ"], answer: 1, vi: "〜わけではない: không hẳn là… Không phải ghét thịt, nhưng ít ăn." },
            { id: "n3-2-38", prompt: "弟は 毎日 ゲーム（　） して いて、ぜんぜん 勉強しない。", options: ["ばかり", "しか", "さえ", "まで"], answer: 0, vi: "N + ばかりする: chỉ toàn làm… (ý chê). しか phải đi với phủ định." },
            { id: "n3-2-39", prompt: "この 祭りは 地域 （　） やり方が 違う。", options: ["に ついて", "に とって", "に よって", "に 対して"], answer: 2, vi: "〜によって違う: tùy theo… mà khác nhau. Lễ hội khác nhau tùy vùng." },
            { id: "n3-2-40", prompt: "家を 出 （　） とき、電話が 鳴った。", options: ["ように した", "たがった", "させた", "ようと した"], answer: 3, vi: "Vよう + とした とき: đúng lúc định làm thì… Định ra khỏi nhà thì điện thoại reo." },
            { id: "n3-2-41", prompt: "ドアを 開けた （　）、猫が 外へ 飛び出して いった。", options: ["うちに", "とたん", "ばかり", "まま"], answer: 1, vi: "Vた + とたん(に): vừa… thì ngay lập tức. Vừa mở cửa thì con mèo lao ra ngoài." },
            { id: "n3-2-42", prompt: "若い （　）、いろいろな 国へ 行って みたい。", options: ["うちに", "までに", "ところ", "ばかり"], answer: 0, vi: "〜うちに: trong lúc còn… (trước khi trạng thái thay đổi). Khi còn trẻ muốn đi nhiều nước." },
            { id: "n3-2-43", prompt: "すみません、体の 調子が 悪いので、今日は 早く 帰（　） いただけませんか。", options: ["らされて", "られて", "らせて", "って"], answer: 2, vi: "Vさせていただけませんか: xin phép cho tôi được… 帰らせていただけませんか: cho tôi về sớm được không. 帰っていただけませんか là nhờ người nghe về." },
            { id: "n3-2-44", prompt: "寝坊して、朝ご飯を 食べ （　） 学校へ 行った。", options: ["なくて", "なければ", "ては", "ずに"], answer: 3, vi: "Vずに: mà không… (= ないで). Ngủ dậy muộn nên đi học mà không ăn sáng." },
            { id: "n3-2-45", prompt: "見て、あの 雲。魚 （　） 形を して いるね。", options: ["そうな", "みたいな", "ように", "ほど"], answer: 1, vi: "N + みたいな + N: giống như. Đám mây có hình giống con cá. ように phải là 魚のような." },
            { id: "n3-2-46", prompt: "去年 （　）、今年は 雨が 多い。", options: ["に とって", "に ついて", "に よると", "に 比べて"], answer: 3, vi: "〜に比べて: so với… So với năm ngoái, năm nay mưa nhiều." },
            { id: "n3-2-47", prompt: "先生は あした 何時ごろ 学校に （　）か。", options: ["参ります", "伺います", "いらっしゃいます", "おります"], answer: 2, vi: "いらっしゃる: tôn kính ngữ của 来る/行く/いる, dùng cho người trên. 参る, 伺う, おる là khiêm nhường ngữ, dùng cho mình." },
            { id: "n3-2-48", prompt: "子どもには 元気に 育って （　）。", options: ["ほしい", "みたい", "しまう", "おく"], answer: 0, vi: "人に 〜てほしい: mong ai đó làm/như thế nào. Mong con lớn lên khỏe mạnh." },
          ],
        },
        {
          kind: "star", instructions: "★に 入る ものを えらんで ください。",
          questions: [
            { id: "n3-2-49", prompt: "＿＿ ＿＿ ＿★＿ ＿＿、毎日 練習する しか ない。", options: ["には", "ピアノが", "なる", "上手に"], answer: 2, vi: "Câu đúng: ピアノが 上手に なる には、毎日練習するしかない. Vị trí ★ là なる. Muốn giỏi piano thì chỉ có cách luyện tập mỗi ngày." },
            { id: "n3-2-50", prompt: "この 料理は ＿＿ ＿＿ ＿★＿ ＿＿ かんたんに 作れる。", options: ["料理を する", "でも", "初めて", "人"], answer: 3, vi: "Câu đúng: この料理は 初めて 料理をする 人 でも かんたんに作れる. Vị trí ★ là 人. Món này người lần đầu nấu ăn cũng làm được dễ dàng." },
            { id: "n3-2-51", prompt: "雨が ＿＿ ＿＿ ＿★＿ ＿＿、試合は 行われた。", options: ["かかわらず", "にも", "降って", "いた"], answer: 1, vi: "Câu đúng: 雨が 降って いた にも かかわらず、試合は行われた. Vị trí ★ là にも. Dù trời mưa, trận đấu vẫn diễn ra." },
            { id: "n3-2-52", prompt: "わたしが ＿＿ ＿＿ ＿★＿ ＿＿、友だちが たくさん 手伝いに 来て くれた。", options: ["困って", "引っ越しで", "とき", "いる"], answer: 3, vi: "Câu đúng: わたしが 引っ越しで 困って いる とき、友だちが… Vị trí ★ là いる. Khi tôi đang vất vả vì chuyển nhà, bạn bè đến giúp." },
            { id: "n3-2-53", prompt: "この 写真を ＿＿ ＿＿ ＿★＿ ＿＿ 思い出す。", options: ["たびに", "旅行の", "ことを", "見る"], answer: 1, vi: "Câu đúng: この写真を 見る たびに 旅行の ことを 思い出す. Vị trí ★ là 旅行の. Mỗi lần xem bức ảnh này lại nhớ chuyến du lịch." },
          ],
        },
        {
          kind: "bunshou", instructions: "文章を 読んで、（１）〜（５）に 入る ものを えらんで ください。",
          passages: [
            {
              id: "n3-2-p1",
              text: "朝の 時間の 使い方\n　わたしは 以前、朝が とても 苦手だった。毎朝 ぎりぎりまで 寝て いて、朝ご飯も 食べずに 家を 出て いた。（１）、会社に 着いても なかなか 仕事に 集中できなかった。\n　ある 日、同僚に「朝 早く 起きると、一日が 長く 感じられるよ」と 言われた。半分 信じられなかったが、試しに 一時間 早く 起きて （２）。\n　最初の 一週間は 本当に つらかった。しかし、二週間ほど たつと、体が 慣れて きた。朝の 静かな 時間に 本を 読んだり、ゆっくり 朝ご飯を 食べたり できる （３）。\n　今では、朝の 一時間が わたしに とって いちばん 大切な 時間だ。早起きは 簡単では ない（４）、一度 試して みる 価値は あると 思う。（５）、早起きを する ように なってから、夜も よく 眠れる ように なった。",
              questions: [
                { id: "n3-2-54", prompt: "（１）", options: ["そのため", "それとも", "ところで", "たとえば"], answer: 0, vi: "そのため: vì thế. Ngủ tới sát giờ, không ăn sáng → vì thế không tập trung làm việc được." },
                { id: "n3-2-55", prompt: "（２）", options: ["みる はずだった", "みた ことが ない", "みる ことに した", "みる わけが ない"], answer: 2, vi: "〜てみることにした: quyết định thử làm. Dù nửa tin nửa ngờ, đã quyết định thử dậy sớm một tiếng." },
                { id: "n3-2-56", prompt: "（３）", options: ["ことに なった", "ように なった", "わけが ない", "ところだった"], answer: 1, vi: "Vれる + ようになった: đã trở nên có thể. Cơ thể quen dần nên giờ có thể đọc sách, ăn sáng thong thả." },
                { id: "n3-2-57", prompt: "（４）", options: ["から", "ので", "し", "が"], answer: 3, vi: "〜が: nhưng (nối hai ý trái ngược). Dậy sớm không dễ, nhưng đáng để thử một lần." },
                { id: "n3-2-58", prompt: "（５）", options: ["しかし", "つまり", "それに", "ところが"], answer: 2, vi: "それに: hơn nữa (thêm một lợi ích). しかし/ところが là ý trái ngược, つまり là nói cách khác." },
              ],
            },
          ],
        },
        {
          kind: "short", instructions: "つぎの 文章を 読んで、質問に 答えて ください。",
          passages: [
            {
              id: "n3-2-p2",
              text: "山本さん\n　来週の 金曜日の 歓迎会の 件ですが、予約して いた 店が 改装工事の ため、その 日は 休みに なって しまいました。そこで、駅の 反対側に ある「さくら」という 店に 予約を 変更しました。時間は 前と 同じ 七時からです。会費も 変わりません。参加できるか どうか、水曜日までに 返事を ください。\n　　　　　　　　　　　　　　　　　田中",
              questions: [
                { id: "n3-2-59", prompt: "この メールで 変わった ことは 何ですか。", options: ["歓迎会の 日", "歓迎会の 時間", "歓迎会の 店", "歓迎会の 会費"], answer: 2, vi: "Quán cũ nghỉ vì sửa chữa nên đổi sang quán 「さくら」. Ngày, giờ (7 giờ) và hội phí vẫn như cũ." },
              ],
            },
            {
              id: "n3-2-p3",
              text: "　最近、近所の スーパーで 野菜を 一つずつ 買える ように なった。以前は キャベツも にんじんも 袋に たくさん 入った ものしか なかったので、一人暮らしの わたしは いつも 使いきれずに 捨てて しまって いた。必要な 分だけ 買える ように なってから、食べ物を むだに する ことが ほとんど なくなった。",
              questions: [
                { id: "n3-2-60", prompt: "筆者に とって、どんな ことが よく なりましたか。", options: ["野菜が 安く なった こと", "野菜を 捨てる ことが 少なく なった こと", "近くに スーパーが できた こと", "料理が 上手に なった こと"], answer: 1, vi: "Mua được đúng lượng cần nên hầu như không còn lãng phí thực phẩm (むだにすることがほとんどなくなった), tức là ít phải vứt rau đi." },
              ],
            },
            {
              id: "n3-2-p4",
              text: "図書館からの お知らせ\n　四月から、本を 借りられる 期間が 二週間から 三週間に なります。ただし、新しく 入った 本と 雑誌は、これまでどおり 一週間です。インターネットで 期間を 延ばす ことも、これまでどおり 一回だけ できます。",
              questions: [
                { id: "n3-2-61", prompt: "四月から 変わる ことは 何ですか。", options: ["雑誌を 借りられる 期間", "新しく 入った 本を 借りられる 期間", "ふつうの 本を 借りられる 期間", "インターネットで 期間を 延ばせる 回数"], answer: 2, vi: "Sách thường được mượn lâu hơn: từ 2 tuần thành 3 tuần. Sách mới, tạp chí và số lần gia hạn vẫn như cũ (これまでどおり)." },
              ],
            },
            {
              id: "n3-2-p5",
              text: "大川さんへ\n　山中商事の 木村様から 電話が ありました。明日の 打ち合わせの 資料を、今日中に メールで 送って ほしいそうです。資料は まだ できて いないと お伝えした ところ、できて いる ところまでで かまわない とのことでした。送ったら、木村様に 一度 お電話を お願いします。\n　　　　　　　　　　　　　　　　　中島",
              questions: [
                { id: "n3-2-62", prompt: "大川さんは まず 何を しなければ なりませんか。", options: ["木村様に 電話して、打ち合わせの 日を 変える。", "資料を 全部 完成させて から 送る。", "中島さんに 資料を わたす。", "できて いる ところまでの 資料を メールで 送る。"], answer: 3, vi: "Ông Kimura muốn nhận tài liệu qua email trong hôm nay; chưa xong cũng được (できているところまでで構わない). Gửi xong rồi mới gọi điện." },
              ],
            },
          ],
        },
        {
          kind: "medium", instructions: "つぎの 文章を 読んで、質問に 答えて ください。",
          passages: [
            {
              id: "n3-2-p6",
              text: "「いただきます」の 意味\n　日本では 食事の 前に「いただきます」と 言う。子どもの ころ、わたしは これを ただの あいさつだと 思って いて、特に 意味を 考えた ことは なかった。\n　中学生の とき、農家で 一週間 働く 体験を した。毎朝 五時に 起きて、畑の 野菜を とったり、牛に えさを やったり した。一日 働くと、体中が 痛く なった。野菜 一つ 育てるのに、こんなに 時間と 手間が かかる とは 思わなかった。\n　最後の 日、農家の おじさんが「『いただきます』は、作った 人だけで なく、命を くれた 野菜や 動物にも 言う ことばなんだよ」と 教えて くれた。\n　それ以来、わたしは 食事の 前に 心を こめて「いただきます」と 言う ように して いる。そして、できるだけ 食べ物を 残さない ように して いる。",
              questions: [
                { id: "n3-2-63", prompt: "子どもの ころ、筆者は「いただきます」を どう 思って いましたか。", options: ["作った 人への お礼の ことばだ。", "特に 意味の ない あいさつだ。", "言わなくても いい ことばだ。", "農家の 人だけが 使う ことばだ。"], answer: 1, vi: "ただのあいさつだと思っていて、特に意味を考えたことはなかった: nghĩ chỉ là câu chào bình thường, không nghĩ tới ý nghĩa." },
                { id: "n3-2-64", prompt: "農家で 働いて、筆者が 驚いた ことは 何ですか。", options: ["朝 五時に 起きなければ ならない こと", "牛の 世話が 楽しい こと", "野菜を 育てるのに 時間と 手間が かかる こと", "おじさんが 厳しい こと"], answer: 2, vi: "〜とは思わなかった thể hiện sự bất ngờ: không ngờ trồng một cây rau lại tốn nhiều thời gian và công sức như vậy." },
                { id: "n3-2-65", prompt: "筆者が 今 気を つけて いる ことは 何ですか。", options: ["毎朝 早く 起きる こと", "自分で 野菜を 育てる こと", "農家の 人に お礼の 手紙を 書く こと", "食べ物を できるだけ 残さない こと"], answer: 3, vi: "Đoạn cuối: nói いただきます bằng cả tấm lòng và cố gắng không để thừa thức ăn (できるだけ食べ物を残さないようにしている)." },
              ],
            },
            {
              id: "n3-2-p7",
              text: "オンライン授業に ついて\n　　　　　　　　　大学三年　高橋\n　去年、大学の 授業の 半分が オンラインに なった。はじめは、家で 授業を 受けられるので 楽だと 思って いた。通学に かかる 一時間半を 勉強や アルバイトに 使えるからだ。\n　しかし、しばらく すると 困った ことが 出て きた。分からない ことが あっても、すぐに 先生に 質問できない。友だちと 話す 機会も 減って、一人で 勉強して いると、だんだん やる気が なくなって しまった。\n　そこで、わたしは 同じ 授業を とって いる 友だち 三人と、週に 一度 オンラインで 勉強会を 開く ことに した。お互いに 分からない ところを 教え合ったり、レポートの 内容を 話し合ったり する うちに、授業が また 楽しく なった。\n　オンラインでも 対面でも、いっしょに 学ぶ 仲間が いる ことが 大切なのだと 思う。",
              questions: [
                { id: "n3-2-66", prompt: "オンライン授業の よい 点として、筆者が はじめに 考えたのは どんな ことですか。", options: ["先生に すぐ 質問できる こと", "通学の 時間を ほかの ことに 使える こと", "友だちと よく 話せる こと", "レポートが 少なく なる こと"], answer: 1, vi: "Có thể dùng 1 tiếng rưỡi đi học để học bài hoặc làm thêm. Hỏi thầy ngay và nói chuyện với bạn lại là điểm bất lợi." },
                { id: "n3-2-67", prompt: "筆者は どうして 勉強会を 開く ことに したのですか。", options: ["先生に 勉強会を する ように 言われたから", "レポートが 書けなかったから", "一人で 勉強して いて やる気が なくなったから", "アルバイトが 忙しく なったから"], answer: 2, vi: "Học một mình nên dần mất động lực (やる気がなくなってしまった). そこで (vì vậy) mới lập nhóm học." },
                { id: "n3-2-68", prompt: "筆者が いちばん 言いたい ことは 何ですか。", options: ["いっしょに 学ぶ 仲間が いる ことが 大切だ。", "オンライン授業は 楽で いい。", "オンライン授業より 対面授業の ほうが いい。", "勉強会は 週に 一度 開く べきだ。"], answer: 0, vi: "Câu cuối: dù học trực tuyến hay trực tiếp, điều quan trọng là có bạn cùng học." },
              ],
            },
          ],
        },
        {
          kind: "long", instructions: "つぎの 文章を 読んで、質問に 答えて ください。",
          passages: [
            {
              id: "n3-2-p8",
              text: "町の 本屋\n　わたしの 家の 近くに あった 小さな 本屋が、先月 閉店した。四十年 続いた 店だった。店の 入り口には「長い 間 ありがとう ございました」という 紙が はって あった。\n　子どもの ころ、わたしは 毎週 その 店に 通って いた。店主の おじいさんは いつも レジの 奥で 本を 読んで いて、わたしが 漫画を 立ち読みして いても 何も 言わなかった。ある 日、わたしが 動物の 図鑑を ずっと 見て いると、おじいさんが「これも おもしろいよ」と 言って、別の 本を 一冊 持って きて くれた。それが 星の 本で、わたしは それ以来 星に 夢中に なった。大学で 天文学を 勉強したのも、あの 一冊が きっかけだ。\n　最近は、わたしも 本を インターネットで 買う ことが 多い。家に いながら 何でも すぐ 届くのは 確かに 便利だ。しかし、インターネットでは、自分が 探して いる 本しか 見つからない。あの 日の ような 出会いは、なかなか ない。\n　本屋には、自分では 選ばない 本との 出会いが ある。棚の 間を 歩いて いると、思っても いなかった 本に 手が 伸びる ことが ある。町の 本屋が 少なく なって いる 今、わたしは できるだけ 本屋で 本を 買う ように して いる。小さな 店を 守る ために、わたしたちに できる ことは そんなに 多くない。でも、本屋に 足を 運ぶ ことは その 一つだと 思う。",
              questions: [
                { id: "n3-2-69", prompt: "子どもの ころ、筆者が 本屋に 行って いた とき、店主は どんな 様子でしたか。", options: ["筆者に 漫画を 買う ように 言った。", "筆者が 立ち読みを して いても 注意しなかった。", "いつも 忙しそうに 働いて いた。", "筆者と よく 話を した。"], answer: 1, vi: "Ông chủ luôn đọc sách sau quầy, thấy tác giả đứng đọc truyện tranh cũng không nói gì (何も言わなかった)." },
                { id: "n3-2-70", prompt: "筆者が 大学で 天文学を 勉強した きっかけは 何ですか。", options: ["店主に すすめられた 星の 本を 読んだ こと", "動物の 図鑑を 買って もらった こと", "店主が 天文学を 勉強して いた こと", "インターネットで 星の 写真を 見た こと"], answer: 0, vi: "Ông chủ mang tới một cuốn sách về các vì sao; tác giả mê sao từ đó và cuốn sách là cơ duyên (きっかけ) để học thiên văn." },
                { id: "n3-2-71", prompt: "「あの 日の ような 出会い」とは どんな ことですか。", options: ["インターネットで 欲しい 本を すぐに 見つける こと", "店主と 友だちに なる こと", "自分で 探して いなかった 本に 出会う こと", "古い 本を 安く 買う こと"], answer: 2, vi: "Hôm đó tác giả gặp cuốn sách về sao mà mình không hề tìm. Trên mạng chỉ tìm được cuốn mình đang tìm, nên ít có cuộc gặp như vậy." },
                { id: "n3-2-72", prompt: "筆者が いちばん 言いたい ことは 何ですか。", options: ["インターネットで 本を 買うのは やめる べきだ。", "子どもは 本屋で 立ち読みを した ほうが いい。", "本屋は 星の 本を もっと 置く べきだ。", "本屋に 足を 運ぶ ことは、町の 本屋を 守る ために できる ことの 一つだ。"], answer: 3, vi: "Câu cuối: việc chúng ta làm được để giữ hiệu sách nhỏ không nhiều, nhưng tới hiệu sách là một trong số đó. Tác giả không bảo phải bỏ mua sách trên mạng." },
              ],
            },
          ],
        },
        {
          kind: "info", instructions: "つぎの 案内を 読んで、質問に 答えて ください。",
          passages: [
            {
              id: "n3-2-p9",
              text: "みなみ市　スポーツ大会の ご案内\n\n日時：10月12日（日）　9:00〜15:00\n場所：みなみ市 運動公園\n\n種目と 参加費（一人）\n・ジョギング（5km）　中学生以上　500円\n・親子リレー　小学生と その 家族　1組 800円\n・バレーボール　6人で 1チーム　1チーム 3,000円\n・ウォーキング（3km）　どなたでも　無料\n\n申し込み：9月30日までに、市の ホームページから\n※ みなみ市に 住んで いる 人、または 市内の 学校・会社に 通って いる 人が 参加できます。\n※ 65歳以上の 方は 参加費が 半額に なります。\n※ 雨の 場合は 10月19日（日）に 行います。",
              questions: [
                { id: "n3-2-73", prompt: "山口さん（40歳）は みなみ市に 住んで います。小学生の 娘と いっしょに 出られる 種目は どれですか。", options: ["ジョギングと バレーボール", "親子リレーと ウォーキング", "ジョギングと ウォーキング", "親子リレーだけ"], answer: 1, vi: "Chạy bộ chỉ từ học sinh cấp 2 trở lên; bóng chuyền cần đội 6 người. Con gái tiểu học đi cùng được: tiếp sức cha mẹ – con (親子リレー) và đi bộ (ai cũng được)." },
                { id: "n3-2-74", prompt: "山口さんが、同じ 家に 住む 70歳の 父と 二人で ジョギングに 参加すると、参加費は 全部で いくらですか。", options: ["1,000円", "500円", "250円", "750円"], answer: 3, vi: "Mỗi người 500円; người từ 65 tuổi được giảm một nửa → bố 250円. Tổng: 500円 + 250円 = 750円." },
              ],
            },
          ],
        },
      ],
    },
  ],
};
