# 2A | Test API | Gửi yêu cầu, đọc phản hồi và tìm lỗi trước khi có giao diện
## 2A.1 API nói chuyện thế nào | Đọc được một yêu cầu, một phản hồi và mã trạng thái | 15
Khi bạn bấm "Tìm" trên web, trình duyệt gửi một **yêu cầu** (request) tới máy chủ và nhận về một **phản hồi** (response). API là cánh cửa đó. Test thẳng vào API nhanh hơn, ổn định hơn và tìm được lỗi mà giao diện che đi.

```api run
GET /api/products?q=chuột
```

Phản hồi có ba phần cần nhìn, theo thứ tự này:
1. **Mã trạng thái**: 200 là thành công.
2. **Nội dung (body)**: thường là JSON.
3. **Header**: thông tin kèm theo, ví dụ kiểu nội dung.

#### Bốn phương thức hay gặp
| Phương thức | Việc | Ví dụ |
|---|---|---|
| GET | Lấy dữ liệu, không làm thay đổi gì | `GET /api/orders/1` |
| POST | Tạo mới hoặc gửi đi xử lý | `POST /api/orders` |
| PUT, PATCH | Sửa | `PUT /api/me` |
| DELETE | Xóa hoặc hủy | `DELETE /api/orders/1` |

#### Mã trạng thái phải thuộc
| Mã | Nghĩa | Khi nào |
|---|---|---|
| 200, 201, 204 | Thành công, đã tạo, thành công không có nội dung | |
| 400 | Dữ liệu gửi lên sai | Thiếu trường, sai kiểu |
| 401 | Chưa đăng nhập | Thiếu hoặc sai token |
| 403 | Đã đăng nhập nhưng không có quyền | Khách vào trang quản trị |
| 404 | Không tìm thấy | Mã không tồn tại |
| 409 | Xung đột trạng thái | Hết hàng, hủy đơn đã giao |
| 429 | Gửi quá nhiều | Sai mật khẩu liên tục |
| 500 | Máy chủ hỏng | Gần như luôn là lỗi cần báo |

> Người dùng nhập sai mà nhận mã 500 là lỗi. Máy chủ phải tự nhận ra dữ liệu sai và trả 400, không được đổ vỡ.
### Làm cùng
:::api
Dùng ô bên dưới như Postman: chọn phương thức, gõ đường dẫn, bấm Gửi.
hint: Danh sách: `GET /api/products`
hint: Một sản phẩm: `GET /api/products/3`
hint: Mã không có: `GET /api/products/999`
start: GET /api/products
goal: Lấy được danh sách sản phẩm :: q.path.startsWith('/api/products') && r.status===200 && r.body.items
goal: Lấy được đúng sản phẩm số 3 :: r.status===200 && r.body.id===3
goal: Gọi một mã không tồn tại và nhận 404 :: r.status===404 && /products\/\d+/.test(q.path)
sol:
```
GET /api/products
---
GET /api/products/3
---
GET /api/products/999
```
why: Bạn vừa làm một ca thuận và một ca nghịch. Test API luôn cần cả hai.
:::
### Tự làm
:::api
Trang danh sách có phân trang và lọc. Tham số đặt sau dấu `?`, nối nhau bằng `&`. Các tham số: `category`, `max_price`, `page`, `limit`.
hint: Ví dụ: `/api/products?max_price=400000`
hint: Trang 2, mỗi trang 5: `?page=2&limit=5`
start: GET /api/products?
goal: Lọc sản phẩm có giá không quá 400000 :: r.status===200 && /max_price=400000/.test(q.path)
goal: Lấy trang 2, mỗi trang 5 sản phẩm :: r.status===200 && r.body.page===2 && r.body.items.length===5
goal: Thử `page=0` và thấy máy chủ từ chối đúng cách :: r.status===400 && /page=0/.test(q.path)
sol:
```
GET /api/products?max_price=400000
---
GET /api/products?page=2&limit=5
---
GET /api/products?page=0
```
:::
:::quiz
Gửi yêu cầu đặt hàng thiếu trường `items`, máy chủ trả 500. Bạn làm gì?
+ Báo lỗi: thiếu dữ liệu phải trả 400 kèm thông báo rõ ràng :: Đúng. 500 nghĩa là máy chủ gặp chuyện ngoài dự tính, có thể còn lộ thông tin và làm hỏng dữ liệu dở dang.
- Bỏ qua vì gửi sai thì lỗi là đúng :: Bị từ chối là đúng, nhưng cách từ chối phải là 400. 500 cho thấy code không kiểm tra đầu vào.
- Ghi nhận là 401 :: 401 dành cho chưa đăng nhập, không liên quan tới thiếu trường.
:::
:::quiz
Khách thường gọi `GET /api/admin/users` với token hợp lệ của họ. Mã nào đúng?
+ 403 :: Đúng. Máy chủ biết họ là ai, nhưng họ không có quyền.
- 401 :: 401 là khi chưa biết bạn là ai. Ở đây đã đăng nhập rồi.
- 200 với danh sách rỗng :: Che giấu kiểu này làm người dùng và tester hiểu nhầm là không có dữ liệu.
:::
## 2A.2 Đăng nhập và token | Lấy token và dùng nó để gọi API cần đăng nhập | 15
Máy chủ không nhớ bạn là ai giữa hai lần gọi. Sau khi đăng nhập, nó đưa bạn một **token**, giống vòng tay ở khu vui chơi. Mỗi lần gọi sau, bạn chìa token ra.

```api run
POST /api/login
Content-Type: application/json

{"email": "lan@shoplab.test", "password": "matkhau1"}
```

Token đi trong header `Authorization`, sau chữ `Bearer` và một dấu cách:

```api run
GET /api/me
Authorization: Bearer {{token}}
```

`{{token}}` là biến. Trang này tự lưu token sau khi bạn đăng nhập, đúng cách Postman làm với biến môi trường.

#### Bộ ca kiểm thử cho mọi API cần đăng nhập
1. Có token đúng: chạy được.
2. Không có token: 401.
3. Token sai hoặc bị sửa một ký tự: 401.
4. Token đã đăng xuất hoặc hết hạn: 401.
5. Token đúng nhưng thiếu quyền: 403 hoặc 404.

> Ca số 2 hay bị quên nhất vì ai cũng test khi đang đăng nhập. Hãy luôn thử bỏ token ra.
### Làm cùng
:::api
Đăng nhập bằng tài khoản Lan rồi xem đơn hàng của Lan.
hint: Bấm Gửi để đăng nhập, token tự lưu
hint: Đổi sang `GET`, đường dẫn `/api/orders`, xóa nội dung JSON
hint: Thêm header `Authorization: Bearer {{token}}` rồi gửi
hint: Xóa header đi và gửi lại để thấy 401
start:
```
POST /api/login

{"email": "lan@shoplab.test", "password": "matkhau1"}
```
goal: Đăng nhập thành công :: r.status===200 && r.body.token
goal: Xem được danh sách đơn khi có token :: /orders$/.test(q.path) && r.status===200
goal: Bỏ token thì bị từ chối 401 :: /orders$/.test(q.path) && r.status===401
sol:
```
POST /api/login

{"email": "lan@shoplab.test", "password": "matkhau1"}
---
GET /api/orders
Authorization: Bearer {{token}}
---
GET /api/orders
```
:::
### Tự làm
:::api
Kiểm tra API đăng nhập ở phía không thuận lợi. Bản này có một lỗi, hãy để ý mã trạng thái.
flags: login_empty
hint: Ca 1: sai mật khẩu
hint: Ca 2: gửi email nhưng bỏ hẳn trường password
start:
```
POST /api/login

{"email": "lan@shoplab.test", "password": "sai"}
```
goal: Sai mật khẩu thì nhận 401 :: r.status===401 && q.body?.password
goal: Tìm ra ca làm máy chủ trả 500 :: r.status===500
sol:
```
POST /api/login

{"email": "lan@shoplab.test", "password": "sai"}
---
POST /api/login

{"email": "lan@shoplab.test"}
```
why: Thiếu mật khẩu làm máy chủ đổ vỡ thay vì trả 400. Đây là lỗi thật, hay gặp ở API vừa viết xong.
:::
:::api
Kiểm tra đăng xuất: sau khi gọi `POST /api/logout`, token cũ phải hết hiệu lực. Bản này có làm đúng không?
flags: no_expire
hint: Đăng nhập, gọi `POST /api/logout` kèm token, rồi dùng lại chính token đó gọi `/api/me`
start:
```
POST /api/login

{"email": "nam@shoplab.test", "password": "matkhau2"}
```
goal: Đăng xuất thành công (204) :: /logout$/.test(q.path) && r.status===204
goal: Dùng lại token sau khi đăng xuất và thấy nó vẫn chạy :: r.status===200 && !/login/.test(q.path) && log.slice(0,-1).some(x=>/logout$/.test(x.q.path) && x.r.status===204)
sol:
```
POST /api/login

{"email": "nam@shoplab.test", "password": "matkhau2"}
---
POST /api/logout
Authorization: Bearer {{token}}
---
GET /api/me
Authorization: Bearer {{token}}
```
why: Token vẫn dùng được sau khi đăng xuất. Nếu ai đó lấy được token trên máy công cộng, đăng xuất không cứu được bạn. Báo lỗi này ở mức cao.
:::
## 2A.3 Test có hệ thống, không đoán mò | Thiết kế ca kiểm thử theo nhóm giá trị và biên | 20
Mã giảm giá `GIAM10` yêu cầu đơn tối thiểu 700.000. Bạn sẽ thử những con số nào? Thử bừa vài số là cách làm nghiệp dư. Tester dùng hai kỹ thuật.

#### Phân nhóm tương đương
Chia đầu vào thành các nhóm mà hệ thống đối xử như nhau, mỗi nhóm lấy một đại diện: dưới mức, đạt mức, không phải số, bỏ trống.

#### Giá trị biên
Lỗi hay nằm ngay mép, vì lập trình viên dễ nhầm `>` với `>=`. Với mức 700.000, thử: 699.999, 700.000, 700.001.

> Ca "đúng bằng" là ca bắt lỗi nhiều nhất. Yêu cầu ghi "tối thiểu 700.000" thì đúng 700.000 phải được chấp nhận.

#### Áp dụng cho số lượng đặt hàng
`qty` phải là số nguyên từ 1, không vượt tồn kho.

| Nhóm | Đại diện | Mong đợi |
|---|---|---|
| Hợp lệ, mép dưới | 1 | 201 |
| Hợp lệ, bằng đúng tồn kho | 14 | 201 |
| Dưới mức | 0, -1 | 400 |
| Vượt tồn kho | 15 | 409 |
| Không nguyên | 1.5 | 400 |
| Sai kiểu | "hai" | 400 |

```api run
POST /api/orders
Authorization: Bearer {{token}}

{"items": [{"product_id": 1, "qty": 15}]}
```
### Làm cùng
:::design
Ô **Tuổi** khi đăng ký nhận số nguyên từ 18 đến 60. Nhập các giá trị bạn sẽ thử và kết quả mong đợi, sao cho phủ đủ các nhóm.
hint: Mép dưới: 17 bị từ chối, 18 hợp lệ
hint: Mép trên: 60 hợp lệ, 61 bị từ chối
hint: Một giá trị giữa khoảng, ví dụ 30
hint: Không phải số nguyên: 25.5. Không phải số: abc. Bỏ trống: để trống rồi bấm Thêm
part: Ngay dưới mép dưới (17) :: n===17 :: từ chối
part: Mép dưới (18) :: n===18 :: hợp lệ
part: Giữa khoảng :: Number.isInteger(n) && n>18 && n<60 :: hợp lệ
part: Mép trên (60) :: n===60 :: hợp lệ
part: Ngay trên mép trên (61) :: n===61 :: từ chối
part: Số không nguyên :: !Number.isNaN(n) && !Number.isInteger(n) :: từ chối
part: Không phải số :: v.trim()!=='' && Number.isNaN(n) :: từ chối
part: Bỏ trống :: v.trim()==='' :: từ chối
why: Tám ca này mạnh hơn năm mươi ca nhập bừa từ 19 đến 59, vì mỗi ca kiểm tra một điều khác nhau.
:::
### Tự làm
:::design
Mật khẩu phải dài từ 8 đến 20 ký tự và có ít nhất một chữ số. Phủ đủ các nhóm.
hint: Có hai quy tắc, mỗi quy tắc có nhóm sai riêng
hint: Khi test sai độ dài, hãy vẫn có chữ số, để biết chắc bị từ chối vì độ dài
part: 7 ký tự, có số :: v.length===7 && /\d/.test(v) :: từ chối
part: Đúng 8 ký tự, có số :: v.length===8 && /\d/.test(v) :: hợp lệ
part: Đúng 20 ký tự, có số :: v.length===20 && /\d/.test(v) :: hợp lệ
part: 21 ký tự, có số :: v.length===21 && /\d/.test(v) :: từ chối
part: Độ dài đúng nhưng không có số :: v.length>=8 && v.length<=20 && !/\d/.test(v) :: từ chối
part: Bỏ trống :: v==='' :: từ chối
why: Mỗi ca nghịch chỉ nên sai một thứ. Sai hai thứ cùng lúc thì không biết quy tắc nào đã chặn.
:::

:::api
Mã `GIAM10` áp dụng cho đơn **từ 700000**. Bản này có lỗi ở mép. Tìm ra nó và nhìn tận mắt.
flags: coupon_edge
hint: Chuột không dây (id 2) giá 350000, nên 2 chiếc là đúng 700000
hint: Dưới mép: 1 chuột. Đúng mép: 2 chuột. Trên mép: 2 chuột và 1 cáp sạc (id 7)
hint: Nội dung: `{"items": [{"product_id": 2, "qty": 2}], "coupon": "GIAM10"}`
start:
```
POST /api/login

{"email": "lan@shoplab.test", "password": "matkhau1"}
```
goal: Đơn dưới mức: bị từ chối đúng cách :: /orders$/.test(q.path) && r.status===400 && q.body.coupon==='GIAM10' && q.body.items.length===1 && q.body.items[0].product_id===2 && q.body.items[0].qty===1
goal: Đơn trên mức: được giảm giá :: r.status===201 && r.body.discount>0
goal: Đơn đúng bằng 700000: thấy lỗi :: r.status===400 && q.body?.coupon==='GIAM10' && q.body.items.length===1 && q.body.items[0].product_id===2 && q.body.items[0].qty===2
sol:
```
POST /api/login

{"email": "lan@shoplab.test", "password": "matkhau1"}
---
POST /api/orders
Authorization: Bearer {{token}}

{"items": [{"product_id": 2, "qty": 1}], "coupon": "GIAM10"}
---
POST /api/orders
Authorization: Bearer {{token}}

{"items": [{"product_id": 2, "qty": 2}, {"product_id": 7, "qty": 1}], "coupon": "GIAM10"}
---
POST /api/orders
Authorization: Bearer {{token}}

{"items": [{"product_id": 2, "qty": 2}], "coupon": "GIAM10"}
```
why: Lỗi do code viết `tong > muc_toi_thieu` thay vì `>=`. Nếu chỉ thử 1 triệu và 100 nghìn, bạn sẽ không bao giờ thấy.
:::
## 2A.4 Viết test API tự động | Dùng Playwright để gọi API và kiểm tra bằng expect | 25
Gửi tay mỗi lần phát hành là quá chậm. Viết thành test để máy chạy lại trong vài giây. Playwright gọi được API mà không cần mở trình duyệt.

```pw run
import { test, expect } from '@playwright/test';

test('lấy một sản phẩm', async ({ request }) => {
  const res = await request.get('/api/products/3');
  expect(res.status()).toBe(200);

  const sp = await res.json();
  expect(sp.name).toBe('Tai nghe chụp tai A1');
  expect(sp.price).toBeGreaterThan(0);
});
```

Từng phần:
- `test('tên', async ({ request }) => { ... })`: một bài test, `request` là công cụ gửi yêu cầu.
- `await`: chờ máy chủ trả lời xong rồi mới đi tiếp. Quên `await` là lỗi số một.
- `expect(giá trị thật).toBe(giá trị mong đợi)`: phép kiểm tra. Không có `expect` thì test luôn qua và vô dụng.

#### Gửi dữ liệu và token
```pw run
test('đặt hàng', async ({ request }) => {
  const login = await request.post('/api/login', {
    data: { email: 'lan@shoplab.test', password: 'matkhau1' }
  });
  const { token } = await login.json();

  const res = await request.post('/api/orders', {
    headers: { Authorization: `Bearer ${token}` },
    data: { items: [{ product_id: 2, qty: 3 }] }
  });
  expect(res.status()).toBe(201);
  const don = await res.json();
  expect(don.total).toBe(3 * 350000);
});
```

#### Cách chấm trong app này
Test của bạn chạy trên bản đúng, và phải **qua**. Sau đó máy cài từng lỗi vào ShopLab rồi chạy lại, và test phải **trượt**. Test không trượt khi có lỗi là test giả. Ngoài đời, kỹ thuật này gọi là mutation testing.

> Mỗi bài test ở đây có máy chủ mới tinh, nên thứ tự chạy không ảnh hưởng nhau.
### Làm cùng
:::apitest
Viết test: gọi sản phẩm không tồn tại (`/api/products/999`) phải trả 404.
hint: Gọi: `const res = await request.get('/api/products/999');`
hint: Kiểm tra: `expect(res.status()).toBe(404);`
start:
```
import { test, expect } from '@playwright/test';

test('sản phẩm không tồn tại', async ({ request }) => {
  // viết ở đây
});
```
bug: missing_200
sol:
```
import { test, expect } from '@playwright/test';

test('sản phẩm không tồn tại', async ({ request }) => {
  const res = await request.get('/api/products/999');
  expect(res.status()).toBe(404);
});
```
wrong: Test này chạy qua nhưng không kiểm tra gì.
```
test('sản phẩm không tồn tại', async ({ request }) => {
  await request.get('/api/products/999');
});
```
:::
### Tự làm
:::apitest
Viết test cho đặt hàng 3 chuột không dây (id 2, giá 350000). Test phải bắt được: tổng tiền không nhân số lượng, và tạo đơn trả sai mã trạng thái.
hint: Đăng nhập lấy token trước, như bài mẫu
hint: Kiểm tra cả `res.status()` bằng 201 và `total` bằng 1050000
start:
```
import { test, expect } from '@playwright/test';

test('đặt 3 chuột', async ({ request }) => {
  const login = await request.post('/api/login', {
    data: { email: 'lan@shoplab.test', password: 'matkhau1' }
  });
  const { token } = await login.json();

});
```
bug: qty_ignored
bug: no_201
sol:
```
import { test, expect } from '@playwright/test';

test('đặt 3 chuột', async ({ request }) => {
  const login = await request.post('/api/login', {
    data: { email: 'lan@shoplab.test', password: 'matkhau1' }
  });
  const { token } = await login.json();
  const res = await request.post('/api/orders', {
    headers: { Authorization: `Bearer ${token}` },
    data: { items: [{ product_id: 2, qty: 3 }] }
  });
  expect(res.status()).toBe(201);
  expect((await res.json()).total).toBe(1050000);
});
```
wrong: Chỉ kiểm tra mã trạng thái nên để lọt lỗi tính tiền. Hãy kiểm tra cả nội dung.
```
test('đặt 3 chuột', async ({ request }) => {
  const login = await request.post('/api/login', { data: { email: 'lan@shoplab.test', password: 'matkhau1' } });
  const { token } = await login.json();
  const res = await request.post('/api/orders', { headers: { Authorization: `Bearer ${token}` }, data: { items: [{ product_id: 2, qty: 3 }] } });
  expect(res.status()).toBe(201);
});
```
:::
:::apitest
Viết các test nghịch cho số lượng: `qty` bằng 0 phải bị từ chối 400, và đặt 15 bàn phím (id 1, tồn 14) phải bị từ chối 409.
hint: Viết hàm `dangNhap(request)` trả về token để dùng lại
hint: Hai bài test riêng, mỗi bài một lý do trượt
start:
```
import { test, expect } from '@playwright/test';

async function dangNhap(request) {
  const res = await request.post('/api/login', {
    data: { email: 'lan@shoplab.test', password: 'matkhau1' }
  });
  return (await res.json()).token;
}

```
bug: qty_zero
bug: oversell
sol:
```
import { test, expect } from '@playwright/test';

async function dangNhap(request) {
  const res = await request.post('/api/login', {
    data: { email: 'lan@shoplab.test', password: 'matkhau1' }
  });
  return (await res.json()).token;
}

test('số lượng 0 bị từ chối', async ({ request }) => {
  const token = await dangNhap(request);
  const res = await request.post('/api/orders', {
    headers: { Authorization: `Bearer ${token}` },
    data: { items: [{ product_id: 1, qty: 0 }] }
  });
  expect(res.status()).toBe(400);
});

test('vượt tồn kho bị từ chối', async ({ request }) => {
  const token = await dangNhap(request);
  const res = await request.post('/api/orders', {
    headers: { Authorization: `Bearer ${token}` },
    data: { items: [{ product_id: 1, qty: 15 }] }
  });
  expect(res.status()).toBe(409);
});
```
:::
## 2A.5 Kiểm tra cấu trúc và dữ liệu lưu xuống | Kiểm tra kiểu dữ liệu phản hồi và đối chiếu với cơ sở dữ liệu | 20
Ứng dụng di động trông chờ `price` là số. Một hôm API trả về chuỗi `"890000"`, app cộng tiền thành `"890000350000"`. Mã vẫn 200, test chỉ xem mã sẽ không thấy gì.

#### Kiểm tra cấu trúc
```pw run
test('cấu trúc sản phẩm', async ({ request }) => {
  const res = await request.get('/api/products/1');
  expect(await res.json()).toEqual({
    id: 1,
    name: expect.any(String),
    price: expect.any(Number),
    stock: expect.any(Number),
    category: expect.any(String)
  });
});
```

`toEqual` đòi đúng từng trường, thừa hay thiếu đều trượt. `toMatchObject` chỉ đòi những trường bạn nêu. Dự án lớn thường mô tả cấu trúc bằng JSON Schema hoặc OpenAPI rồi kiểm tra tự động, còn kiểm tra thỏa thuận giữa hai đội thì gọi là contract test.

#### Kiểm tra dữ liệu thật sự được lưu
Phản hồi đẹp chưa chắc đã lưu đúng. Có hai cách kiểm tra: gọi lại API GET, hoặc hỏi thẳng cơ sở dữ liệu.

```pw run
test('đặt hàng trừ đúng tồn kho', async ({ request, db }) => {
  const login = await request.post('/api/login', {
    data: { email: 'lan@shoplab.test', password: 'matkhau1' }
  });
  const { token } = await login.json();
  const [truoc] = await db.query('SELECT stock FROM products WHERE id = 2');

  await request.post('/api/orders', {
    headers: { Authorization: `Bearer ${token}` },
    data: { items: [{ product_id: 2, qty: 4 }] }
  });

  const [sau] = await db.query('SELECT stock FROM products WHERE id = 2');
  expect(sau.stock).toBe(truoc.stock - 4);
});
```

`db` là công cụ có sẵn trong app này. Ở dự án thật, bạn dùng thư viện như `pg` hoặc `mysql2` và viết một fixture tương tự.

> Đọc giá trị trước rồi so với sau. Viết cứng "phải còn 36" thì hôm sau dữ liệu đổi là test trượt oan.
### Làm cùng
:::apitest
Viết test cho danh sách sản phẩm: mọi sản phẩm trong `items` đều có `price` là số lớn hơn 0.
hint: `const { items } = await res.json();`
hint: Phải chắc danh sách không rỗng: `expect(items.length).toBeGreaterThan(0);`
hint: `for (const sp of items) { expect(typeof sp.price).toBe('number'); expect(sp.price).toBeGreaterThan(0); }`
start:
```
import { test, expect } from '@playwright/test';

test('giá luôn là số', async ({ request }) => {
  const res = await request.get('/api/products');

});
```
bug: price_string
sol:
```
import { test, expect } from '@playwright/test';

test('giá luôn là số', async ({ request }) => {
  const res = await request.get('/api/products');
  const { items } = await res.json();
  expect(items.length).toBeGreaterThan(0);
  for (const sp of items) {
    expect(typeof sp.price).toBe('number');
    expect(sp.price).toBeGreaterThan(0);
  }
});
```
why: Vòng lặp trên danh sách rỗng không kiểm tra gì mà test vẫn qua. Vì vậy luôn kiểm tra danh sách có phần tử trước.
:::
### Tự làm
:::apitest
Viết test: sau khi đặt 2 màn hình 27 inch (id 6), tồn kho phải giảm đúng 2. Kiểm tra bằng `db` hoặc bằng API, tùy bạn.
hint: Lấy tồn kho trước khi đặt
hint: Đặt xong, lấy lại và so sánh
start:
```
import { test, expect } from '@playwright/test';

test('trừ tồn kho', async ({ request, db }) => {

});
```
bug: stock_kept
sol:
```
import { test, expect } from '@playwright/test';

test('trừ tồn kho', async ({ request, db }) => {
  const login = await request.post('/api/login', {
    data: { email: 'lan@shoplab.test', password: 'matkhau1' }
  });
  const { token } = await login.json();
  const [truoc] = await db.query('SELECT stock FROM products WHERE id = 6');
  const res = await request.post('/api/orders', {
    headers: { Authorization: `Bearer ${token}` },
    data: { items: [{ product_id: 6, qty: 2 }] }
  });
  expect(res.status()).toBe(201);
  const [sau] = await db.query('SELECT stock FROM products WHERE id = 6');
  expect(sau.stock).toBe(truoc.stock - 2);
});
```
:::
:::apitest
Đơn đã thanh toán không được hủy. Viết test: `DELETE /api/orders/2` (đơn `paid` của Lan) phải trả 409, và trạng thái đơn sau đó vẫn là `paid`.
hint: `request.delete('/api/orders/2', { headers })`
hint: Gọi lại `GET /api/orders/2` để xem trạng thái
start:
```
import { test, expect } from '@playwright/test';

test('không hủy được đơn đã thanh toán', async ({ request }) => {

});
```
bug: cancel_shipped
sol:
```
import { test, expect } from '@playwright/test';

test('không hủy được đơn đã thanh toán', async ({ request }) => {
  const login = await request.post('/api/login', {
    data: { email: 'lan@shoplab.test', password: 'matkhau1' }
  });
  const headers = { Authorization: `Bearer ${(await login.json()).token}` };
  const res = await request.delete('/api/orders/2', { headers });
  expect(res.status()).toBe(409);
  const don = await (await request.get('/api/orders/2', { headers })).json();
  expect(don.status).toBe('paid');
});
```
:::
:::quiz
API trả 200 và body `{"error": "Không tìm thấy"}`. Nhận xét nào đúng?
+ Nên báo lỗi: mã trạng thái phải nói đúng kết quả, ở đây là 404 :: Đúng. Công cụ giám sát, bộ nhớ đệm và code gọi API đều dựa vào mã trạng thái.
- Không sao vì nội dung đã nói rõ :: Mọi chương trình gọi API sẽ phải đọc chữ để đoán lỗi. Đó là nguồn lỗi lâu dài.
- Phải là 500 :: 500 là máy chủ hỏng. Không tìm thấy là tình huống bình thường.
:::
## 2A.6 Kiểm tra phần API @kiemtra | Tự thiết kế và viết test cho một API | 30
### Tự làm
:::quiz
Gọi API sửa hồ sơ khi không gửi token. Mã nào đúng?
+ 401 :: Đúng. Chưa biết người gọi là ai.
- 403 :: 403 dành cho người đã đăng nhập nhưng thiếu quyền.
- 400 :: 400 dành cho dữ liệu gửi lên sai.
- 404 :: Đường dẫn có tồn tại.
:::
:::quiz
Trường `name` dài tối đa 50 ký tự. Bộ giá trị nào tốt nhất?
+ Rỗng, 1, 50, 51 ký tự :: Đúng. Có cả hai mép và phía ngoài mỗi mép.
- 10, 20, 30, 40 ký tự :: Đều nằm giữa cùng một nhóm, không chạm mép nào.
- 50 ký tự :: Thiếu phía ngoài mép và trường hợp rỗng.
- 100 và 1000 ký tự :: Cùng một nhóm quá dài, bỏ sót mép.
:::
:::apitest
Viết bộ test cho **mã giảm giá**. Quy tắc: `GIAM10` giảm 10% cho đơn từ 700000; `TET50` đã hết hạn nên phải bị từ chối 400. Test phải bắt được cả lỗi ở mép 700000 lẫn lỗi vẫn nhận mã hết hạn.
hint: 2 chuột (id 2) là đúng 700000, giảm 10% còn 630000
hint: Với TET50 dùng đơn trên 1000000, để biết chắc bị từ chối vì hết hạn chứ không phải vì chưa đủ mức
start:
```
import { test, expect } from '@playwright/test';

```
bug: coupon_edge
bug: coupon_expired
sol:
```
import { test, expect } from '@playwright/test';

async function dat(request, items, coupon) {
  const login = await request.post('/api/login', {
    data: { email: 'lan@shoplab.test', password: 'matkhau1' }
  });
  const { token } = await login.json();
  return request.post('/api/orders', {
    headers: { Authorization: `Bearer ${token}` },
    data: { items, coupon }
  });
}

test('đúng mức tối thiểu thì được giảm', async ({ request }) => {
  const res = await dat(request, [{ product_id: 2, qty: 2 }], 'GIAM10');
  expect(res.status()).toBe(201);
  expect((await res.json()).total).toBe(630000);
});

test('mã hết hạn bị từ chối', async ({ request }) => {
  const res = await dat(request, [{ product_id: 5, qty: 1 }], 'TET50');
  expect(res.status()).toBe(400);
});
```
:::
:::apitest
Viết test cho **tìm kiếm**: gõ `BÀN PHÍM` viết hoa vẫn phải ra `Bàn phím cơ K75`.
start:
```
import { test, expect } from '@playwright/test';

```
hint: `request.get('/api/products', { params: { q: 'BÀN PHÍM' } })`
bug: search_case
sol:
```
import { test, expect } from '@playwright/test';

test('tìm không phân biệt hoa thường', async ({ request }) => {
  const res = await request.get('/api/products', { params: { q: 'BÀN PHÍM' } });
  const { items } = await res.json();
  expect(items.map(s => s.name)).toContain('Bàn phím cơ K75');
});
```
:::
:::quiz
Test API nào sau đây dễ gây chập chờn nhất?
+ Test B dùng đơn hàng do test A tạo ra :: Đúng. Chạy riêng, chạy song song hoặc đổi thứ tự là B trượt. Mỗi test phải tự tạo dữ liệu.
- Test tự tạo đơn rồi kiểm tra đơn đó :: Đây là cách nên làm.
- Test so tồn kho trước và sau :: Ổn, miễn là không có test khác cùng sửa sản phẩm đó.
:::
