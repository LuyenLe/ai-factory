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
