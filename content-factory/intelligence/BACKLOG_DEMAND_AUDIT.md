# BACKLOG_DEMAND_AUDIT — Đối chiếu backlog 90 ý với bằng chứng nhu cầu (20/12/2026)

Liên kết: [Scorecard](CONTENT_OPPORTUNITY_SCORECARD.md) · [Audit chất lượng cũ](BACKLOG_QUALITY_AUDIT.md) · [Quyết định CEO](CEO_KEYWORD_DECISION_BRIEF.md)

Không sửa `content/backlog.csv`. Mỗi ý được gán vào cụm (bảng `intelligence/keyword/clusters.py`); khi một ý thuộc nhiều cụm lấy cụm có bằng chứng mạnh nhất.

## Định nghĩa (nới hay siết đều ghi rõ)
- **VALIDATED (định tính):** cụm bằng chứng A: ≥5 nguồn độc lập cùng viết về chủ đề, hoặc ≥3 nguồn cộng thêm câu hỏi/chủ đề cộng đồng. **Không phải số lượt tìm kiếm.**
- **PROMISING:** bằng chứng B (3–4 nguồn, chỉ phía cung).
- **WEAK:** bằng chứng C hoặc X. **Phần lớn là 'chưa tìm'** (đợt này chỉ chạy 16 truy vấn), không phải 'đã chứng minh không có nhu cầu'. Chỉ cụm X là đã tìm mà không thấy.
- **GAP:** cụm A/B không có ý nào trong backlog.

## Kết quả: VALIDATED 27 · PROMISING 22 · WEAK 41 (tổng 90)

| Ngách | Tên | VALIDATED | PROMISING | WEAK |
|---|---|---|---|---|
| N10 | Tiếng Anh cho người Việt | 7 | 6 | 17 |
| N05 | Giấc ngủ & tư thế (phi y tế) | 14 | 10 | 6 |
| N03 | Đồ bếp & gia dụng | 6 | 6 | 18 |

## Cụm GAP (có tín hiệu, backlog chưa khai thác)

| Mã | Cụm | Bằng chứng | Điểm | Ghi chú |
|---|---|---|---|---|
| N10-K05 | Bỏ âm cuối nói chung | B | 3.65 | Nghiên cứu: lỗi phụ âm cuối là một trong lỗi phổ biến nhất (đọc từ trích đoạn tìm kiếm) |
| N03-K04 | Nồi inox có dùng được bếp từ không | B | 3.6 | Các nguồn nói không hoàn toàn thống nhất → góc làm rõ |
| N05-K03 | Nằm ngửa hay nằm nghiêng: nguồn không thống nhất | B | 3.55 | Hellobacsi nói không phải ai đau lưng cũng nên nằm ngửa; Vinmec coi nằm ngửa phù hợp: bất đồng giữa nguồn là góc khác biệt |
| N10-K16 | Lỗi dịch từng chữ từ tiếng Việt | B | 3.45 | Ý tưởng sê-ri: gom các cặp theo chữ Việt gốc (mượn, nói, nghe, làm). Tín hiệu gián tiếp từ K01/K05 |
| N03-K10 | Rã đông: không cấp đông lại, sai lầm | B | 3.45 | Chưa có trong backlog. MÂU THUẪN NGUỒN: báo Việt nói không cấp đông lại; kết quả tìm kiếm từ trang chính phủ nước ngoài nói thịt rã đông tro |
| N10-K17 | Bắt lỗi trong một câu | B | 3.4 | Ví dụ sai/đúng lấy từ trang dạy học; dạng quiz hợp video |
| N03-K08 | Vệ sinh máy xay sinh tố | B | 3.3 | Chưa có trong backlog |
| N10-K09 | Luyện nghe ngắn | B | 3.2 | Tiêu đề kênh KISS English có luyện nghe, mẫu câu |
| N03-K05 | Đáy nồi phẳng, đường kính cho bếp từ | B | 3.0 | Con số 10–26 cm từ trang bán lẻ; chưa có nguồn nhà sản xuất |
| N10-K18 | IELTS speaking: lỗi phát âm | B | 2.8 | Lưu ý bản quyền: kênh Việt dạy IELTS từng bị gỡ vì khiếu nại bản quyền (VnExpress) |
| N10-K10 | Từ vựng theo chủ đề + phát âm | B | 2.75 | Kênh lớn (KISS ~649K người đăng ký theo trang thống kê bên thứ ba) đã làm nhiều |
| N03-K06 | Chọn mua nồi chiên theo nhu cầu (Tết, giá) | B | 2.5 | Hướng mua hàng của nhà bán lẻ; xung đột với 'không quảng cáo' |
| N03-K15 | Đồ gia dụng làm quà Tết | B | 2.3 | Hoàn toàn thương mại: không phù hợp (không affiliate, không quảng cáo) |

## Điều chỉnh ưu tiên đề xuất (không tự thực hiện)
- Đưa lên: ý thuộc cụm A/B có điểm cao và hợp video (xem bảng dưới).
- Giữ nhưng đổi góc: ý thuộc cụm bão hòa (đã có Điện Máy Xanh, FPT Shop, Vinmec...). Cần góc khác biệt, không làm lại bản chữ.
- Hạ ưu tiên/chờ dữ liệu: ý thuộc cụm X (make vs do, đứng dậy khỏi giường, tư thế tay) và các ý y tế (ngưng thở, thai kỳ).

## N10

| ID | Ý trong backlog | Phân loại | Cụm | Điểm cụm | Trạng thái sản xuất |
|---|---|---|---|---|---|
| N10-001 | borrow vs lend | VALIDATED | K01 Cặp từ dễ nhầm (say/tell, borrow/lend…) | 3.45 | fact_checked |
| N10-002 | say vs tell | VALIDATED | K01 Cặp từ dễ nhầm (say/tell, borrow/lend…) | 3.45 | fact_checked |
| N10-003 | affect vs effect | VALIDATED | K01 Cặp từ dễ nhầm (say/tell, borrow/lend…) | 3.45 | idea |
| N10-004 | its vs it's | VALIDATED | K01 Cặp từ dễ nhầm (say/tell, borrow/lend…) | 3.45 | idea |
| N10-005 | make vs do | WEAK | K02 make vs do | 2.65 | idea |
| N10-006 | hear vs listen | VALIDATED | K01 Cặp từ dễ nhầm (say/tell, borrow/lend…) | 3.45 | idea |
| N10-007 | Đuôi -s/-es đọc 3 cách | PROMISING | K03 Đuôi -s/-es | 3.2 | idea |
| N10-008 | Đuôi -ed đọc 3 cách | VALIDATED | K04 Đuôi -ed | 3.2 | idea |
| N10-009 | Âm th (/θ/ và /ð/) | PROMISING | K06 Phát âm cơ bản (IPA, th, ship/sheep, trọng âm) | 2.9 | idea |
| N10-010 | ship vs sheep | PROMISING | K06 Phát âm cơ bản (IPA, th, ship/sheep, trọng âm) | 2.9 | idea |
| N10-011 | Trọng âm: record danh từ vs động từ | PROMISING | K06 Phát âm cơ bản (IPA, th, ship/sheep, trọng âm) | 2.9 | idea |
| N10-012 | Chữ câm: knife, Wednesday | PROMISING | K06 Phát âm cơ bản (IPA, th, ship/sheep, trọng âm) | 2.9 | idea |
| N10-013 | Nhờ vả lịch sự: Could you... | WEAK | K12 Tiếng Anh công sở / email | 2.55 | idea |
| N10-014 | Mở email: I'm writing to... | WEAK | K12 Tiếng Anh công sở / email | 2.55 | idea |
| N10-015 | Xin lùi hạn chót lịch sự | WEAK | K12 Tiếng Anh công sở / email | 2.55 | idea |
| N10-016 | Từ chối lịch sự | WEAK | K12 Tiếng Anh công sở / email | 2.55 | idea |
| N10-017 | Đề xuất đổi lịch họp | WEAK | K12 Tiếng Anh công sở / email | 2.55 | idea |
| N10-018 | Cảm ơn và phản hồi email | WEAK | K12 Tiếng Anh công sở / email | 2.55 | idea |
| N10-019 | since vs for | WEAK | K13 Thì và mệnh đề (present perfect, since/for) | 2.05 | idea |
| N10-020 | a vs an | WEAK | K14 Mạo từ, lượng từ (a/an, much/many, less/fewer, enjoy+V-ing) | 2.15 | idea |
| N10-021 | much vs many | WEAK | K14 Mạo từ, lượng từ (a/an, much/many, less/fewer, enjoy+V-ing) | 2.15 | idea |
| N10-022 | less vs fewer | WEAK | K14 Mạo từ, lượng từ (a/an, much/many, less/fewer, enjoy+V-ing) | 2.15 | idea |
| N10-023 | Hiện tại hoàn thành vs quá khứ đơn | WEAK | K13 Thì và mệnh đề (present perfect, since/for) | 2.05 | idea |
| N10-024 | enjoy + V-ing | WEAK | K14 Mạo từ, lượng từ (a/an, much/many, less/fewer, enjoy+V-ing) | 2.15 | idea |
| N10-025 | Ôn lại sau 1 ngày, 1 tuần | WEAK | K15 Phương pháp học (ôn lặp, tự kiểm tra, sổ lỗi, 15 phút/ngày) | 2.35 | idea |
| N10-026 | Tự kiểm tra thay vì đọc lại | WEAK | K15 Phương pháp học (ôn lặp, tự kiểm tra, sổ lỗi, 15 phút/ngày) | 2.35 | idea |
| N10-027 | Học cụm từ, không học từ lẻ | WEAK | K11 Học cụm từ (collocation) | 2.6 | idea |
| N10-028 | Shadowing 3 phút mỗi ngày | PROMISING | K08 Shadowing / luyện nói | 3.2 | idea |
| N10-029 | Sổ lỗi sai | WEAK | K15 Phương pháp học (ôn lặp, tự kiểm tra, sổ lỗi, 15 phút/ngày) | 2.35 | idea |
| N10-030 | Kế hoạch 15 phút/ngày | VALIDATED | K07 Mất gốc: lộ trình học | 2.65 | idea |

## N05

| ID | Ý trong backlog | Phân loại | Cụm | Điểm cụm | Trạng thái sản xuất |
|---|---|---|---|---|---|
| N05-001 | Nằm nghiêng, gối giữa hai đầu gối | VALIDATED | K02 Đau lưng: nằm tư thế nào | 3.5 | fact_checked |
| N05-002 | Đau cổ: nằm ngửa và gối thấp/có rãnh | VALIDATED | K04 Gối cho đau cổ vai gáy | 3.5 | fact_checked |
| N05-003 | Ngủ sấp: ưu nhược | PROMISING | K05 Nằm sấp | 3.0 | fact_checked |
| N05-004 | Chọn gối cho người nằm nghiêng | VALIDATED | K04 Gối cho đau cổ vai gáy | 3.5 | idea |
| N05-005 | Nằm nghiêng bên trái hay phải | VALIDATED | K02 Đau lưng: nằm tư thế nào | 3.5 | idea |
| N05-006 | Đệm cứng hay mềm cho đau lưng | PROMISING | K06 Đệm/nệm cứng mềm | 3.05 | idea |
| N05-007 | Đứng dậy khỏi giường khi lưng đau | WEAK | K16 Đứng dậy khỏi giường khi đau lưng | 2.7 | idea |
| N05-008 | Kê gối dưới đầu gối khi nằm ngửa | VALIDATED | K02 Đau lưng: nằm tư thế nào | 3.5 | idea |
| N05-009 | Gối có rãnh (divot) là gì | VALIDATED | K04 Gối cho đau cổ vai gáy | 3.5 | idea |
| N05-010 | Tay đặt thế nào khi nằm ngửa | WEAK | K17 Đặt tay khi nằm ngửa | 1.9 | idea |
| N05-011 | Nằm nghiêng có hại cho cổ không | VALIDATED | K04 Gối cho đau cổ vai gáy | 3.5 | idea |
| N05-012 | Khi nào nên thay gối | VALIDATED | K04 Gối cho đau cổ vai gáy | 3.5 | idea |
| N05-013 | Đo khoảng cách cổ-vai để chọn gối | VALIDATED | K04 Gối cho đau cổ vai gáy | 3.5 | idea |
| N05-014 | Nằm ngửa: ưu và nhược | VALIDATED | K01 Tư thế ngủ đúng / tốt nhất | 3.0 | idea |
| N05-015 | Nằm nghiêng: ưu và nhược | VALIDATED | K01 Tư thế ngủ đúng / tốt nhất | 3.0 | idea |
| N05-016 | Tư thế ngủ và ngáy/ngưng thở khi ngủ | WEAK | K10 Ngáy, ngưng thở, thai kỳ | 2.35 | idea |
| N05-017 | Đau hông/đầu gối: gối giữa hai đầu gối | VALIDATED | K02 Đau lưng: nằm tư thế nào | 3.5 | idea |
| N05-018 | Ngủ khi mang thai (chỉ tham khảo) | WEAK | K10 Ngáy, ngưng thở, thai kỳ | 2.35 | idea |
| N05-019 | Nhiệt độ phòng ngủ | VALIDATED | K07 Điều hòa bao nhiêu độ khi ngủ | 3.65 | idea |
| N05-020 | Ánh sáng ban đêm | PROMISING | K11 Phòng ngủ: ánh sáng, tiếng ồn, giường chỉ để ngủ | 2.9 | idea |
| N05-021 | Tiếng ồn khi ngủ | PROMISING | K11 Phòng ngủ: ánh sáng, tiếng ồn, giường chỉ để ngủ | 2.9 | idea |
| N05-022 | Giường chỉ để ngủ | PROMISING | K11 Phòng ngủ: ánh sáng, tiếng ồn, giường chỉ để ngủ | 2.9 | idea |
| N05-023 | Checklist phòng ngủ 5 mục | PROMISING | K11 Phòng ngủ: ánh sáng, tiếng ồn, giường chỉ để ngủ | 2.9 | idea |
| N05-024 | Gối ôm cho người nằm nghiêng | PROMISING | K12 Gối ôm / gối giữa hai gối | 3.15 | idea |
| N05-025 | Giờ đi ngủ đều đặn | PROMISING | K09 Caffeine, màn hình, giờ ngủ | 2.8 | idea |
| N05-026 | Cà phê buổi chiều | PROMISING | K09 Caffeine, màn hình, giờ ngủ | 2.8 | idea |
| N05-027 | Màn hình trước khi ngủ | PROMISING | K09 Caffeine, màn hình, giờ ngủ | 2.8 | idea |
| N05-028 | Thức giữa đêm thì làm gì | VALIDATED | K08 Mất ngủ / làm sao ngủ ngon | 3.1 | idea |
| N05-029 | Ngủ trưa ngắn | WEAK | K13 Ngủ trưa | 2.15 | idea |
| N05-030 | Nhật ký giấc ngủ 7 ngày | WEAK | K15 Nhật ký giấc ngủ | 2.4 | idea |

## N03

| ID | Ý trong backlog | Phân loại | Cụm | Điểm cụm | Trạng thái sản xuất |
|---|---|---|---|---|---|
| N03-001 | Nồi chiên không dầu: 4 câu hỏi | VALIDATED | K02 Cách dùng nồi chiên & sai lầm thường gặp | 3.45 | fact_checked |
| N03-002 | Hỏi người bán 5 câu | WEAK | K19 Mua online: hỏi người bán, so bảo hành, đọc đánh giá | 2.6 | fact_checked |
| N03-003 | Chọn dao bếp | WEAK | K18 Dao, thớt | 2.3 | idea |
| N03-004 | Chọn chảo theo loại bếp | VALIDATED | K03 Bếp từ dùng nồi gì / thử nam châm | 3.6 | idea |
| N03-005 | Nồi cơm điện theo số người | WEAK | K16 Đọc thông số: nồi cơm, máy xay, nhãn | 2.75 | idea |
| N03-006 | Máy xay: công suất và dung tích | WEAK | K16 Đọc thông số: nồi cơm, máy xay, nhãn | 2.75 | idea |
| N03-007 | Hộp đựng thực phẩm | WEAK | K20 Hộp đựng, tổ chức bếp | 2.45 | idea |
| N03-008 | Vệ sinh khay nồi chiên | VALIDATED | K02 Cách dùng nồi chiên & sai lầm thường gặp | 3.45 | idea |
| N03-009 | Chảo chống dính: dùng và bảo quản | WEAK | K17 Chảo chống dính dùng bền | 2.65 | idea |
| N03-010 | Bảo quản dao | WEAK | K18 Dao, thớt | 2.3 | idea |
| N03-011 | Thớt gỗ và thớt nhựa | WEAK | K13 An toàn thực phẩm chung | 2.35 | idea |
| N03-012 | Dọn tủ lạnh 15 phút | WEAK | K12 Tủ lạnh: nhiệt độ, sắp xếp | 2.75 | idea |
| N03-013 | Bảo dưỡng nồi cơm điện | PROMISING | K07 Vệ sinh nồi cơm điện | 3.0 | idea |
| N03-014 | Đọc nhãn: W, V, L, kg | WEAK | K16 Đọc thông số: nồi cơm, máy xay, nhãn | 2.75 | idea |
| N03-015 | So sánh bảo hành | WEAK | K19 Mua online: hỏi người bán, so bảo hành, đọc đánh giá | 2.6 | idea |
| N03-016 | Đọc đánh giá sản phẩm | WEAK | K19 Mua online: hỏi người bán, so bảo hành, đọc đánh giá | 2.6 | idea |
| N03-017 | Đo bếp trước khi mua | WEAK | K19 Mua online: hỏi người bán, so bảo hành, đọc đánh giá | 2.6 | idea |
| N03-018 | Ước tính tiền điện = kW x giờ x giá | VALIDATED | K01 Nồi chiên không dầu có tốn điện không | 3.8 | idea |
| N03-019 | So sánh chi phí dùng 1 năm | VALIDATED | K11 Tiền điện thiết bị & tiết kiệm điện | 4.05 | idea |
| N03-020 | Sắp xếp ngăn kéo bếp | PROMISING | K14 Mẹo bếp tổng hợp | 2.75 | idea |
| N03-021 | Vào trước ra trước trong tủ lạnh | WEAK | K12 Tủ lạnh: nhiệt độ, sắp xếp | 2.75 | idea |
| N03-022 | Góc nấu: đồ hay dùng để gần tay | PROMISING | K14 Mẹo bếp tổng hợp | 2.75 | idea |
| N03-023 | Thực đơn tuần và danh sách đi chợ | PROMISING | K14 Mẹo bếp tổng hợp | 2.75 | idea |
| N03-024 | Chuẩn bị nguyên liệu cuối tuần | PROMISING | K14 Mẹo bếp tổng hợp | 2.75 | idea |
| N03-025 | Dọn bếp 10 phút mỗi tối | PROMISING | K14 Mẹo bếp tổng hợp | 2.75 | idea |
| N03-026 | 5 chìa khóa thực phẩm an toàn (WHO) | WEAK | K13 An toàn thực phẩm chung | 2.35 | idea |
| N03-027 | Rã đông an toàn | VALIDATED | K09 Rã đông thịt đúng cách | 3.8 | idea |
| N03-028 | Nhiệt độ tủ lạnh | WEAK | K12 Tủ lạnh: nhiệt độ, sắp xếp | 2.75 | idea |
| N03-029 | Tách thớt thịt sống | WEAK | K13 An toàn thực phẩm chung | 2.35 | idea |
| N03-030 | Rửa tay trước khi nấu | WEAK | K13 An toàn thực phẩm chung | 2.35 | idea |
