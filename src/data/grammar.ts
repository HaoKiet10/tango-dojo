import type { Grammar } from "./types";

export const GRAMMAR: Grammar[] = [
  {
    "id": "tai",
    "pattern": "〜たい",
    "level": 5,
    "form": "Vます (bỏ ます) + たい",
    "meaning": "muốn (làm)",
    "note": "Mong muốn của chính người nói; hỏi người khác chỉ dùng với người thân quen.",
    "confusables": [
      "ga-hoshii"
    ],
    "examples": [
      {
        "ja": "冷たい水が飲み＿＿です。",
        "answer": "たい",
        "pieces": [
          "冷たい",
          "水が",
          "飲み",
          "たいです。"
        ],
        "vi": "Tôi muốn uống nước lạnh."
      },
      {
        "ja": "週末は海へ行き＿＿。",
        "answer": "たい",
        "pieces": [
          "週末は",
          "海へ",
          "行き",
          "たい。"
        ],
        "vi": "Cuối tuần tôi muốn đi biển."
      }
    ]
  },
  {
    "id": "te-kudasai",
    "pattern": "〜てください",
    "level": 5,
    "form": "Vて + ください",
    "meaning": "xin hãy, làm ơn",
    "note": "Nhờ hoặc yêu cầu người nghe làm gì một cách lịch sự.",
    "confusables": [
      "naide-kudasai",
      "nasai"
    ],
    "examples": [
      {
        "ja": "ここに名前を書いて＿＿。",
        "answer": "ください",
        "pieces": [
          "ここに",
          "名前を",
          "書いて",
          "ください。"
        ],
        "vi": "Xin hãy viết tên vào đây."
      },
      {
        "ja": "もう一度ゆっくり言って＿＿。",
        "answer": "ください",
        "pieces": [
          "もう一度",
          "ゆっくり",
          "言って",
          "ください。"
        ],
        "vi": "Làm ơn nói lại một lần nữa thật chậm."
      }
    ]
  },
  {
    "id": "masen-ka",
    "pattern": "〜ませんか",
    "level": 5,
    "form": "Vます (bỏ ます) + ませんか",
    "meaning": "cùng … không (rủ rê)",
    "note": "Mời, rủ người nghe một cách lịch sự, tôn trọng ý của họ.",
    "confusables": [
      "mashou"
    ],
    "examples": [
      {
        "ja": "一緒に映画を見＿＿。",
        "answer": "ませんか",
        "pieces": [
          "一緒に",
          "映画を",
          "見",
          "ませんか。"
        ],
        "vi": "Cùng xem phim không?"
      },
      {
        "ja": "日曜日、テニスをし＿＿。",
        "answer": "ませんか",
        "pieces": [
          "日曜日、",
          "テニスを",
          "し",
          "ませんか。"
        ],
        "vi": "Chủ nhật cùng chơi tennis không?"
      }
    ]
  },
  {
    "id": "mashou",
    "pattern": "〜ましょう",
    "level": 5,
    "form": "Vます (bỏ ます) + ましょう",
    "meaning": "cùng … nào",
    "note": "Rủ rê một cách tích cực, hoặc đáp lại lời rủ.",
    "confusables": [
      "masen-ka",
      "mashou-ka"
    ],
    "examples": [
      {
        "ja": "少し休み＿＿。",
        "answer": "ましょう",
        "pieces": [
          "少し",
          "休み",
          "ましょう。"
        ],
        "vi": "Cùng nghỉ một chút nào."
      },
      {
        "ja": "駅の前で会い＿＿。",
        "answer": "ましょう",
        "pieces": [
          "駅の前で",
          "会い",
          "ましょう。"
        ],
        "vi": "Mình gặp nhau trước ga nhé."
      }
    ]
  },
  {
    "id": "mashou-ka",
    "pattern": "〜ましょうか",
    "level": 5,
    "form": "Vます (bỏ ます) + ましょうか",
    "meaning": "để tôi … nhé",
    "note": "Đề nghị giúp đỡ người nghe.",
    "confusables": [
      "mashou"
    ],
    "examples": [
      {
        "ja": "荷物を持ち＿＿。",
        "answer": "ましょうか",
        "pieces": [
          "荷物を",
          "持ち",
          "ましょうか。"
        ],
        "vi": "Để tôi xách hành lý giúp nhé?"
      },
      {
        "ja": "窓を開け＿＿。",
        "answer": "ましょうか",
        "pieces": [
          "窓を",
          "開け",
          "ましょうか。"
        ],
        "vi": "Để tôi mở cửa sổ nhé?"
      }
    ]
  },
  {
    "id": "kara-riyuu",
    "pattern": "〜から (lý do)",
    "level": 5,
    "form": "(thể thường / lịch sự) + から",
    "meaning": "bởi vì",
    "note": "Nêu lý do mang tính chủ quan; vế sau dùng được ý chí, mệnh lệnh.",
    "confusables": [
      "node"
    ],
    "examples": [
      {
        "ja": "暑い＿＿、窓を開けます。",
        "answer": "から",
        "pieces": [
          "暑い",
          "から、",
          "窓を開けます。"
        ],
        "vi": "Vì nóng nên tôi mở cửa sổ."
      },
      {
        "ja": "時間がない＿＿、タクシーで行きましょう。",
        "answer": "から",
        "pieces": [
          "時間が",
          "ない",
          "から、",
          "タクシーで行きましょう。"
        ],
        "vi": "Vì không có thời gian nên đi taxi thôi."
      }
    ]
  },
  {
    "id": "kara-made",
    "pattern": "〜から〜まで",
    "level": 5,
    "form": "N + から + N + まで",
    "meaning": "từ … đến",
    "note": "Điểm bắt đầu và kết thúc về thời gian hoặc nơi chốn.",
    "confusables": [],
    "examples": [
      {
        "ja": "九時＿＿五時まで働きます。",
        "answer": "から",
        "pieces": [
          "九時",
          "から",
          "五時まで",
          "働きます。"
        ],
        "vi": "Tôi làm việc từ 9 giờ đến 5 giờ."
      },
      {
        "ja": "家＿＿駅まで歩きます。",
        "answer": "から",
        "pieces": [
          "家",
          "から",
          "駅まで",
          "歩きます。"
        ],
        "vi": "Tôi đi bộ từ nhà đến ga."
      }
    ]
  },
  {
    "id": "yori-hou",
    "pattern": "〜より〜のほうが",
    "level": 5,
    "form": "N1 + より + N2 + のほうが",
    "meaning": "so với … thì … hơn",
    "note": "So sánh hai thứ; vế có のほうが là thứ hơn.",
    "confusables": [
      "ichiban",
      "hodo-nai"
    ],
    "examples": [
      {
        "ja": "バス＿＿電車のほうが速いです。",
        "answer": "より",
        "pieces": [
          "バス",
          "より",
          "電車のほうが",
          "速いです。"
        ],
        "vi": "Tàu điện nhanh hơn xe buýt."
      },
      {
        "ja": "肉＿＿魚のほうが好きです。",
        "answer": "より",
        "pieces": [
          "肉",
          "より",
          "魚のほうが",
          "好きです。"
        ],
        "vi": "Tôi thích cá hơn thịt."
      }
    ]
  },
  {
    "id": "ichiban",
    "pattern": "〜で一番",
    "level": 5,
    "form": "N (phạm vi) + で + N + が一番",
    "meaning": "nhất (trong phạm vi)",
    "note": "So sánh nhất trong một nhóm.",
    "confusables": [
      "yori-hou"
    ],
    "examples": [
      {
        "ja": "クラスで田中さんが＿＿背が高いです。",
        "answer": "一番",
        "pieces": [
          "クラスで",
          "田中さんが",
          "一番",
          "背が高いです。"
        ],
        "vi": "Trong lớp, anh Tanaka cao nhất."
      },
      {
        "ja": "果物の中でりんごが＿＿好きです。",
        "answer": "一番",
        "pieces": [
          "果物の中で",
          "りんごが",
          "一番",
          "好きです。"
        ],
        "vi": "Trong các loại trái cây, tôi thích táo nhất."
      }
    ]
  },
  {
    "id": "ta-koto-ga-aru",
    "pattern": "〜たことがある",
    "level": 5,
    "form": "Vた + ことがある",
    "meaning": "đã từng",
    "note": "Kinh nghiệm trong quá khứ.",
    "confusables": [],
    "examples": [
      {
        "ja": "富士山に登った＿＿。",
        "answer": "ことがあります",
        "pieces": [
          "富士山に",
          "登った",
          "ことがあります。"
        ],
        "vi": "Tôi đã từng leo núi Phú Sĩ."
      },
      {
        "ja": "すしを食べた＿＿。",
        "answer": "ことがありますか",
        "pieces": [
          "すしを",
          "食べた",
          "ことがありますか。"
        ],
        "vi": "Bạn đã từng ăn sushi chưa?"
      }
    ]
  },
  {
    "id": "tari",
    "pattern": "〜たり〜たりする",
    "level": 5,
    "form": "Vた + り、Vた + り + する",
    "meaning": "lúc thì … lúc thì",
    "note": "Liệt kê vài hành động tiêu biểu, không theo thứ tự.",
    "confusables": [],
    "examples": [
      {
        "ja": "休みの日は本を読ん＿＿、映画を見たりします。",
        "answer": "だり",
        "pieces": [
          "休みの日は",
          "本を読ん",
          "だり、",
          "映画を見たり",
          "します。"
        ],
        "vi": "Ngày nghỉ tôi lúc thì đọc sách, lúc thì xem phim."
      },
      {
        "ja": "週末は掃除をし＿＿、買い物をしたりしました。",
        "answer": "たり",
        "pieces": [
          "週末は",
          "掃除をし",
          "たり、",
          "買い物をしたり",
          "しました。"
        ],
        "vi": "Cuối tuần tôi dọn dẹp, đi mua sắm các thứ."
      }
    ]
  },
  {
    "id": "te-mo-ii",
    "pattern": "〜てもいい",
    "level": 5,
    "form": "Vて + もいい",
    "meaning": "được phép, … cũng được",
    "note": "Cho phép hoặc xin phép.",
    "confusables": [
      "te-wa-ikenai",
      "nakute-mo-ii"
    ],
    "examples": [
      {
        "ja": "ここでたばこを吸って＿＿ですか。",
        "answer": "もいい",
        "pieces": [
          "ここで",
          "たばこを",
          "吸って",
          "もいいですか。"
        ],
        "vi": "Tôi hút thuốc ở đây được không?"
      },
      {
        "ja": "このペンを使って＿＿ですよ。",
        "answer": "もいい",
        "pieces": [
          "このペンを",
          "使って",
          "もいいですよ。"
        ],
        "vi": "Bạn dùng cây bút này cũng được."
      }
    ]
  },
  {
    "id": "te-wa-ikenai",
    "pattern": "〜てはいけない",
    "level": 5,
    "form": "Vて + はいけない",
    "meaning": "không được (cấm)",
    "note": "Cấm đoán, quy định.",
    "confusables": [
      "te-mo-ii"
    ],
    "examples": [
      {
        "ja": "ここで写真を撮って＿＿。",
        "answer": "はいけません",
        "pieces": [
          "ここで",
          "写真を",
          "撮って",
          "はいけません。"
        ],
        "vi": "Không được chụp ảnh ở đây."
      },
      {
        "ja": "授業中に寝て＿＿。",
        "answer": "はいけない",
        "pieces": [
          "授業中に",
          "寝て",
          "はいけない。"
        ],
        "vi": "Không được ngủ trong giờ học."
      }
    ]
  },
  {
    "id": "te-iru",
    "pattern": "〜ている",
    "level": 5,
    "form": "Vて + いる",
    "meaning": "đang (làm)",
    "note": "Hành động đang diễn ra hoặc trạng thái kéo dài.",
    "confusables": [],
    "examples": [
      {
        "ja": "今、雨が降って＿＿。",
        "answer": "います",
        "pieces": [
          "今、",
          "雨が",
          "降って",
          "います。"
        ],
        "vi": "Bây giờ trời đang mưa."
      },
      {
        "ja": "弟は部屋で寝て＿＿。",
        "answer": "いる",
        "pieces": [
          "弟は",
          "部屋で",
          "寝て",
          "いる。"
        ],
        "vi": "Em trai đang ngủ trong phòng."
      }
    ]
  },
  {
    "id": "mae-ni",
    "pattern": "〜前に",
    "level": 5,
    "form": "V (từ điển) / Nの + 前に",
    "meaning": "trước khi",
    "note": "Hành động ở vế sau diễn ra trước hành động ở vế trước.",
    "confusables": [
      "ta-ato-de",
      "te-kara"
    ],
    "examples": [
      {
        "ja": "寝る＿＿、歯をみがきます。",
        "answer": "前に",
        "pieces": [
          "寝る",
          "前に、",
          "歯をみがきます。"
        ],
        "vi": "Tôi đánh răng trước khi đi ngủ."
      },
      {
        "ja": "食事の＿＿、手を洗いましょう。",
        "answer": "前に",
        "pieces": [
          "食事の",
          "前に、",
          "手を洗いましょう。"
        ],
        "vi": "Hãy rửa tay trước bữa ăn."
      }
    ]
  },
  {
    "id": "ta-ato-de",
    "pattern": "〜たあとで",
    "level": 5,
    "form": "Vた / Nの + あとで",
    "meaning": "sau khi",
    "note": "Hành động ở vế sau xảy ra sau hành động ở vế trước.",
    "confusables": [
      "mae-ni",
      "te-kara"
    ],
    "examples": [
      {
        "ja": "仕事が終わった＿＿、飲みに行きます。",
        "answer": "あとで",
        "pieces": [
          "仕事が終わった",
          "あとで、",
          "飲みに行きます。"
        ],
        "vi": "Sau khi xong việc, tôi đi uống."
      },
      {
        "ja": "授業の＿＿、先生に質問しました。",
        "answer": "あとで",
        "pieces": [
          "授業の",
          "あとで、",
          "先生に質問しました。"
        ],
        "vi": "Sau giờ học, tôi đã hỏi thầy."
      }
    ]
  },
  {
    "id": "te-kara",
    "pattern": "〜てから",
    "level": 5,
    "form": "Vて + から",
    "meaning": "… xong rồi mới",
    "note": "Nhấn mạnh thứ tự: làm xong việc trước rồi mới làm việc sau.",
    "confusables": [
      "ta-ato-de",
      "mae-ni"
    ],
    "examples": [
      {
        "ja": "宿題をして＿＿、遊びます。",
        "answer": "から",
        "pieces": [
          "宿題をして",
          "から、",
          "遊びます。"
        ],
        "vi": "Làm bài tập xong rồi mới chơi."
      },
      {
        "ja": "電話して＿＿、来てください。",
        "answer": "から",
        "pieces": [
          "電話して",
          "から、",
          "来てください。"
        ],
        "vi": "Hãy gọi điện xong rồi mới đến."
      }
    ]
  },
  {
    "id": "naide-kudasai",
    "pattern": "〜ないでください",
    "level": 5,
    "form": "Vない + でください",
    "meaning": "xin đừng",
    "note": "Yêu cầu người nghe không làm việc gì.",
    "confusables": [
      "te-kudasai"
    ],
    "examples": [
      {
        "ja": "ここに車を止め＿＿。",
        "answer": "ないでください",
        "pieces": [
          "ここに",
          "車を",
          "止め",
          "ないでください。"
        ],
        "vi": "Xin đừng đỗ xe ở đây."
      },
      {
        "ja": "どうぞ心配し＿＿。",
        "answer": "ないでください",
        "pieces": [
          "どうぞ",
          "心配し",
          "ないでください。"
        ],
        "vi": "Xin đừng lo lắng."
      }
    ]
  },
  {
    "id": "ga-hoshii",
    "pattern": "〜がほしい",
    "level": 5,
    "form": "N + が + ほしい",
    "meaning": "muốn có",
    "note": "Mong muốn sở hữu một vật; dùng cho bản thân người nói.",
    "confusables": [
      "tai"
    ],
    "examples": [
      {
        "ja": "新しいパソコンが＿＿です。",
        "answer": "ほしい",
        "pieces": [
          "新しい",
          "パソコンが",
          "ほしいです。"
        ],
        "vi": "Tôi muốn có máy tính mới."
      },
      {
        "ja": "今、何が一番＿＿ですか。",
        "answer": "ほしい",
        "pieces": [
          "今、",
          "何が",
          "一番",
          "ほしいですか。"
        ],
        "vi": "Bây giờ bạn muốn có gì nhất?"
      }
    ]
  },
  {
    "id": "ni-iku",
    "pattern": "〜に行く (mục đích)",
    "level": 5,
    "form": "Vます (bỏ ます) / N + に + 行く・来る",
    "meaning": "đi … để (mục đích)",
    "note": "Đi hoặc đến đâu đó để làm việc gì.",
    "confusables": [],
    "examples": [
      {
        "ja": "デパートへかばんを買い＿＿行きます。",
        "answer": "に",
        "pieces": [
          "デパートへ",
          "かばんを",
          "買い",
          "に",
          "行きます。"
        ],
        "vi": "Tôi đến trung tâm thương mại để mua cặp."
      },
      {
        "ja": "日本へ経済を勉強し＿＿来ました。",
        "answer": "に",
        "pieces": [
          "日本へ",
          "経済を",
          "勉強し",
          "に",
          "来ました。"
        ],
        "vi": "Tôi sang Nhật để học kinh tế."
      }
    ]
  },
  {
    "id": "deshou",
    "pattern": "〜でしょう",
    "level": 5,
    "form": "(thể thường) + でしょう",
    "meaning": "chắc là",
    "note": "Phỏng đoán, hoặc hỏi xác nhận nhẹ nhàng.",
    "confusables": [
      "kamoshirenai"
    ],
    "examples": [
      {
        "ja": "明日は晴れる＿＿。",
        "answer": "でしょう",
        "pieces": [
          "明日は",
          "晴れる",
          "でしょう。"
        ],
        "vi": "Ngày mai chắc là trời nắng."
      },
      {
        "ja": "あの人はたぶん学生＿＿。",
        "answer": "でしょう",
        "pieces": [
          "あの人は",
          "たぶん",
          "学生",
          "でしょう。"
        ],
        "vi": "Người đó chắc là sinh viên."
      }
    ]
  },
  {
    "id": "ga-suki",
    "pattern": "〜が好き",
    "level": 5,
    "form": "N + が + 好きだ",
    "meaning": "thích",
    "note": "Nói về sở thích; đối tượng đi với が, không dùng を.",
    "confusables": [
      "ga-jouzu"
    ],
    "examples": [
      {
        "ja": "私は音楽＿＿好きです。",
        "answer": "が",
        "pieces": [
          "私は",
          "音楽",
          "が",
          "好きです。"
        ],
        "vi": "Tôi thích âm nhạc."
      },
      {
        "ja": "妹はねこ＿＿大好きです。",
        "answer": "が",
        "pieces": [
          "妹は",
          "ねこ",
          "が",
          "大好きです。"
        ],
        "vi": "Em gái tôi rất thích mèo."
      }
    ]
  },
  {
    "id": "ga-jouzu",
    "pattern": "〜が上手",
    "level": 5,
    "form": "N + が + 上手だ",
    "meaning": "giỏi (kỹ năng)",
    "note": "Khen kỹ năng của người khác; nói về mình thì dùng 得意.",
    "confusables": [
      "ga-suki"
    ],
    "examples": [
      {
        "ja": "リンさんは料理が＿＿です。",
        "answer": "上手",
        "pieces": [
          "リンさんは",
          "料理が",
          "上手です。"
        ],
        "vi": "Chị Linh nấu ăn giỏi."
      },
      {
        "ja": "兄は歌がとても＿＿だ。",
        "answer": "上手",
        "pieces": [
          "兄は",
          "歌が",
          "とても",
          "上手だ。"
        ],
        "vi": "Anh trai tôi hát rất hay."
      }
    ]
  },
  {
    "id": "mada-te-inai",
    "pattern": "まだ〜ていない",
    "level": 5,
    "form": "まだ + Vて + いない",
    "meaning": "vẫn chưa",
    "note": "Việc dự định làm nhưng đến lúc nói vẫn chưa làm.",
    "confusables": [
      "mou-ta"
    ],
    "examples": [
      {
        "ja": "レポートは＿＿書いていません。",
        "answer": "まだ",
        "pieces": [
          "レポートは",
          "まだ",
          "書いて",
          "いません。"
        ],
        "vi": "Tôi vẫn chưa viết báo cáo."
      },
      {
        "ja": "その映画は＿＿見ていません。",
        "answer": "まだ",
        "pieces": [
          "その映画は",
          "まだ",
          "見て",
          "いません。"
        ],
        "vi": "Tôi vẫn chưa xem bộ phim đó."
      }
    ]
  },
  {
    "id": "mou-ta",
    "pattern": "もう〜た",
    "level": 5,
    "form": "もう + Vました / Vた",
    "meaning": "đã … rồi",
    "note": "Việc đã hoàn thành tính đến lúc nói.",
    "confusables": [
      "mada-te-inai"
    ],
    "examples": [
      {
        "ja": "宿題は＿＿終わりました。",
        "answer": "もう",
        "pieces": [
          "宿題は",
          "もう",
          "終わりました。"
        ],
        "vi": "Bài tập tôi đã làm xong rồi."
      },
      {
        "ja": "バスは＿＿出ました。",
        "answer": "もう",
        "pieces": [
          "バスは",
          "もう",
          "出ました。"
        ],
        "vi": "Xe buýt đã chạy rồi."
      }
    ]
  },
  {
    "id": "ni-naru",
    "pattern": "〜になる・〜くなる",
    "level": 5,
    "form": "N / Na + に + なる; A (bỏ い) + く + なる",
    "meaning": "trở thành",
    "note": "Sự thay đổi trạng thái.",
    "confusables": [
      "you-ni-naru"
    ],
    "examples": [
      {
        "ja": "将来、医者＿＿なりたいです。",
        "answer": "に",
        "pieces": [
          "将来、",
          "医者",
          "に",
          "なりたいです。"
        ],
        "vi": "Tương lai tôi muốn trở thành bác sĩ."
      },
      {
        "ja": "部屋がきれい＿＿なりました。",
        "answer": "に",
        "pieces": [
          "部屋が",
          "きれい",
          "に",
          "なりました。"
        ],
        "vi": "Căn phòng đã sạch sẽ rồi."
      }
    ]
  },
  {
    "id": "to-omou",
    "pattern": "〜と思う",
    "level": 5,
    "form": "(thể thường) + と思う",
    "meaning": "nghĩ rằng",
    "note": "Nêu ý kiến hoặc phỏng đoán của người nói.",
    "confusables": [
      "to-iimasu"
    ],
    "examples": [
      {
        "ja": "この本はおもしろい＿＿。",
        "answer": "と思います",
        "pieces": [
          "この本は",
          "おもしろい",
          "と思います。"
        ],
        "vi": "Tôi nghĩ cuốn sách này hay."
      },
      {
        "ja": "明日は雨が降る＿＿。",
        "answer": "と思います",
        "pieces": [
          "明日は",
          "雨が降る",
          "と思います。"
        ],
        "vi": "Tôi nghĩ ngày mai trời mưa."
      }
    ]
  },
  {
    "id": "to-iimasu",
    "pattern": "〜と言う",
    "level": 5,
    "form": "(trích dẫn) + と言う",
    "meaning": "nói rằng",
    "note": "Trích dẫn lời nói của ai đó.",
    "confusables": [
      "to-omou"
    ],
    "examples": [
      {
        "ja": "先生は明日テストがある＿＿。",
        "answer": "と言いました",
        "pieces": [
          "先生は",
          "明日テストがある",
          "と言いました。"
        ],
        "vi": "Thầy nói rằng ngày mai có bài kiểm tra."
      },
      {
        "ja": "母は早く帰りなさい＿＿。",
        "answer": "と言った",
        "pieces": [
          "母は",
          "早く帰りなさい",
          "と言った。"
        ],
        "vi": "Mẹ bảo tôi về sớm."
      }
    ]
  },
  {
    "id": "toki",
    "pattern": "〜とき",
    "level": 5,
    "form": "V / Aい / Naな / Nの + とき",
    "meaning": "khi",
    "note": "Thời điểm xảy ra hành động hoặc trạng thái.",
    "confusables": [
      "mae-ni"
    ],
    "examples": [
      {
        "ja": "子どもの＿＿、海の近くに住んでいました。",
        "answer": "とき",
        "pieces": [
          "子どもの",
          "とき、",
          "海の近くに住んでいました。"
        ],
        "vi": "Khi còn nhỏ, tôi sống gần biển."
      },
      {
        "ja": "道が分からない＿＿、地図を見ます。",
        "answer": "とき",
        "pieces": [
          "道が",
          "分からない",
          "とき、",
          "地図を見ます。"
        ],
        "vi": "Khi không biết đường, tôi xem bản đồ."
      }
    ]
  },
  {
    "id": "dake",
    "pattern": "〜だけ",
    "level": 5,
    "form": "N / (thể thường) + だけ",
    "meaning": "chỉ",
    "note": "Giới hạn phạm vi; dùng được với câu khẳng định.",
    "confusables": [
      "shika-nai"
    ],
    "examples": [
      {
        "ja": "昨日は三時間＿＿寝ました。",
        "answer": "だけ",
        "pieces": [
          "昨日は",
          "三時間",
          "だけ",
          "寝ました。"
        ],
        "vi": "Hôm qua tôi chỉ ngủ ba tiếng."
      },
      {
        "ja": "一つ＿＿質問があります。",
        "answer": "だけ",
        "pieces": [
          "一つ",
          "だけ",
          "質問があります。"
        ],
        "vi": "Tôi chỉ có một câu hỏi."
      }
    ]
  },
  {
    "id": "mo",
    "pattern": "〜も",
    "level": 5,
    "form": "N + も",
    "meaning": "cũng",
    "note": "Thêm một đối tượng giống với điều đã nói.",
    "confusables": [],
    "examples": [
      {
        "ja": "私＿＿学生です。",
        "answer": "も",
        "pieces": [
          "私",
          "も",
          "学生です。"
        ],
        "vi": "Tôi cũng là sinh viên."
      },
      {
        "ja": "姉は英語＿＿話せます。",
        "answer": "も",
        "pieces": [
          "姉は",
          "英語",
          "も",
          "話せます。"
        ],
        "vi": "Chị tôi cũng nói được tiếng Anh."
      }
    ]
  },
  {
    "id": "de-basho",
    "pattern": "〜で (nơi chốn)",
    "level": 5,
    "form": "N (nơi chốn) + で",
    "meaning": "tại (nơi diễn ra hành động)",
    "note": "Nơi mà hành động diễn ra.",
    "confusables": [
      "ni-ga-aru",
      "de-shudan"
    ],
    "examples": [
      {
        "ja": "図書館＿＿勉強します。",
        "answer": "で",
        "pieces": [
          "図書館",
          "で",
          "勉強します。"
        ],
        "vi": "Tôi học ở thư viện."
      },
      {
        "ja": "公園＿＿子どもが遊んでいます。",
        "answer": "で",
        "pieces": [
          "公園",
          "で",
          "子どもが",
          "遊んでいます。"
        ],
        "vi": "Trẻ con đang chơi ở công viên."
      }
    ]
  },
  {
    "id": "de-shudan",
    "pattern": "〜で (phương tiện)",
    "level": 5,
    "form": "N (phương tiện) + で",
    "meaning": "bằng (phương tiện)",
    "note": "Phương tiện, công cụ hoặc cách thức.",
    "confusables": [
      "de-basho"
    ],
    "examples": [
      {
        "ja": "毎日自転車＿＿学校へ行きます。",
        "answer": "で",
        "pieces": [
          "毎日",
          "自転車",
          "で",
          "学校へ行きます。"
        ],
        "vi": "Ngày nào tôi cũng đi học bằng xe đạp."
      },
      {
        "ja": "日本語＿＿手紙を書きました。",
        "answer": "で",
        "pieces": [
          "日本語",
          "で",
          "手紙を書きました。"
        ],
        "vi": "Tôi đã viết thư bằng tiếng Nhật."
      }
    ]
  },
  {
    "id": "ni-jikan",
    "pattern": "〜に (thời điểm)",
    "level": 5,
    "form": "N (thời điểm) + に",
    "meaning": "vào (thời điểm)",
    "note": "Thời điểm cụ thể xảy ra hành động.",
    "confusables": [],
    "examples": [
      {
        "ja": "毎朝六時＿＿起きます。",
        "answer": "に",
        "pieces": [
          "毎朝",
          "六時",
          "に",
          "起きます。"
        ],
        "vi": "Mỗi sáng tôi dậy lúc 6 giờ."
      },
      {
        "ja": "日曜日＿＿友達と会います。",
        "answer": "に",
        "pieces": [
          "日曜日",
          "に",
          "友達と会います。"
        ],
        "vi": "Tôi gặp bạn vào chủ nhật."
      }
    ]
  },
  {
    "id": "to-issho",
    "pattern": "〜と (cùng với)",
    "level": 5,
    "form": "N + と (一緒に)",
    "meaning": "cùng với",
    "note": "Người cùng làm hành động.",
    "confusables": [],
    "examples": [
      {
        "ja": "家族＿＿旅行しました。",
        "answer": "と",
        "pieces": [
          "家族",
          "と",
          "旅行しました。"
        ],
        "vi": "Tôi đã đi du lịch cùng gia đình."
      },
      {
        "ja": "友達＿＿一緒に勉強します。",
        "answer": "と",
        "pieces": [
          "友達",
          "と",
          "一緒に",
          "勉強します。"
        ],
        "vi": "Tôi học cùng với bạn."
      }
    ]
  },
  {
    "id": "ya-nado",
    "pattern": "〜や〜など",
    "level": 5,
    "form": "N1 + や + N2 + など",
    "meaning": "và … v.v.",
    "note": "Liệt kê vài ví dụ tiêu biểu, ngụ ý vẫn còn nữa.",
    "confusables": [],
    "examples": [
      {
        "ja": "かばんに本＿＿ノートなどがあります。",
        "answer": "や",
        "pieces": [
          "かばんに",
          "本",
          "や",
          "ノートなどが",
          "あります。"
        ],
        "vi": "Trong cặp có sách, vở, v.v."
      },
      {
        "ja": "りんご＿＿バナナを買いました。",
        "answer": "や",
        "pieces": [
          "りんご",
          "や",
          "バナナを",
          "買いました。"
        ],
        "vi": "Tôi đã mua táo, chuối các thứ."
      }
    ]
  },
  {
    "id": "ka-ka",
    "pattern": "〜か〜",
    "level": 5,
    "form": "N1 + か + N2",
    "meaning": "hoặc, hay (lựa chọn)",
    "note": "Chọn một trong hai hay nhiều thứ.",
    "confusables": [],
    "examples": [
      {
        "ja": "コーヒー＿＿紅茶をお願いします。",
        "answer": "か",
        "pieces": [
          "コーヒー",
          "か",
          "紅茶を",
          "お願いします。"
        ],
        "vi": "Cho tôi cà phê hoặc trà đen."
      },
      {
        "ja": "バス＿＿電車で行きます。",
        "answer": "か",
        "pieces": [
          "バス",
          "か",
          "電車で",
          "行きます。"
        ],
        "vi": "Tôi đi bằng xe buýt hoặc tàu điện."
      }
    ]
  },
  {
    "id": "kute",
    "pattern": "〜くて・〜で",
    "level": 5,
    "form": "A (bỏ い) + くて / Na・N + で",
    "meaning": "… và (nối tính từ)",
    "note": "Nối hai tính từ, hoặc nêu lý do nhẹ.",
    "confusables": [],
    "examples": [
      {
        "ja": "この部屋は広＿＿、明るいです。",
        "answer": "くて",
        "pieces": [
          "この部屋は",
          "広",
          "くて、",
          "明るいです。"
        ],
        "vi": "Căn phòng này rộng và sáng."
      },
      {
        "ja": "彼はやさし＿＿、おもしろい人です。",
        "answer": "くて",
        "pieces": [
          "彼は",
          "やさし",
          "くて、",
          "おもしろい人です。"
        ],
        "vi": "Anh ấy là người hiền và vui tính."
      }
    ]
  },
  {
    "id": "ga-demo",
    "pattern": "〜が (nhưng)",
    "level": 5,
    "form": "(câu) + が、(câu)",
    "meaning": "nhưng",
    "note": "Nối hai vế đối lập; lịch sự hơn けど.",
    "confusables": [
      "noni"
    ],
    "examples": [
      {
        "ja": "この店は高いです＿＿、おいしいです。",
        "answer": "が",
        "pieces": [
          "この店は",
          "高いです",
          "が、",
          "おいしいです。"
        ],
        "vi": "Quán này đắt nhưng ngon."
      },
      {
        "ja": "日本語は難しいです＿＿、おもしろいです。",
        "answer": "が",
        "pieces": [
          "日本語は",
          "難しいです",
          "が、",
          "おもしろいです。"
        ],
        "vi": "Tiếng Nhật khó nhưng thú vị."
      }
    ]
  },
  {
    "id": "ni-suru",
    "pattern": "〜にする",
    "level": 5,
    "form": "N + に + する",
    "meaning": "chọn (lấy)",
    "note": "Chọn, quyết định một thứ, nhất là khi gọi món hay mua đồ.",
    "confusables": [
      "koto-ni-suru"
    ],
    "examples": [
      {
        "ja": "私はコーヒー＿＿。",
        "answer": "にします",
        "pieces": [
          "私は",
          "コーヒー",
          "にします。"
        ],
        "vi": "Tôi chọn cà phê."
      },
      {
        "ja": "誕生日のプレゼントは時計＿＿。",
        "answer": "にしました",
        "pieces": [
          "誕生日のプレゼントは",
          "時計",
          "にしました。"
        ],
        "vi": "Quà sinh nhật thì tôi đã chọn đồng hồ."
      }
    ]
  },
  {
    "id": "ni-ga-aru",
    "pattern": "〜に〜がある・いる",
    "level": 5,
    "form": "N (nơi chốn) + に + N + がある / いる",
    "meaning": "ở … có",
    "note": "Sự tồn tại; ある cho đồ vật, いる cho người và động vật.",
    "confusables": [
      "de-basho"
    ],
    "examples": [
      {
        "ja": "机の上＿＿本があります。",
        "answer": "に",
        "pieces": [
          "机の上",
          "に",
          "本が",
          "あります。"
        ],
        "vi": "Trên bàn có quyển sách."
      },
      {
        "ja": "公園＿＿子どもがいます。",
        "answer": "に",
        "pieces": [
          "公園",
          "に",
          "子どもが",
          "います。"
        ],
        "vi": "Ở công viên có trẻ con."
      }
    ]
  },
  {
    "id": "nani-mo-nai",
    "pattern": "何も〜ない",
    "level": 5,
    "form": "何も + V (phủ định)",
    "meaning": "không … gì cả",
    "note": "Phủ định hoàn toàn về sự vật.",
    "confusables": [
      "zenzen-nai"
    ],
    "examples": [
      {
        "ja": "朝から＿＿食べていません。",
        "answer": "何も",
        "pieces": [
          "朝から",
          "何も",
          "食べていません。"
        ],
        "vi": "Từ sáng tôi chưa ăn gì cả."
      },
      {
        "ja": "冷蔵庫に＿＿ありません。",
        "answer": "何も",
        "pieces": [
          "冷蔵庫に",
          "何も",
          "ありません。"
        ],
        "vi": "Trong tủ lạnh không có gì cả."
      }
    ]
  },
  {
    "id": "zenzen-nai",
    "pattern": "全然〜ない",
    "level": 5,
    "form": "全然 + V / A (phủ định)",
    "meaning": "hoàn toàn không",
    "note": "Phủ định mạnh về mức độ.",
    "confusables": [
      "amari-nai",
      "nani-mo-nai"
    ],
    "examples": [
      {
        "ja": "この映画は＿＿おもしろくない。",
        "answer": "全然",
        "pieces": [
          "この映画は",
          "全然",
          "おもしろくない。"
        ],
        "vi": "Bộ phim này chẳng hay chút nào."
      },
      {
        "ja": "テストの問題が＿＿分かりませんでした。",
        "answer": "全然",
        "pieces": [
          "テストの問題が",
          "全然",
          "分かりませんでした。"
        ],
        "vi": "Tôi hoàn toàn không hiểu đề kiểm tra."
      }
    ]
  },
  {
    "id": "amari-nai",
    "pattern": "あまり〜ない",
    "level": 5,
    "form": "あまり + V / A (phủ định)",
    "meaning": "không … lắm",
    "note": "Phủ định nhẹ về mức độ.",
    "confusables": [
      "zenzen-nai"
    ],
    "examples": [
      {
        "ja": "今日は＿＿寒くないです。",
        "answer": "あまり",
        "pieces": [
          "今日は",
          "あまり",
          "寒くないです。"
        ],
        "vi": "Hôm nay không lạnh lắm."
      },
      {
        "ja": "私はお酒を＿＿飲みません。",
        "answer": "あまり",
        "pieces": [
          "私は",
          "お酒を",
          "あまり",
          "飲みません。"
        ],
        "vi": "Tôi không uống rượu nhiều lắm."
      }
    ]
  },
  {
    "id": "hodo-nai",
    "pattern": "〜ほど〜ない",
    "level": 5,
    "form": "N1 は N2 + ほど + A (phủ định)",
    "meaning": "không … bằng",
    "note": "So sánh: N1 không đạt tới mức như N2.",
    "confusables": [
      "yori-hou"
    ],
    "examples": [
      {
        "ja": "今年の夏は去年＿＿暑くない。",
        "answer": "ほど",
        "pieces": [
          "今年の夏は",
          "去年",
          "ほど",
          "暑くない。"
        ],
        "vi": "Mùa hè năm nay không nóng bằng năm ngoái."
      },
      {
        "ja": "この店はあの店＿＿高くないです。",
        "answer": "ほど",
        "pieces": [
          "この店は",
          "あの店",
          "ほど",
          "高くないです。"
        ],
        "vi": "Quán này không đắt bằng quán kia."
      }
    ]
  },
  {
    "id": "wo-kudasai",
    "pattern": "〜をください",
    "level": 5,
    "form": "N + を + (số lượng) + ください",
    "meaning": "cho tôi (xin)",
    "note": "Yêu cầu một đồ vật, nhất là khi mua hàng hay gọi món.",
    "confusables": [
      "ga-hoshii"
    ],
    "examples": [
      {
        "ja": "りんごを三つ＿＿。",
        "answer": "ください",
        "pieces": [
          "りんごを",
          "三つ",
          "ください。"
        ],
        "vi": "Cho tôi ba quả táo."
      },
      {
        "ja": "水を一杯＿＿。",
        "answer": "ください",
        "pieces": [
          "水を",
          "一杯",
          "ください。"
        ],
        "vi": "Cho tôi một cốc nước."
      }
    ]
  },
  {
    "id": "ni-ageru",
    "pattern": "〜にあげる",
    "level": 5,
    "form": "N (người) + に + N + を + あげる",
    "meaning": "tặng (ai)",
    "note": "Tặng đồ cho người khác (người nhận không phải người nói).",
    "confusables": [
      "ni-morau",
      "te-ageru"
    ],
    "examples": [
      {
        "ja": "母に花を＿＿。",
        "answer": "あげました",
        "pieces": [
          "母に",
          "花を",
          "あげました。"
        ],
        "vi": "Tôi đã tặng hoa cho mẹ."
      },
      {
        "ja": "友達に本を＿＿。",
        "answer": "あげます",
        "pieces": [
          "友達に",
          "本を",
          "あげます。"
        ],
        "vi": "Tôi tặng sách cho bạn."
      }
    ]
  },
  {
    "id": "ni-morau",
    "pattern": "〜にもらう",
    "level": 5,
    "form": "N (người) + に / から + N + を + もらう",
    "meaning": "nhận (từ ai)",
    "note": "Người nói nhận đồ từ người khác.",
    "confusables": [
      "ni-ageru",
      "te-morau"
    ],
    "examples": [
      {
        "ja": "父に時計を＿＿。",
        "answer": "もらいました",
        "pieces": [
          "父に",
          "時計を",
          "もらいました。"
        ],
        "vi": "Tôi được bố cho đồng hồ."
      },
      {
        "ja": "友達から手紙を＿＿。",
        "answer": "もらった",
        "pieces": [
          "友達から",
          "手紙を",
          "もらった。"
        ],
        "vi": "Tôi nhận được thư từ bạn."
      }
    ]
  },
  {
    "id": "no-shoyuu",
    "pattern": "〜の",
    "level": 5,
    "form": "N1 + の + N2",
    "meaning": "của (sở hữu)",
    "note": "Nối hai danh từ: sở hữu, thuộc tính hoặc nguồn gốc.",
    "confusables": [],
    "examples": [
      {
        "ja": "これは私＿＿かさです。",
        "answer": "の",
        "pieces": [
          "これは",
          "私",
          "の",
          "かさです。"
        ],
        "vi": "Đây là cái ô của tôi."
      },
      {
        "ja": "日本＿＿車は人気があります。",
        "answer": "の",
        "pieces": [
          "日本",
          "の",
          "車は",
          "人気があります。"
        ],
        "vi": "Xe hơi của Nhật được ưa chuộng."
      }
    ]
  },
  {
    "id": "nagara",
    "pattern": "〜ながら",
    "level": 4,
    "form": "Vます(bỏ ます) + ながら",
    "meaning": "vừa … vừa …",
    "note": "Hai hành động diễn ra cùng lúc; hành động chính đặt ở vế sau.",
    "confusables": [],
    "examples": [
      {
        "ja": "テレビを見＿＿勉強します。",
        "answer": "ながら",
        "pieces": [
          "テレビを",
          "見",
          "ながら",
          "勉強します。"
        ],
        "vi": "Tôi vừa xem tivi vừa học."
      },
      {
        "ja": "歩き＿＿電話するのは危ないです。",
        "answer": "ながら",
        "pieces": [
          "歩き",
          "ながら",
          "電話するのは",
          "危ないです。"
        ],
        "vi": "Vừa đi bộ vừa gọi điện thoại thì nguy hiểm."
      }
    ]
  },
  {
    "id": "tame-ni",
    "pattern": "〜ために",
    "level": 4,
    "form": "V(từ điển) / Nの + ために",
    "meaning": "để (mục đích)",
    "note": "Chỉ mục đích mà người nói chủ động hướng tới; hai vế cùng chủ ngữ.",
    "confusables": [
      "you-ni",
      "made-ni"
    ],
    "examples": [
      {
        "ja": "日本で働く＿＿、日本語を勉強しています。",
        "answer": "ために",
        "pieces": [
          "日本で",
          "働く",
          "ために、",
          "日本語を勉強しています。"
        ],
        "vi": "Tôi học tiếng Nhật để làm việc ở Nhật."
      },
      {
        "ja": "健康の＿＿、毎日歩きます。",
        "answer": "ために",
        "pieces": [
          "健康の",
          "ために、",
          "毎日",
          "歩きます。"
        ],
        "vi": "Tôi đi bộ mỗi ngày vì sức khỏe."
      }
    ]
  },
  {
    "id": "you-ni",
    "pattern": "〜ように",
    "level": 4,
    "form": "V(từ điển) / Vない + ように",
    "meaning": "sao cho, để có thể",
    "note": "Mục đích là một trạng thái không tự kiểm soát được, thường đi với động từ khả năng hoặc thể phủ định.",
    "confusables": [
      "tame-ni"
    ],
    "examples": [
      {
        "ja": "忘れない＿＿、メモを書きます。",
        "answer": "ように",
        "pieces": [
          "忘れない",
          "ように、",
          "メモを",
          "書きます。"
        ],
        "vi": "Tôi ghi chú để không quên."
      },
      {
        "ja": "よく見える＿＿、前に行きました。",
        "answer": "ように",
        "pieces": [
          "よく",
          "見える",
          "ように、",
          "前に行きました。"
        ],
        "vi": "Tôi lên phía trước để nhìn rõ."
      }
    ]
  },
  {
    "id": "te-shimau",
    "pattern": "〜てしまう",
    "level": 4,
    "form": "Vて + しまう",
    "meaning": "lỡ …, … mất rồi",
    "note": "Hành động đã xong hoàn toàn, thường kèm cảm giác tiếc nuối; văn nói hay rút thành 〜ちゃう.",
    "confusables": [
      "te-oku",
      "te-aru",
      "te-miru",
      "te-kureru",
      "te-ageru",
      "te-morau",
      "te-iku",
      "te-kuru",
      "te-itadaku",
      "te-kudasaru",
      "te-sashiageru",
      "te-mo-kamawanai",
      "te-yokatta",
      "te-iru-tokoro"
    ],
    "examples": [
      {
        "ja": "宿題を忘れて＿＿。",
        "answer": "しまいました",
        "pieces": [
          "宿題を",
          "忘れて",
          "しまいました。"
        ],
        "vi": "Tôi lỡ quên bài tập mất rồi."
      },
      {
        "ja": "ケーキを一人で食べて＿＿。",
        "answer": "しまった",
        "pieces": [
          "ケーキを",
          "一人で",
          "食べて",
          "しまった。"
        ],
        "vi": "Tôi lỡ ăn hết cái bánh một mình mất rồi."
      }
    ]
  },
  {
    "id": "te-oku",
    "pattern": "〜ておく",
    "level": 4,
    "form": "Vて + おく",
    "meaning": "làm sẵn, làm trước",
    "note": "Làm trước để chuẩn bị cho việc sau, hoặc để nguyên trạng thái đó.",
    "confusables": [
      "te-aru",
      "te-miru",
      "te-kureru",
      "te-ageru",
      "te-morau",
      "te-iku",
      "te-kuru",
      "te-itadaku",
      "te-kudasaru",
      "te-sashiageru",
      "te-mo-kamawanai",
      "te-yokatta",
      "te-iru-tokoro"
    ],
    "examples": [
      {
        "ja": "旅行の前にホテルを予約して＿＿。",
        "answer": "おきます",
        "pieces": [
          "旅行の前に",
          "ホテルを",
          "予約して",
          "おきます。"
        ],
        "vi": "Trước chuyến du lịch, tôi đặt khách sạn trước."
      },
      {
        "ja": "使ったはさみは元の場所に戻して＿＿ください。",
        "answer": "おいて",
        "pieces": [
          "使った",
          "はさみは",
          "元の場所に戻して",
          "おいてください。"
        ],
        "vi": "Kéo dùng xong thì hãy để lại chỗ cũ."
      }
    ]
  },
  {
    "id": "te-aru",
    "pattern": "〜てある",
    "level": 4,
    "form": "Vて (tha động từ) + ある",
    "meaning": "đã được … sẵn (trạng thái)",
    "note": "Trạng thái là kết quả của hành động có chủ ý của ai đó; dùng với tha động từ.",
    "confusables": [
      "te-oku",
      "te-miru",
      "te-kureru",
      "te-ageru",
      "te-morau",
      "te-iku",
      "te-kuru",
      "te-itadaku",
      "te-kudasaru",
      "te-sashiageru",
      "te-mo-kamawanai",
      "te-yokatta",
      "te-iru-tokoro"
    ],
    "examples": [
      {
        "ja": "黒板に名前が書いて＿＿。",
        "answer": "あります",
        "pieces": [
          "黒板に",
          "名前が",
          "書いて",
          "あります。"
        ],
        "vi": "Tên đã được viết sẵn trên bảng."
      },
      {
        "ja": "窓が開けて＿＿ので、涼しいです。",
        "answer": "ある",
        "pieces": [
          "窓が",
          "開けて",
          "あるので、",
          "涼しいです。"
        ],
        "vi": "Cửa sổ được mở sẵn nên mát."
      }
    ]
  },
  {
    "id": "te-miru",
    "pattern": "〜てみる",
    "level": 4,
    "form": "Vて + みる",
    "meaning": "thử làm",
    "note": "Làm thử một việc để biết kết quả ra sao.",
    "confusables": [
      "tara-dou",
      "te-kureru",
      "te-ageru",
      "te-morau",
      "te-iku",
      "te-kuru",
      "te-itadaku",
      "te-kudasaru",
      "te-sashiageru",
      "te-mo-kamawanai",
      "te-yokatta",
      "te-iru-tokoro"
    ],
    "examples": [
      {
        "ja": "この服を着て＿＿いいですか。",
        "answer": "みても",
        "pieces": [
          "この",
          "服を",
          "着て",
          "みても",
          "いいですか。"
        ],
        "vi": "Tôi mặc thử bộ đồ này được không?"
      },
      {
        "ja": "日本の料理を作って＿＿。",
        "answer": "みました",
        "pieces": [
          "日本の",
          "料理を",
          "作って",
          "みました。"
        ],
        "vi": "Tôi đã thử nấu món ăn Nhật."
      }
    ]
  },
  {
    "id": "tara",
    "pattern": "〜たら",
    "level": 4,
    "form": "Vた / Aかった / Nだった + ら",
    "meaning": "nếu … thì, khi … thì",
    "note": "Điều kiện hoặc thời điểm; vế sau có thể là ý chí, nhờ vả. Dùng được rộng nhất trong các thể điều kiện.",
    "confusables": [
      "ba",
      "to-joken",
      "nara"
    ],
    "examples": [
      {
        "ja": "駅に着い＿＿、電話してください。",
        "answer": "たら",
        "pieces": [
          "駅に",
          "着い",
          "たら、",
          "電話してください。"
        ],
        "vi": "Khi đến ga thì hãy gọi điện cho tôi."
      },
      {
        "ja": "雨が降っ＿＿、行きません。",
        "answer": "たら",
        "pieces": [
          "雨が",
          "降っ",
          "たら、",
          "行きません。"
        ],
        "vi": "Nếu trời mưa thì tôi không đi."
      }
    ]
  },
  {
    "id": "ba",
    "pattern": "〜ば",
    "level": 4,
    "form": "V (thể ば) / Aければ",
    "meaning": "nếu (giả định)",
    "note": "Điều kiện cần để vế sau xảy ra; hay dùng khi nói chung chung hoặc khuyên bảo.",
    "confusables": [
      "tara",
      "to-joken"
    ],
    "examples": [
      {
        "ja": "安けれ＿＿、買います。",
        "answer": "ば",
        "pieces": [
          "安けれ",
          "ば、",
          "買います。"
        ],
        "vi": "Nếu rẻ thì tôi mua."
      },
      {
        "ja": "毎日練習すれ＿＿、上手になります。",
        "answer": "ば",
        "pieces": [
          "毎日",
          "練習すれ",
          "ば、",
          "上手になります。"
        ],
        "vi": "Nếu luyện tập mỗi ngày thì sẽ giỏi lên."
      }
    ]
  },
  {
    "id": "to-joken",
    "pattern": "〜と (điều kiện)",
    "level": 4,
    "form": "V (từ điển) + と",
    "meaning": "hễ … là",
    "note": "Kết quả tất yếu, tự nhiên hoặc thói quen; vế sau không dùng ý chí, nhờ vả.",
    "confusables": [
      "tara",
      "ba",
      "made-ni",
      "baai"
    ],
    "examples": [
      {
        "ja": "このボタンを押す＿＿、お茶が出ます。",
        "answer": "と",
        "pieces": [
          "このボタンを",
          "押す",
          "と、",
          "お茶が出ます。"
        ],
        "vi": "Hễ ấn nút này là trà chảy ra."
      },
      {
        "ja": "春になる＿＿、暖かくなります。",
        "answer": "と",
        "pieces": [
          "春に",
          "なる",
          "と、",
          "暖かくなります。"
        ],
        "vi": "Hễ sang xuân là trời ấm lên."
      }
    ]
  },
  {
    "id": "nara",
    "pattern": "〜なら",
    "level": 4,
    "form": "N / V (thể thường) + なら",
    "meaning": "nếu là … thì",
    "note": "Lấy điều người kia vừa nói làm chủ đề rồi khuyên hoặc nêu ý kiến.",
    "confusables": [
      "tara",
      "no-wa"
    ],
    "examples": [
      {
        "ja": "日本料理＿＿、あの店がいいですよ。",
        "answer": "なら",
        "pieces": [
          "日本料理",
          "なら、",
          "あの店が",
          "いいですよ。"
        ],
        "vi": "Nếu là món Nhật thì quán kia ngon đấy."
      },
      {
        "ja": "京都へ行く＿＿、秋が一番です。",
        "answer": "なら",
        "pieces": [
          "京都へ",
          "行く",
          "なら、",
          "秋が一番です。"
        ],
        "vi": "Nếu đi Kyoto thì mùa thu là đẹp nhất."
      }
    ]
  },
  {
    "id": "noni",
    "pattern": "〜のに",
    "level": 4,
    "form": "(thể thường) / Naな / Nな + のに",
    "meaning": "vậy mà, thế mà",
    "note": "Kết quả trái với mong đợi, thường kèm bất mãn hoặc tiếc nuối.",
    "confusables": [
      "node",
      "te-mo"
    ],
    "examples": [
      {
        "ja": "たくさん勉強した＿＿、試験に落ちました。",
        "answer": "のに",
        "pieces": [
          "たくさん",
          "勉強した",
          "のに、",
          "試験に落ちました。"
        ],
        "vi": "Học nhiều vậy mà vẫn trượt kỳ thi."
      },
      {
        "ja": "約束した＿＿、彼は来ませんでした。",
        "answer": "のに",
        "pieces": [
          "約束した",
          "のに、",
          "彼は来ませんでした。"
        ],
        "vi": "Đã hứa rồi thế mà anh ấy không đến."
      }
    ]
  },
  {
    "id": "node",
    "pattern": "〜ので",
    "level": 4,
    "form": "(thể thường) / Naな / Nな + ので",
    "meaning": "vì … nên (khách quan)",
    "note": "Nêu lý do nhẹ nhàng, khách quan; lịch sự hơn から.",
    "confusables": [
      "noni"
    ],
    "examples": [
      {
        "ja": "熱がある＿＿、今日は休みます。",
        "answer": "ので",
        "pieces": [
          "熱が",
          "ある",
          "ので、",
          "今日は休みます。"
        ],
        "vi": "Vì bị sốt nên hôm nay tôi nghỉ."
      },
      {
        "ja": "電車が止まった＿＿、遅れました。",
        "answer": "ので",
        "pieces": [
          "電車が",
          "止まった",
          "ので、",
          "遅れました。"
        ],
        "vi": "Vì tàu dừng nên tôi đến muộn."
      }
    ]
  },
  {
    "id": "shi",
    "pattern": "〜し",
    "level": 4,
    "form": "(thể thường) + し",
    "meaning": "nào là … nào là, vừa … lại",
    "note": "Liệt kê nhiều lý do hoặc đặc điểm cùng hướng.",
    "confusables": [
      "aida",
      "node"
    ],
    "examples": [
      {
        "ja": "この店は安い＿＿、おいしいです。",
        "answer": "し",
        "pieces": [
          "この店は",
          "安い",
          "し、",
          "おいしいです。"
        ],
        "vi": "Quán này vừa rẻ lại ngon."
      },
      {
        "ja": "雨も降っている＿＿、今日は出かけません。",
        "answer": "し",
        "pieces": [
          "雨も",
          "降っている",
          "し、",
          "今日は出かけません。"
        ],
        "vi": "Trời lại đang mưa nữa, nên hôm nay tôi không ra ngoài."
      }
    ]
  },
  {
    "id": "sou-yotai",
    "pattern": "〜そうだ (trông có vẻ)",
    "level": 4,
    "form": "Vます (bỏ ます) / A (bỏ い) / Na + そうだ",
    "meaning": "trông có vẻ",
    "note": "Phán đoán dựa trên những gì nhìn thấy trước mắt.",
    "confusables": [
      "sou-denbun",
      "you-da",
      "rashii"
    ],
    "examples": [
      {
        "ja": "このケーキはおいし＿＿ですね。",
        "answer": "そう",
        "pieces": [
          "このケーキは",
          "おいし",
          "そうですね。"
        ],
        "vi": "Cái bánh này trông có vẻ ngon nhỉ."
      },
      {
        "ja": "空が暗くて、雨が降り＿＿です。",
        "answer": "そう",
        "pieces": [
          "空が暗くて、",
          "雨が",
          "降り",
          "そうです。"
        ],
        "vi": "Trời tối sầm, trông có vẻ sắp mưa."
      }
    ]
  },
  {
    "id": "sou-denbun",
    "pattern": "〜そうだ (nghe nói)",
    "level": 4,
    "form": "(thể thường) + そうだ",
    "meaning": "nghe nói",
    "note": "Truyền đạt lại thông tin nghe hoặc đọc được, thường nêu nguồn bằng 〜によると.",
    "confusables": [
      "sou-yotai",
      "rashii",
      "you-da",
      "mitai",
      "hazu",
      "tsumori",
      "ta-tokoro",
      "ta-bakari",
      "tokoro-da"
    ],
    "examples": [
      {
        "ja": "天気予報によると、明日は雨だ＿＿です。",
        "answer": "そう",
        "pieces": [
          "天気予報によると、",
          "明日は",
          "雨だ",
          "そうです。"
        ],
        "vi": "Theo dự báo thời tiết, nghe nói mai trời mưa."
      },
      {
        "ja": "田中さんは来月結婚する＿＿です。",
        "answer": "そう",
        "pieces": [
          "田中さんは",
          "来月",
          "結婚する",
          "そうです。"
        ],
        "vi": "Nghe nói anh Tanaka tháng sau kết hôn."
      }
    ]
  },
  {
    "id": "you-da",
    "pattern": "〜ようだ",
    "level": 4,
    "form": "(thể thường) / Naな / Nの + ようだ",
    "meaning": "hình như, có vẻ như",
    "note": "Phán đoán dựa trên cảm nhận, quan sát của chính người nói.",
    "confusables": [
      "sou-yotai",
      "rashii",
      "mitai",
      "hazu",
      "tsumori",
      "ta-tokoro",
      "ta-bakari",
      "tokoro-da"
    ],
    "examples": [
      {
        "ja": "誰か来た＿＿です。",
        "answer": "よう",
        "pieces": [
          "誰か",
          "来た",
          "ようです。"
        ],
        "vi": "Hình như có ai đó đến."
      },
      {
        "ja": "かぜをひいた＿＿で、頭が痛いです。",
        "answer": "よう",
        "pieces": [
          "かぜを",
          "ひいた",
          "ようで、",
          "頭が痛いです。"
        ],
        "vi": "Hình như tôi bị cảm, đau đầu quá."
      }
    ]
  },
  {
    "id": "rashii",
    "pattern": "〜らしい",
    "level": 4,
    "form": "(thể thường) / N + らしい",
    "meaning": "nghe đồn, dường như",
    "note": "Phán đoán dựa trên thông tin gián tiếp; người nói ít chịu trách nhiệm về độ chính xác.",
    "confusables": [
      "sou-denbun",
      "you-da",
      "hazu-ga-nai",
      "koto-ni-suru",
      "koto-ni-naru",
      "you-ni-naru",
      "you-ni-suru",
      "koto-ga-dekiru",
      "hou-ga-ii",
      "hitsuyou",
      "koto-ga-aru",
      "yotei",
      "tokoro-da",
      "hazu",
      "tsumori",
      "ta-tokoro",
      "ta-bakari"
    ],
    "examples": [
      {
        "ja": "あの店は来週閉まる＿＿です。",
        "answer": "らしい",
        "pieces": [
          "あの店は",
          "来週",
          "閉まる",
          "らしいです。"
        ],
        "vi": "Nghe đồn quán đó tuần sau đóng cửa."
      },
      {
        "ja": "山田さんは会社をやめた＿＿。",
        "answer": "らしい",
        "pieces": [
          "山田さんは",
          "会社を",
          "やめた",
          "らしい。"
        ],
        "vi": "Dường như anh Yamada đã nghỉ việc."
      }
    ]
  },
  {
    "id": "kamoshirenai",
    "pattern": "〜かもしれない",
    "level": 4,
    "form": "(thể thường) / Na / N + かもしれない",
    "meaning": "có lẽ, không chừng",
    "note": "Khả năng xảy ra khoảng một nửa, người nói không chắc chắn.",
    "confusables": [
      "hazu",
      "rashii",
      "hazu-ga-nai",
      "koto-ni-suru",
      "koto-ni-naru",
      "you-ni-naru",
      "you-ni-suru",
      "koto-ga-dekiru",
      "hou-ga-ii",
      "hitsuyou",
      "koto-ga-aru",
      "yotei",
      "tokoro-da"
    ],
    "examples": [
      {
        "ja": "午後は雨が降る＿＿。",
        "answer": "かもしれません",
        "pieces": [
          "午後は",
          "雨が降る",
          "かもしれません。"
        ],
        "vi": "Buổi chiều có lẽ trời sẽ mưa."
      },
      {
        "ja": "電話はかばんの中にある＿＿。",
        "answer": "かもしれない",
        "pieces": [
          "電話は",
          "かばんの中に",
          "ある",
          "かもしれない。"
        ],
        "vi": "Điện thoại không chừng ở trong cặp."
      }
    ]
  },
  {
    "id": "hazu",
    "pattern": "〜はずだ",
    "level": 4,
    "form": "(thể thường) / Naな / Nの + はずだ",
    "meaning": "chắc chắn là (theo suy luận)",
    "note": "Người nói tin chắc dựa trên căn cứ, lý lẽ.",
    "confusables": [
      "kamoshirenai",
      "hazu-ga-nai",
      "tsumori",
      "ta-tokoro",
      "ta-bakari",
      "tokoro-da"
    ],
    "examples": [
      {
        "ja": "彼は日本に十年住んでいたから、日本語が上手な＿＿です。",
        "answer": "はず",
        "pieces": [
          "彼は",
          "日本に十年住んでいたから、",
          "日本語が上手な",
          "はずです。"
        ],
        "vi": "Anh ấy sống ở Nhật mười năm nên chắc chắn giỏi tiếng Nhật."
      },
      {
        "ja": "荷物は今日届く＿＿です。",
        "answer": "はず",
        "pieces": [
          "荷物は",
          "今日",
          "届く",
          "はずです。"
        ],
        "vi": "Hành lý chắc chắn hôm nay sẽ đến."
      }
    ]
  },
  {
    "id": "hazu-ga-nai",
    "pattern": "〜はずがない",
    "level": 4,
    "form": "(thể thường) / Naな / Nの + はずがない",
    "meaning": "không có lý nào",
    "note": "Phủ định mạnh khả năng xảy ra, dựa trên lý lẽ.",
    "confusables": [
      "hazu",
      "koto-ni-suru",
      "koto-ni-naru",
      "you-ni-naru",
      "you-ni-suru",
      "koto-ga-dekiru",
      "hou-ga-ii",
      "hitsuyou",
      "koto-ga-aru",
      "yotei",
      "tokoro-da"
    ],
    "examples": [
      {
        "ja": "あのまじめな人がうそをつく＿＿。",
        "answer": "はずがない",
        "pieces": [
          "あの",
          "まじめな人が",
          "うそをつく",
          "はずがない。"
        ],
        "vi": "Người nghiêm túc như thế không có lý nào lại nói dối."
      },
      {
        "ja": "一度見ただけで覚えられる＿＿。",
        "answer": "はずがありません",
        "pieces": [
          "一度",
          "見ただけで",
          "覚えられる",
          "はずがありません。"
        ],
        "vi": "Chỉ xem một lần thì không có lý nào nhớ được."
      }
    ]
  },
  {
    "id": "tsumori",
    "pattern": "〜つもりだ",
    "level": 4,
    "form": "V (từ điển) / Vない + つもりだ",
    "meaning": "định, có ý định",
    "note": "Dự định đã suy nghĩ từ trước; chắc chắn hơn 〜ようと思う.",
    "confusables": [
      "you-to-omou",
      "ta-tokoro",
      "ta-bakari",
      "tokoro-da"
    ],
    "examples": [
      {
        "ja": "夏休みに国へ帰る＿＿です。",
        "answer": "つもり",
        "pieces": [
          "夏休みに",
          "国へ",
          "帰る",
          "つもりです。"
        ],
        "vi": "Kỳ nghỉ hè tôi định về nước."
      },
      {
        "ja": "もうお酒は飲まない＿＿です。",
        "answer": "つもり",
        "pieces": [
          "もう",
          "お酒は",
          "飲まない",
          "つもりです。"
        ],
        "vi": "Tôi định không uống rượu nữa."
      }
    ]
  },
  {
    "id": "you-to-omou",
    "pattern": "〜ようと思う",
    "level": 4,
    "form": "V (ý chí) + と思う",
    "meaning": "định sẽ, tính sẽ",
    "note": "Ý định nảy ra hoặc quyết tâm của người nói ngay lúc nói.",
    "confusables": [
      "tsumori",
      "yotei"
    ],
    "examples": [
      {
        "ja": "来年日本へ行こう＿＿います。",
        "answer": "と思って",
        "pieces": [
          "来年",
          "日本へ",
          "行こう",
          "と思っています。"
        ],
        "vi": "Tôi tính sang năm sẽ đi Nhật."
      },
      {
        "ja": "今晩は早く寝よう＿＿。",
        "answer": "と思います",
        "pieces": [
          "今晩は",
          "早く",
          "寝よう",
          "と思います。"
        ],
        "vi": "Tối nay tôi định đi ngủ sớm."
      }
    ]
  },
  {
    "id": "koto-ni-suru",
    "pattern": "〜ことにする",
    "level": 4,
    "form": "V (từ điển) / Vない + ことにする",
    "meaning": "quyết định (tự mình)",
    "note": "Người nói tự quyết định làm hay không làm việc gì.",
    "confusables": [
      "koto-ni-naru",
      "you-ni-naru",
      "you-ni-suru",
      "koto-ga-dekiru",
      "hou-ga-ii",
      "darou",
      "hitsuyou",
      "koto-ga-aru",
      "yotei",
      "tokoro-da"
    ],
    "examples": [
      {
        "ja": "来年から一人で住む＿＿。",
        "answer": "ことにしました",
        "pieces": [
          "来年から",
          "一人で",
          "住む",
          "ことにしました。"
        ],
        "vi": "Tôi đã quyết định từ năm sau sẽ sống một mình."
      },
      {
        "ja": "健康のために、たばこをやめる＿＿。",
        "answer": "ことにします",
        "pieces": [
          "健康のために、",
          "たばこを",
          "やめる",
          "ことにします。"
        ],
        "vi": "Vì sức khỏe, tôi quyết định bỏ thuốc lá."
      }
    ]
  },
  {
    "id": "koto-ni-naru",
    "pattern": "〜ことになる",
    "level": 4,
    "form": "V (từ điển) / Vない + ことになる",
    "meaning": "được quyết định là, rốt cuộc sẽ",
    "note": "Việc được quyết định bởi người khác hoặc hoàn cảnh, không phải ý mình.",
    "confusables": [
      "koto-ni-suru",
      "you-ni-naru",
      "you-ni-suru",
      "koto-ga-dekiru",
      "hou-ga-ii",
      "darou",
      "hitsuyou",
      "koto-ga-aru",
      "tokoro-da"
    ],
    "examples": [
      {
        "ja": "来月、大阪に転勤する＿＿。",
        "answer": "ことになりました",
        "pieces": [
          "来月、",
          "大阪に",
          "転勤する",
          "ことになりました。"
        ],
        "vi": "Tháng sau tôi được điều chuyển công tác tới Osaka."
      },
      {
        "ja": "会議は金曜日に開く＿＿。",
        "answer": "ことになった",
        "pieces": [
          "会議は",
          "金曜日に",
          "開く",
          "ことになった。"
        ],
        "vi": "Cuộc họp đã được quyết định tổ chức vào thứ Sáu."
      }
    ]
  },
  {
    "id": "you-ni-naru",
    "pattern": "〜ようになる",
    "level": 4,
    "form": "V (từ điển / khả năng) / Vなく + なる",
    "meaning": "trở nên (có thể)",
    "note": "Sự thay đổi về năng lực hoặc thói quen theo thời gian.",
    "confusables": [
      "you-ni-suru",
      "you-ni",
      "koto-ga-dekiru",
      "hou-ga-ii",
      "darou",
      "hitsuyou",
      "yotei",
      "tokoro-da"
    ],
    "examples": [
      {
        "ja": "日本語が話せる＿＿。",
        "answer": "ようになりました",
        "pieces": [
          "日本語が",
          "話せる",
          "ようになりました。"
        ],
        "vi": "Tôi đã nói được tiếng Nhật."
      },
      {
        "ja": "毎朝野菜を食べる＿＿。",
        "answer": "ようになった",
        "pieces": [
          "毎朝",
          "野菜を",
          "食べる",
          "ようになった。"
        ],
        "vi": "Tôi đã có thói quen ăn rau mỗi sáng."
      }
    ]
  },
  {
    "id": "you-ni-suru",
    "pattern": "〜ようにする",
    "level": 4,
    "form": "V (từ điển) / Vない + ようにする",
    "meaning": "cố gắng (để)",
    "note": "Cố gắng duy trì một thói quen hoặc luôn để ý làm gì.",
    "confusables": [
      "you-ni-naru",
      "koto-ga-dekiru",
      "hou-ga-ii",
      "darou",
      "hitsuyou",
      "koto-ga-aru",
      "yotei",
      "tokoro-da"
    ],
    "examples": [
      {
        "ja": "毎日運動する＿＿。",
        "answer": "ようにしています",
        "pieces": [
          "毎日",
          "運動する",
          "ようにしています。"
        ],
        "vi": "Tôi cố gắng vận động mỗi ngày."
      },
      {
        "ja": "夜は甘い物を食べない＿＿。",
        "answer": "ようにしています",
        "pieces": [
          "夜は",
          "甘い物を",
          "食べない",
          "ようにしています。"
        ],
        "vi": "Tôi cố không ăn đồ ngọt vào buổi tối."
      }
    ]
  },
  {
    "id": "koto-ga-dekiru",
    "pattern": "〜ことができる",
    "level": 4,
    "form": "V (từ điển) + ことができる",
    "meaning": "có thể (làm)",
    "note": "Khả năng hoặc sự cho phép; trang trọng hơn thể khả năng.",
    "confusables": [
      "hou-ga-ii",
      "darou",
      "hitsuyou",
      "koto-ga-aru",
      "yotei",
      "tokoro-da"
    ],
    "examples": [
      {
        "ja": "ここで写真を撮る＿＿。",
        "answer": "ことができます",
        "pieces": [
          "ここで",
          "写真を",
          "撮る",
          "ことができます。"
        ],
        "vi": "Có thể chụp ảnh ở đây."
      },
      {
        "ja": "母はピアノをひく＿＿。",
        "answer": "ことができます",
        "pieces": [
          "母は",
          "ピアノを",
          "ひく",
          "ことができます。"
        ],
        "vi": "Mẹ tôi có thể chơi piano."
      }
    ]
  },
  {
    "id": "te-mo",
    "pattern": "〜ても",
    "level": 4,
    "form": "Vて / Aくて / Na・N で + も",
    "meaning": "dù … cũng",
    "note": "Dù điều ở vế trước xảy ra thì vế sau vẫn không thay đổi.",
    "confusables": [
      "noni"
    ],
    "examples": [
      {
        "ja": "雨が降って＿＿、試合はあります。",
        "answer": "も",
        "pieces": [
          "雨が",
          "降って",
          "も、",
          "試合はあります。"
        ],
        "vi": "Dù trời mưa thì trận đấu vẫn diễn ra."
      },
      {
        "ja": "いくら考えて＿＿、分かりません。",
        "answer": "も",
        "pieces": [
          "いくら",
          "考えて",
          "も、",
          "分かりません。"
        ],
        "vi": "Dù nghĩ bao nhiêu cũng không hiểu."
      }
    ]
  },
  {
    "id": "nakute-mo-ii",
    "pattern": "〜なくてもいい",
    "level": 4,
    "form": "Vない (bỏ い) + くてもいい",
    "meaning": "không cần … cũng được",
    "note": "Cho phép không phải làm việc gì đó.",
    "confusables": [
      "nakereba",
      "yasui",
      "nikui"
    ],
    "examples": [
      {
        "ja": "明日は来＿＿です。",
        "answer": "なくてもいい",
        "pieces": [
          "明日は",
          "来",
          "なくてもいいです。"
        ],
        "vi": "Ngày mai không cần đến cũng được."
      },
      {
        "ja": "ぜんぶ食べ＿＿ですよ。",
        "answer": "なくてもいい",
        "pieces": [
          "ぜんぶ",
          "食べ",
          "なくてもいいですよ。"
        ],
        "vi": "Không cần ăn hết đâu."
      }
    ]
  },
  {
    "id": "nakereba",
    "pattern": "〜なければならない",
    "level": 4,
    "form": "Vない (bỏ い) + ければならない",
    "meaning": "phải",
    "note": "Nghĩa vụ, bắt buộc phải làm; văn nói hay rút thành 〜なきゃ.",
    "confusables": [
      "nakute-mo-ii",
      "nakunaru",
      "shieki",
      "shieki-ukemi"
    ],
    "examples": [
      {
        "ja": "明日までにレポートを出さ＿＿。",
        "answer": "なければなりません",
        "pieces": [
          "明日までに",
          "レポートを",
          "出さ",
          "なければなりません。"
        ],
        "vi": "Phải nộp báo cáo trước ngày mai."
      },
      {
        "ja": "薬を毎日飲ま＿＿。",
        "answer": "なければならない",
        "pieces": [
          "薬を",
          "毎日",
          "飲ま",
          "なければならない。"
        ],
        "vi": "Phải uống thuốc mỗi ngày."
      }
    ]
  },
  {
    "id": "te-kureru",
    "pattern": "〜てくれる",
    "level": 4,
    "form": "Vて + くれる",
    "meaning": "(ai đó) làm cho tôi",
    "note": "Người khác làm gì đó cho người nói hoặc người phía mình, kèm lòng biết ơn.",
    "confusables": [
      "te-ageru",
      "te-morau",
      "te-iku",
      "te-kuru",
      "te-itadaku",
      "te-mo-kamawanai",
      "te-yokatta",
      "te-iru-tokoro"
    ],
    "examples": [
      {
        "ja": "友達が駅まで送って＿＿。",
        "answer": "くれました",
        "pieces": [
          "友達が",
          "駅まで",
          "送って",
          "くれました。"
        ],
        "vi": "Bạn tôi đã tiễn tôi ra tận ga."
      },
      {
        "ja": "母がお弁当を作って＿＿。",
        "answer": "くれた",
        "pieces": [
          "母が",
          "お弁当を",
          "作って",
          "くれた。"
        ],
        "vi": "Mẹ đã làm cơm hộp cho tôi."
      }
    ]
  },
  {
    "id": "te-ageru",
    "pattern": "〜てあげる",
    "level": 4,
    "form": "Vて + あげる",
    "meaning": "làm cho (người khác)",
    "note": "Người nói hoặc phía mình làm gì đó cho người khác; nói với người trên dễ bị coi là kẻ cả.",
    "confusables": [
      "te-kureru",
      "te-morau",
      "te-iku",
      "te-kuru",
      "te-kudasaru",
      "te-mo-kamawanai",
      "te-yokatta",
      "te-iru-tokoro"
    ],
    "examples": [
      {
        "ja": "妹に本を読んで＿＿。",
        "answer": "あげました",
        "pieces": [
          "妹に",
          "本を",
          "読んで",
          "あげました。"
        ],
        "vi": "Tôi đã đọc sách cho em gái."
      },
      {
        "ja": "道に迷った人に地図をかいて＿＿。",
        "answer": "あげた",
        "pieces": [
          "道に迷った人に",
          "地図を",
          "かいて",
          "あげた。"
        ],
        "vi": "Tôi đã vẽ bản đồ cho người bị lạc đường."
      }
    ]
  },
  {
    "id": "te-morau",
    "pattern": "〜てもらう",
    "level": 4,
    "form": "Vて + もらう",
    "meaning": "được (ai) làm cho",
    "note": "Người nói nhờ hoặc được người khác làm gì cho mình.",
    "confusables": [
      "te-kureru",
      "te-ageru",
      "te-iku",
      "te-kuru",
      "te-kudasaru",
      "te-mo-kamawanai",
      "te-yokatta",
      "te-iru-tokoro"
    ],
    "examples": [
      {
        "ja": "先生に作文を直して＿＿。",
        "answer": "もらいました",
        "pieces": [
          "先生に",
          "作文を",
          "直して",
          "もらいました。"
        ],
        "vi": "Tôi được thầy sửa bài văn cho."
      },
      {
        "ja": "友達に引っ越しを手伝って＿＿。",
        "answer": "もらった",
        "pieces": [
          "友達に",
          "引っ越しを",
          "手伝って",
          "もらった。"
        ],
        "vi": "Tôi được bạn giúp chuyển nhà."
      }
    ]
  },
  {
    "id": "sugiru",
    "pattern": "〜すぎる",
    "level": 4,
    "form": "Vます (bỏ ます) / A (bỏ い) / Na + すぎる",
    "meaning": "quá (mức)",
    "note": "Vượt quá mức bình thường, thường mang nghĩa tiêu cực.",
    "confusables": [],
    "examples": [
      {
        "ja": "昨日は飲み＿＿、頭が痛い。",
        "answer": "すぎて",
        "pieces": [
          "昨日は",
          "飲み",
          "すぎて、",
          "頭が痛い。"
        ],
        "vi": "Hôm qua uống quá nhiều nên đau đầu."
      },
      {
        "ja": "このかばんは高＿＿。",
        "answer": "すぎます",
        "pieces": [
          "この",
          "かばんは",
          "高",
          "すぎます。"
        ],
        "vi": "Cái cặp này đắt quá."
      }
    ]
  },
  {
    "id": "yasui",
    "pattern": "〜やすい",
    "level": 4,
    "form": "Vます (bỏ ます) + やすい",
    "meaning": "dễ (làm)",
    "note": "Việc dễ thực hiện, hoặc dễ xảy ra.",
    "confusables": [
      "nikui"
    ],
    "examples": [
      {
        "ja": "このペンは書き＿＿です。",
        "answer": "やすい",
        "pieces": [
          "このペンは",
          "書き",
          "やすいです。"
        ],
        "vi": "Cây bút này dễ viết."
      },
      {
        "ja": "先生の説明は分かり＿＿。",
        "answer": "やすい",
        "pieces": [
          "先生の説明は",
          "分かり",
          "やすい。"
        ],
        "vi": "Lời giải thích của thầy dễ hiểu."
      }
    ]
  },
  {
    "id": "nikui",
    "pattern": "〜にくい",
    "level": 4,
    "form": "Vます (bỏ ます) + にくい",
    "meaning": "khó (làm)",
    "note": "Việc khó thực hiện.",
    "confusables": [
      "yasui"
    ],
    "examples": [
      {
        "ja": "この靴は歩き＿＿です。",
        "answer": "にくい",
        "pieces": [
          "この",
          "靴は",
          "歩き",
          "にくいです。"
        ],
        "vi": "Đôi giày này khó đi."
      },
      {
        "ja": "字が小さくて、読み＿＿。",
        "answer": "にくい",
        "pieces": [
          "字が小さくて、",
          "読み",
          "にくい。"
        ],
        "vi": "Chữ nhỏ nên khó đọc."
      }
    ]
  },
  {
    "id": "hajimeru",
    "pattern": "〜はじめる",
    "level": 4,
    "form": "Vます (bỏ ます) + はじめる",
    "meaning": "bắt đầu (làm)",
    "note": "Bắt đầu một hành động hoặc một sự thay đổi.",
    "confusables": [
      "owaru",
      "tsuzukeru"
    ],
    "examples": [
      {
        "ja": "去年から日本語を習い＿＿。",
        "answer": "はじめました",
        "pieces": [
          "去年から",
          "日本語を",
          "習い",
          "はじめました。"
        ],
        "vi": "Tôi bắt đầu học tiếng Nhật từ năm ngoái."
      },
      {
        "ja": "急に雨が降り＿＿。",
        "answer": "はじめた",
        "pieces": [
          "急に",
          "雨が",
          "降り",
          "はじめた。"
        ],
        "vi": "Đột nhiên trời bắt đầu mưa."
      }
    ]
  },
  {
    "id": "owaru",
    "pattern": "〜おわる",
    "level": 4,
    "form": "Vます (bỏ ます) + おわる",
    "meaning": "làm xong",
    "note": "Hoàn thành một hành động có độ dài nhất định.",
    "confusables": [
      "hajimeru",
      "dasu"
    ],
    "examples": [
      {
        "ja": "この本をやっと読み＿＿。",
        "answer": "おわりました",
        "pieces": [
          "この本を",
          "やっと",
          "読み",
          "おわりました。"
        ],
        "vi": "Cuối cùng tôi đã đọc xong cuốn sách này."
      },
      {
        "ja": "レポートを書き＿＿、寝ます。",
        "answer": "おわったら",
        "pieces": [
          "レポートを",
          "書き",
          "おわったら、",
          "寝ます。"
        ],
        "vi": "Viết xong báo cáo thì tôi đi ngủ."
      }
    ]
  },
  {
    "id": "tsuzukeru",
    "pattern": "〜つづける",
    "level": 4,
    "form": "Vます (bỏ ます) + つづける",
    "meaning": "tiếp tục, … mãi",
    "note": "Hành động kéo dài liên tục.",
    "confusables": [
      "hajimeru",
      "dasu"
    ],
    "examples": [
      {
        "ja": "朝からずっと歩き＿＿。",
        "answer": "つづけています",
        "pieces": [
          "朝から",
          "ずっと",
          "歩き",
          "つづけています。"
        ],
        "vi": "Từ sáng tôi cứ đi bộ mãi."
      },
      {
        "ja": "彼は十年同じ会社で働き＿＿。",
        "answer": "つづけた",
        "pieces": [
          "彼は",
          "十年",
          "同じ会社で",
          "働き",
          "つづけた。"
        ],
        "vi": "Anh ấy làm liên tục mười năm ở cùng một công ty."
      }
    ]
  },
  {
    "id": "kata",
    "pattern": "〜かた",
    "level": 4,
    "form": "Vます (bỏ ます) + かた",
    "meaning": "cách (làm)",
    "note": "Biến động từ thành danh từ chỉ cách thức làm việc đó.",
    "confusables": [],
    "examples": [
      {
        "ja": "この漢字の読み＿＿を教えてください。",
        "answer": "かた",
        "pieces": [
          "この漢字の",
          "読み",
          "かたを",
          "教えてください。"
        ],
        "vi": "Hãy chỉ tôi cách đọc chữ Hán này."
      },
      {
        "ja": "切符の買い＿＿が分かりません。",
        "answer": "かた",
        "pieces": [
          "切符の",
          "買い",
          "かたが",
          "分かりません。"
        ],
        "vi": "Tôi không biết cách mua vé."
      }
    ]
  },
  {
    "id": "shika-nai",
    "pattern": "〜しか〜ない",
    "level": 4,
    "form": "N + しか + V (phủ định)",
    "meaning": "ngoài … ra không",
    "note": "Nhấn mạnh sự ít ỏi; luôn đi với thể phủ định.",
    "confusables": [
      "demo-rei"
    ],
    "examples": [
      {
        "ja": "かばんにペンが一本＿＿ありません。",
        "answer": "しか",
        "pieces": [
          "かばんに",
          "ペンが一本",
          "しか",
          "ありません。"
        ],
        "vi": "Trong cặp chỉ có mỗi một cây bút."
      },
      {
        "ja": "朝はコーヒー＿＿飲みません。",
        "answer": "しか",
        "pieces": [
          "朝は",
          "コーヒー",
          "しか",
          "飲みません。"
        ],
        "vi": "Buổi sáng tôi chỉ uống cà phê."
      }
    ]
  },
  {
    "id": "ukemi",
    "pattern": "〜られる (bị động)",
    "level": 4,
    "form": "V (thể bị động)",
    "meaning": "bị, được (bị động)",
    "note": "Chủ ngữ chịu tác động của hành động; thường mang sắc thái bị làm phiền.",
    "confusables": [
      "shieki",
      "shieki-ukemi"
    ],
    "examples": [
      {
        "ja": "先生にほめ＿＿。",
        "answer": "られました",
        "pieces": [
          "先生に",
          "ほめ",
          "られました。"
        ],
        "vi": "Tôi được thầy khen."
      },
      {
        "ja": "電車で足を踏ま＿＿。",
        "answer": "れました",
        "pieces": [
          "電車で",
          "足を",
          "踏ま",
          "れました。"
        ],
        "vi": "Tôi bị giẫm chân trên tàu."
      }
    ]
  },
  {
    "id": "shieki",
    "pattern": "〜させる",
    "level": 4,
    "form": "V (thể sai khiến)",
    "meaning": "bắt, cho (sai khiến)",
    "note": "Khiến hoặc cho phép người khác làm gì.",
    "confusables": [
      "ukemi",
      "shieki-ukemi"
    ],
    "examples": [
      {
        "ja": "母は弟に野菜を食べ＿＿。",
        "answer": "させました",
        "pieces": [
          "母は",
          "弟に",
          "野菜を",
          "食べ",
          "させました。"
        ],
        "vi": "Mẹ bắt em trai ăn rau."
      },
      {
        "ja": "子どもを自由に遊ば＿＿。",
        "answer": "せます",
        "pieces": [
          "子どもを",
          "自由に",
          "遊ば",
          "せます。"
        ],
        "vi": "Tôi cho con chơi tự do."
      }
    ]
  },
  {
    "id": "shieki-ukemi",
    "pattern": "〜させられる",
    "level": 4,
    "form": "V (thể sai khiến bị động)",
    "meaning": "bị bắt (làm)",
    "note": "Bị người khác bắt làm việc mình không muốn.",
    "confusables": [
      "shieki",
      "ukemi",
      "ku-suru",
      "o-suru"
    ],
    "examples": [
      {
        "ja": "子どものころ、毎日ピアノを練習＿＿。",
        "answer": "させられました",
        "pieces": [
          "子どものころ、",
          "毎日",
          "ピアノを",
          "練習",
          "させられました。"
        ],
        "vi": "Hồi nhỏ ngày nào tôi cũng bị bắt luyện piano."
      },
      {
        "ja": "上司にお酒を飲ま＿＿。",
        "answer": "された",
        "pieces": [
          "上司に",
          "お酒を",
          "飲ま",
          "された。"
        ],
        "vi": "Tôi bị sếp bắt uống rượu."
      }
    ]
  },
  {
    "id": "ta-tokoro",
    "pattern": "〜たところだ",
    "level": 4,
    "form": "Vた + ところだ",
    "meaning": "vừa mới (xong)",
    "note": "Hành động vừa kết thúc ngay trước thời điểm nói.",
    "confusables": [
      "ta-bakari"
    ],
    "examples": [
      {
        "ja": "今、家に帰った＿＿です。",
        "answer": "ところ",
        "pieces": [
          "今、",
          "家に",
          "帰った",
          "ところです。"
        ],
        "vi": "Tôi vừa mới về đến nhà."
      },
      {
        "ja": "ちょうど宿題が終わった＿＿です。",
        "answer": "ところ",
        "pieces": [
          "ちょうど",
          "宿題が",
          "終わった",
          "ところです。"
        ],
        "vi": "Tôi vừa làm xong bài tập."
      }
    ]
  },
  {
    "id": "ta-bakari",
    "pattern": "〜たばかりだ",
    "level": 4,
    "form": "Vた + ばかりだ",
    "meaning": "mới … không lâu",
    "note": "Người nói cảm thấy chưa bao lâu kể từ khi hành động xảy ra.",
    "confusables": [
      "ta-tokoro",
      "tokoro-da"
    ],
    "examples": [
      {
        "ja": "先月日本に来た＿＿です。",
        "answer": "ばかり",
        "pieces": [
          "先月",
          "日本に",
          "来た",
          "ばかりです。"
        ],
        "vi": "Tôi mới sang Nhật hồi tháng trước."
      },
      {
        "ja": "買った＿＿のかさをなくしました。",
        "answer": "ばかり",
        "pieces": [
          "買った",
          "ばかりの",
          "かさを",
          "なくしました。"
        ],
        "vi": "Tôi làm mất cái ô mới mua."
      }
    ]
  },
  {
    "id": "aida-ni",
    "pattern": "〜間に",
    "level": 4,
    "form": "V (thể thường) / Nの + 間に",
    "meaning": "trong lúc (một thời điểm)",
    "note": "Một việc xảy ra tại một thời điểm nằm trong khoảng thời gian nào đó.",
    "confusables": [
      "nagara",
      "baai"
    ],
    "examples": [
      {
        "ja": "母が寝ている＿＿、掃除をしました。",
        "answer": "間に",
        "pieces": [
          "母が",
          "寝ている",
          "間に、",
          "掃除をしました。"
        ],
        "vi": "Trong lúc mẹ ngủ, tôi đã dọn dẹp."
      },
      {
        "ja": "夏休みの＿＿、運転を習いたい。",
        "answer": "間に",
        "pieces": [
          "夏休みの",
          "間に、",
          "運転を習いたい。"
        ],
        "vi": "Tôi muốn học lái xe trong kỳ nghỉ hè."
      }
    ]
  },
  {
    "id": "naide",
    "pattern": "〜ないで",
    "level": 4,
    "form": "Vない + で",
    "meaning": "không … mà (làm)",
    "note": "Làm hành động sau trong trạng thái không làm hành động trước.",
    "confusables": [],
    "examples": [
      {
        "ja": "かさを持た＿＿、出かけました。",
        "answer": "ないで",
        "pieces": [
          "かさを",
          "持た",
          "ないで、",
          "出かけました。"
        ],
        "vi": "Tôi ra ngoài mà không mang ô."
      },
      {
        "ja": "辞書を使わ＿＿、読んでみてください。",
        "answer": "ないで",
        "pieces": [
          "辞書を",
          "使わ",
          "ないで、",
          "読んでみてください。"
        ],
        "vi": "Hãy thử đọc mà không dùng từ điển."
      }
    ]
  },
  {
    "id": "ka-dou-ka",
    "pattern": "〜かどうか",
    "level": 4,
    "form": "(thể thường) + かどうか",
    "meaning": "có … hay không",
    "note": "Lồng một câu hỏi có/không vào trong câu.",
    "confusables": [],
    "examples": [
      {
        "ja": "明日来られる＿＿分かりません。",
        "answer": "かどうか",
        "pieces": [
          "明日",
          "来られる",
          "かどうか",
          "分かりません。"
        ],
        "vi": "Không biết ngày mai có đến được hay không."
      },
      {
        "ja": "この答えが正しい＿＿、調べてください。",
        "answer": "かどうか",
        "pieces": [
          "この答えが",
          "正しい",
          "かどうか、",
          "調べてください。"
        ],
        "vi": "Hãy kiểm tra xem đáp án này có đúng hay không."
      }
    ]
  },
  {
    "id": "to-iu",
    "pattern": "〜という",
    "level": 4,
    "form": "N + という + N",
    "meaning": "gọi là, tên là",
    "note": "Giới thiệu tên của người, vật mà người nghe có thể chưa biết.",
    "confusables": [],
    "examples": [
      {
        "ja": "「さくら」＿＿店を知っていますか。",
        "answer": "という",
        "pieces": [
          "「さくら」",
          "という",
          "店を",
          "知っていますか。"
        ],
        "vi": "Bạn có biết quán tên là \"Sakura\" không?"
      },
      {
        "ja": "山田＿＿人から電話がありました。",
        "answer": "という",
        "pieces": [
          "山田",
          "という",
          "人から",
          "電話がありました。"
        ],
        "vi": "Có điện thoại từ một người tên là Yamada."
      }
    ]
  },
  {
    "id": "hou-ga-ii",
    "pattern": "〜ほうがいい",
    "level": 4,
    "form": "Vた / Vない + ほうがいい",
    "meaning": "nên",
    "note": "Lời khuyên; dạng Vた nhấn mạnh hơn.",
    "confusables": [
      "tara-dou",
      "darou",
      "koto-ga-aru",
      "yotei",
      "tokoro-da"
    ],
    "examples": [
      {
        "ja": "熱があるなら、早く寝た＿＿ですよ。",
        "answer": "ほうがいい",
        "pieces": [
          "熱があるなら、",
          "早く",
          "寝た",
          "ほうがいいですよ。"
        ],
        "vi": "Nếu bị sốt thì nên đi ngủ sớm."
      },
      {
        "ja": "夜一人で歩かない＿＿。",
        "answer": "ほうがいい",
        "pieces": [
          "夜",
          "一人で",
          "歩かない",
          "ほうがいい。"
        ],
        "vi": "Không nên đi bộ một mình ban đêm."
      }
    ]
  },
  {
    "id": "mitai",
    "pattern": "〜みたいだ",
    "level": 4,
    "form": "(thể thường) / N + みたいだ",
    "meaning": "giống như (văn nói)",
    "note": "Dạng văn nói của 〜ようだ, dùng để so sánh hoặc phỏng đoán.",
    "confusables": [
      "you-da",
      "rashii",
      "hazu",
      "tsumori",
      "ta-tokoro",
      "ta-bakari",
      "tokoro-da"
    ],
    "examples": [
      {
        "ja": "外は雨＿＿ですね。",
        "answer": "みたい",
        "pieces": [
          "外は",
          "雨",
          "みたいですね。"
        ],
        "vi": "Bên ngoài hình như đang mưa nhỉ."
      },
      {
        "ja": "彼女の話し方は子ども＿＿だ。",
        "answer": "みたい",
        "pieces": [
          "彼女の話し方は",
          "子ども",
          "みたいだ。"
        ],
        "vi": "Cách nói chuyện của cô ấy giống như trẻ con."
      }
    ]
  },
  {
    "id": "ba-yokatta",
    "pattern": "〜ばよかった",
    "level": 4,
    "form": "V (thể ば) + よかった",
    "meaning": "giá mà … thì tốt",
    "note": "Tiếc nuối vì đã không làm việc gì đó.",
    "confusables": [
      "ba"
    ],
    "examples": [
      {
        "ja": "もっと勉強すれ＿＿。",
        "answer": "ばよかった",
        "pieces": [
          "もっと",
          "勉強すれ",
          "ばよかった。"
        ],
        "vi": "Giá mà học nhiều hơn thì tốt."
      },
      {
        "ja": "かさを持ってくれ＿＿です。",
        "answer": "ばよかった",
        "pieces": [
          "かさを",
          "持ってくれ",
          "ばよかったです。"
        ],
        "vi": "Giá mà mang ô theo thì tốt."
      }
    ]
  },
  {
    "id": "sasete-kudasai",
    "pattern": "〜させてください",
    "level": 4,
    "form": "V (thể sai khiến) て + ください",
    "meaning": "xin cho phép tôi",
    "note": "Xin phép người nghe cho mình làm việc gì.",
    "confusables": [
      "shieki",
      "nasai"
    ],
    "examples": [
      {
        "ja": "少し考え＿＿。",
        "answer": "させてください",
        "pieces": [
          "少し",
          "考え",
          "させてください。"
        ],
        "vi": "Xin cho tôi suy nghĩ một chút."
      },
      {
        "ja": "この仕事は私にやら＿＿。",
        "answer": "せてください",
        "pieces": [
          "この仕事は",
          "私に",
          "やら",
          "せてください。"
        ],
        "vi": "Xin hãy để tôi làm công việc này."
      }
    ]
  },
  {
    "id": "garu",
    "pattern": "〜がる",
    "level": 4,
    "form": "A (bỏ い) / Na + がる",
    "meaning": "(người khác) tỏ ra",
    "note": "Diễn tả cảm xúc, mong muốn của người khác qua biểu hiện bên ngoài.",
    "confusables": [],
    "examples": [
      {
        "ja": "妹は犬を怖＿＿。",
        "answer": "がります",
        "pieces": [
          "妹は",
          "犬を",
          "怖",
          "がります。"
        ],
        "vi": "Em gái tôi sợ chó."
      },
      {
        "ja": "子どもが新しいゲームをほし＿＿。",
        "answer": "がっている",
        "pieces": [
          "子どもが",
          "新しいゲームを",
          "ほし",
          "がっている。"
        ],
        "vi": "Đứa trẻ đang muốn có trò chơi mới."
      }
    ]
  },
  {
    "id": "nasai",
    "pattern": "〜なさい",
    "level": 4,
    "form": "Vます (bỏ ます) + なさい",
    "meaning": "hãy … đi (ra lệnh)",
    "note": "Mệnh lệnh của cha mẹ, thầy cô với con cái, học sinh.",
    "confusables": [
      "ukemi"
    ],
    "examples": [
      {
        "ja": "早く起き＿＿。",
        "answer": "なさい",
        "pieces": [
          "早く",
          "起き",
          "なさい。"
        ],
        "vi": "Dậy mau lên!"
      },
      {
        "ja": "次の質問に答え＿＿。",
        "answer": "なさい",
        "pieces": [
          "次の",
          "質問に",
          "答え",
          "なさい。"
        ],
        "vi": "Hãy trả lời câu hỏi sau."
      }
    ]
  },
  {
    "id": "tara-dou",
    "pattern": "〜たらどうですか",
    "level": 4,
    "form": "Vた + らどうですか",
    "meaning": "… thì sao, thử … xem",
    "note": "Đưa ra gợi ý, lời khuyên nhẹ nhàng.",
    "confusables": [
      "hou-ga-ii",
      "te-miru"
    ],
    "examples": [
      {
        "ja": "医者に行っ＿＿。",
        "answer": "たらどうですか",
        "pieces": [
          "医者に",
          "行っ",
          "たらどうですか。"
        ],
        "vi": "Đi khám bác sĩ thì sao?"
      },
      {
        "ja": "先生に聞いてみ＿＿？",
        "answer": "たらどう",
        "pieces": [
          "先生に",
          "聞いてみ",
          "たらどう？"
        ],
        "vi": "Thử hỏi thầy xem sao?"
      }
    ]
  },
  {
    "id": "te-iku",
    "pattern": "〜ていく",
    "level": 4,
    "form": "Vて + いく",
    "meaning": "… dần đi, … tiếp về sau",
    "note": "Thay đổi hoặc hành động tiếp diễn từ bây giờ về sau, hoặc rời xa người nói.",
    "confusables": [
      "te-kuru",
      "you-ni-naru",
      "te-itadaku",
      "te-kudasaru",
      "te-sashiageru",
      "te-mo-kamawanai",
      "te-yokatta",
      "te-iru-tokoro"
    ],
    "examples": [
      {
        "ja": "これからだんだん寒くなって＿＿でしょう。",
        "answer": "いく",
        "pieces": [
          "これから",
          "だんだん",
          "寒くなって",
          "いくでしょう。"
        ],
        "vi": "Từ giờ trời chắc sẽ lạnh dần đi."
      },
      {
        "ja": "結婚してもこの仕事を続けて＿＿つもりです。",
        "answer": "いく",
        "pieces": [
          "結婚しても",
          "この仕事を続けて",
          "いく",
          "つもりです。"
        ],
        "vi": "Dù kết hôn, tôi vẫn định làm tiếp công việc này."
      }
    ]
  },
  {
    "id": "te-kuru",
    "pattern": "〜てくる",
    "level": 4,
    "form": "Vて + くる",
    "meaning": "… dần lên, … cho tới giờ",
    "note": "Thay đổi hoặc hành động kéo dài từ trước đến bây giờ, hoặc tiến lại phía người nói.",
    "confusables": [
      "te-iku",
      "hajimeru",
      "te-itadaku",
      "te-kudasaru",
      "te-mo-kamawanai",
      "te-yokatta",
      "te-iru-tokoro"
    ],
    "examples": [
      {
        "ja": "最近、少しずつ日本語が分かって＿＿。",
        "answer": "きました",
        "pieces": [
          "最近、",
          "少しずつ日本語が",
          "分かって",
          "きました。"
        ],
        "vi": "Dạo này tôi dần dần hiểu được tiếng Nhật."
      },
      {
        "ja": "この町の人口は十年前から増えて＿＿。",
        "answer": "きた",
        "pieces": [
          "この町の",
          "人口は",
          "十年前から増えて",
          "きた。"
        ],
        "vi": "Dân số thị trấn này tăng dần từ mười năm trước đến nay."
      }
    ]
  },
  {
    "id": "kanou",
    "pattern": "〜られる (khả năng)",
    "level": 4,
    "form": "Nhóm 1: hàng え + る; nhóm 2: られる; する → できる; 来る → 来られる",
    "meaning": "biết làm, làm nổi",
    "note": "Thể khả năng: có năng lực hoặc điều kiện để làm. Tân ngữ thường đổi を thành が.",
    "confusables": [
      "koto-ga-dekiru",
      "ukemi",
      "sonkei-rareru",
      "te-iku"
    ],
    "examples": [
      {
        "ja": "難しい漢字が＿＿ようになりたい。",
        "answer": "読める",
        "pieces": [
          "難しい",
          "漢字が",
          "読めるように",
          "なりたい。"
        ],
        "vi": "Tôi muốn đọc được những chữ kanji khó."
      },
      {
        "ja": "明日のパーティーへ＿＿か。",
        "answer": "来られます",
        "pieces": [
          "明日の",
          "パーティーへ",
          "来られますか。"
        ],
        "vi": "Bạn đến dự bữa tiệc ngày mai được không?"
      }
    ]
  },
  {
    "id": "meirei",
    "pattern": "Thể mệnh lệnh (行け・食べろ)",
    "level": 4,
    "form": "Nhóm 1: hàng え; nhóm 2: ろ; する → しろ; 来る → 来い",
    "meaning": "làm đi! (mệnh lệnh)",
    "note": "Ra lệnh rất mạnh, hay dùng khi khẩn cấp, cổ vũ hoặc trên biển báo. Không dùng với người trên.",
    "confusables": [
      "nasai",
      "kinshi-na"
    ],
    "examples": [
      {
        "ja": "危ないから、早く外へ＿＿！",
        "answer": "逃げろ",
        "pieces": [
          "危ないから、",
          "早く外へ",
          "逃げろ！"
        ],
        "vi": "Nguy hiểm lắm, chạy ra ngoài mau!"
      },
      {
        "ja": "あと少しだから、最後まで＿＿！",
        "answer": "頑張れ",
        "pieces": [
          "あと少しだから、",
          "最後まで",
          "頑張れ！"
        ],
        "vi": "Chỉ còn chút nữa thôi. Cố lên đến cùng nào!"
      }
    ]
  },
  {
    "id": "kinshi-na",
    "pattern": "〜な (cấm)",
    "level": 4,
    "form": "Vる + な",
    "meaning": "cấm …, đừng có …",
    "note": "Cấm đoán rất mạnh, hay gặp trên biển báo hoặc khi quát.",
    "confusables": [
      "naide-kudasai",
      "meirei",
      "te-wa-ikenai"
    ],
    "examples": [
      {
        "ja": "危ないから、その機械に＿＿！",
        "answer": "触るな",
        "pieces": [
          "危ないから、",
          "その機械に",
          "触るな！"
        ],
        "vi": "Nguy hiểm! Đừng có đụng vào cái máy đó!"
      },
      {
        "ja": "「ここに車を＿＿」と書いてある。",
        "answer": "止めるな",
        "pieces": [
          "「ここに",
          "車を",
          "止めるな」と",
          "書いてある。"
        ],
        "vi": "Có ghi \"Cấm đỗ xe ở đây\"."
      }
    ]
  },
  {
    "id": "te-itadaku",
    "pattern": "〜ていただく",
    "level": 4,
    "form": "Vて + いただく",
    "meaning": "được (người trên) làm giúp",
    "note": "Dạng khiêm nhường của 〜てもらう, dùng khi người giúp mình là người trên.",
    "confusables": [
      "te-morau",
      "te-kudasaru",
      "te-sashiageru",
      "te-ageru",
      "te-mo-kamawanai",
      "te-yokatta",
      "te-iru-tokoro"
    ],
    "examples": [
      {
        "ja": "私は先生に作文を直して＿＿。",
        "answer": "いただきました",
        "pieces": [
          "私は",
          "先生に",
          "作文を直して",
          "いただきました。"
        ],
        "vi": "Em được thầy sửa bài văn giúp."
      },
      {
        "ja": "私は部長に駅まで送って＿＿。",
        "answer": "いただいた",
        "pieces": [
          "私は",
          "部長に",
          "駅まで送って",
          "いただいた。"
        ],
        "vi": "Tôi được trưởng phòng đưa ra tận ga."
      }
    ]
  },
  {
    "id": "te-kudasaru",
    "pattern": "〜てくださる",
    "level": 4,
    "form": "Vて + くださる",
    "meaning": "(người trên) làm cho mình",
    "note": "Dạng tôn kính của 〜てくれる. Chủ ngữ là người trên đã giúp mình.",
    "confusables": [
      "te-kureru",
      "te-itadaku",
      "te-sashiageru",
      "te-mo-kamawanai",
      "te-yokatta",
      "te-iru-tokoro"
    ],
    "examples": [
      {
        "ja": "日本語の先生が私に辞書を貸して＿＿。",
        "answer": "くださいました",
        "pieces": [
          "日本語の",
          "先生が私に",
          "辞書を貸して",
          "くださいました。"
        ],
        "vi": "Thầy dạy tiếng Nhật đã cho em mượn từ điển."
      },
      {
        "ja": "社長の奥様が私を駅まで送って＿＿。",
        "answer": "くださった",
        "pieces": [
          "社長の",
          "奥様が私を",
          "駅まで送って",
          "くださった。"
        ],
        "vi": "Phu nhân giám đốc đã đưa tôi ra tận ga."
      }
    ]
  },
  {
    "id": "te-sashiageru",
    "pattern": "〜てさしあげる",
    "level": 4,
    "form": "Vて + さしあげる",
    "meaning": "làm giúp (người trên)",
    "note": "Dạng khiêm nhường của 〜てあげる. Tránh nói thẳng với người trên vì nghe như kể công.",
    "confusables": [
      "te-ageru",
      "te-itadaku",
      "te-kudasaru",
      "te-kuru",
      "te-kureru",
      "te-morau",
      "te-mo-kamawanai",
      "te-yokatta",
      "te-iru-tokoro"
    ],
    "examples": [
      {
        "ja": "私はお年寄りの荷物を駅まで運んで＿＿。",
        "answer": "さしあげました",
        "pieces": [
          "私は",
          "お年寄りの",
          "荷物を",
          "駅まで運んで",
          "さしあげました。"
        ],
        "vi": "Tôi đã mang hành lý ra ga giúp một cụ già."
      },
      {
        "ja": "道に迷ったお客様を駅まで案内して＿＿。",
        "answer": "さしあげた",
        "pieces": [
          "道に迷った",
          "お客様を",
          "駅まで案内して",
          "さしあげた。"
        ],
        "vi": "Tôi đã dẫn vị khách bị lạc ra tận ga."
      }
    ]
  },
  {
    "id": "o-ni-naru",
    "pattern": "お〜になる",
    "level": 4,
    "form": "お + Vます (bỏ ます) + になる",
    "meaning": "(kính ngữ) người trên làm gì",
    "note": "Tôn kính hành động của người trên. Không dùng cho bản thân.",
    "confusables": [
      "o-suru",
      "sonkei-rareru",
      "te-itadaku",
      "te-kudasaru"
    ],
    "examples": [
      {
        "ja": "社長はもうお帰り＿＿。",
        "answer": "になりました",
        "pieces": [
          "社長は",
          "もうお帰り",
          "になりました。"
        ],
        "vi": "Giám đốc đã về rồi ạ."
      },
      {
        "ja": "この本をお読み＿＿か。",
        "answer": "になりました",
        "pieces": [
          "この本を",
          "お読み",
          "になりましたか。"
        ],
        "vi": "Ngài đã đọc cuốn sách này chưa ạ?"
      }
    ]
  },
  {
    "id": "o-suru",
    "pattern": "お〜する",
    "level": 4,
    "form": "お + Vます (bỏ ます) + する; ご + N + する",
    "meaning": "(khiêm nhường) để tôi làm giúp",
    "note": "Hạ mình khi làm gì đó cho người trên hoặc cho khách.",
    "confusables": [
      "o-ni-naru",
      "mashou-ka",
      "ku-suru",
      "te-itadaku",
      "te-kudasaru"
    ],
    "examples": [
      {
        "ja": "その重い荷物をお持ち＿＿。",
        "answer": "します",
        "pieces": [
          "その",
          "重い荷物を",
          "お持ち",
          "します。"
        ],
        "vi": "Để tôi xách giúp hành lý nặng đó ạ."
      },
      {
        "ja": "明日の会議の時間をお知らせ＿＿。",
        "answer": "します",
        "pieces": [
          "明日の会議の",
          "時間を",
          "お知らせ",
          "します。"
        ],
        "vi": "Tôi xin báo giờ họp ngày mai ạ."
      }
    ]
  },
  {
    "id": "sonkei-rareru",
    "pattern": "〜られる (tôn kính)",
    "level": 4,
    "form": "Giống thể bị động: V(ら)れる",
    "meaning": "(tôn kính) người trên làm, nhẹ hơn お〜になる",
    "note": "Hình thức giống bị động nhưng để tỏ ý tôn trọng, hay dùng ở công ty.",
    "confusables": [
      "ukemi",
      "o-ni-naru",
      "kanou",
      "te-iku",
      "te-kuru"
    ],
    "examples": [
      {
        "ja": "先生はいつ国へ＿＿か。",
        "answer": "帰られます",
        "pieces": [
          "先生は",
          "いつ国へ",
          "帰られますか。"
        ],
        "vi": "Khi nào thầy về nước ạ?"
      },
      {
        "ja": "社長は昨日アメリカへ＿＿。",
        "answer": "出発されました",
        "pieces": [
          "社長は昨日",
          "アメリカへ",
          "出発されました。"
        ],
        "vi": "Hôm qua giám đốc đã lên đường sang Mỹ."
      }
    ]
  },
  {
    "id": "darou",
    "pattern": "〜だろう",
    "level": 4,
    "form": "Thể thường + だろう (Na/N bỏ だ)",
    "meaning": "có lẽ sẽ (thể thường)",
    "note": "Dạng thường của 〜でしょう, nêu phỏng đoán của người nói.",
    "confusables": [
      "deshou",
      "kamoshirenai",
      "hazu",
      "rashii",
      "mitai",
      "you-da",
      "sou-denbun",
      "you-to-omou",
      "hazu-ga-nai",
      "hitsuyou",
      "koto-ga-aru",
      "yotei",
      "tokoro-da"
    ],
    "examples": [
      {
        "ja": "この雨は明日の朝には止む＿＿。",
        "answer": "だろう",
        "pieces": [
          "この雨は",
          "明日の朝には止む",
          "だろう。"
        ],
        "vi": "Mưa này chắc sáng mai sẽ tạnh."
      },
      {
        "ja": "彼ならきっと合格する＿＿。",
        "answer": "だろう",
        "pieces": [
          "彼なら",
          "きっと合格する",
          "だろう。"
        ],
        "vi": "Cậu ấy thì chắc là sẽ đỗ thôi."
      }
    ]
  },
  {
    "id": "made-ni",
    "pattern": "〜までに",
    "level": 4,
    "form": "N / Vる + までに",
    "meaning": "trước (hạn chót), chậm nhất là",
    "note": "Hạn cuối phải xong một việc. Khác 〜まで, là làm liên tục đến lúc đó.",
    "confusables": [
      "mae-ni",
      "kara-made",
      "nara",
      "node",
      "baai",
      "shi",
      "aida-ni"
    ],
    "examples": [
      {
        "ja": "この宿題は金曜日＿＿出してください。",
        "answer": "までに",
        "pieces": [
          "この宿題は",
          "金曜日",
          "までに出してください。"
        ],
        "vi": "Bài tập này nộp chậm nhất là thứ Sáu."
      },
      {
        "ja": "父が帰ってくる＿＿部屋を片付けよう。",
        "answer": "までに",
        "pieces": [
          "父が",
          "帰ってくる",
          "までに",
          "部屋を片付けよう。"
        ],
        "vi": "Mình dọn phòng cho xong trước khi bố về nào."
      }
    ]
  },
  {
    "id": "baai",
    "pattern": "〜場合は",
    "level": 4,
    "form": "Vる・Vた・Vない / Aい / Naな / Nの + 場合は",
    "meaning": "trong trường hợp",
    "note": "Nêu một tình huống có thể xảy ra, hay gặp trong thông báo, hướng dẫn.",
    "confusables": [
      "toki",
      "tara",
      "nara",
      "aida",
      "tame-ni",
      "node"
    ],
    "examples": [
      {
        "ja": "雨の＿＿、試合を中止します。",
        "answer": "場合は",
        "pieces": [
          "雨の",
          "場合は、",
          "試合を中止します。"
        ],
        "vi": "Trong trường hợp trời mưa thì trận đấu sẽ bị hủy."
      },
      {
        "ja": "電車に遅れた＿＿、すぐ連絡してください。",
        "answer": "場合は",
        "pieces": [
          "電車に",
          "遅れた",
          "場合は、",
          "すぐ",
          "連絡してください。"
        ],
        "vi": "Trường hợp lỡ tàu thì hãy liên lạc ngay."
      }
    ]
  },
  {
    "id": "te-mo-kamawanai",
    "pattern": "〜てもかまわない",
    "level": 4,
    "form": "Vて・Aくて・Na/Nで + もかまわない",
    "meaning": "… cũng không sao",
    "note": "Cho phép hoặc nói rằng mình không ngại. Trang trọng hơn 〜てもいい.",
    "confusables": [
      "te-mo-ii",
      "nakute-mo-ii",
      "te-yokatta",
      "te-iru-tokoro"
    ],
    "examples": [
      {
        "ja": "いつ遊びに来て＿＿。",
        "answer": "もかまいません",
        "pieces": [
          "いつ",
          "遊びに来て",
          "もかまいません。"
        ],
        "vi": "Bạn đến chơi lúc nào cũng không sao."
      },
      {
        "ja": "駅から少し遠くて＿＿。",
        "answer": "もかまわない",
        "pieces": [
          "駅から",
          "少し遠くて",
          "もかまわない。"
        ],
        "vi": "Hơi xa ga cũng không sao."
      }
    ]
  },
  {
    "id": "ga-suru",
    "pattern": "〜がする",
    "level": 4,
    "form": "N (音・声・におい・味・気) + がする",
    "meaning": "có (mùi / tiếng / cảm giác)",
    "note": "Dùng khi giác quan nhận thấy mùi, tiếng, vị hoặc cảm giác.",
    "confusables": [],
    "examples": [
      {
        "ja": "台所からいいにおい＿＿。",
        "answer": "がします",
        "pieces": [
          "台所から",
          "いい",
          "におい",
          "がします。"
        ],
        "vi": "Từ bếp có mùi thơm bay ra."
      },
      {
        "ja": "隣の部屋で変な音＿＿。",
        "answer": "がした",
        "pieces": [
          "隣の部屋で",
          "変な音",
          "がした。"
        ],
        "vi": "Phòng bên có tiếng động lạ."
      }
    ]
  },
  {
    "id": "dasu",
    "pattern": "〜だす",
    "level": 4,
    "form": "Vます (bỏ ます) + だす",
    "meaning": "đột nhiên bắt đầu, òa lên",
    "note": "Nhấn mạnh sự bắt đầu bất ngờ, ngoài ý muốn. Không dùng cho ý định của mình.",
    "confusables": [
      "hajimeru"
    ],
    "examples": [
      {
        "ja": "赤ちゃんが急に泣き＿＿。",
        "answer": "だした",
        "pieces": [
          "赤ちゃんが",
          "急に泣き",
          "だした。"
        ],
        "vi": "Em bé đột nhiên òa khóc."
      },
      {
        "ja": "空が暗くなって、突然雨が降り＿＿。",
        "answer": "だした",
        "pieces": [
          "空が",
          "暗くなって、",
          "突然雨が降り",
          "だした。"
        ],
        "vi": "Trời tối sầm rồi đột nhiên đổ mưa."
      }
    ]
  },
  {
    "id": "no-wa",
    "pattern": "〜のは",
    "level": 4,
    "form": "Thể thường (Na/N + な) + のは",
    "meaning": "việc … thì, chuyện … thì",
    "note": "Biến cả câu thành danh từ để làm chủ đề.",
    "confusables": [],
    "examples": [
      {
        "ja": "一人で海外を旅行する＿＿初めてだ。",
        "answer": "のは",
        "pieces": [
          "一人で",
          "海外を旅行する",
          "のは",
          "初めてだ。"
        ],
        "vi": "Đây là lần đầu tôi đi du lịch nước ngoài một mình."
      },
      {
        "ja": "うそをつく＿＿悪いことだ。",
        "answer": "のは",
        "pieces": [
          "うそを",
          "つく",
          "のは",
          "悪いことだ。"
        ],
        "vi": "Nói dối là chuyện không tốt."
      }
    ]
  },
  {
    "id": "ba-ii",
    "pattern": "〜ばいい",
    "level": 4,
    "form": "Vば + いい",
    "meaning": "chỉ việc … là được, nên làm thế nào",
    "note": "Hỏi hoặc chỉ cách làm phù hợp.",
    "confusables": [
      "tara-dou",
      "ba-yokatta",
      "hou-ga-ii"
    ],
    "examples": [
      {
        "ja": "駅へはどう行け＿＿ですか。",
        "answer": "ばいい",
        "pieces": [
          "駅へは",
          "どう",
          "行け",
          "ばいいですか。"
        ],
        "vi": "Muốn ra ga thì đi thế nào ạ?"
      },
      {
        "ja": "分からない時は、先生に聞け＿＿。",
        "answer": "ばいい",
        "pieces": [
          "分からない時は、",
          "先生に",
          "聞け",
          "ばいい。"
        ],
        "vi": "Lúc không hiểu thì cứ hỏi thầy cô là được."
      }
    ]
  },
  {
    "id": "te-yokatta",
    "pattern": "〜てよかった",
    "level": 4,
    "form": "Vて + よかった; Vなくて + よかった",
    "meaning": "may mà, mừng vì đã",
    "note": "Vui hoặc nhẹ nhõm vì chuyện đã xảy ra. Khác 〜ばよかった là tiếc vì đã không làm.",
    "confusables": [
      "ba-yokatta",
      "te-mo-kamawanai",
      "te-iru-tokoro"
    ],
    "examples": [
      {
        "ja": "試験に合格できて＿＿ね。",
        "answer": "よかった",
        "pieces": [
          "試験に",
          "合格できて",
          "よかったね。"
        ],
        "vi": "Mừng vì bạn đã thi đỗ nhé."
      },
      {
        "ja": "事故でけがをしなくて＿＿ですね。",
        "answer": "よかった",
        "pieces": [
          "事故で",
          "けがをしなくて",
          "よかったですね。"
        ],
        "vi": "May mà bạn không bị thương trong vụ tai nạn nhỉ."
      }
    ]
  },
  {
    "id": "ku-suru",
    "pattern": "〜くする・〜にする",
    "level": 4,
    "form": "Aく / Naに / Nに + する",
    "meaning": "làm cho … hơn, biến thành",
    "note": "Chủ động làm thay đổi trạng thái. 〜くなる・〜になる là tự thay đổi.",
    "confusables": [
      "ni-naru",
      "ni-suru",
      "o-suru",
      "sasete-kudasai",
      "shieki"
    ],
    "examples": [
      {
        "ja": "音楽の音を少し小さく＿＿。",
        "answer": "してください",
        "pieces": [
          "音楽の",
          "音を",
          "少し小さく",
          "してください。"
        ],
        "vi": "Hãy vặn nhỏ nhạc xuống một chút."
      },
      {
        "ja": "髪を切って、もっと短く＿＿。",
        "answer": "したい",
        "pieces": [
          "髪を",
          "切って、",
          "もっと短く",
          "したい。"
        ],
        "vi": "Tôi muốn cắt tóc cho ngắn hơn nữa."
      }
    ]
  },
  {
    "id": "bakari",
    "pattern": "〜ばかり",
    "level": 4,
    "form": "N + ばかり",
    "meaning": "toàn là, suốt ngày chỉ",
    "note": "Chỉ một thứ lặp lại nhiều, thường có ý chê. だけ thì trung tính.",
    "confusables": [
      "dake",
      "bakari-shite",
      "shika-nai",
      "ta-bakari",
      "mitai"
    ],
    "examples": [
      {
        "ja": "弟は野菜を食べないで、肉＿＿食べている。",
        "answer": "ばかり",
        "pieces": [
          "弟は",
          "野菜を",
          "食べないで、",
          "肉",
          "ばかり食べている。"
        ],
        "vi": "Em trai tôi không ăn rau, toàn ăn thịt."
      },
      {
        "ja": "このクラスは女の子＿＿だ。",
        "answer": "ばかり",
        "pieces": [
          "このクラスは",
          "女の子",
          "ばかりだ。"
        ],
        "vi": "Lớp này toàn là con gái."
      }
    ]
  },
  {
    "id": "aida",
    "pattern": "〜間 (suốt)",
    "level": 4,
    "form": "Vている・Vる / Nの + 間",
    "meaning": "suốt lúc, trong suốt",
    "note": "Hành động kéo dài cả khoảng thời gian đó. 〜間に là một việc xảy ra ở một lúc nào đó.",
    "confusables": [
      "aida-ni",
      "uchi-ni",
      "nagara",
      "noni",
      "node"
    ],
    "examples": [
      {
        "ja": "夏休みの＿＿、ずっと祖母の家にいた。",
        "answer": "間",
        "pieces": [
          "夏休みの",
          "間、",
          "ずっと祖母の家に",
          "いた。"
        ],
        "vi": "Suốt kỳ nghỉ hè tôi ở nhà bà."
      },
      {
        "ja": "母が料理をしている＿＿、私はずっとテレビを見ていた。",
        "answer": "間",
        "pieces": [
          "母が",
          "料理をしている",
          "間、",
          "私はずっとテレビを見ていた。"
        ],
        "vi": "Trong suốt lúc mẹ nấu ăn, tôi cứ ngồi xem tivi."
      }
    ]
  },
  {
    "id": "hitsuyou",
    "pattern": "〜必要がある",
    "level": 4,
    "form": "Vる / Nの + 必要がある",
    "meaning": "cần phải (có sự cần thiết)",
    "note": "Nói khách quan rằng việc đó cần thiết. Phủ định: 〜必要はない.",
    "confusables": [
      "nakereba",
      "hou-ga-ii",
      "koto-ga-aru",
      "yotei",
      "tokoro-da"
    ],
    "examples": [
      {
        "ja": "海外へ行くには、パスポートを取る＿＿。",
        "answer": "必要がある",
        "pieces": [
          "海外へ",
          "行くには、",
          "パスポートを",
          "取る",
          "必要がある。"
        ],
        "vi": "Muốn ra nước ngoài thì cần phải làm hộ chiếu."
      },
      {
        "ja": "試合に勝つには、もっと練習する＿＿。",
        "answer": "必要がある",
        "pieces": [
          "試合に",
          "勝つには、",
          "もっと練習する",
          "必要がある。"
        ],
        "vi": "Muốn thắng trận thì cần phải tập luyện nhiều hơn."
      }
    ]
  },
  {
    "id": "koto-ga-aru",
    "pattern": "〜ことがある (có khi)",
    "level": 4,
    "form": "Vる / Vない + ことがある",
    "meaning": "có khi, thỉnh thoảng cũng",
    "note": "Việc đôi lúc xảy ra. Vた + ことがある lại là \"đã từng\".",
    "confusables": [
      "ta-koto-ga-aru",
      "you-ni-naru",
      "yotei",
      "tokoro-da"
    ],
    "examples": [
      {
        "ja": "私はたまに人の名前を思い出せない＿＿。",
        "answer": "ことがある",
        "pieces": [
          "私は",
          "たまに人の名前を",
          "思い出せない",
          "ことがある。"
        ],
        "vi": "Có khi tôi không nhớ ra nổi tên người khác."
      },
      {
        "ja": "私は時々電車で寝てしまう＿＿。",
        "answer": "ことがある",
        "pieces": [
          "私は",
          "時々電車で",
          "寝てしまう",
          "ことがある。"
        ],
        "vi": "Thỉnh thoảng tôi cũng ngủ quên trên tàu."
      }
    ]
  },
  {
    "id": "tokoro-da",
    "pattern": "〜ところだ (sắp)",
    "level": 4,
    "form": "Vる + ところだ",
    "meaning": "sắp (làm) ngay đây",
    "note": "Ngay trước khi bắt đầu, thường đi với これから, 今から.",
    "confusables": [
      "ta-tokoro",
      "te-iru-tokoro",
      "you-to-suru",
      "yotei"
    ],
    "examples": [
      {
        "ja": "私はちょうどこれから昼ご飯を食べる＿＿。",
        "answer": "ところです",
        "pieces": [
          "私はちょうど",
          "これから昼ご飯を",
          "食べる",
          "ところです。"
        ],
        "vi": "Tôi đang chuẩn bị ăn trưa đây."
      },
      {
        "ja": "私もちょうど今家を出る＿＿。",
        "answer": "ところだ",
        "pieces": [
          "私もちょうど今",
          "家を",
          "出る",
          "ところだ。"
        ],
        "vi": "Tôi cũng sắp ra khỏi nhà ngay đây."
      }
    ]
  },
  {
    "id": "te-iru-tokoro",
    "pattern": "〜ているところだ",
    "level": 4,
    "form": "Vて + いるところだ",
    "meaning": "đúng lúc đang, đang dở tay",
    "note": "Nhấn mạnh việc đang diễn ra ngay lúc nói.",
    "confusables": [
      "te-iru",
      "tokoro-da",
      "ta-tokoro"
    ],
    "examples": [
      {
        "ja": "会議の資料はまだ作って＿＿。",
        "answer": "いるところです",
        "pieces": [
          "会議の",
          "資料は",
          "まだ作って",
          "いるところです。"
        ],
        "vi": "Tài liệu họp thì tôi vẫn đang làm dở ạ."
      },
      {
        "ja": "事故の原因は、まだ調べて＿＿。",
        "answer": "いるところだ",
        "pieces": [
          "事故の",
          "原因は、",
          "まだ調べて",
          "いるところだ。"
        ],
        "vi": "Nguyên nhân tai nạn vẫn đang được điều tra."
      }
    ]
  },
  {
    "id": "yotei",
    "pattern": "〜予定だ",
    "level": 4,
    "form": "Vる / Nの + 予定だ",
    "meaning": "dự kiến, theo lịch thì",
    "note": "Kế hoạch đã được quyết định cụ thể.",
    "confusables": [
      "tsumori",
      "koto-ni-naru",
      "hazu",
      "you-da"
    ],
    "examples": [
      {
        "ja": "飛行機は午前九時到着の＿＿。",
        "answer": "予定です",
        "pieces": [
          "飛行機は",
          "午前九時",
          "到着の",
          "予定です。"
        ],
        "vi": "Máy bay dự kiến đến lúc 9 giờ sáng."
      },
      {
        "ja": "会議は午後三時からの＿＿。",
        "answer": "予定だ",
        "pieces": [
          "会議は",
          "午後",
          "三時からの",
          "予定だ。"
        ],
        "vi": "Theo lịch thì cuộc họp bắt đầu lúc 3 giờ chiều."
      }
    ]
  },
  {
    "id": "sa",
    "pattern": "〜さ",
    "level": 4,
    "form": "Aい (bỏ い) / Na + さ",
    "meaning": "độ …, sự … (danh từ hóa tính từ)",
    "note": "Biến tính từ thành danh từ chỉ mức độ.",
    "confusables": [],
    "examples": [
      {
        "ja": "富士山の高＿＿は何メートルですか。",
        "answer": "さ",
        "pieces": [
          "富士山の",
          "高",
          "さは",
          "何メートルですか。"
        ],
        "vi": "Núi Phú Sĩ cao bao nhiêu mét?"
      },
      {
        "ja": "この箱の重＿＿を量ってください。",
        "answer": "さ",
        "pieces": [
          "この",
          "箱の",
          "重",
          "さを",
          "量ってください。"
        ],
        "vi": "Hãy cân xem hộp này nặng bao nhiêu."
      }
    ]
  },
  {
    "id": "nakute",
    "pattern": "〜なくて (lý do)",
    "level": 4,
    "form": "Vない (bỏ い) + くて; Aくなくて; Na/Nじゃなくて",
    "meaning": "vì không … nên",
    "note": "Nguyên nhân dẫn đến cảm xúc hoặc kết quả ở vế sau. Khác 〜ないで là \"mà không làm\".",
    "confusables": [
      "naide",
      "node"
    ],
    "examples": [
      {
        "ja": "昨日は宿題が終わら＿＿、困りました。",
        "answer": "なくて",
        "pieces": [
          "昨日は",
          "宿題が",
          "終わら",
          "なくて、",
          "困りました。"
        ],
        "vi": "Hôm qua tôi khổ sở vì không làm xong bài tập."
      },
      {
        "ja": "日本語が分から＿＿、一人で泣いた。",
        "answer": "なくて",
        "pieces": [
          "日本語が",
          "分から",
          "なくて、",
          "一人で泣いた。"
        ],
        "vi": "Vì không hiểu tiếng Nhật, tôi đã khóc một mình."
      }
    ]
  },
  {
    "id": "you-na",
    "pattern": "〜ような・〜ように (ví von)",
    "level": 4,
    "form": "N + の + ような + N / ように + V・A",
    "meaning": "cứ như là, tựa như",
    "note": "So sánh một thứ với thứ khác giống nó.",
    "confusables": [
      "you-da",
      "mitai",
      "rashii-seishitsu",
      "tame-ni",
      "you-ni"
    ],
    "examples": [
      {
        "ja": "まるで夢の＿＿話ですね。",
        "answer": "ような",
        "pieces": [
          "まるで",
          "夢の",
          "ような",
          "話ですね。"
        ],
        "vi": "Chuyện cứ như là mơ ấy nhỉ."
      },
      {
        "ja": "彼は子供の＿＿大きな声で笑った。",
        "answer": "ように",
        "pieces": [
          "彼は",
          "子供の",
          "ように",
          "大きな声で笑った。"
        ],
        "vi": "Anh ấy cười to như một đứa trẻ."
      }
    ]
  },
  {
    "id": "gimon-ka",
    "pattern": "(từ để hỏi) 〜か",
    "level": 4,
    "form": "Từ để hỏi + thể thường (Na/N bỏ だ) + か",
    "meaning": "(từ để hỏi) … lồng trong câu",
    "note": "Đưa câu hỏi có từ để hỏi vào giữa câu khác.",
    "confusables": [
      "ka-dou-ka"
    ],
    "examples": [
      {
        "ja": "会議が何時に始まる＿＿教えてください。",
        "answer": "か",
        "pieces": [
          "会議が何時に",
          "始まる",
          "か",
          "教えてください。"
        ],
        "vi": "Hãy cho tôi biết mấy giờ cuộc họp bắt đầu."
      },
      {
        "ja": "彼がどこに住んでいる＿＿知りません。",
        "answer": "か",
        "pieces": [
          "彼がどこに",
          "住んでいる",
          "か",
          "知りません。"
        ],
        "vi": "Tôi không biết anh ấy sống ở đâu."
      }
    ]
  },
  {
    "id": "mo-suuryou",
    "pattern": "〜も (số lượng)",
    "level": 4,
    "form": "Số từ + も",
    "meaning": "những, tới tận (nhiều quá)",
    "note": "Nhấn mạnh con số nhiều hơn mình nghĩ.",
    "confusables": [
      "mo",
      "shika-nai",
      "te-mo"
    ],
    "examples": [
      {
        "ja": "昨日は十時間＿＿寝てしまった。",
        "answer": "も",
        "pieces": [
          "昨日は",
          "十時間",
          "も",
          "寝てしまった。"
        ],
        "vi": "Hôm qua tôi ngủ tới mười tiếng."
      },
      {
        "ja": "駅前で友達を二時間＿＿待った。",
        "answer": "も",
        "pieces": [
          "駅前で友達を",
          "二時間",
          "も待った。"
        ],
        "vi": "Tôi đợi bạn trước ga những hai tiếng."
      }
    ]
  },
  {
    "id": "demo-rei",
    "pattern": "〜でも (gợi ý)",
    "level": 4,
    "form": "N + でも",
    "meaning": "… hay gì đó",
    "note": "Nêu một ví dụ nhẹ nhàng khi mời, rủ.",
    "confusables": [
      "toka",
      "te-mo",
      "mo-suuryou"
    ],
    "examples": [
      {
        "ja": "疲れたから、お茶＿＿飲みませんか。",
        "answer": "でも",
        "pieces": [
          "疲れたから、",
          "お茶",
          "でも",
          "飲みませんか。"
        ],
        "vi": "Mệt rồi, mình uống trà hay gì đó nhé?"
      },
      {
        "ja": "暇な時は、散歩＿＿したらどうですか。",
        "answer": "でも",
        "pieces": [
          "暇な時は、",
          "散歩",
          "でも",
          "したらどうですか。"
        ],
        "vi": "Lúc rảnh, bạn thử đi dạo hay làm gì đó xem?"
      }
    ]
  },
  {
    "id": "nakunaru",
    "pattern": "〜なくなる",
    "level": 4,
    "form": "Vない (bỏ い) + くなる",
    "meaning": "không còn … nữa",
    "note": "Trước đây có, bây giờ thì không.",
    "confusables": [
      "you-ni-naru"
    ],
    "examples": [
      {
        "ja": "足が痛くて、もう歩け＿＿。",
        "answer": "なくなった",
        "pieces": [
          "足が",
          "痛くて、",
          "もう歩け",
          "なくなった。"
        ],
        "vi": "Chân đau quá, tôi không đi nổi nữa."
      },
      {
        "ja": "子供が生まれてから、映画を見に行か＿＿。",
        "answer": "なくなった",
        "pieces": [
          "子供が",
          "生まれてから、",
          "映画を見に行か",
          "なくなった。"
        ],
        "vi": "Từ khi có con, tôi không còn đi xem phim nữa."
      }
    ]
  },
  {
    "id": "bakari-shite",
    "pattern": "〜てばかりいる",
    "level": 3,
    "form": "Vて + ばかりいる",
    "meaning": "chỉ toàn (làm)",
    "note": "Phê phán việc ai đó cứ lặp đi lặp lại một việc.",
    "confusables": [
      "ta-bakari"
    ],
    "examples": [
      {
        "ja": "弟はゲームをして＿＿いる。",
        "answer": "ばかり",
        "pieces": [
          "弟は",
          "ゲームを",
          "して",
          "ばかりいる。"
        ],
        "vi": "Em trai tôi chỉ toàn chơi game."
      },
      {
        "ja": "彼女は泣いて＿＿います。",
        "answer": "ばかり",
        "pieces": [
          "彼女は",
          "泣いて",
          "ばかりいます。"
        ],
        "vi": "Cô ấy cứ khóc mãi."
      }
    ]
  },
  {
    "id": "wake-da",
    "pattern": "〜わけだ",
    "level": 3,
    "form": "(thể thường) / Naな + わけだ",
    "meaning": "thảo nào, hèn chi",
    "note": "Kết luận tất yếu khi đã biết lý do.",
    "confusables": [
      "wake-dewanai",
      "hazu",
      "ni-chigainai",
      "mono-ka",
      "beki",
      "koto-da",
      "osore-ga-aru"
    ],
    "examples": [
      {
        "ja": "十年も住んでいたのか。日本語が上手な＿＿。",
        "answer": "わけだ",
        "pieces": [
          "十年も住んでいたのか。",
          "日本語が",
          "上手な",
          "わけだ。"
        ],
        "vi": "Sống mười năm cơ à. Thảo nào giỏi tiếng Nhật."
      },
      {
        "ja": "窓が開いている。寒い＿＿。",
        "answer": "わけです",
        "pieces": [
          "窓が開いている。",
          "寒い",
          "わけです。"
        ],
        "vi": "Cửa sổ đang mở. Hèn chi lạnh."
      }
    ]
  },
  {
    "id": "wake-dewanai",
    "pattern": "〜わけではない",
    "level": 3,
    "form": "(thể thường) / Naな + わけではない",
    "meaning": "không hẳn là",
    "note": "Phủ định một phần, tránh khẳng định tuyệt đối.",
    "confusables": [
      "wake-da",
      "to-wa-kagiranai",
      "mono-ka",
      "ni-kimatte-iru",
      "to-iu-koto-da",
      "ni-chigainai",
      "osore-ga-aru",
      "koto-ni-natte-iru"
    ],
    "examples": [
      {
        "ja": "肉が嫌いな＿＿。",
        "answer": "わけではありません",
        "pieces": [
          "肉が",
          "嫌いな",
          "わけではありません。"
        ],
        "vi": "Không hẳn là tôi ghét thịt."
      },
      {
        "ja": "毎日忙しい＿＿。",
        "answer": "わけではない",
        "pieces": [
          "毎日",
          "忙しい",
          "わけではない。"
        ],
        "vi": "Không phải ngày nào tôi cũng bận."
      }
    ]
  },
  {
    "id": "wake-ga-nai",
    "pattern": "〜わけがない",
    "level": 3,
    "form": "(thể thường) / Naな + わけがない",
    "meaning": "làm gì có chuyện",
    "note": "Phủ định mạnh; người nói cho là hoàn toàn không thể.",
    "confusables": [
      "hazu-ga-nai",
      "ni-chigainai",
      "ni-kimatte-iru",
      "to-iu-koto-da",
      "shika-nai-n3",
      "osore-ga-aru",
      "beki",
      "koto-ni-natte-iru"
    ],
    "examples": [
      {
        "ja": "こんな難しい問題が子どもに分かる＿＿。",
        "answer": "わけがない",
        "pieces": [
          "こんな難しい問題が",
          "子どもに",
          "分かる",
          "わけがない。"
        ],
        "vi": "Bài khó thế này làm gì có chuyện trẻ con hiểu được."
      },
      {
        "ja": "あの人がそんなことを言う＿＿よ。",
        "answer": "わけがない",
        "pieces": [
          "あの人が",
          "そんなことを",
          "言う",
          "わけがないよ。"
        ],
        "vi": "Làm gì có chuyện người đó nói như thế."
      }
    ]
  },
  {
    "id": "ni-yotte",
    "pattern": "〜によって",
    "level": 3,
    "form": "N + によって",
    "meaning": "tùy theo, do (ai)",
    "note": "Tùy vào N mà khác nhau; hoặc chỉ người thực hiện trong câu bị động.",
    "confusables": [
      "ni-yoru-to",
      "ni-oite",
      "ni-kawatte",
      "wo-chuushin-ni"
    ],
    "examples": [
      {
        "ja": "国＿＿習慣が違います。",
        "answer": "によって",
        "pieces": [
          "国",
          "によって",
          "習慣が",
          "違います。"
        ],
        "vi": "Tập quán khác nhau tùy theo từng nước."
      },
      {
        "ja": "この絵は有名な画家＿＿かかれた。",
        "answer": "によって",
        "pieces": [
          "この絵は",
          "有名な画家",
          "によって",
          "かかれた。"
        ],
        "vi": "Bức tranh này do một họa sĩ nổi tiếng vẽ."
      }
    ]
  },
  {
    "id": "ni-yoru-to",
    "pattern": "〜によると",
    "level": 3,
    "form": "N + によると",
    "meaning": "theo (nguồn tin)",
    "note": "Nêu nguồn thông tin, thường đi với 〜そうだ / 〜らしい.",
    "confusables": [
      "sou-denbun",
      "ni-yotte"
    ],
    "examples": [
      {
        "ja": "ニュース＿＿、大きな台風が来るそうです。",
        "answer": "によると",
        "pieces": [
          "ニュース",
          "によると、",
          "大きな台風が",
          "来るそうです。"
        ],
        "vi": "Theo tin tức thì sắp có một cơn bão lớn."
      },
      {
        "ja": "母の話＿＿、祖父は先生だったそうだ。",
        "answer": "によると",
        "pieces": [
          "母の話",
          "によると、",
          "祖父は",
          "先生だったそうだ。"
        ],
        "vi": "Theo lời mẹ kể thì ông tôi từng là giáo viên."
      }
    ]
  },
  {
    "id": "ppoi",
    "pattern": "〜っぽい",
    "level": 3,
    "form": "N / Vます (bỏ ます) / A (bỏ い) + っぽい",
    "meaning": "trông như, hay … (tính chất)",
    "note": "Mang tính chất của điều gì, hoặc có xu hướng hay làm gì; văn nói.",
    "confusables": [
      "mitai",
      "rashii-seishitsu"
    ],
    "examples": [
      {
        "ja": "彼は大人なのに子ども＿＿。",
        "answer": "っぽい",
        "pieces": [
          "彼は",
          "大人なのに",
          "子ども",
          "っぽい。"
        ],
        "vi": "Anh ấy là người lớn mà trông như trẻ con."
      },
      {
        "ja": "最近、忘れ＿＿なりました。",
        "answer": "っぽく",
        "pieces": [
          "最近、",
          "忘れ",
          "っぽくなりました。"
        ],
        "vi": "Dạo này tôi hay quên."
      }
    ]
  },
  {
    "id": "uchi-ni",
    "pattern": "〜うちに",
    "level": 3,
    "form": "V (từ điển / ない / ている) / Aい / Nの + うちに",
    "meaning": "trong khi còn",
    "note": "Làm khi trạng thái còn kéo dài, trước khi nó thay đổi.",
    "confusables": [
      "aida-ni",
      "mama",
      "tabi-ni",
      "ni-shitagatte"
    ],
    "examples": [
      {
        "ja": "若い＿＿、いろいろな国へ行きたい。",
        "answer": "うちに",
        "pieces": [
          "若い",
          "うちに、",
          "いろいろな国へ",
          "行きたい。"
        ],
        "vi": "Tôi muốn đi nhiều nước khi còn trẻ."
      },
      {
        "ja": "温かい＿＿、食べてください。",
        "answer": "うちに",
        "pieces": [
          "温かい",
          "うちに、",
          "食べてください。"
        ],
        "vi": "Hãy ăn khi còn nóng."
      }
    ]
  },
  {
    "id": "toori-ni",
    "pattern": "〜とおりに",
    "level": 3,
    "form": "Vた / V (từ điển) / Nの + とおりに",
    "meaning": "đúng như, theo như",
    "note": "Làm theo đúng như đã nghe, đã thấy hoặc được chỉ.",
    "confusables": [
      "ta-tokoro-n3",
      "mama",
      "okage-de"
    ],
    "examples": [
      {
        "ja": "先生が言った＿＿、書いてください。",
        "answer": "とおりに",
        "pieces": [
          "先生が",
          "言った",
          "とおりに、",
          "書いてください。"
        ],
        "vi": "Hãy viết đúng như thầy đã nói."
      },
      {
        "ja": "説明書の＿＿、組み立てました。",
        "answer": "とおりに",
        "pieces": [
          "説明書の",
          "とおりに、",
          "組み立てました。"
        ],
        "vi": "Tôi đã lắp ráp theo đúng sách hướng dẫn."
      }
    ]
  },
  {
    "id": "tame-riyuu",
    "pattern": "〜ため (nguyên nhân)",
    "level": 3,
    "form": "(thể thường) / Nの + ため",
    "meaning": "vì lý do (trang trọng)",
    "note": "Nêu nguyên nhân trong văn viết, thông báo.",
    "confusables": [
      "node",
      "okage-de",
      "sei-de",
      "saichuu-ni",
      "tabi-ni",
      "kekka",
      "kawari-ni",
      "ni-shitagatte"
    ],
    "examples": [
      {
        "ja": "大雪の＿＿、電車が止まっています。",
        "answer": "ため",
        "pieces": [
          "大雪の",
          "ため、",
          "電車が",
          "止まっています。"
        ],
        "vi": "Do tuyết rơi dày nên tàu đang dừng."
      },
      {
        "ja": "工事中の＿＿、この道は通れません。",
        "answer": "ため",
        "pieces": [
          "工事中の",
          "ため、",
          "この道は通れません。"
        ],
        "vi": "Vì đang thi công nên không đi qua đường này được."
      }
    ]
  },
  {
    "id": "zuni",
    "pattern": "〜ずに",
    "level": 3,
    "form": "Vない (bỏ ない) + ずに (する → せずに)",
    "meaning": "mà không (văn viết)",
    "note": "Cách nói trang trọng của 〜ないで.",
    "confusables": [
      "naide"
    ],
    "examples": [
      {
        "ja": "辞書を使わ＿＿、新聞を読みました。",
        "answer": "ずに",
        "pieces": [
          "辞書を",
          "使わ",
          "ずに、",
          "新聞を読みました。"
        ],
        "vi": "Tôi đã đọc báo mà không dùng từ điển."
      },
      {
        "ja": "何も言わ＿＿帰ってしまった。",
        "answer": "ずに",
        "pieces": [
          "何も",
          "言わ",
          "ずに",
          "帰ってしまった。"
        ],
        "vi": "Anh ấy đã về mà không nói gì."
      }
    ]
  },
  {
    "id": "ni-tsuite",
    "pattern": "〜について",
    "level": 3,
    "form": "N + について",
    "meaning": "về (vấn đề)",
    "note": "Đối tượng của việc nói, nghĩ hoặc tìm hiểu.",
    "confusables": [
      "ni-taishite",
      "wo-moto-ni",
      "wo-tooshite",
      "wo-chuushin-ni"
    ],
    "examples": [
      {
        "ja": "日本の文化＿＿レポートを書きました。",
        "answer": "について",
        "pieces": [
          "日本の文化",
          "について",
          "レポートを",
          "書きました。"
        ],
        "vi": "Tôi đã viết báo cáo về văn hóa Nhật Bản."
      },
      {
        "ja": "この問題＿＿、どう思いますか。",
        "answer": "について",
        "pieces": [
          "この問題",
          "について、",
          "どう思いますか。"
        ],
        "vi": "Bạn nghĩ sao về vấn đề này?"
      }
    ]
  },
  {
    "id": "ni-taishite",
    "pattern": "〜に対して",
    "level": 3,
    "form": "N + に対して",
    "meaning": "hướng tới, đối với (thái độ)",
    "note": "Đối tượng mà hành động hay thái độ hướng tới; cũng dùng để so sánh tương phản.",
    "confusables": [
      "ni-tsuite",
      "ni-totte",
      "ni-kawatte",
      "ni-kurabete"
    ],
    "examples": [
      {
        "ja": "先生は学生＿＿とても厳しい。",
        "answer": "に対して",
        "pieces": [
          "先生は",
          "学生",
          "に対して",
          "とても厳しい。"
        ],
        "vi": "Thầy rất nghiêm khắc với học sinh."
      },
      {
        "ja": "お客様＿＿、失礼なことを言ってはいけない。",
        "answer": "に対して",
        "pieces": [
          "お客様",
          "に対して、",
          "失礼なことを",
          "言ってはいけない。"
        ],
        "vi": "Không được nói điều thất lễ với khách hàng."
      }
    ]
  },
  {
    "id": "ni-totte",
    "pattern": "〜にとって",
    "level": 3,
    "form": "N (người) + にとって",
    "meaning": "với (ai) mà nói",
    "note": "Đánh giá từ góc nhìn, lập trường của ai đó.",
    "confusables": [
      "ni-taishite",
      "to-shite",
      "ni-shite-wa"
    ],
    "examples": [
      {
        "ja": "私＿＿、家族が一番大切です。",
        "answer": "にとって",
        "pieces": [
          "私",
          "にとって、",
          "家族が",
          "一番大切です。"
        ],
        "vi": "Với tôi, gia đình là quan trọng nhất."
      },
      {
        "ja": "子ども＿＿、この本は少し難しい。",
        "answer": "にとって",
        "pieces": [
          "子ども",
          "にとって、",
          "この本は",
          "少し難しい。"
        ],
        "vi": "Với trẻ con thì cuốn sách này hơi khó."
      }
    ]
  },
  {
    "id": "to-shite",
    "pattern": "〜として",
    "level": 3,
    "form": "N + として",
    "meaning": "với tư cách là",
    "note": "Tư cách, vai trò hoặc lập trường.",
    "confusables": [
      "wo-tooshite"
    ],
    "examples": [
      {
        "ja": "彼は通訳＿＿働いています。",
        "answer": "として",
        "pieces": [
          "彼は",
          "通訳",
          "として",
          "働いています。"
        ],
        "vi": "Anh ấy làm việc với tư cách phiên dịch viên."
      },
      {
        "ja": "留学生＿＿日本に来ました。",
        "answer": "として",
        "pieces": [
          "留学生",
          "として",
          "日本に",
          "来ました。"
        ],
        "vi": "Tôi đến Nhật với tư cách du học sinh."
      }
    ]
  },
  {
    "id": "ni-kurabete",
    "pattern": "〜に比べて",
    "level": 3,
    "form": "N + に比べて",
    "meaning": "so với",
    "note": "So sánh với một mốc nào đó.",
    "confusables": [
      "yori-hou",
      "ni-shite-wa",
      "kara-miru-to",
      "ni-kuwaete",
      "wa-mochiron",
      "to-ieba",
      "ni-oite"
    ],
    "examples": [
      {
        "ja": "去年＿＿、今年は雨が多い。",
        "answer": "に比べて",
        "pieces": [
          "去年",
          "に比べて、",
          "今年は",
          "雨が多い。"
        ],
        "vi": "So với năm ngoái thì năm nay mưa nhiều."
      },
      {
        "ja": "東京＿＿、大阪は物が安い。",
        "answer": "に比べて",
        "pieces": [
          "東京",
          "に比べて、",
          "大阪は",
          "物が安い。"
        ],
        "vi": "So với Tokyo thì ở Osaka đồ rẻ hơn."
      }
    ]
  },
  {
    "id": "sae",
    "pattern": "〜さえ",
    "level": 3,
    "form": "N + (で)さえ",
    "meaning": "ngay cả, thậm chí",
    "note": "Nêu một ví dụ cực đoan để nhấn mạnh.",
    "confusables": [
      "sae-ba",
      "nante"
    ],
    "examples": [
      {
        "ja": "忙しくて、水を飲む時間＿＿ない。",
        "answer": "さえ",
        "pieces": [
          "忙しくて、",
          "水を飲む時間",
          "さえ",
          "ない。"
        ],
        "vi": "Bận đến mức ngay cả thời gian uống nước cũng không có."
      },
      {
        "ja": "先生で＿＿分からない問題です。",
        "answer": "さえ",
        "pieces": [
          "先生で",
          "さえ",
          "分からない",
          "問題です。"
        ],
        "vi": "Đây là câu hỏi mà ngay cả thầy cũng không biết."
      }
    ]
  },
  {
    "id": "sae-ba",
    "pattern": "〜さえ〜ば",
    "level": 3,
    "form": "N + さえ + V (thể ば)",
    "meaning": "chỉ cần",
    "note": "Chỉ cần đúng một điều kiện đó là đủ.",
    "confusables": [
      "sae",
      "ba",
      "koso",
      "kurai",
      "nante",
      "toka"
    ],
    "examples": [
      {
        "ja": "時間＿＿あれば、旅行したい。",
        "answer": "さえ",
        "pieces": [
          "時間",
          "さえ",
          "あれば、",
          "旅行したい。"
        ],
        "vi": "Chỉ cần có thời gian là tôi muốn đi du lịch."
      },
      {
        "ja": "この薬を飲み＿＿すれば、治ります。",
        "answer": "さえ",
        "pieces": [
          "この薬を",
          "飲み",
          "さえ",
          "すれば、",
          "治ります。"
        ],
        "vi": "Chỉ cần uống thuốc này là khỏi."
      }
    ]
  },
  {
    "id": "kawari-ni",
    "pattern": "〜かわりに",
    "level": 3,
    "form": "V / Nの + かわりに",
    "meaning": "thay cho, thay vì",
    "note": "Thay người, vật này bằng người, vật khác.",
    "confusables": [
      "okage-de",
      "sei-de",
      "tabi-ni"
    ],
    "examples": [
      {
        "ja": "母の＿＿、私が行きます。",
        "answer": "かわりに",
        "pieces": [
          "母の",
          "かわりに、",
          "私が",
          "行きます。"
        ],
        "vi": "Tôi sẽ đi thay cho mẹ."
      },
      {
        "ja": "肉の＿＿、豆腐を使います。",
        "answer": "かわりに",
        "pieces": [
          "肉の",
          "かわりに、",
          "豆腐を使います。"
        ],
        "vi": "Tôi dùng đậu phụ thay cho thịt."
      }
    ]
  },
  {
    "id": "okage-de",
    "pattern": "〜おかげで",
    "level": 3,
    "form": "(thể thường) / Nの + おかげで",
    "meaning": "nhờ (có)",
    "note": "Nguyên nhân dẫn đến kết quả tốt, kèm lòng biết ơn.",
    "confusables": [
      "sei-de",
      "tame-riyuu",
      "kekka",
      "totan-ni",
      "tabi-ni"
    ],
    "examples": [
      {
        "ja": "先生の＿＿、試験に合格しました。",
        "answer": "おかげで",
        "pieces": [
          "先生の",
          "おかげで、",
          "試験に",
          "合格しました。"
        ],
        "vi": "Nhờ thầy mà tôi đã đỗ kỳ thi."
      },
      {
        "ja": "薬を飲んだ＿＿、熱が下がった。",
        "answer": "おかげで",
        "pieces": [
          "薬を飲んだ",
          "おかげで、",
          "熱が下がった。"
        ],
        "vi": "Nhờ uống thuốc mà tôi đã hạ sốt."
      }
    ]
  },
  {
    "id": "sei-de",
    "pattern": "〜せいで",
    "level": 3,
    "form": "(thể thường) / Nの + せいで",
    "meaning": "tại vì, do lỗi (của)",
    "note": "Nguyên nhân dẫn đến kết quả xấu, thường kèm trách móc.",
    "confusables": [
      "okage-de",
      "tame-riyuu",
      "kekka",
      "ue-ni",
      "kara-koso",
      "ta-tokoro-n3",
      "saichuu-ni"
    ],
    "examples": [
      {
        "ja": "雨の＿＿、試合が中止になった。",
        "answer": "せいで",
        "pieces": [
          "雨の",
          "せいで、",
          "試合が",
          "中止になった。"
        ],
        "vi": "Tại mưa mà trận đấu bị hủy."
      },
      {
        "ja": "寝坊した＿＿、遅刻しました。",
        "answer": "せいで",
        "pieces": [
          "寝坊した",
          "せいで、",
          "遅刻しました。"
        ],
        "vi": "Tại ngủ quên mà tôi đến muộn."
      }
    ]
  },
  {
    "id": "you-ni-iu",
    "pattern": "〜ように言う",
    "level": 3,
    "form": "V (từ điển) / Vない + ように言う",
    "meaning": "bảo (ai) làm",
    "note": "Truyền đạt gián tiếp một lời yêu cầu, nhắc nhở.",
    "confusables": [
      "you-ni"
    ],
    "examples": [
      {
        "ja": "医者にお酒を飲まない＿＿。",
        "answer": "ように言われました",
        "pieces": [
          "医者に",
          "お酒を",
          "飲まない",
          "ように言われました。"
        ],
        "vi": "Tôi bị bác sĩ dặn không được uống rượu."
      },
      {
        "ja": "田中さんに会議室へ来る＿＿ください。",
        "answer": "ように伝えて",
        "pieces": [
          "田中さんに",
          "会議室へ",
          "来る",
          "ように伝えてください。"
        ],
        "vi": "Hãy nhắn anh Tanaka đến phòng họp."
      }
    ]
  },
  {
    "id": "te-hoshii",
    "pattern": "〜てほしい",
    "level": 3,
    "form": "Vて + ほしい",
    "meaning": "muốn (ai đó) làm",
    "note": "Mong muốn người khác làm gì.",
    "confusables": [
      "tai",
      "ga-hoshii"
    ],
    "examples": [
      {
        "ja": "母にもっと長生きして＿＿。",
        "answer": "ほしい",
        "pieces": [
          "母に",
          "もっと",
          "長生きして",
          "ほしい。"
        ],
        "vi": "Tôi muốn mẹ sống thật lâu."
      },
      {
        "ja": "この仕事を手伝って＿＿んですが。",
        "answer": "ほしい",
        "pieces": [
          "この仕事を",
          "手伝って",
          "ほしいんですが。"
        ],
        "vi": "Tôi muốn bạn giúp tôi việc này."
      }
    ]
  },
  {
    "id": "kke",
    "pattern": "〜っけ",
    "level": 3,
    "form": "(thể thường) + っけ",
    "meaning": "nhỉ (hỏi lại)",
    "note": "Hỏi lại điều mình đã quên hoặc không chắc; văn nói.",
    "confusables": [
      "tte"
    ],
    "examples": [
      {
        "ja": "会議は何時からだった＿＿。",
        "answer": "っけ",
        "pieces": [
          "会議は",
          "何時から",
          "だった",
          "っけ。"
        ],
        "vi": "Cuộc họp bắt đầu lúc mấy giờ nhỉ?"
      },
      {
        "ja": "あの人の名前は何だ＿＿。",
        "answer": "っけ",
        "pieces": [
          "あの人の名前は",
          "何だ",
          "っけ。"
        ],
        "vi": "Tên người đó là gì nhỉ?"
      }
    ]
  },
  {
    "id": "tte",
    "pattern": "〜って",
    "level": 3,
    "form": "(thể thường) + って",
    "meaning": "nghe bảo (văn nói)",
    "note": "Dạng văn nói của 〜そうだ / 〜と言う.",
    "confusables": [
      "sou-denbun",
      "to-wa-kagiranai"
    ],
    "examples": [
      {
        "ja": "明日は休みだ＿＿。",
        "answer": "って",
        "pieces": [
          "明日は",
          "休みだ",
          "って。"
        ],
        "vi": "Nghe bảo mai được nghỉ."
      },
      {
        "ja": "田中さん、来られない＿＿言ってたよ。",
        "answer": "って",
        "pieces": [
          "田中さん、",
          "来られない",
          "って",
          "言ってたよ。"
        ],
        "vi": "Anh Tanaka bảo là không đến được đấy."
      }
    ]
  },
  {
    "id": "to-ieba",
    "pattern": "〜といえば",
    "level": 3,
    "form": "N + といえば",
    "meaning": "nhắc đến … thì",
    "note": "Nhắc đến chủ đề nào thì liên tưởng ngay đến điều tiêu biểu.",
    "confusables": [
      "koso",
      "to-shitara"
    ],
    "examples": [
      {
        "ja": "日本の山＿＿、富士山です。",
        "answer": "といえば",
        "pieces": [
          "日本の山",
          "といえば、",
          "富士山です。"
        ],
        "vi": "Nhắc đến núi của Nhật thì phải là núi Phú Sĩ."
      },
      {
        "ja": "夏＿＿、やっぱり海だね。",
        "answer": "といえば",
        "pieces": [
          "夏",
          "といえば、",
          "やっぱり",
          "海だね。"
        ],
        "vi": "Nhắc đến mùa hè thì đúng là phải đi biển nhỉ."
      }
    ]
  },
  {
    "id": "koto-wa-nai",
    "pattern": "〜ことはない",
    "level": 3,
    "form": "V (từ điển) + ことはない",
    "meaning": "không cần phải",
    "note": "Khuyên người nghe không cần làm gì, không cần lo.",
    "confusables": [
      "nakute-mo-ii",
      "nai-koto-wa-nai",
      "shika-nai-n3",
      "wake-ga-nai",
      "to-iu-koto-da",
      "ni-kimatte-iru",
      "osore-ga-aru",
      "koto-ni-natte-iru"
    ],
    "examples": [
      {
        "ja": "そんなに心配する＿＿ですよ。",
        "answer": "ことはない",
        "pieces": [
          "そんなに",
          "心配する",
          "ことはないですよ。"
        ],
        "vi": "Không cần phải lo lắng đến thế đâu."
      },
      {
        "ja": "電話で話せるから、わざわざ来る＿＿。",
        "answer": "ことはない",
        "pieces": [
          "電話で話せるから、",
          "わざわざ",
          "来る",
          "ことはない。"
        ],
        "vi": "Gọi điện nói được rồi, không cần phải cất công đến."
      }
    ]
  },
  {
    "id": "ni-chigainai",
    "pattern": "〜に違いない",
    "level": 3,
    "form": "(thể thường) / Na / N + に違いない",
    "meaning": "ắt hẳn là",
    "note": "Người nói tin chắc dựa trên trực giác, cảm nhận.",
    "confusables": [
      "hazu",
      "ni-suginai",
      "to-iu-koto-da",
      "mono-ka",
      "tte"
    ],
    "examples": [
      {
        "ja": "電気が消えている。留守＿＿。",
        "answer": "に違いない",
        "pieces": [
          "電気が消えている。",
          "留守",
          "に違いない。"
        ],
        "vi": "Đèn tắt rồi. Ắt hẳn là không có ai ở nhà."
      },
      {
        "ja": "あの人が犯人＿＿。",
        "answer": "に違いない",
        "pieces": [
          "あの人が",
          "犯人",
          "に違いない。"
        ],
        "vi": "Người đó ắt hẳn là thủ phạm."
      }
    ]
  },
  {
    "id": "ni-suginai",
    "pattern": "〜にすぎない",
    "level": 3,
    "form": "N / (thể thường) + にすぎない",
    "meaning": "chẳng qua là",
    "note": "Nhấn mạnh rằng chỉ ở mức đó, không hơn.",
    "confusables": [
      "dake",
      "ni-kimatte-iru",
      "to-iu-koto-da"
    ],
    "examples": [
      {
        "ja": "これは私の意見＿＿。",
        "answer": "にすぎません",
        "pieces": [
          "これは",
          "私の意見",
          "にすぎません。"
        ],
        "vi": "Đây chẳng qua chỉ là ý kiến của tôi."
      },
      {
        "ja": "それはうわさ＿＿。",
        "answer": "にすぎない",
        "pieces": [
          "それは",
          "うわさ",
          "にすぎない。"
        ],
        "vi": "Đó chẳng qua chỉ là tin đồn."
      }
    ]
  },
  {
    "id": "ippou-da",
    "pattern": "〜一方だ",
    "level": 3,
    "form": "V (từ điển) + 一方だ",
    "meaning": "ngày càng (một chiều)",
    "note": "Sự thay đổi cứ tiến mãi theo một hướng, thường là xấu.",
    "confusables": [
      "ba-hodo",
      "ni-shitagatte",
      "ta-tokoro-n3"
    ],
    "examples": [
      {
        "ja": "物価は上がる＿＿です。",
        "answer": "一方",
        "pieces": [
          "物価は",
          "上がる",
          "一方です。"
        ],
        "vi": "Vật giá ngày càng tăng."
      },
      {
        "ja": "この町の人口は減る＿＿だ。",
        "answer": "一方",
        "pieces": [
          "この町の人口は",
          "減る",
          "一方だ。"
        ],
        "vi": "Dân số thị trấn này ngày càng giảm."
      }
    ]
  },
  {
    "id": "tabi-ni",
    "pattern": "〜たびに",
    "level": 3,
    "form": "V (từ điển) / Nの + たびに",
    "meaning": "mỗi lần",
    "note": "Lần nào làm việc đó thì cũng xảy ra điều ở vế sau.",
    "confusables": [
      "to-tomo-ni",
      "ippou-de",
      "ni-shitagatte"
    ],
    "examples": [
      {
        "ja": "この歌を聞く＿＿、国を思い出す。",
        "answer": "たびに",
        "pieces": [
          "この歌を",
          "聞く",
          "たびに、",
          "国を思い出す。"
        ],
        "vi": "Mỗi lần nghe bài hát này tôi lại nhớ quê."
      },
      {
        "ja": "旅行の＿＿、写真をたくさん撮ります。",
        "answer": "たびに",
        "pieces": [
          "旅行の",
          "たびに、",
          "写真を",
          "たくさん撮ります。"
        ],
        "vi": "Mỗi lần đi du lịch tôi đều chụp rất nhiều ảnh."
      }
    ]
  },
  {
    "id": "mama",
    "pattern": "〜まま",
    "level": 3,
    "form": "Vた / Vない / Aい / Nの + まま",
    "meaning": "để nguyên, cứ thế",
    "note": "Giữ nguyên một trạng thái mà làm việc khác.",
    "confusables": [
      "totan-ni"
    ],
    "examples": [
      {
        "ja": "電気をつけた＿＿寝てしまった。",
        "answer": "まま",
        "pieces": [
          "電気を",
          "つけた",
          "まま",
          "寝てしまった。"
        ],
        "vi": "Tôi để nguyên đèn mà ngủ mất."
      },
      {
        "ja": "靴をはいた＿＿、部屋に入らないでください。",
        "answer": "まま",
        "pieces": [
          "靴を",
          "はいた",
          "まま、",
          "部屋に入らないでください。"
        ],
        "vi": "Xin đừng đi nguyên giày vào phòng."
      }
    ]
  },
  {
    "id": "oki-ni",
    "pattern": "〜おきに",
    "level": 3,
    "form": "(số lượng) + おきに",
    "meaning": "cứ cách",
    "note": "Lặp lại đều đặn sau mỗi khoảng.",
    "confusables": [
      "kurai",
      "ni-watatte",
      "hodo-teido"
    ],
    "examples": [
      {
        "ja": "バスは十分＿＿来ます。",
        "answer": "おきに",
        "pieces": [
          "バスは",
          "十分",
          "おきに",
          "来ます。"
        ],
        "vi": "Xe buýt cứ cách mười phút lại có một chuyến."
      },
      {
        "ja": "この薬は六時間＿＿飲んでください。",
        "answer": "おきに",
        "pieces": [
          "この薬は",
          "六時間",
          "おきに",
          "飲んでください。"
        ],
        "vi": "Thuốc này cứ cách sáu tiếng uống một lần."
      }
    ]
  },
  {
    "id": "ba-hodo",
    "pattern": "〜ば〜ほど",
    "level": 3,
    "form": "V (thể ば) + V (từ điển) + ほど",
    "meaning": "càng … càng",
    "note": "Mức độ ở vế sau thay đổi theo vế trước.",
    "confusables": [
      "ippou-da",
      "ni-shitagatte",
      "to-tomo-ni"
    ],
    "examples": [
      {
        "ja": "日本語は勉強すればする＿＿おもしろい。",
        "answer": "ほど",
        "pieces": [
          "日本語は",
          "勉強すれば",
          "する",
          "ほど",
          "おもしろい。"
        ],
        "vi": "Tiếng Nhật càng học càng thú vị."
      },
      {
        "ja": "考えれば考える＿＿、分からなくなる。",
        "answer": "ほど",
        "pieces": [
          "考えれば",
          "考える",
          "ほど、",
          "分からなくなる。"
        ],
        "vi": "Càng nghĩ càng không hiểu."
      }
    ]
  },
  {
    "id": "to-shitara",
    "pattern": "〜としたら",
    "level": 3,
    "form": "(thể thường) + としたら",
    "meaning": "giả sử",
    "note": "Đặt một giả định rồi suy nghĩ tiếp.",
    "confusables": [
      "tara"
    ],
    "examples": [
      {
        "ja": "もし宝くじが当たった＿＿、何を買いますか。",
        "answer": "としたら",
        "pieces": [
          "もし",
          "宝くじが当たった",
          "としたら、",
          "何を買いますか。"
        ],
        "vi": "Giả sử trúng xổ số thì bạn sẽ mua gì?"
      },
      {
        "ja": "生まれ変わる＿＿、鳥になりたい。",
        "answer": "としたら",
        "pieces": [
          "生まれ変わる",
          "としたら、",
          "鳥になりたい。"
        ],
        "vi": "Giả sử được sinh ra lần nữa, tôi muốn làm chim."
      }
    ]
  },
  {
    "id": "rashii-seishitsu",
    "pattern": "〜らしい (đúng chất)",
    "level": 3,
    "form": "N + らしい",
    "meaning": "ra dáng, đúng chất",
    "note": "Mang đầy đủ đặc trưng tiêu biểu của N.",
    "confusables": [
      "ppoi",
      "rashii"
    ],
    "examples": [
      {
        "ja": "今日は春＿＿暖かい日ですね。",
        "answer": "らしい",
        "pieces": [
          "今日は",
          "春",
          "らしい",
          "暖かい日ですね。"
        ],
        "vi": "Hôm nay là một ngày ấm áp đúng chất mùa xuân nhỉ."
      },
      {
        "ja": "もっと男＿＿しなさい。",
        "answer": "らしく",
        "pieces": [
          "もっと",
          "男",
          "らしく",
          "しなさい。"
        ],
        "vi": "Hãy cư xử cho ra dáng đàn ông đi."
      }
    ]
  },
  {
    "id": "te-tamaranai",
    "pattern": "〜てたまらない",
    "level": 3,
    "form": "Vて / Aくて / Naで + たまらない",
    "meaning": "… không chịu được",
    "note": "Cảm xúc, cảm giác quá mạnh đến mức không kìm được.",
    "confusables": [],
    "examples": [
      {
        "ja": "のどがかわいて＿＿。",
        "answer": "たまらない",
        "pieces": [
          "のどが",
          "かわいて",
          "たまらない。"
        ],
        "vi": "Khát không chịu được."
      },
      {
        "ja": "家族に会いたくて＿＿。",
        "answer": "たまりません",
        "pieces": [
          "家族に",
          "会いたくて",
          "たまりません。"
        ],
        "vi": "Tôi nhớ gia đình không chịu được."
      }
    ]
  },
  {
    "id": "nai-koto-wa-nai",
    "pattern": "〜ないことはない",
    "level": 3,
    "form": "Vない + ことはない",
    "meaning": "không phải là không",
    "note": "Phủ định hai lần: vẫn có khả năng, nhưng không mạnh mẽ.",
    "confusables": [
      "koto-wa-nai"
    ],
    "examples": [
      {
        "ja": "刺身は食べられ＿＿です。",
        "answer": "ないことはない",
        "pieces": [
          "刺身は",
          "食べられ",
          "ないことはないです。"
        ],
        "vi": "Không phải là tôi không ăn được sashimi."
      },
      {
        "ja": "急げば、間に合わ＿＿。",
        "answer": "ないことはない",
        "pieces": [
          "急げば、",
          "間に合わ",
          "ないことはない。"
        ],
        "vi": "Nếu nhanh lên thì không phải là không kịp."
      }
    ]
  },
  {
    "id": "te-kara-denai-to",
    "pattern": "〜てからでないと",
    "level": 3,
    "form": "Vて + からでないと",
    "meaning": "nếu chưa … thì không",
    "note": "Phải làm xong việc trước thì mới làm được việc sau.",
    "confusables": [
      "te-kara"
    ],
    "examples": [
      {
        "ja": "親に聞いて＿＿、決められません。",
        "answer": "からでないと",
        "pieces": [
          "親に",
          "聞いて",
          "からでないと、",
          "決められません。"
        ],
        "vi": "Nếu chưa hỏi bố mẹ thì tôi không quyết được."
      },
      {
        "ja": "お金を払って＿＿、入れません。",
        "answer": "からでないと",
        "pieces": [
          "お金を",
          "払って",
          "からでないと、",
          "入れません。"
        ],
        "vi": "Chưa trả tiền thì không vào được."
      }
    ]
  },
  {
    "id": "ue-ni",
    "pattern": "〜うえに",
    "level": 3,
    "form": "(thể thường) / Naな / Nの + うえに",
    "meaning": "hơn nữa, lại còn",
    "note": "Thêm một điều cùng hướng vào điều đã nói.",
    "confusables": [
      "shi",
      "dake-de-naku",
      "kuse-ni",
      "kara-koso",
      "totan-ni",
      "ta-tokoro-n3",
      "kekka"
    ],
    "examples": [
      {
        "ja": "この部屋は広い＿＿、駅から近い。",
        "answer": "うえに",
        "pieces": [
          "この部屋は",
          "広い",
          "うえに、",
          "駅から近い。"
        ],
        "vi": "Căn phòng này rộng, lại còn gần ga."
      },
      {
        "ja": "道に迷った＿＿、雨まで降ってきた。",
        "answer": "うえに",
        "pieces": [
          "道に迷った",
          "うえに、",
          "雨まで",
          "降ってきた。"
        ],
        "vi": "Đã lạc đường, lại còn mưa nữa."
      }
    ]
  },
  {
    "id": "ni-shite-wa",
    "pattern": "〜にしては",
    "level": 3,
    "form": "N / (thể thường) + にしては",
    "meaning": "so với … mà",
    "note": "Kết quả khác với điều thường được mong đợi ở N.",
    "confusables": [
      "ni-kurabete",
      "nante"
    ],
    "examples": [
      {
        "ja": "初めて＿＿、上手にできましたね。",
        "answer": "にしては",
        "pieces": [
          "初めて",
          "にしては、",
          "上手に",
          "できましたね。"
        ],
        "vi": "So với lần đầu thì làm khá tốt nhỉ."
      },
      {
        "ja": "十月＿＿、今日は暑い。",
        "answer": "にしては",
        "pieces": [
          "十月",
          "にしては、",
          "今日は",
          "暑い。"
        ],
        "vi": "So với tháng Mười thì hôm nay nóng thật."
      }
    ]
  },
  {
    "id": "mono-da",
    "pattern": "〜ものだ",
    "level": 3,
    "form": "V (từ điển) / Vない + ものだ",
    "meaning": "vốn dĩ, lẽ thường",
    "note": "Nêu chân lý, lẽ thường hoặc lời khuyên chung.",
    "confusables": [
      "ni-kimatte-iru",
      "ni-chigainai",
      "to-iu-koto-da",
      "osore-ga-aru",
      "wake-ni-wa-ikanai",
      "mono-ka"
    ],
    "examples": [
      {
        "ja": "時間はすぐ過ぎる＿＿。",
        "answer": "ものだ",
        "pieces": [
          "時間は",
          "すぐ",
          "過ぎる",
          "ものだ。"
        ],
        "vi": "Thời gian vốn dĩ trôi qua rất nhanh."
      },
      {
        "ja": "人の悪口は言わない＿＿。",
        "answer": "ものです",
        "pieces": [
          "人の悪口は",
          "言わない",
          "ものです。"
        ],
        "vi": "Lẽ thường thì không nói xấu người khác."
      }
    ]
  },
  {
    "id": "dake-de-naku",
    "pattern": "〜だけでなく",
    "level": 3,
    "form": "N / (thể thường) + だけでなく",
    "meaning": "không chỉ … mà còn",
    "note": "Không chỉ điều đó mà còn thêm điều khác.",
    "confusables": [
      "ue-ni",
      "dake",
      "kara-koso",
      "to-tomo-ni",
      "kuse-ni"
    ],
    "examples": [
      {
        "ja": "この店は安い＿＿、サービスもいい。",
        "answer": "だけでなく",
        "pieces": [
          "この店は",
          "安い",
          "だけでなく、",
          "サービスもいい。"
        ],
        "vi": "Quán này không chỉ rẻ mà phục vụ còn tốt."
      },
      {
        "ja": "彼は英語＿＿、中国語も話せる。",
        "answer": "だけでなく",
        "pieces": [
          "彼は",
          "英語",
          "だけでなく、",
          "中国語も話せる。"
        ],
        "vi": "Anh ấy không chỉ nói tiếng Anh mà còn nói được tiếng Trung."
      }
    ]
  },
  {
    "id": "to-wa-kagiranai",
    "pattern": "〜とは限らない",
    "level": 3,
    "form": "(thể thường) + とは限らない",
    "meaning": "không hẳn lúc nào cũng",
    "note": "Thường là vậy nhưng vẫn có ngoại lệ.",
    "confusables": [
      "wake-dewanai",
      "to-iu-koto-da",
      "nante"
    ],
    "examples": [
      {
        "ja": "高い物がいい物だ＿＿。",
        "answer": "とは限らない",
        "pieces": [
          "高い物が",
          "いい物だ",
          "とは限らない。"
        ],
        "vi": "Đồ đắt không hẳn lúc nào cũng là đồ tốt."
      },
      {
        "ja": "日本人がみんなすしが好きだ＿＿。",
        "answer": "とは限りません",
        "pieces": [
          "日本人が",
          "みんな",
          "すしが好きだ",
          "とは限りません。"
        ],
        "vi": "Không hẳn người Nhật nào cũng thích sushi."
      }
    ]
  },
  {
    "id": "toka",
    "pattern": "〜とか〜とか",
    "level": 3,
    "form": "N / V + とか + N / V + とか",
    "meaning": "chẳng hạn như",
    "note": "Liệt kê vài ví dụ; văn nói.",
    "confusables": [
      "ya-nado",
      "wa-mochiron",
      "ni-kuwaete",
      "ni-kawatte",
      "to-tomo-ni"
    ],
    "examples": [
      {
        "ja": "休みの日は映画＿＿買い物とかに行きます。",
        "answer": "とか",
        "pieces": [
          "休みの日は",
          "映画",
          "とか",
          "買い物とかに",
          "行きます。"
        ],
        "vi": "Ngày nghỉ tôi đi xem phim, mua sắm chẳng hạn."
      },
      {
        "ja": "野菜＿＿果物をもっと食べたほうがいい。",
        "answer": "とか",
        "pieces": [
          "野菜",
          "とか",
          "果物を",
          "もっと食べたほうがいい。"
        ],
        "vi": "Nên ăn thêm rau, trái cây chẳng hạn."
      }
    ]
  },
  {
    "id": "ni-shitagatte",
    "pattern": "〜にしたがって",
    "level": 3,
    "form": "V (từ điển) / N + にしたがって",
    "meaning": "cùng với việc, theo đà",
    "note": "Một thay đổi kéo theo một thay đổi khác.",
    "confusables": [
      "ba-hodo",
      "ippou-da"
    ],
    "examples": [
      {
        "ja": "年を取る＿＿、体が弱くなる。",
        "answer": "にしたがって",
        "pieces": [
          "年を取る",
          "にしたがって、",
          "体が弱くなる。"
        ],
        "vi": "Càng có tuổi thì cơ thể càng yếu đi."
      },
      {
        "ja": "町が大きくなる＿＿、人も増えた。",
        "answer": "にしたがって",
        "pieces": [
          "町が大きくなる",
          "にしたがって、",
          "人も増えた。"
        ],
        "vi": "Cùng với việc thị trấn lớn lên, người cũng đông hơn."
      }
    ]
  },
  {
    "id": "you-to-suru",
    "pattern": "〜ようとする",
    "level": 3,
    "form": "V (ý chí) + とする",
    "meaning": "toan, sắp sửa",
    "note": "Định làm, hoặc vừa sắp làm thì có việc khác xảy ra.",
    "confusables": [
      "you-to-omou"
    ],
    "examples": [
      {
        "ja": "家を出よう＿＿とき、電話が鳴った。",
        "answer": "とした",
        "pieces": [
          "家を",
          "出よう",
          "としたとき、",
          "電話が鳴った。"
        ],
        "vi": "Lúc tôi định ra khỏi nhà thì điện thoại reo."
      },
      {
        "ja": "赤ちゃんが立とう＿＿。",
        "answer": "としています",
        "pieces": [
          "赤ちゃんが",
          "立とう",
          "としています。"
        ],
        "vi": "Em bé đang cố đứng dậy."
      }
    ]
  },
  {
    "id": "tokoro-datta",
    "pattern": "〜ところだった",
    "level": 3,
    "form": "V (từ điển) + ところだった",
    "meaning": "suýt nữa thì",
    "note": "Việc xấu suýt xảy ra nhưng rốt cuộc đã không xảy ra.",
    "confusables": [
      "ta-tokoro",
      "osore-ga-aru"
    ],
    "examples": [
      {
        "ja": "もう少しで車にぶつかる＿＿。",
        "answer": "ところだった",
        "pieces": [
          "もう少しで",
          "車に",
          "ぶつかる",
          "ところだった。"
        ],
        "vi": "Suýt nữa thì đâm vào xe hơi."
      },
      {
        "ja": "寝坊して、電車に遅れる＿＿。",
        "answer": "ところでした",
        "pieces": [
          "寝坊して、",
          "電車に",
          "遅れる",
          "ところでした。"
        ],
        "vi": "Ngủ quên nên suýt nữa thì lỡ tàu."
      }
    ]
  },
  {
    "id": "kekka",
    "pattern": "〜結果",
    "level": 3,
    "form": "Vた / Nの + 結果",
    "meaning": "kết quả là",
    "note": "Kết quả sau một quá trình; văn viết.",
    "confusables": [
      "saichuu-ni",
      "tsuide-ni"
    ],
    "examples": [
      {
        "ja": "よく話し合った＿＿、計画を変えることにした。",
        "answer": "結果",
        "pieces": [
          "よく",
          "話し合った",
          "結果、",
          "計画を変えることにした。"
        ],
        "vi": "Sau khi bàn bạc kỹ, chúng tôi quyết định đổi kế hoạch."
      },
      {
        "ja": "調査の＿＿、原因が分かりました。",
        "answer": "結果",
        "pieces": [
          "調査の",
          "結果、",
          "原因が分かりました。"
        ],
        "vi": "Kết quả điều tra đã tìm ra nguyên nhân."
      }
    ]
  },
  {
    "id": "ni-kanshite",
    "pattern": "〜に関して",
    "level": 3,
    "form": "N + に関して; N + に関する + N",
    "meaning": "liên quan đến, xoay quanh",
    "note": "Giống 〜について nhưng trang trọng hơn, hay dùng trong báo cáo, thông báo.",
    "confusables": [
      "ni-tsuite",
      "ni-taishite",
      "tte"
    ],
    "examples": [
      {
        "ja": "この事件＿＿何か知っていますか。",
        "answer": "に関して",
        "pieces": [
          "この",
          "事件",
          "に関して",
          "何か知っていますか。"
        ],
        "vi": "Bạn có biết gì liên quan đến vụ án này không?"
      },
      {
        "ja": "アンケートの結果＿＿質問はありませんか。",
        "answer": "に関して",
        "pieces": [
          "アンケートの",
          "結果",
          "に関して",
          "質問は",
          "ありませんか。"
        ],
        "vi": "Có ai hỏi gì liên quan đến kết quả khảo sát không?"
      }
    ]
  },
  {
    "id": "wo-moto-ni",
    "pattern": "〜をもとに",
    "level": 3,
    "form": "N + をもとに(して)",
    "meaning": "dựa trên, lấy … làm gốc",
    "note": "Dùng một thứ làm chất liệu, cơ sở để tạo ra thứ khác.",
    "confusables": [
      "wo-chuushin-ni",
      "toori-ni",
      "wo-kikkake-ni",
      "ni-shitagatte",
      "ni-yotte"
    ],
    "examples": [
      {
        "ja": "この映画は本当にあった話＿＿作られた。",
        "answer": "をもとに",
        "pieces": [
          "この映画は",
          "本当にあった話",
          "をもとに",
          "作られた。"
        ],
        "vi": "Phim này được làm dựa trên một câu chuyện có thật."
      },
      {
        "ja": "調査の結果＿＿、新しい計画を立てた。",
        "answer": "をもとに",
        "pieces": [
          "調査の",
          "結果",
          "をもとに、",
          "新しい計画を立てた。"
        ],
        "vi": "Chúng tôi lập kế hoạch mới dựa trên kết quả khảo sát."
      }
    ]
  },
  {
    "id": "wo-chuushin-ni",
    "pattern": "〜を中心に",
    "level": 3,
    "form": "N + を中心に(して)",
    "meaning": "lấy … làm trung tâm, chủ yếu quanh",
    "note": "Thứ quan trọng nhất hoặc nằm ở giữa, xung quanh là những thứ khác.",
    "confusables": [
      "wo-moto-ni",
      "wo-tooshite",
      "wo-kikkake-ni"
    ],
    "examples": [
      {
        "ja": "この歌は、若い女性＿＿人気が広がった。",
        "answer": "を中心に",
        "pieces": [
          "この歌は、",
          "若い女性",
          "を中心に",
          "人気が広がった。"
        ],
        "vi": "Bài hát này nổi lên chủ yếu trong giới nữ trẻ."
      },
      {
        "ja": "地球は太陽＿＿回っている。",
        "answer": "を中心に",
        "pieces": [
          "地球は",
          "太陽",
          "を中心に回っている。"
        ],
        "vi": "Trái Đất quay quanh Mặt Trời."
      }
    ]
  },
  {
    "id": "wo-tooshite",
    "pattern": "〜を通して",
    "level": 3,
    "form": "N + を通して",
    "meaning": "thông qua",
    "note": "Dùng người, việc hay phương tiện nào đó làm trung gian.",
    "confusables": [
      "ni-yotte",
      "wo-chuushin-ni",
      "wo-kikkake-ni"
    ],
    "examples": [
      {
        "ja": "私は友達＿＿今の妻と知り合った。",
        "answer": "を通して",
        "pieces": [
          "私は",
          "友達",
          "を通して",
          "今の妻と知り合った。"
        ],
        "vi": "Tôi quen vợ tôi bây giờ thông qua bạn bè."
      },
      {
        "ja": "スポーツ＿＿、友達がたくさんできた。",
        "answer": "を通して",
        "pieces": [
          "スポーツ",
          "を通して、",
          "友達がたくさんできた。"
        ],
        "vi": "Thông qua thể thao, tôi có thêm nhiều bạn."
      }
    ]
  },
  {
    "id": "wo-kikkake-ni",
    "pattern": "〜をきっかけに",
    "level": 3,
    "form": "N + をきっかけに(して)",
    "meaning": "nhân dịp, từ (cơ duyên) đó mà",
    "note": "Một sự việc trở thành khởi đầu cho thay đổi hoặc hành động mới.",
    "confusables": [
      "okage-de",
      "te-irai",
      "to-tomo-ni",
      "ni-kuwaete",
      "ni-yotte"
    ],
    "examples": [
      {
        "ja": "留学＿＿、料理を始めました。",
        "answer": "をきっかけに",
        "pieces": [
          "留学",
          "をきっかけに、",
          "料理を始めました。"
        ],
        "vi": "Từ dịp đi du học mà tôi bắt đầu nấu ăn."
      },
      {
        "ja": "病気＿＿、父はたばこをやめた。",
        "answer": "をきっかけに",
        "pieces": [
          "病気",
          "をきっかけに、",
          "父はたばこをやめた。"
        ],
        "vi": "Sau trận ốm, bố tôi bỏ thuốc lá luôn."
      }
    ]
  },
  {
    "id": "ni-kuwaete",
    "pattern": "〜に加えて",
    "level": 3,
    "form": "N + に加えて",
    "meaning": "thêm vào đó còn, cộng thêm",
    "note": "Thêm một thứ nữa vào thứ đã có. Trang trọng.",
    "confusables": [
      "ue-ni",
      "dake-de-naku",
      "wa-mochiron",
      "to-tomo-ni"
    ],
    "examples": [
      {
        "ja": "雨＿＿、風も強くなってきた。",
        "answer": "に加えて",
        "pieces": [
          "雨",
          "に加えて、",
          "風も",
          "強く",
          "なってきた。"
        ],
        "vi": "Đã mưa lại thêm gió mỗi lúc một mạnh."
      },
      {
        "ja": "彼女は英語＿＿、中国語も話せる。",
        "answer": "に加えて",
        "pieces": [
          "彼女は英語",
          "に加えて、",
          "中国語も",
          "話せる。"
        ],
        "vi": "Ngoài tiếng Anh, cô ấy còn nói được cả tiếng Trung."
      }
    ]
  },
  {
    "id": "ni-kawatte",
    "pattern": "〜に代わって",
    "level": 3,
    "form": "N + に代わって",
    "meaning": "thay mặt, đảm nhận thay",
    "note": "Ai hoặc cái gì làm thay vai trò của người, vật khác.",
    "confusables": [
      "kawari-ni",
      "to-shite",
      "to-tomo-ni",
      "ni-kuwaete"
    ],
    "examples": [
      {
        "ja": "病気の部長＿＿、私が会議に出ます。",
        "answer": "に代わって",
        "pieces": [
          "病気の",
          "部長",
          "に代わって、",
          "私が会議に出ます。"
        ],
        "vi": "Trưởng phòng bị ốm nên tôi dự họp thay."
      },
      {
        "ja": "将来、人間＿＿ロボットが働くだろう。",
        "answer": "に代わって",
        "pieces": [
          "将来、",
          "人間",
          "に代わって",
          "ロボットが働くだろう。"
        ],
        "vi": "Tương lai robot có lẽ sẽ làm việc thay con người."
      }
    ]
  },
  {
    "id": "kara-ni-kakete",
    "pattern": "〜から〜にかけて",
    "level": 3,
    "form": "N + から + N + にかけて",
    "meaning": "khoảng từ … sang đến",
    "note": "Khoảng thời gian hoặc nơi chốn không có ranh giới rõ ràng.",
    "confusables": [
      "kara-made",
      "ni-watatte"
    ],
    "examples": [
      {
        "ja": "今夜から明日の朝＿＿、雪が降るでしょう。",
        "answer": "にかけて",
        "pieces": [
          "今夜から",
          "明日の朝",
          "にかけて、",
          "雪が降るでしょう。"
        ],
        "vi": "Từ đêm nay sang đến sáng mai chắc trời sẽ có tuyết."
      },
      {
        "ja": "この花は春から夏＿＿咲く。",
        "answer": "にかけて",
        "pieces": [
          "この花は",
          "春から",
          "夏",
          "にかけて咲く。"
        ],
        "vi": "Hoa này nở khoảng từ mùa xuân sang mùa hè."
      }
    ]
  },
  {
    "id": "ni-watatte",
    "pattern": "〜にわたって",
    "level": 3,
    "form": "N (thời gian, phạm vi) + にわたって",
    "meaning": "suốt, trải khắp",
    "note": "Nhấn mạnh thời gian dài hoặc phạm vi rộng.",
    "confusables": [
      "kara-ni-kakete",
      "aida",
      "ni-oite",
      "ni-taishite",
      "wo-tooshite",
      "wo-chuushin-ni"
    ],
    "examples": [
      {
        "ja": "長い期間＿＿、調査が行われた。",
        "answer": "にわたって",
        "pieces": [
          "長い",
          "期間",
          "にわたって、",
          "調査が行われた。"
        ],
        "vi": "Cuộc khảo sát được tiến hành suốt một thời gian dài."
      },
      {
        "ja": "台風は広い地域＿＿被害を与えた。",
        "answer": "にわたって",
        "pieces": [
          "台風は",
          "広い地域",
          "にわたって被害を与えた。"
        ],
        "vi": "Bão gây thiệt hại trên khắp một vùng rộng."
      }
    ]
  },
  {
    "id": "ni-tsurete",
    "pattern": "〜につれて",
    "level": 3,
    "form": "Vる / N + につれて",
    "meaning": "càng … thì dần dần càng",
    "note": "Một thay đổi kéo theo thay đổi khác. Vế sau không dùng ý định.",
    "confusables": [
      "ni-shitagatte",
      "ba-hodo",
      "to-tomo-ni",
      "tabi-ni",
      "uchi-ni",
      "hodo-teido",
      "hodo-wa-nai"
    ],
    "examples": [
      {
        "ja": "年を取る＿＿、体力が落ちてくる。",
        "answer": "につれて",
        "pieces": [
          "年を",
          "取る",
          "につれて、",
          "体力が落ちてくる。"
        ],
        "vi": "Càng có tuổi thì thể lực càng giảm."
      },
      {
        "ja": "暗くなる＿＿、町の明かりが増えていった。",
        "answer": "につれて",
        "pieces": [
          "暗くなる",
          "につれて、",
          "町の明かりが増えていった。"
        ],
        "vi": "Trời càng tối thì đèn trong phố càng sáng nhiều."
      }
    ]
  },
  {
    "id": "to-tomo-ni",
    "pattern": "〜とともに",
    "level": 3,
    "form": "N / Vる + とともに",
    "meaning": "cùng chung với, song song với",
    "note": "Cùng ai đó, hoặc hai thay đổi xảy ra cùng lúc. Văn viết.",
    "confusables": [
      "to-issho",
      "ni-tsurete",
      "ni-shitagatte",
      "to-shite",
      "ni-yotte",
      "wo-tooshite"
    ],
    "examples": [
      {
        "ja": "正月は家族＿＿過ごすつもりだ。",
        "answer": "とともに",
        "pieces": [
          "正月は",
          "家族",
          "とともに過ごす",
          "つもりだ。"
        ],
        "vi": "Tết tôi định ở bên gia đình."
      },
      {
        "ja": "医学の進歩＿＿、人の命は長くなった。",
        "answer": "とともに",
        "pieces": [
          "医学の",
          "進歩",
          "とともに、",
          "人の命は長くなった。"
        ],
        "vi": "Y học tiến bộ, tuổi thọ con người cũng tăng theo."
      }
    ]
  },
  {
    "id": "tsuide-ni",
    "pattern": "〜ついでに",
    "level": 3,
    "form": "Vる・Vた / Nの + ついでに",
    "meaning": "tiện thể",
    "note": "Nhân làm việc chính thì làm luôn việc khác.",
    "confusables": [
      "nagara",
      "tabi-ni",
      "kawari-ni",
      "saichuu-ni"
    ],
    "examples": [
      {
        "ja": "買い物に行く＿＿、手紙を出してきて。",
        "answer": "ついでに",
        "pieces": [
          "買い物に",
          "行く",
          "ついでに、",
          "手紙を出してきて。"
        ],
        "vi": "Đi chợ thì tiện thể gửi thư giúp mình nhé."
      },
      {
        "ja": "散歩の＿＿、パンを買ってきた。",
        "answer": "ついでに",
        "pieces": [
          "散歩の",
          "ついでに、",
          "パンを買ってきた。"
        ],
        "vi": "Đi dạo tiện thể tôi mua luôn bánh mì về."
      }
    ]
  },
  {
    "id": "saichuu-ni",
    "pattern": "〜最中に",
    "level": 3,
    "form": "Vている / Nの + 最中に",
    "meaning": "đang giữa lúc",
    "note": "Đúng lúc cao điểm của một việc thì chuyện khác chen vào.",
    "confusables": [
      "aida-ni",
      "totan-ni",
      "te-iru-tokoro",
      "tabi-ni",
      "uchi-ni"
    ],
    "examples": [
      {
        "ja": "会議の＿＿、電話が鳴ってしまった。",
        "answer": "最中に",
        "pieces": [
          "会議の",
          "最中に、",
          "電話が鳴って",
          "しまった。"
        ],
        "vi": "Đang giữa cuộc họp thì điện thoại reo."
      },
      {
        "ja": "シャワーを浴びている＿＿地震が起きた。",
        "answer": "最中に",
        "pieces": [
          "シャワーを",
          "浴びている",
          "最中に",
          "地震が起きた。"
        ],
        "vi": "Đang tắm dở thì có động đất."
      }
    ]
  },
  {
    "id": "totan-ni",
    "pattern": "〜とたんに",
    "level": 3,
    "form": "Vた + とたんに",
    "meaning": "vừa mới … thì lập tức",
    "note": "Ngay sau một việc, việc bất ngờ xảy ra. Vế sau không phải ý định của mình.",
    "confusables": [
      "to-joken",
      "saichuu-ni",
      "ta-tokoro",
      "tame-riyuu",
      "sei-de",
      "kekka",
      "ta-tokoro-n3",
      "kara-koso"
    ],
    "examples": [
      {
        "ja": "窓を開けた＿＿、虫が入ってきた。",
        "answer": "とたんに",
        "pieces": [
          "窓を",
          "開けた",
          "とたんに、",
          "虫が入ってきた。"
        ],
        "vi": "Vừa mở cửa sổ là côn trùng bay vào ngay."
      },
      {
        "ja": "立ち上がった＿＿、頭が痛くなった。",
        "answer": "とたんに",
        "pieces": [
          "立ち上がった",
          "とたんに、",
          "頭が痛くなった。"
        ],
        "vi": "Vừa đứng dậy thì đầu đau nhói."
      }
    ]
  },
  {
    "id": "kuse-ni",
    "pattern": "〜くせに",
    "level": 3,
    "form": "Thể thường (Naな / Nの) + くせに",
    "meaning": "đã … lại còn, … thế mà (chê trách)",
    "note": "Giống 〜のに nhưng có ý chê, trách, coi thường.",
    "confusables": [
      "noni",
      "wari-ni",
      "mama",
      "uchi-ni"
    ],
    "examples": [
      {
        "ja": "何も知らない＿＿、偉そうなことを言うな。",
        "answer": "くせに",
        "pieces": [
          "何も",
          "知らない",
          "くせに、",
          "偉そうなことを言うな。"
        ],
        "vi": "Chẳng biết gì mà đừng có lên mặt."
      },
      {
        "ja": "彼は大人の＿＿、注射が怖くて泣いた。",
        "answer": "くせに",
        "pieces": [
          "彼は大人の",
          "くせに、",
          "注射が怖くて",
          "泣いた。"
        ],
        "vi": "Anh ấy lớn đầu rồi mà còn khóc vì sợ tiêm."
      }
    ]
  },
  {
    "id": "wari-ni",
    "pattern": "〜わりに",
    "level": 3,
    "form": "Thể thường (Naな / Nの) + わりに(は)",
    "meaning": "tuy … nhưng lại (không tương xứng)",
    "note": "Kết quả không tương xứng với mức độ ở vế trước.",
    "confusables": [
      "ni-shite-wa",
      "kuse-ni",
      "noni",
      "ue-ni",
      "ippou-de",
      "dake-de-naku"
    ],
    "examples": [
      {
        "ja": "この店は値段が安い＿＿、味がいい。",
        "answer": "わりに",
        "pieces": [
          "この店は値段が",
          "安い",
          "わりに、",
          "味がいい。"
        ],
        "vi": "Quán này giá rẻ mà lại ngon."
      },
      {
        "ja": "弟はよく食べる＿＿、全然太らない。",
        "answer": "わりに",
        "pieces": [
          "弟はよく",
          "食べる",
          "わりに、",
          "全然太らない。"
        ],
        "vi": "Em trai tôi ăn nhiều mà chẳng béo chút nào."
      }
    ]
  },
  {
    "id": "wa-mochiron",
    "pattern": "〜はもちろん",
    "level": 3,
    "form": "N + はもちろん",
    "meaning": "… thì khỏi nói, đến cả",
    "note": "Điều đương nhiên thì khỏi bàn, cả điều khác cũng vậy.",
    "confusables": [
      "dake-de-naku",
      "ni-kuwaete",
      "sae"
    ],
    "examples": [
      {
        "ja": "この店は休みの日＿＿、平日も込んでいる。",
        "answer": "はもちろん",
        "pieces": [
          "この店は休みの日",
          "はもちろん、",
          "平日も",
          "込んでいる。"
        ],
        "vi": "Quán này ngày nghỉ thì khỏi nói, ngày thường cũng đông."
      },
      {
        "ja": "彼は漢字＿＿、ひらがなも読めない。",
        "answer": "はもちろん",
        "pieces": [
          "彼は漢字",
          "はもちろん、",
          "ひらがなも",
          "読めない。"
        ],
        "vi": "Kanji thì khỏi nói, đến hiragana anh ấy cũng không đọc được."
      }
    ]
  },
  {
    "id": "darake",
    "pattern": "〜だらけ",
    "level": 3,
    "form": "N + だらけ",
    "meaning": "đầy (thứ khó chịu), bê bết",
    "note": "Có quá nhiều thứ không hay, gây ấn tượng xấu.",
    "confusables": [
      "bakari",
      "ppoi",
      "bakari-shite"
    ],
    "examples": [
      {
        "ja": "雨の中で遊んで、服が泥＿＿になった。",
        "answer": "だらけ",
        "pieces": [
          "雨の中で遊んで、",
          "服が",
          "泥",
          "だらけになった。"
        ],
        "vi": "Chơi dưới mưa nên quần áo bê bết bùn đất."
      },
      {
        "ja": "このレポートは字の間違い＿＿だ。",
        "answer": "だらけ",
        "pieces": [
          "このレポートは",
          "字の",
          "間違い",
          "だらけだ。"
        ],
        "vi": "Bài báo cáo này đầy lỗi chính tả."
      }
    ]
  },
  {
    "id": "gachi",
    "pattern": "〜がち",
    "level": 3,
    "form": "Vます (bỏ ます) / N + がち",
    "meaning": "dễ bị, có xu hướng (xấu)",
    "note": "Dễ rơi vào một tình trạng không tốt nhiều lần.",
    "confusables": [
      "gimi",
      "ppoi",
      "yasui",
      "kake",
      "darake",
      "bakari-shite"
    ],
    "examples": [
      {
        "ja": "冬は外に出ないので、運動不足になり＿＿だ。",
        "answer": "がち",
        "pieces": [
          "冬は",
          "外に出ないので、",
          "運動不足になり",
          "がちだ。"
        ],
        "vi": "Mùa đông ít ra ngoài nên dễ bị thiếu vận động."
      },
      {
        "ja": "妹は小さい時、病気＿＿だった。",
        "answer": "がち",
        "pieces": [
          "妹は小さい時、",
          "病気",
          "がちだった。"
        ],
        "vi": "Hồi nhỏ em gái tôi hay ốm."
      }
    ]
  },
  {
    "id": "gimi",
    "pattern": "〜気味",
    "level": 3,
    "form": "Vます (bỏ ます) / N + 気味",
    "meaning": "hơi có vẻ (không khỏe)",
    "note": "Cảm thấy hơi có dấu hiệu không tốt.",
    "confusables": [
      "gachi",
      "ppoi"
    ],
    "examples": [
      {
        "ja": "今日は風邪＿＿なので、早く帰ります。",
        "answer": "気味",
        "pieces": [
          "今日は風邪",
          "気味なので、",
          "早く",
          "帰ります。"
        ],
        "vi": "Hôm nay tôi hơi có vẻ cảm nên về sớm."
      },
      {
        "ja": "最近仕事が忙しくて、疲れ＿＿だ。",
        "answer": "気味",
        "pieces": [
          "最近仕事が",
          "忙しくて、",
          "疲れ",
          "気味だ。"
        ],
        "vi": "Dạo này việc nhiều nên tôi hơi mệt."
      }
    ]
  },
  {
    "id": "kiru",
    "pattern": "〜きる・〜きれない",
    "level": 3,
    "form": "Vます (bỏ ます) + きる / きれない",
    "meaning": "làm hết sạch, … không xuể",
    "note": "Làm trọn vẹn đến cùng. 〜きれない: nhiều quá không làm hết được.",
    "confusables": [
      "owaru"
    ],
    "examples": [
      {
        "ja": "四十二キロを最後まで走り＿＿。",
        "answer": "きった",
        "pieces": [
          "四十二キロを",
          "最後まで走り",
          "きった。"
        ],
        "vi": "Tôi đã chạy trọn 42 cây số đến cùng."
      },
      {
        "ja": "料理が多すぎて、一人では食べ＿＿。",
        "answer": "きれない",
        "pieces": [
          "料理が",
          "多すぎて、",
          "一人では食べ",
          "きれない。"
        ],
        "vi": "Đồ ăn nhiều quá, một mình ăn không xuể."
      }
    ]
  },
  {
    "id": "kake",
    "pattern": "〜かけ・〜かける",
    "level": 3,
    "form": "Vます (bỏ ます) + かけの + N / かける",
    "meaning": "đang … dở, mới … nửa chừng",
    "note": "Đã bắt đầu nhưng chưa xong.",
    "confusables": [
      "hajimeru",
      "te-iru-tokoro",
      "naosu"
    ],
    "examples": [
      {
        "ja": "机の上に飲み＿＿のコーヒーがある。",
        "answer": "かけ",
        "pieces": [
          "机の",
          "上に",
          "飲み",
          "かけの",
          "コーヒーがある。"
        ],
        "vi": "Trên bàn có cốc cà phê uống dở."
      },
      {
        "ja": "彼は何か言い＿＿、やめた。",
        "answer": "かけて",
        "pieces": [
          "彼は何か",
          "言い",
          "かけて、",
          "やめた。"
        ],
        "vi": "Anh ấy định nói gì đó rồi lại thôi."
      }
    ]
  },
  {
    "id": "naosu",
    "pattern": "〜なおす",
    "level": 3,
    "form": "Vます (bỏ ます) + なおす",
    "meaning": "làm lại (cho tốt hơn)",
    "note": "Làm lại một lần nữa để sửa cho tốt.",
    "confusables": [
      "tsuzukeru"
    ],
    "examples": [
      {
        "ja": "字が汚かったので、もう一度書き＿＿。",
        "answer": "なおした",
        "pieces": [
          "字が",
          "汚かったので、",
          "もう一度",
          "書き",
          "なおした。"
        ],
        "vi": "Chữ xấu quá nên tôi viết lại lần nữa."
      },
      {
        "ja": "よく考え＿＿返事をします。",
        "answer": "なおして",
        "pieces": [
          "よく",
          "考え",
          "なおして",
          "返事をします。"
        ],
        "vi": "Tôi sẽ nghĩ lại kỹ rồi trả lời."
      }
    ]
  },
  {
    "id": "au",
    "pattern": "〜あう",
    "level": 3,
    "form": "Vます (bỏ ます) + あう",
    "meaning": "… lẫn nhau, cùng nhau",
    "note": "Hai bên cùng làm với nhau hoặc cho nhau.",
    "confusables": [
      "naosu"
    ],
    "examples": [
      {
        "ja": "困った時は、みんなで助け＿＿。",
        "answer": "あおう",
        "pieces": [
          "困った",
          "時は、",
          "みんなで助け",
          "あおう。"
        ],
        "vi": "Lúc khó khăn, mọi người hãy giúp đỡ lẫn nhau."
      },
      {
        "ja": "二人は将来について何時間も話し＿＿。",
        "answer": "あった",
        "pieces": [
          "二人は",
          "将来について何時間も",
          "話し",
          "あった。"
        ],
        "vi": "Hai người đã bàn với nhau hàng giờ về tương lai."
      }
    ]
  },
  {
    "id": "beki",
    "pattern": "〜べきだ",
    "level": 3,
    "form": "Vる + べきだ (する → するべき / すべき)",
    "meaning": "đúng ra phải, phải nên",
    "note": "Ý kiến mạnh: làm vậy mới đúng. Phủ định là 〜べきではない.",
    "confusables": [
      "hou-ga-ii",
      "nakereba",
      "koto-da",
      "shika-nai-n3",
      "mono-da",
      "koto-ni-natte-iru",
      "koto-wa-nai",
      "ni-chigainai",
      "ni-kimatte-iru"
    ],
    "examples": [
      {
        "ja": "悪いことをしたら、すぐに謝る＿＿。",
        "answer": "べきだ",
        "pieces": [
          "悪いことを",
          "したら、",
          "すぐに謝る",
          "べきだ。"
        ],
        "vi": "Làm sai thì phải xin lỗi ngay mới đúng."
      },
      {
        "ja": "私はもっと早く彼に謝る＿＿。",
        "answer": "べきだった",
        "pieces": [
          "私は",
          "もっと早く彼に",
          "謝る",
          "べきだった。"
        ],
        "vi": "Đáng lẽ tôi phải xin lỗi anh ấy sớm hơn."
      }
    ]
  },
  {
    "id": "shika-nai-n3",
    "pattern": "〜しかない",
    "level": 3,
    "form": "Vる + しかない",
    "meaning": "chỉ còn cách",
    "note": "Không còn lựa chọn nào khác.",
    "confusables": [
      "shika-nai",
      "nakereba",
      "wake-ni-wa-ikanai",
      "beki",
      "koto-da",
      "wake-da",
      "mono-da",
      "to-iu-koto-da",
      "ni-chigainai",
      "ni-kimatte-iru"
    ],
    "examples": [
      {
        "ja": "電車がないから、歩いて帰る＿＿。",
        "answer": "しかない",
        "pieces": [
          "電車が",
          "ないから、",
          "歩いて",
          "帰る",
          "しかない。"
        ],
        "vi": "Hết tàu rồi, chỉ còn cách đi bộ về."
      },
      {
        "ja": "ここまで来たら、最後までやる＿＿。",
        "answer": "しかない",
        "pieces": [
          "ここまで来たら、",
          "最後まで",
          "やる",
          "しかない。"
        ],
        "vi": "Đã đến nước này thì chỉ còn cách làm đến cùng."
      }
    ]
  },
  {
    "id": "wake-ni-wa-ikanai",
    "pattern": "〜わけにはいかない",
    "level": 3,
    "form": "Vる / Vない + わけにはいかない",
    "meaning": "không thể … được (vì lương tâm)",
    "note": "Về đạo lý hay trách nhiệm thì không thể làm vậy, dù muốn.",
    "confusables": [
      "wake-ga-nai",
      "shika-nai-n3",
      "te-wa-ikenai",
      "koto-wa-nai",
      "wake-dewanai",
      "mono-ka"
    ],
    "examples": [
      {
        "ja": "明日は試験だから、今日は遊ぶ＿＿。",
        "answer": "わけにはいかない",
        "pieces": [
          "明日は",
          "試験だから、",
          "今日は遊ぶ",
          "わけにはいかない。"
        ],
        "vi": "Mai thi rồi nên hôm nay không thể đi chơi được."
      },
      {
        "ja": "友達との約束だから、誰にも話す＿＿。",
        "answer": "わけにはいかない",
        "pieces": [
          "友達との",
          "約束だから、",
          "誰にも",
          "話す",
          "わけにはいかない。"
        ],
        "vi": "Đã hứa với bạn nên tôi không thể kể với ai được."
      }
    ]
  },
  {
    "id": "koto-da",
    "pattern": "〜ことだ",
    "level": 3,
    "form": "Vる / Vない + ことだ",
    "meaning": "điều cần làm là, tốt nhất là",
    "note": "Lời khuyên, thường từ người trên.",
    "confusables": [
      "beki",
      "hou-ga-ii",
      "koto-wa-nai",
      "shika-nai-n3",
      "mono-da"
    ],
    "examples": [
      {
        "ja": "風邪を治したいなら、ゆっくり休む＿＿。",
        "answer": "ことだ",
        "pieces": [
          "風邪を",
          "治したいなら、",
          "ゆっくり休む",
          "ことだ。"
        ],
        "vi": "Muốn khỏi cảm thì tốt nhất là nghỉ ngơi cho kỹ."
      },
      {
        "ja": "上手になりたければ、毎日練習する＿＿。",
        "answer": "ことだ",
        "pieces": [
          "上手に",
          "なりたければ、",
          "毎日練習する",
          "ことだ。"
        ],
        "vi": "Muốn giỏi thì điều cần làm là luyện tập mỗi ngày."
      }
    ]
  },
  {
    "id": "mono-ka",
    "pattern": "〜ものか",
    "level": 3,
    "form": "Vる / Aい / Naな + ものか",
    "meaning": "đời nào, nhất định không",
    "note": "Phủ định rất mạnh theo cảm xúc. Văn nói hay dùng 〜もんか.",
    "confusables": [
      "wake-ga-nai",
      "hazu-ga-nai",
      "koto-wa-nai",
      "wake-ni-wa-ikanai"
    ],
    "examples": [
      {
        "ja": "あんなまずい店、二度と行く＿＿。",
        "answer": "ものか",
        "pieces": [
          "あんな",
          "まずい店、",
          "二度と行く",
          "ものか。"
        ],
        "vi": "Cái quán dở tệ đó, đời nào tôi quay lại."
      },
      {
        "ja": "あんな人に二度とお金を貸す＿＿。",
        "answer": "ものか",
        "pieces": [
          "あんな",
          "人に二度と",
          "お金を貸す",
          "ものか。"
        ],
        "vi": "Hạng người đó, đời nào tôi cho mượn tiền lần nữa."
      }
    ]
  },
  {
    "id": "to-iu-yori",
    "pattern": "〜というより",
    "level": 3,
    "form": "Thể thường / N + というより",
    "meaning": "nói là … thì đúng hơn là",
    "note": "Cách nói thứ hai sát hơn cách thứ nhất.",
    "confusables": [
      "yori-hou",
      "wake-dewanai",
      "dake-de-naku",
      "ni-totte",
      "ni-shite-wa"
    ],
    "examples": [
      {
        "ja": "今日は涼しい＿＿寒いくらいだ。",
        "answer": "というより",
        "pieces": [
          "今日は",
          "涼しい",
          "というより",
          "寒いくらいだ。"
        ],
        "vi": "Hôm nay phải nói là lạnh chứ không còn là mát nữa."
      },
      {
        "ja": "彼は先生＿＿友達のような人だ。",
        "answer": "というより",
        "pieces": [
          "彼は先生",
          "というより",
          "友達の",
          "ような人だ。"
        ],
        "vi": "Thầy ấy giống một người bạn hơn là thầy giáo."
      }
    ]
  },
  {
    "id": "to-iu-koto-da",
    "pattern": "〜ということだ",
    "level": 3,
    "form": "Thể thường + ということだ",
    "meaning": "nghe đâu là, tức là",
    "note": "Truyền lại tin nghe được, hoặc giải thích ý nghĩa.",
    "confusables": [
      "sou-denbun",
      "tte",
      "wake-da",
      "osore-ga-aru"
    ],
    "examples": [
      {
        "ja": "ニュースによると、来月からバス代が上がる＿＿。",
        "answer": "ということだ",
        "pieces": [
          "ニュースに",
          "よると、",
          "来月から",
          "バス代が上がる",
          "ということだ。"
        ],
        "vi": "Theo tin tức, nghe đâu từ tháng sau giá vé xe buýt sẽ tăng."
      },
      {
        "ja": "電気が消えている。つまり、留守だ＿＿。",
        "answer": "ということだ",
        "pieces": [
          "電気が",
          "消えている。",
          "つまり、",
          "留守だ",
          "ということだ。"
        ],
        "vi": "Đèn tắt, tức là không có ai ở nhà."
      }
    ]
  },
  {
    "id": "to-iu-no-wa",
    "pattern": "〜というのは",
    "level": 3,
    "form": "N + というのは",
    "meaning": "(định nghĩa) … nghĩa là, cái gọi là",
    "note": "Đưa ra từ hay điều cần giải thích, định nghĩa.",
    "confusables": [
      "to-iu",
      "no-wa",
      "tte",
      "to-ieba"
    ],
    "examples": [
      {
        "ja": "「デジカメ」＿＿デジタルカメラのことだ。",
        "answer": "というのは",
        "pieces": [
          "「デジカメ」",
          "というのは",
          "デジタルカメラの",
          "ことだ。"
        ],
        "vi": "\"Dejikame\" nghĩa là máy ảnh kỹ thuật số."
      },
      {
        "ja": "「満員」＿＿、人がいっぱいだという意味だ。",
        "answer": "というのは",
        "pieces": [
          "「満員」",
          "というのは、",
          "人が",
          "いっぱいだという意味だ。"
        ],
        "vi": "\"Man'in\" có nghĩa là đông kín người."
      }
    ]
  },
  {
    "id": "nante",
    "pattern": "〜なんて",
    "level": 3,
    "form": "N / thể thường + なんて",
    "meaning": "… cơ đấy (ngạc nhiên), mấy thứ như (coi nhẹ)",
    "note": "Tỏ ý ngạc nhiên, hoặc coi nhẹ. Văn nói.",
    "confusables": [
      "toka",
      "koso",
      "tte",
      "to-iu-no-wa"
    ],
    "examples": [
      {
        "ja": "一人で全部食べた＿＿、信じられない。",
        "answer": "なんて",
        "pieces": [
          "一人で全部",
          "食べた",
          "なんて、",
          "信じられない。"
        ],
        "vi": "Một mình ăn hết sạch cơ đấy, không tin nổi."
      },
      {
        "ja": "こんな所で先生に会う＿＿、びっくりした。",
        "answer": "なんて",
        "pieces": [
          "こんな所で",
          "先生に会う",
          "なんて、",
          "びっくりした。"
        ],
        "vi": "Không ngờ lại gặp thầy ở chỗ này, tôi giật cả mình."
      }
    ]
  },
  {
    "id": "hodo-teido",
    "pattern": "〜ほど (mức độ)",
    "level": 3,
    "form": "Vる・Vない / N + ほど",
    "meaning": "đến mức, đến nỗi",
    "note": "Diễn tả mức độ bằng một ví dụ cụ thể.",
    "confusables": [
      "kurai",
      "hodo-nai",
      "ba-hodo",
      "hodo-wa-nai"
    ],
    "examples": [
      {
        "ja": "今日は立っていられない＿＿疲れた。",
        "answer": "ほど",
        "pieces": [
          "今日は",
          "立って",
          "いられない",
          "ほど疲れた。"
        ],
        "vi": "Hôm nay tôi mệt đến mức đứng không nổi."
      },
      {
        "ja": "その話は涙が出る＿＿おかしかった。",
        "answer": "ほど",
        "pieces": [
          "その話は",
          "涙が",
          "出る",
          "ほどおかしかった。"
        ],
        "vi": "Chuyện đó buồn cười đến chảy cả nước mắt."
      }
    ]
  },
  {
    "id": "hodo-wa-nai",
    "pattern": "〜ほど〜はない",
    "level": 3,
    "form": "N + ほど + … N + はない",
    "meaning": "không gì … bằng, là nhất trên đời",
    "note": "Đề cao một thứ là nhất. Theo cảm nhận của người nói.",
    "confusables": [
      "hodo-nai",
      "ichiban",
      "kurai",
      "hodo-teido",
      "ba-hodo"
    ],
    "examples": [
      {
        "ja": "母の料理＿＿おいしいものはない。",
        "answer": "ほど",
        "pieces": [
          "母の",
          "料理",
          "ほど",
          "おいしいものはない。"
        ],
        "vi": "Không gì ngon bằng món mẹ nấu."
      },
      {
        "ja": "試験＿＿嫌なものはない。",
        "answer": "ほど",
        "pieces": [
          "試験",
          "ほど",
          "嫌な",
          "ものは",
          "ない。"
        ],
        "vi": "Không gì đáng ghét bằng thi cử."
      }
    ]
  },
  {
    "id": "kurai",
    "pattern": "〜くらい (coi nhẹ)",
    "level": 3,
    "form": "N / Vる + くらい",
    "meaning": "ít ra cũng, chỉ cỡ … thôi mà",
    "note": "Coi điều đó là mức tối thiểu, chuyện nhỏ.",
    "confusables": [
      "hodo-teido",
      "hodo-wa-nai",
      "sae",
      "nante",
      "toka"
    ],
    "examples": [
      {
        "ja": "忙しくても、電話＿＿できるでしょう。",
        "answer": "くらい",
        "pieces": [
          "忙しくても、",
          "電話",
          "くらい",
          "できる",
          "でしょう。"
        ],
        "vi": "Bận thì bận, ít ra cũng gọi được cuộc điện thoại chứ."
      },
      {
        "ja": "自分の部屋＿＿自分で掃除しなさい。",
        "answer": "くらい",
        "pieces": [
          "自分の",
          "部屋",
          "くらい",
          "自分で掃除しなさい。"
        ],
        "vi": "Ít ra phòng mình thì cũng tự dọn đi."
      }
    ]
  },
  {
    "id": "koso",
    "pattern": "〜こそ",
    "level": 3,
    "form": "N + こそ",
    "meaning": "chính … mới, nhất định … mới",
    "note": "Nhấn mạnh đúng thứ đó chứ không phải thứ khác.",
    "confusables": [
      "kara-koso",
      "sae",
      "kurai"
    ],
    "examples": [
      {
        "ja": "去年は負けたが、今年＿＿勝ちたい。",
        "answer": "こそ",
        "pieces": [
          "去年は",
          "負けたが、",
          "今年",
          "こそ",
          "勝ちたい。"
        ],
        "vi": "Năm ngoái thua rồi, năm nay nhất định phải thắng."
      },
      {
        "ja": "「すみません」「いいえ、私の方＿＿すみません」",
        "answer": "こそ",
        "pieces": [
          "「すみません」",
          "「いいえ、",
          "私の方",
          "こそ",
          "すみません」"
        ],
        "vi": "\"Xin lỗi anh.\" \"Không, chính tôi mới phải xin lỗi.\""
      }
    ]
  },
  {
    "id": "kara-koso",
    "pattern": "〜からこそ",
    "level": 3,
    "form": "Thể thường + からこそ",
    "meaning": "chính vì",
    "note": "Nhấn mạnh đó mới là lý do thật sự.",
    "confusables": [
      "kara-riyuu",
      "node",
      "koso",
      "tame-riyuu",
      "okage-de",
      "kekka"
    ],
    "examples": [
      {
        "ja": "あなたを大切に思う＿＿、注意するのだ。",
        "answer": "からこそ",
        "pieces": [
          "あなたを",
          "大切に思う",
          "からこそ、",
          "注意するのだ。"
        ],
        "vi": "Chính vì quý em nên tôi mới nhắc."
      },
      {
        "ja": "みんなの協力があった＿＿、成功できた。",
        "answer": "からこそ",
        "pieces": [
          "みんなの",
          "協力があった",
          "からこそ、",
          "成功できた。"
        ],
        "vi": "Chính vì có mọi người chung sức mới thành công được."
      }
    ]
  },
  {
    "id": "wo-komete",
    "pattern": "〜をこめて",
    "level": 3,
    "form": "N (心・愛・感謝) + をこめて",
    "meaning": "dồn hết (tình cảm), bằng cả",
    "note": "Làm việc gì với trọn tình cảm.",
    "confusables": [
      "to-tomo-ni",
      "to-shite"
    ],
    "examples": [
      {
        "ja": "彼女は心＿＿手紙を書いた。",
        "answer": "をこめて",
        "pieces": [
          "彼女は",
          "心",
          "をこめて",
          "手紙を書いた。"
        ],
        "vi": "Cô ấy viết lá thư bằng cả tấm lòng."
      },
      {
        "ja": "感謝の気持ち＿＿両親に花を贈った。",
        "answer": "をこめて",
        "pieces": [
          "感謝の",
          "気持ち",
          "をこめて",
          "両親に花を贈った。"
        ],
        "vi": "Tôi tặng hoa cho bố mẹ với trọn lòng biết ơn."
      }
    ]
  },
  {
    "id": "muke",
    "pattern": "〜向け",
    "level": 3,
    "form": "N + 向け(の / に)",
    "meaning": "dành riêng cho, nhắm tới (đối tượng)",
    "note": "Làm ra với đối tượng đó trong đầu. 〜向き là hợp với, dù không cố ý.",
    "confusables": [
      "muki",
      "ni-totte",
      "darake"
    ],
    "examples": [
      {
        "ja": "これは子供＿＿に書かれた本です。",
        "answer": "向け",
        "pieces": [
          "これは",
          "子供",
          "向けに",
          "書かれた",
          "本です。"
        ],
        "vi": "Đây là cuốn sách được viết dành riêng cho trẻ em."
      },
      {
        "ja": "外国人＿＿の日本料理の教室がある。",
        "answer": "向け",
        "pieces": [
          "外国人",
          "向けの",
          "日本料理の教室がある。"
        ],
        "vi": "Có lớp dạy nấu món Nhật dành cho người nước ngoài."
      }
    ]
  },
  {
    "id": "muki",
    "pattern": "〜向き",
    "level": 3,
    "form": "N + 向き(の / だ)",
    "meaning": "hợp với (loại người)",
    "note": "Có tính chất hợp với đối tượng đó.",
    "confusables": [
      "muke",
      "ni-totte",
      "bakari-shite",
      "darake"
    ],
    "examples": [
      {
        "ja": "この山は低くて安全なので、初心者＿＿だ。",
        "answer": "向き",
        "pieces": [
          "この山は",
          "低くて",
          "安全なので、",
          "初心者",
          "向きだ。"
        ],
        "vi": "Núi này thấp và an toàn nên hợp với người mới."
      },
      {
        "ja": "一日中座っている仕事は、私＿＿ではない。",
        "answer": "向き",
        "pieces": [
          "一日中",
          "座っている",
          "仕事は、",
          "私",
          "向きではない。"
        ],
        "vi": "Việc ngồi cả ngày không hợp với tôi."
      }
    ]
  },
  {
    "id": "ni-oite",
    "pattern": "〜において",
    "level": 3,
    "form": "N + において; N + における + N",
    "meaning": "(trang trọng) ở, trong lĩnh vực",
    "note": "Nơi chốn, thời điểm, lĩnh vực. Văn viết, trang trọng hơn 〜で.",
    "confusables": [
      "de-basho",
      "ni-kanshite",
      "wo-chuushin-ni",
      "ni-totte",
      "ni-taishite"
    ],
    "examples": [
      {
        "ja": "会議は東京＿＿行われる予定だ。",
        "answer": "において",
        "pieces": [
          "会議は",
          "東京",
          "において行われる",
          "予定だ。"
        ],
        "vi": "Hội nghị dự kiến được tổ chức tại Tokyo."
      },
      {
        "ja": "科学の世界＿＿、彼の発見はとても大きい。",
        "answer": "において",
        "pieces": [
          "科学の",
          "世界",
          "において、",
          "彼の発見はとても大きい。"
        ],
        "vi": "Trong giới khoa học, phát hiện của ông ấy rất lớn."
      }
    ]
  },
  {
    "id": "tatoe-te-mo",
    "pattern": "たとえ〜ても",
    "level": 3,
    "form": "たとえ + Vて・Aくて・N/Naで + も",
    "meaning": "cho dù … đi nữa",
    "note": "Giả định trường hợp cực đoan mà kết luận vẫn không đổi.",
    "confusables": [
      "te-mo"
    ],
    "examples": [
      {
        "ja": "＿＿雨が降っても、試合は行います。",
        "answer": "たとえ",
        "pieces": [
          "たとえ",
          "雨が降っても、",
          "試合は行います。"
        ],
        "vi": "Cho dù trời mưa đi nữa thì trận đấu vẫn diễn ra."
      },
      {
        "ja": "＿＿みんなが反対しても、私はやめない。",
        "answer": "たとえ",
        "pieces": [
          "たとえ",
          "みんなが反対しても、",
          "私はやめない。"
        ],
        "vi": "Cho dù mọi người phản đối đi nữa, tôi cũng không bỏ."
      }
    ]
  },
  {
    "id": "te-hajimete",
    "pattern": "〜てはじめて",
    "level": 3,
    "form": "Vて + はじめて",
    "meaning": "phải đến khi … mới",
    "note": "Nhờ trải qua việc đó mới nhận ra điều trước đây không biết.",
    "confusables": [
      "te-kara",
      "te-kara-denai-to",
      "te-irai",
      "koso"
    ],
    "examples": [
      {
        "ja": "親になって＿＿、親の気持ちが分かった。",
        "answer": "はじめて",
        "pieces": [
          "親に",
          "なって",
          "はじめて、",
          "親の気持ちが分かった。"
        ],
        "vi": "Phải đến khi làm cha mẹ tôi mới hiểu lòng cha mẹ."
      },
      {
        "ja": "病気になって＿＿、健康の大切さに気づいた。",
        "answer": "はじめて",
        "pieces": [
          "病気に",
          "なって",
          "はじめて、",
          "健康の大切さに気づいた。"
        ],
        "vi": "Phải đến khi ốm tôi mới nhận ra sức khỏe quý thế nào."
      }
    ]
  },
  {
    "id": "te-irai",
    "pattern": "〜て以来",
    "level": 3,
    "form": "Vて / N + 以来",
    "meaning": "kể từ khi … đến nay",
    "note": "Tình trạng kéo dài từ lúc đó đến bây giờ.",
    "confusables": [
      "te-kara",
      "te-hajimete"
    ],
    "examples": [
      {
        "ja": "日本に来て＿＿、一度も国へ帰っていない。",
        "answer": "以来",
        "pieces": [
          "日本に",
          "来て",
          "以来、",
          "一度も",
          "国へ帰っていない。"
        ],
        "vi": "Từ khi sang Nhật đến nay tôi chưa về nước lần nào."
      },
      {
        "ja": "卒業して＿＿、彼とは会っていない。",
        "answer": "以来",
        "pieces": [
          "卒業して",
          "以来、",
          "彼とは会っていない。"
        ],
        "vi": "Từ khi tốt nghiệp đến nay tôi chưa gặp lại anh ấy."
      }
    ]
  },
  {
    "id": "koto-ni-natte-iru",
    "pattern": "〜ことになっている",
    "level": 3,
    "form": "Vる / Vない + ことになっている",
    "meaning": "theo quy định thì, đã hẹn là",
    "note": "Quy định, lịch hẹn đã có sẵn.",
    "confusables": [
      "koto-ni-naru",
      "yotei",
      "mono-da",
      "koto-da",
      "shika-nai-n3",
      "to-iu-koto-da",
      "wake-da",
      "tte"
    ],
    "examples": [
      {
        "ja": "この部屋に入る時は、靴を脱ぐ＿＿。",
        "answer": "ことになっている",
        "pieces": [
          "この部屋に",
          "入る時は、",
          "靴を脱ぐ",
          "ことになっている。"
        ],
        "vi": "Theo quy định, vào phòng này phải cởi giày."
      },
      {
        "ja": "すみません、今日は三時に友達と会う＿＿。",
        "answer": "ことになっています",
        "pieces": [
          "すみません、",
          "今日は三時に",
          "友達と会う",
          "ことになっています。"
        ],
        "vi": "Xin lỗi, hôm nay tôi đã hẹn gặp bạn lúc 3 giờ."
      }
    ]
  },
  {
    "id": "you-ga-nai",
    "pattern": "〜ようがない",
    "level": 3,
    "form": "Vます (bỏ ます) + ようがない",
    "meaning": "không có cách nào (để)",
    "note": "Muốn làm nhưng không có phương pháp.",
    "confusables": [
      "wake-ni-wa-ikanai",
      "kiru"
    ],
    "examples": [
      {
        "ja": "住所が分からないので、手紙の出し＿＿。",
        "answer": "ようがない",
        "pieces": [
          "住所が",
          "分からないので、",
          "手紙の",
          "出し",
          "ようがない。"
        ],
        "vi": "Không biết địa chỉ nên không có cách nào gửi thư."
      },
      {
        "ja": "ここまで壊れると、もう直し＿＿。",
        "answer": "ようがない",
        "pieces": [
          "ここまで",
          "壊れると、",
          "もう直し",
          "ようがない。"
        ],
        "vi": "Hỏng đến mức này thì hết cách sửa."
      }
    ]
  },
  {
    "id": "osore-ga-aru",
    "pattern": "〜おそれがある",
    "level": 3,
    "form": "Vる / Nの + おそれがある",
    "meaning": "e có nguy cơ",
    "note": "Khả năng xảy ra chuyện xấu, hay gặp trong tin tức.",
    "confusables": [
      "kamoshirenai",
      "koto-ga-aru",
      "ni-chigainai",
      "ni-kimatte-iru"
    ],
    "examples": [
      {
        "ja": "大きい波が来る＿＿ので、海に近づかないでください。",
        "answer": "おそれがある",
        "pieces": [
          "大きい",
          "波が来る",
          "おそれがあるので、",
          "海に近づかないでください。"
        ],
        "vi": "Có nguy cơ sóng lớn ập vào nên đừng lại gần biển."
      },
      {
        "ja": "この薬は眠くなる＿＿ので、運転する前に飲まないでください。",
        "answer": "おそれがある",
        "pieces": [
          "この薬は眠くなる",
          "おそれがあるので、",
          "運転する前に",
          "飲まないでください。"
        ],
        "vi": "Thuốc này có nguy cơ gây buồn ngủ nên đừng uống trước khi lái xe."
      }
    ]
  },
  {
    "id": "furi-wo-suru",
    "pattern": "〜ふりをする",
    "level": 3,
    "form": "Thể thường (Naな / Nの) + ふりをする",
    "meaning": "giả vờ",
    "note": "Làm ra vẻ như thật nhưng không phải.",
    "confusables": [
      "garu"
    ],
    "examples": [
      {
        "ja": "弟は寝ている＿＿、話を聞いていた。",
        "answer": "ふりをして",
        "pieces": [
          "弟は寝ている",
          "ふりをして、",
          "話を",
          "聞いていた。"
        ],
        "vi": "Em trai tôi giả vờ ngủ rồi nghe chuyện."
      },
      {
        "ja": "分からないのに、つい分かった＿＿しまった。",
        "answer": "ふりをして",
        "pieces": [
          "分からないのに、",
          "つい分かった",
          "ふりをしてしまった。"
        ],
        "vi": "Không hiểu mà tôi lỡ giả vờ hiểu."
      }
    ]
  },
  {
    "id": "ni-kimatte-iru",
    "pattern": "〜に決まっている",
    "level": 3,
    "form": "Thể thường (Na/N bỏ だ) + に決まっている",
    "meaning": "rõ ràng là, còn phải nói",
    "note": "Tin chắc hoàn toàn theo cảm nhận của người nói. Văn nói.",
    "confusables": [
      "ni-chigainai",
      "hazu",
      "wake-da",
      "beki"
    ],
    "examples": [
      {
        "ja": "そんなに食べたら、おなかが痛くなる＿＿。",
        "answer": "に決まっている",
        "pieces": [
          "そんなに",
          "食べたら、",
          "おなかが痛くなる",
          "に決まっている。"
        ],
        "vi": "Ăn cỡ đó thì đau bụng là cái chắc."
      },
      {
        "ja": "あんなに練習したのだから、試合に勝つ＿＿。",
        "answer": "に決まっている",
        "pieces": [
          "あんなに練習したのだから、",
          "試合に",
          "勝つ",
          "に決まっている。"
        ],
        "vi": "Tập nhiều đến thế cơ mà, thắng là cái chắc."
      }
    ]
  },
  {
    "id": "hanmen",
    "pattern": "〜反面",
    "level": 3,
    "form": "Thể thường (Naな・である) + 反面",
    "meaning": "mặt khác thì lại",
    "note": "Một thứ có hai mặt trái ngược nhau.",
    "confusables": [
      "ippou-de",
      "wari-ni",
      "ue-ni",
      "dake-de-naku",
      "tame-riyuu",
      "kuse-ni"
    ],
    "examples": [
      {
        "ja": "この薬はよく効く＿＿、眠くなる。",
        "answer": "反面",
        "pieces": [
          "この薬はよく",
          "効く",
          "反面、",
          "眠くなる。"
        ],
        "vi": "Thuốc này rất hiệu nghiệm nhưng mặt khác lại gây buồn ngủ."
      },
      {
        "ja": "都会の生活は便利な＿＿、お金がかかる。",
        "answer": "反面",
        "pieces": [
          "都会の生活は便利な",
          "反面、",
          "お金が",
          "かかる。"
        ],
        "vi": "Sống ở thành phố thì tiện, nhưng mặt khác lại tốn tiền."
      }
    ]
  },
  {
    "id": "ippou-de",
    "pattern": "〜一方で",
    "level": 3,
    "form": "Thể thường (Naな・である) + 一方で",
    "meaning": "trong khi đó thì, song song đó",
    "note": "Đối chiếu hai mặt, hai việc cùng tồn tại.",
    "confusables": [
      "hanmen",
      "ippou-da",
      "to-tomo-ni",
      "ni-tsurete",
      "ni-shitagatte",
      "kawari-ni",
      "ue-ni",
      "dake-de-naku",
      "tsuide-ni"
    ],
    "examples": [
      {
        "ja": "子供が減る＿＿、お年寄りは増えている。",
        "answer": "一方で",
        "pieces": [
          "子供が",
          "減る",
          "一方で、",
          "お年寄りは増えている。"
        ],
        "vi": "Trẻ em giảm trong khi đó người già lại tăng."
      },
      {
        "ja": "彼は医者として働く＿＿、小説も書いている。",
        "answer": "一方で",
        "pieces": [
          "彼は医者として",
          "働く",
          "一方で、",
          "小説も",
          "書いている。"
        ],
        "vi": "Anh ấy làm bác sĩ, song song đó còn viết tiểu thuyết."
      }
    ]
  },
  {
    "id": "kara-miru-to",
    "pattern": "〜から見ると",
    "level": 3,
    "form": "N + から見ると",
    "meaning": "nhìn từ góc độ",
    "note": "Đánh giá từ lập trường, quan điểm nào đó.",
    "confusables": [
      "ni-totte",
      "ni-yoru-to"
    ],
    "examples": [
      {
        "ja": "外国人＿＿、日本の習慣は不思議かもしれない。",
        "answer": "から見ると",
        "pieces": [
          "外国人",
          "から見ると、",
          "日本の習慣は不思議かもしれない。"
        ],
        "vi": "Nhìn từ góc độ người nước ngoài, phong tục Nhật có thể hơi lạ."
      },
      {
        "ja": "親＿＿、子供はいつまでも子供だ。",
        "answer": "から見ると",
        "pieces": [
          "親",
          "から見ると、",
          "子供はいつまでも",
          "子供だ。"
        ],
        "vi": "Trong mắt cha mẹ, con cái mãi là trẻ con."
      }
    ]
  },
  {
    "id": "tara-ii-noni",
    "pattern": "〜たらいいのに",
    "level": 3,
    "form": "Vた・Aかった・Na/Nだった + らいいのに",
    "meaning": "ước gì, giá mà được",
    "note": "Mong điều trái với thực tế, hoặc tiếc cho người khác.",
    "confusables": [
      "ba-yokatta",
      "ba-ii"
    ],
    "examples": [
      {
        "ja": "毎日日曜日だっ＿＿。",
        "answer": "たらいいのに",
        "pieces": [
          "毎日",
          "日曜日だっ",
          "たらいいのに。"
        ],
        "vi": "Ước gì ngày nào cũng là Chủ nhật."
      },
      {
        "ja": "もっと背が高かっ＿＿。",
        "answer": "たらいいのに",
        "pieces": [
          "もっと",
          "背が高かっ",
          "たらいいのに。"
        ],
        "vi": "Giá mà mình cao hơn nữa."
      }
    ]
  },
  {
    "id": "ta-tokoro-n3",
    "pattern": "〜たところ",
    "level": 3,
    "form": "Vた + ところ",
    "meaning": "thử … thì thấy",
    "note": "Làm một việc xong thì biết được kết quả. Trang trọng.",
    "confusables": [
      "tara",
      "ta-tokoro",
      "kekka",
      "tame-riyuu",
      "okage-de",
      "kara-koso"
    ],
    "examples": [
      {
        "ja": "先生に相談した＿＿、すぐに返事をくれた。",
        "answer": "ところ",
        "pieces": [
          "先生に",
          "相談した",
          "ところ、",
          "すぐに返事をくれた。"
        ],
        "vi": "Tôi hỏi ý kiến thầy thì thầy trả lời ngay."
      },
      {
        "ja": "店に電話した＿＿、今日は休みだった。",
        "answer": "ところ",
        "pieces": [
          "店に",
          "電話した",
          "ところ、",
          "今日は休みだった。"
        ],
        "vi": "Gọi điện đến quán thử thì hôm nay quán nghỉ."
      }
    ]
  }
];
