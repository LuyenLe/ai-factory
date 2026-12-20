# CREATIVE_FORMAT_LIBRARY — Thư viện định dạng và nâng cấp hình ảnh

Liên kết: [Báo cáo tổng](CONTENT_INTELLIGENCE_REPORT.md) · [Hook](CONTENT_HOOK_LIBRARY.md) · [Nền tảng](PLATFORM_ADAPTATION_MATRIX.md) · [Thử nghiệm](CONTENT_EXPERIMENT_FRAMEWORK.md)

Tất cả mục "mạnh/yếu" là **JUDGEMENT** (chưa có dữ liệu kênh). Chi phí tương đối tính theo công việc của dây chuyền hiện tại: `$` = chữ + thẻ (đã có công cụ); `$$` = cần sơ đồ/minh họa (cần thêm công cụ vẽ); `$$$` = cần ảnh/cảnh thật hoặc dựng phức tạp (hiện **chưa có công cụ**). Không có dịch vụ trả phí nào được dùng hoặc đề xuất bật.

## 1. Video ngắn (Reels / Shorts)
| Định dạng | Mục đích | Cấu trúc | Độ dài đề xuất | Hook | Hình ảnh cần | Giọng cần | CTA | Chi phí | Mạnh / yếu |
|---|---|---|---|---|---|---|---|---|---|
| Kể chuyện + hình minh họa (narration) | giải thích một ý có tình huống | tình huống (5s) → vấn đề → cách làm → tóm tắt | 25–40s | nỗi đau/ cảnh nhỏ | 4–6 cảnh minh họa nhất quán | một giọng ổn định, tốc độ vừa | lưu/ chia sẻ | $$ | mạnh khi có hình; yếu nếu chỉ là thẻ chữ |
| Hội thoại | dạy mẫu câu tiếng Anh (N10), tình huống mua hàng | 2 nhân vật nói qua lại, câu sửa cuối | 20–30s | câu sai/ lúng túng của nhân vật | bong bóng thoại + 2 nhân vật cố định | **hai giọng khác nhau**, tách Anh/Việt | bình luận câu của bạn | $$ | mạnh với N10; cần 2 giọng thật sự khác (VieNeu có nhiều giọng; chưa thử hội thoại) |
| Vấn đề → giải pháp | N03, N05 | vấn đề → nguyên nhân (nguồn) → cách làm → giới hạn | 25–35s | nỗi đau | sơ đồ đơn giản | một giọng | lưu | $ | đơn giản, dễ làm hàng loạt; **dễ nhạt** nếu chỉ là danh sách |
| Trước – sau | N10 (câu cụt → câu lịch sự), N03 (bếp lộn xộn → chia vùng) | trước 5s → bước đổi 10s → sau 5s | 20–25s | so sánh | 2 khung hình song song | một giọng | lưu | $–$$ | hợp xem tắt tiếng; **không dùng cho kết quả sản phẩm/ sức khỏe giả** |
| Demo (làm thử) | đo cổ–vai, thử nam châm trên chảo | thao tác từng bước | 20–35s | thử thách | cần cảnh thật (tay làm) | giọng hướng dẫn | bình luận kết quả | $$$ | rất hấp dẫn; hiện **không làm được bằng công cụ có sẵn** (cần quay thật); thay thế: minh họa vẽ |
| Mini-documentary | đào sâu một lầm tưởng có nguồn | giả thuyết → bằng chứng → kết luận | 45–60s | khoảng trống tò mò | nhiều cảnh, trích dẫn nguồn | giọng kể | theo dõi | $$$ | nhiều giá trị, tốn công; chỉ thử ở vòng 2 |
| Quiz / thử thách | N10 (chọn đúng từ), N05 (quiz tư thế) | câu hỏi → đếm ngược 3s → đáp án + lý do | 15–25s | A hay B | 2 lựa chọn lớn + bộ đếm | giọng đọc câu hỏi rõ | bình luận đáp án | $ | dễ có bình luận; đáp án chỉ đúng nếu đã kiểm nguồn |
| POV / tình huống | "Mua xong mới biết..." | một cảnh, thoại bên trong | 15–20s | cảnh nhỏ | nhân vật + 2–3 cảnh | giọng độc thoại | chia sẻ | $$ | hợp N03; **rủi ro: giả dạng trải nghiệm thật** → ghi rõ là minh họa |
| Giải thích hoạt hình | khái niệm (kW×h×giá, âm th) | sơ đồ xuất hiện theo lời | 25–40s | con số/ khoảng trống | sơ đồ chuyển động (ffmpeg) | giọng vừa | lưu | $$ | hợp "dạng công thức"; cần công cụ chuyển động |

## 2. Carousel (Facebook album / Instagram)
| Định dạng | Mục đích | Cấu trúc (số trang) | Hook (trang 1) | Hình ảnh | CTA (trang cuối) | Chi phí | Mạnh / yếu |
|---|---|---|---|---|---|---|---|
| Sai vs Đúng | sửa lỗi phổ biến | 1 hook → 3–4 cặp sai/đúng → 1 tóm tắt | "Bạn có làm thế này?" | hai cột ✓/✗ (mẫu: `visual_lab/compare.png`) | lưu | $$ | dễ hiểu khi tắt tiếng |
| So sánh | A vs B (thớt gỗ/nhựa, borrow/lend) | hook → bảng 3–4 tiêu chí → khi dùng A/B | "A hay B?" | bảng 2 cột có biểu tượng | bình luận chọn | $–$$ | dễ lưu; dễ thành danh sách khô |
| Từng bước | quy trình (đo cổ–vai, tính tiền điện) | hook → 4–6 bước → kiểm tra | "Làm trong 1 phút" | sơ đồ mỗi bước | lưu | $$ | hợp "lưu"; cần sơ đồ |
| Checklist | kiểm tra phòng ngủ, đọc nhãn | hook → 5–7 mục → cách dùng | "Lưu lại danh sách này" | khung có ô tích | lưu/ chia sẻ | $ | save cao (HYPOTHESIS), dễ làm |
| Giải thích trực quan | cơ chế/ công thức | hook → sơ đồ lớn → ví dụ → giới hạn | khoảng trống tò mò | sơ đồ công thức (`visual_lab/formula.png`) | lưu | $$ | khác biệt nhất; cần vẽ từng sơ đồ |
| Lầm tưởng vs Sự thật | phá lầm tưởng có nguồn | hook → 3–4 cặp → nguồn | "Điều này thực ra không đúng?" | thẻ có dấu nguồn | chia sẻ | $ | **chỉ khi có nguồn đã mở** (rủi ro clickbait cao) |
| Mini hướng dẫn | gói kiến thức 7–10 trang | hook → mục lục → nội dung → tóm tắt | "Hướng dẫn trong 1 phút" | thẻ + sơ đồ | lưu, theo dõi | $$ | tốn công; hợp chuỗi |

## 3. Bài tĩnh / chữ
| Định dạng | Mục đích | Cấu trúc | Độ dài | Hook | Hình ảnh | CTA | Chi phí | Mạnh / yếu |
|---|---|---|---|---|---|---|---|---|
| Insight ngắn | một ý đáng nhớ | hook → ý → nguồn | 40–80 từ | khoảng trống | 1 ảnh đơn | chia sẻ | $ | dễ nhưng dễ trôi |
| Câu hỏi | tạo bình luận | câu hỏi + 2–3 lựa chọn | 20–40 từ | A hay B | 1 ảnh/ không | bình luận | $ | nhanh, rẻ; kích thước tiếp cận chưa biết |
| Quiz | kiểm tra hiểu | câu hỏi → 3 đáp án → ghim đáp án sau | 50–80 từ | "Câu nào đúng?" | thẻ quiz | bình luận đáp án | $ | kích thích bình luận; đáp án phải kiểm nguồn |
| Khơi thảo luận | thu hút câu chuyện/ kinh nghiệm | câu hỏi mở + ví dụ của kênh | 40–70 từ | nỗi đau | không | bình luận | $ | cần quản trị bình luận (người thật) |

## 4. Hình ảnh: thoát khỏi "thẻ chữ"
**Hiện trạng thật:** mọi bài đã làm là chữ trên nền màu (`tools/common.py: draw_card`); [đánh giá Batch 1](../06_batch1_evaluation.md) ghi "visual chưa đạt mức phân biệt".
**Giới hạn công cụ (đã kiểm tra):** môi trường không có GPU, không có công cụ tạo ảnh AI miễn phí chạy được, và không bật dịch vụ trả phí (cần CEO duyệt). Vì vậy giải pháp ưu tiên: **vẽ có chương trình (Pillow/SVG)**, miễn phí và lặp lại được.
Ba bản mẫu bố cục đã dựng bằng Pillow (đã nhìn kết quả; nội dung chữ là **mẫu**, câu trả lời của nhân vật "M" trong hội thoại do tôi viết, không phải ví dụ từ điển):
| Bản mẫu | Dùng cho | Tệp |
|---|---|---|
| Sai/Đúng (so sánh trực quan, hiểu được khi tắt tiếng) | N03-004, N10, N05 | `visual_lab/compare.png` |
| Hội thoại (2 nhân vật cố định, bong bóng thoại) | N10 | `visual_lab/dialogue.png` |
| Sơ đồ công thức | N03-018 | `visual_lab/formula.png` |
Tạo bằng `tools/visual_lab.py`. **Chưa làm:** nhân vật nhất quán có tư thế (cần vẽ vector hoặc dùng bộ tài nguyên có giấy phép), sơ đồ tư thế ngủ (N05) — cần người vẽ/duyệt vì hình cơ thể sai gây hiểu lầm.
Hướng nâng cấp theo thứ tự (JUDGEMENT): (1) thêm 6 bố cục như trên vào `common.py`, mỗi bố cục có tham số chữ; (2) nhân vật và biểu tượng vẽ vector đơn giản, một bộ cố định cho cả kênh; (3) ghép hình chuyển động nhẹ bằng ffmpeg (zoom/ xuất hiện theo lời) cho video; (4) thử tài nguyên có giấy phép phù hợp (cần CEO duyệt nguồn); (5) chỉ xem xét ảnh sinh bằng AI nếu CEO duyệt dịch vụ và chính sách nhãn AI ([nền tảng](PLATFORM_ADAPTATION_MATRIX.md)).
**Tiêu chí "hiểu được khi tắt tiếng":** ai chỉ nhìn 3 giây đầu cũng nói được bài nói về cái gì và vì sao nên xem tiếp; kiểm bằng cách người duyệt xem video tắt tiếng.
