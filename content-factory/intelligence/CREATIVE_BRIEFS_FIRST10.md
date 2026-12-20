# CREATIVE_BRIEFS_FIRST10 — 10 nội dung đề xuất thử nghiệm đầu tiên (để CEO xem xét)

Liên kết: [Ma trận 30 bài + lịch](TEST_MATRIX_AND_SCHEDULE.md) · [Hook](CONTENT_HOOK_LIBRARY.md) · [Framework đo lường](CONTENT_EXPERIMENT_FRAMEWORK.md) · [Báo cáo tổng](CONTENT_INTELLIGENCE_REPORT.md) · [Quyết định](CEO_DECISION_BRIEF.md)

**Chưa sản xuất thêm, chưa đăng, không có affiliate.** 10 bài = 3 N10 + 3 N05 + 4 N03 (không chia đều 10/3; ngách N03 nhận bài thứ 10 vì sáu bài đã làm xong thuộc N10 ×2, N05 ×3, N03 ×1; sau 30 ngày mỗi ngách đúng 10 bài, xem [lịch](TEST_MATRIX_AND_SCHEDULE.md)).
Sáu bài đã có bản dựng và qua kiểm tra tự động `qa_check.py` (`fact_checked`); bốn bài còn lại (N10-007, N03-004, N03-018, N03-027) **mới ở mức brief**, nguồn chỉ mới đọc đoạn trích chính thức (chưa mở toàn trang), cần `fact_checked` trước khi sản xuất. N03-001 (đã có bản nháp) **không** vào danh sách vì hạng B và gần dạng giới thiệu sản phẩm; dành dự phòng.

**Hook là văn bản thử nghiệm.** Mỗi bài có 3 phương án (A nỗi đau, B hiểu lầm/tương phản, C con số/thử thách); CEO chọn hoặc để bài theo "hook chính" xoay vòng.

## Quy tắc chung cho cả 10 bài
- Giọng Việt: do CEO chọn (V1–V9, hoặc biến thể T0–T6 của Trúc Ly); giọng Anh: do CEO chọn (E1–E4). Chưa chọn thì mặc định tạm Trúc Ly + ljspeech.
- Nhãn: mọi video ghi "giọng đọc tổng hợp" trong mô tả (CEO quyết, xem [nền tảng](PLATFORM_ADAPTATION_MATRIX.md)).
- Đăng: **chỉ CEO đăng**, chỉ sau `approved_by`; chuyển thể từng nền tảng theo [ma trận](PLATFORM_ADAPTATION_MATRIX.md), không đăng cùng một tệp ở cả ba nơi cùng ngày.

## Sáu bài đã có bản dựng

### N10-001 · Cặp từ dễ nhầm · album · hạng audit A (3.8) · trạng thái `fact_checked`
- **Audience:** Người Việt đi làm/ học tiếng Anh trình độ cơ bản đến trung cấp
- **Pain point:** Nhầm borrow và lend vì tiếng Việt chỉ có 'mượn / cho mượn'
- **Main insight:** Phân biệt hai động từ theo hướng của hành động; 1 mẹo nhớ, 2 câu tự kiểm tra, đáp án.
- **Hook (3 phương án, A/B/C):** A. Mượn hay cho mượn? Tiếng Việt chỉ có một chữ "mượn". · B. Đừng nói "lend me" khi bạn muốn mượn đồ. · C. 1 cặp từ, 1 câu hỏi: ai là người đưa đồ đi?  _(bản đang dùng trong bản dựng: "Bạn có hay nhầm borrow và lend?")_
- **Outline:** Bạn có hay nhầm borrow và lend? → BORROW = nhận mượn → LEND = cho mượn → Mẹo nhớ → Tự kiểm tra → Đáp án
- **Nội dung chính (bản hiện có, đã qua `qa_check.py`):**
  - Trang 1 — **Bạn có hay nhầm borrow và lend?**: Cả hai đều liên quan đến mượn/cho mượn, nhưng hướng khác nhau. / Vuốt để xem cách nhớ.
  - Trang 2 — **BORROW = nhận mượn**: Bạn lấy đồ của người khác dùng tạm. / Could I borrow your bike until next week? / (Tôi mượn xe đạp của bạn đến tuần sau được không?)
  - Trang 3 — **LEND = cho mượn**: Bạn đưa đồ của mình cho người khác dùng tạm. / Can you lend me a few dollars till payday? / (Bạn cho tôi mượn ít tiền đến ngày lĩnh lương được không?)
  - Trang 4 — **Mẹo nhớ**: Nhìn xem ai là người ĐƯA đồ. / Người đưa đồ dùng LEND. / Người nhận đồ dùng BORROW.
  - Trang 5 — **Tự kiểm tra**: Điền từ: Can you ___ me some money? / Điền từ: I need to ___ a book from the library. / Đáp án ở slide sau.
  - Trang 6 — **Đáp án**: 1) lend / 2) borrow / Lưu bài để ôn lại, và gửi cho người bạn hay nhầm hai từ này.
- **CTA:** Lưu bài và bình luận đáp án
- **Format:** album (kiểm: format (album vs video, giữa các bài khác nhau))
- **Visual direction:** Album 1080x1350, nền xanh đậm, chữ trắng, 1 ý mỗi slide, ví dụ tiếng Anh tách dòng riêng. _Nâng cấp đề xuất: xem [định dạng](CREATIVE_FORMAT_LIBRARY.md)._
- **Voice direction:** không có giọng (bản đọc caption là tùy chọn)
- **Success metrics:** chính: lưu+chia sẻ / reach; phụ: bình luận, theo dõi / reach; đọc theo ngưỡng giả định ở [framework](CONTENT_EXPERIMENT_FRAMEWORK.md) (reach ≥ 500; chưa có benchmark ngoài)
- **Sources / fact-check:** [Cambridge Dictionary - borrow](https://dictionary.cambridge.org/dictionary/english/borrow) (đã mở, kiểm 2026-12-20); [Cambridge Dictionary - lend](https://dictionary.cambridge.org/dictionary/english/lend) (đã mở, kiểm 2026-12-20)
- **Giả thuyết:** Album có câu hỏi cuối bài được lưu nhiều hơn video cùng ngách (so ở cuối 10 bài).

### N10-002 · Cặp từ dễ nhầm · video · hạng audit B (3.7) · trạng thái `fact_checked`
- **Audience:** Người Việt học tiếng Anh trình độ cơ bản đến trung cấp
- **Pain point:** Không biết khi nào dùng say, khi nào dùng tell
- **Main insight:** Hai ví dụ lấy từ từ điển, một mẹo nhớ có nêu giới hạn, một lời mời đặt câu.
- **Hook (3 phương án, A/B/C):** A. Bạn có hay nhầm giữa say và tell? · B. Người Việt hay nói "say me". Nên nói gì? · C. Say hay tell? Nhìn xem có "người nghe" hay không.  _(bản đang dùng trong bản dựng: "Bạn có hay nhầm giữa say và tell?")_
- **Outline:** Say hay Tell? → SAY → TELL → Mẹo nhớ → Thử ngay
- **Nội dung chính (bản hiện có, đã qua `qa_check.py`):**
  - Cảnh 1 — **Say hay Tell?**: Bạn có hay nhầm giữa [[say]] và [[tell]]?
  - Cảnh 2 — **SAY**: [[Say]] là nói ra lời. Ví dụ: [[She said goodbye to all her friends.]]
  - Cảnh 3 — **TELL**: [[Tell]] là nói cho ai đó biết thông tin hoặc hướng dẫn. Ví dụ: [[Can you tell me how to get to the bus station?]]
  - Cảnh 4 — **Mẹo nhớ**: Trong câu hỏi đường kia, [[tell]] đi liền với [[me]], người nghe. Hãy để ý có người nghe hay không. Đây là mẹo học, không phải quy tắc tuyệt đối.
  - Cảnh 5 — **Thử ngay**: Lưu video để ôn, và đặt một câu với [[tell]] ở phần bình luận.
- **CTA:** Lưu video và đặt một câu với tell trong bình luận
- **Format:** video (kiểm: hook type)
- **Visual direction:** Reels 1080x1920, nền xanh đậm, tiêu đề lớn + lời thoại làm phụ đề, không cần cảnh thật; giọng VieNeu song ngữ. _Nâng cấp đề xuất: xem [định dạng](CREATIVE_FORMAT_LIBRARY.md)._
- **Voice direction:** VieNeu tiếng Việt (giọng do CEO chọn; tạm Trúc Ly); đoạn tiếng Anh tách giọng Piper ljspeech (`--en-voice`); tốc độ vừa, ngắt rõ
- **Success metrics:** chính: thời gian xem TB / thời lượng; phụ: lưu+chia sẻ / reach, theo dõi / reach; đọc theo ngưỡng giả định ở [framework](CONTENT_EXPERIMENT_FRAMEWORK.md) (reach ≥ 500; chưa có benchmark ngoài)
- **Sources / fact-check:** [Cambridge Dictionary - say](https://dictionary.cambridge.org/dictionary/english/say) (đã mở, kiểm 2026-12-20); [Cambridge Dictionary - tell](https://dictionary.cambridge.org/dictionary/english/tell) (đã mở, kiểm 2026-12-20)
- **Giả thuyết:** Hook nêu lỗi của người Việt giữ 3 giây đầu tốt hơn hook câu hỏi chung.

### N05-001 · Đau lưng và tư thế ngủ · video · hạng audit A (4.1) · trạng thái `fact_checked`
- **Audience:** Người đi làm văn phòng, hay thấy lưng dưới khó chịu khi ngủ dậy
- **Pain point:** Sáng thức dậy lưng dưới khó chịu
- **Main insight:** Một mẹo có nguồn: nằm nghiêng, co nhẹ đầu gối, gối nhỏ giữa hai đầu gối; kèm giới hạn và lời khuyên hỏi chuyên gia.
- **Hook (3 phương án, A/B/C):** A. Sáng nào thức dậy cũng thấy lưng dưới khó chịu? · B. Một cái gối nhỏ giữa hai đầu gối: ai nên thử? · C. Thử một thay đổi nhỏ khi ngủ trong 3 đêm.  _(bản đang dùng trong bản dựng: "Sáng nào thức dậy cũng thấy lưng dưới khó chịu? Thử một thay đổi nhỏ khi ngủ.")_
- **Outline:** Tư thế ngủ và lưng dưới → Nằm nghiêng, co nhẹ đầu gối → Gối nhỏ giữa hai đầu gối → Tùy nguyên nhân → Lưu để thử tối nay
- **Nội dung chính (bản hiện có, đã qua `qa_check.py`):**
  - Cảnh 1 — **Tư thế ngủ và lưng dưới**: Sáng nào thức dậy cũng thấy lưng dưới khó chịu? Thử một thay đổi nhỏ khi ngủ.
  - Cảnh 2 — **Nằm nghiêng, co nhẹ đầu gối**: Theo Sleep Foundation, với đau lưng dưới, nằm nghiêng và co nhẹ đầu gối là tư thế tốt nhất.
  - Cảnh 3 — **Gối nhỏ giữa hai đầu gối**: Đặt một chiếc gối nhỏ giữa hai đầu gối có thể giúp giảm bớt áp lực lên thắt lưng.
  - Cảnh 4 — **Tùy nguyên nhân**: Tư thế phù hợp còn tùy vào nguyên nhân gây đau. Nếu đau kéo dài, hãy hỏi bác sĩ.
  - Cảnh 5 — **Lưu để thử tối nay**: Lưu video này để thử tối nay, và cho mình biết bạn thấy thế nào sau vài đêm.
- **CTA:** Lưu video và chia sẻ cảm nhận sau vài đêm
- **Format:** video (kiểm: hook type)
- **Visual direction:** Reels 1080x1920, nền navy, tiêu đề + lời thoại phụ đề, chân trang ghi nguồn; chưa có hình minh họa (cân nhắc sơ đồ tư thế vẽ đơn giản). _Nâng cấp đề xuất: xem [định dạng](CREATIVE_FORMAT_LIBRARY.md)._
- **Voice direction:** VieNeu tiếng Việt (giọng do CEO chọn; tạm Trúc Ly); tốc độ vừa, ngắt rõ
- **Success metrics:** chính: thời gian xem TB / thời lượng; phụ: lưu+chia sẻ / reach, theo dõi / reach; đọc theo ngưỡng giả định ở [framework](CONTENT_EXPERIMENT_FRAMEWORK.md) (reach ≥ 500; chưa có benchmark ngoài)
- **Sources / fact-check:** [Sleep Foundation - Best Sleeping Positions](https://www.sleepfoundation.org/sleep-topics/sleep-positions/) (đã mở, kiểm 2026-12-20)
- **Giả thuyết:** Hook nêu nỗi đau cụ thể giữ 3 giây đầu cao hơn hook đề xuất.

### N05-002 · Đau cổ và gối · album · hạng audit A (4.2) · trạng thái `fact_checked`
- **Audience:** Người hay mỏi cổ khi ngủ dậy
- **Pain point:** Cổ mỏi sau khi ngủ, không biết nên nằm tư thế nào và chọn gối ra sao
- **Main insight:** Tóm tắt khuyến nghị của Sleep Foundation cho đau cổ: nằm ngửa, gối thấp hoặc có rãnh; nằm nghiêng cần gối đỡ; gối không làm cổ nghiêng quá mức.
- **Hook (3 phương án, A/B/C):** A. Cổ hay mỏi khi ngủ dậy? Xem lại tư thế và gối. · B. Gối cao hơn không có nghĩa là thoải mái hơn. · C. 3 điều kiểm tra gối trong 1 phút.  _(bản đang dùng trong bản dựng: "Cổ hay mỏi khi ngủ dậy? Xem lại tư thế và gối.")_
- **Outline:** Cổ hay mỏi khi ngủ dậy? → 1. Nằm ngửa → 2. Gối khi nằm ngửa → 3. Nằm nghiêng → 4. Ở mọi tư thế → Lưu ý
- **Nội dung chính (bản hiện có, đã qua `qa_check.py`):**
  - Trang 1 — **Cổ hay mỏi khi ngủ dậy?**: Tư thế ngủ và chiếc gối có thể liên quan. / Vuốt xem 4 điểm có nguồn từ Sleep Foundation.
  - Trang 2 — **1. Nằm ngửa**: Với nhiều người, nằm ngửa là tư thế ngủ tốt nhất cho đau cổ. / Lý do nêu trong nguồn: giảm hoạt động quá mức của các cơ quanh cổ.
  - Trang 3 — **2. Gối khi nằm ngửa**: Dùng gối khá thấp, hoặc gối có rãnh giữ cổ ở vị trí trung tính.
  - Trang 4 — **3. Nằm nghiêng**: Nằm nghiêng cũng có thể giúp hạn chế đau cổ, miễn là có gối đỡ tốt.
  - Trang 5 — **4. Ở mọi tư thế**: Gối nên đỡ lấy cổ, không làm cổ bị nghiêng lên hoặc xuống quá mức.
  - Trang 6 — **Lưu ý**: Bài mang tính tham khảo, không thay lời khuyên y tế. / Đau kéo dài hoặc lan xuống tay: hãy hỏi bác sĩ. / Lưu bài để xem lại khi chọn gối.
- **CTA:** Lưu bài; bình luận bạn thường nằm tư thế nào
- **Format:** album (kiểm: format)
- **Visual direction:** Album 1080x1350, nền navy, mỗi slide một ý, số thứ tự lớn; cân nhắc sơ đồ minh họa tư thế sau. _Nâng cấp đề xuất: xem [định dạng](CREATIVE_FORMAT_LIBRARY.md)._
- **Voice direction:** không có giọng (bản đọc caption là tùy chọn)
- **Success metrics:** chính: lưu+chia sẻ / reach; phụ: bình luận, theo dõi / reach; đọc theo ngưỡng giả định ở [framework](CONTENT_EXPERIMENT_FRAMEWORK.md) (reach ≥ 500; chưa có benchmark ngoài)
- **Sources / fact-check:** [Sleep Foundation - Best Sleeping Positions](https://www.sleepfoundation.org/sleep-topics/sleep-positions/) (đã mở, kiểm 2026-12-20)
- **Giả thuyết:** Album có sơ đồ được lưu nhiều hơn video cùng chủ đề.

### N05-003 · Tư thế ngủ phổ biến · text · hạng audit B (3.7) · trạng thái `fact_checked`
- **Audience:** Người có thói quen ngủ sấp
- **Pain point:** Không biết ngủ sấp có vấn đề gì
- **Main insight:** Nêu điều nguồn nói về ngủ sấp (ít phổ biến nhất; có thể giảm ngáy nhưng có thể căng cổ và lưng dưới; nằm nghiêng hoặc ngửa được xem là có lợi hơn), kèm lưu ý.
- **Hook (3 phương án, A/B/C):** A. Bạn có hay ngủ sấp? · B. Ngủ sấp thoải mái nhưng cổ phải xoay suốt đêm. · C. Quiz 3 câu: ngủ sấp có hợp bạn?  _(bản đang dùng trong bản dựng: "Bạn có hay ngủ sấp?")_
- **Outline:** hook → thông tin theo nguồn → giới hạn/ lưu ý → câu hỏi mời bình luận
- **Nội dung chính (bản hiện có, đã qua `qa_check.py`):**
  > Bạn có hay ngủ sấp?
  > Theo Sleep Foundation, ngủ sấp là tư thế ít phổ biến nhất. Nó có thể giúp ngăn ngáy, nhưng có thể làm căng cổ và lưng dưới.
  > Cũng theo nguồn này, nằm nghiêng hoặc nằm ngửa được xem là có lợi hơn nằm sấp, vì dễ giữ cột sống được nâng đỡ và cân bằng.
  > Đây là thông tin tham khảo, không phải lời khuyên y tế. Nếu bạn hay đau cổ hoặc lưng khi ngủ dậy, hãy hỏi bác sĩ.
  > Bạn thường ngủ tư thế nào? Bình luận cho mình biết nhé.
  > Nguồn: Sleep Foundation, 'Best Sleeping Positions' (cập nhật 25/07/2025).
- **CTA:** Bình luận tư thế ngủ thường ngày
- **Format:** text (kiểm: format (quiz vs info))
- **Visual direction:** Facebook text post, có thể kèm 1 ảnh tiêu đề đơn giản (nền navy, chữ trắng). _Nâng cấp đề xuất: xem [định dạng](CREATIVE_FORMAT_LIBRARY.md)._
- **Voice direction:** không có giọng (bản đọc caption là tùy chọn)
- **Success metrics:** chính: bình luận và chia sẻ / reach; phụ: lưu, theo dõi / reach; đọc theo ngưỡng giả định ở [framework](CONTENT_EXPERIMENT_FRAMEWORK.md) (reach ≥ 500; chưa có benchmark ngoài)
- **Sources / fact-check:** [Sleep Foundation - Best Sleeping Positions](https://www.sleepfoundation.org/sleep-topics/sleep-positions/) (đã mở, kiểm 2026-12-20)
- **Giả thuyết:** Quiz tạo nhiều bình luận hơn bài ưu-nhược thông tin.

### N03-002 · Chọn mua đồ bếp · text · hạng audit B (3.6) · trạng thái `fact_checked`
- **Audience:** Người mua đồ bếp trên sàn thương mại điện tử
- **Pain point:** Không biết cần hỏi người bán gì trước khi đặt
- **Main insight:** Năm câu hỏi chung để hỏi người bán qua tin nhắn (chất liệu, kích thước đo cụ thể, phụ tùng thay thế, bảo hành, đổi trả).
- **Hook (3 phương án, A/B/C):** A. Trước khi bấm Mua ngay. · B. Câu hỏi người bán ngại trả lời nhất. · C. 5 câu hỏi trước khi bấm Mua ngay.  _(bản đang dùng trong bản dựng: "Trước khi bấm 'Mua ngay' đồ bếp: hỏi người bán 5 câu này.")_
- **Outline:** hook → thông tin theo nguồn → giới hạn/ lưu ý → câu hỏi mời bình luận
- **Nội dung chính (bản hiện có, đã qua `qa_check.py`):**
  > Trước khi bấm 'Mua ngay' đồ bếp, nhắn hỏi người bán 5 câu này:
  > 1. Chất liệu chính xác là gì (ghi trên bao bì hay chỉ quảng cáo)?
  > 2. Kích thước đo thực tế bao nhiêu (rộng x sâu x cao)?
  > 3. Nếu hỏng một bộ phận (nắp, khay, gioăng), có mua lẻ được không?
  > 4. Bảo hành bao lâu, đến đâu bảo hành?
  > 5. Đổi trả trong trường hợp nào?
  > Trả lời rõ ràng là một tín hiệu để cân nhắc, không phải bảo chứng chất lượng.
  > Lưu bài để dùng lần sau. Bạn thường hỏi người bán điều gì nữa?
- **CTA:** Lưu bài; bình luận câu hỏi bạn hay hỏi
- **Format:** text (kiểm: format)
- **Visual direction:** Text post kèm ảnh checklist 5 dòng. _Nâng cấp đề xuất: xem [định dạng](CREATIVE_FORMAT_LIBRARY.md)._
- **Voice direction:** không có giọng (bản đọc caption là tùy chọn)
- **Success metrics:** chính: bình luận và chia sẻ / reach; phụ: lưu, theo dõi / reach; đọc theo ngưỡng giả định ở [framework](CONTENT_EXPERIMENT_FRAMEWORK.md) (reach ≥ 500; chưa có benchmark ngoài)
- **Sources / fact-check:** Tiêu chí biên tập (ý kiến của kênh, không phải khẳng định thực tế)
- **Giả thuyết:** Bài hỏi-đáp thực dụng nhận lưu cao hơn bài giới thiệu sản phẩm (không dùng bài giới thiệu).

## Bốn bài mới ở mức brief (chưa có bản dựng, chưa `fact_checked`)

### N10-007 · Phát âm cho người Việt · video · hạng audit A (3,9) · `draft`
- **Audience:** người Việt học tiếng Anh trình độ cơ bản đến trung cấp.
- **Pain point:** nói bỏ âm cuối nên "books" nghe như "book" (nhầm số ít/ số nhiều).
- **Main insight:** đuôi -s có ba cách đọc, phụ thuộc âm đứng trước: /s/ (books), /z/ (dogs), /ɪz/ (buses).
- **Hook (A/B/C):** A. Nói "books" mà người nghe chỉ nghe "book"? Do âm cuối. · B. "Books" và "dogs" cùng đuôi -s nhưng đọc khác nhau. · C. 3 cách đọc đuôi -s. Bạn biết mấy cách?
- **Outline:** hook (3s) → ví dụ 1: books /s/ → ví dụ 2: dogs /z/ → ví dụ 3: buses /ɪz/ → quy tắc ngắn "âm trước vô thanh/ hữu thanh/ rít" → mời nói to ba từ.
- **Nội dung chính (nháp):** "Cùng đuôi -s nhưng đọc khác nhau. Sau âm không rung họng: /s/, như books. Sau âm rung họng: /z/, như dogs. Sau âm rít như bus: thêm một âm /ɪz/, buses. Hãy đọc to ba từ này."
- **CTA:** Nói to ba từ rồi bình luận một từ khác bạn nghĩ cùng nhóm. **Format:** video 25–30s (kiểm biến: nhóm chủ đề phát âm so với từ vựng).
- **Visual direction:** ba cảnh, mỗi cảnh một từ lớn, chữ -s tô màu; bản sau: hình miệng/ cổ họng đơn giản (chưa có).
- **Voice direction:** VieNeu tiếng Việt + **giọng Anh tách riêng** cho 3 từ ví dụ (Piper ljspeech). **Phải nghe thử**: chưa biết TTS Anh đọc /s/ /z/ /ɪz/ có phân biệt rõ không.
- **Sources / fact-check:** quy tắc ba cách đọc: đoạn trích chính thức khớp một phần ([British Council](https://learnenglish.britishcouncil.org/comment/200161), [Cambridge Grammar](https://dictionary.cambridge.org/grammar/british-grammar/possession-john-s-car-a-friend-of-mine), [EnglishClub](https://www.englishclub.com/pronunciation/minimal-pairs-s-z-final.php)); **không có một trang chính thức nêu cả ba**; cần mở từng từ trong từ điển Cambridge (phiên âm của books, dogs, buses) trước khi `fact_checked`.
- **Success metrics:** chính: giữ chân 3 giây / thời gian xem TB; phụ: lưu+chia sẻ / reach, bình luận.
- **Giả thuyết:** nội dung phát âm có audio ví dụ tạo tỉ lệ xem hết cao hơn nội dung từ vựng (cần audio đúng).

### N03-004 · Chọn mua đồ bếp · album · hạng audit B (3,6) · `draft`
- **Audience:** người nội trợ/ người mua đồ bếp online. **Pain point:** mua chảo/nồi về mới biết không dùng được trên bếp mới.
- **Main insight:** bếp từ cần đáy nồi có từ tính; kiểm nhanh bằng nam châm (hít chắc = có thể dùng), nhưng phải kiểm cả thành chảo và nhãn nhà sản xuất.
- **Hook (A/B/C):** A. Chảo ở nhà có dùng được trên bếp mới không? · B. Chảo đẹp nhưng không hợp bếp: lãng phí. · C. Thử với một cục nam châm.
- **Outline (6 trang):** hook → vì sao bếp từ kén nồi → thử nam châm (từng bước) → sai/ đúng → khi nam châm hít yếu → nhãn "dùng cho bếp từ" → tóm tắt.
- **Nội dung chính (nháp):** "Bếp từ chỉ làm nóng nồi có đáy nhiễm từ. Đưa nam châm vào đáy chảo: hít chắc thì có thể dùng. Hít yếu hoặc không hít: có thể không dùng được. Thử cả thành chảo. Xem thêm nhãn của nhà sản xuất."
- **CTA:** lưu để dùng khi đi mua. **Format:** album 6 trang (kiểm biến: album có hình so sánh trực quan; dùng mẫu `visual_lab/compare.png`).
- **Visual direction:** hai cột Sai/Đúng, hình nam châm và đáy chảo vẽ đơn giản. **Voice:** không. **Không nêu tên hãng, không gắn sản phẩm.**
- **Sources / fact-check:** mẹo nam châm xuất hiện ở nhiều nguồn tiêu dùng/ nhà sản xuất (đoạn trích: [Consumer Reports](https://www.consumerreports.org/home-garden/cookware/how-to-tell-if-a-pot-or-pan-is-induction-compatible-a3637108643/), [KitchenAid](https://producthelp.kitchenaid.com/FAQ/Induction_Compatible_Cookware:_How_to_Tell), [CHOICE](https://www.choice.com.au/home-and-living/kitchen/cookware/buying-guides/induction-cookware)); các đoạn trích nói cả thành chảo, đáy chỉ có một phần từ tính, không phải mọi inox đều nhiễm từ. **Cần mở trang gốc, trích nguyên văn, ghi ngày** trước `fact_checked`.
- **Success metrics:** chính: lưu+chia sẻ / reach; phụ: bình luận, theo dõi.
- **Giả thuyết:** album có hình so sánh trực quan được lưu cao nhất ngách.

### N03-018 · Đọc thông số và so sánh · video · hạng audit A (4,4) · `draft`
- **Audience:** người nội trợ/ người mua thiết bị điện. **Pain point:** không biết thiết bị tốn bao nhiêu tiền điện.
- **Main insight:** tiền điện của một lần dùng = công suất (kW) × số giờ × đơn giá (đồng/kWh).
- **Hook (A/B/C):** A. Nồi chiên tốn bao nhiêu tiền điện một lần? · B. Giá mua rẻ chưa hẳn rẻ: còn tiền điện. · C. Tính tiền điện trong 1 phút: kW × giờ × giá.
- **Outline:** hook → công thức 3 ô → ví dụ **giả định** → lưu ý (công suất trên nhãn là mức ghi, thực tế phụ thuộc cách dùng) → cách thay số của nhà bạn.
- **Nội dung chính (nháp):** "Công suất trên nhãn: ví dụ 1,5 kW. Dùng 20 phút, tức 1/3 giờ: 1,5 × 1/3 = 0,5 kWh. Nếu giá điện nhà bạn là 2.500 đồng một kWh, một lần dùng khoảng 1.250 đồng. **Đây là số giả định**: hãy thay bằng công suất trên nhãn và giá trên hóa đơn của bạn."
- **CTA:** lưu công thức; bình luận kết quả của bạn. **Format:** video 25–30s (kiểm biến: số cụ thể).
- **Visual direction:** sơ đồ công thức (`visual_lab/formula.png`), số ví dụ có nhãn "GIẢ ĐỊNH". **Voice:** VieNeu; đọc "kilô-oát", "kilô-oát giờ" (chuẩn hóa chữ viết tắt trước khi đọc, xem [benchmark](TTS_BENCHMARK_PROTOCOL.md)).
- **Sources / fact-check:** phép tính số học (kiểm bằng máy tính); **giá điện: không nêu như sự thật**, ví dụ ghi giả định. Nếu nêu bậc giá thật, cần nguồn chính thức (chưa tra).
- **Success metrics:** chính: lưu+chia sẻ / reach; phụ: thời gian xem TB / thời lượng.
- **Giả thuyết:** công thức có số ví dụ tạo lưu/chia sẻ cao hơn hầu hết bài niche (theo audit: hạng cao nhất của N03, chưa kiểm thật).

### N03-027 · An toàn thực phẩm · video · hạng audit A (4,1) · `draft`
- **Audience:** người nội trợ. **Pain point:** rã đông thịt ngoài bàn qua đêm.
- **Main insight:** ba cách rã đông an toàn: trong tủ lạnh, ngâm nước lạnh (kín túi), lò vi sóng; không để ngoài bàn.
- **Hook (A/B/C):** A. Rã đông thịt ngoài bàn qua đêm? · B. Đừng để thịt rã đông ngoài bàn cả đêm? · C. 3 cách rã đông an toàn.
- **Outline:** hook → vì sao ngoài bàn không an toàn (vùng nhiệt độ nguy hiểm) → 3 cách an toàn → lưu ý nấu ngay với cách nước/ vi sóng → tóm tắt.
- **Nội dung chính (nháp):** "Ba cách rã đông an toàn: trong tủ lạnh, ngâm nước lạnh kín túi và thay nước, hoặc dùng lò vi sóng rồi nấu ngay. Để ngoài bàn thì lớp ngoài có thể nằm ở vùng nhiệt độ vi khuẩn dễ phát triển trong khi giữa vẫn đông." (số 40–140 °F → đổi sang độ C và nêu nguồn sau khi mở trang)
- **CTA:** chia sẻ cho người hay để thịt ngoài bàn. **Format:** video 25–30s (kiểm biến: hook gây tranh cãi vs liệt kê).
- **Visual direction:** ba biểu tượng (tủ lạnh, chậu nước, lò vi sóng) + dấu ✗ cho ngoài bàn; không hình thức ăn "kết quả giả". **Voice:** VieNeu.
- **Sources / fact-check:** USDA FSIS "The Big Thaw — Safe Defrosting Methods" ([trang](https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/big-thaw-safe-defrosting-methods)): đoạn trích kết quả tìm kiếm nêu ba cách an toàn, và vùng 40–140 °F; **cần mở trang gốc, trích nguyên văn, đổi đơn vị sang độ C có nguồn** trước `fact_checked`. Ghi: nguồn Mỹ, người xem Việt (dùng làm khuyến nghị an toàn thực phẩm chung; nếu có nguồn Việt Nam tốt hơn thì ưu tiên, chưa tra).
- **Success metrics:** chính: bình luận + chia sẻ / reach; phụ: giữ chân 3 giây.
- **Giả thuyết:** hook "mẹo gây tranh cãi" có bình luận cao hơn hook liệt kê (cần nguồn trước khi đăng).
