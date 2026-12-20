# VISUAL_REVIEW — Đánh giá 3 mẫu hình ảnh (20/12/2026)

Mẫu v1: `intelligence/visual_lab/{compare,dialogue,formula}.png`. Bản chỉnh: `*_v2.png` (tạo bằng [`tools/visual_lab_v2.py`](../tools/visual_lab_v2.py)); v1 được giữ. Tất cả 1080×1350 (4:5), đã xem từng ảnh.

| Tiêu chí | compare v1 | dialogue v1 | formula v1 |
|---|---|---|---|
| Truyền tải thông tin | rõ nhưng cột Sai chỉ 2 dòng, 1/3 ảnh trống | rõ, nhưng câu "Sure. Turn left" là em tự viết, ký hiệu L/M vô nghĩa | rõ nhưng trừu tượng: không có số ví dụ |
| Nhất quán | kem + xanh đỏ | nền xanh đậm | kem + xanh đậm: hai tông, cùng phông và vàng nhấn |
| Hút mắt khi lướt | thấp: icon ✗/✓ chung chung, không có vật | trung bình | thấp: bốn khối chữ, không điểm nhấn |
| Dùng nhiều nền tảng | 4:5 hợp feed Facebook/Instagram; chưa chuyển 9:16 | tương tự | tương tự |

## Cải tiến cụ thể đã làm trong v2
- **compare_v2:** thay icon chung bằng hình chảo + nam châm (dính / rời); tiêu đề là câu hỏi người xem; dòng "thử cả đáy lẫn thành" (nguồn CHOICE); chân trang ghi nguồn. Đã sửa lỗi chữ tràn ở khung đỏ sau lần vẽ đầu.
- **dialogue_v2:** bỏ câu tự viết; chỉ dùng hai câu ví dụ từ Cambridge; tô đỏ từ khóa (tell / said); ghi "mẹo học, không phải quy tắc tuyệt đối".
- **formula_v2:** số ví dụ lớn (≈ 1.250 đ) nhãn GIẢ ĐỊNH, phép tính 1,5 kW × ⅓ giờ × 2.500 đ/kWh; sửa lỗi chữ "đồng" tràn khung.

## Còn thiếu / đề xuất kế tiếp
1. Chuyển 9:16: dựng lại bố cục dọc 1080×1920; **vùng an toàn của Reels/Shorts em chưa có nguồn chính thức** → kiểm trên giao diện thật, chừa lề trên/dưới rộng khi chưa biết.
2. Cỡ chữ phụ (26–36 px) nhỏ cho điện thoại: tăng tối thiểu thông tin phụ hoặc bỏ.
3. Hình còn là hình vẽ thô (hình chữ nhật). Nếu CEO cho quay video thật (bàn tay, nam châm, chảo) thì sức hút cao hơn; chưa có dữ liệu để chứng minh.
4. Chuẩn hóa bảng màu chung cho ba ngách để kênh nhận ra (đề xuất: kem + xanh đậm + vàng, dùng cho cả 3), CEO duyệt.
5. Chuyển động: ghép thành video có hiện từng phần (hiện dần), vì ảnh tĩnh dễ lướt qua.
