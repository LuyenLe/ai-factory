#!/usr/bin/env python3
"""Post-publish metrics -> derived rates, variant comparison, cost. usage: metrics.py metrics.csv
CSV columns: topic_id,platform,variant,reach,views,avg_watch_s,duration_s,likes,comments,shares,saves,follows,link_clicks,orders,commission_received_vnd,production_minutes,production_cost_vnd
Views alone never decide anything. Variants are called 'non-overlapping' if 95% Wilson intervals of share and save rate do not overlap (descriptive only)."""
import csv, sys, math
def wilson(k, n, z=1.96):
    if n <= 0: return (float("nan"),)*2
    p = k/n; d = 1+z*z/n; c = p+z*z/(2*n); r = z*math.sqrt(p*(1-p)/n+z*z/(4*n*n)); return ((c-r)/d, (c+r)/d)
def f(x):
    try: return float(x)
    except: return None
def main():
    rows = list(csv.DictReader(open(sys.argv[1], encoding="utf8"))); out = []
    for r in rows:
        reach, views = f(r["reach"]), f(r["views"]); dur, aw = f(r["duration_s"]), f(r["avg_watch_s"])
        d = {"id": r["topic_id"], "platform": r["platform"], "variant": r["variant"], "reach": reach}
        d["retention"] = (aw/dur) if aw is not None and dur else None
        for k in ("shares","saves","follows","link_clicks"):
            v = f(r[k]); d[k] = v; d[k+"_rate"] = (v/reach) if v is not None and reach else None
            d[k+"_ci"] = wilson(v, reach) if v is not None and reach else None
        o, lc = f(r["orders"]), f(r["link_clicks"]); d["conv"] = (o/lc) if o is not None and lc else None
        cm, cost = f(r["commission_received_vnd"]), f(r["production_cost_vnd"]); d["net_vnd"] = (cm or 0)-(cost or 0) if cost is not None else None
        d["prod_min"] = f(r["production_minutes"]); out.append(d)
    pr = lambda x: "UNKNOWN" if x is None else f"{x:.3f}"
    for d in out:
        print(f"{d['id']} {d['platform']} v={d['variant']} reach={pr(d['reach'])} retention={pr(d['retention'])} share={pr(d['shares_rate'])} save={pr(d['saves_rate'])} follow={pr(d['follows_rate'])} ctr={pr(d['link_clicks_rate'])} conv={pr(d['conv'])} net_vnd={pr(d['net_vnd'])} prod_min={pr(d['prod_min'])}")
    by = {}
    for d in out: by.setdefault((d["id"], d["platform"]), []).append(d)
    for (i, p), v in by.items():
        if len(v) < 2: continue
        a, b = v[0], v[1]
        for k in ("shares", "saves"):
            ca, cb = a.get(k+"_ci"), b.get(k+"_ci")
            if not ca or not cb: print(f"COMPARE {i} {p} {k}: UNKNOWN (missing data)"); continue
            sep = ca[1] < cb[0] or cb[1] < ca[0]
            print(f"COMPARE {i} {p} {k}: {a['variant']} {ca[0]:.4f}-{ca[1]:.4f} vs {b['variant']} {cb[0]:.4f}-{cb[1]:.4f} -> {'INTERVALS DO NOT OVERLAP' if sep else 'INTERVALS OVERLAP'} (anecdotal: one post per arm; the post is the unit of replication, so this is NOT a verdict)")
main()
