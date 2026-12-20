# 09 — Báo cáo trạng thái Content Factory (20/12/2026)

## A. Đã hoàn thành
- Audit 10 Skills (`01`), nghiên cứu 10 ngách (`03`), CEO chọn **top 3: N10 Tiếng Anh cho người Việt, N05 Giấc ngủ và tư thế, N03 Đồ bếp và gia dụng** (nguồn: `03` + `07`).
- **TTS:** benchmark 3 engine chạy thật + vòng kiểm ASR; chọn chính VieNeu v3 Turbo, dự phòng Piper (`02`).
- **Công cụ dùng lại (`tools/`):** `render_album`, `render_reel` (VieNeu/Piper), `qa_check` (cổng nguồn/affiliate/từ rủi ro), `metrics` (giữ chân, chia sẻ, lưu, theo dõi, chuyển đổi, chi phí). 6 test đạt. Không thêm Skill hay Agent mới.
- **7 nội dung đầu tiên** ở `content/` (3 text, 2 album, 2 reel), tất cả `fact_checked`, QA PASS, **chưa bài nào `approved`**, không có affiliate. Sản phẩm dựng: 2 album (`assets/N10-001`, `assets/N05-002`), 2 video (`assets/N05-001`, `assets/N10-002`).
- **Backlog 90 ý** (`content/backlog.csv`, 30/ngách, 5 pillar mỗi ngách, chấm điểm nhu cầu/thu hút/thương mại) và **lịch 30 ngày** (`content/schedule_30d.md`).
- Đánh giá Batch 1 (`06`), playbook ba ngách (`07`), dây chuyền (`05`), vòng học (`08`), kho tri thức khởi tạo (`knowledge/`).

## B. Đang thực hiện
- Kiểm nguồn cho 62 ý `TO_VERIFY` (chỉ 7 ý đã `fact_checked`, 10 ý có nguồn đã mở nhưng chưa soạn). Làm theo lịch, hạn D-3 trước ngày đăng.
- Chuẩn hóa chất lượng hình ảnh (hiện chỉ thẻ chữ).

## C. Còn thiếu
- **Nghe giọng TTS** (chưa ai nghe); rủi ro từ tiếng Anh đứng một mình ở N10.
- Thông số chính thức Facebook/Instagram/YouTube (kích thước, thời lượng, nhãn AI): UNKNOWN.
- Điều khoản Shopee Affiliate (CEO sẽ gửi) và bảng hoa hồng; chưa có sản phẩm cho N03.
- Số xem và tốc độ tăng thật của đối thủ; đối thủ tiếng Việt cho từng ngách; N05 thiếu dữ liệu đối thủ Shorts.
- Người đọc tiếng Anh xem N10; người duyệt thứ hai cho mọi bài.
- viXTTS và F5-TTS-Vietnamese chưa chạy (cần GPU); dữ liệu huấn luyện VieNeu chưa kiểm giấy phép giọng.
- Dữ liệu sau xuất bản: chưa có vì chưa đăng. Quyền API analytics: UNKNOWN.

## D. Chờ CEO quyết định
1. Nghe 2 video và duyệt/bác giọng đọc.
2. Duyệt hoặc sửa từng trong 7 nội dung (`approved_by`), hoặc yêu cầu thay.
3. Có đăng bài đầu tiên không, và **nhịp đăng** (đề xuất 1 bài/ngày chỉ là bản nháp; năng lực duyệt của CEO là ràng buộc).
4. Ngưỡng SCALE/ITERATE/STOP trước khi đăng.
5. N03: dùng sản phẩm cụ thể (và gửi điều khoản Shopee) hay chỉ làm checklist/an toàn thực phẩm giai đoạn đầu.
6. Cấp công cụ/dữ liệu thị trường (vidIQ hoặc xuất Insights) và cách xuất số liệu sau đăng.
7. Merge PR #7–#10 của `personal-ai-skills` để `main` có đủ 10 Skills.
8. Ngôn ngữ ưu tiên (Việt hay thêm tiếng Anh) và thứ tự ngách.

## Pipeline đã vận hành đến đâu
Chạy thật: Research → Planning → Writing → Fact-check → Visual → TTS → Video → Quality Review (phần máy). **Chưa chạy:** duyệt người, xuất bản, phân tích số liệu thật.

## Kế hoạch 7 ngày tiếp theo
| Ngày | Claude (không cần chờ CEO) | CEO |
|---|---|---|
| 1 | Tra thông số chính thức 3 nền tảng, ghi vào `05` | Nghe video, duyệt giọng; gửi điều khoản Shopee |
| 2 | Kiểm nguồn ý lịch D8–D11 (mở trang gốc), soạn spec đầy đủ | Duyệt/sửa 7 bài đầu |
| 3 | Làm sơ đồ minh họa tư thế (N05) và hình minh họa N10; dựng lại bản có hình | Đặt ngưỡng SCALE/ITERATE/STOP, nhịp đăng |
| 4 | Kiểm nguồn D12–D15 | Người đọc tiếng Anh xem N10 (nếu có) |
| 5 | Khảo sát đối thủ tiếng Việt nếu có công cụ; nếu không: ghi rõ chưa làm | Cấp công cụ/dữ liệu thị trường |
| 6 | Soạn lô tuần 2 (7 bài) đến `fact_checked` | — |
| 7 | Tổng kết tuần, cập nhật `knowledge/lessons.md`; nếu CEO đã đăng: nhập số liệu vào `metrics.py` | Quyết định đăng bài đầu tiên |
Các mục Claude ghi "nếu có công cụ" phụ thuộc quyết định của CEO; nếu chưa có, ngày đó chuyển sang kiểm nguồn thêm.
