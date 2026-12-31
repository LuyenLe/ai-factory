# Cô giáo Vành Khuyên

App giúp học sinh tiểu học (lớp 1 đến 5) thuộc và dùng đúng thành ngữ, tục ngữ, ca dao; nhận ra các dạng câu tiếng Việt; và viết văn hay hơn.

## Có gì

- 120 câu (40 thành ngữ, 51 tục ngữ, 29 ca dao), chia 40 bài, mỗi bài chỉ một loại câu. Trang chủ có 6 mục riêng: Thành ngữ, Tục ngữ, Ca dao, Ngữ pháp, Viết văn hay, Đọc hiểu. Mỗi câu có: từ khó, nghĩa, dùng khi nào, ví dụ, tranh vẽ, tiếng bắt vần.
- 59 bài: các dạng câu, viết câu cho hay, 21 bài viết theo kiểu bài của từng lớp, 10 bài đọc hiểu (văn bản tự viết). Bài viết văn có phần để con tự viết. Các bài theo lớp soạn theo hiểu biết về Chương trình 2018, chưa đối chiếu từng dòng với văn bản gốc.
- Mỗi bài theo thứ tự: cô làm mẫu, cô trò cùng làm, con tự làm.
- Ôn theo hẹn 1, 3, 7, 16, 35, 90 ngày. Mỗi lần nhớ đúng, bức tranh được in thêm một màu, như tranh Đông Hồ.
- Phần người lớn: tra cứu khoảng 2.900 thành ngữ, tục ngữ, ca dao xếp theo bảng chữ cái, tìm được khi gõ không dấu; 12 bài viết nội dung thu hút và xưởng viết có Claude góp ý.
- Góc bố mẹ: tiến độ, câu hay quên, tình huống để hỏi con trong bữa cơm.

## Cấu trúc

| Đường dẫn | Việc |
| --- | --- |
| `site/khung.js` | Khung dữ liệu, chủ đề, lời đọc cố định, mục lục clip |
| `site/cau1.js`, `site/cau2.js` | Các câu và bài, lớp 1-2 và lớp 3-5 |
| `site/bai.js` | Chia bài: mỗi bài một loại câu (thành ngữ, tục ngữ, ca dao) |
| `site/hoc.js` | Bài về dạng câu và viết văn |
| `site/hoc2.js` | Bài viết theo lớp và đọc hiểu |
| `kho/`, `site/kho/` | Kho tra cứu: nguồn và bản đã gộp (`python3 kho/nap_kho.py`) |
| `site/noidung.js`, `site/lon.js` | Bài viết nội dung và màn hình người lớn |
| `site/kich.js`, `site/hoathinh.js` | Kịch bản, đạo diễn và các cảnh của phim hoạt hình |
| `site/nguoimau.js`, `site/canhtuoi.js` | Nhân vật và phong cảnh vẽ lại theo tranh mẫu của chủ app (dùng trong `site/phim_motcay.js`). Tranh mẫu không có trong kho này |
| `site/nguoixua.js`, `site/canhxua.js` | Nhân vật thời xưa có khung xương; cảnh làng quê, đêm trăng, nhà gỗ |
| `site/giong/nen.js` | Tiếng nền: chim, suối, gió, dế, sáo trúc (`cong-cu/tao_nen.py`) và tiếng động thật cho phim (`cong-cu/tao_dong.py`). Bản có tiếng động không đưa lên kho này |
| `site/tranh.js` | Hình vẽ SVG |
| `site/app.js`, `site/style.css`, `site/index.html` | Màn hình và luật ôn |
| `site/giong/*.js` | Giọng đọc thu sẵn (mỗi câu, mỗi bài một gói) |
| `kiemtra.js` | Kiểm nội dung và clip |
| `cong-cu/` | Liệt kê lời cần đọc và thu giọng |

## Sửa nội dung

1. Sửa trong `site/cau1.js`, `cau2.js`, `hoc.js` hoặc `hoc2.js`.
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
    node cong-cu/loi_gia.js motcay               # lời giả im lặng, để dựng hình trước khi thu giọng
    node cong-cu/soat_phim.js motcay doc         # tự bắt lỗi hình (mặt bị che, tay sai chỗ, chữ rớt dòng) và ghép ảnh cả phim

Câu có kịch bản trong `kich.js` thì chạy thành phim hoạt hình (hiện có `maisat`, `motcay`). Thu giọng các vai: `python cong-cu/thu_phim.py maisat`.

Tiếng nền luôn nhỏ hơn lời đọc chừng 15 dB trở lên. Tiếng chim, suối, gió, gà, dế, mài đá: [Mixkit](https://mixkit.co/license/#sfxFree) (Sound Effects Free License: dùng được trong video và sản phẩm bán, không phát lại riêng từng tiếng). Giai điệu sáo tự viết, tiếng nhạc cụ từ FluidR3 GM (giấy phép MIT).

## Giọng riêng

`cong-cu/giong_rieng.py` tạo giọng từ bản ghi 1 đến 5 phút, rồi dùng cho `tao_giong.py` qua biến `GIONG`. Chỉ dùng giọng của chính mình hoặc của người đã đồng ý.

## Giọng đọc

VieNeu-TTS (Phạm Nguyễn Ngọc Bảo, giấy phép Apache 2.0), giọng riêng của chủ app, tạo từ bản ghi của chính họ bằng `giong_rieng.py` (tệp giọng không để trong kho mã). Các vai trong phim dùng giọng có sẵn. Mỗi câu được đổi nhẹ cao độ và tốc độ theo cụm, xem `uon` trong `tao_giong.py`. Mỗi clip được một mô hình nhận dạng tiếng nói nghe lại và chấm; clip kém thì thu lại.

## Nguồn kho tra cứu

Một phần tự viết, phần còn lại lấy từ bộ VIVID (ReML-AI, giấy phép MIT). Nghĩa trong VIVID có vẻ trích từ từ điển cũ, nên soát lại bản quyền trước khi bán app. Không có danh sách nào chắc chắn đủ mọi câu.

## Dữ liệu

Tiến độ lưu trên máy, và trong vùng riêng của tài khoản khi mở trên claude.ai. Nút "Nhờ cô góp ý" gửi bài viết của con cho Claude; chỉ gửi khi bấm nút.

Hình cô giáo Vành Khuyên (`site/hinh/*.webp`) là bộ hình của chủ app, cùng với tiếng đọc bằng giọng riêng đều **không để trong kho mã** khi kho còn công khai. Muốn chạy app từ kho thì chép hai phần này vào `site/hinh/` và `site/giong/`.
