#!/usr/bin/env python3
"""Visual Lab prototypes (Pillow only, no paid service): three layouts that carry meaning without sound or a wall of text.
usage: visual_lab.py OUTDIR   -> compare.png (Sai/Đúng), dialogue.png (hội thoại), formula.png (sơ đồ công thức)
These are LAYOUT prototypes with placeholder content taken from existing specs; they are not approved content."""
import sys, os, textwrap
from PIL import Image, ImageDraw, ImageFont
from common import font_paths
B, R = font_paths(); W, H = 1080, 1350
def F(sz, bold=False): return ImageFont.truetype(B if bold else R, sz)
def wrap(d, text, font, maxw):
    out, line = [], ""
    for w in text.split():
        t = (line+" "+w).strip()
        if d.textlength(t, font=font) <= maxw: line = t
        else: out.append(line); line = w
    return out+[line] if line else out
def ctext(d, xy, text, font, fill, maxw):
    x, y = xy
    for ln in wrap(d, text, font, maxw):
        w = d.textlength(ln, font=font); d.text((x-w/2, y), ln, font=font, fill=fill); y += font.size*1.3
    return y
def compare(path):
    im = Image.new("RGB", (W, H), "#f4efe6"); d = ImageDraw.Draw(im)
    ctext(d, (W/2, 70), "Chảo của bạn dùng được trên bếp từ không?", F(54, True), "#1b2a41", 960)
    for i, (head, col, items, mark) in enumerate([("SAI", "#c0392b", ["Chỉ nhìn giá và mẫu mã", "Không xem nhãn dưới đáy"], "✗"), ("ĐÚNG", "#2e7d32", ["Đưa nam châm vào đáy chảo", "Nam châm hít chắc: có thể hợp bếp từ", "Vẫn đối chiếu nhãn nhà sản xuất"], "✓")]):
        x0 = 60+i*510; d.rounded_rectangle((x0, 300, x0+450, 1180), 28, fill="white", outline=col, width=6)
        d.rounded_rectangle((x0, 300, x0+450, 400), 28, fill=col); ctext(d, (x0+225, 322), head, F(52, True), "white", 400)
        cx, cy = x0+225, 520; d.ellipse((cx-90, cy-90, cx+90, cy+90), outline=col, width=10)
        d.line((cx-40, cy-40, cx+40, cy+40) if i == 0 else (cx-45, cy+5, cx-10, cy+45), fill=col, width=14)
        d.line((cx+40, cy-40, cx-40, cy+40) if i == 0 else (cx-10, cy+45, cx+50, cy-40), fill=col, width=14)
        y = 700
        for it in items: y = ctext(d, (x0+225, y), it, F(34), "#222", 390)+24
    ctext(d, (W/2, 1230), "Kiểm chứng bằng nhãn của hãng trước khi mua", F(34, True), "#555", 960); im.save(path)
def dialogue(path):
    im = Image.new("RGB", (W, H), "#173a5e"); d = ImageDraw.Draw(im)
    ctext(d, (W/2, 60), "Say hay Tell?", F(72, True), "#f2b84b", 960)
    lines = [("L", "Can you tell me how to get to the bus station?", "#ffffff", "#173a5e"), ("M", "Sure. Turn left at the corner.", "#f2b84b", "#173a5e"), ("L", "She said goodbye to all her friends.", "#ffffff", "#173a5e")]
    y = 230
    for who, txt, bg, fg in lines:
        right = who == "M"; cx = 880 if right else 200
        d.ellipse((cx-70, y, cx+70, y+140), fill="#e9edf2" if not right else "#f6d58e"); d.text((cx-24, y+38), who, font=F(64, True), fill="#173a5e")
        bx0, bx1 = (80, 760) if right else (330, 1010)
        fnt = F(40, True); ls = wrap(d, txt, fnt, 580); h = len(ls)*54+50
        d.rounded_rectangle((bx0, y, bx1, y+h), 32, fill=bg)
        ty = y+25
        for ln in ls: d.text((bx0+40, ty), ln, font=fnt, fill=fg); ty += 54
        y += max(h, 150)+60
    ctext(d, (W/2, 1100), "TELL + người nghe  ·  SAY + lời nói", F(44, True), "#f2b84b", 960)
    ctext(d, (W/2, 1200), "Mẹo học, không phải quy tắc tuyệt đối", F(32), "#c9d6e4", 960); im.save(path)
def formula(path):
    im = Image.new("RGB", (W, H), "#f4efe6"); d = ImageDraw.Draw(im)
    ctext(d, (W/2, 70), "Tiền điện của một thiết bị trong 1 lần dùng", F(52, True), "#1b2a41", 960)
    boxes = [("kW", "công suất trên nhãn"), ("×  giờ", "thời gian dùng"), ("×  giá", "đồng/kWh trên hóa đơn")]
    for i, (a, b) in enumerate(boxes):
        x0 = 60+i*330; d.rounded_rectangle((x0, 330, x0+300, 700), 30, fill="white", outline="#1b2a41", width=6)
        ctext(d, (x0+150, 410), a, F(64, True), "#1b2a41", 270); ctext(d, (x0+150, 560), b, F(30), "#444", 260)
    d.rounded_rectangle((60, 800, 1020, 1000), 30, fill="#1b2a41"); ctext(d, (W/2, 860), "= số tiền bạn trả cho 1 lần dùng", F(44, True), "#f2b84b", 880)
    ctext(d, (W/2, 1080), "Số ví dụ trong video là GIẢ ĐỊNH, thay bằng số trên nhãn và hóa đơn nhà bạn", F(32), "#555", 900); im.save(path)
if __name__ == "__main__":
    out = sys.argv[1]; os.makedirs(out, exist_ok=True)
    compare(os.path.join(out, "compare.png")); dialogue(os.path.join(out, "dialogue.png")); formula(os.path.join(out, "formula.png")); print("ok")
