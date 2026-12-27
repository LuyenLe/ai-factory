# 8A | Test hiệu năng nền tảng | Đo tải, đọc phân vị và tìm nút thắt ở mức đủ đi làm
## 8A.1 Đo cái gì khi nói "nhanh hay chậm" | Hiểu throughput, độ trễ, phân vị và tỉ lệ lỗi | 20
"Trang chậm" là một cảm giác. Test hiệu năng biến nó thành **số đo** để nói chuyện bằng dữ liệu.

#### Bốn con số cốt lõi
| Số đo | Nghĩa |
|---|---|
| Throughput (req/s) | Mỗi giây phục vụ được bao nhiêu yêu cầu |
| Độ trễ (latency, ms) | Một yêu cầu mất bao lâu mới có phản hồi |
| Phân vị (p50, p95, p99) | p95 = 95% yêu cầu nhanh hơn mức này; nói về số đông chứ không phải số may mắn |
| Tỉ lệ lỗi | Bao nhiêu phần trăm yêu cầu hỏng hoặc quá hạn |

#### Vì sao trung bình đánh lừa
Trung bình (average) bị vài yêu cầu rất nhanh kéo xuống, che mất nhóm người dùng chịu cảnh chậm. **Luôn nhìn p95 và p99.** Trung bình 200ms nghe ổn, nhưng p99 là 4 giây nghĩa là cứ 100 người thì 1 người đợi 4 giây.

Thử ngay một lượt tải nhẹ để thấy các số này:

```perf run
{ endpoint: '/api/products', vus: 5, duration: 10, think: 0 }
```

> Hai con số đi cùng nhau: throughput cho biết sức chứa, độ trễ cho biết trải nghiệm. Một hệ thống throughput cao nhưng p95 cao vẫn là hệ thống tệ với người dùng.
### Làm cùng
:::quiz
Báo cáo ghi: độ trễ trung bình 180ms, p99 là 3.800ms. Kết luận đúng?
+ Phần lớn nhanh, nhưng khoảng 1% người dùng phải đợi gần 4 giây — cần xem nhóm đuôi này :: Đúng. Trung bình đẹp che mất phần đuôi chậm; p99 mới lộ ra.
- Mọi người đều thấy khoảng 180ms :: Trung bình không nói lên điều đó; p99 cho thấy có nhóm rất chậm.
- p99 cao chắc do đo sai :: Đuôi chậm là hiện tượng thật và thường gặp, không phải lỗi đo.
:::
### Tự làm
:::spot
Đọc bảng kết quả tải bốn endpoint. Chọn **1 dòng** là nơi cần tối ưu trước.
code:
```
endpoint          throughput   p95       p99
/api/products     250 req/s    92 ms     95 ms
/api/report       21 req/s     1136 ms   1182 ms
/api/search       120 req/s    180 ms    210 ms
/api/login        140 req/s    110 ms    130 ms
```
hint: Nhìn p95 và p99, không nhìn throughput
line: 3 :: /api/report có p95 hơn 1.1 giây, chậm gấp nhiều lần phần còn lại: đây là nút thắt cần tối ưu trước.
line: 2 :: không :: /api/products p95 92ms, rất nhanh.
line: 4 :: không :: /api/search p95 180ms, chấp nhận được.
line: 5 :: không :: /api/login p95 110ms, ổn.
why: throughput thấp của /api/report là hệ quả của việc mỗi yêu cầu quá chậm, không phải lý do để bỏ qua.
:::
:::quiz
Tại sao nên báo cáo p95/p99 thay vì chỉ trung bình?
+ Vì trung bình bị số nhanh kéo xuống, che mất nhóm người dùng chịu cảnh chậm :: Đúng. Phân vị mô tả trải nghiệm số đông và phần đuôi.
- Vì trung bình khó tính hơn :: Trung bình dễ tính; vấn đề là nó dễ gây hiểu nhầm.
- Vì p95 luôn nhỏ hơn trung bình :: Ngược lại, p95 thường lớn hơn trung bình.
:::
## 8A.2 Bốn loại kiểm thử tải | Phân biệt load, stress, soak và spike để chọn đúng việc | 15
Không phải lúc nào cũng "bắn thật nhiều". Mỗi loại trả lời một câu hỏi khác nhau.

| Loại | Câu hỏi trả lời | Cách làm |
|---|---|---|
| Load (tải thường) | Chịu được mức tải dự kiến không? | Giữ mức tải bình thường một lúc, xem p95 và lỗi |
| Stress (tải cực hạn) | Gãy ở đâu, gãy thế nào? | Tăng tải dần tới khi hỏng, tìm điểm giới hạn |
| Soak (tải kéo dài) | Chạy lâu có rò rỉ, chậm dần không? | Giữ tải vừa trong nhiều giờ |
| Spike (tải đột biến) | Chịu được cú tăng vọt rồi về bình thường không? | Tăng vọt tức thì rồi hạ |

#### Chọn theo rủi ro thật
Trang bán hàng ngày thường cần **load**; chuẩn bị đợt sale cần **spike**; dịch vụ chạy nền lâu dài cần **soak**; trước khi mở rộng hạ tầng cần **stress** để biết trần.

> Loại test không quan trọng bằng câu hỏi bạn muốn trả lời. Hỏi "mình sợ điều gì xảy ra?" trước, rồi chọn loại test tương ứng.
### Làm cùng
:::quiz
Sắp có đợt flash sale, lượng truy cập tăng vọt trong 5 phút rồi về bình thường. Nên chạy loại test nào?
+ Spike test: tăng tải đột ngột rồi hạ, xem hệ thống có trụ và hồi phục được không :: Đúng. Đúng hình dạng tải của flash sale.
- Soak test :: Soak cho tải kéo dài nhiều giờ, không mô tả cú tăng vọt.
- Chỉ cần load test mức bình thường :: Không phản ánh được cú tăng vọt của flash sale.
:::
### Tự làm
:::quiz
Dịch vụ xử lý nền chạy 24/7, nghi ngờ rò rỉ bộ nhớ làm chậm dần sau vài giờ. Loại test phù hợp?
+ Soak test: giữ tải vừa phải trong thời gian dài để lộ ra rò rỉ và chậm dần :: Đúng. Vấn đề chỉ xuất hiện sau thời gian dài.
- Spike test :: Spike ngắn không đủ thời gian để lộ rò rỉ.
- Stress test một lần :: Một cú tải mạnh ngắn không mô phỏng được việc chạy lâu.
:::
:::write
Đội bạn sắp ra mắt một API mới và muốn biết nó "chịu được bao nhiêu". Viết 3–5 câu: bạn sẽ chạy những loại test tải nào, theo thứ tự nào, và mỗi loại trả lời câu hỏi gì.
hint: Bắt đầu từ load (mức dự kiến), rồi stress (tìm trần), cân nhắc spike và soak theo rủi ro
check: Có nhắc load test cho mức tải dự kiến :: /load|tải thường|mức.*dự kiến|bình thường/i.test(t)
check: Có nhắc stress test để tìm giới hạn :: /stress|cực hạn|giới hạn|trần|gãy|tới khi hỏng/i.test(t)
check: Viết đủ ý :: t.split(/[.!?\n]/).filter(s => s.trim().length > 15).length >= 3
sol:
```
Trước hết tôi chạy load test ở mức tải dự kiến, giữ một lúc để xem p95 và tỉ lệ lỗi có nằm trong mục tiêu không; đây là câu hỏi "chịu được mức bình thường chứ?". Tiếp theo chạy stress test, tăng tải dần cho tới khi hệ thống bắt đầu chậm hẳn hoặc trả lỗi, để biết trần chịu đựng và cách nó gãy. Nếu sắp có sự kiện tăng đột biến như sale, tôi thêm spike test: tăng vọt rồi hạ, xem có trụ và hồi phục không. Với dịch vụ chạy lâu dài, tôi thêm soak test chạy nhiều giờ để phát hiện rò rỉ và chậm dần. Thứ tự này đi từ "bình thường" đến "cực hạn" đến các rủi ro riêng.
```
:::
## 8A.3 Chạy thử tải đầu tiên | Tự chỉnh số người dùng ảo và đọc kết quả | 25
Một kịch bản tải gồm: **endpoint** cần bắn, **vus** (số người dùng ảo gửi liên tục), **duration** (giây), và **think** (ms nghỉ giữa các lần gọi). Phòng tập này mô phỏng một máy chủ có 10 luồng xử lý.

```perf run
{ endpoint: '/api/products', vus: 20, duration: 10, think: 0 }
```

Tăng `vus` thì throughput tăng — tới khi máy chủ hết luồng rảnh. Quá điểm đó, thêm người chỉ làm **xếp hàng dài hơn**, tức p95 tăng còn throughput gần như đứng yên. Đó là điểm bão hòa.

> Chỉ bắn ở phòng tập giả lập này hoặc hệ thống bạn được phép test. Bắn tải vào hệ thống thật của người khác là tấn công từ chối dịch vụ — phạm pháp, không bao giờ làm.
### Làm cùng
:::perf
Chỉnh kịch bản để đạt **throughput trên 100 req/s** trên `/api/products` mà vẫn giữ **p95 dưới 150ms**. Tăng `vus` lên và chạy lại.
hint: Máy chủ có 10 luồng; /api/products rất nhẹ nên chịu được nhiều người
hint: Thử vus khoảng 10
start:
```
{ endpoint: '/api/products', vus: 1, duration: 10, think: 0 }
```
goal: Throughput trên 100 req/s :: m.rps > 100
goal: p95 dưới 150ms :: m.p95 < 150
sol:
```
{ endpoint: '/api/products', vus: 10, duration: 10, think: 0 }
```
why: Endpoint nhẹ nên 10 người dùng ảo vẫn chưa làm xếp hàng: throughput cao mà độ trễ vẫn thấp.
:::
### Tự làm
:::perf
Bắn `/api/report` (báo cáo nặng) với **20 người dùng ảo** và quan sát độ trễ. Đạt khi **p95 vượt 800ms** — đó là dấu hiệu endpoint này quá chậm dưới tải.
hint: Đổi endpoint sang /api/report và đặt vus 20
start:
```
{ endpoint: '/api/report', vus: 3, duration: 10, think: 0 }
```
goal: Bắn đúng endpoint báo cáo :: m.endpoint === '/api/report'
goal: p95 vượt 800ms dưới tải 20 người :: m.p95 > 800 && m.vus >= 20
sol:
```
{ endpoint: '/api/report', vus: 20, duration: 10, think: 0 }
```
why: Mỗi báo cáo tốn khoảng 500ms, chỉ 10 luồng nên 20 người là đã xếp hàng, p95 vọt lên hơn 1 giây.
:::
:::quiz
Tăng `vus` nhưng throughput gần như không tăng, chỉ p95 tăng vọt. Nghĩa là gì?
+ Đã tới điểm bão hòa: máy chủ hết luồng rảnh, thêm người chỉ làm hàng đợi dài thêm :: Đúng. Đây là dấu hiệu kinh điển của bão hòa.
- Máy chủ đang chạy nhanh hơn :: throughput đứng yên nghĩa là không nhanh hơn.
- Cần thêm người dùng ảo nữa :: Thêm nữa chỉ làm p95 tệ hơn, không tăng throughput.
:::
## 8A.4 Đọc kết quả và tìm nút thắt | So các endpoint để biết tối ưu chỗ nào trước | 20
Khi hệ thống chậm, đừng đoán. Đo từng endpoint, so sánh, và tối ưu chỗ chậm nhất trước — đó mới là chỗ cho lại nhiều nhất.

So một endpoint nhẹ và một endpoint nặng ở cùng mức tải:

```perf run
{ endpoint: '/api/products', vus: 20, duration: 10 }
```
```perf run
{ endpoint: '/api/report', vus: 20, duration: 10 }
```

Cùng 20 người dùng, `/api/products` vẫn nhanh còn `/api/report` đã nghẽn. Nút thắt nằm ở endpoint nặng, không phải ở toàn hệ thống.

> Quy tắc: tối ưu theo bằng chứng, không theo cảm giác. Đo trước, tìm endpoint hoặc truy vấn chậm nhất, sửa nó, rồi đo lại để xác nhận đã nhanh hơn.
### Làm cùng
:::perf
Chứng minh `/api/report` là nút thắt: bắn nó với 20 người dùng và cho thấy **p95 vượt 1000ms**.
hint: endpoint /api/report, vus 20
start:
```
{ endpoint: '/api/products', vus: 20, duration: 10 }
```
goal: Đo đúng endpoint báo cáo :: m.endpoint === '/api/report'
goal: p95 vượt 1000ms :: m.p95 > 1000
sol:
```
{ endpoint: '/api/report', vus: 20, duration: 10 }
```
why: So với /api/products cùng tải thì rõ: nút thắt nằm ở endpoint báo cáo.
:::
### Tự làm
:::spot
Một đội báo "toàn hệ thống chậm" và định nâng cấp mọi máy chủ. Đọc kết quả đo dưới đây, chọn **1 dòng** chỉ ra nơi thật sự cần sửa.
code:
```
endpoint             p95        ghi chú
/api/products        90 ms      bình thường
/api/orders          150 ms     bình thường
/api/report          1900 ms    truy vấn gộp toàn bộ đơn, không lọc theo ngày
/api/login           120 ms     bình thường
```
hint: Chỉ một endpoint lệch hẳn; ghi chú đã gợi ý nguyên nhân
line: 4 :: /api/report p95 1900ms với truy vấn gộp toàn bộ, không lọc: sửa truy vấn ở đây rẻ và hiệu quả hơn nâng cấp cả hệ thống.
line: 2 :: không :: /api/products bình thường.
line: 3 :: không :: /api/orders bình thường.
line: 5 :: không :: /api/login bình thường.
why: Nâng cấp toàn bộ máy chủ tốn kém mà không chạm đúng nguyên nhân; nút thắt chỉ ở một endpoint.
:::
:::quiz
Sau khi tìm ra endpoint chậm nhất và sửa, bước tiếp theo bắt buộc là gì?
+ Đo lại cùng kịch bản để xác nhận đã nhanh hơn và không đẩy nút thắt sang chỗ khác :: Đúng. Luôn đo lại sau khi sửa.
- Tin là đã xong vì đã sửa đúng chỗ :: Chưa đo lại thì chưa biết có thật sự tốt hơn không.
- Tối ưu tiếp mọi endpoint còn lại :: Chưa cần; những cái khác đang ổn.
:::
## 8A.5 Đặt mục tiêu hiệu năng | Dùng SLA, SLO và ngưỡng để biết thế nào là "đạt" | 15
Không có mục tiêu thì mọi con số đều vô nghĩa. Hiệu năng cần một đích rõ ràng, thống nhất trước.

| Từ | Nghĩa |
|---|---|
| SLA | Cam kết với khách hàng, thường kèm hậu quả nếu vi phạm |
| SLO | Mục tiêu nội bộ đội tự đặt, thường chặt hơn SLA |
| Ngưỡng (threshold) | Con số cụ thể để test tự phán "đạt" hay "trượt" |

Một SLO tốt cụ thể và đo được: "p95 của trang danh sách dưới 300ms ở mức 100 người dùng đồng thời, tỉ lệ lỗi dưới 1%". Từ đó đặt ngưỡng trong test để nó tự báo đỏ khi vượt.

> Không có ngưỡng thì test tải chỉ ra một đống số không ai biết tốt hay xấu. Có ngưỡng, test hiệu năng mới chặn được hồi quy một cách tự động.
### Làm cùng
:::quiz
SLO nào dưới đây dùng được để đặt ngưỡng cho test?
+ "p95 của /api/products dưới 300ms ở 100 người đồng thời, lỗi dưới 1%" :: Đúng. Cụ thể, đo được, có điều kiện tải rõ ràng.
- "Trang phải nhanh" :: Không đo được, không đặt ngưỡng được.
- "Phải nhanh hơn đối thủ" :: Mơ hồ, không có con số để test tự phán.
:::
### Tự làm
:::write
Viết một SLO đo được cho API tìm kiếm của một trang bán hàng, rồi nêu bạn sẽ đặt ngưỡng nào trong test tải để tự bắt khi vi phạm. 3–5 câu.
hint: Gồm: số đo (p95/p99), con số cụ thể, điều kiện tải, tỉ lệ lỗi
check: Có số đo phân vị kèm con số cụ thể :: /p9[0-9].*\d|\d+\s?ms|dưới \d/i.test(t)
check: Có nêu điều kiện tải (số người đồng thời) :: /\d+\s*(người|vus|đồng thời|user)/i.test(t)
check: Có nhắc ngưỡng để test tự bắt :: /ngưỡng|threshold|tự.*(báo|bắt|trượt)|đỏ khi|vi phạm/i.test(t)
sol:
```
SLO cho API tìm kiếm: p95 dưới 400ms và p99 dưới 800ms khi có 100 người dùng đồng thời, tỉ lệ lỗi dưới 1%. Đây là mục tiêu nội bộ, chặt hơn mức tối thiểu hứa với khách. Trong test tải, tôi đặt ngưỡng đúng theo SLO: nếu p95 vượt 400ms hoặc tỉ lệ lỗi vượt 1% ở mức 100 người, test tự báo trượt. Nhờ vậy mỗi lần chạy, test tự phán đạt hay không mà không cần ai ngồi đọc số. Ngưỡng này cũng chặn được hồi quy: ai đẩy một thay đổi làm chậm tìm kiếm sẽ bị bắt ngay.
```
:::
## 8A.6 Kiểm tra hiệu năng nền tảng @kiemtra | Tự chạy tải và chỉnh để đạt mục tiêu | 30
### Tự làm
:::perf
`/api/report` phải phục vụ được **40 người dùng ảo mà không có yêu cầu nào quá hạn** (errors = 0). Mặc định máy chủ chỉ có 10 luồng nên sẽ nghẽn — hãy **tăng số luồng** (`capacity`) để chịu nổi.
hint: Giữ vus 40, tăng capacity (ví dụ 40) để đủ luồng xử lý
hint: errors là số yêu cầu vượt quá hạn 2000ms
start:
```
{ endpoint: '/api/report', vus: 40, duration: 10 }
```
goal: Giữ tải 40 người dùng ảo :: m.vus >= 40 && m.endpoint === '/api/report'
goal: Không có yêu cầu nào quá hạn :: m.errors === 0
sol:
```
{ endpoint: '/api/report', vus: 40, duration: 10, capacity: 40 }
```
why: Thêm luồng xử lý giúp các yêu cầu không phải xếp hàng tới mức quá hạn. Đây là một cách mở rộng theo chiều ngang.
:::
:::quiz
Chọn hai điều đúng khi làm test hiệu năng.
+ Luôn đọc p95/p99 và tỉ lệ lỗi, không chỉ trung bình :: Đúng. Phân vị và lỗi mới mô tả trải nghiệm thật.
+ Đặt mục tiêu (SLO) và ngưỡng trước khi chạy để biết thế nào là đạt :: Đúng. Có đích thì số đo mới có nghĩa.
- Chỉ cần tăng người dùng ảo càng nhiều càng tốt :: Quá điểm bão hòa chỉ làm p95 tệ, không cho thêm thông tin hữu ích.
- Bắn tải vào hệ thống thật của bên khác để đo cho sát :: Đó là tấn công từ chối dịch vụ, không bao giờ làm.
:::
:::write
Sau khi tối ưu endpoint báo cáo, bạn cần thuyết phục đội rằng nó đã nhanh hơn. Viết 3–5 câu nêu quy trình bạn làm: đo trước, sửa, đo lại, và trình bày bằng số nào.
hint: Nhấn mạnh so sánh trước/sau bằng cùng kịch bản, dùng p95/p99 và throughput
check: Có nêu đo trước và đo lại bằng cùng kịch bản :: /trước.*sau|đo lại|cùng kịch bản|so sánh|before.*after/i.test(t)
check: Có dùng số đo cụ thể (p95/p99/throughput) :: /p9[0-9]|throughput|req\/s|độ trễ|phân vị/i.test(t)
check: Viết đủ ý :: t.split(/[.!?\n]/).filter(s => s.trim().length > 15).length >= 3
sol:
```
Trước khi sửa, tôi chạy một kịch bản tải cố định trên endpoint báo cáo và ghi lại các số: throughput, p95, p99 và tỉ lệ lỗi. Sau khi sửa truy vấn, tôi chạy lại đúng kịch bản đó, cùng số người dùng ảo và thời lượng, để so sánh công bằng. Tôi trình bày bằng bảng trước/sau: ví dụ p95 giảm từ 1900ms xuống 400ms, throughput tăng từ 21 lên 60 req/s, lỗi quá hạn về 0. Con số cùng điều kiện thuyết phục hơn lời nói. Cuối cùng tôi kiểm xem việc sửa có đẩy nút thắt sang endpoint khác không bằng cách đo lại cả nhóm.
```
:::
