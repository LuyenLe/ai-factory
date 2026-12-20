#!/usr/bin/env python3
"""Validate and render the 30-item test matrix + 30-day rotation. usage: plan_build.py [--md OUT.md]
Inputs: intelligence/data/test_matrix.tsv, content/backlog.csv, tools/backlog_audit.py grades.
Checks: 10 items/niche; per niche 6 video + 3 album + 1 text; 2 items per pillar; each id in backlog; every item has >=3 distinct hooks and a hypothesis;
primary hook type balanced across niches; no niche > 1 item more than another on any day (fair rotation)."""
import csv, os, sys
from collections import Counter
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import backlog_audit as ba
ROOT = ba.ROOT; NICHES = ["N03", "N10", "N05"]; OFFSET = {"N10": 0, "N05": 1, "N03": 2}
FMT = {"video": "reel", "album": "album", "text": "text"}
def load():
    mx = list(csv.DictReader(open(os.path.join(ROOT, "intelligence/data/test_matrix.tsv"), encoding="utf8"), delimiter="|"))
    bl = {r["topic_id"]: r for r in csv.DictReader(open(os.path.join(ROOT, "content/backlog.csv"), encoding="utf8"))}
    gr = {o["topic_id"]: o for o in ba.score_rows()}
    return mx, bl, gr
def check(mx, bl):
    err = []
    for n in NICHES:
        it = [r for r in mx if r["niche"] == n]
        if len(it) != 10: err.append(f"{n}: {len(it)} items")
        c = Counter(r["format"] for r in it)
        if c != Counter({"video": 6, "album": 3, "text": 1}): err.append(f"{n}: formats {dict(c)}")
        p = Counter(bl[r["id"]]["pillar"] for r in it)
        if sorted(p.values()) != [2]*5: err.append(f"{n}: pillars {dict(p)}")
        if sorted(int(r["order"]) for r in it) != list(range(1, 11)): err.append(f"{n}: order")
    for r in mx:
        if r["id"] not in bl: err.append(f"{r['id']} not in backlog")
        hs = [r["hookA"], r["hookB"], r["hookC"]]
        if len(set(hs)) < 3 or not all(h.strip() for h in hs): err.append(f"{r['id']}: need 3 distinct hooks")
        if not r["hypothesis"].strip(): err.append(f"{r['id']}: no hypothesis")
    ids = [r["id"] for r in mx]
    if len(set(ids)) != 30: err.append("duplicate ids")
    prim = Counter("ABC"[(int(r["order"])-1+OFFSET[r["niche"]]) % 3] for r in mx)
    if max(prim.values()) - min(prim.values()) > 0: err.append(f"primary hook imbalance {dict(prim)}")
    return err
def schedule(mx):
    by = {n: sorted([r for r in mx if r["niche"] == n], key=lambda r: int(r["order"])) for n in NICHES}
    return [(d, by[NICHES[(d-1) % 3]][(d-1)//3]) for d in range(1, 31)]
def md(mx, bl, gr):
    L = ["# Ma trận thử nghiệm 30 nội dung và lịch luân phiên 30 ngày\n", "Tạo bởi `tools/plan_build.py` từ `intelligence/data/test_matrix.tsv` (ý tưởng lấy từ backlog 90 ý, không tạo mới). **Đề xuất, chưa có bài nào được duyệt hay đăng.** Hook là văn bản thử nghiệm: bài nào dùng tuyên bố cần nguồn phải kiểm nguồn trước khi đăng (gate `fact_checked`).\n",
         "Hook chính của từng bài xoay A/B/C theo thứ tự và lệch pha giữa 3 ngách để mỗi loại hook xuất hiện đúng 10 lần (A=nỗi đau/tình huống, B=hiểu lầm/lỗi/tương phản, C=con số/thử thách/khoảng trống tò mò). Hai hook còn lại là phương án dự phòng cho CEO chọn hoặc đăng lại sau. **Hạn chế:** hook chính trộn với chủ đề và vị trí; 10 bài mỗi ngách chỉ sinh giả thuyết, không kết luận (xem `CONTENT_EXPERIMENT_FRAMEWORK.md`).\n",
         "## Lịch (D1 = ngày CEO chọn; nhịp 1 bài/ngày là đề xuất)\n", "| Ngày | Ngách | ID | Định dạng | Trụ | Hạng audit | Hook chính | Trạng thái nguồn |", "|---|---|---|---|---|---|---|---|"]
    for d, r in schedule(mx):
        k = "ABC"[(int(r["order"])-1+OFFSET[r["niche"]]) % 3]; g = gr[r["id"]]
        L.append(f"| D{d} | {r['niche']} | {r['id']} | {r['format']} | {bl[r['id']]['pillar']} | {g['grade']} | {k}: {r['hook'+k]} | {bl[r['id']]['source_status']} |")
    L += ["\n## Ma trận chi tiết: 3 phương án hook và giả thuyết\n", "| ID | A (nỗi đau) | B (hiểu lầm/tương phản) | C (số/thử thách/tò mò) | Giả thuyết cần kiểm chứng | Biến đang xem xét |", "|---|---|---|---|---|---|"]
    for r in sorted(mx, key=lambda r: (NICHES.index(r["niche"]), int(r["order"]))):
        L.append(f"| {r['id']} | {r['hookA']} | {r['hookB']} | {r['hookC']} | {r['hypothesis']} | {r['variable']} |")
    return "\n".join(L)+"\n"
if __name__ == "__main__":
    mx, bl, gr = load(); err = check(mx, bl)
    if err: print("FAIL:\n" + "\n".join(err)); sys.exit(1)
    c = Counter(gr[r["id"]]["grade"] for r in mx); print("OK 30 items; audit grades in matrix:", dict(sorted(c.items())))
    if "--md" in sys.argv: open(sys.argv[sys.argv.index("--md")+1], "w", encoding="utf8").write(md(mx, bl, gr))
