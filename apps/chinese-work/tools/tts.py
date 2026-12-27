"""Tạo âm thanh tiếng Trung offline cho các bài học, bằng piper (không cần mạng khi đọc).

Dùng cho các bài chưa có âm thanh thu sẵn (ví dụ chủ đề nâng cao 12–14). Một giọng
nền (piper zh_CN-huayan) được dịch cao độ để phân biệt các nhân vật. Kết quả ghép
thành audio/<bài>.mp3 và GỘP vào audio/index.json, không đụng tới các bài đã có.

Cài một lần:
    pip install piper-tts soundfile numpy
    # tải mô hình giọng (~63MB) về tools/voices/ :
    mkdir -p tools/voices && cd tools/voices
    base=https://huggingface.co/rhasspy/piper-voices/resolve/main/zh/zh_CN/huayan/medium
    curl -sSL -O $base/zh_CN-huayan-medium.onnx -O $base/zh_CN-huayan-medium.onnx.json

Chạy (từ thư mục apps/chinese-work):
    python3 tools/tts.py 12 13 14      # mặc định: các chủ đề nâng cao
Cần ffmpeg trong PATH.
"""
import json, os, subprocess, sys, tempfile
import numpy as np, soundfile as sf
from piper import PiperVoice, SynthesisConfig

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODEL = os.path.join(ROOT, 'tools/voices/zh_CN-huayan-medium.onnx')
SR = 24000

# mỗi nhân vật: (hệ số cao độ, tốc độ). >1 cao hơn, <1 trầm hơn.
VOICE = {
    'ruan': (1.05, 1.00), 'li': (1.00, 1.02),
    'lin': (0.90, 1.00), 'wang': (0.86, 1.06), 'chen': (0.83, 1.08),
    'zhang': (0.88, 1.04), 'kehu': (1.02, 1.00), 'gongying': (0.84, 1.05), 'siji': (0.80, 1.06),
}
DEFAULT = (0.95, 1.0)


def main(topics):
    C = json.load(open(os.path.join(ROOT, 'tools/clips.json')))
    lessons = [k for k in C if k.split('.')[0] in set(topics)]
    if not lessons:
        sys.exit('Không có bài nào cho các chủ đề: ' + ','.join(topics))
    if not os.path.exists(MODEL):
        sys.exit('Thiếu mô hình giọng: ' + MODEL + ' (xem hướng dẫn cài ở đầu file)')
    voice = PiperVoice.load(MODEL)
    wavdir = tempfile.mkdtemp(prefix='tts-')
    uniq = {h: (v[0], v[1]) for les in lessons for h, v in C[les].items()}
    print(f'{len(uniq)} đoạn cần tạo cho {len(lessons)} bài', flush=True)

    for h, (text, vname) in uniq.items():
        r, ls = VOICE.get(vname, DEFAULT)
        arr = np.concatenate([c.audio_float_array
                              for c in voice.synthesize(text, SynthesisConfig(length_scale=ls))])
        ti, to = tempfile.mktemp(suffix='.wav'), tempfile.mktemp(suffix='.wav')
        sf.write(ti, arr, 22050, subtype='PCM_16')
        af = f'asetrate=22050*{r},atempo={1.0 / r:.6f},aresample={SR}'
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', ti, '-af', af,
                        '-ar', str(SR), '-ac', '1', to], check=True)
        sf.write(os.path.join(wavdir, f'{h}.wav'), sf.read(to)[0], SR, subtype='PCM_16')
        os.unlink(ti); os.unlink(to)
    print('tạo giọng xong, đang ghép', flush=True)

    idx_path = os.path.join(ROOT, 'audio/index.json')
    ix = json.load(open(idx_path)) if os.path.exists(idx_path) else {}
    for les in lessons:
        parts = [np.zeros(int(.3 * SR))]; n = len(parts[0]); o = {}
        for k in C[les]:
            p = os.path.join(wavdir, f'{k}.wav')
            if not os.path.exists(p):
                continue
            x = sf.read(p)[0]
            o[k] = [round(n / SR, 3), round(len(x) / SR, 3)]
            parts += [x, np.zeros(int(.3 * SR))]; n += len(x) + int(.3 * SR)
        ix[les] = o
        y = (np.concatenate(parts) * 32000).astype('<i2').tobytes()
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 's16le', '-ar', str(SR),
                        '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '40k',
                        os.path.join(ROOT, f'audio/{les}.mp3')], input=y, check=True)
    json.dump(dict(sorted(ix.items())), open(idx_path, 'w'), separators=(',', ':'))
    print(f'ghép {len(lessons)} bài; index còn {len(ix)} bài', flush=True)


if __name__ == '__main__':
    main(sys.argv[1:] or ['12', '13', '14'])
