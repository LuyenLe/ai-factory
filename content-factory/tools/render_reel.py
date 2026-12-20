#!/usr/bin/env python3
"""Render a vertical video from content spec scenes with TTS. Logs engine, timings and wall time (cost proxy).
usage: render_reel.py content/ID.json OUTDIR [--engine vieneu|piper] [--piper-voice PATH] [--voice NAME] [--en-voice PATH]
English inside a scene is marked [[like this]]: those runs go to a Piper English voice (--en-voice), the rest to the Vietnamese engine; slides show the text without the markers.
Needs ffmpeg + tools/requirements.txt (HF_HUB_DISABLE_XET=1 if the Xet host is blocked)."""
import sys, os, re, subprocess, time, json, textwrap, wave
from common import load, dump, draw_card
def slide(path, title, body, foot, size=(1080,1920)):
    im, over = draw_card(size, title, [body], foot, "#1b2a41")
    if over: print("E_OVERFLOW", title); sys.exit(1)
    im.save(path)
def main():
    a = sys.argv[1:]; spec = load(a[0]); out = a[1]; os.makedirs(out, exist_ok=True)
    eng = a[a.index("--engine")+1] if "--engine" in a else "vieneu"; t0 = time.time(); parts = []; log = {"engine": eng, "scenes": []}
    if eng == "vieneu":
        from vieneu import Vieneu; tts = Vieneu()
        voice = a[a.index("--voice")+1] if "--voice" in a else None
        gen = lambda text, p: tts.save(tts.infer(text=text, **({"voice": tts.get_preset_voice(voice)} if voice else {})), p)
    else:
        from piper import PiperVoice; v = PiperVoice.load(a[a.index("--piper-voice")+1])
        def gen(text, p):
            with wave.open(p, "wb") as w: v.synthesize_wav(text, w)
    if "--en-voice" in a:
        from piper import PiperVoice; ev = PiperVoice.load(a[a.index("--en-voice")+1]); vi_gen = gen
        def mixed(text, p):
            import numpy as np
            SR = 24000; chunks = []; gap = np.zeros(int(SR*0.12), dtype=np.float32)
            for k, piece in enumerate(x for x in re.split(r"(\[\[.*?\]\])", text) if x.strip()):
                tp = p + f".{k}.wav"
                if piece.startswith("[["):
                    with wave.open(tp, "wb") as w: ev.synthesize_wav(piece[2:-2], w)
                else: vi_gen(piece.strip(), tp)
                raw = subprocess.run(["ffmpeg","-v","error","-i",tp,"-f","f32le","-ac","1","-ar",str(SR),"-"], capture_output=True, check=True).stdout
                chunks += [np.frombuffer(raw, dtype=np.float32), gap]; os.remove(tp)
            a_ = np.concatenate(chunks); a_ = a_/max(1e-6, float(abs(a_).max()))*0.9
            r = subprocess.run(["ffmpeg","-y","-v","error","-f","f32le","-ar",str(SR),"-ac","1","-i","-",p], input=a_.astype(np.float32).tobytes()); r.check_returncode()
        gen = mixed; log["en_voice"] = os.path.basename(a[a.index("--en-voice")+1])
    plain = lambda t: t.replace("[[","").replace("]]","")
    foot = ("" if "--public" in a else f"{spec['status']} - chờ CEO duyệt | ") + "Nguồn: " + "; ".join(x["ref"] for x in spec["sources"])
    log["public_render"] = "--public" in a; log["status_in_spec"] = spec["status"]
    for i, sc in enumerate(spec["scenes"], 1):
        ts = time.time(); ap = os.path.join(out, f"a{i}.wav"); gen(sc["say"], ap); g = time.time()-ts
        sp = os.path.join(out, f"s{i}.png"); slide(sp, sc["title"], plain(sc["say"]), foot); pv = os.path.join(out, f"p{i}.mp4")
        subprocess.run(["ffmpeg","-y","-loglevel","error","-loop","1","-i",sp,"-i",ap,"-shortest","-pix_fmt","yuv420p","-c:v","libx264","-c:a","aac","-r","30",pv], check=True)
        parts.append(pv); log["scenes"].append({"i": i, "words": len(plain(sc["say"]).split()), "tts_s": round(g,2)})
    lst = os.path.join(out, "list.txt"); open(lst,"w").write("\n".join(f"file '{os.path.abspath(p)}'" for p in parts))
    final = os.path.join(out, spec["id"]+".mp4"); subprocess.run(["ffmpeg","-y","-loglevel","error","-f","concat","-safe","0","-i",lst,"-c","copy",final], check=True)
    dur = float(subprocess.run(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",final],capture_output=True,text=True).stdout)
    log.update({"video_s": round(dur,2), "wall_s": round(time.time()-t0,1), "rtf_total": round((time.time()-t0)/dur,2)})
    dump(os.path.join(out, "render_log.json"), log); print(json.dumps(log, ensure_ascii=False))
    for f in os.listdir(out):
        if f[0] in "aps" and f[1:2].isdigit(): os.remove(os.path.join(out, f))
    os.remove(lst)
main()
