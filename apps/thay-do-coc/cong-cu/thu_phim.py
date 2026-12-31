"""Thu thoại nhiều giọng cho phim hoạt hình (site/hoathinh.js) -> site/giong/phim_<tên>.js
  python cong-cu/thu_phim.py [tên phim...]   (chạy trong thư mục tạm, như tao_giong.py; lời thoại lấy từ site/kich.js)
Mỗi vai một giọng trong VAI: (giọng có sẵn hoặc tệp .npz giọng riêng, hệ số cao độ). Hệ số trên 1 làm giọng trẻ hơn, độ dài giữ nguyên."""
import base64, json, os, subprocess, sys
from concurrent.futures import ProcessPoolExecutor
from hashlib import md5
import tao_giong as T

VAI = {'thay': (os.environ.get('GIONG', 'Thái Sơn'), 1), 'ba': ('Kim Thanh', .94), 'be': ('Mỹ Duyên', 1.24), 'ti': ('Quỳnh Anh', 1.3)}
D = os.path.dirname(os.path.abspath(__file__))


def mot(a):
    vai, t = a; T.GIONG, cao = VAI[vai]; _, d = T.thu(t); p = T.tep(t); o = json.load(open(p + '.json')); b = open(p + '.mp3', 'rb').read()
    if cao != 1:
        q = f"{p}_{cao}.mp3"; r = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', p + '.mp3', '-af', f'rubberband=pitch={cao}:formant=shifted', '-ar', '24000', '-b:a', '48k', '-map_metadata', '-1', '-y', q], capture_output=True, text=True); assert not r.returncode, r.stderr; b = open(q, 'rb').read()
    return [o['n'], base64.b64encode(b).decode(), d]


if __name__ == '__main__':
    K = json.loads(subprocess.check_output(['node', '-e', f"const K=eval(require('fs').readFileSync('{D}/../site/kich.js','utf8')+';KICH');console.log(JSON.stringify(Object.fromEntries(Object.entries(K).map(([i,k])=>[i,k.thoai]))))"]))
    for i in sys.argv[1:] or K:
        A = [(v, t.replace('…', '')) for v, t in K[i].values()]
        with ProcessPoolExecutor(2) as x: R = list(x.map(mot, A))
        open(f'{D}/../site/giong/phim_{i}.js', 'w').write('napGiong({\n' + ',\n'.join(f'"phim_{i}.{k}":"{r[0]}|{r[1]}"' for k, r in zip(K[i], R)) + '\n});\n')
        for (k, (v, t)), r in zip(K[i].items(), R): print(f'{r[2]:.2f} {r[0] / 24000:.1f}s {v}: {t}')
