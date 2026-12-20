# BACKLOG_QUALITY_AUDIT — Chấm lại 90 ý tưởng hiện có

Liên kết: [Báo cáo tổng](CONTENT_INTELLIGENCE_REPORT.md) · [Thư viện hook](CONTENT_HOOK_LIBRARY.md) · [Ma trận thử nghiệm](TEST_MATRIX_AND_SCHEDULE.md) · [Quyết định cho CEO](CEO_DECISION_BRIEF.md)

**Không tạo thêm ý tưởng.** Chấm 90 ý trong `content/backlog.csv` bằng `tools/backlog_audit.py` (dữ liệu: `data/manual_scores.json`, `data/rewrites.json`, kết quả: `data/backlog_scored.csv`).

## Nhãn bằng chứng và giới hạn
- **Mọi điểm là JUDGEMENT (người chấm: Claude, một lượt, 20/12/2026).** Không có dữ liệu hiệu quả thật. **Hạng A nghĩa là "đáng thử trước", không phải "đã chứng minh hấp dẫn".**
- *Relevance* lấy từ cột `demand` đã có trong backlog (cũng là judgement). *Feasibility* mặc định theo định dạng (text 5, album 4, reel 3) và hạ khi cần cảnh thật/sơ đồ. *Credibility* = khả năng kiểm chứng bằng nguồn đáng tin (không phải "đã kiểm xong"; trạng thái nguồn có ở cột cuối).
- Bảy tiêu chí còn lại chấm tay theo thang 1–5 (xem dưới). **Thiên lệch đã biết:** một người chấm duy nhất, tiêu chí Credibility ưu ái chủ đề có từ điển để tra (N10), nên N10 có xu hướng điểm cao hơn; Differentiation chưa đối chiếu được với đối thủ Việt Nam thật (xem [COMPETITOR_INTELLIGENCE](COMPETITOR_INTELLIGENCE.md)).

## Thang điểm (1–5)
| Tiêu chí | 1 | 3 | 5 |
|---|---|---|---|
| Relevance | ít người xem gặp | vừa phải | nhiều người xem gặp hằng ngày |
| Pain intensity | vấn đề nhỏ, không bức xúc | phiền nhưng chịu được | gây mất tiền/thời gian/ngủ rõ rệt |
| Curiosity | hook là nhãn mô tả | có câu hỏi nhưng dễ đoán | tạo khoảng trống kiến thức cụ thể |
| Differentiation | có ở hàng nghìn trang | khác ở cách trình bày | có góc riêng (lỗi của người Việt, phép tính, kiểm tra tại nhà) |
| Shareability | không ai gửi cho người khác | có thể gửi cho người cần | "gửi ngay cho bạn/vợ/chồng" |
| Saveability | dùng một lần | có ích khi cần | checklist/công thức/mẫu câu dùng lại |
| Retention | thông tin rời rạc | có mạch | có câu hỏi mở và đáp án ở cuối |
| Series | một bài đơn | có thể làm 2–3 bài | cả loạt với khuôn lặp |
| Feasibility | cần cảnh thật/chuyên gia | cần sơ đồ/âm thanh tốt | làm được hoàn toàn bằng công cụ hiện có |
| Credibility | không có nguồn, rủi ro y tế | có nguồn nhưng cần tra | nguồn công khai dễ tra (từ điển, công thức, WHO) |

## Quy tắc hạng (cố định trước khi tính, không chỉnh để ra tỉ lệ đẹp)
Điểm = trung bình 10 tiêu chí. **A ≥ 3,8 · B ≥ 3,2 · C ≥ 2,6 · D dưới 2,6.** Điều kiện chặn: A cần Credibility ≥ 3, Feasibility ≥ 3 và Differentiation ≥ 3 (không đủ thì tối đa B); Credibility = 1 hoặc Feasibility = 1 thì D (chủ đề y tế rủi ro cao hoặc không làm được bằng công cụ hiện có).

## Kết quả
| Hạng | Tổng | N10 | N05 | N03 |
|---|---|---|---|---|
| **A** Ứng viên mạnh | **25** | 12 | 9 | 4 |
| **B** Cần cải thiện | 40 | 16 | 11 | 13 |
| **C** Yếu | 19 | 2 | 7 | 10 |
| **D** Loại hoặc thay | 6 | 0 | 3 | 3 |
| Điểm trung bình | | 3,70 | 3,44 | 3,24 |

**Trả lời "bao nhiêu ý thực sự đáng thử": 25 ý hạng A (và 40 ý B có thể nâng lên A nếu sửa hook/góc theo bảng bên dưới).** 6 ý hạng D nên bỏ hoặc gộp (N03-010, N03-022, N03-025 trùng/nhỏ; N05-007, N05-018 rủi ro y tế, N05-010 quá nhỏ).

Phát hiện đáng chú ý:
1. **Chuỗi 7 bài đã sản xuất chỉ có 3 hạng A** (N10-001, N05-001, N05-002); 4 bài hạng B (N10-002, N05-003, N03-001, N03-002). Hạng B không có nghĩa là sai, nghĩa là hook hoặc góc còn chung chung. Bản viết lại hook của chúng nằm trong bảng dưới và trong [ma trận thử nghiệm](TEST_MATRIX_AND_SCHEDULE.md).
2. **Điểm yếu chung theo ngách (trung bình tiêu chí thấp nhất):** N10 yếu ở Differentiation (2,87) và Retention (3,17); N05 yếu ở Differentiation (2,67) và Retention (3,10); N03 yếu nhất ở Differentiation (2,47), Retention (2,63), Series (2,70), Curiosity (2,93). Nghĩa là rủi ro lớn nhất là **nội dung đúng nhưng giống mọi trang khác**, đúng mối lo trong [báo cáo tổng, mục chống nhạt](CONTENT_INTELLIGENCE_REPORT.md).
3. **Trụ mạnh nhất theo điểm trung bình:** N10 "Cặp từ dễ nhầm" (3,85); N05 "Thói quen ngủ" (3,60) và "Đau lưng và tư thế" (3,58); N03 "Đọc thông số và so sánh" (3,60) và "An toàn thực phẩm" (3,58). **Trụ yếu nhất:** N03 "Tổ chức bếp" (2,97) và "Dùng đúng và vệ sinh" (2,98).
4. Bốn ý hạng A của N03 (N03-018 tiền điện, N03-023 thực đơn tuần, N03-027 rã đông, N03-028 nhiệt độ tủ lạnh) đều **không cần cảnh sản phẩm thật và không cần gắn sản phẩm**; hợp với ràng buộc "không biến thành catalogue".

## Bảng chấm đầy đủ (R=Relevance, P=Pain, C=Curiosity, D=Differentiation, Sh=Shareability, Sv=Saveability, Rt=Retention, Se=Series, F=Feasibility, Cr=Credibility)

### N10 Tiếng Anh cho người Việt

| ID | Chủ đề | Fmt | Điểm | Hạng | R P C D Sh Sv Rt Se F Cr | Nguồn |
|---|---|---|---|---|---|---|
| N10-001 | borrow vs lend | album | 3.8 | **A** | 4 4 4 3 4 4 3 4 4 4 | DONE |
| N10-002 | say vs tell | reel | 3.7 | **B** | 4 4 4 3 4 4 3 4 3 4 | DONE |
| N10-003 | affect vs effect | album | 3.7 | **B** | 4 4 3 2 4 4 3 4 4 5 | TO_V |
| N10-004 | its vs it's | text | 3.9 | **B** | 4 4 4 2 4 4 3 4 5 5 | TO_V |
| N10-005 | make vs do | reel | 4.3 | **A** | 5 5 4 4 4 5 4 4 3 5 | TO_V |
| N10-006 | hear vs listen | album | 3.7 | **B** | 4 4 3 3 3 4 3 4 4 5 | TO_V |
| N10-007 | Đuôi -s/-es đọc 3 cách | reel | 3.9 | **A** | 4 4 4 4 4 4 4 4 3 4 | TO_V |
| N10-008 | Đuôi -ed đọc 3 cách | reel | 3.9 | **A** | 4 4 4 4 4 4 4 4 3 4 | TO_V |
| N10-009 | Âm th (/θ/ và /ð/) | reel | 4.0 | **A** | 4 5 4 4 4 4 4 4 3 4 | TO_V |
| N10-010 | ship vs sheep | album | 3.5 | **B** | 3 4 3 3 4 3 3 4 4 4 | TO_V |
| N10-011 | Trọng âm: record danh từ vs động từ | reel | 3.2 | **B** | 3 3 3 3 3 3 3 4 3 4 | TO_V |
| N10-012 | Chữ câm: knife, Wednesday | album | 3.4 | **B** | 3 3 4 3 4 3 3 3 4 4 | TO_V |
| N10-013 | Nhờ vả lịch sự: Could you... | text | 4.2 | **A** | 4 5 4 4 4 5 3 4 5 4 | TO_V |
| N10-014 | Mở email: I'm writing to... | album | 3.5 | **B** | 4 4 3 2 3 5 3 3 4 4 | TO_V |
| N10-015 | Xin lùi hạn chót lịch sự | text | 4.1 | **A** | 4 5 4 3 4 5 3 4 5 4 | TO_V |
| N10-016 | Từ chối lịch sự | text | 4.1 | **A** | 4 5 4 3 4 5 3 4 5 4 | TO_V |
| N10-017 | Đề xuất đổi lịch họp | reel | 3.3 | **B** | 3 4 3 2 3 5 3 3 3 4 | TO_V |
| N10-018 | Cảm ơn và phản hồi email | album | 3.1 | **C** | 3 3 3 2 3 4 2 3 4 4 | TO_V |
| N10-019 | since vs for | album | 3.5 | **B** | 4 4 3 2 3 4 3 3 4 5 | TO_V |
| N10-020 | a vs an | text | 3.9 | **A** | 4 4 4 3 4 4 3 3 5 5 | TO_V |
| N10-021 | much vs many | album | 3.5 | **B** | 4 4 3 2 3 4 3 3 4 5 | TO_V |
| N10-022 | less vs fewer | reel | 3.1 | **C** | 3 3 3 2 3 3 3 3 3 5 | TO_V |
| N10-023 | Hiện tại hoàn thành vs quá khứ đơn | album | 3.7 | **B** | 5 4 3 2 3 4 3 4 4 5 | TO_V |
| N10-024 | enjoy + V-ing | text | 3.7 | **B** | 3 4 3 3 3 4 3 4 5 5 | TO_V |
| N10-025 | Ôn lại sau 1 ngày, 1 tuần | album | 4.1 | **A** | 5 5 4 3 4 5 3 4 4 4 | TO_V |
| N10-026 | Tự kiểm tra thay vì đọc lại | reel | 4.1 | **A** | 5 5 4 4 4 4 4 4 3 4 | TO_V |
| N10-027 | Học cụm từ, không học từ lẻ | album | 4.0 | **A** | 4 5 4 3 4 5 3 5 4 3 | TO_V |
| N10-028 | Shadowing 3 phút mỗi ngày | reel | 3.4 | **B** | 3 4 3 3 3 4 4 4 3 3 | TO_V |
| N10-029 | Sổ lỗi sai | text | 3.5 | **B** | 4 4 3 3 3 4 3 4 5 2 | EDIT |
| N10-030 | Kế hoạch 15 phút/ngày | album | 3.3 | **B** | 4 4 3 2 3 4 3 4 4 2 | EDIT |

### N05 Giấc ngủ và tư thế

| ID | Chủ đề | Fmt | Điểm | Hạng | R P C D Sh Sv Rt Se F Cr | Nguồn |
|---|---|---|---|---|---|---|
| N05-001 | Nằm nghiêng, gối giữa hai đầu gối | reel | 4.1 | **A** | 5 5 4 3 4 4 4 4 3 5 | DONE |
| N05-002 | Đau cổ: nằm ngửa và gối thấp/có rãnh | album | 4.2 | **A** | 5 5 4 3 4 4 4 4 4 5 | DONE |
| N05-003 | Ngủ sấp: ưu nhược | text | 3.7 | **B** | 4 3 4 3 4 3 3 3 5 5 | DONE |
| N05-004 | Chọn gối cho người nằm nghiêng | album | 3.8 | **A** | 4 4 4 3 3 5 3 4 4 4 | VERI |
| N05-005 | Nằm nghiêng bên trái hay phải | text | 3.9 | **A** | 4 4 5 4 4 4 3 3 5 3 | VERI |
| N05-006 | Đệm cứng hay mềm cho đau lưng | album | 3.7 | **B** | 5 4 4 3 4 4 3 3 4 3 | TO_V |
| N05-007 | Đứng dậy khỏi giường khi lưng đau | reel | 2.4 | **D** | 3 3 3 2 3 3 3 2 1 1 | TO_V |
| N05-008 | Kê gối dưới đầu gối khi nằm ngửa | text | 3.6 | **B** | 4 4 4 3 3 4 3 3 5 3 | TO_V |
| N05-009 | Gối có rãnh (divot) là gì | reel | 3.0 | **C** | 3 3 3 3 3 3 3 3 3 3 | VERI |
| N05-010 | Tay đặt thế nào khi nằm ngửa | text | 2.5 | **D** | 3 2 2 2 2 2 2 2 5 3 | VERI |
| N05-011 | Nằm nghiêng có hại cho cổ không | album | 3.8 | **A** | 4 4 5 3 4 4 4 3 4 3 | VERI |
| N05-012 | Khi nào nên thay gối | text | 3.7 | **B** | 4 4 4 3 4 4 3 3 5 3 | TO_V |
| N05-013 | Đo khoảng cách cổ-vai để chọn gối | reel | 3.9 | **A** | 4 4 4 4 4 5 4 4 3 3 | VERI |
| N05-014 | Nằm ngửa: ưu và nhược | album | 3.1 | **C** | 4 3 3 2 3 3 3 3 4 3 | VERI |
| N05-015 | Nằm nghiêng: ưu và nhược | album | 3.0 | **C** | 4 3 3 1 3 3 3 3 4 3 | VERI |
| N05-016 | Tư thế ngủ và ngáy/ngưng thở khi ngủ | text | 3.5 | **B** | 4 4 4 3 4 3 3 3 5 2 | VERI |
| N05-017 | Đau hông/đầu gối: gối giữa hai đầu gối | reel | 2.9 | **C** | 3 3 3 2 3 3 3 3 3 3 | VERI |
| N05-018 | Ngủ khi mang thai (chỉ tham khảo) | album | 3.3 | **D** | 5 4 4 2 4 3 3 3 4 1 | TO_V |
| N05-019 | Nhiệt độ phòng ngủ | album | 3.7 | **B** | 5 4 4 3 4 4 3 3 4 3 | TO_V |
| N05-020 | Ánh sáng ban đêm | text | 3.4 | **B** | 4 3 4 3 3 3 3 3 5 3 | TO_V |
| N05-021 | Tiếng ồn khi ngủ | reel | 2.6 | **C** | 4 3 2 2 3 3 2 2 3 2 | TO_V |
| N05-022 | Giường chỉ để ngủ | text | 3.3 | **B** | 4 3 3 3 3 3 3 3 5 3 | TO_V |
| N05-023 | Checklist phòng ngủ 5 mục | album | 3.6 | **B** | 4 4 3 3 3 5 3 4 4 3 | TO_V |
| N05-024 | Gối ôm cho người nằm nghiêng | reel | 2.9 | **C** | 3 3 3 3 3 3 3 3 3 2 | TO_V |
| N05-025 | Giờ đi ngủ đều đặn | text | 3.1 | **C** | 5 4 2 1 3 3 2 3 5 3 | TO_V |
| N05-026 | Cà phê buổi chiều | text | 3.8 | **A** | 5 4 4 3 4 4 3 3 5 3 | TO_V |
| N05-027 | Màn hình trước khi ngủ | reel | 3.4 | **B** | 5 4 4 2 4 3 3 3 3 3 | TO_V |
| N05-028 | Thức giữa đêm thì làm gì | album | 4.1 | **A** | 5 5 4 3 4 5 4 4 4 3 | TO_V |
| N05-029 | Ngủ trưa ngắn | text | 3.2 | **B** | 4 3 3 2 3 3 3 3 5 3 | TO_V |
| N05-030 | Nhật ký giấc ngủ 7 ngày | album | 4.0 | **A** | 4 4 4 3 4 5 4 5 4 3 | TO_V |

### N03 Đồ bếp và gia dụng

| ID | Chủ đề | Fmt | Điểm | Hạng | R P C D Sh Sv Rt Se F Cr | Nguồn |
|---|---|---|---|---|---|---|
| N03-001 | Nồi chiên không dầu: 4 câu hỏi | text | 3.3 | **B** | 4 4 3 2 3 4 2 3 5 3 | DONE |
| N03-002 | Hỏi người bán 5 câu | text | 3.6 | **B** | 4 4 4 3 3 4 3 3 5 3 | DONE |
| N03-003 | Chọn dao bếp | text | 2.7 | **C** | 3 3 2 2 2 3 2 2 5 3 | EDIT |
| N03-004 | Chọn chảo theo loại bếp | album | 3.6 | **B** | 4 4 4 3 3 5 3 3 4 3 | TO_V |
| N03-005 | Nồi cơm điện theo số người | text | 3.4 | **B** | 4 4 3 2 3 4 3 3 5 3 | TO_V |
| N03-006 | Máy xay: công suất và dung tích | album | 2.6 | **C** | 3 3 2 2 2 3 2 2 4 3 | TO_V |
| N03-007 | Hộp đựng thực phẩm | text | 2.7 | **C** | 3 3 2 2 2 3 2 2 5 3 | TO_V |
| N03-008 | Vệ sinh khay nồi chiên | text | 2.8 | **C** | 4 3 2 2 2 3 2 2 5 3 | TO_V |
| N03-009 | Chảo chống dính: dùng và bảo quản | album | 3.4 | **B** | 4 4 3 3 3 4 3 3 4 3 | TO_V |
| N03-010 | Bảo quản dao | text | 2.4 | **D** | 3 2 2 1 2 2 2 2 5 3 | EDIT |
| N03-011 | Thớt gỗ và thớt nhựa | album | 3.7 | **B** | 4 4 4 3 4 4 3 3 4 4 | TO_V |
| N03-012 | Dọn tủ lạnh 15 phút | reel | 2.9 | **C** | 4 3 3 2 3 3 3 3 2 3 | EDIT |
| N03-013 | Bảo dưỡng nồi cơm điện | text | 2.7 | **C** | 3 3 2 2 2 3 2 2 5 3 | TO_V |
| N03-014 | Đọc nhãn: W, V, L, kg | album | 3.7 | **B** | 4 4 3 3 3 5 3 4 4 4 | TO_V |
| N03-015 | So sánh bảo hành | text | 3.3 | **B** | 4 3 3 3 3 4 2 3 5 3 | TO_V |
| N03-016 | Đọc đánh giá sản phẩm | album | 3.6 | **B** | 4 4 4 3 4 4 3 3 4 3 | TO_V |
| N03-017 | Đo bếp trước khi mua | text | 3.1 | **C** | 4 3 3 2 3 4 2 2 5 3 | EDIT |
| N03-018 | Ước tính tiền điện = kW x giờ x giá | reel | 4.4 | **A** | 5 4 4 5 4 5 4 4 4 5 | TO_V |
| N03-019 | So sánh chi phí dùng 1 năm | album | 3.5 | **B** | 4 4 3 3 3 4 3 3 4 4 | EDIT |
| N03-020 | Sắp xếp ngăn kéo bếp | album | 2.8 | **C** | 4 3 2 2 3 3 2 2 4 3 | EDIT |
| N03-021 | Vào trước ra trước trong tủ lạnh | text | 2.8 | **C** | 4 3 2 2 2 3 2 2 5 3 | TO_V |
| N03-022 | Góc nấu: đồ hay dùng để gần tay | reel | 2.3 | **D** | 3 2 2 2 2 3 2 2 2 3 | EDIT |
| N03-023 | Thực đơn tuần và danh sách đi chợ | album | 4.1 | **A** | 5 5 4 3 4 5 4 4 4 3 | EDIT |
| N03-024 | Chuẩn bị nguyên liệu cuối tuần | text | 3.4 | **B** | 4 4 3 2 3 4 3 3 5 3 | TO_V |
| N03-025 | Dọn bếp 10 phút mỗi tối | reel | 2.4 | **D** | 4 3 2 2 2 2 2 2 2 3 | EDIT |
| N03-026 | 5 chìa khóa thực phẩm an toàn (WHO) | album | 3.7 | **B** | 5 4 3 3 3 4 3 3 4 5 | TO_V |
| N03-027 | Rã đông an toàn | text | 4.1 | **A** | 5 4 5 3 4 4 4 3 5 4 | TO_V |
| N03-028 | Nhiệt độ tủ lạnh | text | 3.9 | **A** | 5 4 4 3 3 5 3 3 5 4 | TO_V |
| N03-029 | Tách thớt thịt sống | reel | 3.4 | **B** | 4 4 3 3 3 4 3 3 3 4 | TO_V |
| N03-030 | Rửa tay trước khi nấu | text | 2.8 | **C** | 4 3 2 1 2 3 2 2 5 4 | TO_V |

## Ý tưởng hạng B/C/D: lý do yếu, góc mới, hook viết lại

| ID | Hạng | Vì sao chưa mạnh | Góc khai thác đề xuất | Hook viết lại | Format | Cần thêm nguồn |
|---|---|---|---|---|---|---|
| N03-001 | B | Mẫu "N câu hỏi" phổ biến; hook chung chung | Biến thành 1 câu hỏi quyết định: nhà bạn có chỗ đặt không, có dùng đủ 3 lần/tuần không | Trước khi mua nồi chiên, trả lời 1 câu: tuần này bạn sẽ dùng mấy lần? | giữ text | Không gắn sản phẩm; nguồn biên tập |
| N03-002 | B | Hook tốt nhưng 5 câu hỏi là danh sách chung | Chọn 1 câu hỏi người bán hay né nhất làm trung tâm, 4 câu còn lại là phụ | Câu hỏi người bán ngại trả lời nhất trước khi bạn bấm Mua ngay | giữ text | Cần xác nhận câu hỏi bằng điều khoản đổi trả của sàn |
| N03-003 | C | Hook lặp mẫu "N câu hỏi", ít nỗi đau thật | Gắn với lỗi cụ thể: dao nhanh cùn do cách mài/thớt, không do giá | Dao mới mua 2 tháng đã cùn: lỗi thường nằm ở cái thớt | đổi album | Cần nguồn về cách giữ lưỡi dao |
| N03-004 | B | Đã mạnh; thiếu cảnh so sánh trực quan | Ảnh đáy chảo + biểu tượng bếp từ; test nam châm là ý để kiểm chứng | Chảo ở nhà có dùng được trên bếp từ không? Thử bằng 1 cục nam châm | giữ album, thêm sơ đồ | Kiểm nguồn nhà sản xuất/ nhãn bếp |
| N03-005 | B | Số liệu dung tích dễ sai nếu không có nguồn | Bảng "mấy người ăn → khoảng mấy lít" kèm lưu ý quy ước của hãng | Nồi 1,8 lít nấu cho mấy người? Đọc nhãn thế nào cho đúng | giữ text -> album | Cần nguồn quy ước dung tích hãng |
| N03-006 | C | Thông số khô, hook là mô tả | Chuyển sang lỗi: máy "to công suất" vẫn xay không nhuyễn vì... | Công suất lớn chưa chắc xay mịn: đọc 3 chỉ số này trước | giữ album | Cần nguồn kỹ thuật |
| N03-007 | C | Nhãn hộp: nhiều khái niệm, ít hấp dẫn | Một ký hiệu mỗi bài (lò vi sóng, rửa chén) làm chuỗi | Biểu tượng này trên đáy hộp cho phép bỏ vào lò vi sóng không? | đổi album | Cần nguồn ký hiệu vật liệu |
| N03-008 | C | Hook là lời khuyên chung | Lỗi phổ biến làm hỏng khay chống dính | Chà khay nồi chiên bằng cái này là hỏng lớp chống dính | đổi text -> album before/after | Cần hướng dẫn nhà sản xuất |
| N03-009 | B | Hook bỏ lửng "nếu...", chưa rõ lợi ích | Nêu 3 thói quen làm chảo mau hỏng | 3 thói quen làm chảo chống dính hỏng trong vài tháng | giữ album | Cần nguồn vật liệu/ khuyến cáo hãng |
| N03-010 | D | Chủ đề nhỏ, trùng 003 | Gộp vào N03-003 thành 1 bài dao; bỏ bài riêng | — | bỏ/gộp | — |
| N03-011 | B | Chủ đề tranh luận, hấp dẫn; chưa có nguồn mở | Hai bên đều "tuỳ cách vệ sinh", dẫn nguồn an toàn thực phẩm | Thớt gỗ hay nhựa? Nguồn an toàn thực phẩm nói gì | giữ album | Cần nguồn USDA/FDA hoặc tương đương (chưa mở) |
| N03-012 | C | Cần cảnh thật; AI cartoon kém thuyết phục | Làm dạng checklist 5 vùng tủ lạnh | Tủ lạnh nhà bạn lộn xộn? Dọn theo 5 vùng này trong 15 phút | đổi album | — |
| N03-013 | C | Chung chung, gần như đọc hướng dẫn | Gộp với 008 thành "vệ sinh thiết bị đúng cách" | Cơm khét ở đáy nồi: nguyên nhân thường gặp | đổi text | Cần hướng dẫn hãng |
| N03-014 | B | Giá trị cao nhưng hơi khô | Ví dụ 1 nhãn thật (ẩn hãng) và đọc từng dòng | Nhãn máy có 4 ký hiệu: W, V, L, kg. Mỗi ký hiệu trả lời 1 câu hỏi | giữ album | Đơn vị SI, dễ kiểm |
| N03-015 | B | Hook mờ | Nêu 1 tình huống hỏng sau bảo hành | Máy hỏng đúng tháng thứ 13: 3 câu cần hỏi khi đọc phiếu bảo hành | giữ text | Cần điều khoản bảo hành mẫu |
| N03-016 | B | Mạnh; nguồn là thực hành, dễ bị coi lời khuyên chủ quan | Dựa dấu hiệu đánh giá ảo có nguồn (FTC/ nền tảng) | Đánh giá 5 sao toàn câu giống nhau? Cách nhận ra đánh giá ảo | giữ album | Cần nguồn chính sách/ nghiên cứu về review ảo |
| N03-017 | C | Hook hướng dẫn, không có tình huống | Kể lỗi: mua về không lọt hộc bếp | Mua nồi về mới biết không lọt hộc bếp: đo 3 số này trước | giữ text | — |
| N03-019 | B | Hay nhưng cần số minh họa giả định ghi rõ | Ví dụ tính 2 thiết bị cùng giá, khác điện | Hai nồi cùng giá, năm sau tiền điện khác nhau bao nhiêu? | giữ album | Công thức; giả định ghi rõ |
| N03-020 | C | Hook không có nỗi đau | Nhắm vào "tìm đồ mất 5 phút mỗi lần nấu" | Mỗi lần nấu mất 5 phút tìm cái muỗng? Chia ngăn theo 3 vùng | giữ album | — |
| N03-021 | C | Chung chung, kiến thức phổ biến | Nối vào chủ đề an toàn thực phẩm | Đồ trong tủ lạnh hết hạn mà bạn chưa biết: cách xếp để không quên | đổi text | Cần nguồn bảo quản |
| N03-022 | D | Nhỏ, ít khác biệt | Gộp vào 020 hoặc bỏ | — | bỏ/gộp | — |
| N03-024 | B | Cần số ngày bảo quản có nguồn | Chọn 3 món chuẩn bị cuối tuần, ghi hạn tối đa | Chuẩn bị đồ ăn cuối tuần: món nào để được mấy ngày? | đổi album | Cần nguồn USDA/ WHO về thời hạn |
| N03-025 | D | Cần cảnh thật; thói quen cũ | Bỏ hoặc gộp vào 012/020 | — | bỏ/gộp | — |
| N03-026 | B | Nguồn WHO mạnh; hook mô tả | Biến mỗi "chìa khóa" thành 1 hiểu lầm | 5 thói quen nấu ăn tưởng vô hại nhưng WHO khuyên đổi | giữ album | Cần mở bản WHO |
| N03-029 | B | Hay; reel cần cảnh | Dạng so sánh hai thớt (sơ đồ) | Cùng 1 con dao, 2 loại thực phẩm: lỗi nhiễm chéo thường gặp | đổi album | Cần nguồn USDA |
| N03-030 | C | Rất phổ biến, ít khác biệt | Chuyển sang quiz đúng/sai: bạn rửa tay bao nhiêu giây? | Bạn rửa tay trước khi nấu bao nhiêu giây? Đúng là 20 | đổi text quiz | Cần nguồn WHO/CDC |
| N05-003 | B | Hook nhàn nhạt; thông tin ưu nhược quen thuộc | Đặt câu hỏi lựa chọn cho người đọc: ngủ sấp có hợp mình không | Ngủ sấp thoải mái nhưng cổ phải trả giá: kiểm tra nhanh bạn có hợp không | giữ text quiz | Nguồn Sleep Foundation đã có |
| N05-006 | B | Hấp dẫn; cần nguồn bằng chứng | Nêu bằng chứng về độ cứng trung bình, không khẳng định "tốt nhất" | Đệm cứng hay mềm cho đau lưng? Bằng chứng nói gì | giữ album | Cần mở tổng quan nghiên cứu |
| N05-007 | D | Tư vấn vận động khi đau; rủi ro y tế | Loại khỏi lịch; chỉ làm khi có chuyên gia duyệt | — | bỏ | Cần chuyên gia |
| N05-008 | B | Hay; ranh giới y tế | Nêu theo nguồn, kèm "nếu đau kéo dài hãy hỏi bác sĩ" | Nằm ngửa mà vẫn mỏi lưng: thử kê gối ở đây trước | giữ text | Cần Sleep Foundation (đã có trang) |
| N05-009 | C | Thuật ngữ gối | Dạng so sánh hình gối thường vs gối rãnh | Gối có rãnh ở giữa có thật sự giữ cổ hơn gối thường? | đổi album | Cần nguồn gốc kỹ thuật |
| N05-010 | D | Quá nhỏ, ít nỗi đau | Gộp vào bài tư thế tay/vai tê | Sáng dậy tê tay một bên: tư thế tay có liên quan? | đổi gộp | Rủi ro y tế; cần nguồn |
| N05-012 | B | Hay; nên có tiêu chí kiểm tra | Phép thử gối: gấp đôi còn bật lại không (nếu có nguồn) | Gối của bạn bao lâu rồi? 3 dấu hiệu nên thay | giữ text -> album | Cần nguồn |
| N05-014 | C | Trùng 003/015; ưu-nhược là khuôn chung | Đổi sang "ai hợp, ai không" | Nằm ngửa tốt cho ai và không hợp với ai? | đổi quiz | Sleep Foundation đã có |
| N05-015 | C | Trùng 011; lợi-hại là khuôn chung | Gộp vào 011 hoặc đổi thành quiz | Ngủ nghiêng bên trái hay phải? Cùng tư thế, khác ảnh hưởng | đổi quiz | Đã có nguồn |
| N05-016 | B | Liên quan ngưng thở khi ngủ: rủi ro y tế | Chỉ dẫn nguồn, không gợi ý chẩn đoán | Ngáy to mỗi đêm: tư thế chưa phải câu trả lời duy nhất | đổi text | Cần chuyên gia |
| N05-017 | C | Trùng 001 (gối giữa hai đầu gối) | Gộp vào 001 hoặc thành phần phụ | — | bỏ/gộp | — |
| N05-018 | D | Mang thai: rủi ro y tế cao, đã loại | Giữ ngoài lịch tới khi có chuyên gia | — | bỏ | Cần chuyên gia |
| N05-019 | B | Mạnh; số nhiệt độ cần nguồn | Trích khoảng nhiệt độ từ nguồn, nói rõ "tham khảo" | Phòng ngủ nóng thì khó ngủ: mát đến mức nào là vừa? | giữ album | Cần Sleep Foundation (đã có trang chủ đề) |
| N05-020 | B | Hay nhưng nguồn chưa mở | Kèm 3 cách giảm ánh sáng không tốn tiền | Đèn ngủ nhỏ xíu cũng làm giấc ngủ nông hơn? | giữ text | Cần nguồn |
| N05-021 | C | Nội dung chung | Gộp vào checklist phòng ngủ | Tiếng ồn giữa đêm: 3 cách giảm không cần đổi phòng | đổi album | Cần nguồn |
| N05-022 | B | Quen thuộc | Đổi sang quiz hành vi: bạn làm việc trên giường không? | Bạn có làm việc trên giường? Não có thể "hiểu nhầm" giường là nơi làm việc | giữ text | Cần nguồn |
| N05-023 | B | Mạnh, save cao; cần tiêu chí có nguồn | Mỗi mục kèm lý do ngắn | 5 thứ kiểm tra phòng ngủ trong 2 phút trước khi mua gối mới | giữ album | Cần nguồn từng mục |
| N05-024 | C | Đổi thành so sánh kiểu gối | Chỉ nói gối ôm cho người nằm nghiêng tay tê | Nằm nghiêng bị tê tay: gối ôm có thể giúp? | đổi album | Cần nguồn |
| N05-025 | C | Lời khuyên ai cũng biết | Gắn với "thử 7 ngày" thành chuỗi | Thử cùng giờ ngủ trong 7 ngày: ghi lại điều gì thay đổi | đổi album series | Cần nguồn về giờ ngủ đều |
| N05-027 | B | Chủ đề bão hòa | Góc riêng: "30 phút trước ngủ" gợi ý thay thế | 30 phút trước khi ngủ: thay lướt điện thoại bằng gì? | giữ reel | Cần nguồn |
| N05-029 | B | Lời khuyên chung | Đổi sang quiz: ngủ trưa 20 hay 60 phút? | Ngủ trưa 20 hay 60 phút? Một khác biệt nhỏ ảnh hưởng đêm | giữ text | Cần nguồn |
| N10-002 | B | Hook chung; ví dụ chỉ có trong từ điển | Thêm 1 lỗi cụ thể người Việt hay mắc ("tell me" vs "say me") | Người Việt hay nói "say me"; nên nói gì? | giữ video | Cambridge đã có |
| N10-003 | B | Chủ đề bão hòa trên mạng | Góc người Việt: nhìn "a/the + từ" để chọn affect/effect | Affect hay effect? Một dấu hiệu nhìn từ trước nó | giữ album | Cần Cambridge |
| N10-004 | B | Bão hòa | Dạng quiz "1 dấu nháy làm đổi nghĩa" kèm 3 câu | Câu nào đúng: its hay it's? Thử 3 câu | đổi quiz | Cần Cambridge |
| N10-006 | B | Chung chung | So sánh theo tình huống họp/phim | Họp xong "nghe" mà không nghe được gì: hear hay listen? | giữ album | Cần Cambridge |
| N10-010 | B | Cần âm thanh tốt cho minimal pair | Dạng nghe-đoán nghe 2 từ | Nghe 2 từ này: bạn nghe được khác nhau không? ship / sheep | đổi video quiz | Cần âm thanh người thật hoặc TTS đã nghe |
| N10-011 | B | Ít nỗi đau | Gắn với câu thường gặp ở công sở | Nói "record" sai trọng âm: đồng nghiệp hiểu nhầm danh từ hay động từ? | giữ reel | Cần từ điển phát âm |
| N10-012 | B | Hay nhưng đọc chữ cái trực quan | Mini-quiz đoán chữ câm | Từ này có chữ không đọc: đoán thử | giữ album | Cần từ điển |
| N10-014 | B | Bão hòa trong blog tiếng Việt | Chỉ 1 tình huống: gửi sếp vs đồng nghiệp | Mở đầu email cho sếp khác đồng nghiệp ở 1 chỗ này | giữ album | Cần nguồn mẫu thư |
| N10-017 | B | Rời rạc | Gộp vào chuỗi "câu hay dùng trong họp" | Muốn dời cuộc họp mà không nghe bất lịch sự: 1 câu | giữ reel | — |
| N10-018 | C | Khuôn chung | Đổi thành before/after: cụt vs lịch sự | Trả lời email "OK." nghe cộc: sửa thành câu này | đổi album | — |
| N10-019 | B | Bão hòa | Dạng 1 câu hỏi quyết định | Since hay for? Trả lời 1 câu: có mốc thời gian hay khoảng thời gian? | giữ album | Cần Cambridge |
| N10-021 | B | Bão hòa | Quiz đếm được/không đếm được | Much hay many? Thử với 5 danh từ | đổi quiz | Cần Cambridge |
| N10-022 | C | Ít khác biệt, nhiều ngoại lệ | Gộp vào chuỗi lỗi ngữ pháp | Less hay fewer? Người bản xứ cũng nhầm | giữ reel | Cần nguồn |
| N10-023 | B | Bão hòa; khái niệm khó | Chỉ 1 dấu hiệu: có mốc thời gian quá khứ không | I have seen hay I saw? Một từ trong câu quyết định | giữ album | Cần nguồn ngữ pháp |
| N10-024 | B | Hay; thiếu nỗi đau mạnh | Mẹo nhóm động từ đi với V-ing | Nói "enjoy to read" nghe sai ở chỗ nào? | giữ text | Cần Cambridge |
| N10-028 | B | Chưa có bằng chứng ngắn gọn | Nêu cách làm 3 bước cụ thể | Shadowing 3 phút: làm theo đúng 3 bước này | đổi album | Cần nguồn học thuật |
| N10-029 | B | Chưa có nguồn | Nối với bài ôn tập (025) | Ghi 3 lỗi mỗi ngày: mẫu sổ lỗi sai dùng ngay | đổi album | Cần nguồn |
| N10-030 | B | Khuôn chung | Làm thành "lịch" có thể lưu | 15 phút mỗi ngày: chia thế nào để nhớ lâu | đổi album | Cần nguồn |
