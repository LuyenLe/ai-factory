import { test, expect, LAN } from '../helpers.js';

test('mua hàng trọn luồng', async ({ shop }) => {
  await shop.login(LAN.email, LAN.password);
  await expect(shop.userName).toHaveText('Lan Trần');

  await shop.addToCart('Cáp sạc USB-C');
  await shop.addToCart('Cáp sạc USB-C');
  await expect(shop.cartCount).toHaveText('2');

  await shop.openCart();
  await expect(shop.total).toHaveText(/^240\.000\s₫$/);
  await shop.placeOrder();
  await expect(shop.status).toContainText('Đặt hàng thành công');
});

test('sai mật khẩu thì báo lỗi', async ({ shop }) => {
  await shop.login(LAN.email, 'sai');
  await expect(shop.error).toHaveText('Email hoặc mật khẩu không đúng');
});

test('tìm kiếm không phân biệt hoa thường', async ({ shop }) => {
  await shop.search('BÀN PHÍM');
  await expect(shop.products).toHaveCount(1);
  await expect(shop.products).toContainText('Bàn phím cơ K75');
});

test('hàng hết thì không mua được', async ({ shop }) => {
  const loa = shop.products.filter({ hasText: 'Loa để bàn S3' });
  await expect(loa.getByRole('button', { name: 'Thêm vào giỏ' })).toBeDisabled();
});

test('máy chủ trả danh sách rỗng thì có lời nhắn', async ({ page }) => {
  await page.route('**/api/products**', (route) => route.fulfill({ json: { items: [], total: 0 } }));
  await page.goto('/');
  await expect(page.getByRole('status')).toHaveText('Không tìm thấy sản phẩm phù hợp');
});
