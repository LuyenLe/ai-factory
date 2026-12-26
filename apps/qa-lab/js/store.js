// Lưu tiến độ: ghi ngay vào trình duyệt, và đồng bộ riêng tư qua tài khoản khi trang cho phép.
export function createStore(key, blank, merge) {
  let s = blank(), ref = null, timer = 0, remoteOk = false;
  const subs = new Set();
  try { const v = JSON.parse(localStorage.getItem(key) || 'null'); if (v) s = merge(blank(), v); } catch {}
  const local = () => { try { localStorage.setItem(key, JSON.stringify(s)); } catch {} };
  async function push() {
    if (!ref || !remoteOk) return;
    try { await ref.set(JSON.parse(JSON.stringify(s))); } catch {}
  }
  const save = () => { local(); clearTimeout(timer); timer = setTimeout(push, 1500); subs.forEach(f => f(s)); };
  async function connect() {
    try {
      const use = window.claude?.use; if (!use) return;
      const [db, user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]);
      if (!db || !user) return;
      const id = await user.id(); if (!id) return;
      ref = db.doc(`data/users/${id}/${key}`);
      const snap = await ref.get();
      if (snap.metadata?.fromCache && !snap.exists) return;   // chưa chắc máy chủ trống: không ghi đè
      remoteOk = true;
      if (snap.exists) { s = merge(s, JSON.parse(JSON.stringify(snap.data()))); local(); subs.forEach(f => f(s, true)); }
      push();
    } catch {}
  }
  connect();
  addEventListener('pagehide', () => { local(); push(); });
  return {
    get s() { return s; }, save, onChange: f => subs.add(f),
    synced: () => remoteOk,
    replace(v) { s = merge(blank(), v); save(); },
    reset() { s = blank(); save(); },
  };
}
// Gộp hai bảng {id: {..., t}}: bản ghi mới hơn thắng.
export const newer = (a = {}, b = {}) => {
  const o = { ...a };
  for (const k in b) if (!o[k] || (b[k].t || 0) > (o[k].t || 0)) o[k] = b[k];
  return o;
};
export const today = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export function streak(days) {
  let n = 0; const d = new Date();
  if (!days[today(d)]) d.setDate(d.getDate() - 1);
  while (days[today(d)]) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
// Ôn ngắt quãng: hộp càng cao thì càng lâu mới hỏi lại.
export const GAPS = [0, 1, 3, 7, 16, 35, 90];
export function grade(card, g) {           // g: 0 quên, 1 khó, 2 nhớ
  const b = g === 0 ? 0 : g === 1 ? Math.max(1, card.b || 0) : Math.min(GAPS.length - 1, (card.b || 0) + 1);
  const d = new Date(); d.setDate(d.getDate() + GAPS[b]);
  return { ...card, b, due: today(d), t: Date.now() };
}
