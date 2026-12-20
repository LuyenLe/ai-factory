#!/usr/bin/env python3
"""Read-only collector for PUBLIC autocomplete suggestions (Google web / YouTube). Needs suggestqueries.google.com on the network allowlist.
usage: keyword_collect.py QUERIES.txt OUT.json [--sources google,youtube] [--delay 3]
- Autocomplete suggestions are NOT search volume and NOT trend data: they show phrasings the engine offers for a prefix (personalised/regionalised ranking is not published).
- Country/language fixed: gl=vn, hl=vi. Timestamp (UTC) and endpoint recorded per query.
- No login, no cookies, no CAPTCHA handling: on any non-200 / non-JSON / consent page the run STOPS and logs the reason (it never retries around a block)."""
import sys, json, time, datetime, urllib.parse, urllib.request
EP = {"google": "https://suggestqueries.google.com/complete/search?client=firefox&hl=vi&gl=vn&q=%s",
      "youtube": "https://suggestqueries.google.com/complete/search?client=firefox&ds=yt&hl=vi&gl=vn&q=%s"}
def parse(body):
    d = json.loads(body)
    if not (isinstance(d, list) and len(d) >= 2 and isinstance(d[1], list)): raise ValueError("unexpected shape")
    return [str(x) for x in d[1]]
def fetch(src, q):
    req = urllib.request.Request(EP[src] % urllib.parse.quote(q), headers={"User-Agent": "Mozilla/5.0 (research; read-only)"})
    with urllib.request.urlopen(req, timeout=20) as r:
        if r.status != 200: raise RuntimeError(f"HTTP {r.status}")
        return r.read().decode("utf-8", "replace")
def main():
    a = sys.argv[1:]; qs = [l.strip() for l in open(a[0], encoding="utf8") if l.strip() and not l.startswith("#")]
    srcs = (a[a.index("--sources")+1] if "--sources" in a else "google,youtube").split(","); delay = float(a[a.index("--delay")+1]) if "--delay" in a else 3
    out = {"country": "VN", "lang": "vi", "kind": "autocomplete suggestions (not volume, not trend)", "results": [], "stopped": None}
    for q in qs:
        for s in srcs:
            try: sug = parse(fetch(s, q))
            except Exception as e: out["stopped"] = f"{s} | {q} | {type(e).__name__}: {e}"; json.dump(out, open(a[1], "w", encoding="utf8"), ensure_ascii=False, indent=1); print("STOPPED:", out["stopped"]); sys.exit(2)
            out["results"].append({"query": q, "source": s, "suggestions": sug, "at_utc": datetime.datetime.now(datetime.timezone.utc).isoformat(timespec="seconds")}); time.sleep(delay)
    json.dump(out, open(a[1], "w", encoding="utf8"), ensure_ascii=False, indent=1); print("ok", len(out["results"]))
if __name__ == "__main__": main()
