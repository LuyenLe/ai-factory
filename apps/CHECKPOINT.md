# Checkpoint

Cập nhật: 27/12/2026, khoảng 02:30 giờ Việt Nam.

| App | Trạng thái | Link riêng tư |
|---|---|---|
| Tiếng Trung công sở | Đủ để giao | https://claude.ai/artifact/QuSPUxgS92bAYRQiWjugFP |
| QA nâng cao | Đủ để giao | https://claude.ai/artifact/Y2mPxAPPYjrJDGS3WZdmzv |

Hai link để **riêng tư** (chỉ chủ tài khoản mở được). Khi nào muốn chia sẻ thì tự bật trong menu Share.

## App 1: Tiếng Trung công sở
- 12 chủ đề, 37 bài: phát âm, chào hỏi, phỏng vấn, nhận việc, báo tiến độ, họp, nhắn tin, nhà xưởng, số liệu, văn hóa.
- Mỗi câu có chữ Hán, pinyin, nghĩa và **âm thanh** (846 đoạn, tự tạo, đã kiểm bằng nhận dạng tiếng nói).
- Nghe mẫu, Hiểu, Nói theo (ghi âm so với mẫu), Luyện, Đóng vai; ôn từ ngắt quãng; trò chuyện tự do với Claude; sổ tay có xuất/nhập tiến độ.
- Đã kiểm: đi hết 37 bài ở cỡ điện thoại, không lỗi; âm thanh đủ và có tiếng; giao diện sáng và tối.

## App 2: QA nâng cao
- 9 phần, 61 bài học, hơn 230 bài tập chấm ngay trong trang trên cửa hàng giả lập ShopLab (có lỗi cài sẵn):
  1. SQL cho tester, 2. API, 3. JavaScript, 4. Playwright, 5. Cypress và Selenium, 6. CI/CD,
  7A. Bảo mật nền tảng (đủ đi làm), 7B. Bảo mật chuyên sâu (mở sau khi đạt bài kiểm tra 7A), 8. Dự án cuối khóa.
- Phần phỏng vấn: 49 câu hỏi thường gặp kèm câu trả lời mẫu, luyện từng câu và phỏng vấn thử.
- Bộ dự án mẫu tải về (starter.zip): cửa hàng nhỏ, 13 test Playwright (API, giao diện, bảo mật), workflow GitHub Actions. Đã chạy thật từ bản cài sạch: bản đúng 13/13 đạt; bật từng lỗi cài sẵn đều có test đỏ.
- Đã kiểm: mọi đáp án mẫu chạy đạt, đáp án sai điển hình bị bắt, ví dụ chạy được, cấu trúc đủ (chạy tự động qua `qaver.js`). Kiểm giao diện sáng/tối ở cỡ điện thoại và máy tính. Khóa 7B hoạt động đúng.

## Việc đã xong
- Cả hai app đạt tiêu chí "Đủ để giao" trong PLAN.md.
- Đã commit và đẩy toàn bộ mã lên nhánh claude/compassionate-bell-n38deq.
- Đã tạo bản riêng tư cho cả hai app, khai báo quyền (lưu tiến độ, ghi âm, tải tệp).

## Quyết định đã chốt (ghi lại, không chặn việc)
- Công cụ UI automation chính: Playwright + TypeScript; Cypress/Selenium dạy để đọc hiểu và chuyển đổi.
- ATTT chỉ chạy trên ShopLab giả lập trong app; không bài nào nhắm vào hệ thống thật.
- Người học QA mặc định: tester thủ công muốn lên automation.

## Còn có thể làm thêm nếu có thời gian (không bắt buộc)
- Bản tiếng Anh cho bộ câu hỏi phỏng vấn.
- Bộ câu hỏi phỏng vấn cho app tiếng Trung.
- Tinh chỉnh vài đoạn âm thanh đọc liền số (ví dụ "yìqiānwǔbǎi").

## Nhật ký
- 26/12: lập kế hoạch; dựng khung hai app.
- 26/12: thêm ATTT cho app QA; tách 7A nền tảng và 7B chuyên sâu; soạn 49 câu phỏng vấn.
- 27/12 (đêm): hoàn tất âm thanh app tiếng Trung; viết và kiểm phần 1–6, 7A, 8, 7B của app QA; chạy thật bộ dự án mẫu; tạo bản riêng tư cho cả hai app; cập nhật checkpoint.
