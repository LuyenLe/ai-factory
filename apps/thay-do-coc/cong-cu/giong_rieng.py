"""Tạo giọng riêng từ bản ghi của chính mình (VieNeu-TTS v3 Turbo, Apache 2.0: được dùng cho sản phẩm bán).

  python cong-cu/giong_rieng.py <tên giọng> ban_ghi1.m4a [ban_ghi2.wav ...]

Bản ghi: 1 đến 5 phút, một người nói, phòng yên, đọc đúng kiểu muốn nghe trong app. Chỉ dùng giọng của mình hoặc của người đã đồng ý.
Máy cắt bản ghi thành các đoạn 5 đến 8 giây, thử nhân bản từng đoạn, rồi chấm hai điểm: giống giọng gốc bao nhiêu và đọc rõ chữ bao nhiêu.
Chất giọng là trung bình của mọi đoạn đọc (rõ chữ hơn lấy một đoạn). Cách nói thì lưu hai kiểu, kèm ba câu đọc thử mỗi kiểu:
  giong/<tên>.npz      nói theo đúng cách trong bản ghi
  giong/<tên>_ke.npz   nói theo nhịp kể chuyện của giọng mẫu KE, vẫn giữ chất giọng của người ghi
Bản ghi hát làm giọng kéo dài chữ (khoảng 2 tiếng mỗi giây so với hơn 3), nên chỉ đưa bản đọc hoặc bản nói vào đây.
Thu cả app bằng giọng đó: GIONG=giong/<tên>.npz python cong-cu/tao_giong.py loi.json
"""
import os, subprocess, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
import tao_giong as T

KE = 'Ngọc Linh'  # giọng nữ kể chuyện có sẵn, chỉ mượn nhịp
THU = ['Chào các con! Hôm nay mình cùng học một câu tục ngữ thật hay nhé.', 'Có công mài sắt, có ngày nên kim.', 'Giỏi quá! Con đã hiểu nghĩa của câu này rồi đấy.']


def mo_tep(f):
    return np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', f, '-f', 'f32le', '-ac', '1', '-ar', '48000', '-'], capture_output=True, check=True).stdout, 'f4').copy()


def cat(a, sr=48000):
    """cắt ở chỗ nghỉ, gom thành đoạn 5 đến 8 giây, bỏ đoạn quá nhỏ hoặc vỡ tiếng"""
    n = sr // 50; e = np.sqrt((a[:len(a) // n * n].reshape(-1, n) ** 2).mean(1) + 1e-12); im = e < max(np.percentile(e, 15) * 2.2, np.percentile(e, 90) * .06)
    diem = [0] + [i for i in range(6, len(e) - 6) if im[i - 5:i + 6].all()] + [len(e)]; ra, i = [], 0
    while i < len(diem) - 1:
        j = [k for k in range(i + 1, len(diem)) if 250 <= diem[k] - diem[i] <= 400]
        if not j: i += 1; continue
        x = a[diem[i] * n:diem[j[-1]] * n]
        if np.abs(x).max() < .995 and im[diem[i]:diem[j[-1]]].mean() < .45: ra.append(x)
        i = j[-1]
    return ra or [a[:8 * sr]]


def main(ten, *tep):
    import soundfile as sf
    T.mo(); V = T.V; os.makedirs('giong', exist_ok=True); A = [mo_tep(f) for f in tep]; doan = [x for a in A for x in cat(a)]
    doan = doan[:: max(1, len(doan) // 8)][:8]; giong = lambda f: (lambda v: v / np.linalg.norm(v))(np.asarray(V.engine.extract_speaker_emb(f), 'f4').ravel()); goc = []
    for i, x in enumerate(doan): sf.write(f'giong/_{i}.wav', x, 48000); goc.append(giong(f'giong/_{i}.wav'))
    tb = np.mean(goc, 0); tb = np.mean([x for x in goc if x @ tb / np.linalg.norm(tb) > .8] or goc, 0); tb /= np.linalg.norm(tb); print(f'{sum(map(len, A)) / 48000:.0f} giây ghi, thử {len(doan)} đoạn', flush=True); kq = []
    for i in range(len(doan)):
        V.add_voice(f'_{i}', f'giong/_{i}.wav'); g, r = [], []
        for t in THU[:2]:
            a = np.asarray(V.infer(t, voice=f'_{i}', temperature=.7), 'f4').ravel(); sf.write('giong/_t.wav', a, 48000); g.append(float(giong('giong/_t.wav') @ tb)); r.append(T.SequenceMatcher(None, T.sach(T.nghe(T.logp(a))[0]), T.sach(t)).ratio())
        kq.append((np.mean(g) + .5 * np.mean(r), np.mean(g), np.mean(r), i)); print(f'đoạn {i}: giống {np.mean(g):.2f}, rõ chữ {np.mean(r):.2f}', flush=True)
    d, g, r, i = max(kq); v, cao = V._preset_voices[f'_{i}'], float(np.mean([np.linalg.norm(V._preset_voices[f'_{k}']['speaker_emb']) for k in range(len(doan))]))
    emb = (tb * cao).astype('f4').reshape(np.shape(v['speaker_emb']))
    for duoi, codes in (('', v['codes']), ('_ke', V._preset_voices[KE]['codes'])):
        np.savez(f'giong/{ten}{duoi}.npz', emb=emb, codes=codes); V._preset_voices['_x'] = {**v, 'speaker_emb': emb, 'codes': codes}
        for n, t in enumerate(THU):
            a = np.asarray(V.infer(t, voice='_x', temperature=.7), 'f4').ravel(); sf.write('giong/_t.wav', a, 48000); subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', 'giong/_t.wav', '-b:a', '96k', f'giong/{ten}{duoi}_{n + 1}.mp3'], check=True)
    for f in os.listdir('giong'):
        if f.startswith('_'): os.remove('giong/' + f)
    print(f'chọn đoạn {i}: giống {g:.2f}, rõ chữ {r:.2f} -> giong/{ten}.npz'); return g, r


if __name__ == '__main__': main(*sys.argv[1:])
