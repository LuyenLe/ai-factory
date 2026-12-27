# 4B | Automation chuyên sâu | Dựng dữ liệu bằng API, giả lập mạng, chạy song song và kiến trúc bộ test
## 4B.1 Dựng dữ liệu bằng API, kiểm trên giao diện | Thiết lập nhanh qua API rồi mới mở giao diện để kiểm | 20
Ở 4A bạn làm mọi thứ qua giao diện. Khi bộ test lớn lên, bấm chuột để **chuẩn bị** dữ liệu vừa chậm vừa dễ hỏng. Cách của người đi làm: dùng API để dựng trạng thái, chỉ dùng giao diện để kiểm đúng cái mình muốn kiểm.

#### Vì sao tách thiết lập ra API
- Nhanh hơn nhiều: một lời gọi API thay cho mười cú bấm.
- Ổn định hơn: ít bước giao diện thì ít chỗ chập chờn.
- Rõ ý định: test "xem đơn hàng" không nên đỏ chỉ vì bước tạo đơn qua giao diện bị hỏng.

Trong Playwright, bạn có cả `page` (giao diện) và `request` (gọi API) trong cùng một test. Dùng `request` để đọc hoặc tạo dữ liệu, dùng `page` để thao tác và kiểm.

> Nguyên tắc: **thiết lập bằng con đường rẻ nhất, kiểm bằng con đường thật nhất.** Dựng dữ liệu qua API, kiểm hành vi qua giao diện.
### Làm cùng
:::pw
Dùng `request` để chắc chắn có sản phẩm còn hàng, rồi qua giao diện thêm một món vào giỏ và kiểm số trên giỏ tăng lên 1.
hint: `const { items } = await (await request.get('/api/products')).json();`
hint: Vào trang chủ, bấm nút "Thêm vào giỏ" đầu tiên, rồi `expect(page.getByTestId('cart-count')).toHaveText('1')`
start:
```
import { test, expect } from '@playwright/test';

test('thêm vào giỏ cập nhật số lượng', async ({ page, request }) => {

});
```
bug: cart_count
sol:
```
import { test, expect } from '@playwright/test';

test('thêm vào giỏ cập nhật số lượng', async ({ page, request }) => {
  const { items } = await (await request.get('/api/products')).json();
  expect(items.some(p => p.stock > 0)).toBe(true);
  await page.goto('/');
  await page.getByRole('button', { name: 'Thêm vào giỏ' }).first().click();
  await expect(page.getByTestId('cart-count')).toHaveText('1');
});
```
why: `request` xác nhận điều kiện dữ liệu, `page` kiểm hành vi thật trên giao diện. Hai công cụ trong một test.
:::
### Tự làm
:::pw
Thêm một món vào giỏ, mở trang giỏ hàng, đổi số lượng thành 2, rồi kiểm tổng tiền đúng là `1.780.000 ₫` (món đầu giá 890.000).
hint: Vào giỏ bằng `page.goto('/cart')`
hint: Ô số lượng có nhãn bắt đầu bằng "Số lượng"; `expect(page.getByTestId('total')).toHaveText('1.780.000 ₫')`
start:
```
import { test, expect } from '@playwright/test';

```
bug: total_ui
sol:
```
import { test, expect } from '@playwright/test';

test('tổng giỏ nhân đúng số lượng', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Thêm vào giỏ' }).first().click();
  await page.goto('/cart');
  await page.getByLabel(/Số lượng/).fill('2');
  await expect(page.getByTestId('total')).toHaveText('1.780.000 ₫');
});
```
why: 890.000 × 2 = 1.780.000. Bản lỗi tính như số lượng bằng 1.
:::
:::quiz
Test "xem danh sách đơn" cần có sẵn vài đơn. Cách thiết lập nào tốt nhất?
+ Tạo đơn bằng `request` (API) trong phần chuẩn bị, rồi mở giao diện để kiểm :: Đúng. Nhanh, ổn định, và test không đỏ vì bước tạo đơn qua giao diện hỏng.
- Bấm qua toàn bộ luồng mua hàng trên giao diện để tạo đơn :: Chậm và dễ chập chờn; lỗi ở bước mua sẽ che mất điều đang muốn kiểm.
- Giả định "chắc là đã có đơn sẵn" :: Phụ thuộc dữ liệu không tự tạo ra, test sẽ chập chờn.
:::
## 4B.2 Giả lập mạng ở mức chuyên sâu | Dùng page.route để dựng mọi tình huống, kể cả lỗi mạng | 20
`page.route` chặn yêu cầu mạng của trang và cho bạn quyết định trả gì. Ở 4A bạn đã dùng nó để trả dữ liệu sẵn. Ở đây là ba việc mạnh hơn.

#### Trả dữ liệu dựng sẵn (stub)
Ép API trả đúng danh sách bạn muốn, kể cả danh sách **rỗng**, để kiểm giao diện xử lý ra sao. Không cần cơ sở dữ liệu có đúng tình huống đó.

#### Chặn yêu cầu (abort)
Giả lập mất mạng để xem trang có báo lỗi tử tế không, thay vì treo hoặc trắng trang.

#### Sửa phản hồi
Cho yêu cầu đi thật nhưng sửa một phần phản hồi, để dựng tình huống hiếm mà không đụng máy chủ.

> Giả lập mạng là cách duy nhất kiểm tin cậy các **đường lỗi**: 500, timeout, danh sách rỗng. Những tình huống này rất khó tạo thật nhưng lại hay hỏng nhất.
### Làm cùng
:::pw
Dùng `page.route` ép `/api/products` trả danh sách **rỗng**, rồi kiểm trang hiện đúng thông báo "Không tìm thấy sản phẩm phù hợp".
hint: `await page.route('**/api/products**', route => route.fulfill({ json: { items: [], total: 0, page: 1 } }));`
hint: Đặt route **trước** khi `page.goto('/')`
start:
```
import { test, expect } from '@playwright/test';

test('báo rõ khi không có kết quả', async ({ page }) => {

});
```
bug: empty_msg
sol:
```
import { test, expect } from '@playwright/test';

test('báo rõ khi không có kết quả', async ({ page }) => {
  await page.route('**/api/products**', route => route.fulfill({ json: { items: [], total: 0, page: 1 } }));
  await page.goto('/');
  await expect(page.getByTestId('status')).toHaveText('Không tìm thấy sản phẩm phù hợp');
});
```
why: Giả lập để chắc chắn có tình huống rỗng, rồi kiểm giao diện không im lặng. Bản lỗi để trống thông báo.
:::
### Tự làm
:::pw
Dùng `page.route` **chặn** (`abort`) yêu cầu lấy sản phẩm để giả lập mất mạng, rồi kiểm trang báo lỗi có chữ "Không tải được".
hint: `route => route.abort()`
hint: `expect(page.getByTestId('status')).toContainText('Không tải được')`
start:
```
import { test, expect } from '@playwright/test';

```
sol:
```
import { test, expect } from '@playwright/test';

test('báo lỗi khi mất mạng', async ({ page }) => {
  await page.route('**/api/products**', route => route.abort());
  await page.goto('/');
  await expect(page.getByTestId('status')).toContainText('Không tải được');
});
```
why: Một trang tốt phải báo lỗi tử tế khi mạng hỏng, không treo hay trắng trang. Chỉ giả lập mới kiểm được điều này ổn định.
:::
:::quiz
Khi nào nên dùng `page.route` để giả lập thay vì để yêu cầu đi thật?
+ Khi cần dựng tình huống khó tạo thật: lỗi 500, timeout, danh sách rỗng, dữ liệu biên :: Đúng. Đó là lúc giả lập phát huy tác dụng nhất.
- Luôn luôn, cho mọi yêu cầu :: Giả lập hết thì không còn kiểm tích hợp thật với máy chủ.
- Không bao giờ, vì nó không phản ánh thật :: Mất đi cách kiểm các đường lỗi quan trọng.
:::
## 4B.3 Tái dùng đăng nhập và cô lập test | Đăng nhập một lần, giữ test độc lập với nhau | 20
Đăng nhập lại ở mỗi test vừa chậm vừa thừa. Playwright cho lưu trạng thái đăng nhập một lần rồi dùng lại.

#### storageState: lưu phiên một lần
Chạy một bước thiết lập đăng nhập, lưu cookie và bộ nhớ của trình duyệt vào một tệp `storageState`. Các test sau nạp tệp đó là đã đăng nhập sẵn, không phải qua form lần nào nữa.

Mẫu thường gặp: một "project setup" đăng nhập và lưu state; các project test dùng `storageState` đó. Mỗi vai trò (khách, quản trị) lưu một tệp riêng.

#### Cô lập: mỗi test một ngữ cảnh sạch
Mặc định mỗi test chạy trong một ngữ cảnh trình duyệt riêng: cookie, bộ nhớ không dính sang nhau. Nhờ vậy test chạy song song không giẫm lên nhau. Đừng phá điều này bằng cách dùng biến chung giữa các test.

> Tái dùng đăng nhập để **nhanh**, giữ cô lập để **đáng tin**. Hai điều này không mâu thuẫn: nạp cùng một state nhưng mỗi test vẫn có ngữ cảnh riêng.
### Làm cùng
:::quiz
Vì sao nên lưu `storageState` thay vì đăng nhập lại ở mỗi test?
+ Đăng nhập một lần rồi tái dùng giúp bộ test nhanh hơn nhiều mà vẫn đúng :: Đúng. Qua form hàng trăm lần là lãng phí lớn.
- Vì đăng nhập qua form không đáng tin :: Form vẫn cần một test riêng kiểm nó; chỉ là không lặp ở mọi test khác.
- Vì Playwright không cho đăng nhập trong test :: Có cho; đây là lựa chọn về tốc độ.
:::
### Tự làm
:::write
Bộ test của bạn có 40 test cần đăng nhập, chạy chậm vì mỗi test đều qua form. Viết 3–5 câu nêu cách dùng `storageState` để tăng tốc, và làm sao vẫn còn một test kiểm chính việc đăng nhập.
hint: Một bước setup đăng nhập và lưu state; các test khác nạp state; giữ riêng một test cho luồng đăng nhập thật
check: Có nói lưu storageState một lần rồi tái dùng :: /storagestate|lưu.*(phiên|trạng thái|đăng nhập)|một lần.*dùng lại|setup.*đăng nhập/i.test(t)
check: Có giữ một test riêng cho việc đăng nhập :: /một test|riêng.*đăng nhập|vẫn kiểm.*đăng nhập|luồng đăng nhập/i.test(t)
check: Viết đủ ý :: t.split(/[.!?\n]/).filter(s => s.trim().length > 15).length >= 3
sol:
```
Tạo một bước setup chạy trước: đăng nhập một lần qua form rồi lưu cookie và bộ nhớ vào một tệp storageState. Cấu hình để các test còn lại nạp tệp đó, nên chúng vào test đã ở trạng thái đăng nhập, không phải qua form lần nào nữa. Nếu có nhiều vai trò thì lưu mỗi vai trò một tệp riêng. Như vậy 40 test không còn mất thời gian đăng nhập lặp lại. Nhưng vẫn phải giữ đúng một test đi qua form đăng nhập thật, để nếu chính chức năng đăng nhập hỏng thì vẫn có test bắt được; các test khác chỉ giả định đã đăng nhập.
```
:::
:::quiz
Hai test chạy song song, một test đổi dữ liệu làm test kia đỏ. Nguyên nhân gốc?
+ Chúng chia sẻ dữ liệu hoặc trạng thái thay vì mỗi test tự chủ và cô lập :: Đúng. Song song chỉ an toàn khi các test không giẫm lên nhau.
- Playwright không chạy song song được :: Chạy song song tốt; vấn đề là test chưa cô lập.
- Phải tắt chạy song song vĩnh viễn :: Mất tốc độ; nên sửa để test độc lập thì vẫn song song được.
:::
## 4B.4 Fixture và kiến trúc bộ test | Gom phần lặp đúng chỗ, giữ Page Object gọn và bền | 20
Khi bộ test lớn, cách tổ chức quyết định nó dễ sửa hay thành gánh nặng.

#### Fixture: cấp sẵn thứ test cần
Playwright cho tạo **fixture** riêng bằng `test.extend`: ví dụ một fixture `trang` đã đăng nhập sẵn, hay một fixture tạo sẵn một đơn hàng. Test chỉ việc nhận vào và dùng, không lặp lại phần chuẩn bị.

#### Page Object cho đúng
| Nên | Không nên |
|---|---|
| Gói thao tác của một trang vào một lớp | Nhét `expect` vào trong Page Object |
| Dùng locator bền (`getByRole`, `getByTestId`) | Selector theo vị trí như `nth-child` |
| Trả dữ liệu để test tự kiểm | Chờ cứng `waitForTimeout` bên trong |

Page Object để **thao tác**, test để **khẳng định**. Trộn hai thứ làm cả hai khó đọc và khó tái dùng.

> Kiến trúc tốt không phải nhiều tầng, mà là **ít lặp và dễ sửa**. Khi giao diện đổi, chỉ phải sửa một chỗ.
### Làm cùng
:::spot
Đọc lớp Page Object dưới đây. Chọn **3 dòng** đi ngược nguyên tắc tốt.
lang: js
code:
```
class CartPage {
  constructor(page) { this.page = page; }
  async themMonDau() {
    await this.page.goto('/');
    await this.page.locator('.cards li:nth-child(1) button').click();
    expect(await this.page.getByTestId('cart-count').textContent()).toBe('1');
  }
  async tongTien() {
    await this.page.waitForTimeout(2000);
    return this.page.getByTestId('total').textContent();
  }
}
```
hint: Một selector theo vị trí, một chỗ nhét expect vào Page Object, một chỗ chờ cứng
line: 5 :: Selector .cards li:nth-child(1) bám theo vị trí, đổi bố cục là hỏng. Dùng getByRole hoặc getByTestId.
line: 6 :: Đặt expect trong Page Object: phần khẳng định nên nằm ở test để dễ đọc và tái dùng.
line: 9 :: waitForTimeout chờ cứng 2 giây: chậm và chập chờn. Dùng expect tự chờ hoặc waitForResponse.
line: 2 :: không :: constructor nhận page là mẫu Page Object đúng.
line: 10 :: không :: trả textContent để test tự kiểm là hợp lý.
why: Dòng 10 trả dữ liệu cho test kiểm là đúng hướng; cái sai nằm ở chờ cứng ngay trên nó.
:::
### Tự làm
:::quiz
Fixture tùy biến (`test.extend`) hợp nhất cho việc nào?
+ Cấp sẵn một `page` đã đăng nhập hoặc một đơn hàng đã tạo, để nhiều test khỏi lặp phần chuẩn bị :: Đúng. Fixture gom phần thiết lập dùng chung, test nhận vào là có ngay.
- Thay cho mọi câu `expect` trong test :: Fixture lo phần chuẩn bị, không thay việc khẳng định.
- Để viết logic nghiệp vụ của ứng dụng :: Nghiệp vụ nằm ở ứng dụng, không phải trong test.
:::
:::write
Bộ test của bạn lặp đoạn "đăng nhập rồi vào trang giỏ hàng" ở hơn 20 test. Viết 3–5 câu: bạn gom phần lặp này bằng fixture và Page Object ra sao, và ranh giới giữa hai thứ đó là gì.
hint: Fixture lo chuẩn bị (đăng nhập, mở sẵn), Page Object gói thao tác trang; expect vẫn ở test
check: Có nói dùng fixture cho phần chuẩn bị lặp lại :: /fixture|test\.extend|cấp sẵn|chuẩn bị.*dùng chung|đã đăng nhập sẵn/i.test(t)
check: Có nói Page Object gói thao tác, giữ expect ở test :: /page object|pom|gói thao tác|thao tác.*trang|expect.*(ở|trong) test|khẳng định.*test/i.test(t)
check: Viết đủ ý :: t.split(/[.!?\n]/).filter(s => s.trim().length > 15).length >= 3
sol:
```
Tôi tạo một fixture, ví dụ trangGioHang, lo phần chuẩn bị lặp lại: đăng nhập (hoặc nạp storageState) rồi mở sẵn trang giỏ hàng, và trả về một đối tượng CartPage cho test. Nhờ đó hơn 20 test không còn lặp đoạn đăng nhập và điều hướng. Page Object CartPage gói các thao tác của trang giỏ: thêm món, đổi số lượng, đọc tổng tiền, dùng locator bền như getByTestId. Ranh giới là: fixture và Page Object chỉ chuẩn bị và thao tác, còn mọi câu expect vẫn nằm trong test để người đọc test thấy rõ nó đang kiểm gì. Khi giao diện đổi, tôi chỉ sửa trong Page Object, test giữ nguyên.
```
:::
## 4B.5 Chạy song song và chia phần trong CI | Rút ngắn thời gian chạy bằng nhiều máy song song | 20
Bộ test lớn chạy tuần tự rất lâu. Playwright chạy song song nhiều test cùng lúc trên một máy; trong CI còn chia thành nhiều **phần** (shard) chạy trên nhiều máy, rồi gộp báo cáo.

#### Chia phần (sharding)
`npx playwright test --shard=1/3` chạy một phần ba số test. Dùng ma trận trong GitHub Actions để ba máy chạy ba phần song song, mỗi máy tải báo cáo riêng, cuối cùng gộp lại.

#### Điều kiện để song song an toàn
- Mỗi test cô lập, không chia sẻ dữ liệu (như 4B.3).
- Dữ liệu tạo ra phải riêng, tránh hai phần cùng sửa một bản ghi.

> Song song đổi thời gian lấy máy. Nếu test chưa cô lập, song song sẽ làm lộ ngay các phụ thuộc ẩn: đó cũng là một cách tốt để phát hiện test chưa độc lập.
### Làm cùng
:::yaml
Viết workflow chạy test Playwright **chia 3 phần song song** bằng ma trận, có cài trình duyệt và lưu báo cáo mỗi phần.
hint: `strategy: matrix: shard: [1, 2, 3]`
hint: `npx playwright test --shard=${{ matrix.shard }}/3`
hint: Cài trình duyệt bằng `npx playwright install --with-deps`, lưu báo cáo bằng `actions/upload-artifact`
start:
```
name: E2E song song

on: push

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
```
rule: Có chạy song song bằng ma trận chia phần :: J.some(j => j.strategy && j.strategy.matrix)
rule: Có chia phần khi chạy test :: runs(/playwright test.*--shard/)
rule: Có cài trình duyệt Playwright :: runs(/playwright install/)
rule: Có lưu báo cáo mỗi phần :: !!uses(/upload-artifact/)
sol:
```
name: E2E song song

on: push

jobs:
  test:
    runs-on: ubuntu-latest
    strategy:
      matrix:
        shard: [1, 2, 3]
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm ci
      - run: npx playwright install --with-deps chromium
      - run: npx playwright test --shard=${{ matrix.shard }}/3
      - uses: actions/upload-artifact@v4
        if: always()
        with:
          name: report-${{ matrix.shard }}
          path: playwright-report
```
:::
### Tự làm
:::quiz
Chia test thành 3 phần song song giúp gì?
+ Rút ngắn thời gian chạy khoảng ba lần, đổi lấy việc dùng ba máy :: Đúng. Đánh đổi máy lấy thời gian.
- Làm test chính xác hơn :: Độ chính xác không đổi; chỉ nhanh hơn.
- Giảm số test phải viết :: Số test vẫn nguyên, chỉ chia ra chạy.
:::
:::quiz
Sau khi bật chạy song song, một số test bắt đầu đỏ ngẫu nhiên. Nên làm gì trước?
+ Tìm phụ thuộc ẩn: test chia sẻ dữ liệu hay trạng thái, rồi sửa cho cô lập :: Đúng. Song song chỉ làm lộ ra vấn đề vốn có.
- Tắt chạy song song và quên đi :: Mất tốc độ và vẫn còn test chưa độc lập.
- Chạy lại tới khi may mắn xanh :: Che lỗi, không sửa gốc.
:::
## 4B.6 Kiểm thử trực quan và khả năng tiếp cận | Bắt lỗi giao diện và lỗi tiếp cận mà test chức năng bỏ sót | 20
Test chức năng kiểm "bấm được, chạy đúng", nhưng không thấy nút bị lệch, chữ mất tương phản, hay người dùng bàn phím không thao tác được. Hai nhóm test dưới đây lấp khoảng đó.

#### Kiểm thử trực quan (visual)
Chụp ảnh một vùng giao diện, so với ảnh gốc đã duyệt. Khác một ngưỡng là báo. Bắt được lỗi bố cục mà test chức năng không thấy. Lưu ý: ảnh gốc phải ổn định (khóa dữ liệu động, phông chữ) để không báo giả.

#### Khả năng tiếp cận (accessibility)
Kiểm mọi phần tử tương tác có **tên truy cập được** (accessible name), đúng vai trò, đủ tương phản, dùng được bằng bàn phím. Cách rẻ và hiệu quả: luôn tìm phần tử bằng `getByRole` kèm `name` — nếu tìm không ra tức là phần tử thiếu nhãn, chính là một lỗi tiếp cận.

> Dùng `getByRole('button', { name: ... })` thay cho selector CSS vừa làm test bền hơn, vừa ép giao diện phải có tên truy cập được. Test tốt và giao diện tiếp cận được đi cùng nhau.
### Làm cùng
:::quiz
Vì sao ưu tiên `getByRole` kèm `name` cũng là một cách kiểm khả năng tiếp cận?
+ Nếu không tìm được phần tử theo vai trò và tên, tức là nó thiếu nhãn truy cập được :: Đúng. Test bền và giao diện tiếp cận được củng cố lẫn nhau.
- Vì getByRole chạy nhanh hơn CSS :: Tốc độ không phải lý do chính ở đây.
- Vì CSS không chọn được nút :: CSS chọn được, nhưng không kiểm được tên truy cập.
:::
### Tự làm
:::pw
Sau khi đăng nhập làm Lan, kiểm thanh điều hướng hiển thị **tên người dùng** (không để trống) — một dạng kiểm tên truy cập được.
hint: Đăng nhập qua form ở `/login`, rồi `expect(page.getByTestId('user-name')).toHaveText('Lan Trần')`
start:
```
import { test, expect } from '@playwright/test';

test('hiện tên người dùng sau khi đăng nhập', async ({ page }) => {

});
```
bug: no_name
sol:
```
import { test, expect } from '@playwright/test';

test('hiện tên người dùng sau khi đăng nhập', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('Email').fill('lan@shoplab.test');
  await page.getByLabel('Mật khẩu').fill('matkhau1');
  await page.getByRole('button', { name: 'Đăng nhập' }).click();
  await expect(page.getByTestId('user-name')).toHaveText('Lan Trần');
});
```
why: Tên trống sau khi đăng nhập vừa là lỗi hiển thị vừa là lỗi tiếp cận: người dùng không biết mình đang là ai.
:::
:::write
Đội muốn thêm kiểm thử trực quan cho trang sản phẩm nhưng ảnh gốc hay báo khác dù không ai sửa gì. Viết 3–5 câu: vì sao báo giả xảy ra, và ba cách làm ảnh gốc ổn định.
hint: Nguồn gây báo giả: dữ liệu động, phông chữ chưa tải, hoạt ảnh, thời gian/ngày
check: Có nêu nguyên nhân báo giả (dữ liệu động, phông, hoạt ảnh...) :: /động|phông|font|hoạt ảnh|animation|thời gian|ngày|ngẫu nhiên/i.test(t)
check: Có ít nhất hai cách làm ổn định ảnh gốc :: (t.match(/khóa|cố định|tắt hoạt ảnh|chờ phông|dữ liệu giả|mock|ẩn|ngưỡng|mask/gi) || []).length >= 2
check: Viết đủ ý :: t.split(/[.!?\n]/).filter(s => s.trim().length > 15).length >= 3
sol:
```
Báo giả xảy ra khi trong ảnh có thứ thay đổi giữa các lần chụp mà không phải lỗi: dữ liệu động (giá, ngày, tên ngẫu nhiên), phông chữ chưa tải xong, hoạt ảnh đang chạy, hay quảng cáo. Để ảnh gốc ổn định: khóa dữ liệu bằng cách giả lập API trả danh sách cố định; chờ phông chữ và trang tải xong rồi mới chụp, và tắt hoạt ảnh; che (mask) những vùng vốn thay đổi như ngày giờ. Ngoài ra đặt một ngưỡng khác biệt nhỏ hợp lý để bỏ qua sai lệch pixel không đáng kể. Khi ảnh gốc ổn định, mỗi lần báo khác mới thật sự đáng xem.
```
:::
## 4B.7 Kiểm tra Automation chuyên sâu @kiemtra | Tự viết test hybrid và test giả lập mạng | 35
### Tự làm
:::pw
Viết một test kiểm cả số lượng trên giỏ lẫn tổng tiền: thêm một món, kiểm số trên giỏ là 1; vào giỏ, đổi số lượng thành 2, kiểm tổng là `1.780.000 ₫`.
hint: Hai phép kiểm: cart-count rồi total
start:
```
import { test, expect } from '@playwright/test';

```
bug: cart_count
bug: total_ui
sol:
```
import { test, expect } from '@playwright/test';

test('giỏ hàng đúng số lượng và tổng tiền', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Thêm vào giỏ' }).first().click();
  await expect(page.getByTestId('cart-count')).toHaveText('1');
  await page.goto('/cart');
  await page.getByLabel(/Số lượng/).fill('2');
  await expect(page.getByTestId('total')).toHaveText('1.780.000 ₫');
});
```
:::
:::pw
Dùng `page.route` ép danh sách sản phẩm rỗng và kiểm trang báo "Không tìm thấy sản phẩm phù hợp".
hint: Đặt route trước khi vào trang
start:
```
import { test, expect } from '@playwright/test';

```
bug: empty_msg
sol:
```
import { test, expect } from '@playwright/test';

test('giả lập rỗng và kiểm thông báo', async ({ page }) => {
  await page.route('**/api/products**', route => route.fulfill({ json: { items: [], total: 0, page: 1 } }));
  await page.goto('/');
  await expect(page.getByTestId('status')).toHaveText('Không tìm thấy sản phẩm phù hợp');
});
```
:::
:::quiz
Chọn hai thực hành giúp bộ test automation lớn chạy nhanh **và** đáng tin.
+ Dựng dữ liệu bằng API, chỉ kiểm hành vi qua giao diện :: Đúng. Nhanh ở khâu thiết lập, thật ở khâu kiểm.
+ Giữ test cô lập để chạy song song và chia phần an toàn :: Đúng. Cô lập là điều kiện để song song không chập chờn.
- Nhét expect vào trong Page Object cho gọn :: Làm test khó đọc; expect nên ở test.
- Dùng waitForTimeout để chờ cho chắc :: Chờ cứng làm test chậm và chập chờn.
:::
