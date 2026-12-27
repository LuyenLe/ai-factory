# Checkpoint

Cập nhật: 27/12/2026, khoảng 15:00 giờ Việt Nam.

| App | Trạng thái | Link riêng tư |
|---|---|---|
| Tiếng Trung công sở | Đủ để giao | https://claude.ai/artifact/QuSPUxgS92bAYRQiWjugFP |
| QA nâng cao | Đủ để giao | https://claude.ai/artifact/Y2mPxAPPYjrJDGS3WZdmzv |

Hai link để **riêng tư** (chỉ chủ tài khoản mở được). Khi nào muốn chia sẻ thì tự bật trong menu Share.

## App 1: Tiếng Trung công sở
- 27 chủ đề, 82 bài. Nền tảng (0–11): phát âm, chào hỏi, phỏng vấn, nhận việc, báo tiến độ, họp, nhắn tin, nhà xưởng, số liệu, văn hóa. **Nâng cao (12–14)**: nói chuyện trôi chảy, nêu ý kiến và thương lượng, viết công việc bằng máy tính. **Đời sống theo HSK (15–26)**: gia đình, thời gian, ăn uống, mua sắm, hỏi đường, thời tiết, sở thích, đi lại, gọi điện, khách sạn, ngân hàng, thuê nhà (HSK 1–2). Đang mở rộng dần theo khung HSK 1–4 — lộ trình ở chinese-work/CURRICULUM.md; chủ đề gắn nhãn mức (HSK 1/2…) hiện trên trang chủ.
- Mỗi câu có chữ Hán, pinyin, nghĩa và **âm thanh** ghi sẵn. Bài nền tảng (0–11): 846 đoạn (đã kiểm bằng nhận dạng tiếng nói). Bài nâng cao (12–14): 187 đoạn tạo offline bằng piper (một giọng nền, dịch cao độ để phân biệt 5 nhân vật) — nghe rõ, phân biệt được người nói, nhưng không trùng khít bộ giọng neural của bài nền tảng. Nếu thiếu một đoạn, app tự đọc bằng giọng của thiết bị. Công cụ tạo giọng để ở tools/tts.py (chạy lại một lệnh).
- Nghe mẫu, Hiểu, Nói theo (ghi âm so với mẫu), Luyện, Đóng vai; ôn từ ngắt quãng; trò chuyện tự do với Claude; sổ tay có xuất/nhập tiến độ.
- Bài nâng cao ưu tiên **gõ bằng máy tính**: thêm dạng bài "gõ pinyin cả câu" theo nghĩa tiếng Việt, không có viết tay.
- Đã kiểm: đi hết 46 bài ở cỡ điện thoại, không lỗi console; pinyin đúng; dạng bài mới chấm đúng; giao diện sáng và tối. Bài nền tảng âm thanh đủ và có tiếng.

## App 2: QA nâng cao
- 13 phần, 87 bài học, 317 bài tập chấm ngay trong trang trên cửa hàng giả lập ShopLab (có lỗi cài sẵn):
  1. SQL cho tester, 2A. API, **2B. API chuyên sâu**, 3. JavaScript, 4A. Playwright, **4B. Automation chuyên sâu**, 5. Cypress và Selenium, 6. CI/CD,
  7A. Bảo mật nền tảng, 7B. Bảo mật chuyên sâu, **8A. Test hiệu năng nền tảng**, **8B. Test hiệu năng chuyên sâu**, 9. Dự án cuối khóa.
- Mô hình chung: phần nền tảng (đủ đi làm) + phần chuyên sâu mở sau khi đạt bài kiểm tra cuối phần nền tảng. Áp dụng cho API (2A→2B), Automation (4A→4B), Bảo mật (7A→7B), Hiệu năng (8A→8B).
- **Mô-đun hiệu năng mới**: engine mô phỏng tải ngay trong trang (perf.js, mô hình hàng đợi đóng, tất định) đo throughput, p50/p90/p95/p99, tỉ lệ lỗi; có dạng bài "perf" chạy thật và chấm theo mục tiêu (điều người học chỉnh số người ảo, think time, số luồng để đạt SLO). Dạy đo lường, loại test tải, nút thắt, SLO/ngưỡng, mô hình tải thực tế, điểm bão hòa, hồi quy hiệu năng, cổng hiệu năng trong CI.
- Phần phỏng vấn: 49 câu hỏi thường gặp kèm câu trả lời mẫu, luyện từng câu và phỏng vấn thử.
- Bộ dự án mẫu tải về (starter.zip): cửa hàng nhỏ, 13 test Playwright, workflow GitHub Actions. Bản đúng 13/13 đạt; bật từng lỗi cài sẵn đều có test đỏ.
- Đã kiểm: toàn bộ 13 phần chạy tự động qua `qaver.js` — mọi đáp án mẫu đạt, đáp án sai điển hình bị bắt, ví dụ/mô phỏng chạy được, 0 lỗi. ATTT và hiệu năng chỉ chạy trên ShopLab giả lập, không nhắm hệ thống thật.

## Việc đã xong
- Cả hai app đạt tiêu chí "Đủ để giao" trong PLAN.md, nay có thêm các phần nâng cao người dùng yêu cầu.
- Đã commit và đẩy toàn bộ mã lên nhánh claude/compassionate-bell-n38deq.
- Đã tạo bản riêng tư cho cả hai app, khai báo quyền (lưu tiến độ, ghi âm, tải tệp).

## Quyết định đã chốt (ghi lại, không chặn việc)
- Công cụ UI automation chính: Playwright + TypeScript; Cypress/Selenium dạy để đọc hiểu và chuyển đổi.
- ATTT chỉ chạy trên ShopLab giả lập trong app; không bài nào nhắm vào hệ thống thật.
- Người học QA mặc định: tester thủ công muốn lên automation.

## Còn có thể làm thêm nếu có thời gian (không bắt buộc)
- Nếu muốn giọng khớp hệt bài nền tảng: chạy lại bằng đúng bộ giọng neural gốc (edge-tts) ở môi trường cho phép websocket (máy người dùng), thay cho giọng piper hiện tại.
- Bản tiếng Anh cho bộ câu hỏi phỏng vấn.
- Tinh chỉnh vài đoạn âm thanh đọc liền số (ví dụ "yìqiānwǔbǎi").

## Nhật ký
- 26/12: lập kế hoạch; dựng khung hai app.
- 26/12: thêm ATTT cho app QA; tách 7A nền tảng và 7B chuyên sâu; soạn 49 câu phỏng vấn.
- 27/12 (đêm): hoàn tất âm thanh app tiếng Trung; viết và kiểm phần 1–6, 7A, 8, 7B của app QA; chạy thật bộ dự án mẫu; tạo bản riêng tư cho cả hai app.
- 27/12 (sáng): QA thêm API chuyên sâu (2B) và Automation chuyên sâu (4B); thêm mô-đun test hiệu năng nền tảng và chuyên sâu (8A/8B) kèm engine mô phỏng tải; chạy lại toàn bộ 13 phần đạt sạch. Tiếng Trung thêm phần nâng cao (12–14: giao tiếp trôi chảy và viết bằng máy tính), thêm dạng bài gõ cả câu. Đẩy mã; cập nhật cả hai bản app.
- 27/12 (trưa): tạo âm thanh offline (piper) cho 9 bài tiếng Trung nâng cao — 187 đoạn, phân biệt 5 nhân vật bằng cao độ; gộp vào audio/index.json, không đụng bài cũ; bỏ giọng thiết bị, bài nâng cao giờ dùng âm thanh ghi sẵn. Thêm công cụ tools/tts.py để tạo lại. Kiểm trên trình duyệt: bài 12.1 phát mp3 (200), không lỗi.
- 27/12 (chiều): bắt đầu mở rộng theo khung HSK 1–4 (người dùng chọn bộ lớn nhất, làm dần nhiều phiên). Lập lộ trình CURRICULUM.md; thêm nhãn mức vào chủ đề (build.py + trang chủ). Đợt 1: thêm 4 chủ đề đời sống 15–18 (gia đình, thời gian, ăn uống, mua sắm), 12 bài, đủ âm thanh; sửa pinyin từ thân tộc đọc nhẹ (爸爸/哥哥…). Kiểm trình duyệt: 19 chủ đề có nhãn HSK, bài 15.1 phát mp3 (200), bài luyện hiện đúng, không lỗi.
- 27/12 (chiều, đợt 2): thêm 4 chủ đề 19–22 (hỏi đường, thời tiết, sở thích, đi lại) — 12 bài, đủ âm thanh; thêm nhân vật 路人/售票员/师傅. App lên 23 chủ đề / 70 bài. Hoàn tất mảng HSK 1 đời sống. Kiểm trình duyệt: 23 chủ đề, bài 22.1 phát mp3 (200), không lỗi.
- 27/12 (chiều, đợt 3): thêm 4 chủ đề 23–26 (gọi điện, khách sạn, ngân hàng, thuê nhà) — 12 bài, đủ âm thanh; thêm nhân vật 前台/工作人员/房东/对方. App lên 27 chủ đề / 82 bài. Hoàn tất mảng HSK 2. Kiểm trình duyệt: bài 26.3 phát mp3 (200), đóng vai hiện đúng, không lỗi.
