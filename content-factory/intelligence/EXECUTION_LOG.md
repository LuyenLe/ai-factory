# EXECUTION_LOG — Nhật ký thực thi (20/12/2026)

Ghi cái đã làm, cái lỗi, cái bỏ lại. Liên kết: [Báo cáo tổng](CONTENT_INTELLIGENCE_REPORT.md).

| Bước | Việc | Kết quả |
|---|---|---|
| 1 | Chấm 90 ý × 10 tiêu chí (`tools/backlog_audit.py`, luật hạng đặt trước) | A25 / B40 / C19 / D6 |
| 2 | Viết lại 65 ý B/C/D (`data/rewrites.json`) | xong, mỗi ý có góc/hook/định dạng/nguồn cần |
| 3 | Ma trận 30 bài + lịch (`tools/plan_build.py`, kiểm tự động) | hợp lệ; 10/ngách; 6 video + 3 album + 1 bài chữ |
| 4 | Công cụ báo cáo thí nghiệm (`tools/experiment_report.py`) | từ chối kết luận khi thiếu mẫu; test bằng dữ liệu giả |
| 5 | Thư viện hook (18 công thức), tâm lý khán giả | viết xong; lý thuyết gắn nhãn LÝ THUYẾT |
| 6 | Thông tin đối thủ | **không mở được Facebook/YouTube/Instagram**; không có số theo dõi; không bịa |
| 7 | Thông số nền tảng | chỉ đọc đoạn trích chính thức qua tìm kiếm; ngày kiểm 20/12/2026 |
| 8 | Định dạng sáng tạo, 3 nguyên mẫu hình (`tools/visual_lab.py`) | xong |
| 9 | Benchmark TTS v2 (`tts/bench_v2.py`, 16 câu) | VieNeu 0,136; Piper vi 0,197; ghép 0,122 (14 câu, 1 lần chạy, nhiễu) |
| 10 | iVoice | **không tìm thấy sản phẩm tên đó**; adapter báo SKIPPED |
| 11 | Brief 10 bài đầu | 6 bài có sẵn bản dựng; 4 bài mới ở mức brief |
| 12 | Rà soát dây chuyền và 10 skill | xong |

## Lỗi và cách xử lý
- Giấy phép giọng Lessac: chỉ cho nghiên cứu → loại; dựng lại video N10-002 bằng ljspeech.
- Ghi số benchmark phỏng đoán lúc đầu → phát hiện, sửa theo số đo.
- Link kênh đối thủ chưa kiểm → xóa.
- Pitch-shift sai tần số lấy mẫu → dựng lại bằng rubberband.
- Edge-TTS câu dài bị ngắt kết nối → bỏ mẫu đó.
- Bash chặn tạm thời → lặp một lần theo hướng dẫn.

## Chưa giải quyết (cần người hoặc quyền)
Số liệu đối thủ thật; iVoice; nghe thử giọng; viXTTS/F5 (cần GPU); điều khoản Shopee; chưa có bài nào được duyệt; chưa có số liệu kênh thật.

## Không làm (theo ràng buộc)
Không đăng, không affiliate, không trả phí, không đổi ngách, không merge PR, không xóa dữ liệu, không nhân bản giọng.

---
## Đợt 2 — Creative Validation & CEO Review Package (20/12/2026)
| Việc | Kết quả |
|---|---|
| Gói giọng (`VOICE_REVIEW_PACKAGE.md`, `tts/voice_review_manifest.json`) | V1–V9 cùng câu, E1–E4 cùng câu (kiểm bằng nhận dạng giọng nói), T0–T6; 20 tệp, không phải 18 |
| Kiểm nguồn trực tiếp | mở được Consumer Reports, KitchenAid, CHOICE (N03-004 ✓); USDA 403 (N03-027 ✗); British Council/EnglishClub không mở được (N10-007 ✗) |
| Đã xin thêm quyền mạng (CEO duyệt trên thẻ) | www.fsis.usda.gov, www.consumerreports.org, producthelp.kitchenaid.com, www.choice.com.au, learnenglish.britishcouncil.org |
| Rà soát 10 bài, đề xuất hook (`FIRST10_REVIEW.md`, `FIRST10_DIFFERENTIATION.md`) | bản gốc giữ nguyên; phát hiện nhãn nội bộ in trên ảnh album |
| Hình ảnh (`VISUAL_REVIEW.md`, `tools/visual_lab_v2.py`) | 3 mẫu v2; sửa 2 lỗi chữ tràn |
| Gói duyệt (`CEO_REVIEW_PACKAGE.md`) + cập nhật trang artifact (riêng tư) | xong |
| Đính chính | "6 video đã dựng" thực tế = 2 video + 2 album + 2 bài chữ |

---
## Đợt 3 — Keyword Intelligence & Content Demand Research (20/12/2026)
| Việc | Kết quả |
|---|---|
| Truy cập dữ liệu từ khóa | Google Trends, gợi ý tìm kiếm Google/YouTube, Reddit: máy chủ bị chặn; yêu cầu mở quyền **không được duyệt** (không hỏi lại). Chuyển sang WebSearch (16 truy vấn, tiếng Việt) |
| Dữ liệu thu được | tín hiệu phía cung + câu hỏi diễn đàn + báo cáo Google 2025 qua báo; **không có lượt tìm kiếm, độ khó, % xu hướng** |
| Cụm từ khóa | 60 cụm (20/ngách), 13 bậc A, 23 bậc B, 21 bậc C, 3 bậc X |
| Audit backlog | VALIDATED 27, PROMISING 22, WEAK 41 (phần lớn là chưa tìm); 13 cụm GAP |
| Top 15 + 1 dự phòng | 3 hook, hình mở đầu, outline, CTA mỗi bài |
| Tài liệu | 12 tệp theo yêu cầu (xem README) |
| Công cụ | `tools/keyword_build.py`, `tools/keyword_docs.py`, test mới (11 test đạt) |
| Kiểm trực tiếp | phiên âm cap/cat/can lấy từ Cambridge (đã mở); USDA/British Council vẫn không mở được |
| Chưa làm | đọc bình luận video, số liệu đối thủ, Google Trends, mở toàn trang các nguồn tìm kiếm |
| Gói duyệt trước đó | Creative validation (đợt 2) đã commit `602e930`; trang artifact đã cập nhật (riêng tư) |

## Đợt 4 (20/12/2026) — theo yêu cầu CEO lần 3
- Bỏ nhãn nội bộ khỏi ảnh/video người xem: cờ `--public` ở `tools/render_album.py`, `tools/render_reel.py`; bản gốc giữ nguyên, bản mới ở `assets/*/public/`; trạng thái kiểm chứng giữ trong `content/*.json` và `render_log.json`.
- N03-004: tạo `content/N03-004.json` (QA PASS), dựng album, gói review cuối `N03-004_FINAL_REVIEW.md`.
- N03-027, N10-007: giữ CHỜ, ứng viên nguồn thay thế ghi ở `WAITING_SOURCES.md` (chưa mở trực tiếp). Phát hiện mâu thuẫn "cấp đông lại" giữa báo Việt và nguồn nước ngoài, đã gắn cờ trong cụm N03-K08.
- Bảng 20 giọng `VOICE_SUMMARY_TABLE.md`; `CEO_DECISION_PACKAGE.md`; trang artifact cập nhật.
- Quyền truy cập: `SOURCE_ACCESS_REQUEST.md` gửi CEO; **allowlist chưa đổi**. `tools/keyword_collect.py` + `gap_queries.txt` sẵn sàng, chưa chạy (chưa có quyền). Test: 12 OK.
