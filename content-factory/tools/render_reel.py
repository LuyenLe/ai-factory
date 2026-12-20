#!/usr/bin/env python3
"""Render a vertical video from content spec scenes with TTS. Logs engine, timings and wall time (cost proxy).
usage: render_reel.py content/ID.json OUTDIR [--engine vieneu|piper] [--piper-voice PATH] [--voice NAME]
Needs ffmpeg + tools/requirements.txt (HF_HUB_DISABLE_XET=1 if the Xet host is blocked)."""
import sys, os, subprocess, time, json, textwrap, wave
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
    foot = f"{spec['status']} - chờ CEO duyệt | Nguồn: " + "; ".join(x["ref"] for x in spec["sources"])
    for i, sc in enumerate(spec["scenes"], 1):
        ts = time.time(); ap = os.path.join(out, f"a{i}.wav"); gen(sc["say"], ap); g = time.time()-ts
        sp = os.path.join(out, f"s{i}.png"); slide(sp, sc["title"], sc["say"], foot); pv = os.path.join(out, f"p{i}.mp4")
        subprocess.run(["ffmpeg","-y","-loglevel","error","-loop","1","-i",sp,"-i",ap,"-shortest","-pix_fmt","yuv420p","-c:v","libx264","-c:a","aac","-r","30",pv], check=True)
        parts.append(pv); log["scenes"].append({"i": i, "words": len(sc["say"].split()), "tts_s": round(g,2)})
    lst = os.path.join(out, "list.txt"); open(lst,"w").write("\n".join(f"file '{os.path.abspath(p)}'" for p in parts))
    final = os.path.join(out, spec["id"]+".mp4"); subprocess.run(["ffmpeg","-y","-loglevel","error","-f","concat","-safe","0","-i",lst,"-c","copy",final], check=True)
    dur = float(subprocess.run(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",final],capture_output=True,text=True).stdout)
    log.update({"video_s": round(dur,2), "wall_s": round(time.time()-t0,1), "rtf_total": round((time.time()-t0)/dur,2)})
    dump(os.path.join(out, "render_log.json"), log); print(json.dumps(log, ensure_ascii=False))
    for f in os.listdir(out):
        if f[0] in "aps" and f[1:2].isdigit(): os.remove(os.path.join(out, f))
    os.remove(lst)
main()
