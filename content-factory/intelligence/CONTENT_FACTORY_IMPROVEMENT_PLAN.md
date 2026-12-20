# CONTENT_FACTORY_IMPROVEMENT_PLAN — Rà soát dây chuyền và 10 Skill (20/12/2026)

Liên kết: [Báo cáo tổng](CONTENT_INTELLIGENCE_REPORT.md) · [Quyết định CEO](CEO_DECISION_BRIEF.md) · [Dây chuyền](../05_pipeline.md) · [Audit skill](../01_skills_audit.md) · [Nhật ký](EXECUTION_LOG.md)

Phạm vi: chỉ đề xuất. **Không** đổi kiến trúc, **không** merge PR #7–#10, **không** xóa dữ liệu. Nhãn: FACT (đã đọc/chạy trong repo), JUDGEMENT (đánh giá của tôi), UNKNOWN.

## 1. Dây chuyền hiện tại: đã chạy gì, thiếu gì
| Bước | Trạng thái (FACT) | Vấn đề | Cải tiến đề xuất |
|---|---|---|---|
| Research | chạy, thiếu số liệu đối thủ thật | công cụ không mở được Facebook/YouTube/Instagram | CEO xuất dữ liệu hoặc cấp công cụ (xem [competitor](COMPETITOR_INTELLIGENCE.md)) |
| Planning | backlog 90 ý + lịch + ma trận 30 bài | điểm do một người chấm | nhờ người thứ hai chấm lại 20 ý mẫu |
| Writing | spec JSON là nguồn duy nhất | nội dung đúng nhưng nhạt (Differentiation thấp nhất) | dùng [thư viện hook](CONTENT_HOOK_LIBRARY.md) và Insight Test |
| Fact-check | thủ công, qua `sources[]` có ngày kiểm | không tự so khớp câu với nguồn | giữ thủ công; bổ sung "trích nguyên văn" bắt buộc cho bài mới |
| Visual | thẻ chữ | đơn điệu, dễ bị coi là nhạt | nguyên mẫu sơ đồ ở `visual_lab`; xem [định dạng](CREATIVE_FORMAT_LIBRARY.md) |
| TTS | VieNeu + Piper tiếng Anh | đọc sai số/đơn vị/viết tắt (WER 0,26–0,54 ở nhóm đó) | bộ chuẩn hóa văn bản trước TTS (mục 3) |
| QA | `qa_check.py` + 10 test | chưa có người duyệt độc lập | cổng người duyệt vẫn là cổng cứng |
| Analytics | `metrics.py`, `experiment_report.py` chỉ test bằng dữ liệu giả | chưa có dữ liệu thật | CEO xuất CSV mỗi 72h/7 ngày |

**Bước trùng / giá trị thấp (JUDGEMENT):** `batch1/` đã bị thay thế (giữ, không xóa); `04_experiment_proposals.md` chồng một phần với [framework](CONTENT_EXPERIMENT_FRAMEWORK.md) — framework mới là bản chuẩn, tài liệu cũ nên ghi chú "đã thay thế" (chưa sửa, cần CEO/người sở hữu đồng ý).
**Bước phụ thuộc con người:** chọn giọng, duyệt bài, đăng bài, xuất số liệu, điều khoản Shopee.
**Công cụ còn thiếu:** (1) chuẩn hóa văn bản Việt cho TTS (số, tiền, đơn vị, viết tắt); (2) thư viện sơ đồ; (3) nhập số liệu thật (hiện chỉ CSV tay); (4) chạy hàng loạt `render` theo lịch.

## 2. Rà soát 10 Skill (đọc từ [audit](../01_skills_audit.md), chưa chạy thật trong pipeline này)
- **Trùng nhau (JUDGEMENT):** `affiliate-growth-researcher`, `product-opportunity-validator`, `decision-intelligence` cùng có phần "thiết kế thử nghiệm và ngưỡng dừng"; dùng một nơi làm chuẩn (hiện là [framework](CONTENT_EXPERIMENT_FRAMEWORK.md)) để khỏi hai bộ luật.
- **Dùng nhiều nhất:** `affiliate-growth-researcher` (luật không bịa số), `short-video-director` (yếu với tiếng Việt, skill tự ghi), `ba-qa-engineer` (tiêu chí chấp nhận).
- **Gần như không dùng cho ba ngách này:** `quant-research-auditor`, `personal-finance-analyst`, `personal-growth-coach`.
- **Thiếu (đã chứng minh bằng đọc skill):** soạn caption/carousel tiếng Việt; lint tiếng Việt cho kịch bản; TTS; nhập số liệu. **Chưa chứng minh cần thêm Skill mới** — thiếu template và script, không phải thiếu "skill".
- **Truyền dữ liệu giữa skill:** mỗi skill có script và mẫu riêng; không có schema đầu ra chung (FACT). Cầu nối hiện tại là `content/<ID>.json` + `backlog.csv`.
- **Chuẩn đầu ra thống nhất (đề xuất):** mọi bước ghi vào cùng spec JSON các trường: `id, niche, pillar, status, sources[], hooks[], metrics_plan, review{by,at}`; mọi lỗi đã gặp ghi vào `knowledge/lessons.md` dạng "gặp gì → nguyên nhân → quy tắc mới".
- **Cơ chế học từ lỗi:** hiện có `knowledge/lessons.md` và `08_learning_loop.md`, nhưng không có bước bắt buộc đọc lại. Đề xuất: `qa_check.py` in 3 bài học gần nhất khi chạy (chưa làm).
- **Rủi ro vòng lặp vô hạn:** chỉ `workflow_check.py` (ai-workflow-architect) nhắc vòng; **chưa kiểm chứng** nó phát hiện chu trình. Quy tắc hiện hành: mỗi thí nghiệm tối đa 2 lần THỬ LẠI ([framework](CONTENT_EXPERIMENT_FRAMEWORK.md)); mỗi thao tác lỗi tối đa 2 lần rồi ghi log và đi tiếp.

## 3. Nâng cấp ưu tiên (tác động / công sức)
| # | Nâng cấp | Tác động | Công sức | Cần CEO? |
|---|---|---|---|---|
| 1 | Chuẩn hóa văn bản trước TTS (số, đơn vị, viết tắt) + test | cao (lỗi đọc số đã đo) | thấp | không |
| 2 | Nghe người thật: chọn giọng và chấm tiếng Anh | cao | thấp | **có** (nghe) |
| 3 | Sơ đồ/hình thật thay thẻ chữ (3 mẫu đã có) | cao (Differentiation) | trung bình | duyệt phong cách |
| 4 | Mở nguồn gốc 4 bài mới (N10-007, N03-004/018/027) → `fact_checked` | cao | thấp | không |
| 5 | `qa_check.py` in bài học gần nhất; bài sinh ra từ lỗi thành test | trung bình | thấp | không |
| 6 | Nhập số liệu thật (CSV từ Insights/Studio) | cao nhất cho quyết định | thấp | **có** (xuất CSV) |
| 7 | Chấm lại 20 ý bằng người thứ hai | trung bình | thấp | có (nhờ người) |
| 8 | Thêm adapter iVoice (chỉ khi biết sản phẩm, điều khoản) | chưa rõ | thấp | **có** (thông tin) |

Không làm trong đợt này: merge PR, đổi engine mặc định, tự động đăng, affiliate, trả phí.
