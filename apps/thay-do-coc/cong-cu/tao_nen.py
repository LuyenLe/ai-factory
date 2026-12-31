"""Tạo giong/nen.js: tiếng làng quê (chim, suối, gió, gà gáy, dế) và sáo trúc làm nền cho video, để nhỏ hơn lời đọc chừng 15 dB trở lên.
  python cong-cu/tao_nen.py   (chạy trong thư mục tạm; cần ffmpeg, fluidsynth, gói fluid-soundfont-gm, pip install mido numpy soxr)
Tiếng thiên nhiên: Mixkit, giấy phép Sound Effects Free (được dùng trong video, game, sản phẩm bán; không phát lại riêng từng tiếng nên ở đây chỉ lưu bản đã trộn).
Sáo: giai điệu tự viết, ngũ cung Rê, tiếng nhạc cụ từ FluidR3 GM (giấy phép MIT)."""
import base64, math, os, random, subprocess, urllib.request
import mido, numpy as np
D, SR = os.path.dirname(os.path.abspath(__file__)), 48000
N = {'l': 69, 'L': 71, 's': 67, 'd': 74, 'e': 76, 'g': 79, 'a': 81, 'b': 83, 'D': 86}
# nốt:phách, '-' nghỉ, '~' luyến từ dưới lên. Thưa và chậm, chừa chỗ cho lời nói
BAI = '-:2 a:1.5 b:.5 a:1 g:1 e:2.5 -:2.5 ~d:1 e:.5 g:.5 a:1 g:.5 e:.5 d:3 -:3 ~a:1.5 D:.5 b:1 a:.5 b:.5 a:2.5 -:2.5 g:.75 a:.25 g:.5 e:.5 d:1 e:1 g:3 -:3 ~b:2 a:.5 g:.5 a:1 e:1 g:.5 e:.5 d:2.5 -:3 l:1 L:.5 d:.5 e:1 g:1 e:.5 d:.5 L:3 -:3 ~d:1 e:.5 g:.5 a:1.5 b:.5 a:1 g:.5 a:.5 e:3 -:3 g:1 e:.5 d:.5 L:1 d:4 -:3'
BPM, TPB = 66, 480


def tai(i):
    f = f'mk{i}.mp3'
    if not os.path.exists(f): open(f, 'wb').write(urllib.request.urlopen(urllib.request.Request(f'https://assets.mixkit.co/active_storage/sfx/{i}/{i}-preview.mp3', headers={'User-Agent': 'Mozilla/5.0'})).read())
    return doc(f)


def doc(f): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout, 'f4').astype('f8')


def loc(x, thap=None, cao=None):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR)
    if thap: X *= 1 / (1 + (f / thap) ** 4)
    if cao: X *= (f / cao) ** 4 / (1 + (f / cao) ** 4)
    return np.fft.irfft(X, len(x))


def muc(x, db, tren=.02):
    """đưa phần có tiếng về mức db"""
    a = x[np.abs(x) > np.abs(x).max() * tren]; return x * 10 ** (db / 20) / np.sqrt((a ** 2).mean())


def vien(x, a=.05, b=.05):
    n, m = int(a * SR), int(b * SR); x = x.copy(); x[:n] *= np.linspace(0, 1, n); x[-m:] *= np.linspace(1, 0, m); return x


def sao(prog, f):
    random.seed(5); m = mido.MidiFile(ticks_per_beat=TPB); t = mido.MidiTrack(); m.tracks.append(t); t.append(mido.MetaMessage('set_tempo', tempo=mido.bpm2tempo(BPM))); C = lambda c, v: mido.Message('control_change', control=c, value=v)
    ev = [(0, mido.Message('program_change', program=prog)), (0, C(101, 0)), (0, C(100, 0)), (0, C(6, 2))]; p = 0
    for w in BAI.split():
        n, d = w.split(':'); d = float(d)
        if n != '-':
            sl = n[0] == '~'; k = N[n.lstrip('~')]; a = int((p + random.uniform(0, .04)) * TPB); L = int(d * TPB); ev += [(a, mido.Message('note_on', note=k, velocity=80 + random.randint(-8, 6))), (a + int(L * (.98 if d < 1 else .92)), mido.Message('note_off', note=k))]
            for i in range(0, L, 16):
                b = -1.9 * (1 - i / 170) ** 1.5 if sl and i < 170 else -.3 * (1 - i / 60) if i < 60 else 0
                if d >= 1.5 and i > L * .35: b += .17 * min(1, (i - L * .35) / 300) * math.sin(2 * math.pi * 5.1 * i / TPB * 60 / BPM)
                x = i / L; ev += [(a + i, mido.Message('pitchwheel', pitch=int(b / 2 * 8191))), (a + i, C(11, int(118 * (.6 + .4 * math.sin(math.pi * min(1, x * 1.1 + .14)) if d >= 1 else .88))))]
        p += d
    ev.sort(key=lambda e: e[0]); c = 0
    for a, x in ev: x.time = a - c; c = a; t.append(x)
    m.save(f + '.mid'); subprocess.run(['fluidsynth', '-ni', '-g', '.7', '-R', '0', '-C', '0', '-r', str(SR), '-F', f + '.wav', '/usr/share/sounds/sf2/FluidR3_GM.sf2', f + '.mid'], capture_output=True, check=True); return doc(f + '.wav'), p * 60 / BPM


def vang(x, giay=2.2, uot=.32):
    """độ vang ngoài trời, nhẹ"""
    r = np.random.default_rng(3); n = int(giay * SR); h = r.normal(size=n) * np.exp(-np.arange(n) / SR * 3.4); h[:int(.022 * SR)] = 0; h = loc(h, 3800, 250); h /= np.sqrt((h ** 2).sum()); L = len(x) + n; return np.r_[x, np.zeros(n)] + uot * np.fft.irfft(np.fft.rfft(x, L) * np.fft.rfft(h, L), L)


def nen():
    a, giay = sao(73, 'sao73'); b, _ = sao(77, 'sao77'); T = int((giay + 1.5) * SR); d = lambda x: np.resize(x, T) if len(x) < T else x[:T]; n = min(len(a), len(b)); s = loc(a[:n] + .35 * b[:n], 5200); s = d(np.r_[vang(s), np.zeros(T)])
    x = muc(s, -35.5) + muc(d(loc(tai(2473)[SR * 4:], 9000, 180)), -43) + muc(d(loc(tai(2472)[SR * 6:], 9000, 600)), -40, .1); g = tai(2427)
    for c in range(4): i = int((3 + c * 16) * SR); y = vien(muc(loc(g, 2600), -45), 2, 3); x[i:i + len(y)] += y[:max(0, T - i)]
    y = vien(muc(loc(tai(2462), 5000), -39), .02, .3); i = int(3.6 * SR); x[i:i + len(y)] += y
    m = int(1.5 * SR); x[:m] *= np.linspace(0, 1, m) ** .5; x[-m:] *= np.linspace(1, 0, m) ** .5; return x


def cat(x, a, b): return x[int(a * SR):int(b * SR)]


def to_nhat(x, giay):
    n = int(giay * SR); e = np.convolve(x ** 2, np.ones(n), 'valid'); i = int(e.argmax()); return x[i:i + n]


if __name__ == '__main__':
    r = np.random.default_rng(1); t = np.arange(int(.85 * SR)) / SR; e = np.where(t < .5, np.sin(math.pi * t / 1.0) ** .8, np.maximum(0, 1 - (t - .5) / .35) ** 1.5)
    da = loc(r.normal(size=len(t)), 5200, 1300) * e * (1 + .35 * np.sin(2 * math.pi * 23 * t + 3 * np.sin(9 * t))); k = tai(2799); kim = loc(k, 7000, 1500); da[:min(len(da), len(kim))] += .5 * da.std() / kim.std() * kim[:len(da)]
    b = loc(r.normal(size=int(.9 * SR)), 4200, 1100); tb = np.arange(len(b)) / SR; b *= np.abs(np.sin(tb * math.pi / .45)) ** .6 * (1 + .3 * np.sin(tb * 55))
    G = {'que': nen(), 'mai': vien(muc(da, -34), .02, .1), 'buoc': vien(muc(to_nhat(loc(tai(1921), 7000), .95), -35, .1), .03, .15), 'but': vien(muc(b, -40), .05, .15), 'de': vien(muc(loc(tai(1789), 9000)[SR:SR * 7], -42), .5, 1.6)}; o = []
    for i, x in G.items():
        p = subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-ar', '24000' if i != 'que' else '32000', '-b:a', '56k', '-map_metadata', '-1', '-f', 'mp3', '-'], input=x.astype('f4').tobytes(), capture_output=True, check=True).stdout
        open(f'nen_{i}.mp3', 'wb').write(p); o.append(f'"nen.{i}":"{round(len(x) / SR * 24000)}|{base64.b64encode(p).decode()}"'); print(i, f'{len(x) / SR:.1f} giây, {len(p) / 1000:.0f} KB, mức {20 * math.log10(np.sqrt((x ** 2).mean())):.0f} dB, đỉnh {np.abs(x).max():.3f}')
    open(f'{D}/../site/giong/nen.js', 'w').write('napGiong({\n' + ',\n'.join(o) + '\n});\n')
