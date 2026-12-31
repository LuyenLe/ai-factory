# Thầy đồ Vành Khuyên

App giúp học sinh tiểu học (lớp 1 đến 5) thuộc và dùng đúng thành ngữ, tục ngữ, ca dao; nhận ra các dạng câu tiếng Việt; và viết văn hay hơn.

## Có gì

- 120 câu (40 thành ngữ, 51 tục ngữ, 29 ca dao), chia 40 bài, mỗi bài chỉ một loại câu. Trang chủ có 5 mục riêng: Thành ngữ, Tục ngữ, Ca dao, Ngữ pháp, Viết văn hay. Mỗi câu có: từ khó, nghĩa, dùng khi nào, ví dụ, tranh vẽ, tiếng bắt vần.
- 28 bài về các dạng câu (kể, hỏi, cảm, khiến, Ai là gì, Ai làm gì, Ai thế nào, so sánh, nhân hoá, câu ghép...) và cách viết văn, 200 bài tập kèm lời giải thích. Bài viết văn có phần để con tự viết.
- Mỗi bài theo thứ tự: thầy làm mẫu, thầy trò cùng làm, con tự làm.
- Ôn theo hẹn 1, 3, 7, 16, 35, 90 ngày. Mỗi lần nhớ đúng, bức tranh được in thêm một màu, như tranh Đông Hồ.
- Góc bố mẹ: tiến độ, câu hay quên, tình huống để hỏi con trong bữa cơm.

## Cấu trúc

| Đường dẫn | Việc |
| --- | --- |
| `site/khung.js` | Khung dữ liệu, chủ đề, lời đọc cố định, mục lục clip |
| `site/cau1.js`, `site/cau2.js` | Các câu và bài, lớp 1-2 và lớp 3-5 |
| `site/bai.js` | Chia bài: mỗi bài một loại câu (thành ngữ, tục ngữ, ca dao) |
| `site/hoc.js` | Bài về dạng câu và viết văn |
| `site/tranh.js` | Hình vẽ SVG |
| `site/app.js`, `site/style.css`, `site/index.html` | Màn hình và luật ôn |
| `site/giong/*.js` | Giọng đọc thu sẵn (mỗi câu, mỗi bài một gói) |
| `kiemtra.js` | Kiểm nội dung và clip |
| `cong-cu/` | Liệt kê lời cần đọc và thu giọng |

## Sửa nội dung

1. Sửa trong `site/cau1.js`, `cau2.js` hoặc `hoc.js`.
2. `node kiemtra.js im` để kiểm nội dung (đáp án, vần, chữ trống, bài tập...).
3. Đổi chữ nào thì thu lại chữ đó: `node cong-cu/liet_ke.js` rồi `python cong-cu/tao_giong.py` (chỉ thu phần còn thiếu trong bộ nhớ đệm).
4. `node kiemtra.js` để chắc không thiếu clip nào, rồi đăng lại thư mục `site/`.

## Duyệt nội dung

Góc bố mẹ có màn Duyệt nội dung: xem và nghe mọi câu, mọi bài tập kèm đáp án, đánh dấu Đạt hoặc Cần sửa. Mục đã duyệt mà nội dung đổi thì tự trở lại chưa xem.

## Quay video

Góc bố mẹ → Quay video bài giảng: bài tự chạy như phim, khổ dọc 9:16 (TikTok, Reels, Shorts) hoặc ngang 16:9 (YouTube). Trình tự: dạy kỹ, hai ví dụ, một câu để ngỏ cho người xem trả lời ở bình luận. Xuất thẳng ra mp4 có tiếng:

    node cong-cu/quay.js c:maisat doc ra.mp4     # một câu
    node cong-cu/quay.js b:tu20 ngang ra.mp4     # cả bài
    node cong-cu/quay.js h:v3ss doc ra.mp4       # ngữ pháp, viết văn

## Giọng đọc

VieNeu-TTS (Phạm Nguyễn Ngọc Bảo, giấy phép Apache 2.0), giọng "Thái Sơn". Mỗi clip được một mô hình nhận dạng tiếng nói nghe lại và chấm; clip kém thì thu lại.

## Dữ liệu

Tiến độ lưu trên máy, và trong vùng riêng của tài khoản khi mở trên claude.ai. Nút "Nhờ thầy góp ý" gửi bài viết của con cho Claude; chỉ gửi khi bấm nút.
