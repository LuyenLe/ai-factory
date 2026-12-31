/* Kiểm tra nội dung: node kiemtra.js   (thêm chữ "im" để bỏ qua phần giọng đọc) */
const { CAU, BAIS, HOCS, LOAI, CHUDE, HINH, NEN, gan, mucLuc, nganHang } = require('./cong-cu/nap'), fs = require('fs');
let loi = 0; const bao = (a, b) => { loi++; console.log('✗', a, b); };
const trung = a => a.filter((x, i) => a.indexOf(x) !== i);
trung([...CAU, ...HOCS].map(x => x.i)).forEach(i => bao(i, 'trùng mã')); trung(CAU.map(x => x.s)).forEach(i => bao(i, 'trùng câu')); trung(CAU.map(x => x.h)).forEach(i => bao(i, 'trùng tình huống'));
for (const b of BAIS) { if (b.ds.length < 2 || b.ds.length > 4) bao(b.id, 'phải có 2 đến 4 câu'); b.ds.forEach(d => d.lac ? bao(b.id, 'không có câu ' + d.i) : d.k !== b.k && bao(b.id, d.i + ' khác loại')); }
trung(BAIS.flatMap(b => b.ds.map(d => d.i))).forEach(i => bao(i, 'nằm ở hai bài')); CAU.forEach(d => d.b || bao(d.i, 'chưa thuộc bài nào'));
for (const d of CAU) {
  for (const k of ['s', 'n', 'd', 'v', 'h', 'g', 'a']) if (!d[k]) bao(d.i, 'thiếu ' + k);
  if (!LOAI[d.k]) bao(d.i, 'loại lạ'); if (!CHUDE[d.c]) bao(d.i, 'chủ đề lạ ' + d.c);
  const g = d.g.split('|'); if (g.length !== 3 || new Set(g).size !== 3) bao(d.i, 'từ trống ' + d.g); if (d.s.split(g[0]).length < 2) bao(d.i, 'không thấy từ "' + g[0] + '" trong câu');
  const tu = d.s.toLowerCase().split(/[\s,/]+/); (d.r || '').split(/[\s-]+/).filter(Boolean).forEach(w => tu.includes(w.toLowerCase()) || bao(d.i, 'vần lạ ' + w));
  if (d.k === 'cd') d.s.split(' / ').forEach((x, i) => { const n = x.split(/\s+/).length; if (n !== (i % 2 ? 8 : 6)) console.log('  lưu ý', d.i, 'dòng', i + 1, 'có', n, 'tiếng'); });
  const chinh = d.s.toLowerCase().split(/[,/]/).map(x => x.trim()); if (d.h.toLowerCase().includes(d.s.toLowerCase())) bao(d.i, 'tình huống lộ câu');
  const [nen, ...ds] = d.a.split('|'); if (!NEN[nen]) bao(d.i, 'nền lạ ' + nen); ds.forEach(x => { const [n, ...p] = x.split(' '); if (!HINH[n]) bao(d.i, 'hình lạ ' + n); if (p.slice(0, 3).some(q => isNaN(q))) bao(d.i, 'toạ độ ' + x); });
  if (CAU.filter(x => x.l <= Math.max(d.l, 1) && !gan(x.c, d.c)).length < 6) bao(d.i, 'ít câu nhiễu');
}
for (const h of HOCS) {
  if (h.mau.length < 2 || !h.meo || !h.y) bao(h.i, 'thiếu phần dạy'); if (h.p === 'van' && !(h.de && h.goi)) bao(h.i, 'thiếu đề viết'); const B = nganHang(h); if (B.length < 6) bao(h.i, 'ít bài tập'); trung(B.map(b => b[0] + (Array.isArray(b[1]) ? b[1][0] : ''))).forEach(x => bao(h.i, 'trùng bài ' + x));
  B.forEach((b, i) => { if (!b[2]) bao(h.i, i + ' thiếu lời giảng'); if (h.cham ? !(b[1] < b[0].split('|').length) : h.nhan ? !(b[1] in h.nhan) : !(Array.isArray(b[1]) && b[1].length >= 3 && new Set(b[1]).size === b[1].length)) bao(h.i, 'đáp án sai kiểu, bài ' + i); });
  if (h.nhan) h.nhan.forEach((n, i) => B.some(b => b[1] === i) || bao(h.i, 'không có bài cho nhãn ' + n));
}
const g = mucLuc(); let n = 0, thieu = 0;
for (const k in g) { n += Object.keys(g[k]).length; for (const x of Object.values(g[k])) if (/[<>{}|…]|\d|undefined/.test(x)) bao(k, 'lời đọc lạ: ' + x); if (!process.argv.includes('im')) { const f = `${__dirname}/site/giong/${k}.js`, t = fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : ''; for (const j in g[k]) if (!t.includes(`"${j}":`)) thieu++; } }
if (thieu) bao('giọng', 'thiếu ' + thieu + ' đoạn');
console.log(`${CAU.length} câu, ${BAIS.length} bài, ${HOCS.length} bài về câu và viết văn, ${HOCS.reduce((s, h) => s + (h.khoLoai ? 0 : h.b.length), 0)} bài tập, ${n} đoạn đọc, ${Object.values(g).flatMap(Object.values).join('').length} ký tự. ${loi ? loi + ' lỗi' : 'Không có lỗi'}`);
process.exit(loi ? 1 : 0);
