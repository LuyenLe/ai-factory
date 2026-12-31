"""Thu giọng đọc cho app: VieNeu-TTS v3 Turbo, giọng Thái Sơn (Apache 2.0), cùng giọng với app toán.
Mỗi đoạn thu trọn câu. Thu xong thì cho mô hình nhận dạng tiếng Việt nghe lại; đoạn nào nghe chưa rõ thì thu lại, giữ bản rõ nhất.

  pip install vieneu soxr soundfile onnxruntime        (và cần có ffmpeg)
  tải onnx/model_int8.onnx và vocab.json của XDcobra/wav2vec2-large-xlsr-53-vietnamese-ONNX (Apache 2.0) vào ctc/
  node cong-cu/liet_ke.js > loi.json
  python cong-cu/tao_giong.py loi.json          -> ghi site/giong/*.js

Chạy trong một thư mục tạm. Các đoạn đã thu nằm trong ts/ theo mã của lời đọc, nên sửa câu nào thì chạy lại chỉ thu câu đó.
"""
import base64, json, os, re, subprocess, sys, unicodedata
os.environ['OMP_NUM_THREADS'] = '1'; os.environ.setdefault('HF_HUB_DISABLE_XET', '1')
from concurrent.futures import ProcessPoolExecutor
from difflib import SequenceMatcher
from hashlib import md5
import numpy as np

GIONG, SR, DAN = os.environ.get('GIONG', 'Thái Sơn'), 24000, 'Nghe này. '  # giọng này hay nuốt phụ âm đầu câu, nên đọc một câu dẫn rồi cắt bỏ
V = C = VB = None
tep = lambda t: f"ts/{md5((t if GIONG == 'Thái Sơn' else GIONG + '|' + t).encode()).hexdigest()}"  # mỗi giọng một kho riêng


def mo():
    global V, C, VB
    if V: return
    import onnxruntime as o
    from vieneu import Vieneu
    x = o.SessionOptions(); x.intra_op_num_threads = 1; x.inter_op_num_threads = 1
    C = o.InferenceSession('ctc/model_int8.onnx', x, providers=['CPUExecutionProvider']); VB = json.load(open('ctc/vocab.json')); V = Vieneu(threads=1)
    if GIONG.endswith('.npz'): z = np.load(GIONG); V._preset_voices[GIONG] = {'description': '', 'gender': '', 'style': '', 'speaker_emb': z['emb'], 'codes': z['codes']}  # giọng riêng, xem giong_rieng.py


def logp(a):
    import soxr
    a = soxr.resample(a, 48000, 16000).astype('f4'); a = (a - a.mean()) / np.sqrt(a.var() + 1e-7)
    z = C.run(None, {C.get_inputs()[0].name: a[None]})[0][0]; z = z - z.max(1, keepdims=True)
    return z - np.log(np.exp(z).sum(1, keepdims=True))


def nghe(lp):
    """-> chữ nghe được và mốc thời gian (khung) của từng chữ"""
    I = {v: k for k, v in VB.items()}; m = lp.argmax(1); r = [(I[c], t) for t, c in enumerate(m) if c != VB['[PAD]'] and (t == 0 or m[t - 1] != c)]
    return ''.join(' ' if c == '|' else c for c, _ in r), [t for _, t in r]


sach = lambda t: re.sub(r'\s+', ' ', re.sub(r'[^\w\s]', ' ', unicodedata.normalize('NFC', t.lower()))).strip()


tron = lambda t: ''.join(c for c in unicodedata.normalize('NFD', sach(t)).replace('đ', 'd') if not unicodedata.combining(c)).replace(' ', '')


def hut(n, t):
    """mất chữ đầu hoặc chữ cuối: so vài chữ cái đầu, cuối, bỏ dấu"""
    a, b = tron(n), tron(t); r = lambda x, y: SequenceMatcher(None, x, y, autojunk=False).ratio()
    return min(r(a[:7], b[:7]), r(a[-7:], b[-7:])) < .62 or not .84 < len(a) / max(1, len(b)) < 1.2


def thu(t):
    import soxr
    p = tep(t)
    if os.path.exists(p + '.json'): return t, json.load(open(p + '.json'))['d']
    mo(); tot = None
    for lan in range(9):
        a = np.asarray(V.infer(DAN + t, voice=GIONG, temperature=.7), 'f4').ravel(); lp = logp(a); h, moc = nghe(lp); k = len(a) / len(lp)
        # tìm chỗ hết câu dẫn: quãng lặng đầu tiên sau tiếng "này"
        e = np.convolve(np.abs(a), np.ones(480) / 480, 'same')[::48]; g = np.where(e[:2600] < .012)[0]; doan, s = [], None
        for x in g:
            if s is None or x != q + 1: s = x; doan.append([x, x])
            q = x; doan[-1][1] = x
        doan = [d for d in doan if d[0] > 350 and d[1] - d[0] > 60]
        i = h.find('này', 0, 16); het = moc[i + 2] * k / 48 if i >= 0 else 350
        c = next((d for d in doan if d[1] > het), None)
        if c is None: continue
        b = a[max(0, c[1] * 48 - 2400):]; on = np.where(np.abs(b) > .006)[0]
        if len(on) < 4800: continue
        b = b[:on[-1] + 4800]; n, _ = nghe(logp(np.r_[np.zeros(4800, 'f4'), b])); d = SequenceMatcher(None, sach(n), sach(t), autojunk=False).ratio()
        dau = SequenceMatcher(None, sach(n)[:12], sach(t)[:12], autojunk=False).ratio(); nhanh = len(t) / (len(b) / 48000)
        diem = d - (.1 if dau < .6 else 0) - (.1 if nhanh > 24 else 0) - (.2 if hut(n, t) else 0)
        if tot is None or diem > tot[0]: tot = (diem, b)
        if tot[0] > (.9 if len(t) > 25 else .84) or lan > 2 and tot[0] > .8: break
    if tot is None: return t, -1
    d, b = tot; b = b * (.104 / np.sqrt(np.mean(b[np.abs(b) > .01] ** 2))); c = soxr.resample(b, 48000, SR); m = 240; c[:m] *= np.linspace(0, 1, m); c[-m:] *= np.linspace(1, 0, m)
    x = subprocess.run(['ffmpeg', '-loglevel', 'error', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '-', '-b:a', '40k', '-map_metadata', '-1', '-f', 'mp3', '-'], input=(np.clip(c, -1, 1) * 32767).astype('<i2').tobytes(), capture_output=True, check=True).stdout
    open(p + '.mp3', 'wb').write(x); json.dump({'d': float(d), 'n': len(c), 't': t}, open(p + '.tmp', 'w'), ensure_ascii=False); os.rename(p + '.tmp', p + '.json')
    return t, float(d)


def dong_goi(g, d):
    os.makedirs(d, exist_ok=True)
    for f in os.listdir(d):
        if f[:-3] not in g and not f.startswith(('phim_', 'nen')): os.remove(f'{d}/{f}')
    for k, v in g.items():
        o = {i: f"{json.load(open(tep(t) + '.json'))['n']}|{base64.b64encode(open(tep(t) + '.mp3', 'rb').read()).decode()}" for i, t in v.items() if os.path.exists(tep(t) + '.json')}
        open(f'{d}/{k}.js', 'w').write('napGiong({\n' + ',\n'.join(f'{json.dumps(i)}:"{x}"' for i, x in o.items()) + '\n});\n')


if __name__ == '__main__':
    g = json.load(open(sys.argv[1])); os.makedirs('ts', exist_ok=True); A = list(dict.fromkeys(t for v in g.values() for t in v.values())); kq = []
    if len(sys.argv) > 2 and sys.argv[2].isdigit(): A = A[:int(sys.argv[2])]
    with ProcessPoolExecutor(4) as x:
        for i, r in enumerate(x.map(thu, A)):
            kq.append(r)
            if i % 50 == 0: print(i, len(A), flush=True)
    kq.sort(key=lambda r: r[1]); print('kém nhất:', *[f'{d:.2f} {t}' for t, d in kq[:25]], sep='\n')
    if len(A) > 200: dong_goi(g, os.path.join(os.path.dirname(os.path.abspath(__file__)), '../site/giong'))
