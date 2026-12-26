# 7A | Bảo mật nền tảng | Đủ kiến thức để kiểm thử bảo mật trong công việc QA hằng ngày
## 7A.1 Nghĩ như người tìm đường vòng | Biết được làm gì, không được làm gì, và bắt đầu từ đâu | 15
Test chức năng hỏi: "dùng đúng cách thì có chạy không?". Test bảo mật hỏi: **"dùng sai cách một cách cố ý thì chuyện gì xảy ra?"**.

#### Luật chơi, đọc trước tiên
- Chỉ test hệ thống mà bạn **được phép bằng văn bản**: sản phẩm của công ty, môi trường thử, hoặc máy của chính bạn.
- Làm **đúng phạm vi** được giao: đúng địa chỉ, đúng tài khoản, đúng khung giờ.
- Tìm thấy lỗ hổng thì **dừng ở mức đủ chứng minh**. Không tải dữ liệu thật về, không xem thêm vì tò mò.
- Báo cho đúng người, qua kênh kín. Không đăng lên nhóm chung.

> Ở Việt Nam, xâm nhập trái phép hệ thống của người khác có thể bị xử lý hình sự (Điều 289 Bộ luật Hình sự), kể cả khi bạn "chỉ thử xem". Trang web đang chạy trên mạng không phải bãi tập.

Trong app này, mọi bài đều đánh vào ShopLab, cửa hàng giả lập chạy ngay trong trang, có lỗi cài sẵn. Muốn tập thêm, hãy tự cài OWASP Juice Shop trên máy bạn.

#### Ba câu hỏi để bắt đầu
1. **Tài sản**: thứ gì mất đi thì đau? Dữ liệu khách, tiền, quyền quản trị.
2. **Vai trò**: ai được làm gì? Khách vãng lai, khách đăng nhập, nhân viên, quản trị.
3. **Điểm vào**: dữ liệu từ ngoài đi vào chỗ nào? Ô nhập, đường dẫn, header, tệp tải lên, API.

Với mỗi điểm vào, thử xem một vai trò thấp có chạm được tài sản của vai trò cao không.

#### Danh sách rủi ro cả ngành dùng chung
OWASP Top 10 (bản 2025) cho ứng dụng web. Phần QA gặp nhiều nhất:

| Nhóm | Nói đơn giản | Học ở |
|---|---|---|
| Broken Access Control | Xem hoặc sửa thứ không phải của mình | 7A.3 |
| Security Misconfiguration | Cấu hình hở, lộ thông tin | 7A.6 |
| Software Supply Chain Failures | Thư viện bên ngoài có lỗ hổng | 7A.7 |
| Injection | Dữ liệu nhập bị hiểu thành lệnh | 7A.4, 7A.5 |
| Authentication Failures | Đăng nhập, phiên yếu | 7A.2 |

Với API có danh sách riêng, OWASP API Security Top 10 (2023). Đứng đầu là **BOLA**: đổi mã đối tượng trong yêu cầu để lấy dữ liệu của người khác.
### Làm cùng
:::quiz
Ứng dụng đặt lịch khám có trang `/lich-hen/1532`. Câu hỏi bảo mật nào nên thử đầu tiên?
+ Đăng nhập bằng bệnh nhân khác rồi mở `/lich-hen/1532` có xem được không? :: Đúng. Hồ sơ y tế là tài sản quý nhất ở đây, và lỗi phân quyền kiểu này rất phổ biến.
- Trang tải có dưới 2 giây không? :: Đây là kiểm thử hiệu năng.
- Nút Đặt lịch có đúng màu thương hiệu không? :: Đây là giao diện.
:::
### Tự làm
:::quiz
Bạn vô tình phát hiện trang bán vé của một công ty khác cho xem vé người lạ khi đổi số trên đường dẫn. Nên làm gì?
+ Dừng lại, không thử thêm, báo cho công ty đó qua kênh liên hệ bảo mật nếu có :: Đúng. Nhiều nơi có tệp /.well-known/security.txt ghi cách báo.
- Viết đoạn mã tải hết vé để làm bằng chứng :: Đây là lấy dữ liệu trái phép, dù mục đích tốt.
- Đăng lên mạng cho mọi người biết :: Người xấu sẽ dùng trước khi công ty kịp sửa.
:::
:::quiz
Sếp nhắn miệng: "Em thử hack trang của đối tác xem có an toàn không". Phản hồi nào chuyên nghiệp?
+ Xin văn bản đồng ý của đối tác, ghi rõ phạm vi, thời gian và người liên hệ, rồi mới làm :: Đúng. Sếp bạn không có quyền cho phép thay chủ hệ thống.
- Làm luôn vì sếp đã bảo :: Lời nhắn của sếp không bảo vệ được bạn trước pháp luật.
- Chỉ thử nhẹ vài lệnh :: Nhẹ hay nặng vẫn là truy cập trái phép.
:::
:::write
Yêu cầu: "Khách đăng nhập được xem và tải hóa đơn PDF của mình tại `/hoa-don/{mã}`". Viết ít nhất 4 ca kiểm thử bảo mật cho tính năng này, mỗi dòng một ca.
hint: Ai có thể mở? Chưa đăng nhập, người khác, đã đăng xuất
hint: Mã hóa đơn có đoán được không? Đổi mã thành chữ, thành số âm thì sao?
check: Có ca xem hóa đơn của người khác :: /người khác|khách khác|tài khoản khác|của (B|nam|lan)|không phải của/i.test(t)
check: Có ca chưa đăng nhập hoặc đã đăng xuất :: /chưa đăng nhập|không đăng nhập|đăng xuất|không có token|hết phiên|hết hạn/i.test(t)
check: Có ca về mã bất thường hoặc đoán mã :: /đoán|liên tiếp|tuần tự|ký tự|số âm|không tồn tại|\.\.|sai định dạng|chữ/i.test(t)
check: Có ít nhất 4 ca :: t.split('\n').filter(l => l.trim().length > 12).length >= 4
sol:
```
Đăng nhập bằng khách A, mở mã hóa đơn của khách khác: phải bị từ chối, không lộ nội dung.
Chưa đăng nhập mà mở thẳng đường dẫn hóa đơn: phải chuyển về trang đăng nhập.
Đăng xuất rồi mở lại đường dẫn PDF đã lưu: không tải được nữa.
Đổi mã thành số kế tiếp để đoán: không được phân biệt "không có quyền" với "không tồn tại".
Đổi mã thành ../../etc hoặc chữ: trả lỗi gọn, không lộ đường dẫn máy chủ.
```
:::
## 7A.2 Đăng nhập và phiên làm việc | Kiểm tra khóa tài khoản, thông báo lỗi, hết phiên | 20
Cửa chính bao giờ cũng bị thử trước. Danh sách kiểm tra cho phần đăng nhập:

| Kiểm tra | Mong đợi |
|---|---|
| Sai mật khẩu nhiều lần | Bị chặn tạm thời, mã 429 hoặc bắt nhập captcha |
| Email không tồn tại và sai mật khẩu | **Cùng một** thông báo, để không lộ email nào có tài khoản |
| Đăng xuất | Token cũ không dùng được nữa |
| Đổi mật khẩu | Các phiên khác bị đăng xuất |
| Link đặt lại mật khẩu | Dùng một lần, hết hạn nhanh, khó đoán |
| Để yên lâu | Phiên hết hạn theo quy định |

Thử xem máy chủ này có lộ email không. Hai yêu cầu, hai thông báo khác nhau:

```api run flags=enum_user
POST /api/login

{"email": "lan@shoplab.test", "password": "sai"}
```
```api run flags=enum_user
POST /api/login

{"email": "khongco@shoplab.test", "password": "sai"}
```

Kẻ xấu chỉ cần chạy một danh sách email là biết ai có tài khoản, rồi tập trung lừa những người đó.

#### Cookie phiên cần có gì
Mở DevTools, tab Application, mục Cookies:
- **HttpOnly**: mã JavaScript trong trang không đọc được cookie. Giảm thiệt hại khi có XSS.
- **Secure**: chỉ gửi qua HTTPS.
- **SameSite=Lax** hoặc **Strict**: trang khác khó mượn cookie để gửi yêu cầu thay bạn.

#### Token JWT đọc được
JWT gồm ba phần, ngăn bằng dấu chấm. Phần giữa chỉ được mã hóa kiểu chữ, **ai cũng đọc được**. Vì vậy trong token không được có mật khẩu hay số giấy tờ. Chữ ký ở phần cuối mới là thứ chống sửa. Cách phá chữ ký yếu nằm ở phần chuyên sâu.
### Làm cùng
:::api
Máy chủ này quên giới hạn số lần đăng nhập. Hãy chứng minh.
flags: no_limit
hint: Gửi đăng nhập sai mật khẩu cho Lan
hint: Đổi ô "Số lần gửi cùng lúc" hoặc bấm Gửi nhiều lần. Cần ít nhất 6 lần sai mà không bị chặn
hint: Sau đó đăng nhập đúng `matkhau1` để thấy vẫn vào được
start:
```
POST /api/login

{"email": "lan@shoplab.test", "password": "doan1"}
```
multi: 6
goal: Sai ít nhất 6 lần mà chưa lần nào bị chặn (429) :: log.filter(x => /login/.test(x.q.path) && x.r.status === 401).length >= 6 && !log.some(x => x.r.status === 429)
goal: Sau đó vẫn đăng nhập được bằng mật khẩu đúng :: r.status === 200 && r.body.token && log.filter(x => x.r.status === 401).length >= 6
sol:
```
x6 POST /api/login

{"email": "lan@shoplab.test", "password": "doan1"}
---
POST /api/login

{"email": "lan@shoplab.test", "password": "matkhau1"}
```
why: Không giới hạn thì máy có thể thử hàng nghìn mật khẩu phổ biến mỗi phút. Bằng chứng cho báo cáo: 6 lần 401 liên tiếp, không có 429.
:::
### Tự làm
:::apitest
Viết test hồi quy: sau 5 lần sai liên tiếp, lần thứ 6 phải nhận **429**, kể cả khi mật khẩu lần này đúng.
hint: Vòng lặp: `for (let i = 0; i < 5; i++) { await request.post(...) }`
hint: Lần thứ 6 gửi mật khẩu đúng `matkhau1`, mong đợi 429
start:
```
import { test, expect } from '@playwright/test';

test('khóa tạm sau 5 lần sai', async ({ request }) => {

});
```
bug: no_limit
sol:
```
import { test, expect } from '@playwright/test';

test('khóa tạm sau 5 lần sai', async ({ request }) => {
  for (let i = 0; i < 5; i++) {
    const sai = await request.post('/api/login', { data: { email: 'lan@shoplab.test', password: 'sai' + i } });
    expect(sai.status()).toBe(401);
  }
  const dung = await request.post('/api/login', { data: { email: 'lan@shoplab.test', password: 'matkhau1' } });
  expect(dung.status()).toBe(429);
});
```
:::
:::apitest
Viết test: thông báo lỗi khi **sai mật khẩu** và khi **email không tồn tại** phải giống hệt nhau, cả mã lẫn nội dung.
hint: Gọi hai lần, đọc `await a.json()` và `await b.json()`
hint: `expect(loiB).toEqual(loiA)`
start:
```
import { test, expect } from '@playwright/test';

```
bug: enum_user
sol:
```
import { test, expect } from '@playwright/test';

test('không lộ email nào có tài khoản', async ({ request }) => {
  const a = await request.post('/api/login', { data: { email: 'lan@shoplab.test', password: 'sai' } });
  const b = await request.post('/api/login', { data: { email: 'khongco@shoplab.test', password: 'sai' } });
  expect(a.status()).toBe(401);
  expect(b.status()).toBe(401);
  expect(await b.json()).toEqual(await a.json());
});
```
:::
:::quiz
Bấm Đăng xuất, trang về màn đăng nhập. Nhưng dùng token cũ gọi `/api/me` vẫn nhận 200. Mức độ thế nào?
+ Lỗi thật: ai lấy được token cũ (máy dùng chung, nhật ký) vẫn vào được cho tới khi token hết hạn :: Đúng. Cách giảm nhẹ: token sống ngắn, và có danh sách token đã thu hồi.
- Không phải lỗi, giao diện đã đăng xuất :: Giao diện chỉ xóa token khỏi trình duyệt. Máy chủ mới là nơi quyết định.
- Lỗi của trình duyệt :: Trình duyệt không quản lý hiệu lực token.
:::
## 7A.3 Phân quyền: lỗi số một | Kiểm tra xem và sửa dữ liệu của người khác, vượt vai trò | 25
Đăng nhập trả lời câu "bạn là ai". Phân quyền trả lời câu **"bạn có được làm việc này với thứ này không"**. Lập trình viên hay làm cái đầu và quên cái sau.

#### Kiểu 1: xem của người ngang hàng (IDOR, BOLA)
Đơn số 3 là của Nam. Lan đăng nhập và đổi số trên đường dẫn. Bản lỗi trả luôn dữ liệu:

```js run
// goiApi ở đây chạy trên bản đúng: Lan bị từ chối
const dn = await goiApi('/api/login', { method: 'POST', body: { email: 'lan@shoplab.test', password: 'matkhau1' } });
const kq = await goiApi('/api/orders/3', { headers: { Authorization: `Bearer ${dn.body.token}` } });
console.log(kq.status, kq.body);
```

#### Kiểu 2: vượt vai trò
Khách thường gọi thẳng `/api/admin/users`. Giao diện giấu nút, nhưng API có chặn không?

> Giấu nút không phải là phân quyền. Luôn thử gọi thẳng API, bỏ qua giao diện.

#### Cách test có hệ thống: bảng quyền
Hàng là hành động, cột là vai trò. Mỗi ô là một ca kiểm thử.

| Hành động | Chưa đăng nhập | Khách A | Khách B | Quản trị |
|---|---|---|---|---|
| Xem đơn của A | 401 | 200 | 404 | 200 |
| Hủy đơn của A | 401 | 204 | 404 | 204 |
| Xem danh sách người dùng | 401 | 403 | 403 | 200 |

Nên kiểm **mọi động từ**, không chỉ GET. Rất hay gặp cảnh xem thì chặn mà xóa thì quên.

#### 403 hay 404?
Cả hai đều chặn. Trả 404 kín hơn vì không xác nhận đơn đó có tồn tại. Hãy theo quy ước của đội và kiểm tra tính nhất quán.
### Làm cùng
:::api
Bản này có lỗi phân quyền. Lan không sở hữu đơn số 3. Hãy chứng minh Lan xem được nó, và hủy được cả đơn của Nam.
flags: idor,idor_delete
hint: Đăng nhập Lan, rồi `GET /api/orders/3` với `Authorization: Bearer {{token_lan}}`
hint: Đơn số 3 đã thanh toán nên không hủy được. Đăng nhập Nam (`matkhau2`) và tạo một đơn mới
hint: Dùng `{{token_lan}}` để `DELETE` đơn vừa tạo của Nam
start:
```
POST /api/login

{"email": "lan@shoplab.test", "password": "matkhau1"}
```
goal: Dùng tài khoản Lan xem được đơn 3 của Nam :: /orders\/3$/.test(q.path) && q.method === 'GET' && r.status === 200 && log.some(x => x.r.body?.user?.id === 2)
goal: Nam tạo được một đơn mới :: q.method === 'POST' && /orders$/.test(q.path) && r.status === 201
goal: Lan hủy được đơn của Nam :: q.method === 'DELETE' && r.status === 204 && log.some(x => x.r.body?.user?.id === 2 && q.headers.Authorization === 'Bearer ' + x.r.body.token)
sol:
```
POST /api/login

{"email": "lan@shoplab.test", "password": "matkhau1"}
---
GET /api/orders/3
Authorization: Bearer {{token_lan}}
---
POST /api/login

{"email": "nam@shoplab.test", "password": "matkhau2"}
---
POST /api/orders
Authorization: Bearer {{token_nam}}

{"items": [{"product_id": 7, "qty": 1}]}
---
DELETE /api/orders/31
Authorization: Bearer {{token_lan}}
```
why: Dùng hai tài khoản test của chính mình là cách chứng minh sạch sẽ: không đụng tới dữ liệu của khách thật.
:::
### Tự làm
:::apitest
Viết test: Nam tạo một đơn mới. Lan không được xem (404) và không được hủy (404) đơn đó.
hint: Viết hàm phụ `dangNhap(request, email, matKhau)` trả về header có token
hint: Lấy mã đơn: `const { id } = await tao.json();`
start:
```
import { test, expect } from '@playwright/test';

async function dangNhap(request, email, password) {
  const res = await request.post('/api/login', { data: { email, password } });
  const { token } = await res.json();
  return { Authorization: `Bearer ${token}` };
}

test('Lan không chạm được đơn của Nam', async ({ request }) => {
  const nam = await dangNhap(request, 'nam@shoplab.test', 'matkhau2');
  const lan = await dangNhap(request, 'lan@shoplab.test', 'matkhau1');

});
```
bug: idor
bug: idor_delete
sol:
```
import { test, expect } from '@playwright/test';

async function dangNhap(request, email, password) {
  const res = await request.post('/api/login', { data: { email, password } });
  const { token } = await res.json();
  return { Authorization: `Bearer ${token}` };
}

test('Lan không chạm được đơn của Nam', async ({ request }) => {
  const nam = await dangNhap(request, 'nam@shoplab.test', 'matkhau2');
  const lan = await dangNhap(request, 'lan@shoplab.test', 'matkhau1');
  const tao = await request.post('/api/orders', { headers: nam, data: { items: [{ product_id: 7, qty: 1 }] } });
  expect(tao.status()).toBe(201);
  const { id } = await tao.json();

  const xem = await request.get(`/api/orders/${id}`, { headers: lan });
  expect(xem.status()).toBe(404);
  const huy = await request.delete(`/api/orders/${id}`, { headers: lan });
  expect(huy.status()).toBe(404);
});
```
wrong: Bạn mới thử xem, chưa thử hủy. Lỗi hủy đơn của người khác vẫn lọt.
```
async function dangNhap(request, email, password) {
  const res = await request.post('/api/login', { data: { email, password } });
  return { Authorization: `Bearer ${(await res.json()).token}` };
}
test('chỉ xem', async ({ request }) => {
  const lan = await dangNhap(request, 'lan@shoplab.test', 'matkhau1');
  const xem = await request.get('/api/orders/3', { headers: lan });
  expect(xem.status()).toBe(404);
});
```
:::
:::apitest
Viết test cho `/api/admin/users`: chưa đăng nhập nhận 401, khách thường nhận 403, quản trị (`admin@shoplab.test` / `admin123`) nhận 200.
hint: Có thể viết ba test, hoặc một mảng ca rồi lặp
start:
```
import { test, expect } from '@playwright/test';

```
bug: admin_open
sol:
```
import { test, expect } from '@playwright/test';

const ca = [
  { ten: 'chưa đăng nhập', ma: 401 },
  { ten: 'khách thường', email: 'lan@shoplab.test', mk: 'matkhau1', ma: 403 },
  { ten: 'quản trị', email: 'admin@shoplab.test', mk: 'admin123', ma: 200 },
];

for (const c of ca) {
  test(`trang quản trị: ${c.ten} nhận ${c.ma}`, async ({ request }) => {
    const headers = {};
    if (c.email) {
      const res = await request.post('/api/login', { data: { email: c.email, password: c.mk } });
      headers.Authorization = `Bearer ${(await res.json()).token}`;
    }
    const kq = await request.get('/api/admin/users', { headers });
    expect(kq.status()).toBe(c.ma);
  });
}
```
:::
:::quiz
Mã đơn hàng đổi từ số liên tiếp sang chuỗi ngẫu nhiên dài. Lỗi IDOR đã được sửa chưa?
+ Chưa. Khó đoán hơn nhưng ai có được mã vẫn xem được. Phải kiểm tra chủ sở hữu ở máy chủ :: Đúng. Mã có thể lộ qua email, nhật ký, ảnh chụp màn hình.
- Rồi, vì không đoán được nữa :: Giấu không phải là chặn.
- Rồi, nếu thêm HTTPS :: HTTPS bảo vệ đường truyền, không quyết định ai được xem gì.
:::
## 7A.4 SQL Injection | Nhận ra khi dữ liệu nhập bị hiểu thành câu lệnh | 25
Bạn đã học SQL, nên phần này sẽ rất dễ hiểu. Nếu lập trình viên **ghép chuỗi** để tạo câu lệnh:

```js
const sql = "SELECT * FROM products WHERE name LIKE '%" + tuKhoa + "%'";
```

Người dùng gõ `chuột` thì ổn. Nhưng gõ một dấu nháy đơn `'` thì câu lệnh bị đứt đôi:

```api run flags=sqli
GET /api/products?q='
```

Máy chủ trả 500 kèm lỗi SQL. Đó là **dấu hiệu đầu tiên**: dữ liệu nhập đang chạm vào câu lệnh.

#### Hậu quả thật: đăng nhập không cần mật khẩu
Câu lệnh đăng nhập của bản lỗi trông như thế này:

```sql
SELECT * FROM users WHERE email='...' AND password_hash='...'
```

Nếu ô email là `lan@shoplab.test' --` thì `'` đóng chuỗi, còn `--` biến phần sau thành ghi chú. Điều kiện mật khẩu biến mất.

#### Cách sửa mà QA nên biết để gợi ý
**Truy vấn có tham số**: gửi câu lệnh và dữ liệu riêng nhau, dữ liệu không bao giờ thành lệnh.

```js
db.all('SELECT * FROM products WHERE name LIKE ?', ['%' + tuKhoa + '%']);
```

Không nên chỉ cấm dấu nháy: khách tên O'Connor sẽ không đăng ký được, và còn nhiều cách khác để lách.

#### Bộ giá trị thử cơ bản cho mỗi ô nhập
| Giá trị | Xem gì |
|---|---|
| `'` | Lỗi 500, thông báo SQL |
| `''` | Hết lỗi? Càng chắc là đang ghép chuỗi |
| `' OR '1'='1` | Kết quả trả về nhiều bất thường |
| `O'Connor` | Phải lưu và tìm bình thường |

> Chỉ dùng giá trị thử **vô hại** như trên. Đừng bao giờ thử `DROP`, `DELETE`, `UPDATE` kể cả trên môi trường thử chung.
### Làm cùng
:::api
Bản này ghép chuỗi SQL. Hãy tìm dấu hiệu, rồi đăng nhập thành Lan mà không biết mật khẩu.
flags: sqli
hint: Dấu hiệu: `GET /api/products?q='`
hint: Đăng nhập với email `lan@shoplab.test' --` và mật khẩu bất kỳ
hint: Trong JSON, viết: `{"email": "lan@shoplab.test' --", "password": "x"}`
start:
```
GET /api/products?q=chuột
```
goal: Làm lộ lỗi SQL bằng một ký tự :: r.status === 500 && /SQLITE/.test(r.body.error)
goal: Đăng nhập được mà không dùng đúng mật khẩu :: r.status === 200 && r.body.token && q.body.password !== 'matkhau1' && /'/.test(q.body.email)
sol:
```
GET /api/products?q='
---
POST /api/login

{"email": "lan@shoplab.test' --", "password": "x"}
```
why: Khi viết báo cáo, chỉ cần hai bằng chứng này. Không cần lấy thêm dữ liệu của ai.
:::
### Tự làm
:::apitest
Viết test hồi quy chống SQL injection: (1) tìm với `'` phải trả 200; (2) đăng nhập với email `lan@shoplab.test' --` phải bị từ chối 401.
hint: Trong đường dẫn, mã hóa ký tự: `encodeURIComponent("'")`, hoặc dùng `params: { q: "'" }`
start:
```
import { test, expect } from '@playwright/test';

```
bug: sqli
sol:
```
import { test, expect } from '@playwright/test';

test('tìm kiếm với dấu nháy không làm hỏng máy chủ', async ({ request }) => {
  const res = await request.get("/api/products?q='");
  expect(res.status()).toBe(200);
});

test('không đăng nhập được bằng cách chèn SQL', async ({ request }) => {
  const res = await request.post('/api/login', { data: { email: "lan@shoplab.test' --", password: 'x' } });
  expect(res.status()).toBe(401);
});
```
:::
:::spot
Đoạn mã máy chủ này có 2 dòng dính SQL injection. Chọn chúng.
lang: js
code:
```
app.get('/api/orders', async (req, res) => {
  const trang = Number(req.query.page) || 1;
  const ds = await db.all('SELECT * FROM orders WHERE user_id = ?', [req.user.id]);
  const loc = await db.all(`SELECT * FROM orders WHERE status = '${req.query.status}'`);
  const sap = 'SELECT * FROM orders ORDER BY ' + req.query.sort;
  const kq = await db.all('SELECT * FROM orders LIMIT 20 OFFSET ?', [(trang - 1) * 20]);
  res.json(kq);
});
```
hint: Tìm chỗ dữ liệu từ req.query được ghép thẳng vào chuỗi SQL
line: 4 :: Ghép req.query.status vào giữa dấu nháy. Phải dùng dấu ? và tham số.
line: 5 :: Ghép tên cột sắp xếp. Chỗ này không dùng ? được, phải so với danh sách cột cho phép.
why: ORDER BY là chỗ hay bị bỏ sót nhất, vì tham số không thay được tên cột.
:::
:::quiz
Ô tìm kiếm trả 500 khi gõ dấu nháy đơn, nhưng thông báo chỉ ghi "Có lỗi xảy ra". Có nên báo không?
+ Có. Ẩn thông báo không làm mất lỗi ghép chuỗi, vẫn có thể khai thác bằng cách khác :: Đúng. Ghi rõ: dấu nháy gây 500, hai dấu nháy thì không, nghi ngờ SQL injection, cần xem mã.
- Không, vì không lộ gì :: Kẻ tấn công vẫn suy ra được qua khác biệt trong phản hồi hoặc thời gian trả lời.
- Chỉ báo là lỗi giao diện :: Mức độ nghiêm trọng hơn nhiều.
:::
## 7A.5 XSS và tệp tải lên | Kiểm tra dữ liệu người dùng nhập có chạy thành mã không | 20
SQL injection đánh vào cơ sở dữ liệu. **XSS** đánh vào trình duyệt của người khác: bạn viết đánh giá có chứa mã, ai mở trang cũng chạy đoạn mã đó.

| Kiểu | Mã nằm ở đâu | Ví dụ |
|---|---|---|
| Lưu lại (stored) | Trong cơ sở dữ liệu, hiện cho mọi người | Đánh giá, tên hiển thị, bình luận |
| Phản chiếu (reflected) | Trong đường dẫn | Trang tìm kiếm in lại từ khóa |
| Phía trình duyệt (DOM) | Mã JavaScript của trang tự chèn | `innerHTML = location.hash` |

Hậu quả: đọc dữ liệu trên trang, gửi yêu cầu dưới tên nạn nhân, giả form đăng nhập.

#### Giá trị thử vô hại
```html
<b>đậm</b>
<img src=x onerror=alert(1)>
"><u>gạch chân</u>
```

Kết quả đúng: trang hiện **nguyên văn** các ký tự đó như chữ thường. Nếu chữ thành đậm thật, dữ liệu đang được hiểu là HTML. Lỗi rồi, chưa cần tới alert.

> Hãy nhớ xem ở **mọi nơi dữ liệu hiện ra**: trang chi tiết, danh sách, email, trang quản trị, tệp xuất. Chỗ nhập an toàn không có nghĩa chỗ hiện an toàn.

#### Cách sửa để gợi ý
Mã hóa ký tự khi hiển thị (đổi `<` thành `&lt;`). Các khung như React, Vue làm sẵn, trừ khi ai đó dùng `dangerouslySetInnerHTML` hoặc `v-html`. Thấy hai chữ này trong mã thì nên hỏi kỹ.

#### Tệp tải lên
| Thử | Mong đợi |
|---|---|
| Đổi đuôi `trang.html` thành `trang.jpg` | Bị từ chối, vì nội dung không phải ảnh |
| Tệp SVG có chứa mã | Từ chối hoặc không chạy mã khi mở |
| Tên tệp `../../a.jpg` | Lưu bằng tên mới, không theo đường dẫn đó |
| Tệp 0 byte, tệp vượt dung lượng | Báo lỗi rõ ràng, không treo |
| Đường dẫn tệp của người khác | Không mở được nếu tệp riêng tư |
### Làm cùng
:::pw
Viết test: đăng nhập, gửi đánh giá chứa `<img src=x onerror=alert(1)>` cho sản phẩm 1. Trang phải hiện nguyên văn đoạn đó, và không có mã nào chạy. ShopLab báo bằng phần tử `data-testid="xss"` khi mã chạy.
hint: Đăng nhập trước, chờ thấy `user-name`, rồi `await page.goto('/product/1');`
hint: Ô đánh giá: `getByLabel('Viết đánh giá')`, nút `Gửi đánh giá`
hint: Kiểm tra nguyên văn trước, rồi mới kiểm tra `toHaveCount(0)`
start:
```
import { test, expect } from '@playwright/test';

const MA = '<img src=x onerror=alert(1)>';

test('đánh giá không chạy thành mã', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('Email').fill('lan@shoplab.test');
  await page.getByLabel('Mật khẩu').fill('matkhau1');
  await page.getByRole('button', { name: 'Đăng nhập' }).click();
  await expect(page.getByTestId('user-name')).toBeVisible();

  await page.goto('/product/1');

});
```
bug: xss
sol:
```
import { test, expect } from '@playwright/test';

const MA = '<img src=x onerror=alert(1)>';

test('đánh giá không chạy thành mã', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('Email').fill('lan@shoplab.test');
  await page.getByLabel('Mật khẩu').fill('matkhau1');
  await page.getByRole('button', { name: 'Đăng nhập' }).click();
  await expect(page.getByTestId('user-name')).toBeVisible();

  await page.goto('/product/1');
  await page.getByLabel('Viết đánh giá').fill(MA);
  await page.getByRole('button', { name: 'Gửi đánh giá' }).click();
  await expect(page.getByText(MA)).toBeVisible();
  await expect(page.getByTestId('xss')).toHaveCount(0);
});
```
:::
### Tự làm
:::quiz
Bạn nhập tên hiển thị là `<b>Lan</b>`. Trang hồ sơ hiện đúng nguyên văn, nhưng email chào mừng lại hiện chữ Lan in đậm. Kết luận?
+ Email đang chèn tên mà không mã hóa ký tự, cần báo lỗi chèn HTML :: Đúng. Kẻ xấu có thể chèn liên kết giả vào email thật của công ty.
- Không sao vì trang hồ sơ đúng :: Mỗi nơi hiển thị phải tự an toàn.
- Lỗi của ứng dụng đọc email :: Ứng dụng email chỉ hiện đúng HTML nó nhận được.
:::
:::design
Ô tải ảnh đại diện chỉ nhận tệp ảnh **JPG hoặc PNG**, dung lượng từ 1 byte đến 5 MB. Hãy liệt kê các ca, viết mỗi ca là **tên tệp**: `anh.jpg`, `anh.png`, `anh.svg`, `trang.html`, `anh.jpg.exe`, `../anh.jpg`. Chọn đúng kết quả mong đợi.
hint: Tên có `..` phải bị từ chối hoặc đổi tên. Ở bài này, quy ước là từ chối
part: Ảnh JPG thường :: /^[\w-]+\.jpe?g$/i.test(v) :: hợp lệ
part: Ảnh PNG thường :: /^[\w-]+\.png$/i.test(v) :: hợp lệ
part: Tệp SVG (có thể chứa mã) :: /\.svg$/i.test(v) :: từ chối
part: Tệp trang web :: /\.html?$/i.test(v) :: từ chối
part: Hai đuôi để đánh lừa :: /\.(jpe?g|png)\.\w+$/i.test(v) :: từ chối
part: Tên chứa đường dẫn :: /\.\.[\\/]/.test(v) :: từ chối
:::
:::spot
Chọn 2 dòng có nguy cơ XSS.
lang: js
code:
```
const ten = new URLSearchParams(location.search).get('ten');
document.querySelector('#chao').textContent = 'Xin chào ' + ten;
document.querySelector('#kq').innerHTML = 'Kết quả cho ' + ten;
danhGia.forEach(d => {
  const li = document.createElement('li');
  li.insertAdjacentHTML('beforeend', d.noiDung);
  li.title = d.tacGia;
  ul.append(li);
});
```
line: 3 :: innerHTML với dữ liệu từ đường dẫn. Đây là XSS phía trình duyệt.
line: 6 :: insertAdjacentHTML với nội dung do người dùng viết. Đây là XSS lưu lại.
line: 2 :: không :: textContent luôn coi dữ liệu là chữ nên an toàn.
:::
## 7A.6 Lộ thông tin và cấu hình | Soát phản hồi thừa, header, CORS và CSRF | 20
Nhiều lỗ hổng không cần "hack": máy chủ tự nói ra.

#### Phản hồi thừa trường
```api run flags=leak_hash
POST /api/login

{"email": "lan@shoplab.test", "password": "matkhau1"}
```

Giao diện chỉ hiện tên, nhưng phản hồi có cả `password_hash`. Hãy luôn đọc **toàn bộ** phản hồi trong tab Network, không chỉ phần hiện lên màn hình.

#### Thông báo lỗi quá chi tiết
Đường dẫn tệp, câu SQL, phiên bản thư viện đều giúp kẻ tấn công. Người dùng chỉ cần thấy câu ngắn và một mã để tra cứu.

#### Header bảo mật
| Header | Để làm gì |
|---|---|
| `Strict-Transport-Security` | Bắt trình duyệt luôn dùng HTTPS |
| `Content-Security-Policy` | Giới hạn mã được chạy, giảm hại khi có XSS |
| `X-Content-Type-Options: nosniff` | Không đoán kiểu tệp |
| `X-Powered-By`, `Server` có số phiên bản | **Không nên có** |

#### CORS và CSRF trong một phút
- **CORS**: máy chủ nói trang nào được đọc dữ liệu của nó từ trình duyệt. Lỗi: trả lại bất kỳ `Origin` nào kèm `Access-Control-Allow-Credentials: true`. Khi đó trang lạ đọc được dữ liệu của người đang đăng nhập.
- **CSRF**: trang lạ khiến trình duyệt của bạn tự gửi yêu cầu kèm cookie, ví dụ đổi email. Chống bằng cookie SameSite và mã chống giả mạo trong form.

> CORS không chặn Postman hay script. Nó chỉ là luật cho trình duyệt. Đừng coi nó là phân quyền.

#### Bí mật nằm nhầm chỗ
Khóa API trong mã JavaScript gửi xuống trình duyệt, tệp `.env` mở được từ web, thư mục `.git` công khai, mật khẩu trong nhật ký. Kiểm nhanh bằng tab Sources của DevTools: tìm chữ `key`, `secret`, `token`.
### Làm cùng
:::api
Soát bản này và tìm đủ ba dấu hiệu lộ thông tin.
flags: leak_hash,no_headers,verbose,login_empty
hint: Đăng nhập rồi gọi `GET /api/me`, đọc hết các trường
hint: Mở phần header của phản hồi: có tên và phiên bản phần mềm không?
hint: Gửi đăng nhập thiếu mật khẩu để xem thông báo lỗi
start:
```
POST /api/login

{"email": "lan@shoplab.test", "password": "matkhau1"}
```
goal: Thấy mã băm mật khẩu trong phản hồi :: r.status === 200 && /password_hash/.test(JSON.stringify(r.body))
goal: Thấy header lộ phần mềm máy chủ ở một yêu cầu GET :: q.method === 'GET' && r.headers['x-powered-by']
goal: Làm lộ đường dẫn tệp trong thông báo lỗi :: r.status === 500 && /\/srv\//.test(JSON.stringify(r.body))
sol:
```
POST /api/login

{"email": "lan@shoplab.test", "password": "matkhau1"}
---
GET /api/me
Authorization: Bearer {{token}}
---
POST /api/login

{"email": "lan@shoplab.test"}
```
:::
### Tự làm
:::apitest
Viết test: phản hồi của `/api/me` chỉ có đúng các trường `id, name, email, role, city`, không thừa trường nào.
hint: `expect(Object.keys(toi).sort()).toEqual(['city', 'email', 'id', 'name', 'role']);`
hint: Kiểm danh sách cho phép tốt hơn kiểm từng trường cấm
start:
```
import { test, expect } from '@playwright/test';

test('/me không trả thừa trường', async ({ request }) => {
  const dn = await request.post('/api/login', { data: { email: 'lan@shoplab.test', password: 'matkhau1' } });
  const { token } = await dn.json();

});
```
bug: leak_hash
sol:
```
import { test, expect } from '@playwright/test';

test('/me không trả thừa trường', async ({ request }) => {
  const dn = await request.post('/api/login', { data: { email: 'lan@shoplab.test', password: 'matkhau1' } });
  const { token } = await dn.json();
  const res = await request.get('/api/me', { headers: { Authorization: `Bearer ${token}` } });
  const toi = await res.json();
  expect(Object.keys(toi).sort()).toEqual(['city', 'email', 'id', 'name', 'role']);
});
```
why: Kiểm theo danh sách cho phép sẽ bắt được cả trường mới ai đó vô tình thêm vào sau này.
:::
:::apitest
Viết test header cho `GET /api/products`: có `x-content-type-options` là `nosniff`, có `content-security-policy`, và không có `x-powered-by`.
hint: `const h = res.headers();` rồi `expect(h['x-powered-by']).toBeUndefined();`
start:
```
import { test, expect } from '@playwright/test';

```
bug: no_headers
sol:
```
import { test, expect } from '@playwright/test';

test('header bảo mật', async ({ request }) => {
  const res = await request.get('/api/products');
  const h = res.headers();
  expect(h['x-content-type-options']).toBe('nosniff');
  expect(h['content-security-policy']).toBeTruthy();
  expect(h['x-powered-by']).toBeUndefined();
});
```
:::
:::quiz
API trả `Access-Control-Allow-Origin: https://trang-la.test` đúng bằng Origin bạn vừa gửi, kèm `Allow-Credentials: true`. Có vấn đề gì?
+ Máy chủ tin mọi trang: trang lạ có thể đọc dữ liệu của người đang đăng nhập qua trình duyệt của họ :: Đúng. Phải so với danh sách nguồn cho phép.
- Không sao, đó là cách CORS hoạt động :: Phản chiếu mọi nguồn nghĩa là tắt luôn hàng rào.
- Chỉ ảnh hưởng tới Postman :: Ngược lại, Postman không quan tâm tới CORS.
:::
## 7A.7 Công cụ và đưa vào CI | Dùng DevTools, ZAP, quét thư viện và quét khóa lộ | 20
#### Bộ công cụ vừa đủ
| Công cụ | Dùng để | Khi nào |
|---|---|---|
| DevTools của trình duyệt | Xem yêu cầu, cookie, lưu trữ | Hằng ngày |
| OWASP ZAP (miễn phí) | Đứng giữa trình duyệt và máy chủ, xem, sửa, gửi lại yêu cầu; quét tự động | Trước khi phát hành, hằng đêm |
| Burp Suite | Tương tự ZAP, được dùng nhiều trong giới chuyên bảo mật | Khi làm sâu |
| `npm audit`, Dependabot | Tìm thư viện có lỗ hổng đã biết | Mỗi pull request |
| gitleaks | Tìm khóa, mật khẩu lỡ đẩy vào kho mã | Mỗi pull request |

#### Proxy làm việc thế nào
Trình duyệt gửi qua ZAP, ZAP chuyển tới máy chủ. Bạn thấy mọi yêu cầu, và có thể **sửa trước khi gửi lại**. Ví dụ: giao diện chỉ cho chọn số lượng 1 đến 10, bạn sửa thành -5 ngay trong yêu cầu.

> Kiểm tra ở giao diện chỉ để tiện cho người dùng. Kiểm tra ở máy chủ mới là bảo vệ. Proxy là cách nhanh nhất để thấy khác biệt.

#### Quét tự động có giới hạn
Máy quét giỏi tìm header thiếu, thư viện cũ, vài kiểu XSS. Nó **không hiểu nghiệp vụ**: không biết đơn số 3 là của Nam, không biết giá không được âm. Phân quyền và luật nghiệp vụ phải do bạn viết test.

#### Đặt vào pipeline
```yaml
jobs:
  bao-mat:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0
      - uses: gitleaks/gitleaks-action@v2
      - run: npm ci
      - run: npm audit --audit-level=high
      - run: npx playwright test tests/security
```

`fetch-depth: 0` để gitleaks xem được cả lịch sử. `--audit-level=high` để chỉ chặn khi có lỗ hổng mức cao trở lên.

Quét ZAP chỉ nên trỏ vào **môi trường thử của bạn**, thường chạy hằng đêm vì lâu.
### Làm cùng
:::yaml
Hoàn thành job bảo mật: quét khóa lộ trên toàn bộ lịch sử, kiểm tra thư viện (chỉ chặn từ mức high), rồi chạy nhóm test `tests/security`.
hint: checkout kèm `with: fetch-depth: 0`
hint: `- uses: gitleaks/gitleaks-action@v2`
hint: `- run: npm audit --audit-level=high`
start:
```
name: Bảo mật

on: pull_request

jobs:
  bao-mat:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
```
rule: Lấy toàn bộ lịch sử :: uses(/checkout/)?.with?.['fetch-depth'] === 0 :: Thêm `with:` và `fetch-depth: 0` cho bước checkout, nếu không chỉ quét được lần đẩy cuối.
rule: Quét khóa lộ bằng gitleaks :: !!uses(/gitleaks/) || runs(/gitleaks/)
rule: Kiểm tra thư viện, chặn từ mức high :: runs(/npm audit.*--audit-level[= ]high/)
rule: Cài thư viện rồi chạy nhóm test bảo mật :: at(/npm ci/) >= 0 && at(/npm ci/) < at(/playwright test.*security/)
sol:
```
name: Bảo mật

on: pull_request

jobs:
  bao-mat:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0
      - uses: gitleaks/gitleaks-action@v2
      - run: npm ci
      - run: npm audit --audit-level=high
      - run: npx playwright test tests/security
```
:::
### Tự làm
:::quiz
ZAP quét xong báo 0 lỗi nghiêm trọng. Có thể kết luận gì?
+ Không thấy lỗi thuộc loại máy quét tìm được; phân quyền và luật nghiệp vụ vẫn cần test riêng :: Đúng. Đây cũng là câu trả lời tốt khi phỏng vấn.
- Hệ thống an toàn, phát hành được :: Máy quét không biết ai được xem đơn của ai.
- Máy quét hỏng :: Kết quả sạch là chuyện bình thường.
:::
:::quiz
`npm audit` báo lỗ hổng mức cao trong một thư viện chỉ dùng khi chạy test, không có trong bản phát hành. Xử lý thế nào?
+ Đánh giá rủi ro thật, lên lịch nâng cấp, ghi lại lý do nếu tạm chấp nhận :: Đúng. Cũng có thể lọc bằng `npm audit --omit=dev` cho phần chặn phát hành.
- Dừng phát hành ngay lập tức :: Quá tay, vì mã đó không chạy ở phía người dùng.
- Tắt npm audit :: Lần sau lỗ hổng thật sẽ không ai thấy.
:::
:::api
Giao diện chỉ cho chọn số lượng từ 1. Hãy bỏ qua giao diện, gửi thẳng số lượng **âm** để xem bản này có chặn không.
flags: qty_zero
hint: Đăng nhập, rồi `POST /api/orders` với `qty` là -3
start:
```
POST /api/login

{"email": "lan@shoplab.test", "password": "matkhau1"}
```
goal: Máy chủ nhận đơn có số lượng âm :: r.status === 201 && q.body.items.some(i => i.qty < 0)
goal: Tổng tiền thành số âm :: r.status === 201 && r.body.total < 0
sol:
```
POST /api/login

{"email": "lan@shoplab.test", "password": "matkhau1"}
---
POST /api/orders
Authorization: Bearer {{token}}

{"items": [{"product_id": 2, "qty": -3}]}
```
why: Đơn tổng âm có thể thành tiền hoàn. Đây là lỗi nghiệp vụ, máy quét tự động không tìm ra.
:::
## 7A.8 Báo cáo lỗi bảo mật | Viết báo cáo để đội hiểu ngay và sửa đúng | 20
Báo cáo tốt giúp lỗi được sửa trong ngày. Báo cáo kém bị trả lại "không tái hiện được".

#### Khung báo cáo
1. **Tiêu đề**: ai làm được gì với cái gì. "Khách đăng nhập xem được đơn hàng của khách khác qua `/api/orders/{id}`".
2. **Môi trường và tài khoản test** đã dùng.
3. **Các bước**: từng yêu cầu, sao chép là chạy được.
4. **Kết quả thực tế** và **mong đợi**.
5. **Ảnh hưởng**: nói bằng ngôn ngữ của công ty. "Lộ địa chỉ và số điện thoại của mọi khách".
6. **Mức độ** và lý do.
7. **Gợi ý sửa**, nếu biết.
8. Che token, mật khẩu, dữ liệu thật trong ảnh chụp.

#### Mức độ với CVSS, bản dễ hiểu
CVSS chấm từ 0 đến 10. Bạn trả lời vài câu:
- Tấn công từ đâu? Qua mạng nặng hơn phải ngồi tại máy.
- Khó không? Ai cũng làm được thì nặng hơn.
- Cần quyền gì trước? Không cần đăng nhập thì nặng hơn.
- Nạn nhân có phải bấm gì không?
- Mất gì: dữ liệu bị xem, bị sửa, hay hệ thống ngừng chạy?

| Điểm | Mức |
|---|---|
| 9,0 đến 10 | Nghiêm trọng |
| 7,0 đến 8,9 | Cao |
| 4,0 đến 6,9 | Trung bình |
| 0,1 đến 3,9 | Thấp |

Ví dụ: đăng nhập không cần mật khẩu qua SQL injection, từ mạng, dễ làm, không cần quyền, mất hết dữ liệu: nghiêm trọng. Thiếu một header: thường là thấp.

> Điểm CVSS nói về kỹ thuật. Mức ưu tiên sửa còn tùy công ty: hệ thống nội bộ 5 người dùng khác với trang có 2 triệu khách.

#### Kiểm lại sau khi sửa
Làm lại đúng các bước cũ, rồi thử **biến thể**: sửa GET rồi thì PUT, DELETE sao? Cùng lỗi có ở API khác không? Cuối cùng, thêm test tự động để lỗi không quay lại.
### Làm cùng
:::write
Viết báo cáo cho lỗi bạn đã tìm ở bài 7A.3: Lan xem được đơn số 3 của Nam qua `GET /api/orders/3` trên bản thử.
hint: Tiêu đề: ai, làm được gì, ở đâu
hint: Các bước: đăng nhập Lan, gọi GET /api/orders/3 kèm token của Lan
hint: Ảnh hưởng: khách nào cũng xem được đơn của mọi khách, chỉ cần đổi số
check: Nêu đúng đường dẫn API :: /\/api\/orders\/3|\/orders\//i.test(t)
check: Có các bước tái hiện :: /bước|1\.|đăng nhập/i.test(t)
check: Có kết quả thực tế và mong đợi :: /thực tế|nhận được|trả về|200/i.test(t) && /mong đợi|phải|đáng lẽ|404|403/i.test(t)
check: Nêu ảnh hưởng tới khách hoặc công ty :: /ảnh hưởng|lộ|khách|dữ liệu/i.test(t)
check: Nêu mức độ :: /nghiêm trọng|mức|cao|trung bình|thấp|cvss/i.test(t)
sol:
```
Tiêu đề: Khách đăng nhập xem được đơn hàng của khách khác qua GET /api/orders/{id}
Môi trường: bản thử, tài khoản test Lan và Nam.
Các bước:
1. Đăng nhập bằng Lan (POST /api/login), lấy token.
2. Gọi GET /api/orders/3 kèm token của Lan. Đơn 3 thuộc về Nam.
Thực tế: nhận 200 và toàn bộ nội dung đơn của Nam.
Mong đợi: nhận 404 vì Lan không sở hữu đơn này.
Ảnh hưởng: mã đơn là số liên tiếp, nên một khách bất kỳ có thể xem đơn hàng của mọi khách chỉ bằng cách đổi số.
Mức độ: cao. Làm được qua mạng, dễ, chỉ cần một tài khoản thường.
Gợi ý sửa: kiểm tra chủ sở hữu ở máy chủ cho cả GET, PUT, DELETE. Nhờ soát các API có mã trên đường dẫn.
```
:::
### Tự làm
:::quiz
Lỗi nào nghiêm trọng nhất?
+ Đăng nhập thành quản trị mà không cần mật khẩu, từ Internet :: Đúng. Qua mạng, dễ làm, không cần quyền, mất toàn bộ.
- Header `X-Powered-By` lộ phiên bản Express :: Giúp kẻ tấn công một chút, thường xếp mức thấp.
- Trang nội bộ hiện thông báo lỗi có đường dẫn tệp :: Lộ thông tin, thường mức thấp đến trung bình.
:::
:::quiz
Lập trình viên báo đã sửa IDOR ở `GET /api/orders/{id}`. Bạn kiểm lại thế nào cho đủ?
+ Làm lại bước cũ, thử thêm DELETE và các API có mã khác, kiểm chủ đơn vẫn xem được, rồi thêm test tự động :: Đúng. Sửa một chỗ thường để sót chỗ bên cạnh, hoặc chặn nhầm cả chủ đơn.
- Làm lại đúng bước cũ, thấy 404 thì đóng :: Bỏ sót các biến thể và khả năng chặn nhầm.
- Đọc mã thấy ổn thì đóng :: Vẫn cần chạy thử thật.
:::
:::quiz
Ảnh chụp trong báo cáo lỗi có hiện token đăng nhập còn hiệu lực và số điện thoại của khách. Nên làm gì?
+ Che token và dữ liệu cá nhân, thu hồi token đó, chỉ giữ phần cần để chứng minh :: Đúng. Hệ thống quản lý lỗi thường có rất nhiều người xem được.
- Để nguyên cho lập trình viên dễ sửa :: Báo cáo của bạn trở thành một chỗ lộ dữ liệu mới.
- Bỏ hết ảnh :: Mất bằng chứng. Che là đủ.
:::
## 7A.9 Kiểm tra bảo mật nền tảng @kiemtra | Đạt 80% để mở phần chuyên sâu | 35
### Tự làm
:::quiz
Thứ gì cho phép bạn kiểm thử bảo mật một hệ thống?
+ Văn bản đồng ý của chủ hệ thống, có phạm vi và thời gian :: Đúng. Không có thì không làm.
- Hệ thống đó công khai trên Internet :: Công khai để dùng, không phải để tấn công.
- Bạn có ý tốt :: Pháp luật nhìn vào hành vi.
:::
:::apitest
Viết test cho token: sau khi đăng xuất (`POST /api/logout` kèm token), dùng lại token đó gọi `/api/me` phải nhận 401.
start:
```
import { test, expect } from '@playwright/test';

```
hint: Đăng nhập, gọi /api/me (200), đăng xuất (204), gọi lại /api/me (401)
bug: no_expire
sol:
```
import { test, expect } from '@playwright/test';

test('token hết hiệu lực sau đăng xuất', async ({ request }) => {
  const dn = await request.post('/api/login', { data: { email: 'lan@shoplab.test', password: 'matkhau1' } });
  const headers = { Authorization: `Bearer ${(await dn.json()).token}` };
  expect((await request.get('/api/me', { headers })).status()).toBe(200);
  expect((await request.post('/api/logout', { headers })).status()).toBe(204);
  expect((await request.get('/api/me', { headers })).status()).toBe(401);
});
```
:::
:::apitest
Viết test phân quyền cho đơn số 3 (của Nam): chưa đăng nhập nhận 401, Lan nhận 404, Nam (`matkhau2`) nhận 200.
start:
```
import { test, expect } from '@playwright/test';

```
hint: Nam phải xem được: test chặn nhầm cũng là lỗi
bug: idor
sol:
```
import { test, expect } from '@playwright/test';

test('chỉ chủ đơn xem được', async ({ request }) => {
  const dangNhap = async (email, password) => {
    const res = await request.post('/api/login', { data: { email, password } });
    return { Authorization: `Bearer ${(await res.json()).token}` };
  };
  expect((await request.get('/api/orders/3')).status()).toBe(401);
  const lan = await dangNhap('lan@shoplab.test', 'matkhau1');
  expect((await request.get('/api/orders/3', { headers: lan })).status()).toBe(404);
  const nam = await dangNhap('nam@shoplab.test', 'matkhau2');
  expect((await request.get('/api/orders/3', { headers: nam })).status()).toBe(200);
});
```
:::
:::api
Bản này có một lỗi trong nhóm bạn đã học. Tìm cách đăng nhập thành **quản trị** (`admin@shoplab.test`) mà không biết mật khẩu.
flags: sqli
hint: Thử dấu nháy đơn trước để xác nhận dấu hiệu
goal: Đăng nhập được với vai trò admin mà không dùng mật khẩu thật :: r.status === 200 && r.body.user?.role === 'admin' && q.body.password !== 'admin123'
start:
```
POST /api/login

{"email": "admin@shoplab.test", "password": "x"}
```
sol:
```
POST /api/login

{"email": "admin@shoplab.test' --", "password": "x"}
```
:::
:::quiz
Cách sửa đúng gốc cho SQL injection?
+ Dùng truy vấn có tham số cho mọi dữ liệu từ ngoài :: Đúng. Riêng tên cột, tên bảng thì so với danh sách cho phép.
- Cấm người dùng nhập dấu nháy :: Chặn nhầm khách tên O'Connor và vẫn còn cách lách.
- Ẩn thông báo lỗi :: Lỗ hổng còn nguyên.
:::
:::quiz
Đánh giá sản phẩm hiện `<b>tốt</b>` thành chữ tốt in đậm. Đây là gì?
+ Dấu hiệu XSS lưu lại: nội dung người dùng được hiểu là HTML :: Đúng. Nếu thẻ b chạy thì thẻ có mã cũng có khả năng chạy.
- Tính năng định dạng chữ :: Chỉ đúng nếu yêu cầu có ghi và có bộ lọc thẻ cho phép. Phải hỏi lại.
- Lỗi phông chữ :: Phông chữ không tự đổi thẻ HTML.
:::
:::quiz
Chọn hai việc máy quét tự động KHÔNG làm thay bạn được.
+ Kiểm tra khách A có xem được đơn của khách B :: Đúng. Máy không biết ai sở hữu gì.
+ Kiểm tra mã giảm giá không dùng được hai lần :: Đúng. Đây là luật nghiệp vụ.
- Phát hiện thiếu header bảo mật :: Máy quét làm rất tốt.
- Tìm thư viện có lỗ hổng đã biết :: npm audit và Dependabot làm việc này.
:::
