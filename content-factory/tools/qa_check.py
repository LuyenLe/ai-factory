#!/usr/bin/env python3
"""Gate checks for content specs. Exit 1 on any FAIL. usage: qa_check.py content/*.json [--for-approval]
Does NOT judge truth or quality; it checks structure, source status, affiliate/disclosure gating and risky wording."""
import sys, re
from common import load, REQUIRED, FORMATS, STATUSES
RISKY = [r"chữa (khỏi|bệnh)", r"điều trị", r"đảm bảo", r"100%", r"cam kết", r"chắc chắn (giàu|kiếm)", r"hết (đau|bệnh)", r"không tác dụng phụ"]
def text_of(s):
    t = [s.get("hook",""), s.get("brief",""), s.get("cta","")]
    t += [x.get("say","") for x in s.get("scenes",[])]
    for sl in s.get("slides",[]): t += [sl.get("title","")] + sl.get("lines",[])
    t.append(s.get("body","")); return "\n".join(t)
def check(s, for_approval):
    f, w = [], []
    for k in REQUIRED:
        if k not in s or s[k] in ("", None, []): f.append(f"missing field: {k}")
    if s.get("format") not in FORMATS: f.append("format must be text|album|reel")
    if s.get("status") not in STATUSES: f.append("status invalid")
    if s.get("format") == "album" and not s.get("slides"): f.append("album needs slides")
    if s.get("format") == "reel" and not s.get("scenes"): f.append("reel needs scenes")
    if s.get("format") == "text" and not s.get("body"): f.append("text needs body")
    src = s.get("sources", []); ver = [x for x in src if x.get("verified")]
    if s.get("status") in ("fact_checked","approved","published") and (not src or len(ver) < len(src)):
        f.append("status requires every source verified (verified=date)")
    elif src and len(ver) < len(src): w.append(f"{len(src)-len(ver)} source(s) not yet verified")
    aff = s.get("affiliate") or {}
    if aff.get("link"):
        if s.get("status") != "approved": f.append("affiliate link present before CEO approval")
        if not aff.get("disclosure"): f.append("affiliate link without disclosure text")
        if not aff.get("terms_checked"): f.append("affiliate terms not marked checked")
    if s.get("status") in ("approved","published") and not s.get("approved_by"): f.append("approved/published needs approved_by")
    if for_approval and s.get("status") != "fact_checked": f.append("for approval, status must be fact_checked")
    for pat in RISKY:
        if re.search(pat, text_of(s), re.I): f.append(f"risky wording /{pat}/ - rewrite or justify with source")
    return f, w
def main():
    a = sys.argv[1:]; fa = "--for-approval" in a; files = [x for x in a if not x.startswith("--")]; bad = 0
    for p in files:
        s = load(p); f, w = check(s, fa)
        print(f"{'FAIL' if f else 'PASS'} {s.get('id', p)} [{s.get('status')}]")
        for x in f: print("   F:", x)
        for x in w: print("   W:", x)
        bad += bool(f)
    sys.exit(1 if bad else 0)
main()
