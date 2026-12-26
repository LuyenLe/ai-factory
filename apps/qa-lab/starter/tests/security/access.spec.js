import { test, expect, authHeaders, LAN, NAM } from '../helpers.js';

test('chưa đăng nhập thì không xem được đơn', async ({ request }) => {
  expect((await request.get('/api/orders')).status()).toBe(401);
});

test('không xem được đơn của người khác', async ({ request }) => {
  const nam = await authHeaders(request, NAM);
  const lan = await authHeaders(request, LAN);
  const created = await request.post('/api/orders', { headers: nam, data: { items: [{ productId: 4, qty: 1 }] } });
  const { id } = await created.json();

  expect((await request.get(`/api/orders/${id}`, { headers: lan })).status()).toBe(404);
  expect((await request.get(`/api/orders/${id}`, { headers: nam })).status()).toBe(200);
});
