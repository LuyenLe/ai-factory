# 06 — Đánh giá Batch 1 (N03, N05, N10) — 20/12/2026

Batch 1 được giữ làm bộ kiểm thử năng lực Content Factory. **Chưa xuất bản, chưa gắn affiliate.** Mức đánh giá là JUDGEMENT của Claude, kèm bằng chứng đã đo. Phiên bản hiện hành của 7 nội dung nằm ở `content/*.json` và `assets/`; thư mục `batch1/` là bản nháp lịch sử (giữ nguyên, không xóa).

## Bảng đánh giá
| Tiêu chí | Kết quả | Bằng chứng / giới hạn |
|---|---|---|
| Nghiên cứu và xác minh nguồn | **Đạt có điều kiện** | N05: mở trang gốc Sleep Foundation (cập nhật 25/07/2025), trích nguyên văn 6 câu, khớp lời thoại. Một câu tôi từng dùng ("không có tư thế hoàn hảo cho mọi người") không tìm thấy trên trang nên **đã bỏ** và thay bằng câu của chính nguồn. N10: đối chiếu Cambridge Dictionary cho borrow, lend, say, tell. N03: không có khẳng định thực tế; chỉ là tiêu chí biên tập, ghi rõ `editorial`. Điều khoản Shopee: **chưa đọc được** |
| Nội dung và hook | **Đạt có điều kiện** | Hook dạng câu hỏi, chưa thử nghiệm, chưa biết hook nào hiệu quả. Rủi ro: 7 bài dùng chung khuôn (câu hỏi → ví dụ → mẹo → lưu bài); với chính sách "inauthentic/mass-produced" của YouTube, cần đa dạng cấu trúc và có góc nhìn riêng trước khi nhân rộng |
| Hình ảnh và thiết kế | **Chưa đạt mức phân biệt thương hiệu** | Thẻ chữ trên nền màu, đọc rõ, không tràn chữ (công cụ kiểm tự động). Bản đầu có hai lỗi (chân trang bị cắt, nội dung dồn lên trên) đã sửa trong `tools/common.py`. Không có hình minh họa/sơ đồ/chuyển động. Cần ít nhất sơ đồ tư thế cho N05 và minh họa tình huống cho N10 |
| Chất lượng TTS | **Chưa kết luận, cần nghe** | VieNeu v3 Turbo qua vòng kiểm ASR ngược: tỉ lệ lỗi từ trung bình 0,087 (Whisper small) và 0,057 (Whisper medium) trên 8 câu thử. ASR không phải thính giác người. Với video N10-002, ASR ghi "tell" thành "theo" (có thể do ASR, có thể do phát âm từ tiếng Anh đứng giữa câu tiếng Việt) → **bắt buộc nghe** trước khi dùng cho N10 |
| Chất lượng video | **Đạt kỹ thuật, nghèo sức hấp dẫn** | 2 video 21–22 giây, 1080×1920, âm thanh và hình khớp theo từng cảnh vì ghép từng đoạn. Hình tĩnh, chưa có chuyển động/hiệu ứng. Chưa xem toàn bộ video bằng mắt (chỉ kiểm khung hình tiêu biểu) |
| Chuyển thể đa nền tảng | **Đạt một phần** | Có một nguồn gốc `content/<ID>.json` và ba định dạng (text, album 1080×1350, reel 1080×1920). **Thông số chính thức của Facebook/Instagram/YouTube chưa tra** (kích thước, thời lượng tối đa, vùng an toàn, nhãn nội dung AI): UNKNOWN. Chưa có bản riêng cho YouTube Shorts ngoài việc dùng lại reel |
| Thời gian và chi phí sản xuất | **Đo được phần máy, chưa đo phần người** | Dựng video: 37,8 s (N05-001, video 22,3 s) và 24,5 s (N10-002, video 21,3 s) gồm nạp model ~3 s, trên CPU 4 nhân. Album: vài giây (chưa đo chính xác). Chi phí phần mềm/hạ tầng: 0 đồng. **Giờ người (duyệt, nghe TTS, kiểm nguồn): chưa đo.** Chi phí token của Claude: UNKNOWN |

## Phát hiện cần xử lý (đã ghi vào `knowledge/lessons.md`)
1. Một tuyên bố tôi nhớ từ tóm tắt tìm kiếm không có trên trang gốc → luôn mở trang gốc, gate `fact_checked` trong `qa_check.py` yêu cầu mọi nguồn có ngày kiểm.
2. Hai lỗi bố cục chỉ lộ ra khi xem hình, không lộ qua kiểm tự động → thêm kiểm tràn chữ; vẫn cần xem một khung hình mỗi bài.
3. TTS tốt ở câu tiếng Việt, rủi ro ở từ tiếng Anh đứng một mình → thử nghiệm với N10 bằng cách đặt từ trong cả cụm tiếng Anh.

## Việc cần CEO
Nghe `assets/N10-002/N10-002.mp4` và `assets/N05-001/N05-001.mp4` (hoặc mẫu trong `tts/samples/`) và cho một câu: giọng dùng được hay không, từ tiếng Anh có đọc đúng không.
