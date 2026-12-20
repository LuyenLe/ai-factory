# Ma trận thử nghiệm 30 nội dung và lịch luân phiên 30 ngày

Tạo bởi `tools/plan_build.py` từ `intelligence/data/test_matrix.tsv` (ý tưởng lấy từ backlog 90 ý, không tạo mới). **Đề xuất, chưa có bài nào được duyệt hay đăng.** Hook là văn bản thử nghiệm: bài nào dùng tuyên bố cần nguồn phải kiểm nguồn trước khi đăng (gate `fact_checked`).

Hook chính của từng bài xoay A/B/C theo thứ tự và lệch pha giữa 3 ngách để mỗi loại hook xuất hiện đúng 10 lần (A=nỗi đau/tình huống, B=hiểu lầm/lỗi/tương phản, C=con số/thử thách/khoảng trống tò mò). Hai hook còn lại là phương án dự phòng cho CEO chọn hoặc đăng lại sau. **Hạn chế:** hook chính trộn với chủ đề và vị trí; 10 bài mỗi ngách chỉ sinh giả thuyết, không kết luận (xem `CONTENT_EXPERIMENT_FRAMEWORK.md`).

## Lịch (D1 = ngày CEO chọn; nhịp 1 bài/ngày là đề xuất)

| Ngày | Ngách | ID | Định dạng | Trụ | Hạng audit | Hook chính | Trạng thái nguồn |
|---|---|---|---|---|---|---|---|
| D1 | N03 | N03-002 | text | Chọn mua đồ bếp | B | C: 5 câu hỏi trước khi bấm Mua ngay. | DONE_FACT_CHECKED |
| D2 | N10 | N10-001 | album | Cặp từ dễ nhầm | A | A: Mượn hay cho mượn? Tiếng Việt chỉ có một chữ "mượn". | DONE_FACT_CHECKED |
| D3 | N05 | N05-001 | video | Đau lưng và tư thế ngủ | A | B: Một cái gối nhỏ giữa hai đầu gối: ai nên thử? | DONE_FACT_CHECKED |
| D4 | N03 | N03-004 | album | Chọn mua đồ bếp | B | A: Chảo ở nhà có dùng được trên bếp mới không? | TO_VERIFY |
| D5 | N10 | N10-002 | video | Cặp từ dễ nhầm | B | B: Người Việt hay nói "say me". Nên nói gì? | DONE_FACT_CHECKED |
| D6 | N05 | N05-002 | album | Đau cổ và gối | A | C: 3 điều kiểm tra gối trong 1 phút. | DONE_FACT_CHECKED |
| D7 | N03 | N03-018 | video | Đọc thông số và so sánh | A | B: Giá mua rẻ chưa hẳn rẻ: còn tiền điện. | TO_VERIFY |
| D8 | N10 | N10-007 | video | Phát âm cho người Việt | A | C: 3 cách đọc đuôi -s. Bạn biết mấy cách? | TO_VERIFY |
| D9 | N05 | N05-003 | text | Các tư thế ngủ | B | A: Bạn có hay ngủ sấp? | DONE_FACT_CHECKED |
| D10 | N03 | N03-027 | video | An toàn thực phẩm | A | C: 3 cách rã đông an toàn. | TO_VERIFY |
| D11 | N10 | N10-013 | text | Tiếng Anh công sở | A | A: Email của bạn nghe cộc? Có thể chỉ do một chữ. | TO_VERIFY |
| D12 | N05 | N05-019 | video | Phòng ngủ | B | B: Phòng ấm quá có thể làm giấc ngủ kém đi. | TO_VERIFY |
| D13 | N03 | N03-011 | album | Dùng đúng và vệ sinh | B | A: Thớt gỗ hay nhựa: nhà bạn đang dùng loại nào? | TO_VERIFY |
| D14 | N10 | N10-020 | video | Lỗi ngữ pháp thường gặp | A | B: An hour đúng nhưng "a hour" sai: vì sao? | TO_VERIFY |
| D15 | N05 | N05-004 | album | Đau lưng và tư thế ngủ | A | C: Đo 1 khoảng cách để chọn gối nằm nghiêng. | VERIFIED_PAGE |
| D16 | N03 | N03-023 | video | Tổ chức bếp | A | B: Đừng lên thực đơn mỗi ngày: làm một lần cho cả tuần. | EDITORIAL |
| D17 | N10 | N10-026 | video | Cách học hiệu quả | A | C: Che đáp án và tự hỏi: thử với 5 từ hôm nay. | TO_VERIFY |
| D18 | N05 | N05-026 | video | Thói quen ngủ | A | A: Ly cà phê chiều có thể liên quan đến đêm trằn trọc. | TO_VERIFY |
| D19 | N03 | N03-014 | album | Đọc thông số và so sánh | B | C: 4 ký hiệu, 4 câu hỏi. | TO_VERIFY |
| D20 | N10 | N10-009 | video | Phát âm cho người Việt | A | A: Đọc "think" thành "sink"? Lưỡi bạn đặt chưa đúng chỗ. | TO_VERIFY |
| D21 | N05 | N05-013 | video | Đau cổ và gối | A | B: Gối "ai cũng khen" chưa chắc hợp cổ bạn. | VERIFIED_PAGE |
| D22 | N03 | N03-009 | video | Dùng đúng và vệ sinh | B | A: Chảo chống dính mau hỏng? Có thể do 3 thói quen. | TO_VERIFY |
| D23 | N10 | N10-015 | video | Tiếng Anh công sở | A | B: Đừng viết "I can't finish on time" khi xin lùi hạn. | TO_VERIFY |
| D24 | N05 | N05-015 | video | Các tư thế ngủ | C | C: Nằm nghiêng: 3 điều nên biết trước khi chọn gối. | VERIFIED_PAGE |
| D25 | N03 | N03-028 | video | An toàn thực phẩm | A | B: Tủ lạnh "lạnh" chưa chắc đủ lạnh. | TO_VERIFY |
| D26 | N10 | N10-024 | album | Lỗi ngữ pháp thường gặp | B | C: Những động từ nào đi với V-ing? Bạn biết mấy? | TO_VERIFY |
| D27 | N05 | N05-023 | album | Phòng ngủ | B | A: Chưa biết cải thiện phòng ngủ từ đâu? | TO_VERIFY |
| D28 | N03 | N03-024 | video | Tổ chức bếp | B | C: 3 món chuẩn bị 30 phút cuối tuần. | TO_VERIFY |
| D29 | N10 | N10-025 | album | Cách học hiệu quả | A | A: Học xong là quên? Lịch ôn đơn giản. | TO_VERIFY |
| D30 | N05 | N05-028 | video | Thói quen ngủ | A | B: Tỉnh giữa đêm: 4 việc nên thử. | TO_VERIFY |

## Ma trận chi tiết: 3 phương án hook và giả thuyết

| ID | A (nỗi đau) | B (hiểu lầm/tương phản) | C (số/thử thách/tò mò) | Giả thuyết cần kiểm chứng | Biến đang xem xét |
|---|---|---|---|---|---|
| N03-002 | Trước khi bấm Mua ngay. | Câu hỏi người bán ngại trả lời nhất. | 5 câu hỏi trước khi bấm Mua ngay. | Bài hỏi-đáp thực dụng nhận lưu cao hơn bài giới thiệu sản phẩm (không dùng bài giới thiệu). | format |
| N03-004 | Chảo ở nhà có dùng được trên bếp mới không? | Chảo đẹp nhưng không hợp bếp: lãng phí. | Thử với một cục nam châm. | Album có hình so sánh trực quan được lưu cao nhất niche. | format (visual compare) |
| N03-018 | Nồi chiên tốn bao nhiêu tiền điện một lần? | Giá mua rẻ chưa hẳn rẻ: còn tiền điện. | Tính tiền điện trong 1 phút: kW x giờ x giá. | Công thức tính có số ví dụ (giả định) tạo lưu/chia sẻ cao hơn hầu hết các bài niche. | hook type (số cụ thể) |
| N03-027 | Rã đông thịt ngoài bàn qua đêm? | Đừng để thịt rã đông ngoài bàn cả đêm? | 3 cách rã đông an toàn. | Hook "mẹo gây tranh cãi" có bình luận cao hơn hook liệt kê (cần nguồn trước khi đăng). | hook type |
| N03-011 | Thớt gỗ hay nhựa: nhà bạn đang dùng loại nào? | Hai bên đều có lý: điều này mới quan trọng hơn chất liệu. | Thớt gỗ hay nhựa? Xem nguồn an toàn thực phẩm. | Chủ đề đối lập (A hay B) có bình luận cao hơn chủ đề đơn. | hook type |
| N03-023 | Tối nào cũng loay hoay nấu gì? | Đừng lên thực đơn mỗi ngày: làm một lần cho cả tuần. | Thực đơn 7 ngày trong 10 phút. | Nội dung lập kế hoạch (không phải sản phẩm) giữ người xem tốt như nội dung sản phẩm. | topic pillar |
| N03-014 | Nhìn nhãn máy mà không hiểu W, V, L? | Công suất lớn chưa chắc tốt hơn. | 4 ký hiệu, 4 câu hỏi. | Nội dung giải thích ký hiệu được lưu nhiều vì dùng lại khi mua. | topic pillar |
| N03-009 | Chảo chống dính mau hỏng? Có thể do 3 thói quen. | Đừng làm điều này với chảo chống dính. | 3 thói quen giữ chảo bền hơn. | Hook "đừng làm" tạo nhiều chia sẻ hơn hook liệt kê. | hook type |
| N03-028 | Đồ trong tủ lạnh nhanh hỏng? Kiểm tra nhiệt độ. | Tủ lạnh "lạnh" chưa chắc đủ lạnh. | Tủ lạnh nên để mấy độ? Xem khuyến nghị. | Chủ đề an toàn thực phẩm có hiệu quả ổn định hơn chủ đề mua sắm. | topic pillar |
| N03-024 | Đi làm về mệt mà vẫn muốn nấu? | Chuẩn bị cuối tuần: món nào để được bao lâu? | 3 món chuẩn bị 30 phút cuối tuần. | Ý được viết lại hook (hạng B) giữ người xem tương đương hạng A. | hook type; kiểm chứng audit |
| N10-001 | Mượn hay cho mượn? Tiếng Việt chỉ có một chữ "mượn". | Đừng nói "lend me" khi bạn muốn mượn đồ. | 1 cặp từ, 1 câu hỏi: ai là người đưa đồ đi? | Album có câu hỏi cuối bài được lưu nhiều hơn video cùng ngách (so ở cuối 10 bài). | format (album vs video, giữa các bài khác nhau) |
| N10-002 | Bạn có hay nhầm giữa say và tell? | Người Việt hay nói "say me". Nên nói gì? | Say hay tell? Nhìn xem có "người nghe" hay không. | Hook nêu lỗi của người Việt giữ 3 giây đầu tốt hơn hook câu hỏi chung. | hook type |
| N10-007 | Nói "books" mà người nghe chỉ nghe "book"? Do âm cuối. | Books và "dogs" cùng đuôi -s nhưng đọc khác nhau. | 3 cách đọc đuôi -s. Bạn biết mấy cách? | Nội dung phát âm có audio ví dụ tạo tỉ lệ xem hết cao hơn nội dung từ vựng (cần audio đúng). | topic pillar |
| N10-013 | Email của bạn nghe cộc? Có thể chỉ do một chữ. | Give me the report nghe như ra lệnh. | Câu nào lịch sự hơn: A hay B? | Bài quiz tạo nhiều bình luận hơn bài thông tin (so với album/video cùng niche). | format (quiz vs info) |
| N10-020 | A hay an? Đừng nhìn chữ, hãy nghe âm. | An hour đúng nhưng "a hour" sai: vì sao? | Thử nhanh: a university hay an university? | Hook có câu đố nhỏ giữ người xem tới cuối tốt hơn hook khẳng định. | hook type |
| N10-026 | Đọc lại 5 lần mà vẫn quên? Thử cách này. | Đọc lại không phải cách học tốt nhất. | Che đáp án và tự hỏi: thử với 5 từ hôm nay. | Nội dung "cách học" có tỉ lệ lưu cao hơn nội dung "cặp từ". | topic pillar |
| N10-009 | Đọc "think" thành "sink"? Lưỡi bạn đặt chưa đúng chỗ. | Âm th không phải "t" hay "d". | Thử đặt lưỡi giữa hai hàm răng và đọc "think". | Nội dung có hành động ngay (thử đặt lưỡi) tạo bình luận/chia sẻ nhiều hơn nội dung giải thích. | CTA/hành động |
| N10-015 | Ngại xin lùi deadline? Một câu tiếng Anh lịch sự. | Đừng viết "I can't finish on time" khi xin lùi hạn. | Xin lùi deadline bằng tiếng Anh: dùng được ngay. | Chủ đề công sở có tỉ lệ lưu cao hơn chủ đề ngữ pháp. | topic pillar |
| N10-024 | Nói "I enjoy to read"? Nghe sai ở chỗ nào? | Sau "enjoy" không phải "to". | Những động từ nào đi với V-ing? Bạn biết mấy? | Album ngữ pháp đạt lưu thấp hơn album cặp từ (kiểm nghi ngờ "ngữ pháp là chủ đề nặng"). | topic pillar |
| N10-025 | Học xong là quên? Lịch ôn đơn giản. | Đừng ôn lại ngay: hãy đợi 1 ngày. | Ôn lại sau 1 ngày, 1 tuần: lịch cho 5 từ. | Album dạng lịch có thể lưu có tỉ lệ lưu cao nhất trong 3 album của niche. | format (checklist/lịch) |
| N05-001 | Sáng nào thức dậy cũng thấy lưng dưới khó chịu? | Một cái gối nhỏ giữa hai đầu gối: ai nên thử? | Thử một thay đổi nhỏ khi ngủ trong 3 đêm. | Hook nêu nỗi đau cụ thể giữ 3 giây đầu cao hơn hook đề xuất. | hook type |
| N05-002 | Cổ hay mỏi khi ngủ dậy? Xem lại tư thế và gối. | Gối cao hơn không có nghĩa là thoải mái hơn. | 3 điều kiểm tra gối trong 1 phút. | Album có sơ đồ được lưu nhiều hơn video cùng chủ đề. | format |
| N05-003 | Bạn có hay ngủ sấp? | Ngủ sấp thoải mái nhưng cổ phải xoay suốt đêm. | Quiz 3 câu: ngủ sấp có hợp bạn? | Quiz tạo nhiều bình luận hơn bài ưu-nhược thông tin. | format (quiz vs info) |
| N05-019 | Phòng nóng khiến bạn trằn trọc? | Phòng ấm quá có thể làm giấc ngủ kém đi. | Phòng ngủ nên mát đến mức nào? Xem khoảng khuyến nghị. | Con số cụ thể (khoảng nhiệt độ có nguồn) tăng lưu so với lời khuyên định tính. | hook type (số cụ thể) |
| N05-004 | Nằm nghiêng mà cổ vẫn mỏi? Gối có thể chưa hợp. | Gối đắt chưa chắc đúng với bạn. | Đo 1 khoảng cách để chọn gối nằm nghiêng. | Nội dung chọn gối (gần quyết định mua) được lưu nhiều hơn nội dung tư thế. | topic pillar |
| N05-026 | Ly cà phê chiều có thể liên quan đến đêm trằn trọc. | Uống cà phê lúc mấy giờ là quá muộn? | Thử dời ly cà phê chiều sớm hơn một chút trong 1 tuần. | Chủ đề thói quen có nhiều chia sẻ hơn chủ đề tư thế. | topic pillar |
| N05-013 | Chọn gối theo cảm giác? Thử đo trước. | Gối "ai cũng khen" chưa chắc hợp cổ bạn. | Tự đo khoảng cách cổ-vai trong 30 giây. | Nội dung có hành động đo tại nhà (30 giây) có tỉ lệ xem hết cao nhất niche. | CTA/hành động |
| N05-015 | Nằm nghiêng bên nào? Mỗi bên khác một chút. | Nằm nghiêng không hẳn tốt cho mọi người. | Nằm nghiêng: 3 điều nên biết trước khi chọn gối. | Ý được viết lại hook (hạng C) vẫn đạt mức xem ngang ý hạng A trong niche. | hook type; kiểm chứng audit |
| N05-023 | Chưa biết cải thiện phòng ngủ từ đâu? | Trước khi mua gối mới, kiểm tra 5 thứ này. | 5 thứ kiểm tra phòng ngủ trong 2 phút. | Checklist có lưu/chia sẻ cao hơn album thông tin. | format (checklist) |
| N05-028 | Tỉnh giấc lúc 3 giờ sáng? Làm gì tiếp? | Tỉnh giữa đêm: 4 việc nên thử. | Đang tỉnh lúc 3 giờ sáng? Thử xem video này. | Tình huống ban đêm (relatable) có chia sẻ cao hơn nội dung giải thích. | hook type |
