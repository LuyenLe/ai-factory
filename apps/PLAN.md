# Hai app học: Tiếng Trung công sở và QA nâng cao

Khung chạy tự động: 23:00 ngày 26/12/2026 đến 16:00 ngày 27/12/2026 (giờ Việt Nam).
Mã nguồn: `apps/chinese-work/` và `apps/qa-lab/`. Tiến độ: `apps/CHECKPOINT.md`.

Các mục ghi (mặc định) là lựa chọn của Claude khi yêu cầu chưa nói rõ; đổi được bất cứ lúc nào.

## Nguyên tắc chung

- Giao diện tiếng Việt, dùng tốt trên điện thoại và máy tính, mở link là học, không cần tài khoản (mặc định).
- Dạy trước, hỏi sau: app làm mẫu và giải thích → làm cùng có gợi ý → tự làm. Không mở bài bằng câu đố về thứ chưa dạy.
- App phải như người hướng dẫn có nghề: nói rõ vì sao sai, sửa thế nào, học gì tiếp. Không chỉ chấm đúng/sai.
- Mỗi bài gắn với một tình huống đi làm thật và kết thúc bằng một việc người học làm được.
- Lưu tiến độ, có ôn tập ngắt quãng cho phần đã học, có xuất/nhập tiến độ.
- Không tuyên bố điều app không làm được (ví dụ chấm phát âm chính xác, "như Playwright thật" khi chỉ mô phỏng).

## App 1: Tiếng Trung công sở (`chinese-work`)

Người học: người Việt muốn làm ở công ty Trung Quốc, bắt đầu từ số 0 hoặc mới biết chút ít (mặc định).
Chữ giản thể, pinyin có dấu thanh, bật/tắt được; kèm âm Hán Việt khi giúp nhớ từ.

Lộ trình (mặc định):
0. Phát âm: thanh điệu, biến điệu, các âm người Việt hay sai (zh/ch/sh/r, j/q/x, z/c/s, ü)
1. Chào hỏi, tự giới thiệu, cách gọi chức danh
2. Phỏng vấn xin việc
3. Ngày đầu đi làm, hỏi đường trong công ty, nhờ giúp
4. Số, giờ, ngày, lịch họp
5. Nhận việc và xác nhận lại yêu cầu
6. Báo tiến độ, báo trễ, báo sự cố
7. Họp: nêu ý kiến, đồng ý, phản đối lịch sự
8. Nhắn tin công việc (WeChat/DingTalk), email ngắn
9. Nghỉ phép, đi muộn, tăng ca, lương, hợp đồng
10. Nhà xưởng, kho, chất lượng, giao hàng
11. Ăn trưa, liên hoan, văn hóa và điều nên tránh

Mỗi bài: hội thoại mẫu có tiếng → từng câu và cách dùng → nói theo → luyện → đóng vai.
Âm thanh là bắt buộc: có tệp âm thanh hoặc giọng máy, có tốc độ chậm; ghi rõ nguồn và giấy phép.

Đủ để giao khi: 12 chủ đề đều có bài học hoàn chỉnh; mọi câu có chữ Hán, pinyin, nghĩa, âm thanh;
pinyin được kiểm bằng công cụ và soát lại từ đa âm, biến điệu; ôn tập và đóng vai chạy được.

## App 2: QA nâng cao (`qa-lab`)

Người học: QA/tester đã biết test thủ công, muốn lên automation (mặc định).
Công cụ UI automation chính: Playwright với TypeScript (mặc định), kèm phần đối chiếu Cypress và Selenium.

Lộ trình:
1. SQL cho QA: SELECT, JOIN, GROUP BY, subquery, window function, kiểm dữ liệu và tìm lỗi. Chạy truy vấn thật trên SQLite trong trình duyệt.
2. API: HTTP, status code, auth, thiết kế ca kiểm thử, schema, lỗi biên, idempotency, viết assertion
3. JavaScript/TypeScript vừa đủ để viết test
4. Playwright: locator, auto-wait, assertion, fixture, page object, mock mạng, API testing, trace, xử lý test chập chờn
5. Đối chiếu Cypress và Selenium: cùng một test viết ba cách, khi nào chọn gì
6. CI/CD: GitHub Actions, chạy song song, shard, retry, báo cáo, artifact, secrets, cổng chất lượng
7. Test an toàn thông tin (ATTT), tách thành hai chặng riêng biệt, học xong 7A mới mở 7B.

   **7A. Nền tảng: đủ kiến thức để đi làm**
   - Tư duy rủi ro: tài sản, vai trò, điểm vào; đọc yêu cầu và viết ca kiểm thử ATTT; OWASP Top 10 và OWASP API Security Top 10
   - Phân quyền: xem/sửa dữ liệu của người khác (IDOR/BOLA), vượt vai trò, gọi thẳng API bỏ qua giao diện
   - Đăng nhập và phiên: khóa khi thử sai nhiều lần, hết hạn phiên, đăng xuất, đặt lại mật khẩu, JWT, cờ cookie
   - Dữ liệu đầu vào: SQL injection, XSS, tải tệp lên, kiểm tra ở máy chủ thay vì chỉ ở giao diện; CSRF
   - Lộ thông tin: thông báo lỗi, log, phản hồi API thừa trường, header bảo mật, CORS, secrets trong mã
   - Công cụ: DevTools, proxy (OWASP ZAP, giới thiệu Burp), quét thư viện và secrets, đưa kiểm tra ATTT vào CI
   - Viết báo cáo lỗi ATTT: bước tái hiện, ảnh hưởng, mức độ (CVSS cơ bản), cách sửa, kiểm lại sau sửa
   - Đạo đức và pháp lý, dạy ngay bài đầu: chỉ test hệ thống được cho phép bằng văn bản, đúng phạm vi, không lấy dữ liệu thật
   - Bài kiểm tra cuối chặng: tự tìm, chứng minh, báo cáo và viết test cho các lỗi trong một ứng dụng giả lập. Đạt thì mở 7B; chưa đạt thì chỉ rõ bài cần học lại

   **7B. Chuyên sâu** (chỉ mở sau khi đạt bài kiểm tra 7A)
   - Phương pháp: OWASP WSTG và ASVS, mô hình hóa mối đe dọa (STRIDE), lập phạm vi và kế hoạch kiểm thử xâm nhập được cho phép
   - Phân quyền phức tạp: ma trận vai trò, nhiều khách hàng dùng chung hệ thống, tự động hóa kiểm tra phân quyền
   - Xác thực nâng cao: lỗi triển khai JWT, OAuth 2.0/OIDC, SSO, MFA
   - Lỗi máy chủ: SSRF, XXE, path traversal, deserialization, các dạng injection nâng cao
   - Lỗi logic nghiệp vụ và race condition: giá, khuyến mãi, số dư, gửi trùng yêu cầu
   - Trình duyệt và API hiện đại: DOM XSS, CSP, CORS nâng cao, GraphQL, WebSocket
   - Đọc mã tìm lỗi, SAST/DAST/SCA, viết luật quét, fuzzing API, giảm báo động giả
   - Hạ tầng cơ bản cho người test: container, cấu hình cloud sai, chuỗi cung ứng phần mềm, bảo mật pipeline
   - Nối nhiều lỗi nhỏ thành một kịch bản ảnh hưởng, viết báo cáo pentest, trao đổi cách sửa với dev, kiểm lại
   - Dự án chuyên sâu: đánh giá trọn vẹn một ứng dụng giả lập và nộp báo cáo; kèm hướng dẫn tự dựng OWASP Juice Shop/WebGoat trên máy để luyện tiếp
8. Dự án cuối: một hệ thống có lỗi cài sẵn (cả lỗi chức năng và lỗi ATTT), người học tìm bằng API + UI + SQL rồi đưa test vào CI

9. Luyện phỏng vấn QA: nội dung gốc ở `apps/qa-lab/content/phong-van-qa.md` (49 câu, có cách trả lời).
   Trong app: lọc theo chủ đề và mức, tự trả lời trước rồi mới mở đáp án, tự chấm theo ý chính, ôn lại câu còn yếu, phỏng vấn thử có bấm giờ, chỗ lưu câu chuyện thật của người học. Mỗi câu kỹ thuật dẫn về bài học tương ứng.
   Bổ sung khi còn thời gian: bản tiếng Anh cho các câu hay gặp; câu phỏng vấn QA bằng tiếng Trung đặt ở chủ đề 2 của app tiếng Trung.

Mỗi bài: ví dụ mẫu có giải thích → bài có khung sẵn → bài tự làm, có chấm và gợi ý theo lỗi.
Kèm bộ dự án mẫu tải về (`apps/qa-lab/starter/`) có test Playwright chạy thật và workflow CI mẫu.

Thực hành ATTT chỉ chạy trên hệ thống giả lập có lỗi cài sẵn trong app hoặc trên máy người học; không có bài nào nhắm vào trang web thật.
Mỗi lỗi ATTT dạy đủ ba việc: nhận ra, chứng minh ở mức tối thiểu, và viết test chống tái phát sau khi sửa.

Hai chặng hiển thị tách riêng trong app, có tiến độ riêng; 7B bị khóa thì vẫn xem được mục lục và điều kiện mở. Dự án cuối (phần 8) chỉ cần kiến thức 7A.

Đủ để giao khi: cả 9 phần (gồm 7A và 7B) có bài học và bài tập chấm được; mọi đáp án mẫu được chạy và đạt;
đáp án sai điển hình bị bắt; dự án mẫu cài và chạy được từ đầu.

## Thứ tự làm

1. Mỗi app một lát cắt trọn vẹn (một bài hoàn chỉnh chạy trên link), kiểm trên trình duyệt ở cỡ điện thoại và máy tính.
2. Mở rộng nội dung, xen kẽ hai app để không app nào bị bỏ dở.
   Với ATTT: xong 7A và các phần 1–6, 8, 9 rồi mới làm 7B. Nếu thiếu thời gian thì 7B ghi rõ là chưa xong, không làm qua loa.
3. Kiểm nội dung, kiểm trên trình duyệt, sửa lỗi, hoàn thiện giao diện.
4. Báo cáo cuối.

## Giới hạn

- Chỉ sửa trong `apps/` của repo này, trên nhánh `claude/compassionate-bell-n38deq`. Không mở PR, không merge, không đụng repo khác.
- Repo công khai: không đưa thông tin cá nhân, khóa hay mật khẩu vào.
- Không phát sinh chi phí, không dùng dịch vụ trả tiền. Nội dung tự soạn; không chép giáo trình có bản quyền.
- Link app để riêng tư. Đủ tiêu chí thì dừng sớm, không bịa thêm việc.
