# Đặc tả `content/<ID>.json`
Một tệp = một bản gốc nội dung; mọi chuyển thể nền tảng sinh từ đây. Trường bắt buộc: `id, niche, pillar, format (text|album|reel), language, status (idea|draft|fact_checked|approved|published), audience, pain_point, hook, brief, cta, visual_direction, sources[], expected_outcome`.
- `format=text` → `body`; `album` → `slides[{title,lines[]}]`; `reel` → `scenes[{title,say}]`.
- `sources[]`: `{ref,url,verified:"YYYY-MM-DD",note,type?}`; `type:"editorial"` cho tiêu chí biên tập không phải khẳng định thực tế. `verified` chỉ điền sau khi **mở trang gốc**.
- `affiliate`: `null` cho đến khi CEO duyệt; nếu có: `{link,disclosure,terms_checked}`.
- `approved_by`: tên người duyệt (CEO). Không để Claude tự điền.
Kiểm: `python3 tools/qa_check.py content/*.json [--for-approval]`.
