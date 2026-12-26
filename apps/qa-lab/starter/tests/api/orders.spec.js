import { test, expect, authHeaders, LAN } from '../helpers.js';

test.describe('API đơn hàng', () => {
  test('tổng tiền bằng giá nhân số lượng', async ({ request }) => {
    const headers = await authHeaders(request, LAN);
    const res = await request.post('/api/orders', { headers, data: { items: [{ productId: 2, qty: 3 }] } });
    expect(res.status()).toBe(201);
    expect((await res.json()).total).toBe(1050000);
  });

  const cases = [
    { name: 'giỏ rỗng', items: [], status: 400 },
    { name: 'số lượng 0', items: [{ productId: 2, qty: 0 }], status: 400 },
    { name: 'số lượng âm', items: [{ productId: 2, qty: -1 }], status: 400 },
    { name: 'quá tồn kho', items: [{ productId: 1, qty: 15 }], status: 409 },
    { name: 'sản phẩm không tồn tại', items: [{ productId: 99, qty: 1 }], status: 404 },
  ];
  for (const c of cases) {
    test(`${c.name} thì trả ${c.status}`, async ({ request }) => {
      const headers = await authHeaders(request, LAN);
      const res = await request.post('/api/orders', { headers, data: { items: c.items } });
      expect(res.status()).toBe(c.status);
    });
  }
});
