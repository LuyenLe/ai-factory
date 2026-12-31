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
V = C = VB = None; MIEN, HA = os.environ.get('MIEN', ''), float(os.environ.get('HA', 0))  # MIEN=nam: đọc giọng Nam; nam_nhe: chỉ đổi d, gi và dấu ngã. HA: nâng hạ cả giọng, tính bằng nửa cung
NHE = os.environ.get('NHE', '')  # giọng .npz riêng cho lời có chữ "nhé" (cùng chất giọng, nhịp khác, đọc chữ này tự nhiên hơn)
tep = lambda t: f"ts/{md5((t if GIONG == 'Thái Sơn' else GIONG + MIEN + '|' + t).encode()).hexdigest()}"  # mỗi giọng một kho riêng


def mo():
    global V, C, VB
    if C: return
    import onnxruntime as o
    from vieneu import Vieneu
    x = o.SessionOptions(); x.intra_op_num_threads = 1; x.inter_op_num_threads = 1
    C = o.InferenceSession('ctc/model_int8.onnx', x, providers=['CPUExecutionProvider']); VB = json.load(open('ctc/vocab.json')); V = Vieneu(threads=1)
    for g in {GIONG, NHE}:
        if g.endswith('.npz'): z = np.load(g); V._preset_voices[g] = {'description': '', 'gender': '', 'style': '', 'speaker_emb': z['emb'], 'codes': z['codes']}  # giọng riêng, xem giong_rieng.py


def logp_(a):
    import soxr
    a = soxr.resample(a, 48000, 16000).astype('f4'); a = (a - a.mean()) / np.sqrt(a.var() + 1e-7)
    z = C.run(None, {C.get_inputs()[0].name: a[None]})[0][0]; z = z - z.max(1, keepdims=True)
    return z - np.log(np.exp(z).sum(1, keepdims=True))


NHO = {}


def logp(a):
    """như logp_, nhớ 6 bản gần nhất vì mỗi bản thu bị nghe đi nghe lại nhiều lần"""
    k = (len(a), hash(np.asarray(a, 'f4').tobytes()))
    if k not in NHO:
        if len(NHO) > 5: NHO.pop(next(iter(NHO)))
        NHO[k] = logp_(a)
    return NHO[k]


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


# Chữ ô, ơ đứng cuối tiếng hay bị máy đọc khép thành u, ư (hồ → hù). Mỗi lượt đọc thử một cách phiên âm cho những tiếng nghe còn sai.
O = re.compile(r'(o|əː)(?=(?:[ɜ0-9]|ŋ͡m|ŋ|k͡p|k)*[.,!?;:]*$)'); CACH = {0: {'o': 'ow', 'əː': 'əː'}, 1: {'o': 'oː', 'əː': 'əːə'}, 2: {'o': 'o', 'əː': 'əː'}, 3: {'o': 'oo', 'əː': 'əːə'}}; DOC = {}
van = lambda w: re.sub(r'^(ngh|ng|nh|ch|th|tr|kh|ph|gh|gi|qu|[bcdđghklmnpqrstvx])', '', unicodedata.normalize('NFC', ''.join(c for c in unicodedata.normalize('NFD', w) if c not in '\u0300\u0301\u0303\u0309\u0323')))


def lech_o(n, t):
    """số thứ tự các tiếng có vần ô, ơ, ông, ôc mà nghe ra vần khác"""
    A, B, r = sach(t).split(), sach(n).split(), []
    for op, a, b, c, d in SequenceMatcher(None, A, B, autojunk=False).get_opcodes():
        for i in range(a, b):
            if van(A[i]) in ('ô', 'ơ', 'ông', 'ôc') and op != 'equal' and not (c + i - a < d and van(B[c + i - a]) == van(A[i])): r.append(i)
    return r


def lech_dau(n, t):
    """số thứ tự các tiếng đúng vần mà sai dấu thanh (đồ nghe ra đô), và chữ "nhé" nghe ra chữ khác"""
    A, B, r = sach(t).split(), sach(n).split(), []; dau = lambda w: [c for c in unicodedata.normalize('NFD', w) if c in '\u0300\u0301\u0303\u0309\u0323']
    for op, a, b, c, d in SequenceMatcher(None, A, B, autojunk=False).get_opcodes():
        if op == 'replace': r += [i for i in range(a, b) if c + i - a < d and (A[i] == 'nhé' and B[c + i - a] != 'nhớ' or van(B[c + i - a]) == van(A[i]) and dau(B[c + i - a]) != dau(A[i]))]
    return r


def lech_mieng(b, t):
    """số thứ tự các tiếng vần ô mà miệng mở sai (đồ thành đò hay đù): đo F1 giữa nguyên âm; trong bản ghi thật, ô chừng 490 đến 625 Hz, o từ 650 Hz. b: sóng 48000 Hz"""
    import parselmouth
    W = sach(t).split(); I = [i for i, w in enumerate(W) if van(w) == 'ô']
    if not I: return []
    lp = logp(b); k = len(b) / 48000 / len(lp); m = [i * k for i in khop(lp, t)] + [len(b) / 48000]; x = parselmouth.Sound(b.astype('f8'), 48000); f = x.to_formant_burg(time_step=.005, max_number_of_formants=5, maximum_formant=5500); p = x.to_pitch_ac(time_step=.005, pitch_floor=120, pitch_ceiling=600); e = np.convolve(np.abs(b), np.ones(960) / 960, 'same'); r = []
    for i in I:
        a, c = m[i], min(m[i + 1], m[i] + .4); dinh = e[int(a * 48000):int(c * 48000) + 1].max(); F = [f.get_value_at_time(1, u) for u in np.arange(a + .03, c, .005) if e[min(len(e) - 1, int(u * 48000))] > .35 * dinh and (p.get_value_at_time(u) or 0) > 0]; n = len(F)
        if n > 5 and not 420 <= np.nanmedian(F[int(n * .3):int(n * .85)]) <= 640: r.append(i)
    return r


def lech_nga(b, t):
    """số thứ tự các tiếng dấu ngã đọc chưa chuẩn giọng Bắc: giọng phải gãy ở giữa chữ rồi vút lên trên mức giữa của câu. b: sóng 48000 Hz"""
    import parselmouth
    W = sach(t).split(); I = [i for i, w in enumerate(W) if '\u0303' in unicodedata.normalize('NFD', w)]
    if not I: return []
    lp = logp(b); k = len(b) / 48000 / len(lp); m = [i * k for i in khop(lp, t)] + [len(b) / 48000]; F = parselmouth.Sound(b.astype('f8'), 48000).to_pitch_ac(time_step=.01, pitch_floor=140, pitch_ceiling=600, voicing_threshold=.5); tt = F.xs(); F = F.selected_array['frequency']; e = np.convolve(np.abs(b), np.ones(480) / 480, 'same'); r = []
    if not (F > 0).any(): return I
    giua = np.median(F[F > 0])
    for i in I:
        J = np.arange(np.searchsorted(tt, m[i]), min(len(tt), np.searchsorted(tt, min(m[i + 1], m[i] + .5))))
        if len(J) < 8: continue
        E = e[np.minimum(len(e) - 1, (tt[J] * 48000).astype(int))]; on = np.where(E > .3 * E.max())[0]; x, n = on[0], on[-1] - on[0]
        if n < 8: continue
        g = np.arange(x + int(n * .2), x + int(n * .8) + 1); cuoi = F[J[x + int(n * .65):on[-1] + 1]]; cuoi = cuoi[cuoi > 0]
        if not ((F[J[g]] == 0) | (E[g] < .45 * E.max())).any() or not len(cuoi) or np.median(cuoi) < giua: r.append(i)
    return r


def lech_nhe(b, t):
    """chữ "nhé" cuối câu phải lên một mạch, từ đầu tới cuối cao thêm ít nhất 5 nửa cung"""
    import parselmouth
    W = sach(t).split(); I = [i for i, w in enumerate(W) if w == 'nhé']
    if not I: return []
    lp = logp(b); k = len(b) / 48000 / len(lp); m = [i * k for i in khop(lp, t)] + [len(b) / 48000]; F = parselmouth.Sound(b.astype('f8'), 48000).to_pitch_ac(time_step=.01, pitch_floor=130, pitch_ceiling=600); tt = F.xs(); F = F.selected_array['frequency']; r = []
    for i in I:
        f = F[(tt >= m[i]) & (tt < min(m[i + 1], m[i] + .45)) & (F > 0)]
        if len(f) < 12 or 12 * np.log2(np.median(f[-6:]) / np.median(f[:6])) < 5: r.append(i)
    return r


def giong_nam(p):
    """phiên âm giọng Bắc -> giọng Nam: d, gi đọc như y; ngã đọc như hỏi; n, t cuối sau a, ă, â, ơ, ư, o đọc như ng, c"""
    p = p.replace('z', 'j').replace('5', '4')
    if MIEN == 'nam':
        for a, b in (('n', 'ŋ'), ('t̪', 'k')): p = re.sub(rf'(aː|a|əː|ə|yə|y|ɔ)([ɜ0-9]?){a}(?=[ .,!?;:]|$)', rf'\1\2{b}', p)
    return p


def phien_am():
    """chèn bước đổi phiên âm vào máy đọc; DOC[i] là cách đọc của tiếng thứ i trong lời (không kể câu dẫn)"""
    import vieneu.v3turbo as M
    if hasattr(M, 'goc_'): return
    M.goc_ = M._phonemize; M.dem_ = 0
    def f(t, d):
        k = M.goc_(t, d).split(' '); n = len(sach(t).split()); chu = [i for i, x in enumerate(k) if re.search(r'\w', x)]
        if len(chu) == n:
            for j, i in enumerate(chu): c = DOC.get(M.dem_ + j - 2, 0); k[i] = O.sub(lambda m: CACH[c][m[0]] if 'k' not in k[i][m.end():] else ('o', 'oː', 'o', 'oʊ')[c] if m[0] == 'o' else m[0], k[i])
        M.dem_ += n; k = ' '.join(k); return giong_nam(k) if MIEN.startswith('nam') else k
    M._phonemize = f


CHON = None  # hàm chấm thêm cho bản thu (sóng, lời) -> điểm; có thì thu đủ các lượt rồi mới chọn (dùng cho lời kể trong phim)


def thu(t):
    import soxr
    p = tep(t)
    if os.path.exists(p + '.json'): return t, json.load(open(p + '.json'))['d']
    mo(); phien_am(); import vieneu.v3turbo as M; tot = None; DOC.clear()
    for lan in range(9):
        M.dem_ = 0; a = np.asarray(V.infer(DAN + t, voice=NHE if NHE and 'nhé' in sach(t).split() else GIONG, temperature=.7), 'f4').ravel(); lp = logp(a); h, moc = nghe(lp); k = len(a) / len(lp)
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
        diem = d - (.1 if dau < .6 else 0) - (.1 if nhanh > 24 else 0) - (.2 if hut(n, t) else 0); dau_ = [] if MIEN else lech_dau(n, t); RIENG = GIONG.endswith('.npz') and not MIEN; mieng = lech_mieng(b, t) if RIENG else []; sai = sorted({*lech_o(n, t), *dau_, *mieng, *(lech_nga(b, t) + lech_nhe(b, t) if RIENG else [])}); diem -= .3 * len(sai) / max(4, len(sach(t).split())); diem += CHON(b, t) if CHON else 0
        if tot is None or diem > tot[0]: tot = (diem, b, sai)
        for i in sai: DOC[i] = (DOC.get(i, 0) + 1) % 4
        if CHON: continue
        if tot[2] and lan < (6 if lech_o(n, t) or mieng else 4): continue
        if tot[0] > (.9 if len(t) > 25 else .84) or lan > 2 and tot[0] > .8: break
    if tot is None: return t, -1
    d, b, sai = tot; b = b * (.104 / np.sqrt(np.mean(b[np.abs(b) > .01] ** 2))); c = np.clip(soxr.resample(b, 48000, SR), -1, 1)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '-', p + '.flac'], input=(c * 32767).astype('<i2').tobytes(), check=True)
    lp = logp(b); n, moc = nghe(lp); k = len(b) / 48000 / len(lp); json.dump({'d': float(d), 't': t, 'nghe': n, 'moc': [round(m * k, 3) for m in moc]}, open(p + '.goc', 'w'), ensure_ascii=False); hoan(t)
    return t, float(d)


def cum(c, t, n, moc, luc=1, lan=0):
    """giọng có lúc nhanh lúc chậm, lúc cao lúc thấp: chia câu ở chỗ nghỉ thành từng cụm, mỗi cụm đổi nhẹ cao độ (tối đa .9 nửa cung) và tốc độ (tối đa 7%) -> [(từ giây, tới giây, nửa cung, tốc độ)]"""
    from random import Random
    w = 120; e = np.convolve(np.abs(c), np.ones(240) / 240, 'same')[::w]; im = e < .006; cat, s = [], None  # chỗ nghỉ dài hơn 0,12 giây
    for i, x in enumerate(np.r_[im, False]):
        if x and s is None: s = i
        elif not x and s is not None:
            if (i - s) * w > .12 * SR and s * w > .25 * SR and i * w < len(c) - .25 * SR: cat.append((s + i) // 2 * w)
            s = None
    B = [0] + cat + [len(c)]; ngau = Random(f'{t}{lan}'); goc = [i for i, x in enumerate(t) if not x.isspace()]; ra, tong = [], max(1, len(n.replace(' ', '')))
    cho = lambda s: goc[min(len(goc) - 1, round(sum(1 for x, m in zip(n, moc) if x != ' ' and m < s) / tong * (len(goc) - 1)))]
    for a, b in zip(B, B[1:]):
        x, y = cho(a / SR), cho(b / SR); y = next((k for k in range(max(x, y - 5), min(len(t), y + 6)) if t[k] in '.!?…:,;'), y); dau = next((k for k in t[y:] if k in '.!?…'), '.'); het = t[y] in '.!?…'; dai = len(t[x:y].split())
        cao = {'?': .4, '!': .5}.get(dau, 0) + (.25 if a == 0 else -.1) - (.35 if het and dau == '.' else 0) + ngau.uniform(-.25, .25)
        nhanh = 1 + {'?': .01, '!': .03}.get(dau, 0) + (.03 if dai > 7 else -.03 if dai < 4 else 0) - (.025 if het and len(B) > 2 else 0) + ngau.uniform(-.02, .02)
        ra.append((a / SR, b / SR, float(np.clip(cao, -.9, .9)) * luc, 1 + (float(np.clip(nhanh, .93, 1.07)) - 1) * luc))
    return ra


def bang(x, t):
    """các tiếng không dấu trong sóng x (SR): [(thứ tự, từ giây, tới giây, cao hơn mức giữa của câu bao nhiêu nửa cung, từ đầu tới cuối lên bao nhiêu)]"""
    import parselmouth
    W = sach(t).split(); I = [i for i, w in enumerate(W) if not any(c in '\u0300\u0301\u0303\u0309\u0323' for c in unicodedata.normalize('NFD', w))]
    if not I: return []
    m = moc_tieng(x, t) + [len(x) / SR]; y = parselmouth.Sound(x.astype('f8'), SR).to_pitch_ac(time_step=.005, pitch_floor=FMIN, pitch_ceiling=FMAX); tt = y.xs(); F = y.selected_array['frequency']; e = np.convolve(np.abs(x), np.ones(480) / 480, 'same'); r = []
    if not (F > 0).any(): return []
    giua = np.median(F[F > 0])
    for i in I:
        J = np.where((tt >= m[i] - .02) & (tt < min(m[i + 1] - .03, m[i] + .4)))[0]
        if len(J) < 8: continue
        E = e[np.minimum(len(e) - 1, (tt[J] * SR).astype(int))]; q = int(np.argmin(E[:max(1, len(J) * 2 // 5)]))
        if E[q] < .6 * E.max(): J, E = J[q:], E[q:]  # bỏ phần đuôi của tiếng đứng trước
        J = J[(F[J] > 0) & (E > .3 * E.max())]
        if len(J) < 8: continue
        f = 12 * np.log2(F[J] / giua); n = len(f); u, v, w = (np.median(f[int(n * a):int(n * b) + 1]) for a, b in ((.15, .4), (.4, .7), (.7, .95))); r.append((i, float(tt[J[0]]), float(tt[J[-1]]), float(v), float(w - u) if v - u > (w - u) / 5 else 0.))
    return r


FMIN, FMAX = (75, 420) if float(os.environ.get('THAP', 0)) else (130, 600)  # THAP=1: giọng trầm của bản người lớn
lech_bang = lambda B, len_=1.6, cao=5.5: [b for b in B if b[4] > len_ or b[3] > cao]  # tiếng không dấu mà vút lên như dấu sắc (bây giờ nghe ra bấy giờ), hay cao vọt


def mot_luot(c, C, cham, k, san):
    """đổi cao độ và nhịp trong MỘT lượt PSOLA cho cả câu: rubberband làm nhòe phụ âm đầu (con nghe ra không), còn tổng hợp nhiều lần thì rè.
    C: các cụm; cham: tốc độ chung; k: nới độ lên xuống; san: [(từ giây, tới giây, cao)] các tiếng không dấu cần đọc ngang"""
    import parselmouth
    from parselmouth.praat import call
    y = parselmouth.Sound(c.astype('f8'), SR); M = call(y, 'To Manipulation', .01, FMIN - 10, FMAX); P = call(M, 'Extract pitch tier'); A = [(call(P, 'Get time from index', i), call(P, 'Get value at index', i)) for i in range(1, int(call(P, 'Get number of points')) + 1)]
    if not A: return c
    m = np.median([v for _, v in A]); call(P, 'Remove points between', 0, y.duration); D = call('Create DurationTier', 'd', 0, y.duration)
    for a, v in A:
        v = m * (v / m) ** k; s = next((h for u, w, h in san if u - .015 <= a <= w + .015), None)
        if s is not None: v = m * 2 ** (min(3.5, max(-1, s - .5)) / 12)
        call(P, 'Add point', a, v * 2 ** ((next((q[2] for q in C if q[0] <= a < q[1]), 0) + HA) / 12))
    for a, b, _, n in C: call(D, 'Add point', a + .002, 1 / (n * cham)); call(D, 'Add point', b - .002, 1 / (n * cham))
    call([M, P], 'Replace pitch tier'); call([M, D], 'Replace duration tier'); return call(M, 'Get resynthesis (overlap-add)').values[0].astype('f4')


def khop(lp, t):
    """khung bắt đầu của từng tiếng trong lời t (Viterbi theo CTC)"""
    L, dau = [], []
    for w in sach(t).split(): dau.append(len(L)); L += [VB.get(c, VB.get('[UNK]', 0)) for c in w] + [VB['|']]
    P = VB['[PAD]']; S = [P] + [v for c in L for v in (c, P)]; N = len(S); D = np.full(N, -1e9); D[0], D[1] = lp[0, P], lp[0, S[1]]; W = np.zeros((len(lp), N), int)
    for i in range(1, len(lp)):
        c = np.stack([D, np.r_[-1e9, D[:-1]], np.r_[-1e9, -1e9, [D[j - 2] if S[j] != P and S[j] != S[j - 2] else -1e9 for j in range(2, N)]]]); W[i] = c.argmax(0); D = c.max(0) + lp[i, S]
    j = N - 1 if D[-1] > D[-2] else N - 2; bd = {}
    for i in range(len(lp) - 1, -1, -1): bd[j] = i; j -= W[i][j]
    return [bd.get(2 * d + 1, 0) for d in dau]


def moc_tieng(x, t):
    """giây bắt đầu của từng tiếng trong sóng x (SR)"""
    import soxr
    b = soxr.resample(x, SR, 48000); lp = logp(b); return [i * len(x) / SR / len(lp) for i in khop(lp, t)]


NGHI = {',': .22, ':': .25, ';': .3, '.': .48, '?': .48, '!': .48, '…': .48}


def cham_lai(x, t, nhat=4.6):
    """hệ số tốc độ để nói đều chừng 4,6 tiếng mỗi giây (không tính chỗ nghỉ): liền mạch, nghỉ ngắn"""
    so = len(sach(t).split()); e = np.convolve(np.abs(x), np.ones(480) / 480, 'same')[::240]; o = e > np.percentile(e, 90) * .06; i = np.where(o)[0]; o = o[i[0]:i[-1] + 1]; im = k = 0
    for y in np.r_[o, True]:
        if not y: k += 1
        else: im += k if k >= 12 else 0; k = 0
    return float(np.clip(nhat / (so / ((len(o) - im) / 100)), .9, 1.18)) if so > 3 else 1


def rong(x, dich=10.8):
    """cần nới độ lên xuống của câu bao nhiêu để tới chừng 10,8 nửa cung, nhiều nhất là gấp 1,35"""
    import parselmouth
    F = parselmouth.Sound(x.astype('f8'), SR).to_pitch_ac(time_step=.01, pitch_floor=FMIN, pitch_ceiling=FMAX - 50).selected_array['frequency']; F = F[F > 0]
    if len(F) < 60: return 1
    h = 12 * np.log2(F / np.median(F)); return float(np.clip(dich / (np.percentile(h, 92) - np.percentile(h, 8)), 1, 1.35))


def ke(x, t):
    """nhịp người kể chuyện: dấu câu nào nghỉ đủ dấu câu đó"""
    import soxr
    so = len(sach(t).split())
    W, viec, i = t.split(), [], 0
    if so < 2 or not any(w[-1] in NGHI for w in W[:-1]): return x
    m = moc_tieng(x, t); e = np.convolve(np.abs(x), np.ones(480) / 480, 'same')
    for w in W:
        i += len(sach(w).split()); dau = next((c for c in reversed(w) if c in NGHI), '')
        if not dau or not i or not sach(w): continue
        if i < len(m):
            v = int(m[i] * SR); u = max(int(m[i - 1] * SR) + 2400, v - 14400)
            if v + 1200 <= u: continue
            z = e[u:v + 1200]; im = np.where(z < max(.006, z.min() * 1.3))[0]; viec.append((u + int(im[len(im) // 2]), max(0, NGHI[dau] - len(im) / SR), m[i - 1], u + int(im[0]), sach(w)))
        else: z = np.where(e[int(m[-1] * SR):] > .008)[0]; viec.append((len(x), 0, m[-1], int(m[-1] * SR) + (int(z[-1]) if len(z) else 0), sach(w)))
    for c, them, a, het, w in viec[::-1]:  # làm từ cuối lên để các mốc phía trước không đổi
        if them > .02: k = np.linspace(1, 0, 240); y, z = x[:c].copy(), x[c:].copy(); y[-240:] *= k; z[:240] *= k[::-1][:len(z[:240])]; x = np.concatenate([y, np.zeros(int(them * SR), 'f4'), z])
    return x


def hoan(t):
    """bản thu gốc (.flac) -> uốn giọng -> mp3 dùng trong app; đổi cách uốn thì chỉ cần chạy lại bước này"""
    import soxr
    p = tep(t); o = json.load(open(p + '.goc')); c = np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', p + '.flac', '-f', 'f32le', '-'], capture_output=True, check=True).stdout, '<f4').copy()
    mo(); W = sach(t).split(); mp = lambda a: soxr.resample(a, SR, 48000)
    def diem(a):
        """nghe rõ tới đâu (chữ cái và cả tiếng), trừ điểm cho tiếng không dấu bị vút lên và ô, ngã, nhé chưa chuẩn"""
        h = sach(nghe(logp(np.r_[np.zeros(4800, 'f4'), mp(a)]))[0]); b = lech_bang(bang(a, t)); s = SequenceMatcher(None, h, sach(t), autojunk=False).ratio() + sum(q.size for q in SequenceMatcher(None, h.split(), W, autojunk=False).get_matching_blocks()) / len(W)
        return s / 2 - .12 * len(b) - (.08 * (len(lech_mieng(mp(a), t)) + len(lech_nga(mp(a), t)) + len(lech_nhe(mp(a), t))) if GIONG.endswith('.npz') and not MIEN else 0), [q[0] for q in b]
    goc, cham, k0, G, tot = diem(c)[0], cham_lai(c, t), rong(c) if len(W) > 3 else 1, bang(c, t), None; san = {b[0] for b in lech_bang(G, 1.2, 4.5)}
    for luc, lan, k in ((.6, 0, k0), (.6, 1, k0), (.4, 2, k0 ** .5), (.2, 3, 1)):  # chỉnh xong nghe lại; kém bản gốc thì chỉnh nhẹ hơn
        u = ke(mot_luot(c, cum(c, t, o['nghe'], o['moc'], luc, lan), cham, k, [(b[1], b[2], b[3]) for b in G if b[0] in san]), t); d, b = diem(u)
        if tot is None or d > tot[0] + .01: tot = d, u
        if d >= goc - .01 and not b: break
        san |= set(b)
    c = tot[1].copy() if tot[0] >= goc - .06 else ke(c, t); m = 240; c[:m] *= np.linspace(0, 1, m); c[-m:] *= np.linspace(1, 0, m)
    x = subprocess.run(['ffmpeg', '-loglevel', 'error', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '-', '-b:a', '48k', '-map_metadata', '-1', '-f', 'mp3', '-'], input=(np.clip(c, -1, 1) * 32767).astype('<i2').tobytes(), capture_output=True, check=True).stdout
    open(p + '.mp3', 'wb').write(x); json.dump({'d': o['d'], 'n': len(c), 't': t, 'k': round(max(tot[0], goc), 3)}, open(p + '.tmp', 'w'), ensure_ascii=False); os.rename(p + '.tmp', p + '.json')
    return t, o['d']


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
