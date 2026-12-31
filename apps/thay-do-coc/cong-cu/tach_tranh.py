"""Biến một bảng tranh (nhiều ô, nền trắng) hoặc nhiều tranh rời thành nền và nhân vật tách riêng cho phim tranh động (site/phimanh.js).
   Dùng: python -I tach_tranh.py bang.webp thu_muc_ra [--mau thu_muc_co_m.onnx_va_isnetis.onnx] [--chi 4,5] [--them 1:130,610,480,732;4:710,455,990,732]
   --bong 4,5: tranh có bong bóng thoại sát mép trên, không soi gương phần đó.
   --them: vùng (trái,trên,phải,dưới) có tay hoặc đồ cầm mà máy bỏ sót, để tô thêm vào lớp nhân vật.
   Ra: NN_nen.jpg (nền đã lấp chỗ nhân vật, nối thêm trời phía trên), NN_nguoi.webp (nhân vật, nền trong). Tranh của chủ app: không đẩy lên GitHub công khai."""
import sys, os, numpy as np, onnxruntime as ort, cv2
from PIL import Image
A = sys.argv; vao, ra = A[1], A[2]; mau = A[A.index('--mau') + 1] if '--mau' in A else '.'; chi = [int(x) for x in A[A.index('--chi') + 1].split(',')] if '--chi' in A else None
BONG = [int(x) for x in A[A.index('--bong') + 1].split(',')] if '--bong' in A else []; THEM = {}
for x in (A[A.index('--them') + 1].split(';') if '--them' in A else []): k, v = x.split(':'); THEM.setdefault(int(k), []).append([int(z) for z in v.split(',')])
O = ort.SessionOptions(); O.intra_op_num_threads = 3; O.enable_cpu_mem_arena = False; os.makedirs(ra, exist_ok=True)
def khuc(v, dai):
    s, R = None, []
    for i, x in enumerate(list(v) + [False]):
        if x and s is None: s = i
        elif not x and s is not None:
            if i - s >= dai: R.append((s, i))
            s = None
    return R
def cat_o(im):
    """tìm từng ô tranh trong bảng: hàng trước, cột sau; bỏ dải chữ chú thích màu kem ở dưới mỗi ô"""
    trang = im.min(2) > 238; R = []
    for a, b in khuc(trang.mean(1) < .75, 60):
        for l, r in khuc(trang[a + 20:b - 20].mean(0) < .9, 100):
            o = im[a:b, l:r]; kem = ((o[..., 0] > 236) & (o[..., 1] > 222) & (o[..., 2] > 190)).mean(1) > .85; d = next((i for i in range(int((b - a) * .6), b - a - 3) if kem[i:i + 3].all()), b - a)
            R.append(im[a + 5:a + d - 2, l + 9:r - 9])
    return R
def phong(im): i = P.get_inputs()[0].name; y = P.run(None, {i: (im / 255).astype('f4').transpose(2, 0, 1)[None]})[0][0]; return (np.clip(y, 0, 1).transpose(1, 2, 0) * 255).astype('u1')
def nguoi(im):
    h, w = im.shape[:2]; k = 1024 / max(h, w); a, b = round(h * k), round(w * k); v = np.zeros((1024, 1024, 3), 'f4'); y0, x0 = (1024 - a) // 2, (1024 - b) // 2; v[y0:y0 + a, x0:x0 + b] = cv2.resize(im, (b, a), interpolation=cv2.INTER_AREA) / 255
    m = N.run(None, {N.get_inputs()[0].name: v.transpose(2, 0, 1)[None]})[0][0, 0][y0:y0 + a, x0:x0 + b]; m = cv2.resize(m, (w, h), interpolation=cv2.INTER_CUBIC); return np.clip((m - .35) / .4, 0, 1)
def them(x, m, R):
    if not R: return m
    g = np.where(m > .85, cv2.GC_FGD, cv2.GC_BGD).astype('u1')
    for a, b, c, d in R: v = g[b:d, a:c]; v[v == cv2.GC_BGD] = cv2.GC_PR_BGD; q = x[b:d, a:c].astype(int); da = (q[..., 0] > q[..., 1] + 14) & (q[..., 0] > q[..., 2] + 30); v[(v == cv2.GC_PR_BGD) & da] = cv2.GC_PR_FGD
    cv2.grabCut(x[..., ::-1].copy(), g, None, np.zeros((1, 65)), np.zeros((1, 65)), 4, cv2.GC_INIT_WITH_MASK); k = ((g == 1) | (g == 3)).astype('u1')
    k = cv2.morphologyEx(cv2.morphologyEx(k, cv2.MORPH_CLOSE, np.ones((9, 9), 'u1')), cv2.MORPH_OPEN, np.ones((5, 5), 'u1')); n, lab, st, _ = cv2.connectedComponentsWithStats(k); k = np.isin(lab, [j for j in range(1, n) if st[j][4] > 1500]).astype('f4'); v = np.zeros_like(m)
    for a, b, c, d in R: v[b:d, a:c] = 1
    return np.maximum(m, cv2.GaussianBlur(k, (0, 0), 1.2) * v)
bang = np.asarray(Image.open(vao).convert('RGB')); P = ort.InferenceSession(mau + '/m.onnx', O); o = cat_o(bang); print(len(o), 'ô'); L = [(i + 1, phong(x)) for i, x in enumerate(o) if not chi or i + 1 in chi]; del P
N = ort.InferenceSession(mau + '/isnetis.onnx', O)
for i, x in L:
    h, w = x.shape[:2]; m = them(x, nguoi(x), THEM.get(i, [])); t = 4; nho = cv2.resize(x, (w // t, h // t), interpolation=cv2.INTER_AREA); mm = cv2.dilate((cv2.resize(m, (w // t, h // t)) > .04).astype('u1'), np.ones((7, 7), 'u1'))
    lap = cv2.resize(cv2.GaussianBlur(cv2.inpaint(nho, mm, 6, cv2.INPAINT_TELEA), (0, 0), 2), (w, h), interpolation=cv2.INTER_CUBIC); r = cv2.GaussianBlur(cv2.resize(mm.astype('f4'), (w, h)), (0, 0), 5)[..., None]; nen = x * (1 - r) + lap * r
    # nối trời phía trên (tổng cao 3,2 lần tranh) để có chỗ cho chữ lớn: soi gương phần trên tranh, bỏ bong bóng thoại và dấu "!", nhoè mạnh dần rồi về một dải trời
    c = nen[:h // 2].astype('u1'); a = cv2.resize(c, (w // t, h // 2 // t), interpolation=cv2.INTER_AREA); la = ((a.min(2) > 218) | ((a[..., 0] > 215) & (a[..., 2] < 130))).astype('u1'); la = cv2.dilate(la, np.ones((31, 31), 'u1')); a = cv2.inpaint(a, la, 5, cv2.INPAINT_TELEA)
    a = np.r_[a[::-1]]; cao_ = round(h * 2.2) - h // 2; a = np.r_[np.repeat(a[:1], cao_ // t + 1, 0), a]; mo = cv2.resize(cv2.GaussianBlur(cv2.GaussianBlur(a, (0, 0), 14, borderType=cv2.BORDER_REPLICATE), (0, 0), 9), (w, round(h * 2.2)), interpolation=cv2.INTER_CUBIC).astype('f4')
    k = cv2.GaussianBlur(cv2.resize(la.astype('f4'), (w, h // 2)), (0, 0), 6)[:60][::-1][..., None]; k = k if i in BONG else k * 0; soi = nen[:60][::-1] * (1 - k) + mo[-60:] * k; g = np.linspace(1, 0, 60)[:, None, None]; mo[-60:] = mo[-60:] * (1 - g[::-1]) + soi * g[::-1]; v = np.linspace(0, 1, 46)[:, None, None]; nen = nen.astype('f4'); nen[:46] = nen[:46] * v + cv2.GaussianBlur(nen[:92], (0, 0), 9)[:46] * (1 - v); tr = mo
    if i in BONG: v = np.linspace(0, 1, 26)[:, None, None]; nen[:26] = nen[:26] * v + mo[-1:] * (1 - v)
    Image.fromarray(np.r_[tr, nen].clip(0, 255).astype('u1')).save(f'{ra}/{i:02d}_nen.jpg', quality=88); Image.fromarray(np.dstack([x, (m * 255).astype('u1')])).save(f'{ra}/{i:02d}_nguoi.webp', quality=90); print(i, w, h, round(float(m.mean()), 2), flush=True)
