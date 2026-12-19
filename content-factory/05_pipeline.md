# 05 — Pipeline (thiết kế, chưa vận hành)

Research → Chọn chủ đề → Content Brief → Kịch bản → Kiểm duyệt chất lượng → Hình ảnh → TTS → Dựng video → Chuyển thể nền tảng → **CEO duyệt** → Xuất bản → Số liệu → Học.

| Bước | Công cụ/Skill (đã có) | Đầu ra | Cổng |
|---|---|---|---|
| Research, chọn chủ đề | `affiliate-growth-researcher` (market/content), `decision-intelligence` | dòng backlog + nhãn bằng chứng | CEO duyệt hướng/ngách |
| Brief + kịch bản | `short-video-director` (brief, kịch bản, shot list; lint chủ yếu tiếng Anh) | brief.md, script.md | Người duyệt khác tác giả |
| Kiểm duyệt chất lượng | checklist (nguồn đủ? số liệu có nguồn? disclosure? không bịa kết quả?) + `ba-qa-engineer` cho tiêu chí | QA.md | **Bắt buộc PASS trước khi sang bước hình/TTS** |
| TTS | VieNeu v3 Turbo (ứng viên chính), Piper (dự phòng) — xem `02` | wav + thời lượng thật | CEO nghe mẫu một lần |
| Hình ảnh + dựng | ffmpeg đã có trong môi trường; công cụ hình ảnh AI: chưa chọn (UNKNOWN) | video/slide | — |
| Chuyển thể nền tảng | giới hạn thời lượng/tỉ lệ lấy từ trang chính thức, chưa tra → UNKNOWN | bản FB/IG/YT | — |
| **Duyệt & xuất bản** | **CEO**; không tự đăng, không đăng hàng loạt | trạng thái `approved` trong backlog | Hard gate |
| Số liệu | CEO xuất CSV → script chuẩn hóa (chưa viết) | cột `so_lieu_sau_xuat_ban` | — |
| Học | so sánh với bài trước theo chỉ số nhiều chiều (không chỉ lượt xem); bài học + thử nghiệm kế tiếp; cập nhật `knowledge/` | learnings.md | — |

Nguyên tắc: không có bước nào tự duyệt chính mình (skill `ai-workflow-architect` quy tắc 3); mọi hành động ra ngoài (đăng, chi tiền, tài khoản) là cổng của CEO.
Chưa làm: script chuẩn hóa số liệu, template Text Post/Album, kịch bản đếm từ tiếng Việt. Đề xuất làm sau khi CEO chọn ngách.
