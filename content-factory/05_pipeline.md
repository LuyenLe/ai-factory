# 05 — Dây chuyền sản xuất (cập nhật 20/12/2026: đã chạy thật đến bước nào)

Research → Planning → Writing → Fact-check → Visual → TTS → Video Editing → Quality Review → Human Approval → Publishing → Analytics

| Bước | Công cụ/Skill | Trạng thái thật | Đầu ra | Cổng |
|---|---|---|---|---|
| Research | web, `affiliate-growth-researcher`, `decision-intelligence` | **Chạy** (`03`, `07`); thiếu số liệu thật của đối thủ | nghiên cứu ngách | CEO chọn ngách (đã chọn N10, N05, N03) |
| Planning | `content/backlog.csv` (90 ý), `schedule_30d.md` | **Chạy** | backlog, lịch | CEO duyệt lịch và nhịp đăng |
| Writing | Claude + `short-video-director` (brief/kịch bản) | **Chạy** cho 7 bài | `content/<ID>.json` (một nguồn gốc) | — |
| Fact-check | mở trang gốc, ghi trích dẫn + ngày vào `sources[]` | **Chạy thủ công** (Claude mở trang, `curl`/agent). Chưa tự động hóa so khớp câu | `status: fact_checked` | `tools/qa_check.py` chặn nếu nguồn chưa có ngày kiểm |
| Visual | `tools/render_album.py`, `common.draw_card` | **Chạy** (thẻ chữ; chưa có hình/sơ đồ) | PNG | tự kiểm tràn chữ + xem một khung hình |
| TTS | `tools/render_reel.py --engine vieneu|piper` | **Chạy** với VieNeu; Piper có mã chưa chạy qua công cụ | wav/log | CEO/người nghe duyệt giọng |
| Video Editing | ffmpeg (ghép cảnh theo từng đoạn thoại) | **Chạy** (hình tĩnh, không chuyển động) | mp4 + `render_log.json` | — |
| Quality Review | `tools/qa_check.py` (cấu trúc, nguồn, affiliate gate, từ rủi ro) + người duyệt khác tác giả | **Chạy** phần máy; **chưa có người duyệt** | PASS/FAIL | Không có `fact_checked` thì không sang duyệt |
| Human Approval | CEO sửa `status: approved`, `approved_by` | **Chưa có bài nào được duyệt** | — | Hard gate |
| Publishing | **CEO đăng thủ công** (chưa có quyền API; không tự đăng) | Chưa | — | Hard gate |
| Analytics | CEO xuất CSV → `tools/metrics.py` | **Công cụ chạy với dữ liệu giả lập**, chưa có dữ liệu thật | tỉ lệ + so sánh biến thể | — |

## Định dạng và chuyển thể nền tảng
Một bản gốc `content/<ID>.json`; mỗi nền tảng chỉ là chuyển thể, **không đăng trùng nguyên bản** (chính sách tính gốc).
| Định dạng | Facebook | Instagram | YouTube |
|---|---|---|---|
| Text Post | bài chữ (`body`) | caption kèm 1 ảnh checklist | cộng đồng/ không dùng |
| Album | album ảnh 1080×1350 | carousel 1080×1350 | không dùng |
| Reel/Short | Reels 1080×1920 | Reels 1080×1920 | Shorts 1080×1920 (dùng lại reel, đổi caption/tiêu đề) |
**Thông số 1080×1350 và 1080×1920 là mặc định làm việc, chưa đối chiếu trang chính thức.** Thời lượng tối đa, vùng an toàn, nhãn "nội dung do AI tạo": **UNKNOWN**, phải đọc trang chính thức trước bài đầu tiên (việc trong kế hoạch 7 ngày).

## Quy tắc cổng (đã mã hóa trong `qa_check.py`)
- `fact_checked` chỉ khi mọi nguồn có ngày kiểm; `approved`/`published` cần `approved_by`.
- Link affiliate trước khi `approved` là FAIL; có link thì phải có câu công bố và đánh dấu đã đọc điều khoản.
- Cụm từ rủi ro (chữa khỏi, điều trị, đảm bảo, 100%, cam kết...) là FAIL cho đến khi sửa hoặc có nguồn.
- Không bước nào tự duyệt chính nó; không đăng hàng loạt.

## Cách chạy
```bash
python3 tools/qa_check.py content/*.json
python3 tools/render_album.py content/N10-001.json assets/N10-001
HF_HUB_DISABLE_XET=1 python3 tools/render_reel.py content/N10-002.json assets/N10-002 --engine vieneu
python3 tools/metrics.py metrics.csv
```
Cài: `pip install -r tools/requirements.txt` và ffmpeg. Cột CSV của `metrics.py` ghi ở đầu tệp.
