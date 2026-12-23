# Hồ sơ review 8 bài nháp (kiểm ngày 23/12/2026)

Không bài nào được đổi trạng thái, dựng lại hay đăng. Kèm: `VOICE_OPTIONS.md`, `CEO_DECISIONS.md`.

## Bảng tóm tắt

| Bài | Dạng | Khẳng định kiểm được | Vấn đề chính | Tài sản hiện hành | Đề nghị |
|---|---|---|---|---|---|
| N10-001 borrow/lend | album | 0 (nguồn Cambridge trả 403) | Tiêu đề slide 2 bị cắt chữ; nguồn chưa kiểm lại | `assets/N10-001/public/` | **Sửa trước** |
| N10-002 say/tell | video | 0 (nguồn Cambridge trả 403) | Mẹo "có người nghe" dễ gây hiểu sai; nguồn chưa kiểm lại; chưa ai nghe bản public | `assets/N10-002/public/` | **Sửa trước** |
| N05-001 lưng dưới | video | 3/3 câu dẫn nguồn | Thiếu dòng "không thay lời khuyên y tế"; chưa ai nghe bản public | `assets/N05-001/public/` | **Sửa nhẹ trước** |
| N05-002 đau cổ | album | 5/5 | Khuyên nằm ngửa mà không nhắc người ngáy/ngưng thở | `assets/N05-002/public/` | **Sửa nhẹ trước** |
| N05-003 ngủ sấp | chữ | 4/4 (gồm ngày cập nhật) | Không thấy lỗi | chỉ có chữ trong JSON | **Duyệt được** |
| N03-001 4 câu hỏi | chữ | không có khẳng định cần nguồn | "4 thông số" nên là "4 thông tin"; chưa làm ảnh | chỉ có chữ trong JSON | **Duyệt chữ được** |
| N03-002 5 câu hỏi | chữ | không có khẳng định cần nguồn (ý kiến biên tập) | chưa làm ảnh | chỉ có chữ trong JSON | **Duyệt chữ được** |
| N03-004 chảo bếp từ | album | 6/6 theo CHOICE/KitchenAid; Consumer Reports chưa kiểm được (403) | Tiêu đề slide 2 bị cắt chữ; tên nguồn ở chân mọi slide bị cụt | `assets/N03-004/public/` | **Sửa trước** |

`tools/qa_check.py --for-approval`: 8/8 PASS. Công cụ này chỉ kiểm cấu trúc, không kiểm đúng sai hay hình bị cắt.

N03-001 không nằm trong danh sách bài đủ điều kiện review ở `intelligence/CEO_DECISION_PACKAGE.md` mục 3 (7 bài), không ghi lý do.

## Lỗi chung của công cụ dựng ảnh (`tools/common.py`)
- Chỉ kiểm tràn theo chiều dọc. Tiêu đề rộng quá vẫn PASS: đo được "Bước 1: Đưa nam châm" và "BORROW = nhận mượn" vượt mép phải ảnh 1080 px khoảng 8-10 px.
- Chân trang chỉ giữ 3 dòng và cắt phần còn lại không báo lỗi.
- Khi sửa, dựng ra thư mục mới, không ghi đè.

## Bổ sung: bản dựng ứng viên đã sửa lỗi cắt chữ (23/12)
`tools/common.py` nay xuống dòng tiêu đề theo độ rộng thật, không cắt chân trang, và báo tràn ngang. Ảnh ứng viên (cùng nội dung, chỉ đổi dàn trang): `candidates/N10-001/`, `candidates/N03-004/`. Tài sản cũ giữ nguyên. Các dòng "bị cắt" ở trên nói về bản cũ trong `assets/`. Nguồn Cambridge và Consumer Reports vẫn chưa kiểm được, nên hai bài này chưa duyệt được dù ảnh đã đúng.

## Cách kiểm
- Mở lại nguồn bằng công cụ tải trang ngày 23/12. Câu trích là câu công cụ trả về (công cụ đọc trang qua một mô hình tóm tắt), CEO nên bấm mở ít nhất một nguồn để đối chiếu.
- Không truy cập 5 tên miền đang chờ cấp quyền.
- Xem toàn bộ ảnh; video lấy khung mỗi 0,5 giây. **Không nghe được âm thanh**; chỉ đo âm lượng 2 video public (trung bình khoảng -19 dB, tức là có tiếng).

## Chi tiết từng bài

### N10-001 (borrow / lend)
**Nguồn:** `dictionary.cambridge.org` (borrow, lend) trả HTTP 403: **chưa kiểm được**. Không thử đường khác tới trang đó. Định nghĩa, 2 câu ví dụ, 2 đáp án chỉ dựa vào lần kiểm cũ ghi 20/12. Nguồn thay thế (Oxford Learner's) không mở được từ phiên này.

**Ngôn ngữ (nhận xét của Claude, chưa có nguồn):** đáp án lend/borrow đúng ngữ pháp; bản dịch ổn. Mẹo "ai đưa đồ dùng LEND" rõ hơn nếu nói "người làm chủ ngữ đưa đồ thì dùng lend". CTA "bình luận đáp án" yếu vì đáp án ở ngay slide sau.

**Hình:** slide 2 chữ "mượn" bị cắt ở mép phải (cả bản public và nội bộ). Các slide khác đọc được. Bản public không có nhãn nội bộ, chữ khớp JSON.

### N10-002 (say / tell)
**Nguồn:** Cambridge say, tell trả 403: **chưa kiểm được**.

**Nội dung (nhận xét của Claude):** mẹo "hãy để ý có người nghe hay không" có thể làm người học viết "say me", vì câu với say vẫn có người nghe ("say hello to me"). Đề nghị: "tell + người (tell me); muốn nêu người nghe với say thì thêm to (say to me)". Câu sửa này cần kiểm nguồn trước khi dùng. Lưu ý "Đây là mẹo học, không phải quy tắc tuyệt đối" đã có.

**Hình/tiếng:** 5 cảnh không cắt chữ, khớp JSON (dấu `[[ ]]` đã bỏ), bản public không nhãn nội bộ. Bản public được sinh giọng lại, khác bản nội bộ (26,97 s so với 27,36 s), nên phải nghe đúng tệp public. Cần nghe kỹ chỗ ghép giọng Việt và Anh.

### N05-001 (lưng dưới)
| Khẳng định | Câu nguồn (Sleep Foundation, "Updated July 25, 2025") | Kết quả |
|---|---|---|
| Nằm nghiêng, co nhẹ gối là tốt nhất | "The best sleeping position for lower back pain is on your side with your knees slightly bent." | Đúng |
| Gối nhỏ giữa hai gối giảm áp lực | "Putting a small pillow between your knees may take additional strain off of your lower back." | Đúng |
| Tư thế tùy nguyên nhân | "the ideal sleep position can depend on the underlying problem" | Có, nhưng câu này nằm ở mục đau hông/gối, không phải lưng dưới. Video không gán cho nguồn nên chấp nhận được |

**An toàn:** có "đau kéo dài hãy hỏi bác sĩ" nhưng không có "tham khảo, không thay lời khuyên y tế" như N05-002/003.

**Hình:** 5 cảnh không cắt chữ, khớp JSON, không nhãn nội bộ. Chữ "nhất." rớt một mình một dòng (thẩm mỹ).

### N05-002 (đau cổ)
| Khẳng định | Câu nguồn (cùng trang) | Kết quả |
|---|---|---|
| Nhiều người: nằm ngửa tốt nhất cho đau cổ | "For many people, back sleeping is the best sleep position for neck pain" | Đúng |
| Vì giảm hoạt động quá mức của cơ cổ | "reduces overactivity of the muscles around your neck" | Đúng |
| Gối thấp hoặc có rãnh | "Use a relatively low-loft pillow or a pillow with a divot that holds your neck in a neutral position." | Đúng |
| Nằm nghiêng cũng giúp nếu gối đỡ tốt | "Sleeping on your side can also help limit neck pain, as long as you have a supportive pillow." | Đúng |
| Gối không làm cổ nghiêng quá mức | "make sure your pillow cradles your neck without an exaggerated angle tilting up or down" | Đúng |

"Đau lan xuống tay: hỏi bác sĩ" là lời nhắc biên tập, không có trích nguồn.

**An toàn:** cùng trang viết "Back sleeping is the worst sleeping position for people with snoring and sleep apnea". Đề nghị thêm một dòng ở slide Lưu ý: "Người hay ngáy hoặc ngưng thở khi ngủ không nên tự đổi sang nằm ngửa; hãy hỏi bác sĩ."

**Hình:** không cắt chữ, khớp JSON, không nhãn nội bộ. Vài chữ rớt lẻ ("cổ.", "tính.").

### N05-003 (ngủ sấp)
| Khẳng định | Câu nguồn | Kết quả |
|---|---|---|
| Ngủ sấp ít phổ biến nhất | "Stomach sleeping is the least common position." | Đúng |
| Có thể ngăn ngáy, có thể căng cổ và lưng dưới | "It may help prevent snoring, but can strain your neck and lower back." | Đúng |
| Nghiêng/ngửa có lợi hơn | "sleeping on the side or back is considered more beneficial than sleeping on the stomach" | Đúng |
| Dễ giữ cột sống được nâng đỡ, cân bằng | "it's easier to keep your spine supported and balanced" | Đúng |
| Cập nhật 25/07/2025 | "Updated July 25, 2025" | Đúng |

Có dòng lưu ý y tế. Chưa có ảnh (JSON ghi "có thể kèm").

### N03-001 và N03-002 (câu hỏi mua đồ bếp)
Chỉ là câu hỏi và lời khuyên biên tập, không nêu số liệu, giá hay hiệu quả. Không có lỗi an toàn. N03-002 đã ghi "không phải bảo chứng chất lượng". Cả hai chưa có ảnh checklist như `visual_direction` mô tả.

### N03-004 (chảo và bếp từ)
| Khẳng định | Câu nguồn | Kết quả |
|---|---|---|
| Nam châm dính chắc: nhiều khả năng dùng được | CHOICE (cập nhật 11/12/2025): "If the magnet sticks well, you're good to go." | Đúng |
| Dính suốt đáy, tốt nhất cả thành | CHOICE: "the magnet should stick along the whole base of the cookware and ideally the sides as well" | Đúng |
| Không dính: có thể không dùng được | CHOICE: "If not, you'll have to invest in some new cookware." | Đúng |
| Một số chảo chỉ một phần đáy có từ tính | KitchenAid: "Some pots and pans have only a part of the bottom in a ferromagnetic material" | Đúng |
| Một số chảo chống dính nhôm không dùng được | CHOICE: "aluminium alone is incompatible with induction" | Có cơ sở; câu của Consumer Reports chưa kiểm được (403) |
| Tìm ký hiệu bếp từ | CHOICE: "look for the induction-compatible symbol or try the magnet test" | Đúng (chi tiết "trên đáy hoặc nhãn" không có trong câu trích) |

**An toàn:** KitchenAid có cảnh báo "People with a pacemaker or similar medical device should use care." Bài chưa nhắc (CEO quyết).

**Hình:** slide 2 chữ "châm" bị cắt ở mép phải. Chân trang cả 6 slide cụt ở "KitchenAid - Induction Compatible" (mất "Cookware: How to Tell"); bản nội bộ mất cả tên KitchenAid. Nên rút gọn thành "Nguồn: CHOICE, Consumer Reports, KitchenAid". Nếu không mở được Consumer Reports, cân nhắc bỏ nguồn này.

## Trạng thái mọi tệp tài sản

| Tệp | Trạng thái |
|---|---|
| `assets/N03-004/public/slide1-6.png` | Hiện hành, cần sửa |
| `assets/N03-004/slide1-6.png` | Bản nội bộ có nhãn "fact_checked - chờ CEO duyệt", **không đăng** |
| `assets/N05-001/public/N05-001.mp4` + `render_log.json` | Hiện hành |
| `assets/N05-001/N05-001.mp4` + `render_log.json` | Bản nội bộ có nhãn, không đăng |
| `assets/N05-002/public/slide1-6.png` | Hiện hành |
| `assets/N05-002/slide1-6.png` | Bản nội bộ, không đăng |
| `assets/N10-001/public/slide1-6.png` | Hiện hành, cần sửa |
| `assets/N10-001/slide1-6.png` | Bản nội bộ, không đăng |
| `assets/N10-002/public/N10-002.mp4` + `render_log.json` | Hiện hành, cần sửa |
| `assets/N10-002/N10-002.mp4` + `render_log.json` | Bản nội bộ, không đăng |
| `batch1/N10-001/` (6 ảnh, `caption.md`) | Đã bị thay thế; slide 1 cắt chữ; ví dụ khác JSON |
| `batch1/N05-001/` (mp4, `post.md`, `scenes.txt`, `build.py`) | Đã bị thay thế; còn câu dẫn "chuyên gia vật lý trị liệu" chưa kiểm, **không đăng** |
| `batch1/N03-001/post.md` | Đã bị thay thế bởi `content/N03-001.json` |
| `intelligence/visual_lab/*.png` | Mẫu bố cục, không phải tài sản của bài |

## Trang không mở được trong phiên này
- HTTP 403: `dictionary.cambridge.org` (4 trang), `www.consumerreports.org` (1 trang).
- Không phân giải được tên miền (ngoài danh sách mạng của phiên, không phải nguồn của bài): `www.oxfordlearnersdictionaries.com`, `keithito.com`, `creativecommons.org`.
