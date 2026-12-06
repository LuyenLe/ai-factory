# DECISION_LOG

Operational pilot – no Factory Acceptance claim. KIẾN TẠO: Preparation workstream – not Pilot 2.

## Phần 1 – Quyết định đã có

### 2026-12-06 – Phê duyệt đã ký (CEO, 06/12/2026) – chép nguyên văn từ prompt heartbeat
- AU-1..AU-6 được phê duyệt, không ngoại lệ: mức L2; không merge; G0/G1/G2 duyệt trước có điều kiện (G3, G4 vẫn của CEO); KIẾN TẠO chạy theo mức kích hoạt trong báo cáo; Option B cho D07; một heartbeat này.
- **N (số session làm việc tối đa mỗi ngày giờ Việt Nam; CEO giao việc phân bổ và đã duyệt bảng dưới; heartbeat không được đổi):** 06/12: trước 16:00 chỉ tối đa 2 session, cả ngày tối đa 6; 07/12 đến 10/12: 10 mỗi ngày; 11/12 đến 13/12: 6 mỗi ngày. Mục tiêu CEO: dùng hết quota tuần trước tối 10/12, nên trong ngày còn N thì mở việc sẵn sàng, tận dụng trần đồng thời (tối đa 2 Builder + 1 Verifier). Heartbeat không tính vào N.
- **Ngoại lệ của CEO cho H-07:** khi chạm hạn mức **tuần**, đặt `STOP_USAGE` và tạm dừng (không đóng băng). Khi một lượt heartbeat sau đó chạy được bình thường (nghĩa là hạn mức đã reset, CEO reset hoặc reset tự nhiên), xóa `STOP_USAGE` và tiếp tục. Tối đa 2 lần tiếp tục như vậy. Chạm hạn mức 5 giờ lần thứ hai trong một ngày vẫn tạm dừng đến lượt kế. Usage credits luôn tắt.

### 2026-12-06 – Ghi nhận vận hành (heartbeat)
- Charter KIẾN TẠO có `Status: DRAFT — Pending Founder Approval` → chỉ dùng cho discovery (KT-01..KT-04), không làm cơ sở PRD. `FOUNDER_DECISIONS.md` chỉ có mục A (CAP-1..6 `[APPROVED]`, chưa có mô tả).
- English Teacher: spec v1.0, Rev 2.3 có đủ. Repo greenfield.

### 2026-12-06 12:03 – CEO trả lời Q-01..Q-07 (PR english-teacher#3) – [APPROVED] trừ khi ghi khác
- Q-01 [APPROVED]: A rút gọn. Factory được đề xuất nhãn Must/Should/Could và Acceptance Criteria, gắn [ĐỀ XUẤT]; PO duyệt theo lô; chỉ mục PO duyệt mới thành Approved. Baseline = spec v1.0 trên english-teacher `origin/main` (docs/source/ENGLISH_TEACHER_MVP_SPEC_v1.0.md); CEO đồng bộ vào `integration` sau cửa sổ. GAP-20 không phải Blocker.
- Q-02 [APPROVED]: Không triển khai short written response trong MVP hiện tại. FR-04 và loại bài này giữ blocked / not implemented; không loại bỏ hay đổi phạm vi FR-04.
- Q-03 [APPROVED]: Chỉ lưu attempts và kết quả thô. Chưa làm mastery rules, mastery_state, review recommendation. Không tự đặt ngưỡng/công thức scoring.
- Q-04 [APPROVED]: A. Local-only, không hosting, không dịch vụ ngoài, chi phí định kỳ 0.
- Q-05 [APPROVED]: A. Một learner profile cục bộ, không đăng nhập, không backend, không admin web. CLI import = giải pháp kỹ thuật Factory đề xuất [ĐỀ XUẤT], chưa phải quyết định đã duyệt.
- Q-06 [APPROVED]: Giữ mặc định synthetic fixtures có nhãn. DoD-01 chưa đạt cho đến khi có approved sample content thực tế.
- Q-07 [APPROVED]: Giữ mặc định Stage 00–07 với nội dung UNKNOWN/placeholder cho đến khi có nguồn curriculum chính thức.
- Chỉ thị CEO: không đổi phạm vi spec; không tự đánh dấu DoD đạt khi chưa đủ điều kiện; không yêu cầu CEO/Founder duyệt lại mục đã chốt. Từ 16:00 theo N của ngày: mở Verifier cho PR english-teacher#3 và kien-tao#2, xét G0 theo AU-4, rồi tiếp tục các TU không bị chặn theo quyền đã cấp.
- Ghi chú vận hành: chưa phải 16:00 và đã dùng 2/2 session trước 16:00, nên chưa mở session mới. Trạng thái gap trong PR#3 (tệp docs/discovery/*) sẽ được cập nhật bởi session sau, không sửa trực tiếp ở nhánh `state`.

### Trạng thái gap/Blocker theo quyết định CEO (bảng điều hành; nguồn gốc vẫn là PR#3, chưa Verifier)
| Mục | Trạng thái |
|---|---|
| Q-01 / GAP-20 (baseline, vị trí spec) | Đã giải quyết [APPROVED]; không phải Blocker |
| Q-02 / FR-04 short written response | [APPROVED] blocked / not implemented |
| Q-03 mastery | [APPROVED] chỉ lưu thô; mastery_state = not_evaluated |
| Q-04 hosting/chi phí | [APPROVED] local-only |
| Q-05 profile/admin | [APPROVED]; CLI import [ĐỀ XUẤT] |
| Q-06 nội dung | [APPROVED] fixture; DoD-01 chưa đạt |
| Q-07 curriculum | [APPROVED] Stage 00–07 placeholder |
| Nhãn Must/Should/Could và AC của 109 mục | [ĐỀ XUẤT] chờ PO duyệt theo lô; Approved = 0 |
| Gap/Blocker còn lại ngoài Q-01..Q-07 | [PENDING]; G0 do Verifier đánh giá lúc ≥16:00 |

## Phần 2 – Decision Packet (chờ CEO)
(chưa có)

### Decision Packet (06/12 lượt 1)
- [ĐÃ TRẢ LỜI 06/12 12:03 – xem Phần 1] english-teacher PR#3 (S0): 22 gap, trong đó 7 Blocker; 7 câu hỏi PO (Q-01..Q-07) tại docs/discovery/blockers-and-questions.md. Spec chưa có trên `integration` (chỉ trên main) – Q-01. Registry dùng 6 loại (thêm "Source fact") – CEO/PO xác nhận. Điều kiện G0 ("không có Blocker mới") cần Verifier đánh giá; chưa mở cổng.
- kien-tao PR#2 (KT-01/02/04): 19 gap, 13 câu hỏi Founder [PENDING]; Charter còn DRAFT.

### 2026-12-06 (trước 16:00) – CEO điều chỉnh N [APPROVED]
- Hạn mức tuần reset 16:00. N trước 16:00 ngày 06/12 nâng từ 2 lên 4 (tổng cả ngày vẫn tối đa 6). Dùng 2 session mới cho hai Verifier độc lập: PR english-teacher#3 (S0) và PR kien-tao#2 (KT-01/02/04); xét G0 theo AU-4 khi Verifier xong. Không mở việc nào khác trước 16:00.
- Ghi chú vận hành: chạy hai Verifier tuần tự (trần đồng thời H-04(d) = 1 Verifier).

### 2026-12-06 (trước 16:00) – CEO điều chỉnh N lần 2 [APPROVED]
- N trước 16:00 ngày 06/12: 4 → 6 (tổng cả ngày tối đa 6; sau 16:00 hôm nay không mở thêm). Dùng 2 session còn lại cho TU-00 Recon rồi TU-01 ADR, trong phạm vi G0 (mở có điều kiện); ADR phải nằm trong khung AU-4 thì G1 mới mở. Chạm hạn mức tuần → tạm dừng theo ngoại lệ H-07.
- Ghi chú vận hành (heartbeat): theo báo cáo mục 3.6, PR con chỉ mở khi PR cha có Verifier PASS. Session thứ 6 sẽ được quyết định sau khi TU-00 xong: nếu TU-01 xây xếp chồng lên TU-00 chưa có Verifier PASS thì vi phạm 3.6, nên ưu tiên Verifier cho TU-00; TU-01 để lượt kế. Nêu rõ trong báo cáo.

### 2026-12-06 (trước 16:00) – CEO điều chỉnh N lần 3 [APPROVED]
- N hôm nay 6 → 8 để mở TU-01 (Builder rồi Verifier độc lập). Trước khi tạo nhánh TU-01 kiểm điều kiện PR con (3.6) với PR english-teacher#4. ADR phải nằm trong khung AU-4 (React+Vite+TS, JSON, local-first IndexedDB, Vitest/Playwright/axe, không hosting, chi phí 0, license MIT/Apache/BSD/ISC); trong khung → G1 mở, lệch → BLOCKED chờ CEO. Không mở việc khác. Sau 16:00 N vẫn 8, không mở thêm.
- Kiểm 3.6 lúc 2026-12-06T13:50:10+07:00: PR#4 open, head 9fb3d51 = verifier_pass_sha; PR#3 open, head 38f4362 = verifier_pass_sha; hợp lệ. TU-01 nhánh từ đầu nhánh PR#4.

### Decision Packet – G1 BLOCKED (06/12, TU-01 PR english-teacher#5) – [PENDING, chờ CEO]
1. Cho phép MPL-2.0 (axe-core, @axe-core/playwright; lightningcss qua Vite) và BlueOak-1.0.0 (lru-cache) làm dependency dev/test, hay yêu cầu thay thế (ví dụ Vite 7 không kéo lightningcss; bỏ axe)? AU-4 tự mâu thuẫn: yêu cầu axe nhưng chỉ cho MIT/Apache/BSD/ISC.
2. "Không API ngoài" chỉ áp dụng runtime ứng dụng hay cả mạng lúc dev (npm registry, tải trình duyệt Playwright)? (Q-A3)
3. R-1 (G0): Q-03 cấm công thức scoring nhưng spec §7 còn `score`/`best_score`; PO làm rõ trước TU-05/06.
- Hệ quả: GATE-G1 BLOCKED; TU-02..TU-08 chờ. Việc không bị chặn còn lại: KT chờ Founder; không có TU english-teacher nào ngoài chuỗi G1.

### 2026-12-06 – CEO quyết định G1 và điều chỉnh N [APPROVED] (trả lời Decision Packet G1)
1. License: cho phép MPL-2.0 và BlueOak-1.0.0 cho gói dev/test/build, dùng nguyên bản, không sửa mã (axe-core, @axe-core/playwright, lightningcss, lru-cache). Gói runtime của ứng dụng chỉ MIT, Apache-2.0, BSD, ISC. Không đổi Vite, không bỏ axe.
2. "Không API ngoài" chỉ áp dụng runtime ứng dụng (không API ngoài, không telemetry). Lúc phát triển được dùng npm registry, không dịch vụ ngoài khác; Playwright dùng Chrome hệ thống, không tải trình duyệt. Không telemetry phải kiểm chứng bằng rà gói; chưa kiểm chứng được thì UNKNOWN.
3. Q-03: `score`, `best_score` là trường dữ liệu thô, null/UNKNOWN khi chưa có quy tắc; `is_correct` chỉ cho bài có đáp án đã duyệt. Không công thức tổng hợp, ngưỡng mastery, mastery_state, gợi ý ôn tập.
- Hiệu lực: ADR TU-01 coi là nằm trong khung AU-4 theo ba điểm trên; **G1 = OPEN**. ADR đổi khỏi khung này thì BLOCKED lại chờ CEO. G2 vẫn theo AU-4 (7 thực thể + Verifier PASS).
- N hôm nay 8 → 12 (còn 4 session), thay mọi giới hạn "không mở thêm" trước đó. Dùng cho TU-02 (Builder rồi Verifier độc lập) và việc kế tiếp không bị chặn; tuân thủ trần đồng thời và mục 3.6. Từ 07/12 N theo bảng đã ký.
- Ghi chú vận hành: ADR-0001 (PR#5 @17167bf, CONDITIONAL PASS) không bị sửa để giữ verifier_pass_sha; các quyết định trên ghi ở đây và sẽ thành ADR bổ sung ở lượt sau. Kiểm 3.6 trước TU-02: PR#3 @38f4362, PR#4 @9fb3d51, PR#5 @17167bf đều open, head = verifier_pass_sha (xem lệnh kiểm).

### Decision Packet – G2 (06/12, PR english-teacher#6) – [PENDING, CEO xác nhận khi về, không chặn việc kế tiếp]
- M-1: giữ trường `mastery_state` (cố định `not_evaluated`, không logic) theo spec §7 và mặc định báo cáo 5.2, hay bỏ hẳn? Heartbeat coi G2 OPEN vì điều kiện AU-4 (7 thực thể + Verifier PASS) đạt; TU-03 (shell) không đụng trường này. Nếu CEO chọn bỏ → sửa TU-02 và chạy lại Verifier.
- Đề xuất Builder cần PO duyệt: định dạng Exercise.feedback, metadata.exercise_id, qa_approved_lessons, các enum; thiếu content_version cho Exercise.

### 2026-12-06 14:30 – CEO cập nhật chính sách số session [APPROVED] (thay bảng N cũ)
- 06/12 đến hết 10/12: không đặt trần số session/ngày. Mỗi lượt mở mọi việc sẵn sàng (phụ thuộc xong, 3.6 đạt, không bị chặn) đến trần đồng thời (2 Builder + 1 Verifier). Chỉ dừng vì: hết việc sẵn sàng, cổng chờ CEO, hoặc STOP_USAGE. Không tạo việc ngoài registry để tiêu quota. 11/12–13/12: tối đa 6 session/ngày (giờ VN). Vẫn ghi mỗi session vào RUN_LEDGER.csv.
- H-07: ngoại lệ tiếp tục sau chạm hạn mức tuần nâng lên tối đa 3 lần.
- Kiểm 3.6 lượt 7 (2026-12-06T14:24:48+07:00): PR#3..#7 open, head = verifier_pass_sha (38f4362, 9fb3d51, 17167bf, c221ba9, b85ed69). TU-04 và TU-05 cùng parent PR#7.
- Kiểm 3.6 trước TU-06 (2026-12-06T14:31:51+07:00): PR#3..#7, #9 open, head = verifier_pass_sha (b8e5653 cho #9). TU-06 xếp chồng trên PR#9. Lưu ý: TU-07 phụ thuộc cả TU-04 (PR#8) và TU-06 (PR#9 chain) — hai nhánh song song; cần Planner quyết cách hợp nhất (nhánh con merge nhánh kia, không force-push).

### Quyết định vận hành – TU-07 hai cha (2026-12-06T14:38:52+07:00) [ADR vận hành, đảo ngược được]
- TU-07 phụ thuộc TU-04 (PR#8 @1a67d07, nhánh con của PR#7) và TU-06 (PR#10 @d705e5f, chuỗi PR#9→#7). Hai nhánh song song cùng từ PR#7. Nhánh TU-07 tạo từ đầu PR#10 (parent_pr = 10), rồi cập nhật bằng **git merge** đầu PR#8 (không force-push, không merge PR nào; chỉ trên nhánh claude/* của chính task), giải xung đột (router.ts/App.tsx đã được Verifier cảnh báo) tối thiểu và ghi lại. depends_on gồm cả PR#8 @1a67d07. Verifier phải kiểm cả hai điều kiện 3.6 và kết quả hợp nhất. Nếu hợp nhất cần đổi hành vi của TU-04/TU-05/TU-06 ngoài xung đột cơ học → dừng, ghi Decision Packet.

### Decision Packet – TU-07 (06/12, PR english-teacher#11) – [PENDING, CEO/PO]
- OBS-1 (khoảng trống tích hợp): block `exercise` trong lesson player vẫn là stub (T4-3/E-11) và shell không có liên kết điều hướng tới `#/exercises`; người học chưa đi được player→exercise bằng UI. Cần PO quyết cách nối (ngoài phạm vi TU-04/05 hiện tại).
- G-01: DoD#1/Product Acceptance BLOCKED chờ approved sample content. G-10 (ngưỡng tải mobile) và G-11 (chuẩn accessibility) vẫn [ĐỀ XUẤT]; PO đặt ngưỡng.
- Policy gợi ý: typed_answer chuẩn hóa (trim/hoa-thường), quy tắc chọn feedback (E-3), rule `completed` (P-2), export/import tiến độ (P-9) — chờ PO.
- Auditor khác hãng cho TU-02/05/07 chưa chạy (dời khi CEO về).

## M-1 — mastery_state
- Quyết định (CEO/PO, 06/12/2026 16:32): [APPROVED] giữ trường `mastery_state` với giá trị cố định `not_evaluated` trong MVP.
- Phạm vi: không thêm quy tắc đánh giá mức thành thạo; không đánh dấu DoD nào đạt. Quy tắc thật chờ PO duyệt sau.
- Tác động: không sửa TU-02, không chạy lại Verifier cho chuỗi PR #3..#12.
- Ghi bởi heartbeat theo thông báo của CEO trong phiên; STATE vẫn COMPLETE.

## MERGE-1 — CEO phá cửa sổ merge (06/12/2026 16:40, +07)
- Quyết định (CEO, trong chat): [APPROVED] tắt ruleset `no-merge-window` ở english-teacher và kien-tao, yêu cầu Claude merge các PR đã Verifier PASS.
- english-teacher (base `integration`, merge commit, không squash): #3, #4, #5, #6, #7, #8 theo thứ tự. #9 xung đột cơ học với #8 đã biết, nên merge thẳng #11 ghim đúng head `83f0ebb` (đúng head Verifier PASS); #9 và #10 tự chuyển sang merged. Sau đó #12 (handover) @ `394556f`. `integration` @ `3719503`.
- kien-tao (base `main`): #2 @ `72ac7fb` đã merge.
- Không merge: PR smoke #1 (cả hai repo), #2 hb2d của english-teacher.
- Cập nhật cho HANDOVER_REPORT: câu "chưa PR nào được merge" không còn đúng sau mục này.
- Chưa làm: chạy lại npm ci/test (kỳ vọng 133), test:e2e (kỳ vọng 20) trên `integration` mới; bật lại ruleset (việc của CEO); G3/G4; tắt heartbeat trước 14/12.
