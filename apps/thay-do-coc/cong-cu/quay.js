/* Xuất bài giảng thành mp4 có tiếng.  node cong-cu/quay.js <mã> [doc|ngang] [tệp.mp4]
   mã: c:maisat (một câu) · b:tu20 (cả bài) · h:v3ss (bài ngữ pháp, viết văn). Cần playwright và ffmpeg.
   Cách làm: app chạy ở chế độ quay trên đồng hồ giả, mỗi bước 1/30 giây chụp một khung, nên hình luôn mượt và khớp tiếng dù máy chậm.
   Lượt đầu chỉ đếm khung và lấy tiếng, sau đó 4 trang chia nhau chụp. */
const { mo, FPS, ms } = require('./trang'), { spawnSync } = require('child_process'), fs = require('fs'), os = require('os'), path = require('path');
const [ma, kho = 'doc', ra = ma.replace(':', '_') + '_' + kho + '.mp4'] = process.argv.slice(2), THO = 4;
(async () => {
  const T = await mo({ kho }), loi = T.loi, tam = fs.mkdtempSync(path.join(os.tmpdir(), 'quay-'));
  const P = await Promise.all(Array.from({ length: THO }, () => T.phim(ma))), dem = await T.phim(ma); let n = 0; for (;;) { const r = await dem.evaluate(ms => { window.TUA = true; return Q.buoc(1, ms); }, ms); if (r.het) break; n++; } const tieng = await dem.evaluate(() => Q.tieng());
  await Promise.all(P.map(async (p, k) => { const a = Math.floor(n * k / THO), b = Math.floor(n * (k + 1) / THO); if (a) await p.evaluate(async ([a, ms]) => { window.TUA = true; await Q.buoc(a - 1, ms); window.TUA = false; await Q.buoc(1, ms); }, [a, ms]); for (let i = a; i < b; i++) { await p.screenshot({ path: path.join(tam, String(i).padStart(6, '0') + '.jpg'), type: 'jpeg', quality: 93 }); await p.evaluate(ms => Q.buoc(1, ms), ms); } }));
  await T.dong();
  const giay = n / FPS, sr = tieng[0].sr, am = new Float32Array(Math.ceil(giay * sr)); for (const o of tieng) { const x = Buffer.from(o.pcm, 'base64'), i = new Int16Array(x.buffer.slice(x.byteOffset, x.byteOffset + x.length)), s = Math.round(o.luc / 1000 * sr); for (let j = 0; j < i.length; j++) if (s + j >= 0 && s + j < am.length) am[s + j] += i[j] / 32768; }
  fs.writeFileSync(path.join(tam, 'am.f32'), Buffer.from(am.buffer));
  const r = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', path.join(tam, '%06d.jpg'), '-f', 'f32le', '-ar', String(sr), '-ac', '1', '-i', path.join(tam, 'am.f32'), '-vf', 'setsar=1,format=yuv420p', '-af', 'loudnorm=I=-15:TP=-1.5,aresample=192000,alimiter=limit=0.75:attack=2:release=60:level=disabled,aresample=48000', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '23', '-c:a', 'aac', '-b:a', '160k', '-t', giay.toFixed(2), '-movflags', '+faststart', ra], { encoding: 'utf8' });
  fs.rmSync(tam, { recursive: true, force: true }); if (r.status) { console.error(r.stderr); process.exit(1); }
  console.log(`${ra}: ${giay.toFixed(1)} giây, ${n} khung, ${tieng.length} đoạn tiếng, ${(fs.statSync(ra).size / 1e6).toFixed(1)} MB${loi.length ? ', LỖI ' + loi : ''}`);
})();
