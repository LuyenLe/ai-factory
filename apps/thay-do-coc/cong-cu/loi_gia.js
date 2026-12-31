/* Tạo lời đọc GIẢ (im lặng, độ dài và khẩu hình ước theo số tiếng) để soát hình trong lúc chờ thu giọng thật.
     node cong-cu/loi_gia.js motcay      -> site/giong/phim_motcay.js (thu_phim.py sẽ ghi đè bằng giọng thật) */
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process'), goc = process.env.SITE || path.join(__dirname, '../site'), ten = process.argv[2];
const K = eval(fs.readFileSync(path.join(goc, 'kich.js'), 'utf8') + ';KICH')[ten].thoai, ra = [];
for (const k in K) { const M = []; let t = 8, h = ''; for (const w of K[k][1].split(' ')) { M.push(Math.round(t)); const d = 23, n = /[.?!]$/.test(w) ? 45 : /[,:;]$/.test(w) ? 28 : 0; while (h.length < (t + d) / 4) h += h.length * 4 % 23 < 14 ? 8 : 3; t += d + n; while (h.length < t / 4) h += 0; }
  const b = execFileSync('ffmpeg', ['-loglevel', 'error', '-f', 'lavfi', '-i', 'anullsrc=r=24000:cl=mono', '-t', String(t / 100), '-b:a', '16k', '-f', 'mp3', '-']); ra.push(`"phim_${ten}.${k}":"${t * 240}|${b.toString('base64')}","phim_${ten}.${k}#":"${M}|${h}"`); }
fs.writeFileSync(path.join(goc, `giong/phim_${ten}.js`), 'napGiong({\n' + ra.join(',\n') + '\n});\n'); console.log(`${ra.length} câu giả`);
