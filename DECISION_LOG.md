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

## CEO/Founder — Quyết định BANYA Q-01..Q-13 (06/12/2026 17:13, +07) [APPROVED bởi CEO, nguyên văn từ chat]
> Ghi bởi phiên chat theo chỉ thị của CEO. Mọi mục dưới đây là quyết định của CEO/Founder; heartbeat đọc mục này để mở lại KT-05..08. Cấm tự phê duyệt kiến trúc, bảo mật, ngân sách AI, G1.

Tôi thống nhất phương án xử lý các câu hỏi BANYA như sau:

**Q-01 — Sáu năng lực cốt lõi**
Sử dụng bản dự thảo 6 năng lực GPT-6 đề xuất trong cuộc trao đổi này làm bản nháp chính thức để Founder review và duyệt câu chữ. Không tự thay đổi ý nghĩa triết lý.

**Q-02:** Chấp nhận Product Charter hiện tại làm baseline chính thức. Các thay đổi sau này phải theo quy trình change control.

**Q-03:** MVP đầu tiên chỉ phục vụ Founder. Không tài khoản, không đăng nhập, không thu phí, không phát hành cho người dùng khác. PRD đề xuất danh sách tính năng cụ thể, Founder duyệt trước khi triển khai.

**Q-04:** Áp dụng nguyên tắc local-first:
- Dữ liệu thuộc quyền kiểm soát của Founder.
- Không tự động gửi dữ liệu cá nhân lên cloud hoặc dịch vụ bên ngoài.
- Không đưa dữ liệu thật vào repository, đặc biệt repository công khai.
- Founder có quyền xuất và xóa dữ liệu.
- Phương án đồng bộ giữa thiết bị, backup, encryption và recovery phải được thiết kế, kiểm chứng trước khi phê duyệt kiến trúc.
- Không mặc định rằng chỉ một thiết bị là phương án lưu trữ cuối cùng.

**Q-05:** Chọn cấu trúc thử nghiệm 6 tuần:
- 2 tuần TU-07: kiểm chứng Creator Loop thủ công.
- 4 tuần Self-Pilot ứng dụng: chỉ bắt đầu sau khi TU-07 và các approval gate liên quan được thông qua.
Không ép người dùng hoàn thành đủ 7 bước hoặc ghi chép hằng ngày. Thiếu dữ liệu phải ghi nhận là chưa đủ dữ liệu, không tự kết luận thất bại.

**Q-06:** Giữ các nguyên tắc cấm trong Product Charter và bổ sung:
- Không chẩn đoán hoặc đưa lời khuyên y tế/tâm lý thay chuyên gia.
- Không phủ nhận cảm xúc hoặc dùng trạng thái cơ thể để mặc định bác bỏ vấn đề thực tế.
- Không thao túng cảm xúc, tạo sự phụ thuộc vào AI hoặc ép duy trì streak.
- Không sử dụng dữ liệu cá nhân ngoài mục đích đã được Founder đồng ý.
- Không tự mở rộng tính năng, phát sinh chi phí hoặc sử dụng dịch vụ trả phí khi chưa được duyệt.

**Q-07:** Chưa đặt KPI sản phẩm cứng. Self-Pilot vẫn cần chỉ số quan sát và bằng chứng hành vi, nhưng không biến chỉ số thành áp lực sử dụng.

**Q-08:** Chuyên gia phù hợp phải review nội dung và Safety Gate trước khi bật AI Coach. Bắt buộc có thẩm định phù hợp trước khi mở rộng cho người dùng khác. TU-03 vẫn là blocker theo governance hiện tại.

**Q-09:** Xác nhận BANYA là pilot thứ hai của AI Project Factory, sau English Teacher. Phân biệt rõ Factory Pilot với Self-Pilot của sản phẩm.

**Q-10:** Chỉ Founder sử dụng trong MVP và Self-Pilot. Mở rộng đối tượng người dùng phải có quyết định riêng.

**Q-11:** Ưu tiên PWA, mobile-first, hỗ trợ sử dụng trên điện thoại và máy tính. Chưa phê duyệt công nghệ lưu trữ, hosting, VPN hoặc cơ chế đồng bộ cho đến khi hoàn thành kiểm chứng kỹ thuật và bảo mật.

**Q-12:** Không phát sinh chi phí định kỳ trong Self-Pilot. Mọi chi phí API AI, hosting hoặc dịch vụ bên ngoài cần được Founder duyệt riêng trước khi sử dụng.

**Q-13:** Chỉ sử dụng nguồn lực còn dư sau RUVENIX, không đặt deadline cứng và không làm ảnh hưởng ưu tiên RUVENIX.

### Yêu cầu tiếp theo (CEO)
1. Cập nhật các câu trả lời được Founder chấp nhận vào FOUNDER_DECISIONS và các tài liệu liên quan.
2. Phân biệt APPROVED, PROPOSED và OPEN.
3. Không tự phê duyệt các quyết định kiến trúc, bảo mật, ngân sách AI hoặc triển khai G1.
4. Hoàn thiện PRD ở mức tài liệu để Founder review.
5. Chưa viết code, chưa bật AI Coach, chưa đưa dữ liệu thật vào hệ thống.
6. Báo cáo các mâu thuẫn hoặc dependency còn tồn tại, không tự giải quyết bằng cách thay đổi quyết định của Founder.
Dừng sau khi hoàn thành tài liệu và báo cáo, chờ Founder review.

### Ghi chú vận hành cho heartbeat (phiên chat ghi, không phải quyết định của CEO)
- Phạm vi: KT-05..08 chỉ ở mức tài liệu (FOUNDER_DECISIONS B–F, PRD, UX ở mức mô tả). Không code, không bật AI Coach, không dữ liệu thật, không phê duyệt kiến trúc/bảo mật/ngân sách AI/G1.
- Q-01 chưa ghi được nguyên văn: "bản dự thảo 6 năng lực GPT-6 đề xuất" không nằm trong repo hay nhánh state. Ghi mô tả CAP-1..6 là [PENDING] (chờ CEO dán bản dự thảo); không tự viết. Khi có bản dự thảo thì gắn [PROPOSED] chờ Founder duyệt câu chữ.
- Q-08 nhắc "TU-03" và Q-05 nhắc "TU-07 / Creator Loop": các mã này không có trong registry kien-tao (chỉ có KT-01..08) và không có định nghĩa trong nguồn. Ghi là dependency chưa rõ (trùng mã TU của english-teacher), không đoán nghĩa.
- Q-09 xác nhận BANYA là Pilot 2, nhưng các tài liệu hiện ghi "Preparation workstream – not Pilot 2": báo cáo mâu thuẫn, không tự sửa nhãn trước khi CEO chốt.
- Phân loại: Q-02..Q-13 do CEO duyệt = [APPROVED]; PRD, danh sách tính năng, phương án đồng bộ/backup/encryption = [PROPOSED]; còn lại = [OPEN].

## CEO — Chỉ thị điều phối BANYA song song (06/12/2026 17:17, +07) [APPROVED bởi CEO, tóm lược trung thành từ chat; CAP nguyên văn]
Thay thế các ghi chú vận hành 17:13 ở ba điểm Q-01, mã TU/KT và Q-09. Phần còn lại của khối 17:13 vẫn hiệu lực.

### Điều phối
- 06–13/12: English Teacher (workstream triển khai chính) và BANYA (workstream chuẩn bị sản phẩm, KHÔNG phải triển khai code ứng dụng) chạy song song để dùng hết quota trước đợt reset ~10/12. Thứ tự chiến lược không đổi: English Teacher → BANYA/KIẾN TẠO → RUVENIX.
- CEO không điều phối từng task. Ưu tiên việc cần nhiều reasoning/nghiên cứu/tài liệu trước reset. Không tạo tài liệu trùng lặp chỉ để tăng khối lượng. Việc độc lập vẫn chạy khi một task bị chặn; "chưa được duyệt" khác "không làm được".
- Nhãn: APPROVED = Founder đã duyệt; PROPOSED = được nghiên cứu/soạn thảo nhưng chưa là quyết định; OPEN = cần Founder trả lời; BLOCKED = chỉ khi một việc cụ thể thực sự không thể tiếp tục.

### Q-01 — Sáu năng lực (PROPOSED — PENDING FOUNDER APPROVAL), nguyên văn:
- CAP-1 — Tự nhận thức: Nhận biết cảm xúc, suy nghĩ, nhu cầu, giá trị, điểm mạnh, giới hạn và các khuôn mẫu hành vi của bản thân.
- CAP-2 — Chấp nhận thực tại: Nhìn nhận sự việc như nó đang diễn ra, phân biệt sự thật với diễn giải, chấp nhận những điều ngoài khả năng kiểm soát mà không phủ nhận cảm xúc hay khó khăn thực tế.
- CAP-3 — Tự điều chỉnh: Nhận biết trạng thái bản thân và từng bước điều chỉnh cảm xúc, suy nghĩ, phản ứng, năng lượng và hành vi phù hợp với hoàn cảnh.
- CAP-4 — Trách nhiệm với lựa chọn: Nhận diện điều mình có thể kiểm soát, chủ động chịu trách nhiệm với lựa chọn và hành động của bản thân mà không tự đổ lỗi cho những điều ngoài quyền kiểm soát.
- CAP-5 — Học hỏi và phát triển liên tục: Học từ trải nghiệm, phản hồi và sai lầm để từng bước mở rộng hiểu biết, năng lực và khả năng thích nghi.
- CAP-6 — Chủ động kiến tạo cuộc sống: Xác định cuộc sống mình mong muốn, chuyển hóa giá trị và mục tiêu thành lựa chọn, hành động cụ thể, liên tục điều chỉnh hướng đi từ trải nghiệm thực tế.
Không dừng PRD/discovery để chờ duyệt câu chữ; mọi tài liệu dùng nội dung này phải giữ nhãn PROPOSED.

### Q-05/Q-08 — mã công việc
- BANYA dùng mã KT-01..KT-08 của chính dự án. CẤM nhập TU-03, TU-07 của English Teacher; mọi chỗ trong khối 17:13 nhắc "TU-07"/"TU-03" phải đọc là chưa gán mã KT, không suy diễn.
- Đối chiếu KT hiện có và xác định việc chuẩn bị cho: (a) thử nghiệm Creator Loop thủ công 14 ngày, (b) Self-Pilot ứng dụng 4 tuần, (c) thẩm định chuyên môn và Safety Gate trước khi bật AI Coach. Không tự suy diễn nội dung các mã KT; nếu chưa có task phù hợp thì đề xuất mã mới theo quy ước KT.
- Phương án Q-05 và Q-08 giữ PROPOSED chờ Founder; vẫn chuẩn bị tài liệu độc lập không phụ thuộc.

### Q-09 — nhãn Pilot
- GIỮ nhãn "Không phải Pilot 2" (Preparation workstream – not Pilot 2). BANYA là dự án thứ hai trong trình tự sản phẩm sau English Teacher, KHÔNG đồng nghĩa Pilot 2 của Factory. Không đổi nhãn Pilot. (Thay mục "báo mâu thuẫn Q-09" ở khối 17:13.)

### Nhóm việc BANYA được phép tiến hành (mức tài liệu)
PRD và truy vết về Charter; User Journey và Creator Loop; phân tích chức năng Core MVP và AI MVP; Data Flow, Threat Model, Privacy và Security Design; test cases và Safety Gate Test Matrix; kế hoạch Self-Pilot và bộ công cụ thử nghiệm thủ công; kiểm tra nhất quán tài liệu/dependency/acceptance criteria/backlog; phân tích rủi ro và mâu thuẫn.
Vẫn cấm: code ứng dụng, bật AI Coach, dữ liệu thật, tự duyệt kiến trúc/bảo mật/ngân sách AI/G1, biến PROPOSED thành quyết định.

### Báo cáo CEO (cuối đợt hoặc khi hoàn tất)
Một báo cáo gộp, tách riêng: (1) tiến độ English Teacher, (2) tiến độ BANYA, (3) việc xong trước reset, (4) việc đang làm và dependency, (5) quyết định thực sự cần Founder duyệt, (6) rủi ro và việc chưa xác minh được, (7) kế hoạch sau reset. Chỉ nêu deliverable cụ thể, không báo chung chung; không hỏi lặp từng bước nhỏ.

### Vai trò
Claude Web (phiên chat) = Orchestrator; Claude VS = Builder; GPT-6 = Independent Reviewer; Gemini = Independent Verifier khi cần.

## CEO — Quyết định gói English Teacher A1–A7 (06/12/2026 17:31, +07) [APPROVED, nguyên văn từ chat]
CEO xác nhận quyết định cho gói English Teacher S0:

1. Đồng ý thêm liên kết từ khối bài tập trong bài học sang màn bài tập. Không thay đổi cách chấm.
2. Đồng ý chuẩn hóa đáp án: loại bỏ khoảng trắng thừa, không phân biệt hoa/thường, giữ nguyên dấu câu.
3. Đồng ý ưu tiên phản hồi riêng của đáp án sai nếu nội dung đã được duyệt; nếu không có thì dùng phản hồi chung của bài. Không tự tạo nội dung giáo dục.
4. Đồng ý tính bài học hoàn thành khi người học chủ động bấm "Hoàn thành" sau khi xem hết nội dung. Không phụ thuộc điểm.
5. Đồng ý MVP chỉ hỗ trợ xuất tiến độ JSON. Chức năng nhập để sau.
6. Accessibility: WCAG 2.1 AA. Performance target: màn hình đầu tiên có thể tương tác trong tối đa 3 giây trên điện thoại Android tầm trung, mạng 4G, tải lạnh.
7. Đồng ý giao diện tiếng Việt, nội dung học tiếng Anh.

Cho phép bổ sung TU-09 đến TU-11 tương ứng với các quyết định trên và triển khai trong phạm vi được duyệt.
Yêu cầu thực hiện:
- Ghi nhận nguyên văn các quyết định vào DECISION_LOG.md.
- Đánh dấu các nội dung trên là [APPROVED].
- Không tự mở rộng phạm vi hoặc thay đổi các yêu cầu khác trong spec.
- Mỗi TU phải có Builder và Verifier độc lập; chỉ báo PASS khi có bằng chứng kiểm thử.
- Những phần phụ thuộc nội dung giáo dục chưa được duyệt tiếp tục BLOCKED.
- Câu hỏi phát sinh sau 22:00 đưa vào "Chờ CEO khi về", gắn [ĐỀ XUẤT]; không coi là quyết định đã duyệt.
- Tiếp tục các công việc độc lập, không chờ các câu hỏi chưa được trả lời.
Đây là phê duyệt cho 7 quyết định trên, không phải phê duyệt G3, G4 hoặc toàn bộ nghiệm thu dự án.

### Phân công TU (phiên điều phối ghi; ánh xạ quyết định → TU, không thêm phạm vi)
- **TU-09** = quyết định 1 và 4: liên kết khối `exercise` → màn bài tập (không đổi cách chấm); nút "Hoàn thành" chủ động sau khi xem hết nội dung, không phụ thuộc điểm (giải OBS-1, P-2).
- **TU-10** = quyết định 2 và 3: chuẩn hóa `typed_answer` (trim và gộp khoảng trắng thừa, không phân biệt hoa/thường, giữ dấu câu); chọn feedback: ưu tiên phản hồi riêng của đáp án sai nếu nội dung đã duyệt có, nếu không dùng phản hồi chung của bài. Dùng fixture tổng hợp "NOT EDUCATIONAL CONTENT"; phần phụ thuộc nội dung giáo dục chưa duyệt tiếp tục BLOCKED, không tự viết nội dung.
- **TU-11** = quyết định 5, 6, 7: xuất tiến độ JSON do người dùng chủ động (không nhập); giao diện tiếng Việt, nội dung học tiếng Anh; kiểm WCAG 2.1 AA bằng axe cộng kiểm tay và mục tiêu hiệu năng (màn hình đầu tương tác ≤3 giây, Android tầm trung, 4G, tải lạnh). Bằng chứng hiệu năng: mô phỏng (CPU throttle và hồ sơ mạng 4G, Playwright/Chrome hệ thống); nếu không có thiết bị thật thì ghi rõ "mô phỏng", không tuyên bố đạt trên thiết bị thật; không tuyên bố tuân thủ WCAG ngoài kết quả công cụ và kiểm tay đã ghi. TU-11 phụ thuộc TU-09 và TU-10 (hai cha: dùng git merge như TU-07, không force-push, giải xung đột cơ học tối thiểu).
- Điều kiện 3.6 cho TU-09 và TU-10: các PR #3..#12 đã được CEO yêu cầu merge vào `integration` @37195033325afdccce8f5f9561ab7f53f7248567 (06/12 16:40, mục MERGE-1). Nhánh TU mới tạo từ `integration` hiện tại, base_branch=integration, PR nhắm `integration`; registry cũ vẫn ghi "verified_pr_open" cho TU trước đó: coi là đã merge, không phải việc còn mở.
- TU-09 và TU-10 có thể chạy song song (2 Builder); Verifier độc lập cho từng TU; TU-11 sau khi cả hai Verifier PASS. Mỗi PASS phải kèm bằng chứng kiểm thử (lệnh, kết quả, SHA).
- Không đổi spec, không mở G3/G4/DoD, không đánh dấu DoD đạt.

## Chờ CEO khi về — bổ sung hb8 (06/12/2026 ~18:20)
- [ĐỀ XUẤT] TU-10 (PR #14) thêm trường tùy chọn `FeedbackItem.for_wrong_answer` vào content contract để gắn phản hồi riêng cho đáp án sai (schema hiện không có chỗ). Tương thích ngược. Chờ CEO xác nhận; chưa coi là quyết định.
- TU-09 (PR #13) CONDITIONAL PASS: cần sửa dòng bảng OBS-1 trong docs/handover/open-items.md.

## Chờ CEO khi về — bổ sung hb9 (06/12/2026 ~20:20)
- kien-tao PR #3 (KT-05..08 tài liệu) chờ Verifier. Báo cáo Builder: Charter còn "DRAFT" dù Q-02 chấp nhận baseline (F-08); "7 bước" Creator Loop chưa có định nghĩa (F-03 OPEN); tên CAP-4/CAP-6 khác nhau giữa mục A và A2 (F-07); Readiness Report ghi kien-tao private nhưng repo đang public; cần xác nhận cho KT-09..KT-12 chạy tiếp (F-09). [ĐỀ XUẤT] chạy tiếp KT-09..12 ở mức tài liệu; chưa coi là quyết định.
- english-teacher PR #14 (TU-10) PASS; 3 Minor: Attempt.feedback_id nay ghi cả khi đáp án đúng (đổi hành vi so với TU-05, cần PO xác nhận); for_wrong_answer vẫn [ĐỀ XUẤT].

## Làm rõ điều phối (phiên điều phối, 06/12/2026 20:55, +07) — theo chỉ thị CEO 17:13 và 17:17, không thêm quyền mới
- **KT-09..KT-12:** CEO đã cho phép (17:17) đề xuất mã mới theo quy ước KT và tiếp tục chuẩn bị tài liệu độc lập. Vậy KT-09..12 được chạy ở **mức tài liệu**, không cần chờ xác nhận thêm; mã vẫn là [ĐỀ XUẤT] chờ Founder xác nhận khi về. Bỏ mục "cần xác nhận cho KT-09..12 chạy tiếp" khỏi danh sách chờ CEO (giữ dòng xác nhận mã, không chặn việc).
- **Charter:** CEO đã chấp nhận Charter hiện tại làm baseline chính thức (Q-02 [APPROVED], 17:13). Cho phép sửa **chỉ dòng trạng thái** của `CHARTER.md` thành "APPROVED — baseline chính thức (CEO, 06/12/2026, Q-02); thay đổi sau này theo change control", qua nhánh `claude/*` và PR nhắm `main`, không merge, không đổi nội dung nào khác. Ghi nhận Q-02 vào FOUNDER_DECISIONS mục B..F theo nhãn APPROVED/PROPOSED/OPEN.
- TU-11 vẫn chỉ chạy sau khi TU-09 và TU-10 cùng PASS.

## Chờ CEO khi về — bổ sung hb10 (06/12/2026 ~22:15)
- TU-09 (english-teacher PR #13) Verifier PASS @5d499d0; TU-10 PASS trước đó; TU-11 mở.
- kien-tao PR #4 (KT-09, head 498b44c) và PR #5 (KT-12, head a63b97d) chờ Verifier; câu hỏi OPEN-09-01..07 và O-01..O-08 nằm trong tài liệu; [ĐỀ XUẤT] mã KT-09..12 chờ Founder xác nhận; chưa coi là quyết định.
- kien-tao PR #3 (KT-05..08) Verifier CONDITIONAL PASS @e3f1d57 (không chặn): C1 B-07 APPROVED vs PROPOSED của Q-05/Q-08; C2 ID F-01..F-08 trùng giữa tính năng PRD và câu hỏi mở; C3 F-08/F-09 lỗi thời sau làm rõ 20:55; C4 nhắc AU-4 G1. Cần một vòng sửa của Builder.
- TU-11 Builder đang chạy (hb10); PR sẽ báo ở lượt sau.
- TU-11 Builder xong: english-teacher PR #15 (head 586a419, đích integration, cha #13 và #14), chờ Verifier độc lập. Hiệu năng là mô phỏng (median ~1.1 s); chưa đo thiết bị thật, chưa kiểm screen reader thật. [ĐỀ XUẤT] chờ PO: tên/định dạng tệp xuất v1 và UI mặc định tiếng Việt; câu chữ nhãn tiếng Việt chưa duyệt.

## Chờ CEO khi về — bổ sung hb11 (06/12/2026 ~23:00)
- english-teacher PR #15 (TU-11) Verifier CONDITIONAL PASS @586a419: 152 vitest, 27 e2e, axe 0 vi phạm trên 21 route; hiệu năng là mô phỏng; Minor C1: tệp docs/evidence/TU-07-lcp.json lẫn trong diff (cần Builder hoàn nguyên). [ĐỀ XUẤT] tên/định dạng tệp xuất v1 và UI mặc định tiếng Việt chờ PO.
- kien-tao PR #3: Builder đã sửa C1–C4, head 134ff57, chờ Verifier re-verify.
- kien-tao PR #6 (KT-10, head bd77810) Builder xong, chờ Verifier; OPEN-10-01..08 trong tài liệu; mã KT-10 [ĐỀ XUẤT] chờ Founder.

## Chờ CEO khi về — bổ sung hb12 (06/12/2026 ~23:15)
- kien-tao PR #3 (KT-05..08) Verifier PASS @134ff57 (QA comment 7460437908); việc sửa dòng Status của CHARTER.md vẫn cần PR riêng.
- english-teacher PR #15 (TU-11): Builder đã hoàn nguyên TU-07-lcp.json, head 9b1dabc, 152 vitest pass; chờ Verifier re-verify.
- kien-tao PR #7 (KT-11, head 03dc585) Builder xong, chờ Verifier; OPEN-11-01..11 trong tài liệu (chuyên gia thẩm định, phạm vi AI Coach, người quyết tiêu chí đạt, nơi lưu hồ sơ vì repo public, nguồn lực); mã KT-11 [ĐỀ XUẤT] chờ Founder.
- Chờ Verifier: kien-tao PR #4, #5, #6, #7 và english-teacher PR #15.

## Chờ CEO khi về — bổ sung hb13 (06/12/2026 ~23:20)
- english-teacher PR #15 (TU-11) Verifier PASS @9b1dabc (QA comment 7460481771): vitest 152/152, e2e 27/27, axe 0 vi phạm trên 21 route; hiệu năng là mô phỏng; chưa kiểm screen reader/thiết bị thật. [ĐỀ XUẤT] tên/định dạng tệp xuất v1 và UI mặc định tiếng Việt vẫn chờ PO.
- Còn chờ Verifier: kien-tao PR #4, #5, #6, #7.

## Chờ CEO khi về — bổ sung hb14 (07/12/2026 ~00:15)
- kien-tao PR #4 (KT-09, head 498b44c) Verifier CONDITIONAL PASS (QA comment 7461355285): C1 tham chiếu mã F-xx sai (câu hỏi mở phải là OQ-xx; F-09 không tồn tại); C2 Q-05 bị liệt vào căn cứ [APPROVED] trong khi CEO giữ PROPOSED. Cần một vòng sửa của Builder (không chặn việc khác).
- Còn chờ Verifier: kien-tao PR #5, #6, #7.

## Chờ CEO khi về — bổ sung hb15 (07/12/2026 ~01:15)
- kien-tao PR #4 (KT-09): Builder đã sửa C1/C2, head b1759a0, chờ Verifier re-verify.
- kien-tao PR #5 (KT-12) Verifier CONDITIONAL PASS @a63b97d (QA comment 7462228935): C1 mã F-xx sai (phải OQ-xx); C2 ghi rõ nguồn PR #3 @134ff57. Cần một vòng sửa của Builder (không chặn việc khác).
- Còn chờ Verifier: kien-tao PR #6, #7 (và re-verify PR #4).

## Chờ CEO khi về — bổ sung hb16 (07/12/2026 ~02:15)
- kien-tao PR #6 (KT-10, head bd77810) Verifier CONDITIONAL PASS (QA comment 7463115386): C1 mã F-xx sai (phải OQ-xx), C2 tiền tố T-xx lẫn giữa KT-09 và KT-12, C3 ghi chú Q-05 là tóm lược. Cần một vòng sửa của Builder (không chặn việc khác).
- kien-tao PR #5 (KT-12): Builder đã sửa C1/C2, head c329a8a, chờ Verifier re-verify.
- Còn chờ Verifier: kien-tao PR #7 (KT-11), re-verify PR #4 (head b1759a0) và PR #5.

## Chờ CEO khi về — bổ sung hb17 (07/12/2026 ~03:15)
- kien-tao PR #7 (KT-11, head 03dc585) Verifier CONDITIONAL PASS (QA comment 7464032869): C1 nhãn Q-08 mơ hồ; C2 SG-13 dẫn nhầm C-06; C3 tiêu đề §1 nên ghi "tóm lược trung thành". Cần một vòng sửa của Builder.
- kien-tao PR #6 (KT-10): Builder đã sửa C1–C3, head 079a801, chờ Verifier re-verify.
- Còn chờ Verifier: re-verify kien-tao PR #4 (b1759a0), #5 (c329a8a), #6 (079a801).

## Chờ CEO khi về — bổ sung hb18 (07/12/2026 04:09)
- kien-tao PR #4 (KT-09), #5 (KT-12), #6 (KT-10) Verifier PASS ở head b1759a0 / c329a8a / 079a801; chỉ tài liệu. Cả ba phụ thuộc PR #3 chưa merge (CEO merge #3 trước hoặc cùng đợt rồi rà ID). Mã KT-09..12 vẫn [ĐỀ XUẤT] chờ Founder.
- kien-tao PR #7 (KT-11): Builder đã sửa C1–C4, head 3779765, chờ Verifier re-verify (lượt sau).

## Chờ CEO khi về — bổ sung hb19 (07/12/2026 05:11)
- kien-tao PR #7 (KT-11) Verifier PASS @3779765 (QA comment 7465879103); C1–C4 đã sửa đúng, chỉ tài liệu. Mọi task đã verified_pr_open hoặc blocked; không còn việc sẵn sàng. STATE=COMPLETE. Không PR nào được merge; CEO merge theo thứ tự phụ thuộc (kien-tao #3 trước #4–#7) và xóa heartbeat (hạn 14/12/2026).

## MERGE-2 — 14/12/2026 21:50 (Claude, theo lệnh CEO 21:35: "có thể merge english và kien-tao")
- english-teacher: PR #13 (head 5d499d0, đúng verifier_pass_sha) merged vào `integration`. PR #14 và #15 xung đột một khối trong `docs/handover/open-items.md` sau khi #13/#14 merge; Claude giải cơ học (giữ các dòng đã [APPROVED] của TU-10 và TU-11, không đổi nội dung), đẩy một merge commit vào nhánh PR rồi merge. Head của #14 và #15 vì vậy KHÁC verifier_pass_sha (chỉ khác commit giải xung đột, tài liệu); không chạy lại Verifier.
- kien-tao: PR #3..#7 merged vào `main` đúng head đã Verifier PASS.
- Không merge `integration` vào `main` (CEO chưa yêu cầu). Charter vẫn DRAFT trên main.
- `no-merge-window` đang disabled (CEO tắt); cần CEO bật lại.

## CEO — 14/12/2026 22:24 (ghi bởi Claude theo nguyên văn ý CEO)
- Việc 1: CEO báo đã bật lại ruleset `no-merge-window`.
- Việc 2: CEO đồng ý sửa dòng Status của CHARTER (kien-tao). Claude mở PR #8 (chỉ đổi dòng Status); CEO duyệt và merge.
- Việc 3 (mã KT-09..KT-12) và việc 4 (english-teacher: tên trường `for_wrong_answer`; tên/định dạng tệp xuất v1; `feedback_id` ghi cả khi đáp án đúng): CEO "nếu không gây ảnh hưởng gì thì duyệt". Claude đánh giá: chỉ là tên gọi/tùy chọn tương thích ngược, sản phẩm chưa phát hành, local-only → [APPROVED có điều kiện: nếu sau này phát hiện ảnh hưởng thì quay lại hỏi CEO]. Không bao gồm nhãn tiếng Việt, nội dung giáo dục, G3, G4.
- Việc 6 (G3/G4, nhãn 109 mục, nội dung giáo dục, đo thiết bị thật): CEO yêu cầu Claude nêu rõ từng việc cần làm; chưa duyệt.
