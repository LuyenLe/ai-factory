#!/usr/bin/env python3
"""Score the existing backlog on 10 criteria (1-5) and grade A/B/C/D. usage: backlog_audit.py [--md OUT.md] [--csv OUT.csv]
Inputs: content/backlog.csv (Relevance = its 'demand' column), intelligence/data/manual_scores.json (7 manual JUDGEMENT criteria
+ feasibility/credibility overrides), intelligence/data/rewrites.json (optional, for B/C/D). Scores are judgement, NOT performance data.
Grade rules (fixed before computing): mean of 10 criteria; A >= 3.8; B >= 3.2; C >= 2.6; else D.
Vetoes: A needs Credibility>=3, Feasibility>=3, Differentiation>=3 (else capped at B). Credibility==1 or Feasibility==1 -> D."""
import csv, json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
CRIT = ["Relevance","Pain","Curiosity","Differentiation","Shareability","Saveability","Retention","Series","Feasibility","Credibility"]
FEAS = {"text": 5, "album": 4, "reel": 3}
def grade(s):
    m = sum(s.values())/len(s)
    if s["Credibility"] == 1 or s["Feasibility"] == 1: return m, "D"
    g = "A" if m >= 3.8 else "B" if m >= 3.2 else "C" if m >= 2.6 else "D"
    if g == "A" and (s["Credibility"] < 3 or s["Feasibility"] < 3 or s["Differentiation"] < 3): g = "B"
    return m, g
def score_rows():
    man = json.load(open(os.path.join(ROOT, "intelligence/data/manual_scores.json"), encoding="utf8"))
    rows = list(csv.DictReader(open(os.path.join(ROOT, "content/backlog.csv"), encoding="utf8"))); out = []
    for r in rows:
        i = r["topic_id"]; v = [int(c) for c in man["v"][i]]
        s = {"Relevance": int(r["demand"]), "Pain": v[0], "Curiosity": v[1], "Differentiation": v[2], "Shareability": v[3], "Saveability": v[4], "Retention": v[5], "Series": v[6],
             "Feasibility": man["feasibility_override"].get(i, FEAS[r["format"]]),
             "Credibility": man["credibility"]["override"].get(i, man["credibility"]["_default"][r["niche"]])}
        assert all(1 <= x <= 5 for x in s.values()), i
        m, g = grade(s); out.append({**r, "scores": s, "mean": round(m, 2), "grade": g})
    return out
def main():
    a = sys.argv[1:]; out = score_rows()
    rw_p = os.path.join(ROOT, "intelligence/data/rewrites.json"); rw = json.load(open(rw_p, encoding="utf8")) if os.path.exists(rw_p) else {}
    if "--csv" in a:
        with open(a[a.index("--csv")+1], "w", encoding="utf8", newline="") as f:
            w = csv.writer(f); w.writerow(["topic_id","niche","pillar","format","topic","hook","source_status"]+CRIT+["mean","grade"])
            for o in out: w.writerow([o[k] for k in ("topic_id","niche","pillar","format","topic","hook","source_status")]+[o["scores"][c] for c in CRIT]+[o["mean"], o["grade"]])
    from collections import Counter
    tot = Counter(o["grade"] for o in out); print("TOTAL", dict(sorted(tot.items())))
    for n in ("N10","N05","N03"): print(n, dict(sorted(Counter(o["grade"] for o in out if o["niche"]==n).items())), "mean", round(sum(o["mean"] for o in out if o["niche"]==n)/30, 2))
    for o in out:
        if o["grade"] in "BCD" and o["topic_id"] not in rw: print("NO_REWRITE", o["topic_id"], o["grade"], o["mean"], o["topic"], "|", o["hook"])
    if "--md" in a: open(a[a.index("--md")+1], "w", encoding="utf8").write(render_md(out, rw))
def render_md(out, rw):
    L = []
    for n, name in (("N10","N10 Tiếng Anh cho người Việt"),("N05","N05 Giấc ngủ và tư thế"),("N03","N03 Đồ bếp và gia dụng")):
        L += [f"\n### {name}\n", "| ID | Chủ đề | Fmt | Điểm | Hạng | R P C D Sh Sv Rt Se F Cr | Nguồn |", "|---|---|---|---|---|---|---|"]
        for o in out:
            if o["niche"] != n: continue
            s = o["scores"]; L.append(f"| {o['topic_id']} | {o['topic']} | {o['format']} | {o['mean']} | **{o['grade']}** | {' '.join(str(s[c]) for c in CRIT)} | {o['source_status'][:4]} |")
    L += ["\n## Ý tưởng hạng B/C/D: lý do yếu, góc mới, hook viết lại\n", "| ID | Hạng | Vì sao chưa mạnh | Góc khai thác đề xuất | Hook viết lại | Format | Cần thêm nguồn |", "|---|---|---|---|---|---|---|"]
    for o in out:
        if o["grade"] in "BCD":
            x = rw.get(o["topic_id"], {}); L.append(f"| {o['topic_id']} | {o['grade']} | {x.get('why','')} | {x.get('angle','')} | {x.get('hook','')} | {x.get('format','giữ')} | {x.get('source','')} |")
    return "\n".join(L)+"\n"
if __name__ == "__main__": main()
