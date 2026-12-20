# PLATFORM_ADAPTATION_MATRIX — Một ý tưởng, ba nền tảng

Liên kết: [Báo cáo tổng](CONTENT_INTELLIGENCE_REPORT.md) · [Định dạng](CREATIVE_FORMAT_LIBRARY.md) · [Thử nghiệm](CONTENT_EXPERIMENT_FRAMEWORK.md) · [`../05_pipeline.md`](../05_pipeline.md)

**Ngày kiểm tra: 20/12/2026.** Cách kiểm: tìm trên trang chính thức bằng công cụ tìm kiếm có lọc tên miền, đọc đoạn trích kết quả. **Chưa mở toàn bộ từng trang** (mạng chặn nhiều trang trợ giúp), nên các dòng thông số mang nhãn **ĐOẠN TRÍCH CHÍNH THỨC**; trước bài đăng đầu tiên, người đăng nên mở trang để xác nhận. Nơi hai tài liệu chính thức mâu thuẫn, ghi cả hai.

## 1. Thông số kỹ thuật (nguồn chính thức)
| Mục | YouTube Shorts | Instagram | Facebook |
|---|---|---|---|
| Thời lượng tối đa | Tối đa **3 phút**, khung vuông hoặc dọc ([YouTube Help: three-minute Shorts](https://support.google.com/youtube/answer/15424877?hl=en), [Upload Shorts](https://support.google.com/youtube/answer/12779649?hl=en)) | Reels có thể quay/chỉnh tới **20 phút**; **Reel trên 3 phút không được đề xuất cho người chưa theo dõi** theo bài của Instagram về năm 2025 (bài ghi lộ trình áp dụng; **chưa xác nhận áp dụng ở Việt Nam**) ([Help](https://help.instagram.com/1038071743007909), [Creators blog](https://creators.instagram.com/blog/the-latest-with-instagram)) | Reels qua API: **3–90 giây** ([Reels Publishing API](https://developers.facebook.com/documentation/video-api/guides/reels-publishing)); tài liệu API của Instagram ghi khác (3 giây–15 phút) cho đường xuất bản của Instagram. **Mâu thuẫn tài liệu: chưa rõ giới hạn khi CEO đăng thủ công trên Facebook: UNKNOWN** |
| Tỉ lệ khung hình | vuông hoặc dọc | Reel: từ 1,91:1 đến 9:16; khuyến nghị **9:16** | Reels: 9:16 khuyến nghị, chấp nhận giữa 16:9 và 9:16 (API) |
| Độ phân giải | UNKNOWN (chưa thấy trong đoạn trích) | tối thiểu 720 px, ≥30 fps | khuyến nghị **1080×1920**, tối thiểu 540×960, 24–60 fps |
| Ảnh/ carousel | không có carousel Shorts | carousel tới **20** ảnh/video; ảnh rộng ≥1080 px, tỉ lệ 1,91:1 đến 4:5 (quy tắc ảnh chung, **chưa tìm thấy quy tắc riêng cho carousel**) ([Help](https://help.instagram.com/1631821640426723)) | kích thước ảnh bài đăng: UNKNOWN (chưa mở trang chính thức) |
| Nhãn nội dung AI | Công bố nội dung **giống thật** do AI tạo/sửa (cảnh không thật, người thật bị làm giả, v.v.) bằng mục "AI use" trong Studio; hoạt hình, cảnh tưởng tượng, và kịch bản/tiêu đề hỗ trợ bởi AI được miễn. Chủ đề nhạy cảm (sức khỏe, tin tức, bầu cử, tài chính) có nhãn nổi bật hơn ([Help](https://support.google.com/youtube/answer/14328491?hl=en)) | Meta: nội dung **ảnh/video giống thật hoặc âm thanh giống thật** tạo/sửa bằng AI phải tự khai; hoạt hình/ nghệ thuật số được miễn; nội dung không gắn nhãn có thể bị loại khỏi đề xuất (cập nhật 02/12/2026) ([Transparency Center](https://transparency.meta.com/enforcement/taking-action/transparency-for-ai-generated-media/)) | như Instagram (cùng chính sách Meta) |

**Ý nghĩa cho dây chuyền (JUDGEMENT):** nội dung hiện tại là thẻ chữ/ hoạt hình + giọng TTS, tức **có vẻ nằm ngoài diện "giống thật"**; **giọng TTS tiếng người thật-giống** có thể cần khai ở mục âm thanh: chưa tra điều khoản riêng cho giọng tổng hợp (UNKNOWN). Để an toàn, **khai AI ở mức nền tảng cho phép** và ghi dòng "giọng đọc tổng hợp" trong mô tả (CEO quyết).

## 2. Chính sách kiếm tiền/ độ gốc (đã tra ngày 19/12/2026 ở `03`, chưa kiểm lại hôm nay)
YPP: 1.000 người đăng ký + 4.000 giờ xem hoặc 10 triệu lượt Shorts/90 ngày; YouTube có chính sách "nội dung không xác thực" (từ 15/07/2025) chặn kiếm tiền đối với nội dung lặp/sản xuất hàng loạt; Facebook kiếm tiền theo lời mời và giảm tiếp cận nội dung không gốc; Instagram hạ ưu tiên tài khoản đăng lại là chính (30/04/2026). Chi tiết và nguồn: [`../03_niche_research.md`](../03_niche_research.md).

## 3. Ma trận chuyển thể (cách mở đầu, nhịp, phụ đề, CTA, bình luận)
Mọi cột này là **JUDGEMENT/ HYPOTHESIS**: chưa có dữ liệu phân phối của kênh; không có tài liệu chính thức cho "cách thuật toán chia sẻ".
| Yếu tố | Facebook (Page) | Instagram | YouTube Shorts |
|---|---|---|---|
| Khán giả giả định (HYPOTHESIS) | rộng, tuổi lớn hơn; nội dung hữu ích/ chia sẻ cho người thân | trẻ hơn, thích hình thức đẹp, lưu bài | tìm kiếm có chủ đích; dễ gặp người lạ |
| Mở đầu | câu hỏi tình huống + hình rõ chữ trong 1 giây; nhịp chậm hơn một nhịp | hook trực quan mạnh (so sánh, số), chữ lớn | hook nói được ngay giây đầu; đặt từ khóa tìm kiếm trong tiêu đề |
| Nhịp | chấp nhận 25–40 giây | 15–30 giây, cắt nhanh | 20–45 giây; vòng lặp (kết nối cuối với đầu) |
| Phụ đề | **bắt buộc** (nhiều người xem tắt tiếng; HYPOTHESIS) | **bắt buộc**, đặt ngoài vùng giao diện | **bắt buộc**; font to; chữ không đè nút |
| Định dạng ưu tiên | ảnh album + bài chữ + video | **carousel** (lưu) + Reels | Shorts (video); không có album |
| CTA | "Chia sẻ cho người cần", bình luận chọn A/B | "Lưu để dùng lại" | "Đăng ký để xem phần tiếp", bình luận đáp án quiz |
| Dùng bình luận | ghim đáp án/ câu hỏi; trả lời bằng đoạn ngắn | ghim đáp án; hỏi người xem làm thử | ghim đáp án; liên kết sang video liên quan |
| Cách phân phối (UNKNOWN) | Facebook ưu đãi nội dung gốc, giảm tiếp cận nội dung đăng lại (QS ở `03`) | Instagram không đề xuất tài khoản đăng lại là chính (QS ở `03`) | YouTube đánh giá bằng giữ chân (HYPOTHESIS, chưa có nguồn chính thức mở) |
| Giọng/ ngôn ngữ | tiếng Việt; từ Anh tách giọng riêng | giống | giống; thêm tiêu đề song ngữ có thể giúp tìm kiếm (HYPOTHESIS) |

**Quy tắc chuyển thể:** (1) một bản gốc `content/<ID>.json`, mỗi nền tảng có **tiêu đề/ caption/ CTA/ thứ tự cảnh riêng**, không đăng cùng một tệp ở cả ba nơi cùng ngày (chống bị coi là nội dung lặp; xem `03`); (2) khuôn khổ làm việc: album 1080×1350 (4:5, nằm trong khoảng cho phép của Instagram), video 1080×1920 (9:16, khớp khuyến nghị của Facebook/Instagram), giữ chữ cách mép 14% trên/ dưới (khuyến nghị của một bài hướng dẫn bên thứ ba, **không phải tài liệu chính thức**); (3) khuôn mặt/ nhân vật nếu có phải nhất quán giữa các nền tảng.

## 4. Việc còn lại (không chặn bài đầu nếu CEO đăng thủ công)
1. Mở và xác nhận toàn trang các nguồn ở mục 1 (đặc biệt giới hạn Reels Facebook cho đăng thủ công).
2. Tra điều khoản riêng về giọng tổng hợp/ nhãn "AI" cho âm thanh.
3. Xác nhận đơn vị đo "3-second views" hoặc tương đương có thật trên từng nền tảng trong tài khoản thật ([framework](CONTENT_EXPERIMENT_FRAMEWORK.md), mục đo lường).
