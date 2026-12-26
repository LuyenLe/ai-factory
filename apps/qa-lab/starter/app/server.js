// Cửa hàng nhỏ để tập kiểm thử. Dữ liệu nằm trong bộ nhớ, khởi động lại là sạch.
// Bật lỗi cài sẵn: BUG=idor,qty npm start   (xem danh sách trong README.md)
import http from 'node:http';
import { randomUUID } from 'node:crypto';
import { readFile } from 'node:fs/promises';

const PORT = Number(process.env.PORT || 3000);
const BUG = new Set((process.env.BUG || '').split(',').filter(Boolean));

const products = [
  { id: 1, name: 'Bàn phím cơ K75', price: 890000, stock: 14 },
  { id: 2, name: 'Chuột không dây M2', price: 350000, stock: 40 },
  { id: 3, name: 'Loa để bàn S3', price: 990000, stock: 0 },
  { id: 4, name: 'Cáp sạc USB-C', price: 120000, stock: 200 },
];
// Tài khoản giả để tập. Đừng bao giờ để mật khẩu dạng chữ như thế này trong hệ thống thật.
const users = [
  { id: 1, name: 'Quản trị', email: 'admin@shoplab.test', password: 'admin123', role: 'admin' },
  { id: 2, name: 'Lan Trần', email: 'lan@shoplab.test', password: 'matkhau1', role: 'customer' },
  { id: 3, name: 'Nam Lê', email: 'nam@shoplab.test', password: 'matkhau2', role: 'customer' },
];
const sessions = new Map();
const orders = [];

const send = (res, status, body, type = 'application/json; charset=utf-8') => {
  res.writeHead(status, { 'content-type': type, 'x-content-type-options': 'nosniff' });
  res.end(body === undefined ? '' : type.startsWith('application/json') ? JSON.stringify(body) : body);
};
const readJson = async (req) => {
  let raw = '';
  for await (const part of req) raw += part;
  return raw ? JSON.parse(raw) : {};
};
const currentUser = (req) => sessions.get((req.headers.authorization || '').replace(/^Bearer /, ''));

async function api(req, res, path, query) {
  const body = req.method === 'POST' ? await readJson(req) : null;

  if (path === '/api/health') return send(res, 200, { status: 'ok' });

  if (path === '/api/login' && req.method === 'POST') {
    if (!body.email || !body.password) return send(res, 400, { error: 'Thiếu email hoặc mật khẩu' });
    const user = users.find((u) => u.email === body.email && u.password === body.password);
    if (!user) return send(res, 401, { error: 'Email hoặc mật khẩu không đúng' });
    const token = randomUUID();
    sessions.set(token, user);
    return send(res, 200, { token, user: { id: user.id, name: user.name, role: user.role } });
  }
  if (path === '/api/products' && req.method === 'GET') {
    const q = (query.get('q') || '').toLowerCase();
    const items = products.filter((p) => (BUG.has('search') ? p.name.includes(q) : p.name.toLowerCase().includes(q)));
    return send(res, 200, { items, total: items.length });
  }

  const user = currentUser(req);
  if (!user) return send(res, 401, { error: 'Bạn cần đăng nhập' });

  if (path === '/api/orders' && req.method === 'GET') {
    return send(res, 200, { items: orders.filter((o) => o.userId === user.id) });
  }
  if (path === '/api/orders' && req.method === 'POST') {
    if (!Array.isArray(body.items) || !body.items.length) return send(res, 400, { error: 'Đơn phải có ít nhất một sản phẩm' });
    let total = 0;
    for (const { productId, qty } of body.items) {
      const p = products.find((x) => x.id === productId);
      if (!p) return send(res, 404, { error: 'Không có sản phẩm này' });
      if (!Number.isInteger(qty) || qty < 1) return send(res, 400, { error: 'Số lượng phải là số nguyên từ 1' });
      if (qty > p.stock) return send(res, 409, { error: `${p.name} chỉ còn ${p.stock}` });
      total += p.price * (BUG.has('qty') ? 1 : qty);
    }
    const order = { id: orders.length + 1, userId: user.id, items: body.items, total, status: 'pending' };
    orders.push(order);
    return send(res, 201, order);
  }
  const m = path.match(/^\/api\/orders\/(\d+)$/);
  if (m && req.method === 'GET') {
    const order = orders.find((o) => o.id === Number(m[1]));
    if (!order || (order.userId !== user.id && !BUG.has('idor'))) return send(res, 404, { error: 'Không có đơn hàng này' });
    return send(res, 200, order);
  }
  return send(res, 404, { error: 'Không có đường dẫn này' });
}

http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);
  try {
    if (url.pathname.startsWith('/api/')) return await api(req, res, url.pathname, url.searchParams);
    let page = await readFile(new URL('./index.html', import.meta.url), 'utf8');
    page = page.replace('__BUG__', JSON.stringify([...BUG]));
    return send(res, 200, page, 'text/html; charset=utf-8');
  } catch (e) {
    return send(res, e instanceof SyntaxError ? 400 : 500, { error: e instanceof SyntaxError ? 'JSON không hợp lệ' : 'Có lỗi phía máy chủ' });
  }
}).listen(PORT, () => console.log(`Cửa hàng chạy tại http://localhost:${PORT}`));
