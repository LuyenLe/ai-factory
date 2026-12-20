#!/usr/bin/env python3
"""Render an album (carousel) from content spec slides -> PNGs. Fails (exit 1) if text overflows the slide.
usage: render_album.py content/ID.json OUTDIR [--w 1080 --h 1350] [--public]
--public: viewer-facing render, hides the internal status label (status stays in the spec/metadata)."""
import sys, textwrap, os
from common import load, draw_card
def main():
    a = sys.argv[1:]; spec = load(a[0]); out = a[1]; os.makedirs(out, exist_ok=True)
    w = int(a[a.index("--w")+1]) if "--w" in a else 1080; h = int(a[a.index("--h")+1]) if "--h" in a else 1350
    bad = 0; n = len(spec["slides"])
    for i, s in enumerate(spec["slides"], 1):
        pub = "--public" in a
        foot = f"{i}/{n}" if pub else f"{i}/{n} | {spec['status']}" + ("" if spec["status"] == "approved" else " - chờ CEO duyệt")
        if spec["sources"]: foot += " | Nguồn: " + "; ".join(x["ref"] for x in spec["sources"] if x.get("url"))
        im, over = draw_card((w, h), s["title"], s.get("lines", []), foot, s.get("bg", "#14304a"))
        if over: print(f"E_OVERFLOW slide {i}"); bad += 1
        im.save(os.path.join(out, f"slide{i}.png"))
    print(f"rendered {n} slides to {out}; overflow errors: {bad}"); sys.exit(1 if bad else 0)
main()
