#!/usr/bin/env python3
"""Keyword intelligence builder. usage: keyword_build.py [--md OUTDIR] ; no args = print summary.
Reads intelligence/keyword/clusters.py (qualitative cluster data) + content/backlog.csv. Never invents volume/KD/trend%.
Rules fixed BEFORE scoring (see RESEARCH docs):
 demand component (weight .25) is a PROXY from the evidence tier: A=4, B=3, C=2, X=1 (max 4: a 5 needs real volume data).
 trend (.15) 1-3 only (no trend data): 3 only when seasonal/retail-push evidence exists, else 2 (1 if nothing).
 pain (.20), video (.15), competition (.15), differentiation (.10): JUDGEMENT 1-5 written in clusters.py.
 'data-supported share' = weight of components backed by observation: demand if tier A/B (.25), competition if saturated flag observed (.15), trend if seasonal evidence (.15).
 'worth producing' needs tier A/B AND video>=3 AND not flagged avoid. Backlog status: VALIDATED(tier A) / PROMISING(tier B) / WEAK(tier C or X or unmapped) ; GAP = tier A/B cluster with no backlog idea."""
import sys, os, csv
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
sys.path.insert(0, os.path.join(ROOT, "intelligence", "keyword")); import clusters as C
W = dict(D=.25, T=.15, P=.20, V=.15, C=.15, Df=.10); DEM = dict(A=4, B=3, C=2, X=1)
def rows():
    out = []
    for n, L in C.ALL.items():
        for k in L:
            (cid, name, core, sec, intent, aud, prob, tier, srcs, season, bl, sc, sat, seas, note) = k
            T, P, V, Cp, Df = sc; D = DEM[tier]; T = min(T, 3) if not seas else min(max(T, 3), 3)
            tot = W["D"]*D + W["T"]*T + W["P"]*P + W["V"]*V + W["C"]*Cp + W["Df"]*Df
            cov = (W["D"] if tier in "AB" else 0) + (W["C"] if sat else 0) + (W["T"] if seas else 0)
            avoid = "NÊN TRÁNH" in note
            worth = tier in "AB" and V >= 3 and not avoid
            out.append(dict(niche=n, id=f"{n}-{cid}", cid=cid, name=name, core=core, sec=sec, intent=intent, aud=aud, prob=prob, tier=tier, srcs=srcs, bl=bl.split(), D=D, T=T, P=P, V=V, Cp=Cp, Df=Df, total=round(tot, 2), cov=round(cov, 2), sat=sat, seas=seas, note=note, worth=worth, avoid=avoid))
    return out
def backlog_status(R):
    by = {r["id"].split("-K")[0]+"-K"+r["cid"][1:]: r for r in R}; cl = {}
    for r in R:
        for b in r["bl"]: cl.setdefault(b, []).append(r)
    res = {}
    for b, rs in cl.items():
        best = min(rs, key=lambda r: "ABCX".index(r["tier"]))
        res[b] = ("VALIDATED" if best["tier"] == "A" else "PROMISING" if best["tier"] == "B" else "WEAK", best)
    return res
def gaps(R): return [r for r in R if r["tier"] in "AB" and not r["bl"] and not r["avoid"]]
if __name__ == "__main__":
    R = rows(); bs = backlog_status(R); import collections
    print("clusters", len(R), collections.Counter(r["tier"] for r in R))
    print("backlog", collections.Counter(v[0] for v in bs.values()), len(bs), "GAP clusters", len(gaps(R)))
    for n in C.ALL:
        top = sorted([r for r in R if r["niche"] == n and r["worth"]], key=lambda r: -r["total"])[:6]
        print(n, [(r["cid"], r["total"], r["cov"]) for r in top])
