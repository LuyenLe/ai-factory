#!/usr/bin/env python3
"""Summarise post metrics by niche / format / hook variant and apply the pre-declared sufficiency + candidate rules.
usage: experiment_report.py metrics.csv   (columns: topic_id,platform,hook_variant,reach,views,three_s_views,avg_watch_s,duration_s,comments,shares,saves,follows)
Rules (ASSUMPTIONS, see CONTENT_EXPERIMENT_FRAMEWORK.md): A1 reach>=500; A2 >=4 qualifying posts per group; A3 ratio vs median of the rest of the niche >=1.5 / <=0.67; A4 >=75% of the group's posts on the same side.
Prints CANDIDATE labels only: never 'winner'. Missing data prints UNKNOWN, not 0."""
import csv, os, statistics, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import plan_build as pb
MIN_REACH, MIN_POSTS, UP, DOWN, CONS = 500, 4, 1.5, 0.67, 0.75
def fnum(x):
    try: return float(x)
    except (TypeError, ValueError): return None
def post_metrics(r):
    reach = fnum(r.get("reach")); d = {"reach": reach}
    sv = sum(fnum(r.get(k)) or 0 for k in ("shares", "saves")) if fnum(r.get("shares")) is not None or fnum(r.get("saves")) is not None else None
    d["save_share_rate"] = (sv / reach) if sv is not None and reach else None
    aw, du = fnum(r.get("avg_watch_s")), fnum(r.get("duration_s")); d["retention"] = aw / du if aw is not None and du else None
    t3, v = fnum(r.get("three_s_views")), fnum(r.get("views")); d["hold3"] = t3 / v if t3 is not None and v else None
    f = fnum(r.get("follows")); d["follow_rate"] = f / reach if f is not None and reach else None
    return d
def judge(group_vals, rest_vals):
    if len(group_vals) < MIN_POSTS or len(rest_vals) < MIN_POSTS: return "NOT ENOUGH DATA (<%d qualifying posts in group or reference)" % MIN_POSTS
    ref = statistics.median(rest_vals)
    if not ref: return "UNKNOWN (reference median is 0)"
    ratios = [v / ref for v in group_vals]; m = statistics.median(group_vals) / ref
    up = sum(x >= 1 for x in ratios) / len(ratios); dn = sum(x < 1 for x in ratios) / len(ratios)
    if m >= UP and up >= CONS: return f"CANDIDATE TĂNG ({m:.2f}x, pending CEO)"
    if m <= DOWN and dn >= CONS: return f"CANDIDATE DỪNG pattern ({m:.2f}x, pending CEO)"
    return f"CANDIDATE CHỈNH/THỬ LẠI ({m:.2f}x)"
def main():
    mx, bl, _ = pb.load(); meta = {r["id"]: r for r in mx}; rows = []
    for r in csv.DictReader(open(sys.argv[1], encoding="utf8")):
        m = meta.get(r["topic_id"])
        if not m: print("SKIP unknown id", r["topic_id"]); continue
        d = post_metrics(r); d.update(niche=m["niche"], fmt=m["format"], hook=r.get("hook_variant") or "?", id=r["topic_id"], platform=r["platform"]); rows.append(d)
    ok = [d for d in rows if d["reach"] is not None and d["reach"] >= MIN_REACH]
    print(f"posts={len(rows)} qualifying(reach>={MIN_REACH})={len(ok)}")
    for metric in ("save_share_rate", "retention", "hold3", "follow_rate"):
        print(f"\n== {metric}")
        for key in ("niche", "fmt", "hook"):
            for g in sorted({d[key] for d in ok}):
                for niche in sorted({d["niche"] for d in ok}):
                    gv = [d[metric] for d in ok if d[key] == g and d["niche"] == niche and d[metric] is not None]
                    rest = [d[metric] for d in ok if not (d[key] == g) and d["niche"] == niche and d[metric] is not None]
                    if key == "niche" and g != niche: continue
                    if key == "niche": rest = [d[metric] for d in ok if d["niche"] != niche and d[metric] is not None]
                    print(f"{key}={g} (niche {niche}) n={len(gv)}: {judge(gv, rest)}")
if __name__ == "__main__": main()
