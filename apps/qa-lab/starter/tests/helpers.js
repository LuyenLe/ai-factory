import { test as base, expect } from '@playwright/test';
import { ShopPage } from '../pages/shop-page.js';

export const LAN = { email: 'lan@shoplab.test', password: process.env.TEST_PASSWORD || 'matkhau1' };
export const NAM = { email: 'nam@shoplab.test', password: 'matkhau2' };

export async function authHeaders(request, account) {
  const res = await request.post('/api/login', { data: account });
  expect(res.status()).toBe(200);
  return { Authorization: `Bearer ${(await res.json()).token}` };
}

// Fixture: bài test chỉ cần ghi async ({ shop }) là có sẵn trang đã mở.
export const test = base.extend({
  shop: async ({ page }, use) => {
    const shop = new ShopPage(page);
    await shop.open();
    await use(shop);
  },
});
export { expect };
