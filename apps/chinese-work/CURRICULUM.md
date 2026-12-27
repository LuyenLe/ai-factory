# Lộ trình tiếng Trung theo khung HSK 1–4

Mục tiêu: mở rộng app từ nền tảng công sở thành một lộ trình đủ rộng để người học
đi từ số 0 tới giao tiếp trung–cao cấp (tương đương HSK 1–4). Làm dần qua nhiều
phiên; mỗi phiên thêm vài chủ đề, mỗi chủ đề 3 bài, có đủ âm thanh.

Quy ước: mỗi chủ đề gắn một mức ở dòng `#T` (trường thứ 4), ví dụ `HSK 1`.
Dây chuyền: viết `content/src/NN.txt` → `tools/build.py` → `tools/tts.py NN` (âm thanh) → kiểm trên trình duyệt → cập nhật bản app.

## Đã có (tính đến phiên 27/12)
- 0 Phát âm — nền tảng
- 1 Chào hỏi · 2 Phỏng vấn · 3 Nhận việc · 4 Báo tiến độ · 5 Họp · 6 Nhắn tin · 7 Nhà xưởng · 8 Số liệu · 9 Văn hóa · 10 · 11 — công sở (≈ HSK 1–3)
- 12 Giao tiếp trôi chảy · 13 Nêu ý kiến & thương lượng · 14 Viết bằng máy tính — nâng cao (≈ HSK 3–4)
- 15 Gia đình & bản thân (HSK 1) · 16 Thời gian & ngày tháng (HSK 1) · 17 Ăn uống & gọi món (HSK 2) · 18 Mua sắm (HSK 2)

## Cần làm tiếp (gợi ý, đánh số nối tiếp từ 19)
### HSK 1 (đời sống cơ bản còn thiếu)
- [x] 19 Hỏi đường & phương hướng (左/右/一直走/地铁/公交)
- [x] 20 Thời tiết & mùa (冷/热/下雨/天气预报)
- [x] 21 Sở thích & rảnh rỗi (运动/看电影/喜欢/爱好)

### HSK 2
- [x] 22 Đi lại & giao thông (打车/地铁/买票/堵车)
- [x] 23 Gọi điện & hẹn (打电话/喂/占线/改时间)
- [x] 24 Ở khách sạn (订房/入住/退房/发票)
- [x] 25 Ngân hàng & thủ tục (开户/取钱/办卡/密码)
- [x] 26 Thuê nhà (租房/房东/押金/水电费/合同)

### HSK 3
- [ ] Kể chuyện quá khứ (了/过/以前/后来)
- [ ] So sánh & lựa chọn (比/不如/更/最)
- [ ] Cảm xúc & ý kiến (觉得/担心/希望/其实)
- [ ] Sức khỏe & khám bệnh (挂号/症状/药/医生) — nhân vật 医生 đã có
- [ ] Du lịch & đặt chỗ (计划/景点/行李/护照)

### HSK 4
- [ ] Tranh luận & bảo vệ quan điểm (虽然…但是/一方面…另一方面)
- [ ] Email & văn bản trang trọng (nối tiếp chủ đề 14)
- [ ] Thuyết trình & báo cáo (首先/其次/总之/数据)
- [ ] Tin tức & xã hội (报道/影响/趋势)
- [ ] Thành ngữ & cách nói công sở (成语/俗语 thông dụng)

## Ghi chú chất lượng
- Giọng đọc: bài 0–11 dùng giọng neural gốc; bài 12 trở đi tạo bằng `tools/tts.py`
  (piper offline, một giọng nền dịch cao độ cho 5–9 nhân vật). Nếu có môi trường cho
  phép, chạy lại bằng giọng gốc để đồng bộ.
- Mỗi chủ đề: 3 bài; bài cuối nên có phần đóng vai `$`. Giữ 小阮 là người học.
- Người nói mới phải khai báo trong `VOICE` của `build.py` (ánh xạ sang một giọng có sẵn).
