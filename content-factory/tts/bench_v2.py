#!/usr/bin/env python3
"""Shared TTS benchmark v2. usage: bench_v2.py OUTDIR --engines vieneu,piper,mixed[,edge][,ivoice] [--vi-voice NAME] [--en-voice PATH] [--piper-vi PATH] [--asr small|none]
Adapters: vieneu (Vieneu preset voice), piper (vi voice), mixed (vieneu for Vietnamese + Piper English for [[...]]), edge (OPT-IN: unofficial MS service, ToS unread),
ivoice (needs tts/ivoice_adapter.py with synth(text, path); absent -> SKIPPED, nothing is assumed about iVoice). Never changes the default engine.
Outputs: OUTDIR/<engine>_<id>.wav + results.json (duration_s, gen_s, rtf, words_per_s, wer for Vietnamese-only items). Human scoring sheet: see TTS_BENCHMARK_PROTOCOL.md."""
import sys, os, re, json, time, wave, subprocess, unicodedata, importlib.util
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); SR = 24000
def strip(t): return t.replace("[[", "").replace("]]", "")
def dur(p): return float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", p], capture_output=True, text=True).stdout)
def pcm(p, sr=SR): return np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-f", "f32le", "-ac", "1", "-ar", str(sr), "-"], capture_output=True, check=True).stdout, dtype=np.float32)
def norm(s): s = unicodedata.normalize("NFC", s.lower()); return re.sub(r"\s+", " ", re.sub(r"[^\w\s]", " ", s)).strip().split()
def wer(r, h):
    d = list(range(len(h)+1))
    for i in range(1, len(r)+1):
        p = d[:]; d[0] = i
        for j in range(1, len(h)+1): d[j] = min(p[j]+1, d[j-1]+1, p[j-1]+(r[i-1] != h[j-1]))
    return d[len(h)] / max(1, len(r))
def make(engine, a):
    opt = lambda k, dflt=None: a[a.index(k)+1] if k in a else dflt
    if engine in ("vieneu", "mixed"):
        from vieneu import Vieneu; tts = Vieneu(); voice = opt("--vi-voice", "Trúc Ly")
        vi = lambda t, p: tts.save(tts.infer(t, voice=tts.get_preset_voice(voice)), p)
        if engine == "vieneu": return lambda t, p: vi(strip(t), p)
        from piper import PiperVoice; ev = PiperVoice.load(opt("--en-voice"))
        def mixed(t, p):
            ch = []; gap = np.zeros(int(SR*0.12), dtype=np.float32)
            for k, piece in enumerate(x for x in re.split(r"(\[\[.*?\]\])", t) if x.strip()):
                tp = p + f".{k}.wav"
                if piece.startswith("[["):
                    with wave.open(tp, "wb") as w: ev.synthesize_wav(piece[2:-2], w)
                else: vi(piece.strip(), tp)
                ch += [pcm(tp), gap]; os.remove(tp)
            x = np.concatenate(ch); x = x / max(1e-6, float(abs(x).max())) * 0.9
            subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", p], input=x.astype(np.float32).tobytes(), check=True)
        return mixed
    if engine == "piper":
        from piper import PiperVoice; v = PiperVoice.load(opt("--piper-vi"))
        def f(t, p):
            with wave.open(p, "wb") as w: v.synthesize_wav(strip(t), w)
        return f
    if engine == "edge":
        import asyncio, certifi; certifi.where = lambda: "/root/.ccr/ca-bundle.crt"; import edge_tts
        return lambda t, p: asyncio.run(edge_tts.Communicate(strip(t), "vi-VN-HoaiMyNeural").save(p))
    if engine == "ivoice":
        path = os.path.join(HERE, "ivoice_adapter.py")
        if not os.path.exists(path): return None
        spec = importlib.util.spec_from_file_location("ivoice_adapter", path); m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
        return lambda t, p: m.synth(strip(t), p)
def main():
    a = sys.argv[1:]; out = a[0]; os.makedirs(out, exist_ok=True)
    engines = a[a.index("--engines")+1].split(",") if "--engines" in a else ["vieneu"]
    items = json.load(open(os.path.join(HERE, "bench_v2/scripts.json"), encoding="utf8"))["items"]
    asr = None
    if (a[a.index("--asr")+1] if "--asr" in a else "small") != "none":
        from faster_whisper import WhisperModel; asr = WhisperModel("small", device="cpu", compute_type="int8")
    res = {}
    for e in engines:
        gen = make(e, a)
        if gen is None: res[e] = "SKIPPED: adapter missing (no assumption made about this engine)"; print(e, res[e]); continue
        res[e] = []
        for it in items:
            ext = "mp3" if e == "edge" else "wav"; p = os.path.join(out, f"{e}_{it['id']}.{ext}"); t0 = time.time()
            try: gen(it["text"], p)
            except Exception as ex: res[e].append({"id": it["id"], "error": f"{type(ex).__name__}: {str(ex)[:100]}"}); print(e, it["id"], "ERROR", ex); continue
            g = time.time() - t0; d = dur(p); words = len(strip(it["text"]).split()); row = {"id": it["id"], "cat": it["cat"], "audio_s": round(d, 2), "gen_s": round(g, 2), "rtf": round(g/d, 3), "words_per_s": round(words/d, 2)}
            if asr and "[[" not in it["text"]:
                seg, _ = asr.transcribe(pcm(p, 16000), language="vi", beam_size=5); row["wer_whisper_small"] = round(wer(norm(it["text"]), norm(" ".join(s.text for s in seg))), 3)
            res[e].append(row); print(e, row)
    json.dump(res, open(os.path.join(out, "results.json"), "w"), ensure_ascii=False, indent=1)
if __name__ == "__main__": main()
