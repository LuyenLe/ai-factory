/* Khung khai báo nội dung và lời đọc. Dùng chung cho trình duyệt và cho công cụ chạy bằng node. */
const CAU = [], BAIS = [], HOCS = [];
const LOAI = { tn: 'Thành ngữ', tu: 'Tục ngữ', cd: 'Ca dao' }, LOAIS = ['tn', 'tu', 'cd'];
const CHUDE = { ta: 'Ví von, miêu tả', gd: 'Gia đình', noi: 'Lời ăn tiếng nói', dv: 'Con vật', thn: 'Trời đất, mùa màng', net: 'Nết người', yeu: 'Yêu thương, đoàn kết', chi: 'Ý chí, kiên trì', on: 'Biết ơn', hoc: 'Học hành, thầy cô', ban: 'Bạn bè', nong: 'Nhà nông', que: 'Quê hương', luoi: 'Thói quen nên tránh', dung: 'Dũng cảm', can: 'Cẩn thận', doi: 'Cặp trái nghĩa', nghi: 'Suy nghĩ' };
/* chủ đề gần nhau: không lấy câu của nhau làm đáp án nhiễu, vì có thể cùng đúng */
const GAN = [['yeu', 'gd', 'on', 'ban', 'que'], ['chi', 'hoc', 'dung', 'luoi', 'nghi', 'net', 'can'], ['on', 'hoc'], ['net', 'noi', 'gd'], ['thn', 'nong', 'que'], ['ta', 'que', 'thn'], ['dv', 'net', 'nghi'], ['doi', 'chi', 'dung', 'net'], ['noi', 'ban', 'yeu']];
const gan = (a, b) => a === b || GAN.some(g => g.includes(a) && g.includes(b));
/* BAI: kho câu xếp theo chủ đề (chủ đề dùng để chọn đáp án nhiễu). LOP: bài học, mỗi bài một loại câu, xem bai.js */
function BAI(b) { for (const d of b.ds) { d.l = b.l; d.c = b.c; CAU.push(d); } }
function LOP(l, k, t, ms) { const id = k + l + BAIS.filter(x => x.l === l && x.k === k).length, ds = ms.split(' ').map(i => CAU.find(d => d.i === i) || { i, lac: 1 }); BAIS.push({ id, l, k, t, ds }); for (const d of ds) { d.l = l; d.b = id; } }
/* sáu mục học trên trang chủ */
const MUC = { tn: { c: 'nghi', t: 'Thành ngữ', y: 'Cụm từ có sẵn, ghép vào câu nói cho hay.', h: 'voi' }, tu: { c: 'sach', t: 'Tục ngữ', y: 'Câu ngắn trọn ý, dạy ta một điều hay.', h: 'den' }, cd: { c: 'cay', t: 'Ca dao', y: 'Câu thơ dân gian, đọc lên như hát.', h: 'co' }, cau: { c: 'bang', t: 'Ngữ pháp', y: 'Biết từng kiểu câu, đặt dấu câu cho đúng.', h: 'muc' }, van: { c: 'ghi', t: 'Viết văn hay', y: 'Luyện câu hay và viết đủ kiểu bài của từng lớp.', h: 'but' }, doc: { c: 'soi', t: 'Đọc hiểu', y: 'Đọc truyện, thơ, bài kiến thức rồi hiểu cho thật sâu.', h: 'sach' } };
function HOC(h) { HOCS.push(h); }
/* Bài "Thành ngữ, tục ngữ hay ca dao" lấy bài tập từ chính kho câu */
const nganHang = h => h.khoLoai ? CAU.filter(d => !d.mo && d.l <= 4).map(d => [d.s, LOAIS.indexOf(d.k), { tn: 'Đây là cụm từ có sẵn, ta ghép vào câu của mình.', tu: 'Đây là một câu ngắn trọn ý, có lời khuyên hoặc kinh nghiệm.', cd: 'Đây là câu thơ dân gian, có vần và nhịp, hát lên được.' }[d.k], d.i]) : h.b;

/* ---- lời đọc ---- */
const LOI = { /* câu khen: đều là câu đã được duyệt ở app toán */
  khen: ['Đúng rồi! Con suy luận rất chính xác.', 'Chính xác! Cách nghĩ của con rất rõ ràng.', 'Tuyệt! Con đang tiến bộ rất nhanh.', 'Hoan hô! Con vừa chinh phục thêm một bài.', 'Chuẩn rồi! Con hiểu bài rất chắc.', 'Giỏi quá! Con tập trung thật tốt.', 'Thật đáng khen! Con làm bài rất cẩn thận.', 'Chính xác! Con đang học rất tốt.'],
  lan2: ['Tuyệt! Con kiên trì nên đã làm được.', 'Giỏi lắm! Con biết nghĩ lại và tìm ra cách đúng.', 'Đúng rồi! Con không bỏ cuộc và đã tìm ra.', 'Hay quá! Con đã tự sửa được chỗ sai.'],
  lai: ['Chưa đúng rồi. Không sao, con thử lại nhé.', 'Chưa đúng. Con đọc lại câu hỏi một lần nữa xem.', 'Chưa đúng. Con nghĩ thêm một chút nhé.'],
  xem: ['Mình cùng xem lại nhé.'], chao: ['Chào con! Cô giáo Vành Khuyên kể cho con nghe nhé.'], theo: ['Bây giờ con đọc to theo cô nhé.'],
  tinh: ['Câu nào hợp với tình huống này?'], nghia: ['Câu này có nghĩa là gì?'], trong: ['Con chọn từ còn thiếu.'], xep: ['Con xếp lại cho đúng câu.'], xemtranh: ['Bức tranh này nói về câu nào?'], thuoc: ['Con nhìn tranh và đọc to cả câu. Đọc xong thì bấm xem lại.'], loai: ['Câu này là thành ngữ, tục ngữ hay ca dao?'], kieu: ['Con chọn câu trả lời đúng nhất.'],
  /* lời dẫn cho chế độ quay video */
  vchao: ['Chào các con! Cô giáo Vành Khuyên đây.'], vdo: ['Đố các con, câu nào hợp với tình huống này?'], vday: ['Đáp án là câu này.'], vdoc: ['Các con đọc to theo cô nhé.'], vvd: ['Mình cùng làm thử nhé.'], vnua: ['Thêm một câu nữa nào.'], vcau: ['Câu cuối dành cho các con. Các con viết đáp án vào phần bình luận nhé!'], vket: ['Hẹn gặp các con ở bài học sau!'] };
const SO = 'không một hai ba bốn năm sáu bảy tám chín mười'.split(' ');
const docSo = n => n <= 10 ? SO[n] : n < 20 ? 'mười ' + (n === 15 ? 'lăm' : SO[n - 10]) : n < 100 ? SO[Math.floor(n / 10)] + ' mươi' + (n % 10 ? ' ' + ({ 1: 'mốt', 5: 'lăm' }[n % 10] || SO[n % 10]) : '') : n === 100 ? 'một trăm' : String(n);
const loiDoc = t => t.replace(/THÔNG BÁO/g, 'Thông báo').replace(/ \/ /g, ', ').replace(/ \| /g, ' ').replace(/[“”"()]/g, '').replace(/\s*(…|\.\.\.)\s*/g, ', ').replace(/\d+/g, n => docSo(+n)).replace(/^, /, '').replace(/ ,/g, ',').replace(/([.?!:]),/g, '$1').replace(/:\s*,/g, ':').replace(/\s+/g, ' ').trim().replace(/[^.?!]$/, '$&.').replace(/^./, c => c.toUpperCase());
/* mọi đoạn cần thu: gói -> { khoá: lời } */
function mucLuc() { const g = { chung: {} };
  for (const k in LOI) LOI[k].forEach((t, i) => g.chung[k + i] = loiDoc(t));
  for (const d of CAU) { const o = g[d.i] = {}; for (const k of 'stndvh') if (d[k]) o[d.i + '.' + k] = loiDoc(d[k]); }
  for (const h of HOCS) { const o = g['h_' + h.i] = {}, p = (k, t) => { if (t) o[h.i + '.' + k] = loiDoc(t); };
    p('y', h.y); p('meo', h.meo); p('hoi', h.hoi); p('de', h.de); if (h.doan) p('doan', h.doan[1]); h.mau.forEach(([a, b], i) => { p('a' + i, a); p('b' + i, b); });
    if (!h.khoLoai) h.b.forEach((b, i) => { p('q' + i, b[0]); p('w' + i, b[2]); }); else ['tn', 'tu', 'cd'].forEach((k, i) => p('w' + i, nganHang(h).find(b => b[1] === i)[2])); }
  return g; }
if (typeof module !== 'undefined') module.exports = {};
