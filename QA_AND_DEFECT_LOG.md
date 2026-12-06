# QA_AND_DEFECT_LOG
## S0 – english-teacher PR#3 @ 38f4362 – Verifier PASS (hb2-verifier-s0, 06/12)
0 Major, 4 Minor (m1 TU rows ghép ô; m2 thiếu spec dòng 7-12 & cây thư mục §8; m3 phân loại ASM-03/OD-02/07/08; m4 Q-01 gộp 4 khóa). Script: 109 ID, 100/100 trích khớp, 63 trích dẫn gap, 0 lỗi. Comment: PR3 issuecomment-7452087698.
## Gate Check G0 = OPEN có điều kiện (AU-4)
Registry khớp nguyên văn; 7 Blocker S0 đã có quyết định CEO 12:03. Điều kiện: chỉ mở baseline (spec SHA-256 dac97273…8ea8, registry @38f4362); Approved=0; mỗi TU vẫn phải đạt Readiness D03; không đụng FR-04/mastery/hosting/auth; không đánh dấu DoD đạt; head PR đổi thì kiểm lại.
Còn mở: R-1 (Major) Q-03 cấm công thức scoring nhưng DoD3/Exercise.scoring còn → PO làm rõ khi duyệt AC TU-05/06; R-2 CLI import [ĐỀ XUẤT]; R-3 DoD1 chưa đạt; R-4 gap đợt 2; R-5 gap-log chưa cập nhật theo CEO, spec chưa có trên integration.
## KT-01/02/04 – kien-tao PR#2 @ 72ac7fb – Verifier PASS (hb2-verifier-kt, 06/12)
Preparation workstream – not Pilot 2. 0 Major, 4 Minor (KI-40 không có ID riêng; PR-06 suy luận không nguồn; mitigation PR-02 là đề xuất Builder; Q-04 có ngoặc gợi ý). 33/33 mục Charter khớp, 13/13 câu hỏi [PENDING], CAP giữ UNKNOWN. Comment: PR2 issuecomment-7452101159.
## TU-00 – english-teacher PR#4 @ 9fb3d51 – Verifier PASS (hb3-verifier-tu00, 06/12)
0 Major, 3 Minor (thiếu bằng chứng git status sạch; bảng Spec vs Repo gộp §7/§8; rủi ro #5 gán Playwright cho TU-07 theo Rev 2.3). PR#3 vẫn ở 38f4362. Comment: PR4 issuecomment-7453236139.
## TU-01 – english-teacher PR#5 @ 17167bf – Verifier CONDITIONAL PASS (hb4-verifier-tu01, 06/12)
0 Major, 4 Minor (thiếu bảng 2–3 phương án/lớp theo AC TU-01; số gói quét lệch nhẹ 95 vs 92; @types/* UNKNOWN nhưng là MIT; metadata PR#4 vẫn ghi verifier_pass_sha pending). Điều kiện 3.6 đạt. Comment: PR5 issuecomment-7453304808.
## Gate Check G1 = BLOCKED (chờ CEO)
Lệch khung AU-4: L-1 axe-core & @axe-core/playwright MPL-2.0 (khung vừa yêu cầu axe vừa chỉ MIT/Apache/BSD/ISC); L-2 vite 8.4.1→lightningcss MPL-2.0, jsdom 31→lru-cache BlueOak-1.0.0; L-3 Playwright browsers UNKNOWN; telemetry UNKNOWN. Không nới license, không đổi khung.
## TU-02 – english-teacher PR#6 @ c221ba9 – Verifier PASS (hb5-verifier-tu02, 06/12)
0 Major, 5 Minor. Độc lập: npm ci sạch, typecheck 0, vitest 29/29, validate-content đúng, license-check OK; 16 fixture phản ví dụ (15 hỏng bị bắt đúng). Đúng 7 thực thể spec §7. Runtime chỉ zod (MIT); dev có MPL-2.0 (lightningcss) được CEO cho phép. M-1 mastery_state cố định not_evaluated; M-2 "đáp án đã duyệt" chưa có trạng thái; M-3 answer_key chỉ kiểm chặt cho bài chọn, Exercise thiếu content_version, enum là đề xuất; M-4 license-check đọc lockfile (đã đối chiếu); M-5 PR chồng. Comment: PR6 issuecomment-7453397149.
## Gate Check G2 = OPEN (7 thực thể + Verifier PASS), kèm điểm cần CEO xác nhận M-1
Spec §7 có mastery_state; schema giữ trường này cố định not_evaluated (khớp mặc định báo cáo 5.2). Quyết định G1 nêu "không triển khai mastery_state": nếu CEO hiểu là cấm cả trường thì G2 → BLOCKED.
## TU-03 – english-teacher PR#7 @ b85ed69 – Verifier PASS (hb6-verifier-tu03, 06/12)
0 Major, 5 Minor: m-1 decodeURIComponent không bắt lỗi (URL sai mã hóa → trắng trang, không lộ dữ liệu); m-2 đổi ngôn ngữ vi không cập nhật <html lang>; m-3 telemetry cây dev chưa rà (runtime sạch); m-4 trang lỗi dữ liệu không có banner fixture; m-5 PR chồng. Độc lập: vitest 46/46, Playwright 7/7 (Chrome hệ thống), axe 0 vi phạm (không tuyên bố WCAG), license-check OK. Comment: PR7 issuecomment-7453469293.
## TU-04 – english-teacher PR#8 @ 1a67d07 – Verifier PASS (hb7-verifier-tu04, 06/12)
0 Major, 4 Minor (schema TU-02 chấp nhận trùng `order`; alt ảnh placeholder vì schema không có trường alt; verifier_pass_sha cần ghi 1a67d07; vị trí block không lưu – T4-5). Độc lập: vitest 63/63, Playwright 11/11 (Chrome hệ thống), axe, build, license-check OK; chỉ request tới 127.0.0.1. Comment: PR8 issuecomment-7453716096.
## TU-05 – english-teacher PR#9 @ b8e5653 – Verifier PASS (hb7-verifier-tu05, 06/12)
0 Major, 5 Minor (typed_answer so khớp tuyệt đối sau NFC, không trim – PO chốt chính sách; Attempt.feedback_id chỉ ghi khi đúng 1 feedback (E-3); ordering dựa thứ tự authored (E-9); router.ts/App.tsx có thể xung đột nhẹ với PR#8; verifier_pass_sha cần ghi b8e5653). Độc lập: vitest 86/86, Playwright 8/8, ~45 khẳng định phản ví dụ, chạy lặp 200 lần xác định. Comment: PR9 issuecomment-7453735096.
## TU-06 – english-teacher PR#10 @ d705e5f – Verifier PASS (hb7-verifier-tu06, 06/12)
0 Major, 5 Minor: (1) fallback in-memory chỉ khi indexedDB undefined; IndexedDB mở lỗi thì không fallback/cảnh báo; (2) một record attempts hỏng làm cả Review lỗi; (3) touch đọc-sửa-ghi không nguyên tử (3 recordAttempt đồng thời → attempts=1); (4) attempt đã lưu nhưng cập nhật progress lỗi → bấm lại tạo attempt thứ hai; (5) fixture chưa có liên kết exercise–lesson (P-3), chưa xử lý versionchange/blocked. Độc lập: vitest 96/96, Playwright 9/9, axe 0, 0 request ngoài 127.0.0.1; runtime MIT+ISC (idb). Comment: PR10 issuecomment-7453812711.
