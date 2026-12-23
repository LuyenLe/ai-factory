"""Shared helpers for the Content Factory tools. Spec format: content/<ID>.json (see ../content/SPEC.md)."""
import json, os, sys, textwrap
REQUIRED = ["id","niche","format","status","audience","pain_point","hook","brief","pillar","cta",
            "visual_direction","sources","expected_outcome","language"]
FORMATS = {"text","album","reel"}
STATUSES = {"idea","draft","fact_checked","approved","published"}
def load(path):
    with open(path, encoding="utf8") as f: return json.load(f)
def dump(path, obj):
    with open(path, "w", encoding="utf8") as f: json.dump(obj, f, ensure_ascii=False, indent=1)
def font_paths():
    b = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"; r = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
    if not (os.path.exists(b) and os.path.exists(r)): sys.exit("E_FONT: DejaVu fonts not found; set paths in common.font_paths()")
    return b, r

def draw_card(size, title, body_lines, footer, bg="#14304a", accent="#f2b84b"):
    """One shared layout: accent bar, title, body, vertically centred block, wrapped footer. Returns (image, overflow_bool)."""
    from PIL import Image, ImageDraw, ImageFont
    w, h = size; fb, fr = font_paths(); im = Image.new("RGB", size, bg); d = ImageDraw.Draw(im)
    tf = ImageFont.truetype(fb, 78); bf = ImageFont.truetype(fr, 54); ff = ImageFont.truetype(fr, 28)
    # Wrap the title by measured pixel width: a character count lets wide Vietnamese titles run past the edge.
    maxw = w - 160; tl = []
    for word in title.split():
        if tl and tf.getlength(tl[-1] + " " + word) <= maxw: tl[-1] += " " + word
        else: tl.append(word)
    bl = [textwrap.wrap(x, 30) or [""] for x in body_lines]
    th = len(tl)*100; bh = sum(len(x)*72+30 for x in bl); total = th + (40 if bl else 0) + bh
    top, bottom = 140, h-170; y = top + max(0, (bottom-top-total)//2)
    fl = textwrap.wrap(footer, 62)
    over = (y + total > bottom or len(fl) > 5 or any(tf.getlength(l) > maxw for l in tl)
            or any(bf.getlength(l) > maxw for x in bl for l in x))
    d.rectangle([80, y-36, 80+120, y-26], fill=accent)
    for l in tl: d.text((80, y), l, font=tf, fill="#ffffff"); y += 100
    y += 40 if bl else 0
    for x in bl:
        for l in x: d.text((80, y), l, font=bf, fill="#ffffff"); y += 72
        y += 30
    fy = h-130 - 36*max(0, len(fl)-3)  # a longer footer grows upward; nothing is cut silently
    for l in fl[:5]: d.text((80, fy), l, font=ff, fill="#c9d3dd"); fy += 36
    return im, over
