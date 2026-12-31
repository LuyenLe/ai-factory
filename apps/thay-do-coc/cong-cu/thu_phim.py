"""Thu thoại nhiều giọng cho phim hoạt hình (site/hoathinh.js) -> site/giong/phim_<tên>.js
  python cong-cu/thu_phim.py [tên phim...]   (chạy trong thư mục tạm, như tao_giong.py; lời thoại lấy từ site/kich.js)
Mỗi vai một giọng trong VAI: (giọng có sẵn hoặc tệp .npz giọng riêng, hệ số cao độ). Hệ số trên 1 làm giọng trẻ hơn, độ dài giữ nguyên."""
import base64, json, os, subprocess, sys
from concurrent.futures import ProcessPoolExecutor
from hashlib import md5
import numpy as np
import tao_giong as T

VAI = {'thay': (os.environ.get('GIONG', 'Thái Sơn'), 1), 'ba': ('Kim Thanh', .94), 'be': ('Mỹ Duyên', 1.24), 'ti': ('Quỳnh Anh', 1.3)}
D = os.path.dirname(os.path.abspath(__file__))


def moc(b, t):
    """khẩu hình: mốc bắt đầu từng tiếng (phần trăm giây) và độ to mỗi 1/25 giây (chữ số 0 đến 9), để miệng và phụ đề khớp lời"""
    T.mo(); x = np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-f', 'mp3', '-i', '-', '-f', 'f32le', '-ac', '1', '-ar', '48000', '-'], input=b, capture_output=True, check=True).stdout, 'f4').copy()
    lp = T.logp(x); k = len(x) / len(lp) / 480; W = T.sach(t).split(); L, dau = [], []
    for w in W: dau.append(len(L)); L += [T.VB.get(c, T.VB.get('[UNK]', 0)) for c in w] + [T.VB['|']]
    P = T.VB['[PAD]']; S = [P] + [v for c in L for v in (c, P)]; N = len(S); D = np.full(N, -1e9); D[0], D[1] = lp[0, P], lp[0, S[1]]; V = np.zeros((len(lp), N), int)  # Viterbi theo CTC
    for i in range(1, len(lp)):
        c = np.stack([D, np.r_[-1e9, D[:-1]], np.r_[-1e9, -1e9, [D[j - 2] if S[j] != P and S[j] != S[j - 2] else -1e9 for j in range(2, N)]]]); V[i] = c.argmax(0); D = c.max(0) + lp[i, S]
    j = N - 1 if D[-1] > D[-2] else N - 2; bd = {}
    for i in range(len(lp) - 1, -1, -1): bd[j] = i; j -= V[i][j]
    e = np.sqrt((x[:len(x) // 1920 * 1920].reshape(-1, 1920) ** 2).mean(1)); e = np.clip(e / np.percentile(e, 92), 0, 1) ** .7
    return ','.join(str(round(bd.get(2 * d + 1, 0) * k)) for d in dau) + '|' + ''.join(str(int(v * 9 + .5)) for v in e)


def nang(b, ve, nghi=.16):
    """nhấn từng vế: cắt ở các quãng lặng dài nhất, mỗi vế nâng riêng số nửa cung trong ve, thêm một chút nghỉ giữa hai vế"""
    chay = lambda x, *f: np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', *f, '-f', 'f32le', '-ar', '24000', '-ac', '1', '-'], input=x, capture_output=True, check=True).stdout, '<f4').copy()
    x = chay(b, '-f', 'mp3', '-i', '-'); w = 240; e = np.convolve(np.abs(x), np.ones(480) / 480, 'same')[::w]; L, s = [], None
    for i, y in enumerate(np.r_[e < .008, False]):
        if y and s is None: s = i
        elif not y and s is not None:
            if s * w > 6000 and i * w < len(x) - 6000: L.append((i - s, (s + i) // 2 * w))
            s = None
    C = [0] + sorted(c for _, c in sorted(L)[::-1][:len(ve) - 1]) + [len(x)]; assert len(C) == len(ve) + 1, 'không đủ chỗ nghỉ'; ra = []
    for a, c, v in zip(C, C[1:], ve): ra += [chay(x[a:c].tobytes(), '-f', 'f32le', '-ar', '24000', '-ac', '1', '-i', '-', '-af', f'rubberband=pitch={2 ** (v / 12):.5f}:formant=preserved:pitchq=quality'), np.zeros(int(nghi * 24000), 'f4')]
    return np.concatenate(ra[:-1])


def nhip(x, sr, so):
    """nhịp kể: số tiếng mỗi giây (không tính chỗ nghỉ) và độ lên xuống của giọng (nửa cung)"""
    import parselmouth
    w = sr // 100; e = np.convolve(np.abs(x), np.ones(w * 2) / w / 2, 'same')[::w]; on = e > np.percentile(e, 90) * .06; i = np.where(on)[0]; on = on[i[0]:i[-1] + 1]; im = k = 0
    for y in np.r_[on, True]:
        if not y: k += 1
        else: im += k if k >= 12 else 0; k = 0
    F = parselmouth.Sound(x.astype('f8'), sr).to_pitch_ac(time_step=.01, pitch_floor=130, pitch_ceiling=550).selected_array['frequency']; h = 12 * np.log2(F[F > 0] / 200)
    return so / ((len(on) - im) / 100), float(np.percentile(h, 92) - np.percentile(h, 8))


def diem_ke(b, t):
    """bản ghi giọng đọc thật của cô: 3,2 đến 4,2 tiếng mỗi giây, lên xuống 6 đến 9 nửa cung; lượt thu nào gần như thế thì được chọn"""
    r, h = nhip(b, 48000, len(T.sach(t).split())); return -.12 * max(0, abs(r - 3.7) - .3) - .02 * max(0, 7 - h) - .02 * max(0, h - 10)


NGHI = {',': .3, '.': .6, '?': .6, '!': .6, ':': .3}


def ke(t):
    """lời kể: chọn lượt thu có nhịp tự nhiên, chậm lại nếu vẫn nhanh, chỗ có dấu câu thì nghỉ đủ lâu như người kể chuyện"""
    cu = T.tep; T.tep = lambda t: cu(t) + '_ke'; T.CHON = diem_ke
    try: _, d = T.thu(t); p = T.tep(t)
    finally: T.tep, T.CHON = cu, None
    doc = lambda b, *f: np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-f', 'mp3', '-i', '-', *f, '-f', 'f32le', '-ar', '24000', '-ac', '1', '-'], input=b, capture_output=True, check=True).stdout, '<f4').copy()
    b = open(p + '.mp3', 'rb').read(); r, h = nhip(doc(b), 24000, len(T.sach(t).split())); cham = float(np.clip(4 / r, .85, 1)); x = doc(b, '-af', f'rubberband=tempo={cham:.4f}:formant=preserved:pitchq=quality')
    def ghi(x):
        subprocess.run(['ffmpeg', '-loglevel', 'error', '-f', 'f32le', '-ar', '24000', '-ac', '1', '-i', '-', '-b:a', '48k', '-map_metadata', '-1', '-y', p + '_nghi.mp3'], input=x.astype('<f4').tobytes(), check=True); return open(p + '_nghi.mp3', 'rb').read()
    M = [int(m) / 100 for m in moc(ghi(x), t).split('|')[0].split(',')]; ra, a, i = [], 0, 0; e = np.convolve(np.abs(x), np.ones(480) / 480, 'same')
    for w in t.split():
        i += len(T.sach(w).split())
        if w[-1] not in NGHI or i >= len(M): continue
        v = int(M[i] * 24000); u = max(int(M[i - 1] * 24000) + 2400, v - 14400); im = np.where(e[u:v + 1200] < max(.006, e[u:v + 1200].min() * 1.3))[0]; c = u + int(im[len(im) // 2]); co = len(im) / 24000  # chỗ lặng nhất trước tiếng sau dấu câu
        them = max(0, NGHI[w[-1]] - co); mem = np.linspace(1, 0, 240); y = x[a:c].copy(); y[-240:] *= mem; ra += [y, np.zeros(int(them * 24000), 'f4')]; x[c:c + 240] *= mem[::-1]; a = c
    x = np.concatenate(ra + [x[a:]]); return x, ghi(x), d, (round(r, 2), round(cham, 2), round(h, 1))


def mot(a):
    vai, t, nhanh, ve = a
    if vai == 'thay' and not ve: T.GIONG = VAI[vai][0]; x, b, d, so = ke(t); return [len(x), base64.b64encode(b).decode(), d, moc(b, t), so]
    T.GIONG, cao = VAI[vai]; _, d = T.thu(t); p = T.tep(t); o = json.load(open(p + '.json')); b = open(p + '.mp3', 'rb').read()
    if cao != 1 or nhanh != 1:
        q = f"{p}_{cao}_{nhanh}.mp3"; r = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', p + '.mp3', '-af', f'rubberband=pitch={cao}:tempo={nhanh}:formant=shifted', '-ar', '24000', '-b:a', '48k', '-map_metadata', '-1', '-y', q], capture_output=True, text=True); assert not r.returncode, r.stderr; b = open(q, 'rb').read()
    if ve:
        x = nang(b, ve); q = f"{p}_ve.mp3"; subprocess.run(['ffmpeg', '-loglevel', 'error', '-f', 'f32le', '-ar', '24000', '-ac', '1', '-i', '-', '-b:a', '48k', '-map_metadata', '-1', '-y', q], input=x.astype('<f4').tobytes(), check=True); return [len(x), base64.b64encode(open(q, 'rb').read()).decode(), d, moc(open(q, 'rb').read(), t)]
    return [round(o['n'] / nhanh), base64.b64encode(b).decode(), d, moc(b, t)]


if __name__ == '__main__':
    K = json.loads(subprocess.check_output(['node', '-e', f"const K=eval(require('fs').readFileSync('{D}/../site/kich.js','utf8')+';KICH');console.log(JSON.stringify(Object.fromEntries(Object.entries(K).map(([i,k])=>[i,Object.fromEntries(Object.entries(k.thoai).map(([j,[v,t]])=>[j,[v,(k.doc||{{}})[j]||t,(k.nhanh||{{}})[j]||1,(k.cao||{{}})[j]||null]]))]))))"]))
    for i in sys.argv[1:] or K:
        A = [(v, t.replace('…', ''), n, c) for v, t, n, c in K[i].values()]
        with ProcessPoolExecutor(2) as x: R = list(x.map(mot, A))
        open(f'{D}/../site/giong/phim_{i}.js', 'w').write('napGiong({\n' + ',\n'.join(f'"phim_{i}.{k}":"{r[0]}|{r[1]}","phim_{i}.{k}#":"{r[3]}"' for k, r in zip(K[i], R)) + '\n});\n')
        for (k, (v, t, *_)), r in zip(K[i].items(), R): print(f'{r[2]:.2f} {r[0] / 24000:.1f}s {v}: {t}   {r[4] if len(r) > 4 else ""} {r[3].split("|")[0]}')
