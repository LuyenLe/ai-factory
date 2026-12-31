"""Tiếng động thật cho phim (cười, gỗ kẽo kẹt, gãy, chổi quét, ngã, nước, vỗ cánh...), thêm vào giong/nen.js cạnh tiếng nền của tao_nen.py.
  python cong-cu/tao_dong.py   (chạy trong thư mục tạm, sau tao_nen.py)
Nguồn: Mixkit, giấy phép Sound Effects Free (được dùng trong video, game, sản phẩm bán; không phát lại riêng từng tiếng nên gói này không đưa lên kho công khai)."""
import base64, math, re, subprocess, sys
import numpy as np
from tao_nen import D, SR, loc, muc, tai, to_nhat, vien
# tên: (mã, số giây, mức dB, lọc cao, lọc thấp, bắt đầu từ giây nào; None = tự tìm đoạn to nhất)
B = {'ken': (177, .85, -27, 180, 7000, None), 'ken2': (3157, .8, -27, 180, 7000, None), 'gay': (2945, .5, -19, 150, 11000, None), 'gay2': (2943, .7, -20, 120, 11000, None), 'roidua': (3141, .9, -23, 120, 9000, None),
     'nga': (756, .7, -20, 60, 7000, None), 'huyt': (395, .7, -29, 200, 7000, 0), 'boing2': (2894, .8, -25, 80, 8000, 0), 'cuoiem': (431, 1.9, -24, 200, 9000, None), 'cuoihai': (427, 2.4, -26, 200, 9000, None), 'reo': (518, 2.2, -27, 150, 9000, None),
     'votay2': (3036, 2.2, -27, 200, 9000, None), 'quet': (165, .55, -25, 250, 9000, None), 'gio': (1489, .5, -27, 150, 8000, None), 'chan': (1921, .95, -27, 80, 8000, None), 'rot': (1318, 1.6, -27, 150, 9000, None),
     'gacuc': (1772, 1.4, -33, 250, 8000, None), 'gagay': (2470, 1.8, -31, 250, 7000, None), 'canh': (2697, .8, -27, 150, 8000, None)}
G = {}
for ten, (ma, giay, db, cao, thap, dau) in B.items():
    x = loc(tai(ma), thap, cao); n = int(giay * SR)
    if dau is None:
        y = to_nhat(np.r_[x, np.zeros(n)], giay) if len(x) > n else x
        i = int(np.abs(x[:max(1, len(x) - n)]).argmax()) if giay <= .9 and len(x) > n else None  # tiếng ngắn: bắt đầu ngay trước cú to nhất
        if i is not None: a = max(0, i - int(.05 * SR)); y = x[a:a + n]
    else: y = x[int(dau * SR):int(dau * SR) + n]
    y = vien(muc(y, db, .08), .006 if giay <= .9 else .04, min(.35, giay * .35)); y *= min(1, .5 / np.abs(y).max()); G[ten] = y
p = f'{D}/../site/giong/nen.js'; s = open(p).read(); muc_ = dict(re.findall(r'"(nen\.\w+)":"([^"]*)"', s)); muc_ = {k: v for k, v in muc_.items() if k[4:] not in B}
for i, x in G.items():
    b = subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-ar', '32000', '-b:a', '64k', '-map_metadata', '-1', '-f', 'mp3', '-'], input=x.astype('f4').tobytes(), capture_output=True, check=True).stdout
    muc_['nen.' + i] = f'{round(len(x) / SR * 24000)}|{base64.b64encode(b).decode()}'; e = np.sqrt((x[:len(x) // 2400 * 2400].reshape(-1, 2400) ** 2).mean(1)); print(f'{i:8} {len(x) / SR:.2f}s {len(b) / 1000:.0f}KB đỉnh {np.abs(x).max():.2f} ' + ''.join('▁▂▃▄▅▆▇█'[min(7, int(v / e.max() * 7.9))] for v in e))
open(p, 'w').write('napGiong({\n' + ',\n'.join(f'"{k}":"{v}"' for k, v in muc_.items()) + '\n});\n'); print(list(muc_))
