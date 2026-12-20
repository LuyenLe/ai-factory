# 01 — Audit 10 Skills

Nguồn: repo `LuyenLe/personal-ai-skills`. 6 skill đã vào `main`; skill 07–10 mới ở PR mở #7–#10 (chưa merge, đã đọc từ nhánh `skill/07..10-*`). Chưa skill nào được cài vào môi trường chạy này (`~/.claude/skills` chỉ có `session-start-hook`), nên "dùng skill" ở đây nghĩa là **đọc SKILL.md và làm theo quy tắc**, không phải kích hoạt tự động.

**Kiểm tra đã chạy:** chạy `python3 -I tests/test_*.py` của từng skill, cả 10 đều OK (tổng 686 test đơn vị). Test đơn vị chỉ kiểm script đếm/tính; không chứng minh phần hành vi (văn bản) đúng. Lịch sử test hành vi trong repo dùng subagent giả lập, mỗi kịch bản chạy một lần (tự skill thừa nhận).

| # | Skill | Dùng được cho Content Factory | Giới hạn / lưu ý |
|---|---|---|---|
| 1 | quant-research-auditor | Không liên quan chủ đề kênh. Chỉ mượn tư duy "audit bằng số liệu, không kết luận khi thiếu mẫu" cho vòng học | Không dùng cho nội dung |
| 2 | ba-qa-engineer | Viết tiêu chí chấp nhận + checklist QA cho từng loại nội dung; test pipeline | Không viết nội dung |
| 3 | ai-workflow-architect | Thiết kế đồ thị tác vụ pipeline, cổng người duyệt, chống tự duyệt (`workflow_check.py`) | Script chỉ kiểm cấu trúc khai báo. Không đoán giá/giới hạn nền tảng |
| 4 | decision-intelligence | Khung ra quyết định chọn ngách (so sánh phương án gồm "không làm", ngưỡng dừng) | Không quyết thay CEO |
| 5 | personal-finance-analyst | Chỉ khi ngách tài chính cá nhân được chọn: kiểm số liệu trong bài | Từ chối chọn mã/quỹ, dự báo lợi suất, tư vấn thuế |
| 6 | affiliate-growth-researcher | **Dùng nhiều nhất:** nhóm nội dung, backlog, hook/CTA, kinh tế affiliate, kiểm tuân thủ nền tảng, thiết kế thử nghiệm (`samplesize`, `abtest`) | Luật cứng: không bịa CTR/hoa hồng/benchmark; lô thử nhỏ trước khi sản xuất hàng loạt; công bố affiliate |
| 7 | short-video-director | Kịch bản, shot list, prompt AI, QA video (`video_calc.py validate/captions/reconcile`) | Linter hành động/tốc độ nói **chỉ cho tiếng Anh**, tiếng Việt yếu hơn (skill tự ghi). Không kiểm được hình ảnh, chỉ kiểm kế hoạch/metadata |
| 8 | product-opportunity-validator | Chấm cầu thực (thang bằng chứng), thiết kế thí nghiệm có ngưỡng dừng, GO/ITERATE/PIVOT/STOP | Không có dữ liệu thị trường; chỉ dùng số do người dùng đưa |
| 9 | deep-learning-coach | Dùng nếu chọn ngách giáo dục (vd. tiếng Anh): giáo trình, bài tập, tiêu chí thành thạo | Giờ học là ước lượng |
| 10 | personal-growth-coach | Dùng nếu chọn ngách phát triển bản thân/thói quen | "Not safety-validated"; không chẩn đoán/y tế |

## Phần còn thiếu (chứng minh bằng đọc skill, chưa bằng thử chạy)
1. **Văn bản mạng xã hội tiếng Việt (Text Post / Album):** không skill nào soạn caption/carousel. `affiliate-growth-researcher` cho khung (hook, CTA, disclosure) nhưng không có mẫu định dạng Album. → Chỉ cần **template** trong repo, chưa cần skill mới.
2. **Lint tiếng Việt cho kịch bản video:** `video_calc.py` yếu với tiếng Việt. → Cần một bước kiểm đếm từ/tốc độ đọc tiếng Việt (hoặc chạy TTS rồi đo thời lượng thật, đã làm trong benchmark).
3. **TTS/âm thanh:** không skill nào. Đây là module (đã benchmark ở `02`).
4. **Thu thập số liệu sau xuất bản:** skill 6 có đặc tả dashboard, không có mã nhập số liệu từ Facebook/Instagram/YouTube. API/quyền truy cập của CEO là UNKNOWN. Phương án đầu: CEO xuất CSV từ Insights/Studio, một script nhỏ chuẩn hóa vào `backlog.csv`.
5. **Skill 7–10 chưa merge** → CEO cần merge PR #7–#10 thì repo `main` mới có đủ 10 skill.

Kết luận: **chưa chứng minh cần thêm Skill nào.** Chỉ thiếu template + một script chuẩn hóa số liệu.
