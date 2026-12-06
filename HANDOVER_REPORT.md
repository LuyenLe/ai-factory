# HANDOVER_REPORT – AI Project Factory (cửa sổ 06–13/12/2026)

**Operational pilot – no Factory Acceptance claim.** KIẾN TẠO: **Preparation workstream – not Pilot 2.**
Lập: 2026-12-06T14:58:46+07:00 (heartbeat lượt 7). Hoàn tất sớm: mọi task ở trạng thái verified_pr_open / blocked; không còn task todo có phụ thuộc xong (H-09). Trạng thái heartbeat: guard của các lượt sau sẽ thấy STATE=COMPLETE và chỉ ghi log rồi thoát. **Heartbeat vẫn cần CEO xóa/tắt, hạn 14/12/2026** (HEARTBEAT CHƯA XÁC NHẬN TẮT cho đến khi CEO nhắn "HEARTBEAT OFF").

## 1. Đã làm (không merge PR nào; không push main/integration)
Số session làm việc ghi trong RUN_LEDGER.csv: **22**, toàn bộ trong ngày 06/12 (06/12 trần theo chỉ thị CEO; xem DECISION_LOG).

### english-teacher – chuỗi PR (tất cả nhắm `integration`, mỗi PR Verifier PASS ở đúng head)
| PR | Task | Head | Verifier |
|---|---|---|---|
| #3 | S0 Discovery (G0 OPEN có điều kiện) | 38f4362 | PASS |
| #4 | TU-00 Recon | 9fb3d51 | PASS |
| #5 | TU-01 ADR (G1 OPEN theo quyết định CEO) | 17167bf | CONDITIONAL PASS (điều kiện đã được CEO giải quyết) |
| #6 | TU-02 Content contract (G2 OPEN) | c221ba9 | PASS |
| #7 | TU-03 Shell và pathway | b85ed69 | PASS |
| #8 | TU-04 Lesson player (nhánh song song từ #7) | 1a67d07 | PASS |
| #9 | TU-05 Exercise engine | b8e5653 | PASS |
| #10 | TU-06 Progress và review | d705e5f | PASS |
| #11 | TU-07 QA & hardening (merge --no-ff đầu #8 vào nhánh trên #10; commit merge 2500b88) | 83f0ebb | PASS |
| #12 | TU-08 Handover NHÁP | 394556f | PASS |

Chuỗi cha–con: #3←#4←#5←#6←#7←{#8, #9←#10}←#11←#12. **Thứ tự merge và kiểm parent/base SHA: xem docs/handover/merge-and-deploy.md trong PR #12**; cảnh báo xung đột App.tsx / styles.css / gaps.md giữa nhánh #8 và chuỗi #9–#10 (đã giải ở #11, ghi docs/qa/merge-notes.md).

### kien-tao
- PR #2 (KT-01/02/04, discovery: Known-Info 33 mục Charter, 19 gap, 13 câu hỏi Founder [PENDING], privacy inventory, SOURCE_INDEX): Verifier PASS @72ac7fb. Charter còn DRAFT.
- KT-05..08: BLOCKED (Charter chưa approved; FOUNDER_DECISIONS chỉ có mục A, mô tả năng lực trống).

## 2. Bằng chứng
QA_AND_DEFECT_LOG.md (mỗi PR có comment QA trên PR). Chạy độc lập của Verifier: vitest 133/133, Playwright 20/20 bằng Chrome hệ thống, axe tự động (không phải tuyên bố WCAG), license-check, 0 request ngoài localhost.

## 3. Quyết định CEO đã áp dụng (DECISION_LOG Phần 1)
Q-01..Q-07 (baseline spec trên english-teacher/main; FR-04 not implemented; chỉ lưu attempts thô; local-only; một profile cục bộ; fixture synthetic; Stage 00–07 placeholder); G1 (license dev MPL-2.0/BlueOak nguyên bản, runtime MIT/Apache/BSD/ISC; dev dùng npm; Playwright dùng Chrome hệ thống; score/best_score thô nullable); chính sách số session.

## 4. BLOCKED / chờ CEO
- **G3, G4: của CEO. DoD#1 và Product Acceptance BLOCKED chờ G-01 (approved sample content).** Không DoD nào được đánh dấu đạt.
- **M-1 (G2):** giữ trường `mastery_state` cố định not_evaluated theo spec §7 hay bỏ hẳn? Bỏ → sửa TU-02 và chạy lại Verifier cho chuỗi phía trên.
- **OBS-1:** block exercise trong lesson player vẫn là stub, shell chưa có liên kết tới bài tập — cần PO quyết cách nối.
- Câu hỏi PO: typed_answer chuẩn hóa (trim/hoa-thường), quy tắc chọn feedback (E-3), rule completed (P-2), export/import tiến độ (P-9), ngưỡng G-10/G-11, ngôn ngữ UI (B6); duyệt theo lô nhãn Must/Should/Could và AC [ĐỀ XUẤT] của 109 mục registry.
- **KIẾN TẠO:** Founder duyệt Charter (đang DRAFT), điền FOUNDER_DECISIONS B–F; trả lời 13 câu hỏi [PENDING] (kien-tao PR#2).
- ADR-0001 còn PROPOSED; cần ADR bổ sung ghi quyết định G1 (không sửa PR#5 để giữ verifier_pass_sha).
- Auditor khác hãng cho TU-02/05/07 chưa chạy; thí nghiệm chính thức (E1–E7, D07) đã dời, cần ground truth mới (báo cáo 5.4).

## 5. Defect/hạn chế còn mở (chưa sửa)
DEF-TU07-01 (thiếu h1 ở trang "not found" của exercise/lesson/stage), DEF-TU07-02 (favicon 404), reload ngay sau gửi bài có thể mất attempt, deleteDatabase blocked (versionchange), locale/vị trí block không nhớ qua reload, telemetry cây dev UNKNOWN (runtime sạch), không có công cụ coverage, Minor của TU-08 (m-1..m-5, QA log). Không phát hiện defect critical/major.

## 6. Hiệu chỉnh quota cho lần sau
Số session thực dùng: 22 trong 06/12 (Builder và Verifier độc lập, mỗi TU một cặp; không có session KT thêm). Mức dùng token thực tế: UNKNOWN (không đọc được từ session).

## 7. Việc CEO khi về
1. Xóa/tắt heartbeat (hạn 14/12/2026), nhắn "HEARTBEAT OFF".
2. Đọc báo cáo này, QA_AND_DEFECT_LOG, Decision Packet (cuối DECISION_LOG).
3. Merge theo thứ tự trong docs/handover/merge-and-deploy.md: Settings → Rules → no-merge-window → Enforcement = Disabled → merge → đặt lại Active.

## Cập nhật hb19 (07/12/2026 05:11)
Sau các lượt bổ sung (KT-09..KT-12, TU-09..TU-11): kien-tao PR #4–#7 đều Verifier PASS (PR #7 @3779765, QA 7465879103). Không còn task sẵn sàng; STATE=COMPLETE.
