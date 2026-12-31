/* Xuất bài giảng thành mp4 có tiếng.  node cong-cu/quay.js <mã> [doc|ngang] [tệp.mp4]
   mã: c:maisat (một câu) · b:tu20 (cả bài) · h:v3ss (bài ngữ pháp, viết văn). Cần playwright và ffmpeg.
   Cách làm: app chạy ở chế độ quay trên đồng hồ giả, mỗi bước 1/30 giây chụp một khung, nên hình luôn mượt và khớp tiếng dù máy chậm.
   Lượt đầu chỉ đếm khung và lấy tiếng, sau đó 4 trang chia nhau chụp. */
const { chromium } = require('playwright'), { spawnSync } = require('child_process'), http = require('http'), fs = require('fs'), os = require('os'), path = require('path');
const [ma, kho = 'doc', ra = ma.replace(':', '_') + '_' + kho + '.mp4'] = process.argv.slice(2), W = kho === 'doc' ? 1080 : 1920, H = kho === 'doc' ? 1920 : 1080, goc = path.join(__dirname, '../site'), FPS = 30, THO = 4;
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
(async () => {
  const sv = http.createServer((q, r) => { const f = path.join(goc, path.normalize(new URL(q.url, 'http://x').pathname)); if (!f.startsWith(goc) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': (loai[path.extname(f)] || 'application/octet-stream') + ';charset=utf-8' }); fs.createReadStream(f).pipe(r); }).listen(0, '127.0.0.1');
  await new Promise(r => sv.on('listening', r));
  const tam = fs.mkdtempSync(path.join(os.tmpdir(), 'quay-')), loi = [], bs = [], ms = 1000 / FPS;
  const mo = async () => { const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] }); bs.push(b); const p = await b.newPage({ viewport: { width: W, height: H } }); p.on('pageerror', e => loi.push(e.message)); await p.addInitScript(dongHoGia);
    await p.goto(`http://127.0.0.1:${sv.address().port}/index.html`); await p.evaluate(() => document.fonts.ready); await p.click('[data-a=cha]'); await p.click('[data-a=quay]'); await p.click(`[data-a=qd][data-x="${kho === 'doc' ? 1 : 0}"]`);
    await p.evaluate(ma => { Q.batDau(); const e = document.createElement('button'); e.dataset.a = 'qchay'; e.dataset.x = ma; document.body.append(e); e.click(); e.remove(); }, ma); while (!(await p.evaluate(ms => Q.buoc(1, ms), ms)).dau); return p; };
  const P = await Promise.all(Array.from({ length: THO }, mo)), dem = await mo(); let n = 0; for (;;) { const r = await dem.evaluate(ms => { window.TUA = true; return Q.buoc(1, ms); }, ms); if (r.het) break; n++; } const tieng = await dem.evaluate(() => Q.tieng());
  await Promise.all(P.map(async (p, k) => { const a = Math.floor(n * k / THO), b = Math.floor(n * (k + 1) / THO); if (a) await p.evaluate(async ([a, ms]) => { window.TUA = true; await Q.buoc(a - 1, ms); window.TUA = false; await Q.buoc(1, ms); }, [a, ms]); for (let i = a; i < b; i++) { await p.screenshot({ path: path.join(tam, String(i).padStart(6, '0') + '.jpg'), type: 'jpeg', quality: 93 }); await p.evaluate(ms => Q.buoc(1, ms), ms); } }));
  await Promise.all(bs.map(b => b.close())); sv.close();
  const giay = n / FPS, sr = tieng[0].sr, am = new Float32Array(Math.ceil(giay * sr)); for (const o of tieng) { const x = Buffer.from(o.pcm, 'base64'), i = new Int16Array(x.buffer.slice(x.byteOffset, x.byteOffset + x.length)), s = Math.round(o.luc / 1000 * sr); for (let j = 0; j < i.length; j++) if (s + j >= 0 && s + j < am.length) am[s + j] += i[j] / 32768; }
  fs.writeFileSync(path.join(tam, 'am.f32'), Buffer.from(am.buffer));
  const r = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', path.join(tam, '%06d.jpg'), '-f', 'f32le', '-ar', String(sr), '-ac', '1', '-i', path.join(tam, 'am.f32'), '-vf', 'setsar=1,format=yuv420p', '-af', 'loudnorm=I=-15:TP=-1.5,aresample=48000', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-c:a', 'aac', '-b:a', '160k', '-t', giay.toFixed(2), '-movflags', '+faststart', ra], { encoding: 'utf8' });
  fs.rmSync(tam, { recursive: true, force: true }); if (r.status) { console.error(r.stderr); process.exit(1); }
  console.log(`${ra}: ${giay.toFixed(1)} giây, ${n} khung, ${tieng.length} đoạn tiếng, ${(fs.statSync(ra).size / 1e6).toFixed(1)} MB${loi.length ? ', LỖI ' + loi : ''}`);
})();
