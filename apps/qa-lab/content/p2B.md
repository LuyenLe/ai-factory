# 2B | API chuyên sâu | Hợp đồng, phân trang, giới hạn tần suất và dữ liệu test ở mức đi làm thật
## 2B.1 Hợp đồng của API | Kiểm mã trạng thái, kiểu dữ liệu và header đúng chuẩn | 20
Ở 2A bạn gửi được yêu cầu và đọc phản hồi. Ở đây bạn kiểm **hợp đồng**: những điều một API hứa luôn giữ, bất kể ai gọi. Hợp đồng sai làm hỏng mọi bên dùng API, nên đây là nhóm lỗi đáng test tự động nhất.

#### Mã trạng thái phải đúng việc
| Việc | Mã đúng |
|---|---|
| Lấy dữ liệu thành công | 200 |
| Tạo mới thành công | 201, kèm header `Location` trỏ tới cái vừa tạo |
| Làm xong, không có nội dung trả về | 204 |
| Dữ liệu gửi lên sai | 400 |
| Chưa đăng nhập | 401 |
| Đăng nhập rồi nhưng không có quyền | 403 |
| Không tìm thấy | 404 |
| Sai phương thức (POST vào chỗ chỉ nhận GET) | 405 |
| Xung đột trạng thái (hủy đơn đã giao) | 409 |

Hay gặp nhất: tạo mới trả 200 thay vì 201, hoặc thiếu `Location`. Bên gọi dựa vào 201 để biết "đã tạo", dựa vào `Location` để biết tạo ở đâu.

#### Kiểu dữ liệu phải ổn định
`price` hôm nay là số, mai thành chuỗi `"890000"` là một thay đổi âm thầm làm hỏng mọi phép tính ở phía dùng. Test kiểu dữ liệu bắt được lỗi này ngay.

#### Không lộ trường thừa
Phản hồi người dùng không được kèm mã băm mật khẩu, khóa nội bộ. Hợp đồng cũng là "những gì **không** có trong phản hồi".

> Hợp đồng là thứ nên test ở tầng API thay vì tầng giao diện: nhanh hơn, rõ nguyên nhân hơn, và bắt lỗi trước khi giao diện kịp dùng sai.
### Làm cùng
:::quiz
API tạo đơn hàng mới thành công. Mã trạng thái đúng và header nào nên có?
+ 201 kèm header `Location` trỏ tới đơn vừa tạo :: Đúng. 201 báo "đã tạo", Location cho bên gọi biết đường dẫn của cái mới.
- 200, không cần header gì thêm :: 200 là "thành công chung"; tạo mới nên là 201 để bên gọi phân biệt được.
- 204 vì đã xong :: 204 là "xong, không có nội dung", không hợp khi vừa tạo ra dữ liệu cần trả về.
:::
:::apitest
Viết test hợp đồng cho tạo đơn: `POST /api/orders` phải trả **201**, có header `Location`, và thân phản hồi có trường `id`.
hint: Đăng nhập lấy token trước
hint: `expect(res.status()).toBe(201)` và `expect(res.headers()['location']).toBeTruthy()`
start:
```
import { test, expect } from '@playwright/test';

test('tạo đơn trả 201 kèm Location', async ({ request }) => {
  const dn = await request.post('/api/login', { data: { email: 'lan@shoplab.test', password: 'matkhau1' } });
  const headers = { Authorization: `Bearer ${(await dn.json()).token}` };

});
```
bug: no_201
sol:
```
import { test, expect } from '@playwright/test';

test('tạo đơn trả 201 kèm Location', async ({ request }) => {
  const dn = await request.post('/api/login', { data: { email: 'lan@shoplab.test', password: 'matkhau1' } });
  const headers = { Authorization: `Bearer ${(await dn.json()).token}` };
  const res = await request.post('/api/orders', { headers, data: { items: [{ product_id: 2, qty: 1 }] } });
  expect(res.status()).toBe(201);
  expect(res.headers()['location']).toBeTruthy();
  expect((await res.json()).id).toBeDefined();
});
```
why: Kiểm cả ba điều một lúc: mã, header định vị, và khóa của bản ghi mới. Thiếu bất kỳ cái nào là hợp đồng chưa tròn.
:::
### Tự làm
:::apitest
Viết test kiểu dữ liệu: trong danh sách sản phẩm, `price` của mỗi món phải là **số**, không phải chuỗi.
hint: Lấy `GET /api/products`, đọc `items`
hint: `expect(typeof items[0].price).toBe('number')`
start:
```
import { test, expect } from '@playwright/test';

```
bug: price_string
sol:
```
import { test, expect } from '@playwright/test';

test('giá sản phẩm là số', async ({ request }) => {
  const res = await request.get('/api/products');
  const { items } = await res.json();
  expect(items.length).toBeGreaterThan(0);
  for (const p of items) expect(typeof p.price).toBe('number');
});
```
why: Kiểm cả danh sách, không chỉ món đầu: một món lỡ sai kiểu cũng bị bắt.
:::
:::quiz
`POST /api/products/5` (gửi POST vào đường dẫn chỉ cho GET một sản phẩm). Mã đúng là gì?
+ 405 Method Not Allowed :: Đúng. Đường dẫn có thật nhưng không nhận phương thức đó.
- 404 Not Found :: Đường dẫn tồn tại, chỉ là sai phương thức, nên không phải 404.
- 400 Bad Request :: 400 là dữ liệu gửi sai; đây là sai phương thức.
:::
## 2B.2 Phân trang, lọc và sắp xếp | Kiểm danh sách lớn không sót, không trùng, không quá tải | 20
Danh sách thật có hàng nghìn dòng. API chia thành trang: `?page=2&limit=20`. Lỗi phân trang làm **sót** hoặc **trùng** dữ liệu, rất khó thấy bằng mắt.

#### Ba câu hỏi luôn phải test
- `total` có đúng bằng tổng số thật không? Bên gọi dựa vào đó để biết còn bao nhiêu trang.
- Ghép mọi trang lại có đủ, không trùng, không sót không?
- `limit` có trần không? Cho `limit=100000` mà máy chủ nghe theo là một kiểu quá tải.

#### Lọc và biên của tham số
`limit` hợp lệ khi là số nguyên từ 1 đến 100. Thử các biên: 0, 1, 100, 101, và giá trị không phải số. Mỗi nhóm nên có ít nhất một ca.

```api run
GET /api/products?page=2&limit=5
```

> Phân trang là chỗ lỗi off-by-one hay nấp: lệch một là trang 2 lặp lại dòng cuối của trang 1, hoặc bỏ mất một dòng ở giữa.
### Làm cùng
:::api
Lấy **trang 2**, mỗi trang **5** sản phẩm, và để ý trường `total`.
hint: Thêm `?page=2&limit=5` vào đường dẫn
hint: Phản hồi có `items`, `page` và `total`
start:
```
GET /api/products?page=1&limit=5
```
goal: Lấy đúng trang 2 với mỗi trang 5 sản phẩm :: /[?&]limit=5\b/.test(q.path) && /[?&]page=2\b/.test(q.path) && r.status === 200 && r.body.page === 2 && r.body.items.length === 5
goal: Đọc được tổng số sản phẩm thật (12) :: r.status === 200 && r.body.total === 12
sol:
```
GET /api/products?page=2&limit=5
```
why: total là 12 dù mỗi trang chỉ hiện 5. Ghép 3 trang (5+5+2) mới đủ 12.
:::
### Tự làm
:::apitest
Viết test lọc: tìm `q=chuột` (viết thường) phải tìm ra sản phẩm "Chuột không dây M2". Tìm kiếm không được phân biệt hoa thường.
hint: `request.get('/api/products', { params: { q: 'chuột' } })`
hint: Kiểm `items.length` lớn hơn 0 và có món tên chứa "Chuột"
start:
```
import { test, expect } from '@playwright/test';

```
bug: search_case
sol:
```
import { test, expect } from '@playwright/test';

test('tìm kiếm không phân biệt hoa thường', async ({ request }) => {
  const res = await request.get('/api/products', { params: { q: 'chuột' } });
  const { items } = await res.json();
  expect(items.length).toBeGreaterThan(0);
  expect(items.some(p => /chuột/i.test(p.name))).toBe(true);
});
```
why: Người dùng gõ "chuột", "Chuột", "CHUỘT" đều phải ra kết quả. Phân biệt hoa thường là lỗi trải nghiệm thường gặp.
:::
:::design
Thiết kế ca kiểm thử cho tham số `limit` của `GET /api/products` (hợp lệ khi là số nguyên từ 1 đến 100).
hint: Chia thành các nhóm: dưới khoảng, trong khoảng, trên khoảng, và không phải số
part: Nhỏ hơn 1 (0 hoặc âm) :: n <= 0 :: không hợp lệ
part: Trong khoảng 1 đến 100 :: n >= 1 && n <= 100 :: hợp lệ
part: Lớn hơn 100 :: n > 100 :: không hợp lệ
part: Không phải số :: Number.isNaN(n) :: không hợp lệ
:::
:::quiz
`total` trong phản hồi phân trang nên là gì?
+ Tổng số bản ghi khớp bộ lọc, không phụ thuộc trang đang xem :: Đúng. Nhờ đó bên gọi tính được số trang và biết đã hết chưa.
- Số bản ghi trên trang hiện tại :: Đó là độ dài của `items`, không phải `total`.
- Luôn bằng `limit` :: `limit` là trần mỗi trang, không phải tổng số.
:::
## 2B.3 Giới hạn tần suất và thử lại an toàn | Kiểm chặn gọi dồn và biết khi nào được thử lại | 20
#### Giới hạn tần suất (rate limit)
Để chống dò mật khẩu và quá tải, API chặn khi một nguồn gọi quá nhiều. ShopLab chặn đăng nhập sau 5 lần sai: lần thứ 6 trả **429 Too Many Requests** kèm header `Retry-After` cho biết chờ bao lâu.

Thiếu giới hạn này là một lỗ hổng: kẻ xấu thử mật khẩu không giới hạn.

#### Thử lại cho đúng
Khi gặp lỗi tạm thời (5xx, mạng chập chờn), thử lại là hợp lý, nhưng phải có nguyên tắc:
- Chỉ thử lại việc **an toàn khi lặp**: GET, PUT, DELETE lặp lại cho cùng kết quả. POST tạo đơn mà thử lại mù có thể tạo **hai** đơn.
- Giãn dần thời gian chờ (backoff), và tôn trọng `Retry-After` khi máy chủ đã nói.
- Muốn thử lại POST an toàn, dùng **khóa idempotency**: gửi kèm một mã; máy chủ thấy mã trùng thì trả lại kết quả cũ thay vì tạo mới.

> "An toàn khi lặp" (idempotent) khác "không đổi gì" (safe). GET vừa safe vừa idempotent. DELETE không safe (có đổi dữ liệu) nhưng idempotent: xóa hai lần vẫn chỉ mất một cái.
### Làm cùng
:::quiz
Gặp lỗi 503 tạm thời. Yêu cầu nào thử lại ngay được mà không sợ tác dụng phụ?
+ `GET /api/orders` :: Đúng. Đọc dữ liệu lặp lại bao nhiêu lần cũng cho cùng kết quả.
- `POST /api/orders` tạo đơn mới :: Thử lại mù có thể tạo hai đơn trùng. Cần khóa idempotency.
- Cả hai đều an toàn như nhau :: POST tạo mới không an toàn khi lặp.
:::
:::apitest
Viết test giới hạn tần suất: đăng nhập **sai** 6 lần liên tiếp thì lần cuối phải trả **429** và có header `Retry-After`.
hint: Dùng vòng lặp gửi 6 lần với mật khẩu sai
hint: `expect(cuoi.status()).toBe(429)` và kiểm `cuoi.headers()['retry-after']`
start:
```
import { test, expect } from '@playwright/test';

test('chặn đăng nhập sai quá nhiều lần', async ({ request }) => {

});
```
bug: no_limit
sol:
```
import { test, expect } from '@playwright/test';

test('chặn đăng nhập sai quá nhiều lần', async ({ request }) => {
  let cuoi;
  for (let i = 0; i < 6; i++) {
    cuoi = await request.post('/api/login', { data: { email: 'lan@shoplab.test', password: 'sai-mat-khau' } });
  }
  expect(cuoi.status()).toBe(429);
  expect(cuoi.headers()['retry-after']).toBeTruthy();
});
```
why: Năm lần đầu trả 401, lần thứ sáu mới bị chặn. Thiếu giới hạn là lỗ hổng dò mật khẩu.
:::
### Tự làm
:::write
Một dịch vụ thanh toán thỉnh thoảng trả 503. Đội muốn thêm thử lại tự động cho API tạo thanh toán (POST). Viết 4–6 câu nêu: thử lại thế nào cho an toàn, vì sao POST cần cẩn thận, và khóa idempotency giúp gì.
hint: Nhắc tới: chỉ thử lại lỗi tạm thời, giãn thời gian chờ, tôn trọng Retry-After, và khóa idempotency cho POST
check: Có nói chỉ thử lại lỗi tạm thời (5xx/mạng), không thử lại 4xx :: /tạm thời|5xx|50\d|mạng|timeout|4xx|400|lỗi do gửi/i.test(t)
check: Có nhắc khóa idempotency hoặc nguy cơ tạo trùng khi thử lại POST :: /idempoten|khóa|trùng|hai đơn|hai lần|nhân đôi/i.test(t)
check: Có nhắc giãn thời gian chờ hoặc tôn trọng Retry-After :: /backoff|giãn|chờ|retry-after|tăng dần/i.test(t)
check: Viết đủ ý (ít nhất 4 câu) :: t.split(/[.!?\n]/).filter(s => s.trim().length > 15).length >= 4
sol:
```
Chỉ thử lại khi lỗi là tạm thời: 5xx hoặc lỗi mạng/timeout. Lỗi 4xx là do mình gửi sai, thử lại cũng vô ích. Giãn dần thời gian chờ giữa các lần (ví dụ 1s, 2s, 4s) để không dồn thêm tải; nếu máy chủ trả Retry-After thì chờ đúng khoảng đó. POST tạo thanh toán nguy hiểm khi thử lại mù: lần đầu có thể đã thành công nhưng phản hồi rơi, thử lại tạo thêm một thanh toán nữa. Cách an toàn là gửi kèm một khóa idempotency cố định cho mỗi lần người dùng bấm; máy chủ thấy khóa trùng thì trả lại kết quả cũ thay vì tạo mới. Nhờ đó thử lại bao nhiêu lần cũng chỉ có một thanh toán.
```
:::
:::quiz
Nhận 429 kèm `Retry-After: 900`. Khách hàng nên làm gì?
+ Chờ đúng khoảng được báo rồi mới thử lại :: Đúng. Tôn trọng Retry-After, không gọi dồn tiếp.
- Thử lại ngay lập tức, liên tục :: Càng làm máy chủ quá tải và kéo dài thời gian bị chặn.
- Bỏ luôn, coi như hỏng vĩnh viễn :: 429 là tạm thời; chờ rồi thử lại là được.
:::
## 2B.4 Toàn vẹn dữ liệu qua nhiều bước | Kiểm việc tạo đơn ảnh hưởng đúng tới kho và tiền | 25
Lỗi nặng nhất của API thường không nằm ở một yêu cầu, mà ở chỗ **sau khi gọi, dữ liệu có đúng không**. Phải test theo chuỗi: làm một việc, rồi kiểm hệ quả.

#### Ba hệ quả luôn phải đúng khi đặt hàng
- **Tiền:** tổng đơn phải bằng tổng giá nhân số lượng (trừ giảm giá).
- **Kho:** đặt xong, tồn kho phải giảm đúng số lượng đã đặt.
- **Ràng buộc:** không được đặt nhiều hơn tồn kho.

Mỗi điều là một test "trước và sau". Cách làm: đọc trạng thái trước, gọi API, đọc lại, so sánh.

> Test một yêu cầu đơn lẻ không đủ. Một API có thể trả 201 đẹp đẽ nhưng quên trừ kho, hoặc tính sai tiền. Chỉ test hệ quả mới lộ ra.
### Làm cùng
:::apitest
Viết test tiền: đặt **2** cái "Chuột không dây M2" (sản phẩm số 2, giá 350.000). Tổng đơn phải là **700.000**.
hint: `data: { items: [{ product_id: 2, qty: 2 }] }`
hint: Đọc json phản hồi, kiểm `total === 700000`
start:
```
import { test, expect } from '@playwright/test';

test('tổng đơn nhân đúng số lượng', async ({ request }) => {
  const dn = await request.post('/api/login', { data: { email: 'lan@shoplab.test', password: 'matkhau1' } });
  const headers = { Authorization: `Bearer ${(await dn.json()).token}` };

});
```
bug: qty_ignored
sol:
```
import { test, expect } from '@playwright/test';

test('tổng đơn nhân đúng số lượng', async ({ request }) => {
  const dn = await request.post('/api/login', { data: { email: 'lan@shoplab.test', password: 'matkhau1' } });
  const headers = { Authorization: `Bearer ${(await dn.json()).token}` };
  const res = await request.post('/api/orders', { headers, data: { items: [{ product_id: 2, qty: 2 }] } });
  const body = await res.json();
  expect(body.total).toBe(700000);
});
```
why: 350.000 × 2 = 700.000. Bản lỗi tính như mua 1 cái nên ra 350.000.
:::
### Tự làm
:::apitest
Viết test kho: đọc tồn kho sản phẩm số 2, đặt **3** cái, rồi đọc lại. Tồn kho phải giảm đúng 3.
hint: `GET /api/products/2` trước và sau, so `stock`
start:
```
import { test, expect } from '@playwright/test';

```
bug: stock_kept
sol:
```
import { test, expect } from '@playwright/test';

test('đặt hàng xong kho giảm đúng', async ({ request }) => {
  const dn = await request.post('/api/login', { data: { email: 'lan@shoplab.test', password: 'matkhau1' } });
  const headers = { Authorization: `Bearer ${(await dn.json()).token}` };
  const truoc = (await (await request.get('/api/products/2')).json()).stock;
  await request.post('/api/orders', { headers, data: { items: [{ product_id: 2, qty: 3 }] } });
  const sau = (await (await request.get('/api/products/2')).json()).stock;
  expect(sau).toBe(truoc - 3);
});
```
why: So sánh tương đối (trước trừ 3) bền hơn ghi cứng một con số, vì không phụ thuộc kho ban đầu.
:::
:::apitest
Viết test ràng buộc: đặt **100** cái sản phẩm số 5 (chỉ còn 6 trong kho) phải bị từ chối với mã **409**.
hint: Không được cho đặt quá tồn kho
start:
```
import { test, expect } from '@playwright/test';

```
bug: oversell
sol:
```
import { test, expect } from '@playwright/test';

test('không cho đặt quá tồn kho', async ({ request }) => {
  const dn = await request.post('/api/login', { data: { email: 'lan@shoplab.test', password: 'matkhau1' } });
  const headers = { Authorization: `Bearer ${(await dn.json()).token}` };
  const res = await request.post('/api/orders', { headers, data: { items: [{ product_id: 5, qty: 100 }] } });
  expect(res.status()).toBe(409);
});
```
:::
## 2B.5 Dữ liệu test tự chủ | Viết test không phụ thuộc thứ tự chạy và dữ liệu có sẵn | 20
Test chập chờn nhất là test dựa vào dữ liệu mà nó **không tự tạo ra**, hoặc dựa vào test khác chạy trước. Chạy riêng thì đỏ, chạy chung thì xanh, hoặc ngược lại.

#### Ba nguyên tắc
- **Tự tạo dữ liệu mình cần:** cần một đơn để test hủy thì tạo đơn đó trong chính test, đừng dựa vào "đơn số 1 chắc vẫn còn".
- **Không phụ thuộc thứ tự:** mỗi test phải chạy độc lập, chạy một mình cũng qua.
- **Dọn hoặc cô lập:** dùng dữ liệu riêng (email duy nhất, tài khoản riêng) để test này không giẫm lên test kia.

> Dấu hiệu nguy hiểm: `expect(items).toHaveLength(3)` khi 3 là số dòng tình cờ đang có. Mai thêm một dòng là đỏ. Hãy kiểm điều **luôn đúng**, không phải con số của hôm nay.
### Làm cùng
:::spot
Đọc bài test dưới đây. Chọn **3 dòng** khiến test dễ chập chờn hoặc phụ thuộc thứ tự.
lang: js
code:
```
test('xem đơn hàng', async ({ request }) => {
  const headers = { Authorization: `Bearer ${token}` };
  const list = await (await request.get('/api/orders', { headers })).json();
  expect(list.items).toHaveLength(5);
  const one = await request.get('/api/orders/1', { headers });
  expect((await one.json()).status).toBe('pending');
  await request.delete('/api/orders/1', { headers });
});
```
hint: Một chỗ dùng token không rõ từ đâu, một chỗ ghi cứng số lượng, một chỗ dựa vào "đơn số 1" và còn xóa nó đi
line: 2 :: Dùng biến token toàn cục không rõ tạo ở đâu: test không tự đăng nhập nên phụ thuộc test khác.
line: 4 :: Ghi cứng độ dài 5: thêm một đơn là đỏ. Nên kiểm điều luôn đúng, không phải con số hôm nay.
line: 5 :: Dựa vào "đơn số 1 vẫn còn và đang pending", rồi dòng 7 xóa nó, làm hỏng dữ liệu cho lần chạy sau.
why: Dòng 6 kiểm nội dung là tốt; vấn đề là nó dựa vào dữ liệu test không tự tạo ra.
:::
### Tự làm
:::quiz
Vì sao nên để mỗi test tự đăng nhập và tự tạo dữ liệu, dù dài dòng hơn?
+ Để test chạy độc lập, chạy riêng hay chạy chung, theo thứ tự nào cũng cho kết quả như nhau :: Đúng. Độc lập là điều kiện để test đáng tin.
- Vì nó chạy nhanh hơn :: Thường chậm hơn chút; đổi lại là độ tin cậy.
- Vì Playwright bắt buộc :: Không bắt buộc; đây là kỷ luật tự đặt.
:::
:::write
Một bài test đang đỏ khi chạy chung cả bộ nhưng xanh khi chạy một mình. Viết 3–5 câu: nguyên nhân thường gặp là gì, và bạn sẽ sửa thế nào để nó độc lập.
hint: Nghĩ tới dữ liệu dùng chung, thứ tự chạy, trạng thái còn sót từ test trước
check: Có nêu nguyên nhân phụ thuộc dữ liệu/trạng thái chung hoặc thứ tự :: /phụ thuộc|dùng chung|thứ tự|trạng thái|sót|test trước|chia sẻ/i.test(t)
check: Có cách sửa để test độc lập (tự tạo dữ liệu, cô lập, dọn) :: /tự tạo|độc lập|cô lập|dọn|email.*duy nhất|dữ liệu riêng|beforeEach/i.test(t)
check: Viết đủ ý :: t.split(/[.!?\n]/).filter(s => s.trim().length > 15).length >= 3
sol:
```
Nguyên nhân thường gặp là test này dùng chung dữ liệu hoặc trạng thái với test khác: một test trước đã đổi hoặc xóa dữ liệu mà test này đang trông cậy, hoặc nó dựa vào thứ tự chạy. Khi chạy một mình thì dữ liệu còn nguyên nên xanh; chạy chung thì bị test khác giẫm lên nên đỏ. Cách sửa là làm cho test tự chủ: trong beforeEach tự đăng nhập và tự tạo đúng dữ liệu nó cần, dùng dữ liệu riêng như email duy nhất để không đụng test khác, và không ghi cứng những con số phụ thuộc toàn bộ dữ liệu. Sau khi sửa, chạy lại cả bộ nhiều lần và đảo thứ tự để chắc chắn đã độc lập.
```
:::
## 2B.6 Mô phỏng dịch vụ ngoài | Dùng stub và hợp đồng tiêu dùng để test phần phụ thuộc bên thứ ba | 20
Hệ thống thật gọi dịch vụ ngoài: thanh toán, gửi email, bản đồ. Test thật qua chúng thì chậm, tốn tiền, và không tạo được tình huống lỗi theo ý. Giải pháp là **mô phỏng** dịch vụ ngoài.

#### Bốn mức thay thế
| Tên | Là gì |
|---|---|
| Dummy | Đưa vào cho đủ tham số, không dùng tới |
| Stub | Trả sẵn câu trả lời cố định bạn đặt |
| Mock | Như stub, nhưng còn kiểm "có gọi đúng không, gọi mấy lần" |
| Fake | Bản rút gọn chạy được thật, ví dụ cơ sở dữ liệu trong bộ nhớ |

Trong Playwright, `page.route` chính là cách stub phản hồi mạng ở tầng giao diện (bạn đã gặp ở phần 4A). Nhờ nó, bạn ép dịch vụ ngoài trả lỗi 500 hoặc trả chậm để xem ứng dụng xử lý ra sao.

#### Hợp đồng tiêu dùng (consumer-driven contract)
Mock giúp test nhanh nhưng có rủi ro: nếu dịch vụ thật đổi hợp đồng mà mock của bạn không đổi theo, test vẫn xanh trong khi thật đã hỏng. **Contract testing** (như Pact) chữa điều này: bên dùng ghi ra kỳ vọng của mình thành một "hợp đồng", bên cung cấp chạy kiểm xem mình còn giữ đúng hợp đồng đó không. Lệch là biết ngay, không cần dựng cả hệ thống để chạy thử.

> Mock nhiều quá thì test không còn kiểm thứ thật. Quy tắc: mock **ranh giới ra ngoài** (dịch vụ bên thứ ba), giữ **lõi nghiệp vụ của mình** là thật.
### Làm cùng
:::quiz
Khi nào nên mô phỏng dịch vụ ngoài thay vì gọi thật trong test?
+ Khi cần nhanh, ổn định, và tạo được tình huống lỗi (timeout, 500) khó gây ra thật :: Đúng. Đó là lý do chính để stub/mock ranh giới ra ngoài.
- Luôn luôn, kể cả lõi nghiệp vụ của chính mình :: Mock cả lõi thì test không còn kiểm thứ thật.
- Không bao giờ, phải luôn gọi thật :: Gọi thật mọi lúc khiến test chậm, đắt và chập chờn.
:::
### Tự làm
:::quiz
Mock dịch vụ thanh toán luôn trả "thành công". Dịch vụ thật đổi định dạng phản hồi nhưng mock không đổi. Test vẫn xanh. Vấn đề và cách chữa?
+ Mock lệch dịch vụ thật nên test cho cảm giác an toàn giả; contract testing bắt được lệch này :: Đúng. Pact hoặc kiểm hợp đồng giúp phát hiện khi hai bên không còn khớp.
- Không sao, test xanh là được :: Xanh giả còn nguy hơn đỏ, vì che mất lỗi thật.
- Phải bỏ hết mock, luôn gọi thật :: Vẫn nên mock, nhưng kèm contract testing để tránh lệch.
:::
:::write
Đội bạn test luồng đặt hàng có gọi dịch vụ thanh toán bên thứ ba. Viết 3–5 câu: cái gì nên mock, cái gì nên để thật, và một tình huống lỗi bạn sẽ dựng bằng stub.
hint: Mock ranh giới ra ngoài (thanh toán), giữ lõi đặt hàng thật; dựng lỗi như 500 hoặc timeout
check: Có phân biệt mock dịch vụ ngoài và giữ lõi nghiệp vụ thật :: /ngoài|bên thứ ba|thanh toán.*mock|mock.*thanh toán|lõi|nghiệp vụ|của mình.*thật|giữ.*thật/i.test(t)
check: Có nêu một tình huống lỗi dựng bằng stub :: /500|timeout|lỗi|từ chối|chậm|503|mạng/i.test(t)
check: Viết đủ ý :: t.split(/[.!?\n]/).filter(s => s.trim().length > 15).length >= 3
sol:
```
Nên mock dịch vụ thanh toán bên thứ ba, vì nó ở ngoài tầm kiểm soát, chậm và tốn tiền khi gọi thật. Phần lõi của mình, như tính tổng đơn, trừ kho, lưu đơn, phải để chạy thật để test đúng nghiệp vụ. Bằng stub, tôi dựng các tình huống khó gây ra thật: thanh toán trả 500, thanh toán timeout, hoặc trả "bị từ chối", rồi kiểm ứng dụng có báo lỗi đúng và không trừ kho khi thanh toán hỏng. Để tránh mock lệch dịch vụ thật, tôi thêm một contract test đối chiếu kỳ vọng của mình với hợp đồng nhà cung cấp.
```
:::
## 2B.7 Kiểm tra API chuyên sâu @kiemtra | Tự viết test hợp đồng, dữ liệu và giới hạn | 30
### Tự làm
:::apitest
Viết một test hợp đồng đầy đủ cho tạo đơn: trả **201**, có header `Location`, và **không cho đặt quá tồn kho** (đặt 100 cái sản phẩm số 5 phải ra 409).
hint: Hai lời gọi, hai mong đợi: một đơn hợp lệ 201, một đơn quá kho 409
start:
```
import { test, expect } from '@playwright/test';

```
bug: no_201
bug: oversell
sol:
```
import { test, expect } from '@playwright/test';

test('hợp đồng tạo đơn', async ({ request }) => {
  const dn = await request.post('/api/login', { data: { email: 'lan@shoplab.test', password: 'matkhau1' } });
  const headers = { Authorization: `Bearer ${(await dn.json()).token}` };
  const ok = await request.post('/api/orders', { headers, data: { items: [{ product_id: 2, qty: 1 }] } });
  expect(ok.status()).toBe(201);
  expect(ok.headers()['location']).toBeTruthy();
  const qua = await request.post('/api/orders', { headers, data: { items: [{ product_id: 5, qty: 100 }] } });
  expect(qua.status()).toBe(409);
});
```
:::
:::apitest
Viết test bảo vệ dữ liệu và giới hạn: `GET /api/me` không được chứa chuỗi `password`, và đăng nhập sai 6 lần phải bị chặn bằng 429.
hint: Một phần kiểm phản hồi không lộ mật khẩu, một phần kiểm giới hạn tần suất
start:
```
import { test, expect } from '@playwright/test';

```
bug: leak_hash
bug: no_limit
sol:
```
import { test, expect } from '@playwright/test';

test('không lộ mật khẩu và có giới hạn đăng nhập', async ({ request }) => {
  const dn = await request.post('/api/login', { data: { email: 'lan@shoplab.test', password: 'matkhau1' } });
  const headers = { Authorization: `Bearer ${(await dn.json()).token}` };
  const me = await (await request.get('/api/me', { headers })).json();
  expect(JSON.stringify(me)).not.toContain('password');
  let cuoi;
  for (let i = 0; i < 6; i++) cuoi = await request.post('/api/login', { data: { email: 'lan@shoplab.test', password: 'sai' } });
  expect(cuoi.status()).toBe(429);
});
```
:::
:::api
Phân trang: lấy hết sản phẩm bằng cách đi từng trang, mỗi trang 5 món, và tự kiểm đủ 12 món.
hint: Gọi lần lượt page=1, 2, 3 với limit=5; trang cuối chỉ có 2 món
goal: Lấy được trang cuối (trang 3) với 2 món còn lại :: /[?&]page=3\b/.test(q.path) && /[?&]limit=5\b/.test(q.path) && r.status === 200 && r.body.items.length === 2 && r.body.total === 12
start:
```
GET /api/products?page=1&limit=5
```
sol:
```
GET /api/products?page=3&limit=5
```
why: 5 + 5 + 2 = 12. Ghép đủ mọi trang, không trùng không sót, là cách kiểm phân trang chắc nhất.
:::
:::quiz
Chọn hai việc nên test ở **tầng API** thay vì tầng giao diện.
+ Mã trạng thái và kiểu dữ liệu của phản hồi :: Đúng. Hợp đồng kiểm ở API vừa nhanh vừa rõ nguyên nhân.
+ Tồn kho giảm đúng sau khi đặt hàng :: Đúng. Hệ quả dữ liệu kiểm ở API chắc hơn nhìn qua giao diện.
- Màu của nút "Đặt hàng" :: Đây là việc của tầng giao diện.
- Vị trí hiển thị thông báo lỗi trên màn hình :: Thuộc giao diện, không phải hợp đồng API.
:::
