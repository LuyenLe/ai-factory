import { rows } from './data.js';
let SQL = null, loading = null; const snaps = {};
const script = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => no(Error('Không tải được ' + src)); document.head.append(s); });
export function loadSql() {
  return loading || (loading = (async () => {
    try { await script('vendor/sql-wasm.js'); SQL = await window.initSqlJs({ locateFile: f => 'vendor/' + f }); }
    catch { await script('vendor/sql-asm.js'); SQL = await window.initSqlJs(); }
    return SQL;
  })());
}
export function freshDb(seed = 1) {
  if (!snaps[seed]) { const d = new SQL.Database(); d.run(rows(seed)); snaps[seed] = d.export(); d.close(); }
  return new SQL.Database(snaps[seed]);
}
export const all = (db, sql, p) => { const st = db.prepare(sql, p), o = []; while (st.step()) o.push(st.getAsObject()); st.free(); return o; };
export const table = (db, sql) => { const r = db.exec(sql); return r.length ? r.at(-1) : { columns: [], values: [] }; };
// So hai kết quả: đúng giá trị, bỏ qua thứ tự trừ khi đề yêu cầu
export function sameRows(a, b, ordered) {
  const k = r => r.values.map(v => v.map(x => typeof x === 'number' ? Math.round(x * 100) / 100 : x === null ? '∅' : String(x)).join('\u0001')), x = k(a), y = k(b);
  if (!ordered) { x.sort(); y.sort(); } return x.length === y.length && x.every((v, i) => v === y[i]);
}
export function explainSqlError(m) {
  const t = String(m?.message || m); let r;
  if ((r = t.match(/no such column: (\S+)/))) return `Không có cột "${r[1]}". Xem lại tên cột trong bảng bên cạnh. Nếu đó là chữ bạn muốn so sánh, hãy đặt trong nháy đơn: '${r[1]}'.`;
  if ((r = t.match(/no such table: (\S+)/))) return `Không có bảng "${r[1]}". Các bảng có sẵn: users, products, orders, order_items, reviews, coupons.`;
  if ((r = t.match(/ambiguous column name: (\S+)/))) return `Cột "${r[1]}" có ở cả hai bảng, máy không biết lấy bên nào. Ghi rõ tên bảng phía trước, ví dụ o.${r[1]}.`;
  if ((r = t.match(/near "([^"]*)": syntax error/))) return `Sai cú pháp ở gần chữ "${r[1]}". Thường là thiếu dấu phẩy, thừa dấu phẩy ngay trước đó, hoặc các mệnh đề sai thứ tự: SELECT, FROM, JOIN, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT.`;
  if (/incomplete input/.test(t)) return 'Câu lệnh chưa xong: có thể thiếu dấu đóng ngoặc hoặc thiếu vế sau.';
  if (/unrecognized token/.test(t)) return 'Có ký tự lạ, thường là dấu nháy chưa đóng.'; if (/misuse of aggregate/.test(t)) return 'Hàm gộp như COUNT, SUM không đặt trong WHERE được. Lọc trên kết quả gộp thì dùng HAVING.';
  if (/same number of result columns/.test(t)) return 'Hai vế của UNION phải có cùng số cột. ' + t; return t;
}
