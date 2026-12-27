# 8B | Test hiệu năng chuyên sâu | Mô hình tải thực tế, điểm bão hòa, hồi quy và cổng hiệu năng trong CI
## 8B.1 Mô hình tải sát thực tế | Dùng thời gian nghĩ và số đồng thời cho giống người thật | 25
Ở 8A bạn bắn liên tục, không nghỉ. Người thật không vậy: họ đọc, suy nghĩ, rồi mới bấm tiếp. Bỏ qua điều này là **thổi phồng** tải một cách sai lệch.

#### Thời gian nghĩ (think time)
Giữa hai lần gọi, người dùng thật nghỉ vài giây. Thêm `think` vào kịch bản làm mỗi người dùng ảo giống một người thật hơn, và cho con số đồng thời đúng nghĩa hơn.

So hai lượt cùng 30 người dùng, khác nhau ở thời gian nghĩ:

```perf run
{ endpoint: '/api/products', vus: 30, duration: 10, think: 0 }
```
```perf run
{ endpoint: '/api/products', vus: 30, duration: 10, think: 1000 }
```

Không nghĩ, 30 người ảo dồn dập như hàng trăm người thật. Có nghĩ 1 giây, 30 người ảo mới xấp xỉ 30 người thật.

#### Định luật Little
Số người trong hệ thống ≈ throughput × thời gian mỗi người ở lại. Hệ quả thực dụng: muốn mô phỏng N người đồng thời, chỉnh số người ảo và thời gian nghĩ sao cho throughput × (độ trễ + think) ≈ N.

> Một bài test tải "đẹp" nhưng không có thời gian nghĩ thường nói dối theo hướng bi quan: nó tạo tải đậm đặc hơn thực tế, khiến bạn lo sợ hoặc tối ưu nhầm chỗ.
### Làm cùng
:::quiz
Vì sao thêm thời gian nghĩ vào kịch bản lại cho kết quả sát thực tế hơn?
+ Vì người thật nghỉ giữa các thao tác; không nghỉ thì mỗi người ảo tạo tải nặng hơn một người thật nhiều lần :: Đúng. Think time biến "người ảo" thành xấp xỉ người thật.
- Vì nó làm test chạy nhanh hơn :: Thực ra kéo dài hơn; mục tiêu là đúng, không phải nhanh.
- Vì máy chủ thích có khoảng nghỉ :: Vấn đề là mô phỏng hành vi người dùng cho đúng, không phải chiều máy chủ.
:::
### Tự làm
:::perf
Mô phỏng khoảng 30 người **thật** duyệt `/api/products`: thêm thời gian nghĩ để throughput về mức thực tế (**dưới 60 req/s**) mà p95 vẫn thấp (**dưới 150ms**).
hint: Thêm think khoảng 1000 (ms) vào kịch bản
start:
```
{ endpoint: '/api/products', vus: 30, duration: 10, think: 0 }
```
goal: Throughput về mức thực tế, dưới 60 req/s :: m.rps < 60
goal: p95 vẫn thấp, dưới 150ms :: m.p95 < 150
sol:
```
{ endpoint: '/api/products', vus: 30, duration: 10, think: 1000 }
```
why: Có thời gian nghĩ, 30 người ảo tạo tải giống 30 người thật, không còn là tải dồn dập phi thực tế.
:::
:::quiz
Bạn cần mô phỏng 100 người dùng đồng thời. Theo định luật Little, bạn chỉnh gì?
+ Chỉnh số người ảo và thời gian nghĩ sao cho throughput × (độ trễ + think) xấp xỉ 100 :: Đúng. Số đồng thời là hệ quả của throughput và thời gian ở lại.
- Chỉ cần đặt đúng 100 người ảo, bỏ qua think :: Không think thì 100 người ảo tạo tải nặng hơn 100 người thật nhiều.
- Tăng thời lượng test lên 100 giây :: Thời lượng không quyết định số người đồng thời.
:::
## 8B.2 Điểm bão hòa và bão thử lại | Nhận ra trần throughput và vòng xoáy thử lại | 20
Mọi hệ thống đều có trần: quá một mức tải, throughput không tăng nữa, chỉ có độ trễ và lỗi tăng. Người làm hiệu năng phải tìm ra điểm này.

Đẩy `/api/report` lên cao dần và nhìn throughput chững lại còn p95 vọt lên:

```perf run
{ endpoint: '/api/report', vus: 40, duration: 10, think: 0 }
```

#### Điểm đầu gối (knee)
Trước điểm bão hòa, thêm tải thì throughput tăng. Sau điểm đó, throughput đứng yên còn độ trễ tăng dốc đứng — đồ thị cong như đầu gối. Dung lượng an toàn nên đặt **trước** đầu gối, chừa biên.

#### Bão thử lại (retry storm)
Khi hệ thống chậm, client tự thử lại thường làm mọi thứ tệ hơn: mỗi lần chậm đẻ thêm yêu cầu, chồng lên tải đang quá sức, kéo sập hẳn. Thử lại phải có giới hạn và có khoảng lùi tăng dần (backoff).

> Biết trần của hệ thống quan trọng hơn biết nó "nhanh". Một hệ thống nhanh nhưng trần thấp sẽ gục ngay khi có đột biến; một hệ thống chậm hơn chút nhưng trần cao lại trụ được.
### Làm cùng
:::perf
Đẩy `/api/report` tới gần trần throughput: đạt **ít nhất 19 req/s**, rồi để ý p95 đã cao thế nào — đó là dấu hiệu đã chạm bão hòa.
hint: Máy chủ 10 luồng, mỗi báo cáo ~500ms, nên trần khoảng 20 req/s; đặt vus đủ lớn
start:
```
{ endpoint: '/api/report', vus: 3, duration: 10 }
```
goal: Bắn đúng endpoint báo cáo :: m.endpoint === '/api/report'
goal: Đạt gần trần throughput (≥ 19 req/s) :: m.rps >= 19
sol:
```
{ endpoint: '/api/report', vus: 25, duration: 10 }
```
why: Throughput chạm trần ~20 req/s dù tăng người; thêm người chỉ đẩy p95 lên, đó là bão hòa.
:::
### Tự làm
:::write
Một dịch vụ chậm lại vào giờ cao điểm, rồi sập hẳn. Nhật ký cho thấy số yêu cầu tăng vọt dù lượng người dùng không đổi. Viết 3–5 câu giải thích bão thử lại và cách chặn.
hint: Client thử lại khi chậm → thêm tải → càng chậm; chặn bằng giới hạn số lần, backoff tăng dần, cầu dao (circuit breaker)
check: Có mô tả vòng xoáy thử lại làm tải tăng :: /thử lại|retry|tự.*gọi lại|đẻ thêm|chồng.*tải|vòng xoáy/i.test(t)
check: Có nêu cách chặn (giới hạn/backoff/cầu dao) :: /giới hạn|backoff|lùi.*dần|cầu dao|circuit breaker|hàng đợi|từ chối sớm/i.test(t)
check: Viết đủ ý :: t.split(/[.!?\n]/).filter(s => s.trim().length > 15).length >= 3
sol:
```
Khi dịch vụ chậm, client tưởng yêu cầu thất bại nên tự gửi lại; mỗi người dùng giờ tạo nhiều yêu cầu hơn dù số người không đổi. Lượng yêu cầu thừa này chồng lên hệ thống vốn đã quá tải, làm nó càng chậm, lại sinh thêm lần thử lại nữa — một vòng xoáy kéo tới sập. Để chặn, giới hạn số lần thử lại và dùng khoảng lùi tăng dần có pha ngẫu nhiên (exponential backoff with jitter) để các client không cùng dội lại một lúc. Thêm cầu dao (circuit breaker): khi lỗi vượt ngưỡng thì tạm ngừng gọi, cho hệ thống hồi phục. Ở phía máy chủ, từ chối sớm hoặc xếp hàng có giới hạn cũng giúp không nhận quá sức.
```
:::
:::quiz
throughput đã chững ở 20 req/s nhưng bạn vẫn tăng người dùng ảo. Điều gì xảy ra và nên làm gì?
+ p95 và lỗi tăng mà throughput không tăng; nên đặt dung lượng an toàn trước điểm bão hòa :: Đúng. Quá đầu gối chỉ hại, không lợi.
- throughput sẽ sớm vượt 20 nếu thêm người nữa :: Đã chạm trần thì thêm người không vượt được.
- Nên giảm thời lượng test :: Không liên quan; vấn đề là đã tới trần.
:::
## 8B.3 Phát hiện hồi quy hiệu năng | Bắt lúc một thay đổi làm hệ thống chậm đi | 20
Hồi quy hiệu năng là khi code mới chạy đúng nhưng **chậm hơn** trước. Không đo thì không ai thấy, cho tới khi người dùng than.

So cùng một endpoint, trước và sau một thay đổi tồi (ví dụ truy vấn lặp N+1 làm mỗi yêu cầu nặng gấp mấy lần):

```perf run
{ endpoint: '/api/orders', vus: 20, duration: 10 }
```
```perf run
{ endpoint: '/api/orders', vus: 20, duration: 10, regress: 4 }
```

Lượt sau bật `regress` để giả lập bản có hồi quy: cùng tải nhưng p95 cao hẳn. Đó chính là thứ cần bắt **trước khi** lên sản phẩm.

#### Nguyên nhân hay gặp
Truy vấn N+1 (gọi cơ sở dữ liệu trong vòng lặp), thiếu chỉ mục, tải dữ liệu thừa, bỏ mất cache, gọi dịch vụ ngoài trong đường nóng. Đo trước/sau giúp khoanh vùng nhanh.

> So sánh phải **cùng điều kiện**: cùng kịch bản, cùng dữ liệu, cùng môi trường. Khác một yếu tố là kết luận hỏng. Đây là lý do nên để máy chạy đo, không đo tay.
### Làm cùng
:::perf
Tái hiện một hồi quy trên `/api/orders`: bật `regress` để cho thấy p95 vượt **ngưỡng tốt 300ms**, chứng minh bản mới đã chậm đi.
hint: Thêm `regress: 4` vào kịch bản để giả lập thay đổi làm chậm gấp mấy lần
start:
```
{ endpoint: '/api/orders', vus: 20, duration: 10 }
```
goal: Vẫn đúng tải so sánh (20 người) :: m.vus === 20 && m.endpoint === '/api/orders'
goal: Tái hiện hồi quy: p95 vượt ngưỡng tốt 300ms :: m.p95 > 300
sol:
```
{ endpoint: '/api/orders', vus: 20, duration: 10, regress: 4 }
```
why: Cùng tải, chỉ khác bản code: bản có hồi quy cho p95 cao gấp nhiều lần. So cùng điều kiện mới kết luận được.
:::
### Tự làm
:::write
Đo cho thấy `/api/orders` chậm gấp bốn sau bản mới. Viết 3–5 câu: bạn khoanh vùng nguyên nhân thế nào, và nêu hai nghi phạm thường gặp.
hint: Nghi phạm: N+1, thiếu chỉ mục, tải dữ liệu thừa, gọi dịch vụ ngoài trong vòng lặp; cách khoanh vùng: xem truy vấn, số lần gọi DB, so với bản cũ
check: Có cách khoanh vùng (xem truy vấn, đếm số lần gọi, so bản cũ) :: /truy vấn|số lần gọi|đếm.*gọi|so.*bản cũ|hồ sơ|profile|log|trace/i.test(t)
check: Có ít nhất hai nghi phạm cụ thể :: (t.match(/n\+1|chỉ mục|index|dữ liệu thừa|cache|dịch vụ ngoài|vòng lặp|truy vấn/gi) || []).length >= 2
check: Viết đủ ý :: t.split(/[.!?\n]/).filter(s => s.trim().length > 15).length >= 3
sol:
```
Trước hết tôi bật ghi nhật ký truy vấn và đếm số lần gọi cơ sở dữ liệu cho một yêu cầu, so với bản cũ: nếu số lần gọi tăng vọt theo số bản ghi thì gần như chắc là N+1, tức gọi DB trong vòng lặp thay vì gộp một truy vấn. Nghi phạm thứ hai là thiếu chỉ mục khiến một truy vấn quét toàn bảng; tôi xem kế hoạch thực thi (EXPLAIN) để xác nhận. Ngoài ra kiểm xem có tải dữ liệu thừa hay gọi dịch vụ ngoài trong đường nóng không. Tôi khoanh vùng bằng cách đo từng tầng và so trước/sau trên cùng kịch bản. Khi tìm ra, tôi sửa rồi đo lại để xác nhận p95 trở về mức cũ.
```
:::
## 8B.4 Tài nguyên và nút thắt hệ thống | Hiểu vì sao thêm luồng, mở rộng lại cứu được độ trễ | 20
Độ trễ dưới tải thường không phải vì code chậm, mà vì **tài nguyên có hạn**: số luồng xử lý, số kết nối cơ sở dữ liệu, CPU, bộ nhớ. Hết tài nguyên thì yêu cầu phải xếp hàng.

Cùng tải nặng, chỉ khác số luồng xử lý của máy chủ:

```perf run
{ endpoint: '/api/report', vus: 20, duration: 10, capacity: 10 }
```
```perf run
{ endpoint: '/api/report', vus: 20, duration: 10, capacity: 25 }
```

Thêm luồng (mở rộng) làm yêu cầu bớt xếp hàng, p95 giảm hẳn — dù mỗi yêu cầu vẫn tốn chừng đó thời gian xử lý.

#### Hai hướng mở rộng
- **Chiều dọc**: máy mạnh hơn (nhiều CPU, RAM hơn). Đơn giản nhưng có trần.
- **Chiều ngang**: thêm nhiều máy chạy song song. Co giãn tốt hơn nhưng cần hệ thống không phụ thuộc trạng thái cục bộ.

Nhưng cẩn thận: mở rộng tầng web mà cơ sở dữ liệu vẫn là nút thắt thì vô ích. Phải tìm đúng tài nguyên đang cạn.

> Tối ưu có hai nhánh: làm mỗi yêu cầu nhẹ đi, hoặc cho hệ thống nhiều tài nguyên hơn. Đo để biết đang thiếu cái gì trước khi đổ tiền vào phần cứng.
### Làm cùng
:::perf
`/api/report` dưới tải 20 người đang có p95 quá cao. **Tăng số luồng xử lý** (`capacity`) để đưa p95 **xuống dưới 650ms**, không đổi tải.
hint: Giữ vus 20, tăng capacity (ví dụ 25)
start:
```
{ endpoint: '/api/report', vus: 20, duration: 10 }
```
goal: Giữ nguyên mức tải 20 người trên endpoint báo cáo :: m.vus >= 20 && m.endpoint === '/api/report'
goal: Đưa p95 xuống dưới 650ms :: m.p95 < 650
sol:
```
{ endpoint: '/api/report', vus: 20, duration: 10, capacity: 25 }
```
why: Nút thắt ở đây là số luồng, không phải tốc độ mỗi yêu cầu. Thêm luồng là mở rộng để giảm xếp hàng.
:::
### Tự làm
:::quiz
Tầng web đã mở rộng ra 10 máy nhưng độ trễ vẫn cao dưới tải. Nghi ngờ đầu tiên?
+ Nút thắt nằm ở tài nguyên dùng chung phía sau, như số kết nối cơ sở dữ liệu :: Đúng. Mở rộng tầng web vô ích khi DB mới là chỗ cạn.
- Cần thêm 10 máy web nữa :: Thêm máy web không chạm tới nút thắt thật.
- Do mạng người dùng chậm :: Có thể, nhưng nút thắt dùng chung phía sau là nghi phạm hàng đầu khi tải cao.
:::
:::spot
Đọc kết quả đo khi tăng số kết nối tới cơ sở dữ liệu (pool). Chọn **1 dòng** là cấu hình nên chọn: p95 tốt mà không phí tài nguyên.
code:
```
pool size   throughput   p95        ghi chú
5           18 req/s     1400 ms    thiếu kết nối, xếp hàng nhiều
10          21 req/s     640 ms     đủ dùng
25          21 req/s     620 ms     throughput không tăng thêm
50          21 req/s     625 ms     tốn kết nối mà không lợi thêm
```
hint: Tìm điểm mà tăng thêm không còn cải thiện; chọn mức đủ nhỏ ngay trước đó
line: 3 :: pool 10: p95 đã tốt (640ms) và throughput đạt trần; tăng lên 25 hay 50 không cải thiện thêm mà tốn tài nguyên.
line: 2 :: không :: pool 5 còn thiếu kết nối, p95 1400ms, chưa đạt.
line: 4 :: không :: pool 25 không tốt hơn 10 bao nhiêu mà tốn gấp đôi kết nối.
line: 5 :: không :: pool 50 lãng phí, không lợi thêm.
why: Điểm tốt nhất là nơi vừa đủ: thêm nữa không cải thiện. Chọn dư thừa chỉ tốn tài nguyên.
:::
## 8B.5 Đưa test hiệu năng vào CI | Biến ngưỡng thành cổng chặn hồi quy tự động | 20
Đo tay mỗi lần thì sớm muộn cũng quên. Đưa test hiệu năng vào CI, đặt ngưỡng làm **cổng**: thay đổi nào làm chậm vượt ngưỡng sẽ bị chặn ngay trong pull request.

#### Cách làm
- Giữ một bộ kịch bản tải nhẹ, nhanh (smoke) chạy mỗi PR; bộ nặng chạy theo lịch đêm.
- Đặt ngưỡng theo SLO (p95, tỉ lệ lỗi). Công cụ như k6 cho khai báo ngưỡng; vượt là lệnh trả mã lỗi, làm job đỏ.
- **Không** đặt `continue-on-error` cho bước này, nếu không cổng mất tác dụng.
- Lưu kết quả mỗi lần để so sánh xu hướng theo thời gian.

> Cổng hiệu năng chỉ có ích khi nó thật sự chặn. Một job "đo cho vui" rồi luôn xanh thì chẳng khác gì không có. Ngưỡng phải làm job đỏ khi vi phạm.
### Làm cùng
:::yaml
Viết workflow làm **cổng hiệu năng**: chạy theo lịch và khi push, có bước chạy kiểm thử tải (k6), không bỏ qua lỗi, và lưu kết quả.
hint: `on:` gồm `schedule` (cron) và `push`
hint: Một bước `run: k6 run ...`; đừng đặt `continue-on-error`; lưu bằng `actions/upload-artifact`
start:
```
name: Cổng hiệu năng

on: push

jobs:
  perf:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
```
rule: Có kích hoạt chạy (lịch hoặc push) :: !!d.on
rule: Có bước chạy kiểm thử tải :: runs(/k6 run|kiểm thử tải|load|perf/)
rule: Không bỏ qua lỗi, để cổng còn chặn được :: steps().every(s => s['continue-on-error'] !== true)
rule: Lưu kết quả để so sánh về sau :: !!uses(/upload-artifact/)
sol:
```
name: Cổng hiệu năng

on:
  schedule:
    - cron: '0 3 * * *'
  push:
    branches: [main]

jobs:
  perf:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Cài k6
        run: |
          sudo apt-get update
          sudo apt-get install -y k6
      - name: Chạy kiểm thử tải với ngưỡng
        run: k6 run load/smoke.js
      - uses: actions/upload-artifact@v4
        if: always()
        with:
          name: perf-report
          path: summary.json
```
:::
### Tự làm
:::quiz
Vì sao không nên đặt `continue-on-error: true` cho bước chạy test hiệu năng trong cổng?
+ Vì khi đó job luôn xanh dù ngưỡng bị vi phạm, cổng mất tác dụng chặn :: Đúng. Cổng phải đỏ được thì mới chặn hồi quy.
- Vì nó làm job chạy chậm hơn :: Không liên quan tốc độ.
- Vì GitHub cấm dùng nó :: Không cấm; chỉ là sai mục đích ở đây.
:::
:::write
Đội muốn bắt đầu chặn hồi quy hiệu năng trong CI nhưng sợ job chạy lâu làm nghẽn mọi PR. Viết 3–5 câu đề xuất chiến lược chạy hợp lý.
hint: Smoke nhẹ chạy mỗi PR; bộ nặng chạy theo lịch đêm; ngưỡng theo SLO; lưu xu hướng
check: Có tách test nhẹ mỗi PR và test nặng theo lịch :: /smoke|nhẹ.*PR|mỗi PR|theo lịch|đêm|nightly|định kỳ/i.test(t)
check: Có nhắc ngưỡng theo SLO để tự chặn :: /ngưỡng|threshold|SLO|tự.*(chặn|đỏ|trượt)/i.test(t)
check: Viết đủ ý :: t.split(/[.!?\n]/).filter(s => s.trim().length > 15).length >= 3
sol:
```
Tôi tách làm hai mức. Mỗi PR chỉ chạy một bộ smoke nhẹ và nhanh: vài kịch bản quan trọng trong một hai phút, đủ để bắt hồi quy lớn mà không làm nghẽn PR. Bộ tải nặng, dài hơi hơn thì chạy theo lịch đêm trên nhánh chính, nơi thời gian không cản trở ai. Cả hai đều đặt ngưỡng theo SLO (p95, tỉ lệ lỗi) để job tự đỏ khi vi phạm, không cần người đọc số. Tôi lưu kết quả mỗi lần để theo dõi xu hướng, phát hiện kiểu chậm dần từ từ. Nếu smoke hay báo giả, tôi chỉnh ngưỡng cho hợp lý thay vì tắt cổng.
```
:::
## 8B.6 Kiểm tra hiệu năng chuyên sâu @kiemtra | Tự chỉnh dung lượng và mô hình tải để đạt mục tiêu | 35
### Tự làm
:::perf
`/api/report` phải đạt SLO **p95 dưới 700ms, không lỗi quá hạn**, dưới tải **30 người dùng**. Tăng số luồng xử lý cho đủ.
hint: Giữ vus 30, nâng capacity (ví dụ 35)
start:
```
{ endpoint: '/api/report', vus: 30, duration: 10 }
```
goal: Giữ tải 30 người trên endpoint báo cáo :: m.vus >= 30 && m.endpoint === '/api/report'
goal: p95 dưới 700ms :: m.p95 < 700
goal: Không có yêu cầu quá hạn :: m.errors === 0
sol:
```
{ endpoint: '/api/report', vus: 30, duration: 10, capacity: 35 }
```
why: Nút thắt là số luồng; cấp đủ luồng thì yêu cầu không xếp hàng tới mức quá hạn, p95 về dưới ngưỡng.
:::
:::perf
Mô phỏng khoảng 40 người dùng **thật** duyệt `/api/products`: dùng thời gian nghĩ để throughput về mức thực tế (**dưới 80 req/s**) và p95 **dưới 150ms**.
hint: Thêm think khoảng 1000 (ms), giữ vus 40
start:
```
{ endpoint: '/api/products', vus: 40, duration: 10, think: 0 }
```
goal: Mô phỏng ít nhất 40 người dùng :: m.vus >= 40
goal: Throughput thực tế, dưới 80 req/s :: m.rps < 80
goal: p95 thấp, dưới 150ms :: m.p95 < 150
sol:
```
{ endpoint: '/api/products', vus: 40, duration: 10, think: 1000 }
```
why: Có thời gian nghĩ, 40 người ảo tạo tải giống 40 người thật, không phải tải dồn dập.
:::
:::quiz
Chọn hai việc đúng của kiểm thử hiệu năng chuyên sâu.
+ Mô hình tải có thời gian nghĩ và số đồng thời sát thực tế :: Đúng. Tải sai thì kết luận sai.
+ Đặt cổng hiệu năng trong CI với ngưỡng theo SLO để tự chặn hồi quy :: Đúng. Tự động mới bền.
- Luôn mở rộng phần cứng mỗi khi chậm, khỏi cần đo :: Phải đo để biết thiếu tài nguyên gì; đôi khi là sửa code.
- Cho client thử lại không giới hạn để chắc chắn thành công :: Gây bão thử lại, kéo sập hệ thống.
:::
