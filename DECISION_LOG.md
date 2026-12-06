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

## Phần 2 – Decision Packet (chờ CEO)
(chưa có)

### Decision Packet (06/12 lượt 1)
- english-teacher PR#3 (S0): 22 gap, trong đó 7 Blocker; 7 câu hỏi PO (Q-01..Q-07) tại docs/discovery/blockers-and-questions.md. Spec chưa có trên `integration` (chỉ trên main) – Q-01. Registry dùng 6 loại (thêm "Source fact") – CEO/PO xác nhận. Điều kiện G0 ("không có Blocker mới") cần Verifier đánh giá; chưa mở cổng.
- kien-tao PR#2 (KT-01/02/04): 19 gap, 13 câu hỏi Founder [PENDING]; Charter còn DRAFT.
