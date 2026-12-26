# 7B | Bảo mật chuyên sâu | Hiểu sâu hơn để kiểm thử phân quyền, token và cấu hình ở mức chuyên trách
## 7B.1 Lập mô hình mối đe dọa | Dùng STRIDE để tìm chỗ cần test trước khi code xong | 20
Ở 7A bạn phản ứng với lỗi. Ở đây bạn **đoán trước** lỗi từ bản thiết kế, bằng một khung có tên STRIDE.

| Chữ | Mối đe dọa | Câu hỏi test |
|---|---|---|
| S – Spoofing | Giả danh người khác | Token của người này có dùng cho người kia được không? |
| T – Tampering | Sửa dữ liệu trái phép | Sửa giá, sửa vai trò trong yêu cầu được không? |
| R – Repudiation | Chối bỏ hành vi | Có nhật ký đủ để biết ai làm gì không? |
| I – Information disclosure | Lộ thông tin | Phản hồi, lỗi, header lộ gì thừa? |
| D – Denial of service | Làm ngừng dịch vụ | Một người gửi dồn dập có làm sập không? |
| E – Elevation of privilege | Vượt quyền | Khách có thành quản trị được không? |

#### Cách làm nhanh với một luồng
Vẽ luồng "đặt hàng": trình duyệt → API → cơ sở dữ liệu. Ở mỗi mũi tên và mỗi kho, hỏi sáu câu STRIDE. Mỗi câu "có thể" là một ca kiểm thử.

> Mô hình mối đe dọa không cần đẹp. Một bảng trong tài liệu, cập nhật khi tính năng đổi, đã hơn hẳn không có gì.

#### Xếp ưu tiên bằng DREAD rút gọn
Với mỗi mối đe dọa, chấm nhanh: thiệt hại tới đâu, dễ làm không, ảnh hưởng bao nhiêu người. Dồn sức vào nhóm điểm cao, thay vì test đều tay mọi thứ.
### Làm cùng
:::quiz
Luồng "khách đổi mật khẩu". Câu hỏi nào thuộc nhóm E (vượt quyền)?
+ Khách có đổi được mật khẩu của tài khoản khác không? :: Đúng. Đổi mật khẩu người khác là chiếm tài khoản, một dạng vượt quyền.
- Form có hiện lỗi khi để trống không? :: Đây là kiểm thử chức năng.
- Trang tải nhanh không? :: Đây là hiệu năng.
:::
### Tự làm
:::quiz
Tính năng mới: quản trị xuất toàn bộ khách hàng ra Excel. Mối đe dọa STRIDE nào đáng lo nhất?
+ Information disclosure và Elevation of privilege: ai gọi được API xuất này, dữ liệu gồm những gì :: Đúng. Một API xuất toàn bộ là mục tiêu béo bở, phải chặn quyền chặt.
- Denial of service là lo duy nhất :: Có thể chậm, nhưng lộ toàn bộ khách hàng nguy hiểm hơn.
- Không có mối đe dọa nào :: API xuất dữ liệu luôn cần soát kỹ quyền.
:::
:::write
Lập bảng mối đe dọa ngắn cho tính năng "khách tải hóa đơn PDF tại /api/hoa-don/{id}". Nêu ít nhất 4 dòng, mỗi dòng gồm chữ STRIDE và một ca kiểm thử.
hint: Nghĩ theo từng chữ: S, T, I, E dễ có ca nhất ở đây
check: Có yếu tố vượt quyền hoặc xem của người khác :: /vượt quyền|người khác|E |elevation|của khách khác|idor/i.test(t)
check: Có yếu tố lộ thông tin :: /lộ|information|I |thông tin|rò/i.test(t)
check: Có ít nhất 4 dòng :: t.split('\n').filter(l => l.trim().length > 10).length >= 4
check: Mỗi dòng gắn với một ca kiểm thử :: (t.match(/test|kiểm tra|thử|gọi|đổi|xem/gi) || []).length >= 3
sol:
```
S (giả danh): dùng token của khách A gọi hóa đơn của khách B, phải bị từ chối.
T (sửa dữ liệu): đổi id trên đường dẫn sang đơn người khác, phải 404.
I (lộ thông tin): PDF có lộ thừa số thẻ, địa chỉ đầy đủ không; lỗi có lộ đường dẫn tệp không.
E (vượt quyền): khách thường gọi được endpoint xuất hàng loạt hóa đơn không.
D (ngừng dịch vụ): xin 1000 hóa đơn liên tiếp có làm chậm hệ thống không.
```
:::
## 7B.2 Mổ xẻ JWT | Kiểm tra chữ ký, thuật toán và hạn của token | 30
Ở 7A bạn biết JWT đọc được. Ở đây bạn kiểm ba chỗ mà máy chủ hay làm sai khi **xác minh** token.

Nhắc lại cấu trúc: `header.payload.chữ_ký`, nối bằng dấu chấm. Header ghi thuật toán ký, ví dụ `{"alg":"HS256"}`. Chữ ký được tính từ header, payload và một khóa bí mật chỉ máy chủ biết.

#### Lỗi 1: chấp nhận `alg: none`
Nếu máy chủ tin phần header, đổi thuật toán thành `none` và bỏ chữ ký đi là token vẫn qua. Bản lỗi dưới đây mắc đúng điều này:

```api run flags=jwt_none
POST /api/login

{"email": "lan@shoplab.test", "password": "matkhau1"}
```

Có token rồi, bạn sửa phần giữa để đổi `role` thành `admin`, đổi header sang `none`, bỏ chữ ký. Trong bài luyện, sau khi đăng nhập bạn có sẵn biến `{{forged}}` là token đã bị sửa như vậy, để thử xem máy chủ có từ chối không.

#### Lỗi 2: khóa ký yếu
Khóa như `secret`, `123456`, tên công ty có thể bị dò ra ngoài đời. Có khóa là tự ký được token bất kỳ. Cách chặn: khóa dài, ngẫu nhiên, giữ trong kho bí mật.

#### Lỗi 3: không kiểm hạn
Trường `exp` là thời điểm hết hạn. Máy chủ quên so `exp` với hiện tại thì token sống mãi.

> QA không cần tự bẻ khóa. Cần biết **ba câu hỏi**: máy chủ có nhận `alg: none` không, khóa có yếu không, có kiểm `exp` không. Mỗi câu là một test hồi quy.

#### Cờ cookie, nhắc lại cho kỹ
Khi token để trong cookie: `HttpOnly` chặn JavaScript đọc, `Secure` bắt HTTPS, `SameSite` chống gửi chéo trang. Thiếu `HttpOnly` thì một lỗi XSS nhỏ cũng đủ để lấy phiên.
### Làm cùng
:::api
Bản này chấp nhận token không chữ ký. Đăng nhập làm Lan (khách thường), rồi sửa token để vào được trang quản trị.
flags: jwt_none,admin_open
hint: Đăng nhập để lấy token của Lan
hint: Sau khi đăng nhập, máy tự tạo sẵn biến {{forged}}: một token alg none, role admin
hint: Gọi `GET /api/admin/users` với header `Authorization: Bearer {{forged}}`
start:
```
POST /api/login

{"email": "lan@shoplab.test", "password": "matkhau1"}
```
goal: Đăng nhập lấy được token của Lan (vai trò customer) :: r.status === 200 && r.body.user?.role === 'customer'
goal: Vào được trang quản trị bằng token đã sửa :: /admin\/users$/.test(q.path) && r.status === 200 && /Bearer .+\.$/.test(q.headers.Authorization || '')
sol:
```
POST /api/login

{"email": "lan@shoplab.test", "password": "matkhau1"}
---
GET /api/admin/users
Authorization: Bearer {{forged}}
```
why: Biến {{forged}} là token alg none, role admin, được tạo sẵn sau khi đăng nhập. Đây chính là thứ máy chủ đúng phải từ chối.
:::
### Tự làm
:::apitest
Viết test hồi quy: token có `alg: none` phải bị từ chối. Bài này cho bạn hàm `taoToken({ role, alg })` để tạo token thử.
hint: `const gia = taoToken({ sub: 2, role: 'admin', alg: 'none' });`
hint: Gọi /api/admin/users với token đó, mong đợi 401
start:
```
import { test, expect } from '@playwright/test';

test('từ chối token không chữ ký', async ({ request, taoToken }) => {
  const gia = taoToken({ sub: 2, role: 'admin', alg: 'none' });

});
```
bug: jwt_none
sol:
```
import { test, expect } from '@playwright/test';

test('từ chối token không chữ ký', async ({ request, taoToken }) => {
  const gia = taoToken({ sub: 2, role: 'admin', alg: 'none' });
  const res = await request.get('/api/admin/users', { headers: { Authorization: `Bearer ${gia}` } });
  expect(res.status()).toBe(401);
});
```
:::
:::apitest
Viết test: token đã hết hạn (`exp` ở quá khứ) phải bị từ chối khi gọi `/api/me`.
hint: `taoToken({ sub: 2, role: 'customer', exp: 1000 })` tạo token hết hạn từ lâu
start:
```
import { test, expect } from '@playwright/test';

```
bug: jwt_exp
sol:
```
import { test, expect } from '@playwright/test';

test('từ chối token hết hạn', async ({ request, taoToken }) => {
  const hetHan = taoToken({ sub: 2, role: 'customer', exp: 1000 });
  const res = await request.get('/api/me', { headers: { Authorization: `Bearer ${hetHan}` } });
  expect(res.status()).toBe(401);
});
```
:::
:::quiz
Token để trong cookie nhưng thiếu cờ `HttpOnly`. Vì sao đáng lo?
+ Một lỗi XSS nhỏ cũng đọc được cookie và lấy được phiên đăng nhập :: Đúng. HttpOnly khiến JavaScript không chạm được cookie, giảm hẳn thiệt hại khi có XSS.
- Cookie sẽ không gửi được :: Vẫn gửi bình thường, chỉ là JavaScript đọc được.
- Trình duyệt sẽ chặn cookie :: Trình duyệt vẫn nhận.
:::
## 7B.3 Vượt quyền tinh vi và gán thừa trường | Kiểm bảng phân quyền đầy đủ và lỗi mass assignment | 25
7A kiểm xem của người ngang hàng. Ở đây là hai kiểu khó thấy hơn.

#### Mass assignment: gửi thừa trường để tự nâng quyền
Form sửa hồ sơ chỉ cho đổi tên và thành phố. Nhưng nếu máy chủ lấy **nguyên** phần thân yêu cầu để cập nhật, bạn thêm `"role":"admin"` là tự lên quản trị:

```api run flags=mass_assign
POST /api/login

{"email": "lan@shoplab.test", "password": "matkhau1"}
```

Cách chặn: máy chủ chỉ nhận đúng danh sách trường cho phép, bỏ qua mọi trường lạ.

#### Bảng phân quyền đầy đủ
Lỗi hay nằm ở ô bị bỏ quên. Hãy kẻ bảng mọi vai trò nhân mọi hành động, và đi hết từng ô, gồm cả PUT, PATCH, DELETE chứ không chỉ GET.

| Hành động | Khách | Nhân viên | Quản trị |
|---|---|---|---|
| Xem đơn của mình | Được | Được | Được |
| Xem đơn người khác | Chặn | Tùy quy định | Được |
| Đổi vai trò người khác | Chặn | Chặn | Được |
| Đổi vai trò của chính mình | Chặn | Chặn | Tùy |

> Vai trò "nhân viên" hay bị bỏ quên: không phải khách, cũng không phải quản trị. Nhiều lỗ hổng nằm đúng ở vùng giữa này.

#### Thứ tự kiểm tra ở máy chủ
Đúng phải là: xác thực token, rồi mới xét quyền với đúng đối tượng. Thiếu bước hai là IDOR. Xét quyền theo vai trò mà quên gắn với đối tượng cụ thể cũng là lỗ hổng.
### Làm cùng
:::api
Chứng minh lỗi mass assignment: Lan tự nâng mình thành `admin` qua `/api/me`.
flags: mass_assign
hint: Đăng nhập Lan
hint: Gửi `PUT /api/me` với body có thêm `"role": "admin"`
hint: Gọi `GET /api/me` để xác nhận vai trò đã đổi
start:
```
POST /api/login

{"email": "lan@shoplab.test", "password": "matkhau1"}
```
goal: Nâng được vai trò của mình lên admin :: /me$/.test(q.path) && (q.method === 'PUT' || q.method === 'PATCH') && r.status === 200 && r.body.role === 'admin'
sol:
```
POST /api/login

{"email": "lan@shoplab.test", "password": "matkhau1"}
---
PUT /api/me
Authorization: Bearer {{token}}

{"name": "Lan", "role": "admin"}
```
why: Báo cáo cần đúng hai bước này. Gợi ý sửa: chỉ nhận name và city, bỏ mọi trường khác.
:::
### Tự làm
:::apitest
Viết test: gửi `PUT /api/me` kèm `role: admin` thì tên có thể đổi, nhưng vai trò phải vẫn là `customer`.
hint: Sau khi PUT, gọi GET /api/me và kiểm `role`
start:
```
import { test, expect } from '@playwright/test';

```
bug: mass_assign
sol:
```
import { test, expect } from '@playwright/test';

test('không tự nâng vai trò qua /me', async ({ request }) => {
  const dn = await request.post('/api/login', { data: { email: 'lan@shoplab.test', password: 'matkhau1' } });
  const headers = { Authorization: `Bearer ${(await dn.json()).token}` };
  await request.put('/api/me', { headers, data: { name: 'Lan Mới', role: 'admin' } });
  const me = await (await request.get('/api/me', { headers })).json();
  expect(me.name).toBe('Lan Mới');
  expect(me.role).toBe('customer');
});
```
why: Kiểm cả hai: trường hợp lệ vẫn đổi được, trường cấm thì không. Chỉ kiểm một vế dễ bỏ sót.
:::
:::apitest
Viết test ma trận phân quyền cho `DELETE /api/orders/{id}` trên đơn số 1 (của Lan, đang chờ): chưa đăng nhập 401, Nam (không sở hữu) 404, Lan (chủ đơn) 204.
hint: Nam phải bị chặn, Lan phải hủy được: thiếu vế nào cũng chưa đủ
start:
```
import { test, expect } from '@playwright/test';

```
bug: idor_delete
sol:
```
import { test, expect } from '@playwright/test';

async function dangNhap(request, email, password) {
  const res = await request.post('/api/login', { data: { email, password } });
  return { Authorization: `Bearer ${(await res.json()).token}` };
}

test('chỉ chủ đơn mới hủy được', async ({ request }) => {
  expect((await request.delete('/api/orders/1')).status()).toBe(401);
  const nam = await dangNhap(request, 'nam@shoplab.test', 'matkhau2');
  expect((await request.delete('/api/orders/1', { headers: nam })).status()).toBe(404);
  const lan = await dangNhap(request, 'lan@shoplab.test', 'matkhau1');
  expect((await request.delete('/api/orders/1', { headers: lan })).status()).toBe(204);
});
```
:::
## 7B.4 SQL injection nâng cao | Hiểu kiểu mù và kiểu gộp cột để kiểm thử sâu hơn | 25
7A nhận ra dấu hiệu. Ở đây hiểu vì sao lỗi này nguy hiểm tới mức lộ cả bảng, để viết test và báo cáo thuyết phục.

#### Kiểu gộp cột (UNION)
`UNION` nối kết quả của hai câu SELECT. Nếu ô tìm kiếm ghép thẳng vào SQL, kẻ tấn công nối thêm một truy vấn lấy dữ liệu từ bảng khác, miễn là số cột khớp. Trên bản lỗi, một chuỗi khéo léo trong ô `q` có thể kéo email người dùng ra lẫn vào danh sách sản phẩm.

```api run flags=sqli
GET /api/products?q=' UNION SELECT id, email, 0, 0, role FROM users --
```

Kết quả trả về lẫn dữ liệu bảng `users` vào chỗ đáng lẽ chỉ có sản phẩm. Đó là bằng chứng lộ dữ liệu, không cần làm gì thêm.

#### Kiểu mù (blind)
Khi phản hồi không hiện dữ liệu, kẻ tấn công vẫn hỏi được từng câu đúng/sai: "ký tự đầu của mật khẩu quản trị có phải là a không?". Trang trả lời khác đi một chút, hoặc **lâu hơn** khi đúng. Ghép nhiều câu lại là rút được dữ liệu, chậm mà chắc.

> Bạn không cần tự viết chuỗi khai thác blind. Cần biết nó **tồn tại**, để không kết luận "không thấy dữ liệu lộ ra nên an toàn".

#### Vì sao chỉ truy vấn tham số mới chặn tận gốc
Lọc từ khóa như `UNION`, `--` luôn bị lách: viết hoa thường xen kẽ, mã hóa, chèn ghi chú. Chỉ cách **tách lệnh khỏi dữ liệu** mới chặn triệt để. QA thấy đội "chặn bằng danh sách từ cấm" thì nên cảnh báo.

#### ORM không miễn nhiễm
Thư viện truy vấn an toàn cho phần lớn trường hợp, nhưng hàm `raw()`, hay chỗ chèn tên cột để sắp xếp, vẫn dính. Hãy soát riêng những chỗ đó.
### Làm cùng
:::api
Dùng UNION để lấy email và vai trò của người dùng qua ô tìm kiếm.
flags: sqli
hint: Bản lỗi chạy: `SELECT id, name, price, stock, category FROM products WHERE name LIKE '%...%'`, năm cột
hint: Nối thêm: `' UNION SELECT id, email, 0, 0, role FROM users --`
start:
```
GET /api/products?q=chuột
```
goal: Kéo được email người dùng ra trong danh sách sản phẩm :: r.status === 200 && JSON.stringify(r.body).includes('@shoplab.test')
sol:
```
GET /api/products?q=' UNION SELECT id, email, 0, 0, role FROM users --
```
why: Trong báo cáo: một yêu cầu GET kéo ra email toàn bộ người dùng, mức nghiêm trọng. Không cần lấy thêm.
:::
### Tự làm
:::apitest
Viết test hồi quy: tìm kiếm với chuỗi `' UNION SELECT ...` không được trả về bất kỳ email nào; kết quả chỉ gồm sản phẩm.
hint: Đọc json, kiểm không có chuỗi `@` trong kết quả, hoặc mọi phần tử đều có trường price
start:
```
import { test, expect } from '@playwright/test';

```
bug: sqli
sol:
```
import { test, expect } from '@playwright/test';

test('UNION không kéo được dữ liệu bảng khác', async ({ request }) => {
  const res = await request.get("/api/products", { params: { q: "' UNION SELECT id, email, 0, 0, role FROM users --" } });
  expect(res.status()).toBe(200);
  const { items } = await res.json();
  expect(JSON.stringify(items)).not.toContain('@');
});
```
:::
:::quiz
Phản hồi không hiện dữ liệu nào, nhưng khi thêm điều kiện đúng thì trang trả lời chậm hơn hẳn. Đây là gì?
+ Dấu hiệu SQL injection kiểu mù theo thời gian :: Đúng. Vẫn rút được dữ liệu dù không thấy nó hiện ra. Phải báo như lỗi thật.
- Mạng chậm ngẫu nhiên :: Chậm có quy luật theo điều kiện đúng/sai thì không phải ngẫu nhiên.
- Máy chủ quá tải :: Không giải thích được vì sao chỉ chậm khi điều kiện đúng.
:::
:::quiz
Đội nói "đã chặn SQL injection bằng cách cấm từ khóa UNION và SELECT". Nhận xét?
+ Không đủ: lọc từ khóa luôn có cách lách, phải dùng truy vấn tham số :: Đúng. Viết xen hoa thường, mã hóa, hoặc chèn ghi chú là qua được bộ lọc.
- Ổn rồi, vậy là an toàn :: Cách chặn này đã thất bại nhiều lần trong thực tế.
- Chỉ cần cấm thêm dấu nháy :: Chặn nhầm người dùng hợp lệ mà vẫn lách được.
:::
## 7B.5 XSS, CSP, CSRF và CORS | Kiểm các lớp phòng thủ của trình duyệt | 25
#### CSP: lưới an toàn cho XSS
Content-Security-Policy nói cho trình duyệt biết được chạy mã từ đâu. Một CSP tốt khiến mã chèn vào khó chạy, kể cả khi lọt qua khâu hiển thị. Kiểm: có header CSP không, có lỏng tới mức `unsafe-inline` không.

#### CSRF: trang lạ sai khiến trình duyệt của bạn
Bạn đang đăng nhập ShopLab. Bạn mở một trang lạ. Trang đó âm thầm bảo trình duyệt gửi yêu cầu đổi email tới ShopLab, kèm theo cookie của bạn. Nếu máy chủ chỉ dựa vào cookie, yêu cầu được thực hiện.

```api run flags=csrf
POST /api/me/email
Cookie: session=2
Content-Type: application/json

{"email": "ke-xau@evil.test"}
```

Trên bản lỗi, không cần mã chống giả mạo vẫn đổi được email. Cách chặn: cookie `SameSite`, và một mã chống giả mạo (CSRF token) mà trang lạ không đoán được.

#### CORS không phải phân quyền
CORS quyết định **trang web nào** đọc được phản hồi qua trình duyệt. Lỗi thường gặp: phản chiếu lại mọi `Origin` kèm `Allow-Credentials: true`, khiến trang lạ đọc được dữ liệu của người đang đăng nhập. Nhớ: CORS chỉ ràng buộc trình duyệt, không chặn Postman hay script.

> Ba thứ này bổ sung cho nhau, không thay nhau. CSP giảm hại XSS, SameSite và CSRF token chặn CSRF, cấu hình CORS đúng chặn đọc chéo. Thiếu cái nào cũng hở một hướng.
### Làm cùng
:::api
Chứng minh lỗi CSRF: đổi được email của tài khoản khác chỉ bằng cookie, không cần mã chống giả mạo.
flags: csrf
hint: Gửi thẳng `POST /api/me/email` với header `Cookie: session=2`
hint: Không thêm header x-csrf-token
start:
```
POST /api/me/email
Content-Type: application/json

{"email": "doi-trom@evil.test"}
```
goal: Đổi được email mà không có mã chống giả mạo :: /me\/email$/.test(q.path) && r.status === 200 && !/x-csrf/i.test(JSON.stringify(q.headers))
sol:
```
POST /api/me/email
Cookie: session=2
Content-Type: application/json

{"email": "doi-trom@evil.test"}
```
why: Báo cáo nên nêu kịch bản: nạn nhân đang đăng nhập, mở trang bẫy, email bị đổi để chiếm tài khoản qua chức năng quên mật khẩu.
:::
### Tự làm
:::apitest
Viết test: `POST /api/me/email` khi thiếu mã chống giả mạo `x-csrf-token` phải bị từ chối 403.
hint: Gửi chỉ với header Cookie, không có x-csrf-token
start:
```
import { test, expect } from '@playwright/test';

```
bug: csrf
sol:
```
import { test, expect } from '@playwright/test';

test('đổi email cần mã chống giả mạo', async ({ request }) => {
  const res = await request.post('/api/me/email', {
    headers: { Cookie: 'session=2', Origin: 'https://evil.test' },
    data: { email: 'doi-trom@evil.test' },
  });
  expect(res.status()).toBe(403);
});
```
:::
:::quiz
API phản chiếu mọi `Origin` kèm `Access-Control-Allow-Credentials: true`. Script chạy từ máy bạn không thấy khác biệt gì. Vì sao vẫn là lỗi?
+ CORS chỉ ràng buộc trình duyệt; qua trình duyệt của nạn nhân, trang lạ đọc được dữ liệu của họ :: Đúng. Script của bạn không bị CORS ràng buộc nên không thấy, nhưng người dùng thật thì bị.
- Không phải lỗi vì script vẫn chạy :: Script không phải đối tượng CORS bảo vệ.
- Lỗi của trình duyệt :: Trình duyệt đang làm đúng theo header máy chủ gửi.
:::
:::quiz
CSP và lọc dữ liệu khi hiển thị, nên có cái nào?
+ Cả hai: lọc khi hiển thị là chính, CSP là lưới đỡ khi lọt :: Đúng. Phòng thủ nhiều lớp.
- Chỉ CSP là đủ :: CSP giảm hại chứ không thay việc xử lý dữ liệu đúng.
- Chỉ lọc hiển thị là đủ :: Đúng phần lớn, nhưng CSP cứu bạn khi có một chỗ quên lọc.
:::
## 7B.6 SSRF và đầu vào phía máy chủ | Kiểm khi máy chủ tự đi lấy tài nguyên theo yêu cầu người dùng | 20
Nhiều tính năng khiến **máy chủ** tự gửi yêu cầu: lấy ảnh từ một địa chỉ, gọi webhook, tạo PDF từ trang. Nếu địa chỉ do người dùng đưa mà không kiểm, kẻ tấn công bắt máy chủ gọi vào mạng nội bộ. Đó là SSRF.

Nguy hiểm vì máy chủ thường được tin trong mạng nội bộ: nó gọi được những địa chỉ mà người ngoài không gọi tới, như trang quản trị nội bộ hay dịch vụ metadata của máy chủ đám mây chứa khóa truy cập.

```api run flags=ssrf
POST /api/import-image
Content-Type: application/json
Authorization: Bearer {{token}}

{"url": "http://169.254.169.254/latest/meta-data/iam/security-credentials/"}
```

Trên bản lỗi, máy chủ ngoan ngoãn đi lấy nội dung từ địa chỉ nội bộ đó. Trên bản đúng, chỉ các địa chỉ trong danh sách cho phép mới được gọi.

#### Bộ địa chỉ thử cho một ô nhập URL
| Địa chỉ | Nhắm tới |
|---|---|
| `http://169.254.169.254/...` | Dịch vụ metadata của máy chủ đám mây |
| `http://localhost:9000/...` | Dịch vụ nội bộ trên chính máy chủ |
| `http://192.168.0.1/` | Thiết bị trong mạng nội bộ |
| `file:///etc/passwd` | Đọc tệp cục bộ, nếu nhận giao thức file |

> Cách chặn đúng: danh sách địa chỉ cho phép, chỉ cho `https`, chặn dải địa chỉ nội bộ. Chặn bằng danh sách cấm thường bị lách qua cách viết địa chỉ lắt léo hoặc chuyển hướng.
### Làm cùng
:::api
Chứng minh SSRF: bắt máy chủ đi lấy nội dung từ một địa chỉ nội bộ.
flags: ssrf
hint: Đăng nhập trước để có token
hint: `POST /api/import-image` với url trỏ vào `http://169.254.169.254/...` hoặc `http://localhost:9000/`
start:
```
POST /api/login

{"email": "lan@shoplab.test", "password": "matkhau1"}
```
goal: Máy chủ lấy nội dung từ một địa chỉ nội bộ :: /import-image$/.test(q.path) && r.status === 200 && /169\.254|localhost|127\.0\.0\.1/.test(JSON.stringify(q.body)) && /fetched/.test(JSON.stringify(r.body))
sol:
```
POST /api/login

{"email": "lan@shoplab.test", "password": "matkhau1"}
---
POST /api/import-image
Authorization: Bearer {{token}}

{"url": "http://169.254.169.254/latest/meta-data/iam/security-credentials/"}
```
why: Báo cáo: máy chủ gọi được dịch vụ metadata nội bộ, nguy cơ lộ khóa truy cập đám mây. Mức nghiêm trọng.
:::
### Tự làm
:::apitest
Viết test: `POST /api/import-image` với địa chỉ nội bộ `http://127.0.0.1:9000/` phải bị từ chối 400; còn địa chỉ hợp lệ `https://img.shoplab.test/a.jpg` thì được chấp nhận 200.
hint: Hai lần gọi, hai mong đợi khác nhau
start:
```
import { test, expect } from '@playwright/test';

```
bug: ssrf
sol:
```
import { test, expect } from '@playwright/test';

test('chỉ nhận ảnh từ miền cho phép', async ({ request }) => {
  const dn = await request.post('/api/login', { data: { email: 'lan@shoplab.test', password: 'matkhau1' } });
  const headers = { Authorization: `Bearer ${(await dn.json()).token}` };
  const noiBo = await request.post('/api/import-image', { headers, data: { url: 'http://127.0.0.1:9000/' } });
  expect(noiBo.status()).toBe(400);
  const hopLe = await request.post('/api/import-image', { headers, data: { url: 'https://img.shoplab.test/a.jpg' } });
  expect(hopLe.status()).toBe(200);
});
```
:::
:::quiz
Đội chặn SSRF bằng cách cấm chuỗi `169.254.169.254`. Đủ chưa?
+ Chưa: còn localhost, dải nội bộ khác, và cách viết địa chỉ lắt léo hoặc chuyển hướng :: Đúng. Phải dùng danh sách cho phép, chặn theo dải địa chỉ sau khi phân giải tên miền.
- Đủ rồi :: Danh sách cấm cho SSRF rất dễ lách.
- Chỉ cần thêm HTTPS :: HTTPS không ngăn trỏ vào địa chỉ nội bộ.
:::
## 7B.7 Đọc mã và lỗi tranh chấp | Soát mã tìm lỗ hổng và kiểm lỗi khi gửi đồng thời | 25
#### Đọc mã tìm lỗ hổng
QA biết đọc mã phát hiện lỗi sớm hơn hẳn. Những chỗ cần dừng lại:

| Thấy gì | Nghi ngờ |
|---|---|
| Ghép chuỗi vào câu SQL | Injection |
| `innerHTML`, `dangerouslySetInnerHTML`, `v-html` | XSS |
| So sánh mật khẩu bằng `==` hoặc so chuỗi thường | Lộ qua thời gian, xử lý băm sai |
| Lấy nguyên `req.body` để cập nhật | Mass assignment |
| Kiểm quyền thiếu so với chủ sở hữu | IDOR |
| `Math.random()` cho token hay mật khẩu | Đoán được |
| Khóa, mật khẩu viết thẳng trong mã | Lộ bí mật |

#### Lỗi tranh chấp (race condition)
Khi hai yêu cầu chạy gần như cùng lúc, cả hai cùng đọc trạng thái **cũ** trước khi có cái nào kịp ghi. Mã giảm giá dùng một lần có thể bị dùng nhiều lần nếu gửi dồn:

```api run flags=race
POST /api/login

{"email": "lan@shoplab.test", "password": "matkhau1"}
```

Gửi năm đơn cùng lúc với cùng một mã một-lần, bản lỗi chấp nhận cả năm. Cách chặn: khóa ở tầng cơ sở dữ liệu, hoặc ràng buộc duy nhất, để chỉ một yêu cầu thắng.

> Lỗi tranh chấp khó tái hiện bằng tay vì phải trúng đúng khoảnh khắc. Test tự động gửi đồng thời là cách lộ nó ra ổn định nhất.
### Làm cùng
:::spot
Đọc hàm xử lý đổi mật khẩu dưới đây. Chọn 3 dòng có vấn đề bảo mật.
lang: js
code:
```
app.post('/api/doi-mat-khau', async (req, res) => {
  const user = await db.get(`SELECT * FROM users WHERE id = ${req.body.id}`);
  if (req.body.cu == user.password) {
    const token = Math.random().toString(36).slice(2);
    await db.run('UPDATE users SET password = ?, reset_token = ? WHERE id = ?', [req.body.moi, token, user.id]);
    res.json({ ok: true, token });
  }
});
```
hint: Có một lỗi injection, một chỗ sinh giá trị đoán được, và một chỗ bỏ qua quyền sở hữu
line: 2 :: Ghép req.body.id vào SQL: injection. Phải dùng tham số.
line: 2 :: không :: dùng await đúng, không phải lỗi.
line: 3 :: Lấy id từ body nên ai cũng đổi mật khẩu người khác được; và so sánh == lỏng. Phải dùng id từ phiên đăng nhập.
line: 4 :: Math.random không đủ ngẫu nhiên cho token bảo mật. Dùng bộ sinh ngẫu nhiên mật mã.
why: Dòng 5 dùng truy vấn tham số là tốt; vấn đề nằm ở nguồn dữ liệu đưa vào nó.
:::
### Tự làm
:::apitest
Viết test lỗi tranh chấp: gửi 5 đơn **cùng lúc** dùng mã một-lần `MOTLAN`, chỉ được **một** đơn thành công. Bài này cho hàm `guiCungLuc(reqs)` trả về mảng phản hồi.
hint: Tạo mảng 5 yêu cầu giống nhau, cùng coupon MOTLAN
hint: Đếm số phản hồi 201, mong đợi đúng 1
start:
```
import { test, expect } from '@playwright/test';

test('mã một lần không dùng được nhiều lần khi gửi đồng thời', async ({ request, guiCungLuc }) => {
  const dn = await request.post('/api/login', { data: { email: 'lan@shoplab.test', password: 'matkhau1' } });
  const headers = { Authorization: `Bearer ${(await dn.json()).token}` };

});
```
bug: race
sol:
```
import { test, expect } from '@playwright/test';

test('mã một lần không dùng được nhiều lần khi gửi đồng thời', async ({ request, guiCungLuc }) => {
  const dn = await request.post('/api/login', { data: { email: 'lan@shoplab.test', password: 'matkhau1' } });
  const headers = { Authorization: `Bearer ${(await dn.json()).token}` };
  const reqs = Array(5).fill({
    method: 'POST', path: '/api/orders', headers,
    body: { items: [{ product_id: 5, qty: 1 }], coupon: 'MOTLAN' },
  });
  const res = await guiCungLuc(reqs);
  const thanhCong = res.filter(r => r.status === 201);
  expect(thanhCong).toHaveLength(1);
});
```
why: Mã MOTLAN giảm 20%, không có mức tối thiểu. Năm đơn 201 nghĩa là mã bị dùng năm lần.
:::
:::quiz
Vì sao lỗi tranh chấp khó bắt bằng test thủ công?
+ Phải gửi nhiều yêu cầu trúng đúng khoảnh khắc trước khi cái đầu kịp ghi :: Đúng. Bấm tay gần như không trúng; test gửi đồng thời mới ổn định.
- Vì nó không thật sự tồn tại :: Nó có thật và gây mất tiền, trùng chỗ, bán quá hàng.
- Vì trình duyệt chặn :: Trình duyệt không liên quan.
:::
## 7B.8 DAST, SAST và đưa vào pipeline | Dựng lớp quét tự động và biết giới hạn của nó | 20
Hai nhóm công cụ tự động bổ sung cho test bạn viết tay:

| Nhóm | Soi cái gì | Ví dụ |
|---|---|---|
| SAST | Mã nguồn, khi chưa chạy | Semgrep, CodeQL |
| DAST | Ứng dụng đang chạy | OWASP ZAP |
| SCA | Thư viện bên ngoài | npm audit, Dependabot, Trivy |
| Quét bí mật | Khóa lỡ đưa vào mã | gitleaks |

#### Đặt vào pipeline cho hợp lý
- Mỗi pull request: SAST nhanh, quét bí mật, SCA. Nhanh thì người ta mới giữ.
- Hằng đêm trên môi trường thử: DAST đầy đủ (ZAP), vì lâu.
- Chặn phát hành khi có lỗ hổng mức cao trở lên; mức thấp thì tạo phiếu việc.

#### Giới hạn, phải nói rõ với đội
Công cụ quét giỏi với lỗi có khuôn mẫu: header thiếu, thư viện cũ, vài kiểu injection. Chúng **không hiểu nghiệp vụ**: không biết đơn số 3 là của ai, không biết mã một-lần chỉ được một lần. Cộng thêm nhiều **cảnh báo giả**, cần người sàng.

> Phương trình nên nhớ: an toàn hơn = công cụ quét (bắt lỗi khuôn mẫu) + test tự viết (bắt lỗi nghiệp vụ và phân quyền) + soát mã + người có kinh nghiệm. Thiếu vế nào cũng hở.
### Làm cùng
:::yaml
Dựng job quét bảo mật: quét bí mật bằng gitleaks (cần toàn bộ lịch sử), quét thư viện bằng `npm audit` chặn từ mức high, và chạy một bước SAST với semgrep.
hint: checkout kèm `fetch-depth: 0`
hint: semgrep: `- uses: returntocorp/semgrep-action@v1` hoặc `- run: semgrep --config auto`
start:
```
name: Quét bảo mật

on: pull_request

jobs:
  quet:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
```
rule: Lấy toàn bộ lịch sử cho quét bí mật :: uses(/checkout/)?.with?.['fetch-depth'] === 0
rule: Có quét bí mật bằng gitleaks :: !!uses(/gitleaks/) || runs(/gitleaks/)
rule: Có quét thư viện chặn từ mức high :: runs(/npm audit.*--audit-level[= ]high/)
rule: Có bước SAST (semgrep hoặc codeql) :: !!uses(/semgrep|codeql/) || runs(/semgrep/)
sol:
```
name: Quét bảo mật

on: pull_request

jobs:
  quet:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0
      - uses: gitleaks/gitleaks-action@v2
      - run: npm ci
      - run: npm audit --audit-level=high
      - run: semgrep --config auto --error
```
:::
### Tự làm
:::quiz
ZAP và Semgrep đều báo sạch. Khách vẫn xem được đơn của người khác. Vì sao công cụ không bắt?
+ Đó là lỗi nghiệp vụ về quyền sở hữu, công cụ không biết đơn nào của ai :: Đúng. Phải có test phân quyền do người viết.
- Vì cấu hình công cụ sai :: Kể cả cấu hình đúng, chúng vẫn không hiểu nghiệp vụ.
- Vì chưa chạy đủ lâu :: Thời gian không giúp máy hiểu quyền sở hữu.
:::
:::quiz
`npm audit` báo một lỗ hổng mức trung bình trong thư viện chỉ dùng lúc dựng bản, pull request đang gấp. Xử lý đúng quy trình?
+ Cho qua lần này vì ngưỡng chặn là high, tạo phiếu việc nâng cấp sau :: Đúng. Có ngưỡng rõ ràng thì không tranh cãi từng lần.
- Chặn pull request ngay :: Không nhất quán với ngưỡng đã thống nhất.
- Gỡ npm audit khỏi pipeline :: Mất luôn tấm lưới cho lần sau.
:::
:::quiz
Vì sao DAST thường chạy hằng đêm chứ không ở mỗi pull request?
+ Quét động đầy đủ mất nhiều thời gian, để ở pull request sẽ làm chậm mọi người :: Đúng. Pull request giữ các bước nhanh; việc lâu để ban đêm.
- Vì ban đêm máy rẻ hơn :: Không phải lý do chính.
- Vì DAST chỉ chạy được ban đêm :: Chạy lúc nào cũng được, vấn đề là thời lượng.
:::
## 7B.9 Kiểm tra bảo mật chuyên sâu @kiemtra | Tổng hợp kỹ năng chuyên sâu | 40
### Tự làm
:::apitest
Viết test chặn ba kiểu lỗi token cùng lúc: token `alg: none` bị từ chối, token hết hạn bị từ chối, token hợp lệ của khách gọi trang quản trị nhận 403.
hint: Dùng `taoToken` cho hai ca đầu; đăng nhập thật cho ca thứ ba
start:
```
import { test, expect } from '@playwright/test';

```
bug: jwt_none
bug: jwt_exp
sol:
```
import { test, expect } from '@playwright/test';

test('xác minh token chặt', async ({ request, taoToken }) => {
  const none = taoToken({ sub: 2, role: 'admin', alg: 'none' });
  expect((await request.get('/api/admin/users', { headers: { Authorization: `Bearer ${none}` } })).status()).toBe(401);

  const hetHan = taoToken({ sub: 2, role: 'customer', exp: 1000 });
  expect((await request.get('/api/me', { headers: { Authorization: `Bearer ${hetHan}` } })).status()).toBe(401);

  const dn = await request.post('/api/login', { data: { email: 'lan@shoplab.test', password: 'matkhau1' } });
  const headers = { Authorization: `Bearer ${(await dn.json()).token}` };
  expect((await request.get('/api/admin/users', { headers })).status()).toBe(403);
});
```
:::
:::api
Bản này có lỗi gán thừa trường. Nâng Lan thành admin, rồi dùng chính quyền đó để xem danh sách toàn bộ người dùng.
flags: mass_assign
hint: PUT /api/me kèm role admin, rồi GET /api/admin/users với cùng token
goal: Nâng được vai trò lên admin :: /me$/.test(q.path) && r.status === 200 && r.body.role === 'admin'
goal: Dùng quyền đó xem được danh sách người dùng :: /admin\/users$/.test(q.path) && r.status === 200 && r.body.items?.length > 1
start:
```
POST /api/login

{"email": "lan@shoplab.test", "password": "matkhau1"}
```
sol:
```
POST /api/login

{"email": "lan@shoplab.test", "password": "matkhau1"}
---
PUT /api/me
Authorization: Bearer {{token}}

{"role": "admin"}
---
GET /api/admin/users
Authorization: Bearer {{token}}
```
:::
:::apitest
Viết test chống SSRF và kiểm luôn phản hồi không lộ thừa trường: địa chỉ nội bộ bị từ chối 400, và `/api/me` không chứa chuỗi `password`.
start:
```
import { test, expect } from '@playwright/test';

```
bug: ssrf
bug: leak_hash
sol:
```
import { test, expect } from '@playwright/test';

test('chặn địa chỉ nội bộ và không lộ mật khẩu', async ({ request }) => {
  const dn = await request.post('/api/login', { data: { email: 'lan@shoplab.test', password: 'matkhau1' } });
  const headers = { Authorization: `Bearer ${(await dn.json()).token}` };
  const ssrf = await request.post('/api/import-image', { headers, data: { url: 'http://169.254.169.254/' } });
  expect(ssrf.status()).toBe(400);
  const me = await request.get('/api/me', { headers });
  expect(JSON.stringify(await me.json())).not.toContain('password');
});
```
:::
:::spot
Chọn 3 dòng có lỗ hổng bảo mật trong đoạn xử lý đơn hàng này.
lang: js
code:
```
app.post('/api/orders', auth, async (req, res) => {
  const user = req.user;
  const order = { ...req.body, userId: user.id };
  const sql = `INSERT INTO orders (user_id, total, status) VALUES (${user.id}, ${req.body.total}, 'pending')`;
  await db.run(sql);
  res.set('Access-Control-Allow-Origin', req.headers.origin);
  res.set('Access-Control-Allow-Credentials', 'true');
  res.json(order);
});
```
hint: Một chỗ tin total do khách gửi, một chỗ ghép SQL, một chỗ CORS phản chiếu mọi nguồn
line: 4 :: Ghép req.body.total vào SQL: injection. Và tin total do khách gửi nên khách tự đặt giá.
line: 6 :: Phản chiếu mọi Origin kèm Allow-Credentials true: trang lạ đọc được dữ liệu người đăng nhập.
line: 3 :: Lấy nguyên req.body để tạo đơn: mass assignment, khách gửi thừa trường như status hay id.
why: Dòng 7 bật Allow-Credentials cộng với dòng 6 là bộ đôi CORS nguy hiểm; gốc vấn đề là dòng 6.
:::
:::quiz
Chọn hai việc chỉ con người hoặc test tự viết làm được, máy quét thì không.
+ Khẳng định khách A không xem được đơn của khách B :: Đúng. Lỗi nghiệp vụ về quyền sở hữu.
+ Khẳng định mã một-lần không dùng được hai lần khi gửi đồng thời :: Đúng. Lỗi tranh chấp theo nghiệp vụ.
- Phát hiện thiếu header Content-Security-Policy :: Máy quét làm tốt.
- Phát hiện thư viện có lỗ hổng đã biết :: SCA làm việc này.
:::
:::quiz
Viết báo cáo cho lỗi SSRF lấy được khóa đám mây. Xếp mức nào, vì sao?
+ Nghiêm trọng: lấy được khóa truy cập hạ tầng, ảnh hưởng vượt ra ngoài ứng dụng :: Đúng. Từ đó có thể chạm tới nhiều tài nguyên khác.
- Thấp: chỉ là một yêu cầu bị chuyển hướng :: Hậu quả là lộ khóa, không hề nhỏ.
- Trung bình: vì cần đăng nhập mới gọi được :: Yêu cầu đăng nhập giảm nhẹ chút ít, nhưng hậu quả vẫn ở mức cao nhất.
:::
