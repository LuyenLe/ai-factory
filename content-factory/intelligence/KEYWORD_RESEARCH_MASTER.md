# KEYWORD_RESEARCH_MASTER — Nghiên cứu từ khóa và nhu cầu nội dung (20/12/2026)

Đọc trước: [CEO_KEYWORD_DECISION_BRIEF](CEO_KEYWORD_DECISION_BRIEF.md). Bộ tài liệu: [N10](N10_KEYWORD_INTELLIGENCE.md) · [N05](N05_KEYWORD_INTELLIGENCE.md) · [N03](N03_KEYWORD_INTELLIGENCE.md) · [Nền tảng](PLATFORM_DEMAND_COMPARISON.md) · [Đối thủ & khoảng trống](COMPETITOR_CONTENT_GAP.md) · [Audit backlog](BACKLOG_DEMAND_AUDIT.md) · [Scorecard](CONTENT_OPPORTUNITY_SCORECARD.md) · [Top 15 brief](TOP15_VIDEO_CREATIVE_BRIEFS.md) · [Thử nghiệm 30 ngày](30_DAY_KEYWORD_CONTENT_EXPERIMENT.md) · [Sổ nguồn](RESEARCH_SOURCE_REGISTER.md) · [Nhật ký](EXECUTION_LOG.md)

## 1. Nói thẳng về dữ liệu
- **Không có số lượt tìm kiếm, độ khó từ khóa hay % xu hướng nào** được thu thập hay nêu trong bộ tài liệu này. Google Trends, gợi ý tìm kiếm Google/YouTube, Reddit, TikTok Creative Center, Facebook/Instagram đều **không truy cập được** ở môi trường này (một số bị chặn mạng và yêu cầu mở quyền không được duyệt).
- Thứ thực sự thu được: **tín hiệu phía cung** (những trang nào đang viết về chủ đề trong kết quả tìm kiếm tiếng Việt), **câu hỏi diễn đàn**, **báo cáo xu hướng chính thức của Google qua báo chí** (không thấy ba ngách trong danh sách 2025), và **đối chiếu từ điển/nguồn gốc** cho vài khẳng định.
- Nhiều trang cùng viết về một truy vấn cho thấy **người ta cho rằng có nhu cầu** (nhà bán lẻ/bệnh viện tối ưu SEO), **không** chứng minh bao nhiêu người tìm, và **càng nhiều trang càng cạnh tranh chữ**. Vì vậy điểm cơ hội xếp hạng *thứ tự thử*, không dự báo lượt xem.
- Chỉ **16 truy vấn tìm kiếm** đã chạy: nhiều cụm ở bậc C nghĩa là *chưa tìm*, chưa phải *không có nhu cầu*.

## 2. Phương pháp
1. 60 cụm từ khóa (20/ngách) lấy từ backlog 90 ý + kết quả tìm kiếm: `intelligence/keyword/clusters.py`.
2. **Bậc bằng chứng** đặt trước khi chấm: A (≥5 nguồn độc lập hoặc ≥3 cộng thêm câu hỏi cộng đồng) · B (3–4 nguồn, phía cung) · C (≤2 nguồn / nhận định) · X (đã tìm, không thấy).
3. Chấm theo trọng số yêu cầu (25/15/20/15/15/10). Điểm nhu cầu chỉ là *proxy* từ bậc (tối đa 4), xu hướng tối đa 3. Cột "phần có dữ liệu" cho biết bao nhiêu % trọng số dựa trên quan sát; còn lại là nhận định. **Đủ điều kiện sản xuất** cần bậc A/B + hợp video ≥3.
4. Công cụ: `tools/keyword_build.py`, `tools/keyword_docs.py` (sinh bảng; chạy lại khi có dữ liệu mới).

## 3. Kết quả tóm tắt
| | N10 | N05 | N03 |
|---|---|---|---|
| Cụm bậc A / B / C / X | 3 / 9 / 7 / 1 | 5 / 6 / 7 / 2 | 5 / 8 / 7 / 0 |
| Điểm cơ hội trung bình | 2,89 | 2,85 | 3,02 |
| Cụm đáng sản xuất | 11 | 11 | 13 |
| Backlog: VALIDATED / PROMISING / WEAK | 7 / 6 / 17 | 14 / 10 / 6 | 6 / 6 / 18 |
Tổng: 13 cụm A, 23 cụm B, 21 cụm C, 3 cụm X; backlog 27 / 22 / 41; 13 cụm GAP. Chênh lệch giữa ba ngách **nhỏ** và đều là tín hiệu phía cung, không đủ để khẳng định ngách nào thắng.

## 4. Phát hiện chính theo ngách
- **N10:** tín hiệu mạnh nhất ở *cặp từ dễ nhầm* (có câu hỏi và ví dụ sai thật của người học) và *phát âm âm cuối* (-s/-ed, lỗi phụ âm cuối được nhiều nguồn nhắc). Lộ trình cho người mất gốc cực đông (>10 trang) nên bỏ. *make vs do*: đã tìm, không thấy nguồn nào. Cơ hội mới: bỏ âm cuối, "một chữ Việt, hai chữ Anh", bắt lỗi trong câu. Rủi ro: tài liệu IELTS có bản quyền (TikTok từng gỡ kênh).
- **N05:** backlog khớp tín hiệu nhất (14/30 ý VALIDATED). Cụm mạnh nhất: điều hòa khi ngủ (≥10 trang, có chủ đề diễn đàn, theo mùa), đau lưng/gối. Nội dung bị bệnh viện/nhà thuốc chiếm chữ; có **bất đồng giữa nguồn** (nằm ngửa khi đau lưng) là góc thành thật. Rủi ro y tế liền kề; tránh ngưng thở, thai kỳ.
- **N03:** nhiều tín hiệu A: tiền điện (nồi chiên và điều hòa), bếp từ dùng nồi gì, rã đông thịt. Nhà bán lẻ chiếm chữ và đang đẩy nồi chiên dịp Tết 2026; cụm "mua/quà Tết" hoàn toàn thương mại nên không phù hợp. Cơ hội: phép tính kiểm tin đồn, thử nam châm, inox nào nhiễm từ. Rã đông cần nguồn chính thức.

## 5. Mâu thuẫn, điểm yếu, việc chưa làm
1. Báo cáo Google 2025 (qua báo) **không** có mục tiếng Anh/giấc ngủ/đồ bếp trong danh sách xu hướng; vì xếp theo mức tăng, không suy ra "không có nhu cầu".
2. Nhiều nguồn N05/N03 thiên về bán hàng; mức tin cậy nội dung khác với mức tin cậy *nhu cầu*.
3. Điểm ở các cột nỗi đau/hợp video/khác biệt là nhận định của một người chấm.
4. Chưa đọc bình luận video, chưa có chỉ số kênh; cần CEO xuất số liệu hoặc cấp công cụ.
5. Bậc C của 21 cụm là "chưa tìm": đợt sau nên chạy thêm truy vấn hoặc nhận danh sách gợi ý từ công cụ chính thức.
