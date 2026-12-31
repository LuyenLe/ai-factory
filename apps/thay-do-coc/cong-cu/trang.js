/* Mở app ở chế độ quay trên đồng hồ giả (mỗi bước 1/30 giây), dùng chung cho quay.js và soat_phim.js.
   const T = await require('./trang').mo({ kho: 'doc' }); const p = await T.phim('c:maisat', trước_khi_chạy?, tham_số?); await T.dong() */
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const FPS = 30, ms = 1000 / FPS, goc = process.env.SITE || path.join(__dirname, '../site');
const loai = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html' };
function dongHoGia() {
  localStorage['thay-do-coc-v1'] = JSON.stringify({ K: { q: { id: 'q', n: 'Quay', g: 5, aud: false, mute: true } }, cur: 'q' });
  const that = { st: setTimeout.bind(window), ct: clearTimeout.bind(window), raf: requestAnimationFrame.bind(window), pn: performance.now.bind(performance), dn: Date.now }; let bat = false, t = 0, so = 1e6, doi = 0; const L = new Map(), goc0 = Date.now(), tieng = [];
  window.setTimeout = (f, ms = 0, ...a) => { if (!bat) return that.st(f, ms, ...a); L.set(++so, { luc: t + Math.max(0, +ms || 0), f: () => f(...a) }); return so; }; window.clearTimeout = i => L.delete(i) || that.ct(i);
  window.requestAnimationFrame = f => { if (!bat) return that.raf(f); L.set(++so, { luc: t + 1000 / 30 - .01, f: () => f(t) }); return so; }; performance.now = () => bat ? t : that.pn(); Date.now = () => bat ? goc0 + t : that.dn();
  let hat = 7; Math.random = () => { hat = (hat * 1103515245 + 12345) % 2147483648; return hat / 2147483648; };
  Object.defineProperty(navigator, 'wakeLock', { value: undefined }); Element.prototype.requestFullscreen = () => Promise.resolve();
  const ce = document.createElement.bind(document); document.createElement = (n, o) => { const e = ce(n, o); if (n === 'script') { doi++; const x = () => doi--; e.addEventListener('load', x); e.addEventListener('error', x); } return e; };
  const AC = AudioContext.prototype, cu = Object.getOwnPropertyDescriptor(BaseAudioContext.prototype, 'currentTime').get; Object.defineProperty(AC, 'currentTime', { get() { return bat ? t / 1000 : cu.call(this); } });
  const gm = BaseAudioContext.prototype.decodeAudioData; AC.decodeAudioData = function (b, ok, no) { doi++; const p = gm.call(this, b); p.then(a => { ok?.(a); }, e => no?.(e)).finally(() => that.st(() => doi--, 0)); return p; };
  AC.createBufferSource = () => ({ connect: x => x, stop() {}, start(luc, o = 0, d) { const sr = this_.sampleRate, x = this_.getChannelData(0).subarray(Math.round(o * sr), Math.round((o + d) * sr)), i = new Int16Array(x.length); for (let j = 0; j < i.length; j++) i[j] = Math.max(-1, Math.min(1, x[j])) * 32767; const u = new Uint8Array(i.buffer); let z = ''; for (let j = 0; j < u.length; j += 8192) z += String.fromCharCode(...u.subarray(j, j + 8192)); tieng.push({ luc: luc * 1000, sr, pcm: btoa(z) }); }, set buffer(b) { this_ = b; } }); let this_;
  const lang = async () => { do { await new Promise(r => that.st(r, 0)); } while (doi > 0); };
  const thay = new WeakMap(), hinh = () => { for (const a of document.getAnimations()) { let s = thay.get(a); if (s === 'xong') continue; if (s === undefined) { a.pause(); thay.set(a, s = t); } const c = t - s, e = a.effect.getComputedTiming().endTime; if (c >= e) { a.finish(); thay.set(a, 'xong'); } else a.currentTime = c; } };
  let het = 0, dau = null; addEventListener('phimdau', () => dau = t); addEventListener('phimhet', () => het = 1);
  window.Q = { batDau() { bat = true; }, tieng: () => tieng.map(o => ({ ...o, luc: o.luc - dau })), async buoc(n = 1, ms) { for (let k = 0; k < n && !het; k++) { const den = t + ms; for (;;) { let m = null, mi; for (const [i, x] of L) if (x.luc <= den && (!m || x.luc < m.luc)) { m = x; mi = i; } if (!m) break; L.delete(mi); t = Math.max(t, m.luc); m.f(); await lang(); } t = den; hinh(); } return { het, dau: dau !== null }; } };
}
async function mo({ kho = 'doc' } = {}) { const W = kho === 'doc' ? 1080 : 1920, H = kho === 'doc' ? 1920 : 1080, loi = [], bs = [];
  const sv = http.createServer((q, r) => { const f = path.join(goc, path.normalize(new URL(q.url, 'http://x').pathname)); if (!f.startsWith(goc) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': (loai[path.extname(f)] || 'application/octet-stream') + ';charset=utf-8' }); fs.createReadStream(f).pipe(r); }).listen(0, '127.0.0.1');
  await new Promise(r => sv.on('listening', r));
  return { W, H, FPS, ms, loi, async phim(ma, f, a) { const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] }); bs.push(b); const p = await b.newPage({ viewport: { width: W, height: H } }); p.on('pageerror', e => loi.push(e.message)); await p.addInitScript(dongHoGia);
    await p.goto(`http://127.0.0.1:${sv.address().port}/index.html`); await p.evaluate(() => document.fonts.ready); await p.click('[data-a=cha]'); await p.click('[data-a=quay]'); await p.click(`[data-a=qd][data-x="${kho === 'doc' ? 1 : 0}"]`); if (process.env.THU) await p.evaluate(t => { const D = HOATHINH.DIEN; if (D[t]?.moi) D[t] = D[t].moi; }, ma.slice(2)); /* THU=1: chạy bản cảnh đang thử (DIEN[tên].moi) */ if (f) await p.evaluate(f, a);
    await p.evaluate(ma => { Q.batDau(); const e = document.createElement('button'); e.dataset.a = 'qchay'; e.dataset.x = ma; document.body.append(e); e.click(); e.remove(); }, ma); while (!(await p.evaluate(ms => Q.buoc(1, ms), ms)).dau); return p; },
    async dong() { await Promise.all(bs.map(b => b.close())); sv.close(); } }; }
module.exports = { mo, FPS, ms };
