# CONTENT_EXPERIMENT_FRAMEWORK — Thiết kế thử nghiệm, đo lường, quy tắc quyết định

Liên kết: [Báo cáo tổng](CONTENT_INTELLIGENCE_REPORT.md) · [Ma trận 30 nội dung + lịch](TEST_MATRIX_AND_SCHEDULE.md) · [10 brief đầu](CREATIVE_BRIEFS_FIRST10.md) · [Hook](CONTENT_HOOK_LIBRARY.md) · [Nền tảng](PLATFORM_ADAPTATION_MATRIX.md) · [`../08_learning_loop.md`](../08_learning_loop.md) · công cụ: `tools/metrics.py`, `tools/experiment_report.py`

## 0. Nguyên tắc
1. **Chưa có dữ liệu đăng bài, nên chưa có nội dung nào "thắng".** Mọi mục dưới là kế hoạch; kết quả = `NOT ENOUGH DATA` cho đến khi có bài.
2. **Mười bài mỗi ngách chỉ sinh giả thuyết**, không chứng minh nguyên nhân (mỗi bài là một chủ đề khác nhau, nên ảnh hưởng chủ đề trộn với ảnh hưởng hook/định dạng). Muốn kết luận phải lặp lại (vòng 2) với biến đổi một yếu tố.
3. **Một biến mỗi thử nghiệm.** Không đăng cùng một nội dung giống nhau lên nhiều tài khoản để so (rủi ro "nội dung lặp").
4. **Ba loại con số, không trộn:** *ngưỡng giả định* (do tôi đặt, nêu rõ giả định) · *benchmark ngoài có nguồn* (hiện **không có** cái nào được dùng; đối thủ không công bố) · *kết quả thực của kênh* (chưa có).
5. **Ngưỡng cố định trước khi đăng bài đầu tiên; CEO có quyền sửa trước đó.** Không đổi sau khi thấy số.

## 1. Mẫu thẻ thử nghiệm
| Trường | Nội dung |
|---|---|
| Hypothesis | một câu có thể sai |
| Content ID(s) | các bài tham gia |
| Audience | nhóm người xem nhắm đến |
| Variable being tested | đúng một biến |
| Control version | phiên bản chuẩn (phiên bản đã có/ thường dùng) |
| Experiment version | phiên bản khác đúng một chỗ |
| Success metric | chỉ số chính + chỉ số phụ + cách tính (mục 4) |
| Observation period | thời điểm đo |
| Decision rule | mục 3 |
| Learning captured | dòng thêm vào `knowledge/lessons.md` (đã xác nhận / bị bác / chưa kết luận) |

## 2. Danh mục biến và thử nghiệm đã thiết kế (E1–E9)
Các bài thật nằm trong [ma trận](TEST_MATRIX_AND_SCHEDULE.md). Vì không đăng trùng nội dung, các thử nghiệm so **nhóm bài** (cùng ngách, khác một đặc điểm).
| ID | Biến | Control | Experiment | Bài tham gia | Chỉ số chính | Rủi ro nhiễu |
|---|---|---|---|---|---|---|
| E1 | Hook (loại) | hook A (nỗi đau) | hook B hoặc C | 30 bài, hook chính xoay A/B/C đều | giữ chân 3 giây / % xem hết | chủ đề và hook trộn; cần vòng 2 |
| E2 | Mở đầu hình ảnh | chữ trên nền | hình so sánh/ hội thoại ([Visual Lab](CREATIVE_FORMAT_LIBRARY.md)) | vòng 2, 4–6 video | giữ chân 3 giây | phải có minh họa thật |
| E3 | Giọng | Trúc Ly gốc | Trúc Ly chỉnh (T1/T6) hoặc giọng khác | vòng 2, cùng ngách | % xem hết, bình luận | cần chọn giọng trước (CEO) |
| E4 | Phụ đề | chữ cả câu | chữ từ khóa (karaoke) | vòng 2 | % xem hết khi tắt tiếng (không đo được riêng) | không đo được % xem tắt tiếng: **chỉ quan sát gián tiếp** |
| E5 | Độ dài video | ~25 giây | ~45 giây | vòng 2, ý có thể kéo dài | % xem hết, thời gian xem TB | độ dài khác phải do nội dung, không kéo dãn |
| E6 | Cấu trúc kể | thông tin → ví dụ → CTA | tình huống → vấn đề → giải pháp | vòng 2 | % xem hết | khác nội dung |
| E7 | CTA | "lưu để dùng lại" | "bình luận đáp án" | trong ma trận (quiz vs thông tin) | lưu vs bình luận trên reach | CTA khác ảnh hưởng chỉ số khác |
| E8 | Định dạng | video | album/ text quiz | 6/3/1 mỗi ngách | lưu + chia sẻ trên reach, theo dõi | nền tảng đo khác nhau |
| E9 | Góc khai thác | ý hạng A | ý hạng B/C đã viết lại hook | N05-015, N03-024 | cùng chỉ số | kiểm chứng audit (có đúng khi chấm điểm?) |

## 3. Quy tắc TĂNG / CHỈNH / DỪNG / THỬ LẠI
Áp dụng cho **một mẫu hình** (ví dụ "hook B ở N10", "album ở N05"), không áp dụng cho ngách (quyết định ngách là của CEO). Tất cả các số dưới là **GIẢ ĐỊNH ban đầu**, kèm lý do.
| Điều kiện (A1–A4) | Giá trị | Lý do/ giả định |
|---|---|---|
| A1. Bài đủ dữ liệu khi **reach ≥ 500** trên nền tảng đo | 500 | ở reach 500, một lượt lưu = 0,2 điểm phần trăm; dưới mức đó nhiễu quá lớn (số học, không phải benchmark) |
| A2. Mẫu hình đủ khi **≥ 4 bài đủ dữ liệu** | 4 | kích cỡ tối thiểu để so trung vị; không phải tính toán công suất thống kê |
| A3. Ngưỡng nhảy | **1,5× / 0,67×** so với trung vị các bài còn lại cùng ngách, cùng nền tảng | giả định "khác biệt đủ lớn để thấy qua nhiễu"; **CEO có thể sửa** |
| A4. Nhất quán | ≥ 75% bài trong mẫu hình cùng phía | giảm ảnh hưởng một bài lạ |

| Quyết định | Điều kiện | Hành động |
|---|---|---|
| **TĂNG** | A1, A2 đạt; trung vị chỉ số chính ≥ 1,5× trung vị còn lại; A4 đạt; chỉ số phụ không ngược chiều | đề xuất làm nhiều hơn mẫu hình này ở vòng sau; **CEO duyệt** |
| **CHỈNH** | A1, A2 đạt; trong khoảng 0,67–1,5×; hoặc chỉ số chính tốt nhưng phụ ngược | đổi **một** biến, chạy vòng 2 |
| **DỪNG** | A1, A2 đạt; ≤ 0,67×; A4 đạt; đã thử ≥ 2 hook khác nhau trên mẫu hình | ngừng **mẫu hình** này (không ngừng ngách) |
| **THỬ LẠI** | không đạt A1 hoặc A2; hoặc kết quả hỗn hợp (A4 không đạt); hoặc nhiễu lớn đã biết (đăng lệch giờ, nền tảng lỗi) | lặp một lần với một biến; **tối đa 2 lần thử lại**, sau đó ghi "chưa kết luận" (chống vòng lặp vô hạn) |

Công cụ in "ỨNG VIÊN TĂNG/CHỈNH/DỪNG" chứ không in "thắng/thua". Quyết định cuối là của CEO.

## 4. Khung đo lường
Ba loại: **P** = nền tảng cung cấp; **T** = tự tính; **X** = chưa thu thập được. Cột "mức sẵn có" là hiểu biết chung của tôi, **chưa xác minh trong tài khoản thật** (UNKNOWN cho đến khi CEO xuất dữ liệu).
| Chỉ số | Loại | Cách có/ cách tính | Facebook | Instagram | YouTube Shorts |
|---|---|---|---|---|---|
| Views / Reach | P | lấy từ Insights/Studio; **dùng reach làm mẫu số**; không dùng lượt xem để kết luận | UNKNOWN | UNKNOWN | UNKNOWN (thường chỉ có lượt xem, không có reach) |
| 3-second views hoặc tương đương | P (nếu có) | giữ chân 3 giây = lượt xem 3 giây / lượt phát | có thể có "3-second views" (cần xác nhận) | UNKNOWN | có thể có "đã xem/ vuốt đi" (cần xác nhận) |
| Average watch time | P | trực tiếp | UNKNOWN | UNKNOWN | UNKNOWN |
| Retention / Completion | T (xấp xỉ) | thời gian xem TB / thời lượng; **không bằng** tỉ lệ xem hết thật | T | T | T |
| Shares | P | chia sẻ / reach | UNKNOWN | UNKNOWN | UNKNOWN |
| Saves | P | lưu / reach | UNKNOWN (Facebook có thể không công bố) | UNKNOWN | không có (YouTube không có "lưu" tương đương rõ) |
| Comments | P | bình luận / reach; đọc nội dung để phân loại (hỏi/ khen/ chê) | P | P | P |
| New followers | P | người theo dõi mới trong 7 ngày sau đăng; **gán cho bài**: không thể chính xác | UNKNOWN | UNKNOWN (có thể có theo bài) | UNKNOWN (có thể có theo video) |
| Follow conversion | T | người theo dõi mới gán cho bài / reach | T | T | T |
| Hiểu đúng nội dung (người xem hiểu lỗi sau khi xem) | **X** | cần khảo sát; không đo được từ Insights | X | X | X |
| Người xem trùng giữa 3 nền tảng | **X** | không có công cụ | X | X | X |
| Tỉ lệ xem khi tắt tiếng | **X** | nền tảng không công bố | X | X | X |
| Doanh thu/ affiliate | **X** hiện tại | chưa có link, chưa có điều khoản | X | X | X |
| Chi phí sản xuất, thời gian duyệt | T | `production_minutes`, `production_cost_vnd` trong CSV (người nhập) | T | T | T |

**Ngưỡng thử nghiệm ban đầu (giả định):** xem mục 3 (A1–A4). **Không có ngưỡng tuyệt đối** (ví dụ "retention 40%") vì không có benchmark có nguồn và chưa có dữ liệu kênh. Sau 2 tuần, khi có phân phối thực, CEO có thể đặt ngưỡng tuyệt đối trên **dữ liệu của kênh** cho chu kỳ tiếp theo.

**Chỉ số chính theo câu hỏi nghiên cứu** (kèm lý do):
| Câu hỏi của CEO | Chỉ số chính | Chỉ số phụ |
|---|---|---|
| Ngách nào thu hút tốt hơn? | chuyển đổi theo dõi + (lưu + chia sẻ) / reach, **tổng hợp ≥ 8 bài đủ dữ liệu mỗi ngách** | % xem hết |
| Nhóm chủ đề (trụ) nào có sức hút? | lưu + chia sẻ / reach trong trụ | bình luận |
| Hook nào khiến dừng lại? | giữ chân 3 giây (hoặc proxy) | % xem hết |
| Định dạng nào tạo retention/ share/ save/ follow? | % xem hết (video), lưu (album), bình luận (quiz) | theo dõi |
| Nội dung nào có tiềm năng lâu dài? | lưu + chia sẻ ổn định sau 14 ngày; thành chuỗi | theo dõi lặp |

**Thời điểm đo (giả định):** lần 1 sau 72 giờ (nhận diện sớm), lần 2 sau 7 ngày (số chính thức), lần 3 sau 14 ngày (đuôi dài). Lý do: không có nguồn về vòng đời nội dung; sửa sau tuần 1.

## 5. Công cụ
- `tools/metrics.py`: tỉ lệ từng bài (đã có).
- `tools/experiment_report.py` (mới): đọc CSV số liệu + ma trận, in trung vị theo ngách/ định dạng/ loại hook, áp A1–A4, in "NOT ENOUGH DATA" khi chưa đủ. Cột nhập: `topic_id,platform,hook_variant,reach,views,three_s_views,avg_watch_s,duration_s,comments,shares,saves,follows`. Test bằng dữ liệu giả lập (`SYNTH-`), chưa có dữ liệu thật.
- Ghi bài học: sau mỗi vòng, thêm mục vào `../knowledge/lessons.md` với ID bài và số liệu.

## 6. Lịch thử nghiệm 30 ngày và công bằng
Xem [TEST_MATRIX_AND_SCHEDULE](TEST_MATRIX_AND_SCHEDULE.md). Quy tắc công bằng đã kiểm tự động (`tools/plan_build.py`): mỗi ngách đúng 10 bài; mỗi ngách 6 video + 3 album + 1 text/quiz; 2 bài mỗi trụ; ba ngách xoay vòng **hằng ngày** (N03→N10→N05) nên không ngách nào dồn vào đầu hoặc cuối tháng; hook chính A/B/C mỗi loại đúng 10 lần.
**Điểm CEO cần biết:** để đo "ngách nào hút hơn" một cách sạch, mỗi ngách cần **kênh/ Page riêng** (hoặc ít nhất tách rõ trong Insights); nếu cả ba ngách dùng chung một Page, người theo dõi và thuật toán trộn lẫn và **kết luận về ngách sẽ yếu đi nhiều**.

## 7. Giới hạn đã biết của thiết kế
- 10 bài/ngách và các ngưỡng 1,5×/0,67× là giả định không có cơ sở thống kê chặt; công cụ chỉ giúp không đánh giá quá sớm.
- Chủ đề không giống nhau giữa các bài nên E1, E8 là so sánh **không kiểm soát chủ đề**.
- Reach nhỏ của kênh mới có thể không bao giờ đạt A1 (500): khi đó kết quả đúng là "chưa đủ dữ liệu", không phải "thất bại".
