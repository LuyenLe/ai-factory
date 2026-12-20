#!/usr/bin/env python3
"""Visual Lab v2: same three topics as visual_lab.py, redrawn after the review in intelligence/VISUAL_REVIEW.md.
usage: visual_lab_v2.py OUTDIR -> compare_v2.png, dialogue_v2.png, formula_v2.png (v1 files are kept, not replaced).
Layout prototypes only; text comes from existing specs / the source pages read on 2026-12-20; not approved content."""
import sys, os
from PIL import Image, ImageDraw
from visual_lab import F, wrap, ctext, W, H
INK, CREAM, GOLD, RED, GREEN = "#1b2a41", "#f4efe6", "#f2b84b", "#c0392b", "#2e7d32"
def source(d, text, col="#666"): ctext(d, (W/2, 1262), text, F(26), col, 940)
def pan(d, x, y, col="#8d99a6"):
    d.rounded_rectangle((x, y, x+330, y+70), 18, fill=col); d.polygon([(x+330, y+14), (x+520, y+30), (x+520, y+52), (x+330, y+56)], fill="#5b4636")
    d.rounded_rectangle((x+20, y+70, x+310, y+92), 8, fill="#4d5863")
def magnet(d, x, y):
    d.rounded_rectangle((x, y, x+90, y+70), 12, fill="#d33"); d.rectangle((x+45, y, x+90, y+70), fill="#bbb"); d.rounded_rectangle((x, y, x+90, y+70), 12, outline="#222", width=4)
def compare(path):
    im = Image.new("RGB", (W, H), CREAM); d = ImageDraw.Draw(im)
    ctext(d, (W/2, 90), "Chảo cũ ở nhà có lên được bếp từ không?", F(56, True), INK, 940)
    ctext(d, (W/2, 250), "Thử trong 5 giây bằng nam châm tủ lạnh", F(38), "#444", 940)
    # top: stick
    d.rounded_rectangle((60, 340, 1020, 740), 30, fill="white", outline=GREEN, width=6)
    pan(d, 190, 560); magnet(d, 290, 482)
    for k in range(3): d.line((300+k*28, 548, 300+k*28, 560), fill=GREEN, width=5)
    d.text((100, 365), "✓", font=F(64, True), fill=GREEN); d.text((190, 380), "DÍNH CHẮC", font=F(52, True), fill=GREEN)
    ctext(d, (W/2+110, 650), "→ có thể dùng", F(40, True), GREEN, 480)
    # bottom: no stick
    d.rounded_rectangle((60, 780, 1020, 1180), 30, fill="white", outline=RED, width=6)
    pan(d, 190, 1000, "#aeb7c0"); magnet(d, 290, 880); d.line((335, 960, 335, 985), fill=RED, width=6); d.polygon([(320, 985), (350, 985), (335, 1000)], fill=RED)
    d.text((100, 805), "✗", font=F(64, True), fill=RED); d.text((190, 820), "KHÔNG DÍNH / DÍNH YẾU", font=F(52, True), fill=RED)
    ctext(d, (W/2+110, 1090), "→ có thể không dùng", F(40, True), RED, 480)
    ctext(d, (W/2, 1205), "Thử cả đáy lẫn thành chảo, rồi xem nhãn của hãng", F(32, True), INK, 940)
    source(d, "Nguồn: CHOICE, Consumer Reports, KitchenAid (đọc 20/12/2026)"); im.save(path)
def hl(d, x, y, text, key, fnt, fg, hi):
    for w in text.split():
        c = hi if w.strip("?.,").lower() in key else fg
        d.text((x, y), w, font=fnt, fill=c); x += d.textlength(w+" ", font=fnt)
def dialogue(path):
    im = Image.new("RGB", (W, H), "#173a5e"); d = ImageDraw.Draw(im)
    ctext(d, (W/2, 80), "Say hay Tell?", F(84, True), GOLD, 940)
    ctext(d, (W/2, 215), "Nhìn xem ai là người nghe", F(40), "#c9d6e4", 940)
    cards = [("TELL", "Can you tell me how to get to the bus station?", {"tell"}, "Có người nghe: tell me"), ("SAY", "She said goodbye to all her friends.", {"said"}, "Chỉ lời nói: said goodbye")]
    y = 330
    for tag, sent, key, note in cards:
        d.rounded_rectangle((70, y, 1010, y+380), 34, fill="white")
        d.rounded_rectangle((70, y, 330, y+90), 34, fill=GOLD); d.text((110, y+14), tag, font=F(56, True), fill="#173a5e")
        fnt = F(46, True); yy = y+135
        for ln in wrap(d, sent, fnt, 840): hl(d, 110, yy, ln, key, fnt, "#173a5e", "#d33"); yy += 66
        d.text((110, y+300), note, font=F(36), fill="#555"); y += 440
    ctext(d, (W/2, 1235), "Mẹo học, không phải quy tắc tuyệt đối. Ví dụ: Cambridge Dictionary", F(28), "#c9d6e4", 940); im.save(path)
def formula(path):
    im = Image.new("RGB", (W, H), CREAM); d = ImageDraw.Draw(im)
    ctext(d, (W/2, 90), "Nồi chiên chạy 1 lần tốn bao nhiêu tiền điện?", F(56, True), INK, 940)
    ctext(d, (W/2, 280), "Ví dụ GIẢ ĐỊNH (không phải số của thiết bị cụ thể):", F(34), "#a33", 940)
    for i, (big, small) in enumerate([("1,5 kW", "công suất"), ("× ⅓ giờ", "20 phút"), ("× 2.500đ", "mỗi kWh")]):
        x0 = 60+i*330; d.rounded_rectangle((x0, 380, x0+300, 640), 28, fill="white", outline=INK, width=6)
        ctext(d, (x0+150, 440), big, F(54, True), INK, 280); ctext(d, (x0+150, 560), small, F(32), "#444", 270)
    d.polygon([(540, 670), (500, 640), (580, 640)], fill=INK)
    d.rounded_rectangle((60, 700, 1020, 1000), 36, fill=INK); ctext(d, (W/2, 740), "≈ 1.250 đ", F(120, True), GOLD, 900); ctext(d, (W/2, 890), "(0,5 kWh × 2.500 đ)", F(40), "#dbe3ee", 900)
    ctext(d, (W/2, 1080), "Thay bằng công suất trên nhãn và giá trên hóa đơn nhà bạn", F(40, True), INK, 900)
    source(d, "Phép tính: kW × giờ × đồng/kWh"); im.save(path)
if __name__ == "__main__":
    out = sys.argv[1]; os.makedirs(out, exist_ok=True)
    compare(os.path.join(out, "compare_v2.png")); dialogue(os.path.join(out, "dialogue_v2.png")); formula(os.path.join(out, "formula_v2.png")); print("ok")
