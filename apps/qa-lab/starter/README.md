# ShopLab starter

Dự án mẫu cho phần 8 của app "QA nâng cao": một cửa hàng nhỏ, bộ test Playwright (API, giao diện, bảo mật) và workflow GitHub Actions.

## Chạy lần đầu

Cần Node.js 20 trở lên.

```bash
npm install
npx playwright install chromium
npm test
```

Xem cửa hàng bằng mắt: chạy `npm start` rồi mở http://localhost:3000. Tài khoản tập: `lan@shoplab.test` / `matkhau1`, `nam@shoplab.test` / `matkhau2`.

## Thư mục

| Chỗ | Là gì |
|---|---|
| `app/` | Cửa hàng: máy chủ và một trang web, không cần thư viện |
| `pages/` | Page Object |
| `tests/helpers.js` | Tài khoản, đăng nhập bằng API, fixture `shop` |
| `tests/api`, `tests/ui`, `tests/security` | Ba nhóm test |
| `.github/workflows/test.yml` | Tự chạy test trên GitHub |

## Kiểm tra xem test có bắt được lỗi không

Bật một lỗi cài sẵn rồi chạy lại. Phải có test đỏ. Nếu vẫn xanh hết, bộ test còn lỗ hổng.

| Lệnh (macOS, Linux) | Lỗi |
|---|---|
| `BUG=qty npm test` | Tổng tiền không nhân số lượng |
| `BUG=idor npm test` | Xem được đơn của người khác |
| `BUG=cart npm test` | Số trên giỏ không tăng quá 1 |
| `BUG=search npm test` | Tìm kiếm phân biệt hoa thường |

Trên Windows PowerShell: `$env:BUG="qty"; npm test`, xong thì `$env:BUG=""`. Tắt cửa hàng đang chạy bằng `npm start` trước, nếu không test sẽ dùng bản đang chạy.

## Đưa lên GitHub

Tạo kho mới, chép cả thư mục này vào gốc kho (gồm `.github` và `package-lock.json`), đẩy lên, mở tab Actions để xem kết quả.
