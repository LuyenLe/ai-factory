# Kho tri thức Content Factory (cập nhật khi có dữ liệu)

## Bài học từ sản xuất Batch 1 (20/12/2026) — không phải dữ liệu khán giả
| Loại | Nội dung | Bằng chứng |
|---|---|---|
| Đã xác nhận | VieNeu v3 Turbo đọc đúng số, ngày, viết tắt (Wi-Fi, USB, AI) trong 8 câu thử; Piper đọc sai viết tắt | WER ASR 0,057 (VieNeu) vs 0,128 (Piper) với Whisper medium; `tts/asr_*.json` |
| Đã xác nhận | Trích nguyên văn từ trang gốc bắt lỗi diễn giải | Câu "không có tư thế hoàn hảo cho mọi người" không có trên trang Sleep Foundation, đã bỏ |
| Đã xác nhận | Kiểm tự động không bắt được bố cục xấu | Chân trang bị cắt, nội dung dồn lên trên chỉ lộ khi xem hình |
| Chưa kết luận | TTS đọc từ tiếng Anh đứng một mình giữa câu Việt | ASR ghi "tell" thành "theo"; cần nghe |
| Chưa kết luận | Hook dạng câu hỏi có hiệu quả hay không | Chưa đăng |
## Quy tắc rút ra
1. Chỉ ghi `verified` khi đã mở trang gốc. 2. Xem một khung hình mỗi bài trước khi đưa duyệt. 3. Chuẩn hóa văn bản trước khi đưa cho engine TTS yếu (số, ngày, viết tắt). 4. Đa dạng khuôn bài để tránh bị coi là nội dung lặp.

## Bổ sung 20/12/2026 (phòng thí nghiệm sức hút)
| Trạng thái | Bài học | Chi tiết |
|---|---|---|
| Đã xác nhận | Giọng Piper Lessac chỉ cho nghiên cứu | Thẻ mô hình loại trừ thương mại → dùng ljspeech (phạm vi công cộng) |
| Đã xác nhận | VieNeu không tất định giữa các lần chạy | Cùng giọng, cùng câu: WER 0,083 rồi 0,0; chênh nhỏ là nhiễu |
| Đã xác nhận | Tách giọng Việt/Anh khắc phục việc đọc "say/tell" theo âm Việt | CEO chọn phương án này |
| Đã xác nhận | Số liệu bảng phải lấy từ kết quả đo, không điền ước chừng | Đã bắt được một bảng điền sai |
| Đã xác nhận | Độ khác biệt là tiêu chí yếu nhất cả ba ngách | Audit 90 ý: 2,47–2,87 trên 5 |
| Chưa kết luận | Tiếng Anh do TTS đọc có đúng không | ASR không đo được, cần người nghe |
