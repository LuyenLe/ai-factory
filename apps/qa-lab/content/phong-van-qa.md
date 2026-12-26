# Bộ câu hỏi phỏng vấn QA và cách trả lời

Cách dùng: đọc câu hỏi, tự trả lời thành tiếng trong 1–2 phút, rồi mới xem phần trả lời mẫu.
Đừng học thuộc nguyên văn. Câu trả lời thuyết phục nhất luôn có ví dụ thật của chính bạn; chỗ nào có [ngoặc vuông] là chỗ cần thay bằng chuyện của bạn.

Mức: **[Cơ bản]** hầu như buổi nào cũng gặp · **[Nâng cao]** thường gặp khi ứng tuyển automation hoặc middle trở lên.

Khung trả lời dùng lại được:

- **Hỏi khái niệm:** định nghĩa một câu → khác gì với khái niệm dễ nhầm → ví dụ từ dự án.
- **Hỏi kinh nghiệm (STAR):** bối cảnh → việc của tôi → tôi đã làm gì → kết quả và bài học.
- **Hỏi "hãy test cái này":** hỏi lại yêu cầu → chia nhóm rủi ro → nêu ca quan trọng nhất trước → nói rõ cái gì chưa test.
- **Gặp câu không biết:** nói thẳng là chưa làm, nêu điều gần nhất mình biết, và cách mình sẽ tìm hiểu.

---

## A. Giới thiệu và kinh nghiệm

### 1. Hãy giới thiệu về bản thân. [Cơ bản]
**Họ muốn biết:** bạn có hợp vị trí này không và có nói gọn được không.
**Trả lời mẫu:** "Tôi là [tên], làm QA [số] năm, chủ yếu với sản phẩm [web/mobile/lĩnh vực]. Ở công ty gần nhất tôi phụ trách [mảng], từ phân tích yêu cầu, viết ca kiểm thử đến kiểm hồi quy trước mỗi lần phát hành. Việc tôi tự hào nhất là [một kết quả cụ thể]. Gần đây tôi tập trung vào [API/Playwright/SQL], và vị trí này đúng hướng tôi muốn phát triển."
**Tránh:** kể lại toàn bộ CV; nói quá 2 phút.

### 2. Vì sao bạn chọn nghề QA? [Cơ bản]
**Họ muốn biết:** bạn làm QA vì thích hay vì chưa có việc khác.
**Trả lời mẫu:** "Tôi thích đặt câu hỏi 'nếu người dùng làm khác thì sao'. QA cho tôi nhìn sản phẩm từ cả phía người dùng, nghiệp vụ và kỹ thuật. [Một lần tôi phát hiện lỗi trước khi phát hành] làm tôi thấy rõ giá trị của việc này."
**Tránh:** "vì QA dễ hơn lập trình".

### 3. Kể về lỗi khó nhất hoặc đáng nhớ nhất bạn từng tìm ra. [Cơ bản]
**Họ muốn biết:** cách bạn điều tra, không phải lỗi to đến đâu.
**Trả lời mẫu:** Đi theo STAR: "Người dùng báo [hiện tượng] nhưng không ai tái hiện được. Tôi so các trường hợp bị lỗi và thấy điểm chung là [điều kiện]. Tôi thu hẹp bằng cách [đổi từng yếu tố, xem log, gọi thẳng API, truy vấn dữ liệu]. Nguyên nhân là [nguyên nhân]. Sau khi sửa, tôi thêm ca này vào bộ hồi quy để nó không quay lại."
**Tránh:** kể lỗi mà bạn không giải thích được nguyên nhân.

### 4. Bạn từng để lọt lỗi ra môi trường thật chưa? Bạn xử lý thế nào? [Cơ bản]
**Họ muốn biết:** bạn có trung thực và biết rút kinh nghiệm không.
**Trả lời mẫu:** "Có. [Lỗi gì, ảnh hưởng ra sao]. Việc đầu tiên tôi làm là tái hiện và xác định phạm vi ảnh hưởng để nhóm quyết định sửa nóng hay quay lại bản cũ. Sau đó tôi xem vì sao lọt: [thiếu ca biên / môi trường test khác thật / yêu cầu đổi mà tôi không biết]. Tôi đã thay đổi [việc cụ thể] để tránh lặp lại."
**Tránh:** "Tôi chưa từng để lọt lỗi nào", hoặc đổ lỗi cho người khác.

### 5. Dev nói "đây không phải lỗi". Bạn làm gì? [Cơ bản]
**Họ muốn biết:** cách bạn phối hợp khi bất đồng.
**Trả lời mẫu:** "Tôi quay lại căn cứ: yêu cầu, thiết kế, hoặc hành vi ở chỗ tương tự trong sản phẩm. Tôi cho dev xem bước tái hiện và ảnh hưởng đến người dùng. Nếu yêu cầu không nói rõ thì đó là câu hỏi cho PO/BA, không phải chuyện ai thắng. Khi đã có quyết định, tôi ghi lại trong ticket để lần sau không tranh luận lại."
**Tránh:** "Tôi báo cấp trên" như bước đầu tiên.

### 6. Điểm yếu của bạn là gì? [Cơ bản]
**Họ muốn biết:** bạn có tự nhận thức và đang cải thiện không.
**Trả lời mẫu:** Chọn một điểm yếu thật, không phải kỹ năng cốt lõi của vị trí, kèm việc đang làm: "Tôi mới tự học automation nên chưa có nhiều kinh nghiệm bảo trì bộ test lớn. Tôi đang tự làm dự án [tên] với Playwright và chạy trong CI để tập đúng phần này."
**Tránh:** "Tôi quá cầu toàn"; điểm yếu làm bạn không làm được việc.

### 7. Vì sao bạn nghỉ công ty cũ? [Cơ bản]
**Họ muốn biết:** có rủi ro gì khi tuyển bạn không.
**Trả lời mẫu:** Nói ngắn, đúng sự thật và hướng về phía trước: "Dự án đã ổn định và tôi muốn làm nhiều hơn về automation. Vị trí này có đúng phần việc đó."
**Tránh:** nói xấu công ty hoặc quản lý cũ.

### 8. Mức lương mong muốn của bạn? [Cơ bản]
**Họ muốn biết:** có khớp ngân sách không.
**Trả lời mẫu:** "Với phạm vi công việc anh/chị vừa mô tả, tôi mong muốn trong khoảng [A đến B]. Tôi cũng muốn hiểu thêm về thưởng và chế độ để nhìn tổng thể." Xem trước mức lương thị trường cho vị trí và thành phố của bạn; mức A phải là mức bạn thật sự chấp nhận.
**Tránh:** "Bao nhiêu cũng được".

---

## B. Nền tảng kiểm thử

### 9. QA, QC và testing khác nhau thế nào? [Cơ bản]
**Họ muốn biết:** bạn hiểu vai trò của mình rộng đến đâu.
**Trả lời mẫu:** "QA tập trung vào quy trình để phòng lỗi, ví dụ review yêu cầu, định nghĩa thế nào là hoàn thành. QC kiểm tra chất lượng của sản phẩm làm ra. Testing là hoạt động chính trong QC: chạy sản phẩm để tìm lỗi và đánh giá. Thực tế nhiều công ty gọi chung là QA, nên tôi thường hỏi rõ vị trí này làm những phần nào."
**Tránh:** nói ba từ là một.

### 10. Severity và priority khác nhau thế nào? Cho ví dụ. [Cơ bản]
**Họ muốn biết:** bạn có đánh giá được lỗi theo cả kỹ thuật và kinh doanh không.
**Trả lời mẫu:** "Severity là mức ảnh hưởng của lỗi đến hệ thống. Priority là mức gấp cần sửa. Nặng nhưng chưa gấp: ứng dụng bị tắt ở một chức năng rất ít người dùng và sắp gỡ bỏ. Nhẹ nhưng gấp: sai tên công ty ngay trang chủ trước ngày ra mắt."
**Tránh:** chỉ nêu định nghĩa mà không có hai ví dụ trái ngược.

### 11. Retest và regression test khác nhau thế nào? [Cơ bản]
**Họ muốn biết:** bạn kiểm gì sau khi dev sửa lỗi.
**Trả lời mẫu:** "Retest là chạy lại đúng ca đã lỗi để xác nhận đã sửa. Regression là kiểm các phần liên quan để chắc việc sửa không làm hỏng chỗ khác. Khi sửa lỗi mã giảm giá, tôi retest đúng mã đó, rồi hồi quy tổng tiền, thuế, hoàn tiền và đơn không dùng mã."
**Tránh:** nghĩ regression là chạy lại tất cả mọi thứ mỗi lần.

### 12. Smoke test và sanity test khác nhau thế nào? [Cơ bản]
**Họ muốn biết:** bạn biết kiểm nhanh ở thời điểm nào.
**Trả lời mẫu:** "Smoke kiểm rộng và nông các luồng sống còn của một bản build mới, để quyết định có đáng test tiếp không. Sanity kiểm hẹp và sâu hơn ở phần vừa thay đổi. Mỗi công ty dùng hai từ này hơi khác nhau, nên tôi thống nhất với nhóm trước."
**Tránh:** tranh cãi thuật ngữ.

### 13. Verification và validation khác nhau thế nào? [Cơ bản]
**Họ muốn biết:** bạn có phân biệt "làm đúng" và "làm đúng thứ cần".
**Trả lời mẫu:** "Verification: ta có làm đúng theo đặc tả không, ví dụ review tài liệu, đối chiếu yêu cầu. Validation: sản phẩm có đáp ứng đúng nhu cầu người dùng không, ví dụ kiểm thử chấp nhận. Có thể đúng đặc tả mà vẫn sai nhu cầu, nếu đặc tả sai."

### 14. Phân vùng tương đương và phân tích giá trị biên là gì? [Cơ bản]
**Họ muốn biết:** bạn có thiết kế ca kiểm thử có phương pháp không.
**Trả lời mẫu:** "Ô tuổi chấp nhận số nguyên từ 18 đến 60. Phân vùng tương đương chia thành ba nhóm: dưới 18, từ 18 đến 60, trên 60; mỗi nhóm lấy một đại diện. Giá trị biên kiểm quanh mép vì lỗi hay nằm ở đó: 17, 18, 60, 61. Tôi thêm nhóm dữ liệu sai kiểu: để trống, chữ, số âm, số thập phân."
**Tránh:** quên các giá trị không hợp lệ.

### 15. Khi nào dùng bảng quyết định, khi nào dùng chuyển trạng thái? [Nâng cao]
**Họ muốn biết:** bạn chọn kỹ thuật theo bài toán.
**Trả lời mẫu:** "Bảng quyết định dùng khi kết quả phụ thuộc tổ hợp điều kiện, ví dụ miễn phí giao hàng theo hạng thành viên, giá trị đơn và khu vực. Chuyển trạng thái dùng khi đối tượng có vòng đời, ví dụ đơn hàng: chờ thanh toán, đã thanh toán, đang giao, hoàn tất, hủy. Khi đó tôi kiểm cả các bước chuyển không được phép, như hủy đơn đã hoàn tất."

### 16. Một ca kiểm thử tốt gồm những gì? [Cơ bản]
**Họ muốn biết:** người khác có chạy lại được ca của bạn không.
**Trả lời mẫu:** "Mã và tên nói rõ mục đích, điều kiện trước, dữ liệu cụ thể, các bước, kết quả mong đợi đo được, và liên kết tới yêu cầu. Mỗi ca nên kiểm một ý chính và không phụ thuộc ca khác."
**Tránh:** kết quả mong đợi kiểu "hệ thống hoạt động đúng".

### 17. Một báo cáo lỗi tốt gồm những gì? [Cơ bản]
**Họ muốn biết:** dev có sửa được mà không cần hỏi lại bạn không.
**Trả lời mẫu:** "Tiêu đề nói rõ cái gì hỏng, ở đâu, khi nào. Môi trường và phiên bản, điều kiện trước, bước tái hiện ngắn nhất, kết quả thực tế và mong đợi, tần suất, mức ảnh hưởng, bằng chứng như ảnh, video, log, request/response. Trước khi gửi tôi thử lại một lần và tìm xem đã có ai báo chưa."

### 18. Test plan và test strategy khác nhau thế nào? [Nâng cao]
**Họ muốn biết:** bạn từng tham gia lập kế hoạch chưa.
**Trả lời mẫu:** "Strategy là cách tiếp cận chung, thường dùng cho cả sản phẩm hoặc tổ chức: các tầng test, tự động hóa gì, tiêu chuẩn chất lượng. Plan áp dụng cho một dự án hay đợt phát hành: phạm vi, lịch, người, môi trường, rủi ro, tiêu chí bắt đầu và kết thúc. Nhóm nhỏ có thể gộp vào một trang."

### 19. Bạn biết khi nào nên dừng test? [Cơ bản]
**Họ muốn biết:** bạn ra quyết định theo rủi ro hay theo cảm tính.
**Trả lời mẫu:** "Không thể test hết, nên tôi dựa vào tiêu chí kết thúc đã thống nhất: luồng quan trọng đã chạy và đạt, không còn lỗi nặng chưa xử lý, rủi ro còn lại đã được nêu rõ. Tôi trình bày phần chưa test và rủi ro để người có trách nhiệm quyết định phát hành."
**Tránh:** "Khi hết lỗi".

---

## C. Tình huống

### 20. Yêu cầu không rõ hoặc không có tài liệu, bạn test thế nào? [Cơ bản]
**Họ muốn biết:** bạn có chủ động không.
**Trả lời mẫu:** "Tôi viết ra cách mình hiểu và các câu hỏi, gửi PO/BA/dev để xác nhận trước khi test sâu. Trong lúc chờ, tôi tham khảo thiết kế, bản cũ, sản phẩm tương tự và test khám phá theo mục tiêu có ghi chép. Điều gì đã thống nhất thì tôi ghi lại để làm căn cứ."

### 21. Chỉ còn một ngày trước khi phát hành mà chưa test xong. Bạn làm gì? [Cơ bản]
**Họ muốn biết:** khả năng ưu tiên và báo rủi ro.
**Trả lời mẫu:** "Tôi xếp việc theo rủi ro: phần vừa thay đổi, luồng liên quan tiền và dữ liệu, chức năng nhiều người dùng. Tôi báo sớm cho nhóm ba thứ: đã test gì, chưa test gì, rủi ro nếu phát hành. Rồi đưa lựa chọn: thu hẹp phạm vi, tắt tính năng bằng cờ, phát hành cho một nhóm nhỏ, hoặc lùi ngày. Quyết định thuộc về người chịu trách nhiệm sản phẩm, còn tôi bảo đảm họ có đủ thông tin."
**Tránh:** "Tôi sẽ thức đêm làm hết".

### 22. Lỗi lúc bị lúc không, bạn điều tra thế nào? [Nâng cao]
**Họ muốn biết:** tư duy gỡ lỗi.
**Trả lời mẫu:** "Tôi ghi lại đầy đủ mỗi lần gặp: thời gian, tài khoản, dữ liệu, thiết bị, mạng, phiên bản. Sau đó tìm điểm chung và đổi từng yếu tố một. Các nghi phạm thường gặp: thứ tự xử lý, bộ nhớ đệm, dữ liệu dùng chung, múi giờ, mạng chậm, nhiều máy chủ khác cấu hình. Tôi lấy mã request để đối chiếu log. Nếu chưa tái hiện được, tôi vẫn báo kèm tần suất và bằng chứng."
**Tránh:** đóng lỗi vì "không tái hiện được" sau một lần thử.

### 23. Hãy test màn hình đăng nhập. [Cơ bản]
**Họ muốn biết:** bạn có cấu trúc hay chỉ liệt kê ngẫu nhiên.
**Trả lời mẫu:** "Trước hết tôi hỏi: đăng nhập bằng gì, có khóa tài khoản không, có xác thực hai lớp không. Rồi tôi chia nhóm:
- Chức năng: đúng, sai mật khẩu, tài khoản không tồn tại, bị khóa, chưa kích hoạt, để trống, khoảng trắng thừa.
- Phiên: ghi nhớ đăng nhập, đăng xuất, hết hạn, nút quay lại sau khi đăng xuất.
- Bảo mật: thông báo lỗi không tiết lộ tài khoản có tồn tại, giới hạn số lần thử, dùng HTTPS, mật khẩu không nằm trong log hay URL.
- Trải nghiệm: bàn phím, trình đọc màn hình, dán mật khẩu, điện thoại, mạng chậm, bấm nút hai lần.
Nếu ít thời gian, tôi làm trước: đăng nhập đúng, sai mật khẩu, khóa tài khoản và đăng xuất."

### 24. Hãy test chức năng thanh toán. [Nâng cao]
**Họ muốn biết:** bạn nghĩ đến tiền, lỗi mạng và tính nhất quán.
**Trả lời mẫu:** "Ngoài luồng thành công và thẻ bị từ chối, tôi tập trung vào chỗ dễ mất tiền: bấm thanh toán hai lần, tải lại trang, mất mạng sau khi đã trừ tiền, cổng thanh toán gọi lại trễ hoặc gọi hai lần, giá đổi trong lúc thanh toán, làm tròn và tiền tệ, hoàn tiền một phần. Sau mỗi ca tôi đối chiếu ba nơi: giao diện, dữ liệu đơn hàng, và giao dịch ở cổng thanh toán. Tôi dùng môi trường thử nghiệm và thẻ test, không dùng thẻ thật."

---

## D. API

### 25. Test API khác test giao diện thế nào? Vì sao cần? [Cơ bản]
**Họ muốn biết:** bạn hiểu lợi ích của việc test ở tầng thấp hơn.
**Trả lời mẫu:** "Test API kiểm logic và dữ liệu không qua giao diện, nên nhanh, ổn định và làm được sớm, kể cả khi giao diện chưa xong. Nó cũng bắt được lỗi giao diện che mất, như máy chủ không kiểm tra dữ liệu vì giao diện đã chặn. Nhưng nó không thay được kiểm tra trải nghiệm người dùng, nên tôi dùng cả hai."

### 26. Với một API, bạn kiểm những gì? [Cơ bản]
**Họ muốn biết:** bạn có dừng ở "trả về 200" không.
**Trả lời mẫu:** "Mã trạng thái, cấu trúc và kiểu dữ liệu, giá trị đúng nghiệp vụ, header, dữ liệu thật sự được lưu. Rồi các ca sai: thiếu trường, sai kiểu, giá trị biên, không có token, token hết hạn, token của người khác, gửi trùng. Cuối cùng là thời gian phản hồi và thông báo lỗi có đủ rõ mà không lộ thông tin nội bộ."
**Tránh:** chỉ kiểm mã 200.

### 27. Phân biệt 200, 201, 204, 400, 401, 403, 404, 409, 422, 429, 500. [Cơ bản]
**Họ muốn biết:** kiến thức HTTP căn bản.
**Trả lời mẫu:** "200 thành công; 201 đã tạo mới; 204 thành công, không có nội dung trả về. 400 yêu cầu sai; 401 chưa xác thực; 403 đã xác thực nhưng không có quyền; 404 không tìm thấy; 409 xung đột với trạng thái hiện tại; 422 đúng cú pháp nhưng dữ liệu không hợp lệ; 429 gọi quá nhiều. 500 là lỗi phía máy chủ. Dữ liệu người dùng nhập sai mà trả 500 thì tôi báo là lỗi."

### 28. PUT, PATCH và POST khác nhau thế nào? Idempotent là gì? [Nâng cao]
**Họ muốn biết:** bạn hiểu hệ quả khi gửi lại yêu cầu.
**Trả lời mẫu:** "POST thường tạo mới hoặc kích hoạt xử lý. PUT thay toàn bộ tài nguyên. PATCH sửa một phần. Idempotent nghĩa là gửi một hay nhiều lần thì trạng thái cuối trên máy chủ như nhau. Theo chuẩn, PUT và DELETE idempotent; POST và PATCH không được bảo đảm. Vì vậy với thanh toán, tôi kiểm xem gửi lại cùng một khóa idempotency có tạo hai giao dịch không."

### 29. API phụ thuộc bên thứ ba chưa sẵn sàng, bạn test thế nào? [Nâng cao]
**Họ muốn biết:** bạn biết dùng mock và biết giới hạn của nó.
**Trả lời mẫu:** "Tôi mock theo tài liệu hoặc hợp đồng API, gồm cả trường hợp lỗi, chậm và dữ liệu thiếu. Nhưng mock chỉ đúng theo cách mình hiểu, nên khi bên kia sẵn sàng, tôi chạy một bộ nhỏ với môi trường thử nghiệm thật và cân nhắc contract test để phát hiện khi hai bên lệch nhau."

### 30. Authentication và authorization khác nhau thế nào? Bạn test ra sao? [Cơ bản]
**Họ muốn biết:** nền tảng bảo mật.
**Trả lời mẫu:** "Authentication xác định bạn là ai; authorization xác định bạn được làm gì. Tôi test bằng hai tài khoản: dùng token của A để xem, sửa, xóa dữ liệu của B; dùng tài khoản thường gọi API của quản trị. Tôi gọi thẳng API vì giao diện ẩn nút không có nghĩa là máy chủ đã chặn."

---

## E. SQL

Các câu dưới dùng bốn bảng: `customers(id, name, email)`, `orders(id, customer_id, total, status, created_at)`, `order_items(id, order_id, qty, price)`, `employees(id, name, salary)`.

### 31. INNER JOIN và LEFT JOIN khác nhau thế nào? Tìm khách chưa từng đặt hàng. [Cơ bản]
**Họ muốn biết:** bạn viết được JOIN và hiểu NULL.
**Trả lời mẫu:** "INNER JOIN chỉ giữ dòng khớp ở cả hai bảng. LEFT JOIN giữ mọi dòng bảng trái, bên phải không khớp thì là NULL."
```sql
SELECT c.id, c.name
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
WHERE o.id IS NULL;
```
**Tránh:** viết `= NULL`; phải dùng `IS NULL`.

### 32. Tìm email bị trùng. WHERE và HAVING khác nhau thế nào? [Cơ bản]
**Họ muốn biết:** bạn dùng được GROUP BY để kiểm dữ liệu.
**Trả lời mẫu:** "WHERE lọc từng dòng trước khi gom nhóm, HAVING lọc sau khi gom nhóm."
```sql
SELECT LOWER(email) AS email, COUNT(*) AS so_lan
FROM customers
WHERE email IS NOT NULL
GROUP BY LOWER(email)
HAVING COUNT(*) > 1;
```
**Điểm cộng:** hỏi lại xem chữ hoa, chữ thường có tính là trùng không.

### 33. Tìm mức lương cao thứ hai. [Nâng cao]
**Họ muốn biết:** bạn xử lý được trường hợp nhiều người bằng lương.
**Trả lời mẫu:** "Tôi dùng DENSE_RANK để người bằng lương cùng hạng."
```sql
SELECT name, salary
FROM (
  SELECT name, salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS hang
  FROM employees
) t
WHERE hang = 2;
```
**Tránh:** dùng `LIMIT 1 OFFSET 1` mà không nói rằng nó sai khi có hai người cùng lương cao nhất.

### 34. Tìm đơn hàng có tổng tiền không khớp với chi tiết. [Nâng cao]
**Họ muốn biết:** bạn dùng SQL để tìm lỗi thật, không chỉ để xem dữ liệu.
**Trả lời mẫu:**
```sql
SELECT o.id, o.total, COALESCE(SUM(i.qty * i.price), 0) AS tong_chi_tiet
FROM orders o
LEFT JOIN order_items i ON i.order_id = o.id
GROUP BY o.id, o.total
HAVING ABS(o.total - COALESCE(SUM(i.qty * i.price), 0)) > 0.01;
```
"Tôi dùng LEFT JOIN để bắt cả đơn không có dòng chi tiết nào. Trước khi báo lỗi, tôi kiểm xem tổng có gồm phí giao hàng, thuế hay giảm giá không."

### 35. DELETE, TRUNCATE và DROP khác nhau thế nào? [Cơ bản]
**Họ muốn biết:** bạn có an toàn khi chạm vào cơ sở dữ liệu không.
**Trả lời mẫu:** "DELETE xóa dòng, có thể kèm WHERE. TRUNCATE xóa sạch dữ liệu của bảng nhưng giữ cấu trúc. DROP xóa cả bảng. Việc hoàn tác được hay không còn tùy hệ quản trị và giao dịch. Khi dọn dữ liệu test, tôi chạy SELECT với cùng điều kiện trước, dùng giao dịch, và không làm trên môi trường thật."

---

## F. Automation

### 36. Nên tự động hóa cái gì và không nên tự động hóa cái gì? [Cơ bản]
**Họ muốn biết:** bạn có nghĩ đến chi phí và lợi ích không.
**Trả lời mẫu:** "Nên: ca hồi quy chạy nhiều lần, luồng quan trọng, kết quả xác định rõ, nhiều bộ dữ liệu. Chưa nên: tính năng còn đổi liên tục, ca chỉ chạy một lần, đánh giá thẩm mỹ hay cảm nhận. Tôi ưu tiên tự động hóa ở tầng API trước vì nhanh và ổn định, rồi giữ một số ít luồng giao diện quan trọng."
**Tránh:** "Tự động hóa 100%".

### 37. Tháp kiểm thử là gì? [Nâng cao]
**Họ muốn biết:** bạn đặt test ở tầng nào.
**Trả lời mẫu:** "Nhiều unit test ở đáy vì nhanh và rẻ, ít hơn ở tầng tích hợp/API, và ít nhất ở tầng giao diện đầu-cuối vì chậm, dễ chập chờn. Đây là định hướng chứ không phải tỉ lệ cứng. Nguyên tắc của tôi là kiểm một rủi ro ở tầng thấp nhất có thể bắt được nó."

### 38. Playwright, Cypress và Selenium khác nhau thế nào? Bạn chọn gì? [Nâng cao]
**Họ muốn biết:** bạn chọn công cụ theo bối cảnh.
**Trả lời mẫu:** "Selenium lâu đời, dùng chuẩn WebDriver, hỗ trợ nhiều ngôn ngữ và trình duyệt, nhưng thường phải tự xử lý chờ và dựng khung. Cypress chạy test ngay trong trình duyệt, trải nghiệm gỡ lỗi tốt, dùng JavaScript/TypeScript, nhưng có giới hạn với nhiều tab. Playwright chạy được Chromium, Firefox, WebKit, tự chờ phần tử sẵn sàng, có sẵn chạy song song, trace và test API. Dự án mới tôi nghiêng về Playwright; dự án đã có bộ Selenium lớn và ổn định thì tôi không viết lại chỉ vì công cụ mới."
**Tránh:** chê công cụ mà công ty đang dùng.

### 39. Test chập chờn (flaky) là gì? Bạn xử lý thế nào? [Nâng cao]
**Họ muốn biết:** kinh nghiệm thật với automation.
**Trả lời mẫu:** "Là test lúc đạt lúc trượt dù mã không đổi. Tôi xem trace và log để tìm nguyên nhân: chờ sai cách, dữ liệu dùng chung, test phụ thuộc thứ tự, phụ thuộc dịch vụ ngoài. Cách sửa: chờ theo điều kiện thay vì chờ cố định, mỗi test tự tạo dữ liệu, mock dịch vụ ngoài. Retry chỉ là tạm thời và phải được theo dõi, vì flaky đôi khi là lỗi thật của sản phẩm."
**Tránh:** "Tôi thêm sleep" hoặc "Tôi tăng số lần retry".

### 40. Bạn chọn locator thế nào? [Nâng cao]
**Họ muốn biết:** bộ test của bạn có dễ bảo trì không.
**Trả lời mẫu:** "Tôi ưu tiên thứ người dùng nhìn thấy: vai trò và tên, nhãn của ô nhập, ví dụ `getByRole('button', { name: 'Đăng nhập' })`. Khi không đủ rõ thì dùng `data-testid` thống nhất với dev. Tôi tránh XPath dài và class sinh tự động vì chỉ cần đổi giao diện là hỏng."

### 41. Page Object Model là gì? Có nhược điểm gì? [Nâng cao]
**Họ muốn biết:** bạn tổ chức mã thế nào.
**Trả lời mẫu:** "Mỗi trang hoặc thành phần có một lớp chứa locator và hành động, test chỉ gọi hành động. Giao diện đổi thì sửa một chỗ. Nhược điểm: dễ phình to và nhiều lớp thừa với dự án nhỏ. Tôi tách theo thành phần, và với Playwright thì kết hợp fixture để chuẩn bị sẵn trạng thái."

---

## G. CI/CD

### 42. Bạn đưa test vào CI/CD thế nào? [Nâng cao]
**Họ muốn biết:** bạn hiểu test nào chạy lúc nào.
**Trả lời mẫu:** "Mỗi pull request chạy kiểm tra mã, unit test, API test và một bộ smoke giao diện, mục tiêu phản hồi trong vài phút. Bộ hồi quy đầy đủ chạy theo lịch hoặc trước phát hành. Sau khi triển khai thì chạy smoke trên môi trường đó. Khi trượt, pipeline lưu báo cáo, ảnh và trace để điều tra mà không phải chạy lại."

### 43. Bộ test chạy quá lâu, bạn làm gì? [Nâng cao]
**Họ muốn biết:** cách tối ưu.
**Trả lời mẫu:** "Tôi đo trước để biết test nào chậm. Sau đó chạy song song và chia shard, muốn vậy test phải độc lập dữ liệu. Tôi chuyển ca kiểm logic từ giao diện xuống API, đăng nhập một lần rồi dùng lại trạng thái, bỏ ca trùng, và tách bộ chạy cho pull request với bộ chạy hằng đêm."

### 44. Test đạt trên máy bạn nhưng trượt trên CI. Vì sao? [Nâng cao]
**Họ muốn biết:** khả năng gỡ lỗi môi trường.
**Trả lời mẫu:** "Tôi so sự khác nhau: phiên bản trình duyệt và thư viện, kích thước màn hình, múi giờ và ngôn ngữ, máy CI yếu hơn nên lộ lỗi chờ, biến môi trường thiếu, dữ liệu có sẵn chỉ trên máy tôi, thứ tự chạy song song. Tôi mở trace của lần trượt trước, rồi chạy lại trong cùng container với CI."

### 45. Bạn quản lý mật khẩu, khóa API trong test thế nào? [Nâng cao]
**Họ muốn biết:** thói quen an toàn.
**Trả lời mẫu:** "Để trong kho secrets của CI hoặc biến môi trường, không ghi vào mã. Tôi dùng tài khoản test có quyền tối thiểu, không in secrets ra log hay báo cáo. Nếu lỡ commit thì phải thu hồi và đổi khóa ngay, vì xóa ở commit sau thì khóa vẫn còn trong lịch sử git."

---

## H. An toàn thông tin

### 46. QA có cần test bảo mật không? Bạn làm được phần nào? [Cơ bản]
**Họ muốn biết:** bạn biết giới hạn của mình.
**Trả lời mẫu:** "Có. QA biết rõ nghiệp vụ và vai trò người dùng nên rất phù hợp để kiểm phân quyền, phiên đăng nhập, kiểm tra dữ liệu ở máy chủ và lộ thông tin. Kiểm thử xâm nhập chuyên sâu thì cần chuyên gia. Tôi chỉ test trên hệ thống và phạm vi được cho phép."
**Tránh:** kể chuyện tự ý thử tấn công một trang web thật.

### 47. IDOR là gì? Bạn kiểm thế nào? [Nâng cao]
**Họ muốn biết:** bạn hiểu lỗi phân quyền rất hay gặp.
**Trả lời mẫu:** "Là khi đổi mã định danh trong yêu cầu thì xem được dữ liệu của người khác, vì máy chủ không kiểm quyền sở hữu. Tôi tạo hai tài khoản test, đăng nhập A, gọi `/orders/{mã đơn của B}`; mong đợi 403 hoặc 404. Tôi thử cả xem, sửa, xóa và tải tệp, rồi thêm ca này vào test API tự động."

### 48. SQL injection và XSS khác nhau thế nào? Cách phòng? [Nâng cao]
**Họ muốn biết:** kiến thức nền về lỗ hổng dữ liệu đầu vào.
**Trả lời mẫu:** "SQL injection là dữ liệu nhập bị ghép vào câu truy vấn nên làm thay đổi lệnh chạy ở cơ sở dữ liệu; phòng bằng truy vấn tham số hóa. XSS là dữ liệu nhập được hiển thị thành mã chạy trong trình duyệt người khác; phòng bằng mã hóa đầu ra theo ngữ cảnh, thêm CSP làm lớp bảo vệ phụ. Kiểm tra đầu vào giúp ích nhưng không thay được hai cách trên."

### 49. Bạn tìm thấy một lỗi bảo mật nghiêm trọng, bạn báo thế nào? [Nâng cao]
**Họ muốn biết:** bạn có cẩn thận với thông tin nhạy cảm không.
**Trả lời mẫu:** "Tôi dừng ở mức đủ chứng minh, không lấy thêm dữ liệu. Tôi báo qua kênh hạn chế người xem theo quy trình của công ty, không đăng ở nhóm chat chung. Báo cáo có bước tái hiện, ảnh hưởng, phạm vi và dữ liệu đã che. Sau khi sửa, tôi kiểm lại và tìm lỗi cùng loại ở các chức năng khác."

---

## I. Câu bạn nên hỏi lại nhà tuyển dụng

Chọn 2–3 câu. Câu trả lời cũng giúp bạn quyết định có nên nhận việc không.

- QA tham gia từ lúc bàn yêu cầu hay chỉ nhận khi dev đã làm xong?
- Tỉ lệ QA và dev trong nhóm là bao nhiêu? Ai quyết định phát hành?
- Hiện có bao nhiêu phần test tự động, chạy trong CI chưa, và ai bảo trì?
- Lỗi lọt ra môi trường thật gần đây được xử lý và rút kinh nghiệm thế nào?
- Sau 3 tháng đầu, anh/chị mong người ở vị trí này làm được gì?

## J. Chuẩn bị trong 24 giờ trước phỏng vấn

1. Đọc mô tả công việc, gạch chân 5 kỹ năng, chuẩn bị một ví dụ thật cho mỗi kỹ năng.
2. Dùng thử sản phẩm của công ty như người dùng bình thường, ghi 2–3 nhận xét mang tính xây dựng.
3. Chuẩn bị ba chuyện theo STAR: một lỗi khó, một lần bất đồng, một lần sai và đã sửa.
4. Tập nói câu 1, 3, 5, 21, 23 thành tiếng, có bấm giờ.
5. Viết sẵn hai câu SQL (31, 32) mà không nhìn đáp án.
