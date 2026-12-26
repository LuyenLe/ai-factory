// Dữ liệu giả lập của cửa hàng ShopLab. Mọi tên, email đều bịa.
const HO = ['Nguyễn', 'Trần', 'Lê', 'Phạm', 'Hoàng', 'Vũ', 'Đặng', 'Bùi', 'Đỗ', 'Ngô'], TEN = ['An', 'Bình', 'Chi', 'Dũng', 'Giang', 'Hà', 'Khoa', 'Linh', 'Minh', 'Ngọc', 'Phúc', 'Quân', 'Sơn', 'Trang', 'Vy'], TP = ['Hà Nội', 'Đà Nẵng', 'TP.HCM', 'Hải Phòng', 'Cần Thơ'];
const PROD = [['Bàn phím cơ K75', 890000, 14, 'phụ kiện'], ['Chuột không dây M2', 350000, 40, 'phụ kiện'], ['Tai nghe chụp tai A1', 1250000, 8, 'âm thanh'], ['Loa để bàn S3', 990000, 0, 'âm thanh'], ['Màn hình 24 inch', 2890000, 6, 'màn hình'], ['Màn hình 27 inch', 4590000, 3, 'màn hình'], ['Cáp sạc USB-C', 120000, 200, 'phụ kiện'], ['Giá đỡ laptop', 270000, 25, 'phụ kiện'], ['Webcam 1080p', 640000, 12, 'phụ kiện'], ['Micro thu âm', 1490000, 5, 'âm thanh'], ['Ổ cứng SSD 1TB', 1690000, 9, 'lưu trữ'], ['Thẻ nhớ 128GB', 310000, 60, 'lưu trữ']];
export const SCHEMA = `CREATE TABLE users(id INTEGER PRIMARY KEY, name TEXT, email TEXT, password_hash TEXT, role TEXT, city TEXT, created_at TEXT);
CREATE TABLE products(id INTEGER PRIMARY KEY, name TEXT, price INTEGER, stock INTEGER, category TEXT);
CREATE TABLE orders(id INTEGER PRIMARY KEY, user_id INTEGER, status TEXT, total INTEGER, coupon TEXT, created_at TEXT);
CREATE TABLE order_items(id INTEGER PRIMARY KEY, order_id INTEGER, product_id INTEGER, qty INTEGER, price INTEGER);
CREATE TABLE reviews(id INTEGER PRIMARY KEY, product_id INTEGER, user_id INTEGER, content TEXT);
CREATE TABLE coupons(code TEXT PRIMARY KEY, percent INTEGER, min_total INTEGER, expires_at TEXT, used INTEGER);`;
export const COLS = { users: 'id, name, email, password_hash, role, city, created_at', products: 'id, name, price, stock, category', orders: 'id, user_id, status, total, coupon, created_at', order_items: 'id, order_id, product_id, qty, price', reviews: 'id, product_id, user_id, content', coupons: 'code, percent, min_total, expires_at, used' };
const rng = s => () => (s = (s * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
// seed khác nhau cho ra dữ liệu khác nhau: dùng để bắt câu SQL viết cứng kết quả
export function rows(seed = 1) {
  const r = rng(seed * 7919), pick = a => a[Math.floor(r() * a.length)], pad = n => String(n).padStart(2, '0'), q = v => v === null ? 'NULL' : typeof v === 'number' ? v : `'${String(v).replace(/'/g, "''")}'`;
  const out = [], ins = (t, v) => out.push(`INSERT INTO ${t} VALUES(${v.map(q).join(',')});`), day = (m, d) => `2026-${pad(m)}-${pad(d)}`;
  ins('users', [1, 'Quản trị', 'admin@shoplab.test', 'h$admin123', 'admin', 'Hà Nội', '2025-01-01']); ins('users', [2, 'Lan Trần', 'lan@shoplab.test', 'h$matkhau1', 'customer', 'Hà Nội', '2025-11-20']); ins('users', [3, 'Nam Lê', 'nam@shoplab.test', 'h$matkhau2', 'customer', 'Đà Nẵng', '2026-01-05']);
  const U = seed === 1 ? 16 : 19; for (let i = 4; i <= U; i++) { const city = i % 6 === 5 ? null : pick(TP); ins('users', [i, `${pick(HO)} ${pick(TEN)}`, i === 12 ? 'khach07@shoplab.test' : `khach${pad(i)}@shoplab.test`, 'h$khach' + i, i === 9 ? 'staff' : 'customer', city, day(1 + Math.floor(r() * 9), 1 + Math.floor(r() * 28))]); }
  PROD.forEach((p, i) => ins('products', [i + 1, p[0], p[1] + (seed === 1 ? 0 : 10000 * Math.floor(r() * 9)), seed === 1 ? p[2] : Math.floor(r() * 30), p[3]]));
  let it = 1; const O = seed === 1 ? 30 : 36;
  for (let i = 1; i <= O; i++) {
    const uid = i <= 2 ? 2 : i === 3 ? 3 : 2 + Math.floor(r() * (U - 4)), st = i === 1 ? 'pending' : i === 2 ? 'paid' : i === 3 ? 'paid' : pick(['pending', 'paid', 'paid', 'shipped', 'shipped', 'cancelled']); let sum = 0; const n = 1 + Math.floor(r() * 3), seen = new Set();
    if (i !== 17) for (let k = 0; k < n; k++) { let p = 1 + Math.floor(r() * PROD.length); while (seen.has(p) || p === 10) p = 1 + p % PROD.length; seen.add(p); const qty = 1 + Math.floor(r() * 3), price = PROD[p - 1][1]; ins('order_items', [it++, i, p, qty, price]); sum += qty * price; }
    ins('orders', [i, i === 24 ? 99 : uid, st, i === 11 ? sum - 100000 : i === 17 ? 0 : sum, i % 7 === 0 ? 'GIAM10' : null, day(5 + Math.floor((i - 1) * 5 / O), 1 + Math.floor(r() * 28))]);
  }
  [[1, 2, 'Gõ êm, pin tốt.'], [1, 3, 'Hơi nặng nhưng chắc tay.'], [3, 2, 'Âm bass vừa đủ.'], [5, 4, 'Màu đẹp trong tầm giá.']].forEach((v, i) => ins('reviews', [i + 1, ...v]));
  ins('coupons', ['GIAM10', 10, 700000, '2027-12-31', 0]); ins('coupons', ['TET50', 50, 1000000, '2026-02-28', 0]); ins('coupons', ['MOTLAN', 20, 0, '2027-12-31', 0]);
  return SCHEMA + '\n' + out.join('\n');
}
