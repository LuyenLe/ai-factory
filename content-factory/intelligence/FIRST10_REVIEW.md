# FIRST10_REVIEW — Rà soát 10 bài đầu (20/12/2026)

Liên kết: [Brief](CREATIVE_BRIEFS_FIRST10.md) · [Đề xuất khác biệt hóa](FIRST10_DIFFERENTIATION.md) · [Gói CEO](CEO_REVIEW_PACKAGE.md). Bản gốc (`content/*.json`, `assets/`) **không bị sửa**. Đánh giá là JUDGEMENT của em.

## Đính chính trước
Yêu cầu nhắc "6 video đã dựng". Thực tế 6 bài đã dựng gồm **2 video** (N10-002, N05-001), **2 album ảnh** (N10-001, N05-002), **2 bài chữ** (N05-003, N03-002). 4 bài còn lại là brief.

## Kiểm nguồn trực tiếp (mở trang gốc ngày 20/12/2026)
| Bài | Nguồn | Kết quả |
|---|---|---|
| N10-001 | Cambridge: borrow, lend | đã mở trực tiếp (lần trước) |
| N10-002 | Cambridge: say, tell | đã mở trực tiếp |
| N05-001/002/003 | Sleep Foundation: Best Sleeping Positions | đã mở trực tiếp |
| N03-002 | tiêu chí biên tập | không phải khẳng định thực tế, không cần nguồn; ghi nhãn "ý kiến" |
| **N03-004** | Consumer Reports, KitchenAid, CHOICE | **mở trực tiếp được cả 3 trang**: cả ba nêu thử nam châm ở đáy; CHOICE: nam châm nên dính "suốt đáy, tốt nhất cả thành"; Consumer Reports: một số chảo chống dính nhôm hoặc đồng không dùng được, một số có lớp từ tính vẫn dùng được; KitchenAid: một số nồi chỉ một phần đáy có từ tính. Đủ để `fact_checked` mức khái quát (cần trích nguyên văn vào spec) |
| **N03-027** | USDA FSIS | **không mở được**: máy chủ trả 403 (chặn máy tự động) dù đã được phép. Chỉ có đoạn trích tìm kiếm → **chưa đủ điều kiện** |
| **N10-007** | British Council / EnglishClub | **không mở được** (EnglishClub bị chặn; British Council không phản hồi). Cambridge Dictionary có phiên âm từ gốc, **không** nêu quy tắc đuôi -s → quy tắc **chưa kiểm trực tiếp** |
| **N03-018** | phép tính | phép nhân kiểm bằng máy tính; số ví dụ là giả định; không có nguồn giá điện |

## Đánh giá từng bài
| Bài | Hook hiện tại | Insight | Khác biệt | Giá trị người xem | Đoạn đúng-nhưng-nhạt | Hình ảnh kể chuyện | Rủi ro / thiếu bằng chứng |
|---|---|---|---|---|---|---|---|
| N10-001 album | khá (nỗi đau) | rõ: "ai đưa đồ" | thấp | trung bình-cao (lưu ôn) | trang 2–3 chỉ là định nghĩa từ điển | **yếu**: toàn chữ trên nền xanh | thấp |
| N10-002 video | trung bình ("Bạn có hay nhầm") | mẹo "người nghe" | thấp | trung bình | cả video là 2 ví dụ + mẹo | yếu: thẻ chữ, chưa có cảnh | "mẹo, không tuyệt đối" đã ghi; cần **nghe** giọng Anh |
| N05-001 video | tốt (nỗi đau cụ thể) | một mẹo có nguồn | thấp (nhiều trang nói giống) | trung bình-cao | "Theo Sleep Foundation..." là câu đọc báo | yếu: không có hình tư thế | **y tế liền kề**: giữ "hỏi bác sĩ" |
| N05-002 album | trung bình | tóm tắt 4 điểm | thấp | trung bình | trang 2–5 chép lại nguồn | yếu: chưa có hình nằm/ gối | y tế liền kề; "tốt nhất" là lời nguồn |
| N05-003 chữ | trung bình ("Bạn có hay ngủ sấp?") | được/mất của ngủ sấp | thấp | trung bình | gần như toàn bộ bài | không có hình | có thể gây hiểu nhầm là lời khuyên; cần dòng lưu ý |
| N03-002 chữ | khá | 5 câu hỏi | trung bình | cao (dùng được ngay) | câu hỏi hơi chung chung | không có hình | ý kiến biên tập, không nguồn |
| N10-007 | khá | 3 cách đọc -s | trung bình | cao nếu audio đúng | — | cần hình miệng/cổ họng | **quy tắc chưa kiểm trực tiếp**, TTS Anh chưa nghe |
| N03-004 | khá | thử nam châm | trung bình | cao (5 giây, làm được) | — | cần hình thật hoặc sơ đồ (đã có mẫu v2) | thấp sau khi nguồn đã mở; không nêu hãng |
| N03-018 | tốt | công thức tiền điện | trung bình | cao | — | sơ đồ (v2) | số giả định phải ghi rõ; không nêu giá điện thật |
| N03-027 | tốt | 3 cách rã đông | thấp-trung bình | cao | — | sơ đồ 3 biểu tượng | **an toàn thực phẩm, chưa mở nguồn**: không đăng |

## Vấn đề phát hiện trên bản đã dựng
1. **Chân trang ảnh in nhãn nội bộ** "fact_checked - chờ CEO duyệt" (đã thấy trên N05-002 trang 2 và N10-001 trang 4). **Phải bỏ trước khi đăng**; chưa sửa vì không đổi bản gốc khi chưa được phép. Đề xuất: thêm tuỳ chọn `--public` cho `render_album.py` để ẩn nhãn nội bộ, giữ nguồn.
2. Cả 6 bài thiếu hình minh họa; Differentiation thấp nhất trong audit.
3. Giọng Anh trong N10-002 là ljspeech; chưa người nào nghe chấm.

## Điều kiện xuất bản (em chưa đủ thẩm quyền, CEO quyết)
- **Chưa đủ điều kiện:** N03-027 (nguồn), N10-007 (nguồn + giọng), N03-018 (cần bản dựng và kiểm máy), N03-004 (cần trích nguyên văn vào spec, bản dựng).
- **Đã đủ về nguồn, chưa đủ về duyệt:** 6 bài đã dựng, nhưng cần bỏ nhãn nội bộ, CEO duyệt, người duyệt độc lập.
