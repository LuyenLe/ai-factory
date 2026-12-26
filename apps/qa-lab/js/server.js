// Máy chủ ShopLab chạy ngay trong trang. Cờ lỗi (flags) bật từng lỗi để luyện tìm lỗi. Không có yêu cầu nào ra Internet.
import { freshDb, all } from './db.js';
export const BUGS = {
  qty_ignored: 'Tổng tiền không nhân số lượng', oversell: 'Cho đặt nhiều hơn tồn kho', coupon_edge: 'Mã giảm giá không áp dụng khi tổng đúng bằng mức tối thiểu', coupon_expired: 'Mã hết hạn vẫn dùng được', missing_200: 'Sản phẩm không tồn tại vẫn trả 200', qty_zero: 'Nhận số lượng 0 hoặc âm', cancel_shipped: 'Hủy được đơn đã giao', login_empty: 'Thiếu mật khẩu trả lỗi 500', price_string: 'Trường price trả về dạng chuỗi', no_201: 'Tạo đơn trả 200 thay vì 201', stock_kept: 'Đặt hàng xong không trừ kho', search_case: 'Tìm kiếm phân biệt hoa thường', cart_count: 'Số trên giỏ không tăng', login_silent: 'Sai mật khẩu nhưng không báo gì', total_ui: 'Tổng tiền trong giỏ hiển thị sai', slow: 'Máy chủ trả lời chậm', empty_msg: 'Không báo khi tìm không thấy', btn_soldout: 'Vẫn cho mua hàng đã hết', no_name: 'Đăng nhập xong không hiện tên', btn_order_dead: 'Bấm Đặt hàng nhưng không gửi đi',
  sqli: 'Ghép chuỗi vào câu SQL', idor: 'Xem được đơn của người khác', mass_assign: 'Tự đổi được vai trò qua /me', no_limit: 'Đăng nhập sai bao nhiêu lần cũng được', verbose: 'Lỗi lộ chi tiết hệ thống', leak_hash: 'Trả về mã băm mật khẩu', admin_open: 'Trang quản trị không kiểm tra quyền', enum_user: 'Thông báo lộ email có tồn tại hay không', xss: 'Hiển thị đánh giá không xử lý ký tự HTML', no_expire: 'Token vẫn dùng được sau khi đăng xuất', jwt_none: 'Chấp nhận token không chữ ký', jwt_weak: 'Khóa ký token dễ đoán', jwt_exp: 'Không kiểm tra hạn token', ssrf: 'Tải ảnh từ địa chỉ bất kỳ', cors: 'CORS tin mọi nguồn', csrf: 'Đổi email bằng cookie mà không có mã chống giả mạo', race: 'Mã dùng một lần bị dùng nhiều lần khi gửi đồng thời', idor_delete: 'Hủy được đơn của người khác', no_headers: 'Thiếu header bảo mật' };
/* SHA-256 và HMAC đồng bộ để ký token thật theo chuẩn HS256 */
const K = [], H0 = []; { let n = 2, c = 0; const fr = x => ((x - Math.floor(x)) * 4294967296) | 0; while (c < 64) { let p = true; for (let i = 2; i * i <= n; i++) if (n % i === 0) { p = false; break; } if (p) { if (c < 8) H0[c] = fr(Math.sqrt(n)); K[c++] = fr(Math.cbrt(n)); } n++; } }
function sha(b) { const l = b.length, w = new Uint32Array(64), n = ((l + 9 + 63) >> 6) << 6, m = new Uint8Array(n), h = H0.slice(); m.set(b); m[l] = 128; new DataView(m.buffer).setUint32(n - 4, l * 8); const v = new DataView(m.buffer), R = (x, k) => (x >>> k) | (x << (32 - k)); for (let o = 0; o < n; o += 64) { for (let i = 0; i < 16; i++) w[i] = v.getUint32(o + i * 4); for (let i = 16; i < 64; i++) { const a = w[i - 15], c = w[i - 2]; w[i] = w[i - 16] + (R(a, 7) ^ R(a, 18) ^ (a >>> 3)) + w[i - 7] + (R(c, 17) ^ R(c, 19) ^ (c >>> 10)); } let [a, c, d, e, f, g, x, y] = h; for (let i = 0; i < 64; i++) { const t = (y + (R(f, 6) ^ R(f, 11) ^ R(f, 25)) + ((f & g) ^ (~f & x)) + K[i] + w[i]) | 0, u = ((R(a, 2) ^ R(a, 13) ^ R(a, 22)) + ((a & c) ^ (a & d) ^ (c & d))) | 0; y = x; x = g; g = f; f = (e + t) | 0; e = d; d = c; c = a; a = (t + u) | 0; } [a, c, d, e, f, g, x, y].forEach((q, i) => h[i] = (h[i] + q) | 0); } const r = new Uint8Array(32), rv = new DataView(r.buffer); h.forEach((q, i) => rv.setInt32(i * 4, q)); return r; }
const enc = new TextEncoder(), cat = (a, b) => { const r = new Uint8Array(a.length + b.length); r.set(a); r.set(b, a.length); return r; };
export const hmac = (key, msg) => { let k = enc.encode(key); if (k.length > 64) k = sha(k); const i = new Uint8Array(64).fill(54), o = new Uint8Array(64).fill(92); k.forEach((x, j) => { i[j] ^= x; o[j] ^= x; }); return sha(cat(o, sha(cat(i, enc.encode(msg))))); };
export const b64 = v => btoa(String.fromCharCode(...(typeof v === 'string' ? enc.encode(v) : v))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
export const unb64 = s => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)));
export const signJwt = (p, secret, h = { alg: 'HS256', typ: 'JWT' }) => { const m = b64(JSON.stringify(h)) + '.' + b64(JSON.stringify(p)); return m + '.' + (h.alg === 'none' ? '' : b64(hmac(secret, m))); };
const GOOD = 'x9!Kd72-vQ_ptL0z@Rw5-mE8uYc3', TEXT = { 400: 'Bad Request', 401: 'Unauthorized', 403: 'Forbidden', 404: 'Not Found', 405: 'Method Not Allowed', 409: 'Conflict', 415: 'Unsupported Media Type', 422: 'Unprocessable Entity', 429: 'Too Many Requests', 500: 'Internal Server Error', 200: 'OK', 201: 'Created', 204: 'No Content' };
export class Server {
  constructor(flags = [], seed = 1) { this.f = new Set(flags); this.db = freshDb(seed); this.fail = {}; this.dead = new Set(); this.log = []; this.now = Date.parse('2026-12-27T09:00:00Z'); this.secret = this.f.has('jwt_weak') ? 'secret' : GOOD; }
  close() { this.db.close(); }
  token(u, ttl = 3600) { return signJwt({ sub: u.id, role: u.role, jti: (this.n = (this.n || 0) + 1), exp: Math.floor(this.now / 1000) + ttl }, this.secret); }
  auth(req) {
    const h = req.headers.authorization || '', t = h.replace(/^Bearer\s+/i, ''); if (!/^Bearer\s+\S/i.test(h) || t.split('.').length !== 3 || this.dead.has(t)) return null;
    try {
      const [a, b, c] = t.split('.'), hd = JSON.parse(unb64(a)), p = JSON.parse(unb64(b)); if (!(this.f.has('jwt_none') && String(hd.alg).toLowerCase() === 'none') && (hd.alg !== 'HS256' || c !== b64(hmac(this.secret, a + '.' + b)))) return null;
      if (!this.f.has('jwt_exp') && !(p.exp * 1000 > this.now)) return null; const u = all(this.db, 'SELECT * FROM users WHERE id=?', [p.sub])[0]; return u && { ...u, role: this.f.has('jwt_none') || this.f.has('jwt_weak') ? p.role : u.role, raw: t };
    } catch { return null; }
  }
  handle(req) {
    const headers = Object.fromEntries(Object.entries(req.headers || {}).map(([k, v]) => [k.toLowerCase(), String(v)])), url = new URL(req.path || '/', 'http://shoplab.test'), r = { method: (req.method || 'GET').toUpperCase(), headers, path: url.pathname.replace(/^\/api(?=\/)/, '').replace(/(.)\/$/, '$1'), q: url.searchParams, body: req.body };
    let out;
    try { if (typeof r.body === 'string' && r.body.trim()) { try { r.body = JSON.parse(r.body); } catch { out = this.r(400, { error: 'JSON không hợp lệ' }); } } else if (typeof r.body === 'string') r.body = undefined; out = out || this.route(r); }
    catch (e) { out = this.r(500, this.f.has('verbose') || this.f.has('sqli') ? { error: (this.lastSql ? 'SQLITE_ERROR: ' : 'TypeError: ') + e.message, query: this.lastSql, at: this.lastSql ? 'at ProductRepo.search (/srv/shoplab/src/repo/product.js:42)' : 'at login (/srv/shoplab/src/routes/auth.js:27)' } : { error: 'Có lỗi phía máy chủ', ref: 'E-1042' }); }
    const h = { 'content-type': 'application/json; charset=utf-8', ...(this.f.has('no_headers') ? { server: 'Express/4.16.1', 'x-powered-by': 'Express' } : { 'x-content-type-options': 'nosniff', 'strict-transport-security': 'max-age=31536000', 'content-security-policy': "default-src 'self'" }), ...out.headers };
    if (headers.origin) { if (this.f.has('cors')) { h['access-control-allow-origin'] = headers.origin; h['access-control-allow-credentials'] = 'true'; } else if (headers.origin === 'https://shoplab.test') h['access-control-allow-origin'] = headers.origin; }
    const res = { status: out.status, statusText: TEXT[out.status] || '', headers: h, body: out.status === 204 ? '' : out.body, ms: 40 + (JSON.stringify(req).length * 7) % 90 }; this.log.push({ m: r.method, p: r.path + url.search, s: out.status }); return JSON.parse(JSON.stringify(res));
  }
  r(status, body, headers = {}) { return { status, body, headers }; }
  pub(u) { const o = { id: u.id, name: u.name, email: u.email, role: u.role, city: u.city }; if (this.f.has('leak_hash')) o.password_hash = u.password_hash; return o; }
  route(q) {
    const F = this.f, { method: m, path: p, body: b } = q, R = (...a) => this.r(...a); let x; const need = f => { const u = this.auth(q); return u ? f(u) : R(401, { error: 'Bạn cần đăng nhập' }); };
    if (p === '/health') return R(200, { status: 'ok' });
    if (p === '/login') {
      if (m !== 'POST') return R(405, { error: 'Chỉ nhận POST' }); if (!b || typeof b !== 'object' || !b.email || !b.password) { if (F.has('login_empty') && b?.email) throw Error('Cannot read properties of undefined'); return R(400, { error: 'Thiếu email hoặc mật khẩu' }); }
      const k = String(b.email).toLowerCase(); if (!F.has('no_limit') && (this.fail[k] || 0) >= 5) return R(429, { error: 'Bạn thử quá nhiều lần. Đợi 15 phút.' }, { 'retry-after': '900' });
      let u; if (F.has('sqli')) { this.lastSql = `SELECT * FROM users WHERE email='${b.email}' AND password_hash='h$${b.password}'`; u = all(this.db, this.lastSql)[0]; } else { u = all(this.db, 'SELECT * FROM users WHERE lower(email)=? ORDER BY id', [k])[0]; if (u && u.password_hash !== 'h$' + b.password) { this.fail[k] = (this.fail[k] || 0) + 1; return R(401, { error: F.has('enum_user') ? 'Mật khẩu không đúng' : 'Email hoặc mật khẩu không đúng' }); } }
      if (!u) { this.fail[k] = (this.fail[k] || 0) + 1; return R(401, { error: F.has('enum_user') ? 'Email này chưa đăng ký' : 'Email hoặc mật khẩu không đúng' }); } this.fail[k] = 0; return R(200, { token: this.token(u), user: this.pub(u) });
    }
    if (p === '/logout' && m === 'POST') return need(u => { if (!F.has('no_expire')) this.dead.add(u.raw); return R(204); });
    if (p === '/products' && m === 'GET') {
      const s = q.q.get('q') || '', c = q.q.get('category'), mx = q.q.get('max_price'), pg = q.q.get('page') ?? '1', li = q.q.get('limit') ?? '20'; if (!/^\d+$/.test(pg) || +pg < 1 || !/^\d+$/.test(li) || +li < 1 || +li > 100) return R(400, { error: 'page phải từ 1, limit từ 1 đến 100' }); if (mx !== null && !/^\d+$/.test(mx)) return R(400, { error: 'max_price phải là số' });
      let a; if (F.has('sqli')) { this.lastSql = `SELECT id, name, price, stock, category FROM products WHERE name LIKE '%${s}%'`; a = all(this.db, this.lastSql); } else { a = all(this.db, 'SELECT * FROM products'); a = a.filter(z => F.has('search_case') ? z.name.includes(s) : z.name.toLowerCase().includes(s.toLowerCase())); }
      if (c) a = a.filter(z => z.category === c); if (mx) a = a.filter(z => z.price <= +mx); const total = a.length; a = a.slice((pg - 1) * li, pg * li); if (F.has('price_string')) a = a.map(z => ({ ...z, price: String(z.price) })); return R(200, { items: a, total, page: +pg });
    }
    if ((x = p.match(/^\/products\/([^/]+)$/)) && m === 'GET') { if (!/^\d+$/.test(x[1])) return R(400, { error: 'Mã sản phẩm phải là số' }); const z = all(this.db, 'SELECT * FROM products WHERE id=?', [+x[1]])[0]; if (!z) return F.has('missing_200') ? R(200, null) : R(404, { error: 'Không có sản phẩm này' }); if (F.has('price_string')) z.price = String(z.price); return R(200, z); }
    if ((x = p.match(/^\/products\/(\d+)\/reviews$/))) {
      if (m === 'GET') return R(200, { items: all(this.db, 'SELECT r.id, r.content, u.name AS author FROM reviews r JOIN users u ON u.id=r.user_id WHERE product_id=? ORDER BY r.id', [+x[1]]) });
      if (m === 'POST') return need(u => { const t = b?.content; if (typeof t !== 'string' || !t.trim() || t.length > 500) return R(400, { error: 'Nội dung từ 1 đến 500 ký tự' }); this.db.run('INSERT INTO reviews(product_id,user_id,content) VALUES(?,?,?)', [+x[1], u.id, t]); return R(201, { id: all(this.db, 'SELECT max(id) i FROM reviews')[0].i, content: t }); });
    }
    if (p === '/me') return need(u => {
      if (m === 'GET') return R(200, this.pub(u)); if (m !== 'PUT' && m !== 'PATCH') return R(405, { error: 'Chỉ nhận GET, PUT' }); if (!b || typeof b !== 'object') return R(400, { error: 'Thiếu nội dung' });
      if ('name' in b && (typeof b.name !== 'string' || !b.name.trim() || b.name.length > 50)) return R(400, { error: 'Tên từ 1 đến 50 ký tự' }); for (const k of ['name', 'city', ...(F.has('mass_assign') ? ['role'] : [])]) if (k in b) this.db.run(`UPDATE users SET ${k}=? WHERE id=?`, [String(b[k]), u.id]); return R(200, this.pub(all(this.db, 'SELECT * FROM users WHERE id=?', [u.id])[0]));
    });
    if (p === '/me/email' && m === 'POST') {
      const ck = /session=(\d+)/.exec(q.headers.cookie || ''); if (!ck) return R(401, { error: 'Bạn cần đăng nhập' }); if (!F.has('csrf') && (q.headers.origin !== 'https://shoplab.test' || q.headers['x-csrf-token'] !== 'c-' + ck[1])) return R(403, { error: 'Mã chống giả mạo không hợp lệ' }); this.db.run('UPDATE users SET email=? WHERE id=?', [String(b?.email || ''), +ck[1]]); return R(200, { email: b?.email });
    }
    if (p === '/orders') return need(u => {
      if (m === 'GET') return R(200, { items: all(this.db, 'SELECT * FROM orders WHERE user_id=? ORDER BY id', [u.id]) }); if (m !== 'POST') return R(405, { error: 'Chỉ nhận GET, POST' });
      if (!b || !Array.isArray(b.items) || !b.items.length) return R(400, { error: 'Đơn phải có ít nhất một sản phẩm' }); let sum = 0; const L = [];
      for (const it of b.items) { const z = all(this.db, 'SELECT * FROM products WHERE id=?', [+it.product_id || 0])[0]; if (!z) return R(404, { error: `Không có sản phẩm ${it.product_id}` }); if (!Number.isInteger(it.qty) || (it.qty < 1 && !F.has('qty_zero'))) return R(400, { error: 'Số lượng phải là số nguyên từ 1' }); if (it.qty > z.stock && !F.has('oversell')) return R(409, { error: `${z.name} chỉ còn ${z.stock}` }); sum += z.price * (F.has('qty_ignored') ? 1 : it.qty); L.push([z, it.qty]); }
      let disc = 0; if (b.coupon) { const c = all(this.db, 'SELECT * FROM coupons WHERE code=?', [String(b.coupon)])[0]; if (!c) return R(400, { error: 'Mã giảm giá không tồn tại' }); if (c.expires_at < new Date(this.now).toISOString().slice(0, 10) && !F.has('coupon_expired')) return R(400, { error: 'Mã giảm giá đã hết hạn' }); if (sum < c.min_total || (F.has('coupon_edge') && sum === c.min_total)) return R(400, { error: `Đơn tối thiểu ${c.min_total} để dùng mã này` }); if (c.code === 'MOTLAN' && c.used) return R(409, { error: 'Mã này đã được dùng' }); disc = Math.round(sum * c.percent / 100); if (!this.hold) this.db.run('UPDATE coupons SET used=used+1 WHERE code=?', [c.code]); }
      const id = all(this.db, 'SELECT max(id)+1 i FROM orders')[0].i; this.db.run('INSERT INTO orders VALUES(?,?,?,?,?,?)', [id, u.id, 'pending', sum - disc, b.coupon || null, '2026-12-27']); for (const [z, n] of L) { this.db.run('INSERT INTO order_items(order_id,product_id,qty,price) VALUES(?,?,?,?)', [id, z.id, n, z.price]); if (!F.has('stock_kept')) this.db.run('UPDATE products SET stock=stock-? WHERE id=?', [n, z.id]); }
      return R(F.has('no_201') ? 200 : 201, { id, status: 'pending', subtotal: sum, discount: disc, total: sum - disc }, { location: '/orders/' + id });
    });
    if ((x = p.match(/^\/orders\/(\d+)$/))) return need(u => {
      const o = all(this.db, 'SELECT * FROM orders WHERE id=?', [+x[1]])[0]; const mine = o && (o.user_id === u.id || u.role === 'admin');
      if (m === 'GET') { if (!o || (!mine && !F.has('idor'))) return R(404, { error: 'Không có đơn hàng này' }); return R(200, { ...o, items: all(this.db, 'SELECT product_id, qty, price FROM order_items WHERE order_id=?', [o.id]) }); }
      if (m === 'DELETE') { if (!o || (!mine && !F.has('idor_delete'))) return R(404, { error: 'Không có đơn hàng này' }); if (o.status !== 'pending' && !(F.has('cancel_shipped'))) return R(409, { error: 'Chỉ hủy được đơn đang chờ' }); this.db.run("UPDATE orders SET status='cancelled' WHERE id=?", [o.id]); return R(204); } return R(405, { error: 'Chỉ nhận GET, DELETE' });
    });
    if (p === '/admin/users' && m === 'GET') return need(u => u.role === 'admin' || F.has('admin_open') ? R(200, { items: all(this.db, 'SELECT * FROM users').map(z => this.pub(z)) }) : R(403, { error: 'Bạn không có quyền xem trang này' }));
    if (p === '/import-image' && m === 'POST') return need(() => {
      let h; try { h = new URL(b?.url); } catch { return R(400, { error: 'url không hợp lệ' }); } const inner = /^(localhost|127\.|10\.|192\.168\.|169\.254\.|0\.0\.0\.0|\[::1\])/.test(h.hostname);
      if (!F.has('ssrf') && (inner || h.protocol !== 'https:' || h.hostname !== 'img.shoplab.test')) return R(400, { error: 'Chỉ nhận ảnh từ https://img.shoplab.test' });
      if (h.hostname === '169.254.169.254') return R(200, { fetched: h.href, content: h.pathname.includes('credentials') ? '{"AccessKeyId":"GIA-LAP-KEY","SecretAccessKey":"gia-lap-khong-dung-duoc"}' : 'latest/meta-data/iam/security-credentials/shoplab-role' }); if (/^(localhost|127\.0\.0\.1)$/.test(h.hostname)) return R(200, { fetched: h.href, content: h.port === '9000' ? 'ShopLab internal admin: flush-cache, export-users' : 'connection refused' }); return R(200, { fetched: h.href, content: '(dữ liệu ảnh)' });
    });
    return R(404, { error: 'Không có đường dẫn này' });
  }
  // Gửi nhiều yêu cầu cùng lúc: khi bật lỗi race, mọi yêu cầu đọc trạng thái mã trước khi có yêu cầu nào kịp ghi
  together(reqs) { if (!this.f.has('race')) return reqs.map(r => this.handle(r)); this.hold = true; const o = reqs.map(r => this.handle(r)); this.hold = false; reqs.forEach((r, i) => { const c = (typeof r.body === 'string' ? JSON.parse(r.body) : r.body)?.coupon; if (c && o[i].status < 300) this.db.run('UPDATE coupons SET used=used+1 WHERE code=?', [c]); }); return o; }
}
