# Tango Dojo · 単語道場

Luyện Kanji, Từ vựng & Ngữ pháp tiếng Nhật trình độ **N5–N3**, giao diện tiếng Việt + tiếng Nhật, dùng tốt trên điện thoại.

**Dùng ngay:** https://haokiet10.github.io/tango-dojo/

## Có gì bên trong

- **617 kanji** (N5: 99, N4: 150, N3: 368) — âm Hán Việt, nghĩa, âm On/Kun, từ ví dụ
- **1601 từ vựng** (N5: 405, N4: 505, N3: 691) — cách đọc, nghĩa, câu ví dụ kèm bản dịch
- **246 mẫu ngữ pháp** (N5: 49, N4: 93, N3: 104) — cấu trúc, nghĩa, cách dùng, 2 câu ví dụ
- **77 bài đọc hiểu** và hơn 400 câu luyện theo dạng đề JLPT, đều tự soạn
- Mỗi chữ kanji trong từ đều được giải thích (Hán Việt, nghĩa, On/Kun)
- Tab **Học** — tra cứu mẫu ngữ pháp theo cấp độ (tìm kiếm không cần dấu), và luyện hiragana/katakana với bảng chữ có phát âm
- Tab **Tiến độ** — đã thuộc bao nhiêu, những chữ hay sai nhất
- Giao diện sáng/tối theo cài đặt của điện thoại

## Các dạng bài luyện

| Dạng bài                       | Mô tả                                                                             |
| ------------------------------ | --------------------------------------------------------------------------------- |
| Hỗn hợp                        | Trộn ngẫu nhiên các dạng bên dưới                                                 |
| Trắc nghiệm · 選択             | Nghĩa, âm Hán Việt, cách đọc, hoặc chọn chữ theo nghĩa (phím 1–4)                 |
| Kéo nối · マッチング           | Nối 5 cặp — bấm hai ô, hoặc kéo thả                                               |
| Gõ cách đọc · 読み入力         | Gõ romaji, tự chuyển sang kana (`hikkosu` → ひっこす)                             |
| Ghép cách đọc · 読み並べ       | Bấm các chữ kana theo đúng thứ tự                                                 |
| Điền chỗ trống · 穴埋め        | Chọn từ đúng cho câu ví dụ (chỉ từ vựng)                                          |
| Thẻ ghi nhớ · カード           | Lật thẻ, tự đánh giá "Đã nhớ / Chưa nhớ"                                          |
| Chọn ngữ pháp · 文法形式       | Chọn mẫu ngữ pháp đúng cho chỗ trống (chỉ ngữ pháp)                               |
| Sắp xếp câu · 並べ替え         | Bấm các mảnh câu theo đúng thứ tự (chỉ ngữ pháp)                                  |
| Chính tả kanji · 表記          | Chọn cách viết kanji đúng cho từ viết bằng hiragana, như đề JLPT (chỉ từ vựng)    |
| Từ đồng nghĩa · 言い換え       | Chọn từ/cụm từ gần nghĩa nhất với phần gạch chân (chỉ từ vựng)                    |
| Cách dùng từ · 用法            | Chọn câu dùng từ đúng nhất trong 4 câu (chỉ từ vựng N4, N3)                       |
| Ngữ pháp đoạn văn · 文章の文法 | Đọc đoạn văn, chọn từ/mẫu cho một chỗ trống (chỉ ngữ pháp)                        |
| Đọc hiểu · 読解                | Bộ thẻ riêng: đọc đoạn văn ngắn, vừa, dài, bảng thông tin rồi trả lời một câu hỏi |
| Câu ★ · 文の組み立て           | Chọn mảnh câu nằm ở vị trí ★, như đề JLPT (chỉ ngữ pháp)                          |

- Sau mỗi câu, trang luôn chờ bạn bấm **Tiếp 次へ** (hoặc Enter).
- Chữ hay sai xuất hiện nhiều hơn một chút, nhưng một chữ không quay lại trong 12 câu kế tiếp (bộ Đọc hiểu ít bài hơn nên khoảng cách ngắn hơn). Cách chọn câu hỏi và mọi con số có thể chỉnh nằm ở [docs/how-picking-works.md](docs/how-picking-works.md) và `src/lib/tuning.ts`.
- **Mục tiêu mỗi ngày** (10 / 20 / 40 câu, hoặc tự chọn từ 5 đến 200, ở tab **Cài đặt** cùng với âm thanh và nút xóa tiến độ): mỗi ngày đạt mục tiêu được một con dấu (判子) mang một chữ kanji bạn trả lời đúng hôm đó. Đủ số ngày thì lên cấp võ đường, từ 10級 tới 三段; lỡ một ngày chỉ mất chuỗi 🔥, không bao giờ mất cấp. Thẻ đóng dấu 8 tuần nằm ở tab Tiến độ.
- Tiến độ lưu trong trình duyệt.
- Có phát âm tiếng Nhật (bật/tắt trong cài đặt).

## Thi thử 模擬試験

Tab **Thi thử** có 8 đề thi thử theo đúng dạng JLPT:

| Cấp độ | Số đề | Mỗi đề | 文字・語彙 | 文法・読解 |
| ------ | ----- | ------ | ---------- | ---------- |
| N5     | 2     | 43 câu | 20 phút    | 40 phút    |
| N4     | 3     | 57 câu | 25 phút    | 55 phút    |
| N3     | 3     | 74 câu | 30 phút    | 70 phút    |

- Câu hỏi tự soạn theo đúng dạng đề, không chép đề chính thức; **không có phần nghe (聴解)**.
- Mỗi phần có đồng hồ chạy theo giờ thật, kể cả khi đóng trang. Bài làm dở được lưu, mở lại là làm tiếp.
- Trong lúc làm không hiện đáp án. Làm xong mới có điểm **ước tính** từng phần so với mức tối thiểu, số điểm nghe cần để đậu, và phần xem lại từng câu kèm giải thích tiếng Việt.
- Câu trong đề không bao giờ xuất hiện ở phần Luyện tập.

## Chạy trên máy

Cần Node.js 22 trở lên.

```bash
npm install
npm run dev        # http://localhost:5173/tango-dojo/
```

| Lệnh             | Việc                                                                                       |
| ---------------- | ------------------------------------------------------------------------------------------ |
| `npm run check`  | Kiểm tra kiểu (TypeScript), lint (ESLint), định dạng (Prettier) và unit test (Vitest)      |
| `npm run format` | Định dạng lại toàn bộ mã nguồn bằng Prettier; chạy sau khi sửa dữ liệu bằng script         |
| `npm run sim`    | Mô phỏng 3000 câu hỏi với các con số trong `tuning.ts`: chữ sai quay lại sau bao nhiêu câu |
| `npm run e2e`    | Kiểm tra giao diện trên trình duyệt thật ở 360/390/768/1280px, sáng và tối (Playwright)    |
| `npm run build`  | Tạo bản web trong `dist/`                                                                  |

Mỗi lần push lên `main`, GitHub Actions chạy toàn bộ kiểm tra rồi mới đăng lên GitHub Pages.

**Cài đặt một lần:** Settings → Pages → Build and deployment → Source chọn **GitHub Actions**. Nếu để "Deploy from a branch", GitHub sẽ đăng thẳng mã nguồn chưa build (trang trắng) song song với bản build.

## Công nghệ

Vite · React · TypeScript · Tailwind CSS v4 · @dnd-kit · Vitest · Playwright · ESLint · Prettier · phông Be Vietnam Pro + Noto Sans JP.

## Ghi chú

- Dữ liệu nằm trong `src/data/` (`kanji.ts`, `vocab.ts`, `grammar.ts`, `kanjiInfo.ts`, `kana.ts`; câu dạng JLPT trong `jlpt/`, đề thi thử trong `mock/`) và được kiểm tra tự động (đủ trường, cách đọc là kana, không có hai nghĩa trùng nhau…).
- Cấp độ JLPT chỉ mang tính tương đối (từ năm 2010 không còn danh sách chính thức).
- Thiết kế và kế hoạch: `docs/superpowers/specs/`, `docs/superpowers/plans/`.
