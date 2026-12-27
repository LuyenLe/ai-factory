# 4A | Playwright | Viết test giao diện chạy ổn định, bắt được lỗi thật
## 4A.1 Bài test giao diện đầu tiên | Mở trang, bấm nút và kiểm tra kết quả | 20
Playwright điều khiển trình duyệt thay bạn: mở trang, gõ, bấm, rồi kiểm tra điều nhìn thấy. Bấm "Chạy thử" và nhìn cửa hàng tự chuyển động.

```pw run
import { test, expect } from '@playwright/test';

test('đăng nhập thành công', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('Email').fill('lan@shoplab.test');
  await page.getByLabel('Mật khẩu').fill('matkhau1');
  await page.getByRole('button', { name: 'Đăng nhập' }).click();

  await expect(page.getByText('Lan Trần')).toBeVisible();
});
```

Mọi bài test có ba phần:
1. **Chuẩn bị**: mở đúng trang.
2. **Hành động**: gõ, bấm, chọn.
3. **Kiểm tra**: `expect` một điều người dùng nhìn thấy.

#### Cài trên máy thật
```sh
npm init playwright@latest
npx playwright test            # chạy tất cả
npx playwright test --ui       # chạy có giao diện, xem từng bước
npx playwright codegen <địa chỉ>   # bấm trên web, máy viết code giúp
```

> `codegen` giúp bạn làm quen nhanh, nhưng code nó sinh ra chỉ là bản nháp. Nó không biết bạn muốn kiểm tra điều gì, phần expect là việc của bạn.

Trong app này, test chạy bằng bản rút gọn ngay trong trang. Cú pháp giống hệt, nhưng thời gian chờ ngắn hơn và chỉ có những hàm hay dùng.
### Làm cùng
:::pw
Viết test: đăng nhập **sai mật khẩu** thì phải thấy thông báo lỗi.
hint: Mở trang: `await page.goto('/login');`
hint: Điền email đúng `lan@shoplab.test`, mật khẩu sai bất kỳ
hint: Bấm nút Đăng nhập
hint: Thông báo có vai trò alert: `await expect(page.getByRole('alert')).toContainText('không đúng');`
start:
```
import { test, expect } from '@playwright/test';

test('sai mật khẩu thì báo lỗi', async ({ page }) => {
  await page.goto('/login');

});
```
bug: login_silent
sol:
```
import { test, expect } from '@playwright/test';

test('sai mật khẩu thì báo lỗi', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('Email').fill('lan@shoplab.test');
  await page.getByLabel('Mật khẩu').fill('saibet');
  await page.getByRole('button', { name: 'Đăng nhập' }).click();
  await expect(page.getByRole('alert')).toContainText('không đúng');
});
```
wrong: Test dừng ở bước bấm nút mà không kiểm tra gì, nên lỗi "không báo gì" vẫn lọt.
```
test('sai mật khẩu thì báo lỗi', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('Email').fill('lan@shoplab.test');
  await page.getByLabel('Mật khẩu').fill('saibet');
  await page.getByRole('button', { name: 'Đăng nhập' }).click();
});
```
:::
### Tự làm
:::pw
Viết test: bấm "Thêm vào giỏ" cho một sản phẩm thì số trên giỏ hàng (có `data-testid="cart-count"`) phải thành 1. Trang chủ là `/`.
hint: Có 12 nút "Thêm vào giỏ". Lấy cái đầu tiên: `.first()`
hint: `await expect(page.getByTestId('cart-count')).toHaveText('1');`
start:
```
import { test, expect } from '@playwright/test';

```
bug: cart_count
sol:
```
import { test, expect } from '@playwright/test';

test('thêm vào giỏ thì số tăng', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Thêm vào giỏ' }).first().click();
  await expect(page.getByTestId('cart-count')).toHaveText('1');
});
```
:::
:::quiz
Test này luôn qua kể cả khi đăng nhập hỏng. Vì sao?
code:
```
test('đăng nhập', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('Email').fill('lan@shoplab.test');
  await page.getByLabel('Mật khẩu').fill('matkhau1');
  await page.getByRole('button', { name: 'Đăng nhập' }).click();
});
```
+ Không có expect nào :: Đúng. Test chỉ chứng minh các ô và nút tồn tại, không chứng minh đăng nhập được.
- Thiếu thời gian chờ :: Chờ thêm cũng không kiểm tra gì.
- Phải dùng mật khẩu sai :: Mật khẩu nào cũng vậy, test không nhìn kết quả.
:::
## 4A.2 Tìm đúng phần tử | Chọn locator bền, xử lý khi khớp nhiều phần tử | 20
Test hỏng nhiều nhất vì tìm phần tử bằng cách dễ vỡ. So sánh:

| Cách tìm | Khi nào vỡ |
|---|---|
| `page.locator('div > div:nth-child(3) > button')` | Đổi bố cục một chút |
| `page.locator('.btn-primary-2')` | Đổi tên lớp CSS |
| `page.getByRole('button', { name: 'Đặt hàng' })` | Chỉ khi nút thật sự đổi tên hoặc biến mất |

#### Thứ tự nên thử
1. `getByRole(vai trò, { name })`: nút, liên kết, tiêu đề, ô nhập.
2. `getByLabel('Email')`: ô nhập có nhãn.
3. `getByText`, `getByPlaceholder`.
4. `getByTestId('total')`: khi không có chữ ổn định. Nhờ lập trình viên gắn `data-testid`.
5. CSS hoặc XPath: đường cùng.

> Tìm bằng vai trò và nhãn còn có lợi ích phụ: nếu không tìm được, thường là trang cũng khó dùng với người khiếm thị. Bạn vừa phát hiện lỗi tiếp cận.

#### Khi khớp nhiều phần tử
Playwright không đoán mò. Có 12 nút giống nhau thì nó báo lỗi strict mode. Hãy thu hẹp phạm vi:

```pw run
test('mua đúng con chuột', async ({ page }) => {
  await page.goto('/');
  const the = page.getByTestId('product').filter({ hasText: 'Chuột không dây M2' });
  await the.getByRole('button', { name: 'Thêm vào giỏ' }).click();

  await page.getByRole('link', { name: 'Giỏ hàng' }).click();
  await expect(page.getByRole('cell', { name: 'Chuột không dây M2' })).toBeVisible();
});
```

`filter({ hasText })` giữ lại thẻ có chữ đó, rồi tìm nút **bên trong** thẻ. Đây là mẫu bạn dùng mãi.

`.first()` và `.nth(2)` chỉ dùng khi thứ tự thật sự là điều bạn muốn kiểm tra.
### Làm cùng
:::pw
Loa để bàn S3 đã hết hàng. Viết test kiểm tra nút "Thêm vào giỏ" của **đúng sản phẩm này** bị khóa.
hint: Lấy thẻ: `page.getByTestId('product').filter({ hasText: 'Loa để bàn S3' })`
hint: Nút trong thẻ: `the.getByRole('button', { name: 'Thêm vào giỏ' })`
hint: `await expect(nut).toBeDisabled();`
start:
```
import { test, expect } from '@playwright/test';

test('hàng hết thì không mua được', async ({ page }) => {
  await page.goto('/');
  const the = 
});
```
bug: btn_soldout
sol:
```
import { test, expect } from '@playwright/test';

test('hàng hết thì không mua được', async ({ page }) => {
  await page.goto('/');
  const the = page.getByTestId('product').filter({ hasText: 'Loa để bàn S3' });
  await expect(the.getByRole('button', { name: 'Thêm vào giỏ' })).toBeDisabled();
});
```
wrong: Bạn đang kiểm tra nút của sản phẩm đầu tiên, không phải của loa.
```
test('hàng hết thì không mua được', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('button', { name: 'Thêm vào giỏ' }).first()).toBeDisabled();
});
```
:::
### Tự làm
:::pw
Viết test tìm kiếm: gõ `bàn phím` vào ô "Tìm sản phẩm", bấm nút "Tìm", rồi kiểm tra chỉ còn đúng 1 sản phẩm và là `Bàn phím cơ K75`.
hint: Ô tìm kiếm: `page.getByLabel('Tìm sản phẩm')`
hint: Nút "Tìm": thêm `exact: true` nếu cần khớp chính xác
hint: `toHaveCount(1)` cho số lượng thẻ, `toContainText` cho nội dung
start:
```
import { test, expect } from '@playwright/test';

```
bug: search_case
sol:
```
import { test, expect } from '@playwright/test';

test('tìm bàn phím', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Tìm sản phẩm').fill('bàn phím');
  await page.getByRole('button', { name: 'Tìm', exact: true }).click();
  await expect(page.getByTestId('product')).toHaveCount(1);
  await expect(page.getByTestId('product')).toContainText('Bàn phím cơ K75');
});
```
:::
:::quiz
Trang có hai nút "Xóa", mỗi dòng giỏ hàng một nút. Bạn cần xóa đúng "Cáp sạc". Cách nào tốt nhất?
+ `page.getByRole('row').filter({ hasText: 'Cáp sạc' }).getByRole('button', { name: 'Xóa' })` :: Đúng. Đi từ dòng chứa tên sản phẩm, không phụ thuộc thứ tự.
- `page.getByRole('button', { name: 'Xóa' }).nth(1)` :: Đúng hôm nay, sai khi giỏ đổi thứ tự.
- `page.locator('table > tbody > tr:nth-child(2) button')` :: Gắn chặt vào vị trí và cấu trúc bảng.
:::
:::quiz
`getByRole('button', { name: 'Lưu' })` không tìm thấy, dù mắt bạn thấy "nút" Lưu trên trang. Nguyên nhân hay gặp?
+ Nó được làm bằng thẻ div có gắn sự kiện bấm, không phải nút thật :: Đúng. Nên báo lỗi tiếp cận: người dùng bàn phím và trình đọc màn hình không bấm được.
- Playwright không tìm được nút tiếng Việt :: Tiếng Việt chạy bình thường.
- Phải chờ thêm 5 giây :: Playwright đã tự chờ rồi.
:::
## 4A.3 Kiểm tra và tự chờ | Dùng expect có tự chờ thay cho chờ cứng | 20
Trang web cần thời gian tải. Người mới thường viết `waitForTimeout(3000)`. Đó là nguồn chậm và chập chờn số một.

Playwright **tự chờ** ở hai chỗ:
- Trước khi bấm hoặc gõ: chờ phần tử hiện ra và bấm được.
- Trong `await expect(locator)`: thử lại liên tục cho tới khi đúng, mặc định tối đa 5 giây.

```pw run flags=slow
test('máy chủ chậm vẫn qua', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('status')).toHaveText('Có 12 sản phẩm');
});
```

Máy chủ ở bản này trả lời chậm gần một giây, test vẫn qua, và chỉ chờ đúng bằng thời gian cần.

#### Bẫy: đọc giá trị rồi mới so
```js
// SAI: đọc ngay lập tức, chỉ một lần
expect(await page.getByRole('status').textContent()).toBe('Có 12 sản phẩm');

// ĐÚNG: thử lại tới khi đúng
await expect(page.getByRole('status')).toHaveText('Có 12 sản phẩm');
```

> Quy tắc: `await` đứng **trước expect** khi kiểm tra phần tử trên trang. Nếu `await` nằm **trong** ngoặc của expect, bạn đang mất khả năng tự chờ.

| Muốn kiểm tra | Dùng |
|---|---|
| Hiện, ẩn | `toBeVisible()`, `toBeHidden()` |
| Đúng nguyên chữ, có chứa chữ | `toHaveText()`, `toContainText()` |
| Số lượng | `toHaveCount(12)` |
| Giá trị trong ô nhập | `toHaveValue('2')` |
| Địa chỉ trang | `expect(page).toHaveURL(/orders/)` |
| Bấm được, bị khóa | `toBeEnabled()`, `toBeDisabled()` |
| Điều ngược lại | `.not.toBeVisible()` |
### Làm cùng
:::pw
Bài test dưới đây trượt vì đọc chữ quá sớm. Sửa lại cho tự chờ, rồi viết nốt phép kiểm tra: tìm một từ không có thì trang phải nhắn "Không tìm thấy sản phẩm phù hợp". Máy chủ ở bản này trả lời chậm.
hint: Dòng đầu: bỏ `textContent()`, viết `await expect(page.getByRole('status')).toHaveText('Có 12 sản phẩm');`
hint: Dòng cuối viết cùng kiểu, với lời nhắn không tìm thấy
start:
```
import { test, expect } from '@playwright/test';

test('tìm không có kết quả', async ({ page }) => {
  await page.goto('/');
  expect(await page.getByRole('status').textContent()).toBe('Có 12 sản phẩm');

  await page.getByLabel('Tìm sản phẩm').fill('không có gì');
  await page.getByRole('button', { name: 'Tìm', exact: true }).click();
  // kiểm tra lời nhắn ở đây
});
```
flags: slow
check: /waitForTimeout/ :: Đừng chờ cứng. Dùng expect có tự chờ.
bug: empty_msg :: Tìm không thấy mà không báo gì
sol:
```
import { test, expect } from '@playwright/test';

test('tìm không có kết quả', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('status')).toHaveText('Có 12 sản phẩm');
  await page.getByLabel('Tìm sản phẩm').fill('không có gì');
  await page.getByRole('button', { name: 'Tìm', exact: true }).click();
  await expect(page.getByRole('status')).toHaveText('Không tìm thấy sản phẩm phù hợp');
});
```
why: Cả hai chỗ chờ đều chỉ tốn đúng thời gian máy chủ cần, không hơn.
:::
### Tự làm
:::pw
Thêm 1 chuột không dây vào giỏ, mở giỏ hàng, đổi số lượng thành 3, rồi kiểm tra tổng cộng (`data-testid="total"`) là `1.050.000 ₫`.
hint: Ô số lượng: `page.getByLabel('Số lượng Chuột không dây M2')`
hint: `await o.fill('3');` rồi kiểm tra `toHaveText('1.050.000 ₫')`
start:
```
import { test, expect } from '@playwright/test';

```
bug: total_ui
sol:
```
import { test, expect } from '@playwright/test';

test('đổi số lượng thì tổng đổi theo', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('product').filter({ hasText: 'Chuột không dây M2' })
    .getByRole('button', { name: 'Thêm vào giỏ' }).click();
  await page.getByRole('link', { name: 'Giỏ hàng' }).click();
  await page.getByLabel('Số lượng Chuột không dây M2').fill('3');
  await expect(page.getByTestId('total')).toHaveText('1.050.000 ₫');
});
```
:::
:::quiz
Muốn kiểm tra sau khi xóa thì dòng "Cáp sạc" biến mất. Cách nào đúng?
+ `await expect(page.getByRole('row').filter({ hasText: 'Cáp sạc' })).toHaveCount(0)` :: Đúng. Chờ tới khi không còn dòng nào khớp.
- `expect(await page.getByText('Cáp sạc').isVisible()).toBe(false)` :: isVisible trả lời ngay lập tức, không chờ, nên dễ trượt oan khi trang chưa kịp cập nhật.
- `await page.waitForTimeout(2000)` rồi kiểm tra :: Chờ cứng: máy nhanh thì phí thời gian, máy chậm thì vẫn trượt.
:::
## 4A.4 Gọn gàng với beforeEach và dữ liệu | Tách phần lặp, chạy một test với nhiều bộ dữ liệu | 20
#### Phần lặp đưa vào beforeEach
```pw run
test.describe('Trang đăng nhập', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
  });

  test('bỏ trống thì nhắc nhập', async ({ page }) => {
    await page.getByRole('button', { name: 'Đăng nhập' }).click();
    await expect(page.getByRole('alert')).toHaveText('Vui lòng nhập email và mật khẩu');
  });

  test('email sai dạng', async ({ page }) => {
    await page.getByLabel('Email').fill('khong-phai-email');
    await page.getByLabel('Mật khẩu').fill('123');
    await page.getByRole('button', { name: 'Đăng nhập' }).click();
    await expect(page.getByRole('alert')).toContainText('không đúng định dạng');
  });
});
```

Mỗi test chạy trong một trình duyệt sạch: không còn đăng nhập, không còn giỏ hàng của test trước. Nhờ vậy test chạy riêng hay chạy chung đều ra kết quả như nhau.

#### Một test, nhiều dữ liệu
```pw run
const ca = [
  { ten: 'sai mật khẩu', email: 'lan@shoplab.test', mk: 'sai', loi: 'không đúng' },
  { ten: 'email lạ', email: 'la@shoplab.test', mk: 'matkhau1', loi: 'không đúng' },
  { ten: 'thiếu mật khẩu', email: 'lan@shoplab.test', mk: '', loi: 'Vui lòng nhập' }
];

for (const c of ca) {
  test(`đăng nhập: ${c.ten}`, async ({ page }) => {
    await page.goto('/login');
    await page.getByLabel('Email').fill(c.email);
    await page.getByLabel('Mật khẩu').fill(c.mk);
    await page.getByRole('button', { name: 'Đăng nhập' }).click();
    await expect(page.getByRole('alert')).toContainText(c.loi);
  });
}
```

Ba ca, ba bài test riêng trong báo cáo. Ca nào trượt là biết ngay.

> Đừng nhét nhiều ca vào một test bằng vòng lặp bên trong. Ca đầu trượt là các ca sau không được chạy.

#### Bỏ qua bước không liên quan
Muốn test giỏ hàng, bạn không cần đăng nhập bằng giao diện ở từng bài. Dự án thật đăng nhập một lần, lưu trạng thái bằng `storageState`, rồi mọi test dùng lại. Dữ liệu nền thì tạo bằng API cho nhanh.
### Làm cùng
:::pw
Viết test theo dữ liệu cho tìm kiếm: từ `chuột` ra 1 sản phẩm, `màn hình` ra 2, `xyz` ra 0.
hint: Khai báo mảng: `const ca = [{ tu: 'chuột', so: 1 }, ...]`
hint: Vòng `for (const c of ca)` bao quanh `test(...)`
hint: Kiểm tra: `await expect(page.getByTestId('product')).toHaveCount(c.so);`. Với 0 kết quả, kiểm tra thêm lời nhắn để chắc là đã tải xong
start:
```
import { test, expect } from '@playwright/test';

const ca = [
  { tu: 'chuột', so: 1, nhan: 'Có 1 sản phẩm' },
];

for (const c of ca) {
  test(`tìm "${c.tu}"`, async ({ page }) => {
    await page.goto('/');

  });
}
```
bug: search_case
bug: empty_msg
sol:
```
import { test, expect } from '@playwright/test';

const ca = [
  { tu: 'chuột', so: 1, nhan: 'Có 1 sản phẩm' },
  { tu: 'màn hình', so: 2, nhan: 'Có 2 sản phẩm' },
  { tu: 'xyz', so: 0, nhan: 'Không tìm thấy sản phẩm phù hợp' },
];

for (const c of ca) {
  test(`tìm "${c.tu}"`, async ({ page }) => {
    await page.goto('/');
    await page.getByLabel('Tìm sản phẩm').fill(c.tu);
    await page.getByRole('button', { name: 'Tìm', exact: true }).click();
    await expect(page.getByRole('status')).toHaveText(c.nhan);
    await expect(page.getByTestId('product')).toHaveCount(c.so);
  });
}
```
why: Kiểm tra "0 kết quả" mà không chờ lời nhắn là bẫy: lúc trang đang tải cũng có 0 sản phẩm, nên test qua oan.
:::
### Tự làm
:::pw
Viết nhóm test "Giỏ hàng" có `beforeEach` mở trang chủ và thêm cáp sạc (`Cáp sạc USB-C`, giá 120.000 ₫) vào giỏ. Test 1: số trên giỏ là 1. Test 2: mở giỏ, xóa cáp sạc thì hiện "Giỏ hàng đang trống".
hint: `test.describe('Giỏ hàng', () => { test.beforeEach(...); test(...); test(...); });`
start:
```
import { test, expect } from '@playwright/test';

test.describe('Giỏ hàng', () => {

});
```
must: /beforeEach/ :: Đề yêu cầu dùng beforeEach cho phần chuẩn bị chung.
bug: cart_count
sol:
```
import { test, expect } from '@playwright/test';

test.describe('Giỏ hàng', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.getByTestId('product').filter({ hasText: 'Cáp sạc USB-C' })
      .getByRole('button', { name: 'Thêm vào giỏ' }).click();
  });

  test('số trên giỏ là 1', async ({ page }) => {
    await expect(page.getByTestId('cart-count')).toHaveText('1');
  });

  test('xóa thì giỏ trống', async ({ page }) => {
    await page.getByRole('link', { name: 'Giỏ hàng' }).click();
    await page.getByRole('button', { name: 'Xóa Cáp sạc USB-C' }).click();
    await expect(page.getByText('Giỏ hàng đang trống')).toBeVisible();
  });
});
```
:::
:::quiz
Bộ 200 test đăng nhập bằng giao diện ở đầu mỗi bài, mỗi lần 4 giây. Cách cải thiện tốt nhất?
+ Đăng nhập một lần, lưu trạng thái và cho các test dùng lại; vẫn giữ vài test riêng cho màn đăng nhập :: Đúng. Tiết kiệm hơn 13 phút mỗi lần chạy mà không giảm độ phủ.
- Gộp 200 test thành một test dài :: Trượt ở giữa là mất hết phần sau, và không chạy song song được.
- Bỏ hẳn test đăng nhập :: Đăng nhập là luồng quan trọng nhất, vẫn cần được kiểm tra.
:::
## 4A.5 Giả lập phản hồi mạng | Dùng page.route để dựng tình huống khó tạo | 20
Làm sao test "máy chủ hỏng thì trang báo gì"? Không thể nhờ ai tắt máy chủ. `page.route` chặn yêu cầu và trả về thứ bạn muốn.

```pw run
test('máy chủ lỗi thì có thông báo', async ({ page }) => {
  await page.route('**/api/products**', route =>
    route.fulfill({ status: 500, json: { error: 'hỏng' } })
  );
  await page.goto('/');
  await expect(page.getByRole('status')).toHaveText('Không tải được danh sách. Thử lại sau.');
});
```

`**` khớp mọi thứ. `route.fulfill` trả lời thay máy chủ. `route.abort()` giả lập mất mạng. `route.continue()` cho đi tiếp bình thường.

#### Dựng dữ liệu đặc biệt
```pw run
test('tên rất dài và giá 0 đồng', async ({ page }) => {
  await page.route('**/api/products**', route => route.fulfill({
    json: { items: [{ id: 1, name: 'Tên '.repeat(20), price: 0, stock: 5 }], total: 1, page: 1 }
  }));
  await page.goto('/');
  await expect(page.getByTestId('product')).toHaveCount(1);
  await expect(page.getByText('0 ₫')).toBeVisible();
});
```

> Giả lập giúp test nhanh và ổn định, nhưng nó kiểm tra giao diện với **giả định của bạn** về API. API thật đổi mà bạn không biết thì test vẫn xanh. Vì vậy luôn giữ thêm vài test đi trọn luồng với máy chủ thật.
### Làm cùng
:::pw
Viết test: khi **mất mạng** lúc đăng nhập, trang phải báo "Không kết nối được máy chủ".
hint: Chặn: `await page.route('**/api/login', route => route.abort());`
hint: Điền và bấm đăng nhập như thường
hint: Kiểm tra `getByRole('alert')`
start:
```
import { test, expect } from '@playwright/test';

test('mất mạng khi đăng nhập', async ({ page }) => {

});
```
must: /abort\(/ :: Hãy giả lập mất mạng bằng route.abort().
bug: login_silent
sol:
```
import { test, expect } from '@playwright/test';

test('mất mạng khi đăng nhập', async ({ page }) => {
  await page.route('**/api/login', route => route.abort());
  await page.goto('/login');
  await page.getByLabel('Email').fill('lan@shoplab.test');
  await page.getByLabel('Mật khẩu').fill('matkhau1');
  await page.getByRole('button', { name: 'Đăng nhập' }).click();
  await expect(page.getByRole('alert')).toContainText('Không kết nối được máy chủ');
});
```
:::
### Tự làm
:::pw
Viết test: khi API trả danh sách rỗng, trang phải hiện "Không tìm thấy sản phẩm phù hợp".
hint: `json: { items: [], total: 0, page: 1 }`
start:
```
import { test, expect } from '@playwright/test';

```
must: /fulfill\(/ :: Hãy giả lập phản hồi bằng route.fulfill.
bug: empty_msg
sol:
```
import { test, expect } from '@playwright/test';

test('danh sách rỗng', async ({ page }) => {
  await page.route('**/api/products**', route =>
    route.fulfill({ json: { items: [], total: 0, page: 1 } }));
  await page.goto('/');
  await expect(page.getByRole('status')).toHaveText('Không tìm thấy sản phẩm phù hợp');
});
```
:::
:::quiz
Việc nào KHÔNG nên giả lập?
+ Bài test duy nhất chứng minh đặt hàng lưu đúng vào hệ thống :: Đúng. Giả lập phản hồi thì bạn chỉ đang kiểm tra chính câu trả lời mình bịa ra.
- Cổng thanh toán của bên thứ ba báo lỗi :: Rất nên giả lập: bạn không điều khiển được họ, và tình huống lỗi khó tạo.
- Máy chủ trả 500 :: Nên giả lập, đây là lý do chính công cụ này tồn tại.
:::
## 4A.6 Page Object | Gom thao tác của một trang vào một lớp để dễ sửa | 20
Có 30 bài test đăng nhập, rồi nút "Đăng nhập" đổi tên thành "Vào". Bạn sửa 30 chỗ, hoặc sửa một chỗ nếu đã dùng Page Object.

```pw run
class TrangDangNhap {
  constructor(page) {
    this.page = page;
    this.email = page.getByLabel('Email');
    this.matKhau = page.getByLabel('Mật khẩu');
    this.nut = page.getByRole('button', { name: 'Đăng nhập' });
    this.loi = page.getByRole('alert');
  }
  async mo() {
    await this.page.goto('/login');
  }
  async dangNhap(email, matKhau) {
    await this.email.fill(email);
    await this.matKhau.fill(matKhau);
    await this.nut.click();
  }
}

test('sai mật khẩu', async ({ page }) => {
  const trang = new TrangDangNhap(page);
  await trang.mo();
  await trang.dangNhap('lan@shoplab.test', 'sai');
  await expect(trang.loi).toContainText('không đúng');
});
```

Bài test giờ đọc như lời kể. Cách tìm phần tử nằm hết trong lớp.

#### Giữ Page Object lành mạnh
- Lớp chứa **thao tác và phần tử**. Phần `expect` nghiệp vụ để ở bài test, để đọc test là biết đang kiểm tra gì.
- Tên hàm theo việc người dùng làm: `themVaoGio`, không phải `clickButton3`.
- Đừng tạo lớp cho trang chỉ dùng một lần. Lặp từ hai, ba lần rồi hẵng tách.

> Trong Playwright, cách gọn hơn nữa là đưa Page Object vào **fixture**: test chỉ cần ghi `async ({ trangGio })` là có sẵn đối tượng đã chuẩn bị.
### Làm cùng
:::pw
Hoàn thành lớp `TrangSanPham` với hàm `themVaoGio(ten)`, rồi dùng nó để thêm hai sản phẩm và kiểm tra giỏ có 2.
hint: Trong `themVaoGio`: tìm thẻ theo tên rồi bấm nút bên trong
hint: `await this.page.getByTestId('product').filter({ hasText: ten }).getByRole('button', { name: 'Thêm vào giỏ' }).click();`
start:
```
import { test, expect } from '@playwright/test';

class TrangSanPham {
  constructor(page) {
    this.page = page;
    this.soTrongGio = page.getByTestId('cart-count');
  }
  async mo() {
    await this.page.goto('/');
  }
  async themVaoGio(ten) {

  }
}

test('thêm hai sản phẩm', async ({ page }) => {
  const trang = new TrangSanPham(page);
  await trang.mo();
  await trang.themVaoGio('Chuột không dây M2');
  await trang.themVaoGio('Webcam 1080p');
  await expect(trang.soTrongGio).toHaveText('2');
});
```
bug: cart_count
sol:
```
import { test, expect } from '@playwright/test';

class TrangSanPham {
  constructor(page) {
    this.page = page;
    this.soTrongGio = page.getByTestId('cart-count');
  }
  async mo() {
    await this.page.goto('/');
  }
  async themVaoGio(ten) {
    await this.page.getByTestId('product').filter({ hasText: ten })
      .getByRole('button', { name: 'Thêm vào giỏ' }).click();
  }
}

test('thêm hai sản phẩm', async ({ page }) => {
  const trang = new TrangSanPham(page);
  await trang.mo();
  await trang.themVaoGio('Chuột không dây M2');
  await trang.themVaoGio('Webcam 1080p');
  await expect(trang.soTrongGio).toHaveText('2');
});
```
:::
### Tự làm
:::pw
Viết lớp `TrangGio` có `mo()` (bấm liên kết "Giỏ hàng"), `doiSoLuong(ten, so)` và phần tử `tong`. Dùng nó viết test: 1 cáp sạc đổi thành 5 thì tổng là `600.000 ₫`.
hint: Phải thêm sản phẩm vào giỏ trước khi mở giỏ
hint: Ô số lượng có nhãn "Số lượng " cộng tên sản phẩm
start:
```
import { test, expect } from '@playwright/test';

class TrangGio {
  constructor(page) {
    this.page = page;

  }
}

test('đổi số lượng', async ({ page }) => {

});
```
must: /new TrangGio\(/ :: Bài test cần dùng lớp TrangGio.
bug: total_ui
sol:
```
import { test, expect } from '@playwright/test';

class TrangGio {
  constructor(page) {
    this.page = page;
    this.tong = page.getByTestId('total');
  }
  async mo() {
    await this.page.getByRole('link', { name: 'Giỏ hàng' }).click();
  }
  async doiSoLuong(ten, so) {
    await this.page.getByLabel(`Số lượng ${ten}`).fill(String(so));
  }
}

test('đổi số lượng', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('product').filter({ hasText: 'Cáp sạc USB-C' })
    .getByRole('button', { name: 'Thêm vào giỏ' }).click();
  const gio = new TrangGio(page);
  await gio.mo();
  await gio.doiSoLuong('Cáp sạc USB-C', 5);
  await expect(gio.tong).toHaveText('600.000 ₫');
});
```
:::
:::quiz
Đồng nghiệp đưa cả `expect(tổng).toHaveText('600.000 ₫')` vào bên trong hàm `doiSoLuong()` của Page Object. Góp ý nào hợp lý?
+ Nên để phép kiểm tra ở bài test, vì con số đó thuộc về một tình huống cụ thể :: Đúng. Để trong lớp thì hàm chỉ dùng được cho đúng một ca.
- Rất tốt, càng gọn càng hay :: Gọn nhưng hàm không dùng lại được, và người đọc test không thấy điều đang kiểm tra.
- Page Object không được phép có bất kỳ await nào :: Thao tác trang nào cũng cần await.
:::
## 4A.7 Test chập chờn và cách gỡ | Tìm nguyên nhân test lúc xanh lúc đỏ và sửa tận gốc | 20
Test chập chờn (flaky) nguy hiểm hơn không có test: cả đội quen với màu đỏ và bỏ qua luôn lỗi thật.

| Nguyên nhân | Dấu hiệu | Cách sửa |
|---|---|---|
| Đọc trước khi trang xong | Trượt trên máy chậm, trên CI | `await expect(locator)` thay cho đọc rồi so |
| Test dùng chung dữ liệu | Chạy riêng thì qua, chạy chung thì trượt | Mỗi test tạo dữ liệu riêng, tên không trùng |
| Phụ thuộc thứ tự | Đổi thứ tự là trượt | Bỏ phụ thuộc, dùng beforeEach |
| Ngày giờ, ngẫu nhiên | Trượt cuối tháng, lúc nửa đêm | Cố định thời gian bằng `page.clock` |
| Dịch vụ ngoài | Trượt không theo quy luật | Giả lập bằng page.route |
| Quên await | Báo lỗi ở dòng không liên quan | Bật quy tắc `no-floating-promises` |

#### Quy trình gỡ
1. Chạy lại nhiều lần để biết tần suất: `npx playwright test ten-tep --repeat-each=20`.
2. Mở **trace**: `npx playwright show-trace`. Xem ảnh trang, mạng, từng bước đúng lúc trượt.
3. Tìm điều khác nhau giữa lần qua và lần trượt.
4. Sửa nguyên nhân, rồi chạy lại 20 lần để xác nhận.

> `retries` trong cấu hình giúp đội không bị chặn, nhưng nó không sửa gì cả. Test phải thử lại mới qua thì Playwright vẫn đánh dấu "flaky". Hãy coi đó là việc phải xử lý.

```js
// playwright.config.js: cấu hình hay gặp
export default defineConfig({
  retries: process.env.CI ? 2 : 0,
  use: { trace: 'on-first-retry', screenshot: 'only-on-failure' }
});
```
### Làm cùng
:::pw
Test này trượt khi máy chủ chậm. Sửa cho ổn định và không chờ cứng. Bản chấm đang bật chế độ máy chủ chậm.
flags: slow
hint: Dòng `isVisible()` trả lời ngay, không chờ
hint: Thay bằng `await expect(...).toBeVisible()` hoặc `toHaveText`
check: /waitForTimeout/ :: Chờ cứng chỉ giấu vấn đề. Dùng expect tự chờ.
start:
```
import { test, expect } from '@playwright/test';

test('đăng nhập xong thấy tên', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('Email').fill('nam@shoplab.test');
  await page.getByLabel('Mật khẩu').fill('matkhau2');
  await page.getByRole('button', { name: 'Đăng nhập' }).click();
  expect(await page.getByTestId('user-name').isVisible()).toBe(true);
});
```
bug: no_name
sol:
```
import { test, expect } from '@playwright/test';

test('đăng nhập xong thấy tên', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('Email').fill('nam@shoplab.test');
  await page.getByLabel('Mật khẩu').fill('matkhau2');
  await page.getByRole('button', { name: 'Đăng nhập' }).click();
  await expect(page.getByTestId('user-name')).toHaveText('Nam Lê');
});
```
:::
### Tự làm
:::quiz
Test qua 100% trên máy bạn, trượt khoảng 1 trong 5 lần trên CI. Bước đầu tiên hợp lý nhất?
+ Tải trace của lần trượt trên CI và xem trang đang ở trạng thái nào :: Đúng. Có bằng chứng rồi mới sửa. CI thường chậm hơn, nên hay lộ ra chỗ thiếu chờ.
- Tăng mọi thời gian chờ lên 60 giây :: Có thể đỡ đỏ nhưng bộ test chậm hẳn và nguyên nhân vẫn còn.
- Thêm retries: 5 :: Che triệu chứng. Lỗi thật cũng có thể bị che theo.
- Xóa test :: Mất luôn phần kiểm tra. Nếu cần gấp thì tạm cách ly kèm phiếu việc và hạn sửa.
:::
:::quiz
Hai test cùng sửa hồ sơ của tài khoản Lan. Chạy lần lượt thì qua, chạy song song thì thỉnh thoảng trượt. Sửa tận gốc thế nào?
+ Mỗi test tự tạo một tài khoản riêng qua API :: Đúng. Hết dùng chung thì hết giẫm chân nhau.
- Tắt chạy song song cho cả bộ :: Hết trượt nhưng bộ test chậm đi nhiều lần, và phụ thuộc vẫn còn đó.
- Thêm waitForTimeout ngẫu nhiên :: Càng khó đoán hơn.
:::
:::quiz
Trong báo cáo có một test ghi "flaky": lần đầu trượt, thử lại thì qua. Nên hiểu là gì?
+ Có vấn đề cần tìm hiểu, có thể ở test, cũng có thể ở sản phẩm :: Đúng. Đôi khi chính sản phẩm có lỗi chỉ xuất hiện khi tải chậm, và người dùng cũng gặp.
- Bỏ qua vì cuối cùng đã qua :: Đây là cách lỗi thật lọt ra ngoài.
- Test viết sai chắc chắn :: Chưa chắc. Phải xem trace mới biết.
:::
## 4A.8 Kiểm tra phần Playwright @kiemtra | Tự viết bộ test giao diện nhỏ | 35
### Tự làm
:::pw
Viết test trọn luồng mua hàng: đăng nhập bằng Lan (`lan@shoplab.test` / `matkhau1`), thêm Webcam 1080p, mở giỏ, bấm "Đặt hàng", thấy thông báo "Đặt hàng thành công".
start:
```
import { test, expect } from '@playwright/test';

```
hint: Sau khi đăng nhập, chờ thấy tên người dùng rồi hãy đi tiếp
hint: Thông báo có vai trò status
bug: btn_order_dead :: Bấm Đặt hàng nhưng máy chủ không nhận
sol:
```
import { test, expect } from '@playwright/test';

test('mua hàng trọn luồng', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('Email').fill('lan@shoplab.test');
  await page.getByLabel('Mật khẩu').fill('matkhau1');
  await page.getByRole('button', { name: 'Đăng nhập' }).click();
  await expect(page.getByTestId('user-name')).toBeVisible();
  await page.getByTestId('product').filter({ hasText: 'Webcam 1080p' })
    .getByRole('button', { name: 'Thêm vào giỏ' }).click();
  await page.getByRole('link', { name: 'Giỏ hàng' }).click();
  await page.getByRole('button', { name: 'Đặt hàng' }).click();
  await expect(page.getByRole('status')).toContainText('Đặt hàng thành công');
});
```
:::
:::pw
Viết test giỏ hàng: thêm 2 lần cùng một sản phẩm Cáp sạc USB-C. Số trên giỏ phải là 2, và tổng trong giỏ là `240.000 ₫`.
start:
```
import { test, expect } from '@playwright/test';

```
bug: cart_count
bug: total_ui
sol:
```
import { test, expect } from '@playwright/test';

test('thêm hai lần cùng sản phẩm', async ({ page }) => {
  await page.goto('/');
  const nut = page.getByTestId('product').filter({ hasText: 'Cáp sạc USB-C' })
    .getByRole('button', { name: 'Thêm vào giỏ' });
  await nut.click();
  await nut.click();
  await expect(page.getByTestId('cart-count')).toHaveText('2');
  await page.getByRole('link', { name: 'Giỏ hàng' }).click();
  await expect(page.getByTestId('total')).toHaveText('240.000 ₫');
});
```
:::
:::quiz
Locator nào bền nhất cho nút gửi trong biểu mẫu liên hệ?
+ `page.getByRole('button', { name: 'Gửi' })` :: Đúng. Gắn với điều người dùng thấy.
- `page.locator('#root > div:nth-child(2) form button')` :: Vỡ khi đổi bố cục.
- `page.locator('.css-1q2w3e')` :: Lớp CSS sinh tự động, mỗi lần đóng gói lại đổi.
- `page.locator('button').last()` :: Thêm một nút ở cuối trang là sai.
:::
:::quiz
Dòng nào có tự chờ?
+ `await expect(page.getByTestId('total')).toHaveText('100 ₫')` :: Đúng. Thử lại tới khi đúng hoặc hết thời gian.
- `expect(await page.getByTestId('total').textContent()).toBe('100 ₫')` :: Đọc một lần rồi so ngay.
- `expect(await page.getByTestId('total').isVisible()).toBeTruthy()` :: isVisible trả lời tức thì.
- `await page.waitForTimeout(1000)` :: Đây là chờ cứng, không kiểm tra gì.
:::
:::quiz
Khi nào nên dùng page.route để giả lập?
+ Khi cần tình huống khó tạo như máy chủ lỗi, hoặc phụ thuộc bên thứ ba :: Đúng. Và vẫn giữ vài test đi với máy chủ thật.
- Cho mọi test để chạy nhanh :: Khi đó không test nào chứng minh hệ thống thật chạy được.
- Không bao giờ, vì đó là gian lận :: Giả lập đúng chỗ là kỹ thuật chuẩn.
:::
