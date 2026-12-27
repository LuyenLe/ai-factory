// Mô phỏng kiểm thử tải ngay trong trang. Đây là mô hình hàng đợi đóng (closed-loop)
// đơn giản và tất định: cùng kịch bản luôn cho cùng kết quả. Không gửi gì ra ngoài,
// không nhắm hệ thống thật — chỉ là dịch vụ giả lập để học cách đọc số đo hiệu năng.

// Thời gian phục vụ cơ bản của mỗi endpoint (mili giây).
export const ENDPOINTS = {
  '/api/products': 40,      // danh sách, nhẹ
  '/api/product': 30,       // chi tiết, nhẹ
  '/api/search': 150,       // tìm kiếm, nặng hơn
  '/api/orders': 90,        // tạo đơn
  '/api/login': 70,         // đăng nhập
  '/api/report': 500,       // báo cáo doanh thu, rất nặng (nút thắt điển hình)
};

// Chạy một kịch bản tải và trả về các số đo.
// s = { endpoint, vus, duration(giây), think(ms), capacity, timeout, regress, seed }
export function loadTest(s = {}) {
  const C = Math.max(1, s.capacity ?? 10);          // số luồng xử lý song song của máy chủ
  const T = s.timeout ?? 2000;                       // quá thời gian này coi như lỗi
  const dur = Math.min(Math.max(s.duration ?? 10, 1), 60) * 1000;
  const think = Math.max(0, s.think ?? 0);
  const vus = Math.max(1, Math.min(s.vus ?? 10, 500)); // số người dùng ảo
  const known = ENDPOINTS[s.endpoint];
  const base = (known ?? 100) * (s.regress ?? 1);    // regress: hệ số làm chậm để giả lập hồi quy
  let seed = (s.seed ?? 1) >>> 0 || 1;
  const rng = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;

  const slots = new Array(C).fill(0);   // thời điểm mỗi luồng rảnh
  const next = new Array(vus).fill(0);  // thời điểm mỗi người dùng ảo gửi yêu cầu kế
  const lat = []; let errors = 0, events = 0;

  for (;;) {
    if (++events > 500000) break;        // chặn chạy quá lâu
    let vi = -1, t = Infinity;
    for (let i = 0; i < vus; i++) if (next[i] < t) { t = next[i]; vi = i; }
    if (t >= dur) break;
    let si = 0; for (let i = 1; i < C; i++) if (slots[i] < slots[si]) si = i;
    const start = Math.max(t, slots[si]);
    const svc = base * (0.75 + 0.5 * rng());   // thời gian phục vụ dao động nhẹ
    const finish = start + svc;
    slots[si] = finish;
    const latency = finish - t;
    if (latency > T) errors++; else lat.push(latency);
    next[vi] = finish + think;
  }

  lat.sort((a, b) => a - b);
  const pct = p => lat.length ? lat[Math.min(lat.length - 1, Math.floor(p / 100 * lat.length))] : 0;
  const count = lat.length + errors;
  const round = x => Math.round(x);
  return {
    endpoint: s.endpoint || '(không rõ)', vus, duration: dur / 1000, capacity: C,
    count, ok: lat.length, errors, errorRate: count ? errors / count : 0,
    rps: Math.round(count / (dur / 1000) * 10) / 10,
    p50: round(pct(50)), p90: round(pct(90)), p95: round(pct(95)), p99: round(pct(99)),
    max: round(lat.length ? lat[lat.length - 1] : 0),
    avg: round(lat.length ? lat.reduce((a, b) => a + b, 0) / lat.length : 0),
  };
}

// Đọc kịch bản người học viết (một biểu thức đối tượng JavaScript).
export function parseScenario(text) {
  const t = String(text || '').trim(); if (!t) throw new Error('Chưa có kịch bản.');
  const o = new Function('"use strict";return (' + t + ')')();
  if (!o || typeof o !== 'object') throw new Error('Kịch bản phải là một đối tượng, ví dụ { endpoint: "/api/report", vus: 10, duration: 10 }.');
  return o;
}
