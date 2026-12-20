# 08 — Vòng học sau xuất bản

Sau mỗi nội dung đã đăng (do CEO đăng):
1. **Thu thập:** CEO xuất CSV từ Insights/Studio theo cột của `tools/metrics.py` (cần cả `production_minutes`, `production_cost_vnd`). Quyền API: UNKNOWN.
2. **Chuẩn hóa và so sánh:** `python3 tools/metrics.py metrics.csv` in giữ chân (xem hết), chia sẻ, lưu, theo dõi, nhấp liên kết, chuyển đổi, lợi nhuận ròng, thời gian sản xuất. Không dùng lượt xem để kết luận.
3. **So biến thể:** chỉ so các bài cùng chủ đề, một biến thay đổi. Công cụ chỉ báo "khoảng tin cậy không chồng lên nhau" mang tính mô tả; **một bài mỗi nhánh không phải kết luận** (bài là đơn vị lặp). Cần nhiều bài mỗi nhánh; kích thước mẫu tính bằng `affiliate-growth-researcher/scripts/affiliate_calc.py samplesize` khi đã có tỉ lệ nền.
4. **Nguyên nhân thành công/thất bại:** viết dạng giả thuyết có bằng chứng (hook, định dạng, giờ đăng, chủ đề), nói rõ biến nhiễu (khác nền tảng, khác ngày). Không khẳng định nguyên nhân từ một bài.
5. **Ghi tri thức:** thêm một mục vào `knowledge/lessons.md` (đã xác nhận / bị bác / chưa kết luận) kèm ID bài và số liệu.
6. **Đề xuất thử nghiệm kế tiếp:** một giả thuyết, một biến, chỉ số chính, ngưỡng SCALE/ITERATE/STOP **do CEO đặt trước khi đăng**.

Không tự kết luận bài thành công chỉ vì lượt xem. Ngưỡng hiện tại: **chưa có** (CEO chưa đặt) → mọi kết quả = NOT ENOUGH DATA.
