#!/usr/bin/env python3
"""Remix nhiều video nguồn thành các video dọc mới theo một file kế hoạch JSON.

  remix.py probe  VIDEO...               thông số từng nguồn (JSON)
  remix.py sheet  VIDEO OUT.jpg [giây]   bảng khung hình có mốc thời gian để tìm kiểu tóc
  remix.py cuts   VIDEO [ngưỡng]         mốc chuyển cảnh
  remix.py render PLAN.json SRC_DIR OUT  dựng mọi video trong kế hoạch
  remix.py qa     PLAN.json OUT          kiểm video đã dựng

Kế hoạch: {"sources": {id: {file, title, author, license, url}},
           "styles":  {id: {src, start, end, label, crop?}},
           "outputs": [{name, title, styles: [id]}]}
"""
import json, math, re, subprocess, sys, tempfile, wave
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

W, H, FPS = 1080, 1920, 30
FONT = subprocess.run(["fc-match", "-f", "%{file}", "sans:bold:lang=vi"], capture_output=True, text=True).stdout


def run(*cmd):
    p = subprocess.run([str(c) for c in cmd], capture_output=True, text=True)
    if p.returncode:
        sys.exit(f"Lệnh lỗi: {' '.join(map(str, cmd))[:400]}\n{p.stderr[-1500:]}")
    return p


def probe(f):
    d = json.loads(run("ffprobe", "-v", "error", "-show_format", "-show_streams", "-of", "json", f).stdout)
    v = next(s for s in d["streams"] if s["codec_type"] == "video")
    a = [s for s in d["streams"] if s["codec_type"] == "audio"]
    return dict(file=str(f), duration=float(d["format"]["duration"]), width=v["width"], height=v["height"],
                fps=v["avg_frame_rate"], vcodec=v["codec_name"], audio=bool(a))


def sheet(f, out, step=2.0):
    n = math.ceil(probe(f)["duration"] / step)
    cols = 8
    run("ffmpeg", "-v", "error", "-y", "-i", f, "-vf",
        f"fps=1/{step}:start_time=0,scale=240:-2,drawtext=fontfile={FONT}:text='%{{pts\\:hms}}':x=4:y=4:"
        f"fontsize=20:fontcolor=yellow:box=1:boxcolor=black@0.6,tile={cols}x{math.ceil(n / cols)}",
        "-frames:v", "1", "-q:v", "4", out)


def cuts(f, thr=0.3):
    p = run("ffmpeg", "-i", f, "-vf", f"select='gt(scene,{thr})',showinfo", "-an", "-f", "null", "-")
    return [round(float(x), 2) for x in re.findall(r"pts_time:([\d.]+)", p.stderr)]


def text_file(tmp, name, s):
    p = Path(tmp) / f"{name}.txt"
    p.write_text(s, encoding="utf-8")
    return p


def music(path, dur, seed):
    """Nhạc nền tự sinh (không dùng nhạc của ai)."""
    import numpy as np
    sr = 44100
    t = np.arange(int(dur * sr)) / sr
    out = np.zeros_like(t)
    beat = 60 / (92 + 4 * seed)
    roots = [[220, 277.18, 329.63], [174.61, 220, 261.63], [196, 246.94, 293.66], [164.81, 207.65, 246.94]]
    roots = roots[seed % 4:] + roots[:seed % 4]
    bar = beat * 4
    for b in range(int(dur / bar) + 1):
        for f in roots[b % 4]:
            m = (t >= b * bar) & (t < (b + 1) * bar)
            x = t[m] - b * bar
            out[m] += 0.07 * np.sin(2 * np.pi * f * x) * np.minimum(1, x / 0.3) * np.minimum(1, (bar - x) / 0.3)
    for k in range(int(dur / (beat / 2)) + 1):
        s = int(k * beat / 2 * sr)
        x = np.arange(int(0.3 * sr)) / sr
        ch = roots[int(k // 8) % 4]
        n = 0.10 * np.sin(2 * np.pi * ch[k % 3] * 2 * x) * np.exp(-x * 12)
        if k % 4 == 0:
            n = n + 0.28 * np.sin(2 * np.pi * (50 + 60 * np.exp(-x * 30)) * x) * np.exp(-x * 14)
        e = min(len(out), s + len(x))
        if e > s:
            out[s:e] += n[:e - s]
    fade = np.minimum(1, np.minimum(t / 0.5, (dur - t) / 1.2)).clip(0, 1)
    pcm = (np.clip(out * fade, -1, 1) * 32000).astype("<i2")
    with wave.open(str(path), "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes(pcm.tobytes())


def dt(tf, size, y, color="white", box=None, enable=None):
    s = f"drawtext=fontfile={FONT}:textfile={tf}:fontsize={size}:fontcolor={color}:x=(w-text_w)/2:y={y}:line_spacing=14"
    if box:
        s += f":box=1:boxcolor={box}:boxborderw=22"
    if enable:
        s += f":enable='{enable}'"
    return s


ENC = ["-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-pix_fmt", "yuv420p", "-r", str(FPS)]


def render_one(plan, o, idx, src_dir, out_dir):
    with tempfile.TemporaryDirectory() as tmp:
        parts, n = [], len(o["styles"])
        for i, sid in enumerate(o["styles"], 1):
            st = plan["styles"][sid]
            so = plan["sources"][st["src"]]
            d = st["end"] - st["start"]
            crop = f"crop={st['crop']}," if st.get("crop") else ""
            lab = text_file(tmp, f"l{i}", f"{i}/{n}  {st['label']}")
            cre = text_file(tmp, f"c{i}", f"Nguồn: {so['author']} · {so['license']}")
            tit = text_file(tmp, f"t{i}", o["title"])
            fg = (f"scale={W}:1300:force_original_aspect_ratio=decrease:force_divisible_by=2:flags=lanczos")
            fc = (f"[0:v]{crop}setsar=1,fps={FPS},split[a][b];"
                  f"[a]scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},gblur=sigma=40,eq=brightness=-0.18[bg];"
                  f"[b]{fg}[fg];[bg][fg]overlay=(W-w)/2:(H-h)/2,"
                  + dt(tit, 60, 175, box="black@0.55") + "," + dt(lab, 54, 1645, box="black@0.55") + ","
                  + dt(cre, 28, 1790, color="white@0.85")
                  + f",fade=t=in:d=0.2,fade=t=out:st={d - 0.2:.3f}:d=0.2[v]")
            p = Path(tmp) / f"p{i}.mp4"
            run("ffmpeg", "-v", "error", "-y", "-ss", st["start"], "-t", d, "-i", Path(src_dir) / so["file"],
                "-filter_complex", fc, "-map", "[v]", "-an", *ENC, p)
            parts.append(p)
        used = list(dict.fromkeys(plan["styles"][s]["src"] for s in o["styles"]))
        cred = "Nguồn video\n\n" + "\n\n".join(
            f"{plan['sources'][s]['title']}\n{plan['sources'][s]['author']}\n{plan['sources'][s]['license']}" for s in used)
        end = Path(tmp) / "end.mp4"
        run("ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", f"color=c=0x1b2a41:s={W}x{H}:d=3:r={FPS}", "-vf",
            dt(text_file(tmp, "end", cred + "\n\nĐã cắt, đổi khung và thêm chữ, nhạc"), 34, "(h-text_h)/2"), *ENC, end)
        parts.append(end)
        lst = text_file(tmp, "list", "".join(f"file '{p}'\n" for p in parts))
        dur = sum(probe(p)["duration"] for p in parts)
        wav = Path(tmp) / "m.wav"
        music(wav, dur, idx)
        out = Path(out_dir) / f"{o['name']}.mp4"
        run("ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", lst, "-i", wav, "-map", "0:v", "-map", "1:a",
            "-c:v", "copy", "-af", "loudnorm=I=-16:TP=-1.5", "-ar", "44100", "-c:a", "aac", "-b:a", "128k", "-shortest",
            "-movflags", "+faststart", out)
        return out


def check_plan(plan):
    used = [s for o in plan["outputs"] for s in o["styles"]]
    errs = [f"kiểu {s} dùng hơn một lần" for s in set(used) if used.count(s) > 1]
    errs += [f"kiểu {s} chưa dùng" for s in plan["styles"] if s not in used]
    for o in plan["outputs"]:
        miss = set(plan["sources"]) - {plan["styles"][s]["src"] for s in o["styles"]}
        if miss:
            errs.append(f"{o['name']} thiếu nguồn {sorted(miss)}")
    return errs


def qa(plan, out_dir):
    bad = check_plan(plan)
    for o in plan["outputs"]:
        f = Path(out_dir) / f"{o['name']}.mp4"
        if not f.exists():
            bad.append(f"thiếu {f}"); continue
        m = probe(f)
        want = sum(plan["styles"][s]["end"] - plan["styles"][s]["start"] for s in o["styles"]) + 3
        r = run("ffmpeg", "-i", f, "-vf", "blackdetect=d=0.7:pix_th=0.06,freezedetect=n=0.001:d=2.5", "-af", "volumedetect", "-f", "null", "-").stderr
        black = re.findall(r"black_start:([\d.]+)", r)
        freeze = [x for x in re.findall(r"freeze_start: ([\d.]+)", r) if float(x) < m["duration"] - 3.3]
        vol = re.search(r"mean_volume: (-?[\d.]+)", r)
        e = []
        if (m["width"], m["height"]) != (W, H): e.append("sai kích thước")
        if abs(m["duration"] - want) > 0.7: e.append(f"dài {m['duration']:.1f}s, cần {want:.1f}s")
        if not m["audio"] or not vol or float(vol[1]) < -35: e.append("tiếng thiếu hoặc quá nhỏ")
        if black: e.append(f"màn đen tại {black}")
        if freeze: e.append(f"hình đứng tại {freeze}")
        print(f"{o['name']}: {'PASS' if not e else 'FAIL ' + '; '.join(e)} | {m['duration']:.1f}s {m['width']}x{m['height']} {m['vcodec']} {f.stat().st_size / 1e6:.1f}MB tiếng {vol and vol[1]} dB")
        bad += e
    print("Kế hoạch:", "PASS" if not check_plan(plan) else check_plan(plan))
    return not bad


if __name__ == "__main__":
    a = sys.argv[1:]
    if not a: sys.exit(__doc__)
    if a[0] == "probe": print(json.dumps([probe(f) for f in a[1:]], indent=1, ensure_ascii=False))
    elif a[0] == "sheet": sheet(a[1], a[2], float(a[3]) if len(a) > 3 else 2.0)
    elif a[0] == "cuts": print(cuts(a[1], float(a[2]) if len(a) > 2 else 0.3))
    elif a[0] in ("render", "qa"):
        plan = json.loads(Path(a[1]).read_text(encoding="utf-8"))
        if a[0] == "qa": sys.exit(0 if qa(plan, a[2]) else 1)
        if e := check_plan(plan): sys.exit("Kế hoạch lỗi: " + "; ".join(e))
        Path(a[3]).mkdir(parents=True, exist_ok=True)
        with ThreadPoolExecutor(3) as ex:
            for f in ex.map(lambda t: render_one(plan, t[1], t[0], a[2], a[3]), enumerate(plan["outputs"])): print("Đã dựng", f, flush=True)
    else: sys.exit(__doc__)
