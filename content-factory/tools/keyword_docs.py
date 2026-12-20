#!/usr/bin/env python3
"""Generate keyword-research docs from intelligence/keyword/{clusters,briefs}.py. usage: keyword_docs.py OUTDIR"""
import sys, os, csv, re
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import keyword_build as K
sys.path.insert(0, os.path.join(K.ROOT, 'intelligence', 'keyword')); import briefs as BR
ROOT = K.ROOT; C = K.C
R = K.rows(); BS = K.backlog_status(R)
bl = {r["topic_id"]: r for r in csv.DictReader(open(os.path.join(ROOT, "content/backlog.csv"), encoding="utf8"))}
TIER = {"A": "A (≥5 nguồn / có câu hỏi cộng đồng)", "B": "B (3–4 nguồn, phía cung)", "C": "C (≤2 nguồn/nhận định)", "X": "X (đã tìm, không thấy)"}
INT = C.I
def isq(k): return bool(re.search(r"(có .* không|bao nhiêu|nào|hay |sao|vì sao|thế nào|\?)", k))
def kwtype(r):
    kws = [r["core"]] + r["sec"]; q = [k for k in kws if isq(k)]; return q
def tbl(rows, head): return "\n".join(["| " + " | ".join(head) + " |", "|" + "---|"*len(head)] + ["| " + " | ".join(str(c).replace("|", "/") for c in r) + " |" for r in rows])
def niche_doc(n):
    rs = sorted([r for r in R if r["niche"] == n], key=lambda r: -r["total"]); name = C.NAMES[n]
    o = [f"# {n}_KEYWORD_INTELLIGENCE — {name} (20/12/2026)", "",
         "Liên kết: [Master](KEYWORD_RESEARCH_MASTER.md) · [Scorecard](CONTENT_OPPORTUNITY_SCORECARD.md) · [Audit backlog](BACKLOG_DEMAND_AUDIT.md) · [Nguồn](RESEARCH_SOURCE_REGISTER.md) · [Quyết định CEO](CEO_KEYWORD_DECISION_BRIEF.md)", "",
         "**Phạm vi:** tiếng Việt, người dùng ở Việt Nam, truy cập 20/12/2026 qua tìm kiếm web (WebSearch). **Không có số lượt tìm kiếm, độ khó từ khóa hay % xu hướng nào trong tài liệu này**: Google Trends, gợi ý tìm kiếm của Google/YouTube và Reddit **bị chặn** trong môi trường này (CEO không duyệt thêm quyền). Mọi tín hiệu là **phía cung** (ai đang viết về chủ đề) hoặc **định tính**, không phải số người tìm kiếm. [OBS] = cụm từ thấy trong tiêu đề/đoạn trích kết quả; [HYP] = em suy ra, chưa kiểm.", ""]
    o += [f"## 20 cụm từ khóa (xếp theo điểm cơ hội)", "", tbl([(r["cid"], r["name"], r["core"], INT[r["intent"]], r["tier"], r["total"], f"{int(r['cov']*100)}%", " ".join(r["bl"]) or "—") for r in rs], ["Mã", "Cụm", "Từ khóa chính", "Ý định", "Bằng chứng", "Điểm", "Phần có dữ liệu", "Backlog"]), ""]
    o += ["## Các loại từ khóa", ""]
    core = [(r["cid"], r["core"]) for r in rs]; q = [(r["cid"], k) for r in rs for k in kwtype(r)]
    lt = [(r["cid"], k) for r in rs for k in r["sec"] if (r["cid"], k) not in q]
    o += ["**Từ khóa lõi (core):** " + "; ".join(f"{k} ({c})" for c, k in core[:12]) + ".", "",
          "**Từ khóa câu hỏi:** " + ("; ".join(f"{k} ({c})" for c, k in q) or "—") + ".", "",
          "**Đuôi dài (long-tail) / liên quan:** " + ("; ".join(f"{k} ({c})" for c, k in lt) or "—") + ".", "",
          "**Từ khóa vấn đề (problem-based):** " + "; ".join(f"{r['prob']} ({r['cid']})" for r in rs if r['prob'])[:900] + ".", ""]
    seas = [r for r in rs if r["seas"]]
    o += ["**Theo mùa / xu hướng (chỉ tín hiệu định tính):** " + ("; ".join(f"{r['name']} ({r['cid']})" for r in seas) or "không có") + ". Cơ sở: bài mua sắm Tết 2026 của nhà bán lẻ, mùa nóng cho điều hòa, báo cáo Google 2025 cho AI. **Chưa có số Google Trends nên không gọi là 'đang tăng'**.", "",
          "**Chủ đề mới nổi:** " + ("; ".join(f"{r['name']}" for r in seas if r['tier'] in 'CB' and r['T']>=3) or "chưa đủ bằng chứng") + ".", ""]
    worth = [r for r in rs if r["worth"]][:10]
    o += ["## Top 10 chủ đề đáng sản xuất", "(điều kiện: bằng chứng A/B, độ hợp video ≥ 3, không bị gắn 'nên tránh')", "",
          tbl([(i+1, r["name"], r["core"], INT[r["intent"]], r["aud"], r["prob"], r["total"], f"{r['tier']} · {r['srcs'] or '—'}") for i, r in enumerate(worth)], ["#", "Chủ đề", "Từ khóa chính", "Ý định", "Người xem", "Vấn đề", "Điểm", "Bằng chứng · nguồn"]), ""]
    g = sorted(K.gaps([r for r in R if r["niche"] == n]), key=lambda r: -r["total"])[:5]
    o += ["## 5 cơ hội mới chưa có trong backlog (GAP)", "", tbl([(r["cid"], r["name"], r["core"], r["prob"], r["total"], r["tier"], r["note"]) for r in g], ["Mã", "Cơ hội", "Từ khóa chính", "Vấn đề", "Điểm", "Bằng chứng", "Ghi chú"]), ""]
    ev = [r for r in rs if r["tier"] in "AB" and not r["seas"]]
    o += ["## Nhu cầu bền vững (không theo mùa, có tín hiệu A/B)", "; ".join(r["name"] for r in ev) + ".", ""]
    av = [r for r in rs if r["avoid"] or r["tier"] == "X" or (r["tier"] == "A" and r["sat"] and r["Cp"] <= 1) or (r["Df"] <= 1)]
    o += ["## Chủ đề nên tránh hoặc chưa nên đầu tư", "", tbl([(r["cid"], r["name"], ("nên tránh (y tế)" if r["avoid"] else "bão hòa, khó khác biệt" if r["Df"] <= 1 or r["sat"] else "chưa có tín hiệu"), r["note"]) for r in av], ["Mã", "Chủ đề", "Lý do", "Ghi chú"]), ""]
    return "\n".join(o)
def score_doc():
    o = ["# CONTENT_OPPORTUNITY_SCORECARD — Chấm điểm cơ hội (20/12/2026)", "", "Liên kết: [Master](KEYWORD_RESEARCH_MASTER.md) · [Quyết định CEO](CEO_KEYWORD_DECISION_BRIEF.md)", "",
         "## Cách chấm (đặt trước khi chấm)", "Trọng số: nhu cầu tìm kiếm 25%, đà xu hướng 15%, nỗi đau 20%, hợp video 15%, cơ hội cạnh tranh 15%, khác biệt 10%. Thang 1–5.",
         "- **Nhu cầu tìm kiếm** = suy ra từ bằng chứng (A=4, B=3, C=2, X=1). **Tối đa 4**: điểm 5 cần số lượt tìm kiếm thật, em không có.",
         "- **Đà xu hướng** tối đa 3 (không có dữ liệu xu hướng); chỉ cho 3 khi có bằng chứng theo mùa/đợt bán hàng; còn lại 2.",
         "- **Nỗi đau, hợp video, cơ hội cạnh tranh, khác biệt** = nhận định của em dựa trên những gì quan sát được (ghi ở cột ghi chú).",
         "- **Phần có dữ liệu** = tổng trọng số các thành phần có quan sát (nhu cầu nếu A/B; cạnh tranh nếu đã thấy bão hòa; xu hướng nếu có bằng chứng mùa). Dưới 25% thì không đủ điều kiện 'đáng sản xuất'.",
         "- Điểm cao KHÔNG có nghĩa nhiều lượt xem. Điểm là thứ tự ưu tiên để thử, cần kiểm bằng dữ liệu đăng thật.", ""]
    for n in C.ALL:
        rs = sorted([r for r in R if r["niche"] == n], key=lambda r: -r["total"])
        o += [f"## {n} — {C.NAMES[n]}", "", tbl([(r["cid"], r["name"], r["D"], r["T"], r["P"], r["V"], r["Cp"], r["Df"], r["total"], f"{int(r['cov']*100)}%", "có" if r["worth"] else "không") for r in rs], ["Mã", "Cụm", "Cầu(proxy)", "Xu hướng", "Nỗi đau*", "Video*", "Cạnh tranh*", "Khác biệt*", "Tổng", "Phần có dữ liệu", "Đáng sản xuất"]), "", "*nhận định", ""]
    return "\n".join(o)
def audit_doc():
    import collections
    cnt = collections.Counter(v[0] for v in BS.values()); by = collections.defaultdict(collections.Counter)
    for b, v in BS.items(): by[b[:3]][v[0]] += 1
    o = ["# BACKLOG_DEMAND_AUDIT — Đối chiếu backlog 90 ý với bằng chứng nhu cầu (20/12/2026)", "", "Liên kết: [Scorecard](CONTENT_OPPORTUNITY_SCORECARD.md) · [Audit chất lượng cũ](BACKLOG_QUALITY_AUDIT.md) · [Quyết định CEO](CEO_KEYWORD_DECISION_BRIEF.md)", "",
         "Không sửa `content/backlog.csv`. Mỗi ý được gán vào cụm (bảng `intelligence/keyword/clusters.py`); khi một ý thuộc nhiều cụm lấy cụm có bằng chứng mạnh nhất.", "",
         "## Định nghĩa (nới hay siết đều ghi rõ)",
         "- **VALIDATED (định tính):** cụm bằng chứng A: ≥5 nguồn độc lập cùng viết về chủ đề, hoặc ≥3 nguồn cộng thêm câu hỏi/chủ đề cộng đồng. **Không phải số lượt tìm kiếm.**",
         "- **PROMISING:** bằng chứng B (3–4 nguồn, chỉ phía cung).",
         "- **WEAK:** bằng chứng C hoặc X. **Phần lớn là 'chưa tìm'** (đợt này chỉ chạy 16 truy vấn), không phải 'đã chứng minh không có nhu cầu'. Chỉ cụm X là đã tìm mà không thấy.",
         "- **GAP:** cụm A/B không có ý nào trong backlog.", "",
         f"## Kết quả: VALIDATED {cnt['VALIDATED']} · PROMISING {cnt['PROMISING']} · WEAK {cnt['WEAK']} (tổng {sum(cnt.values())})", "",
         tbl([(n, C.NAMES[n], by[n]["VALIDATED"], by[n]["PROMISING"], by[n]["WEAK"]) for n in C.ALL], ["Ngách", "Tên", "VALIDATED", "PROMISING", "WEAK"]), ""]
    o += ["## Cụm GAP (có tín hiệu, backlog chưa khai thác)", "", tbl([(r["id"], r["name"], r["tier"], r["total"], r["note"][:140]) for r in sorted(K.gaps(R), key=lambda r: -r["total"])], ["Mã", "Cụm", "Bằng chứng", "Điểm", "Ghi chú"]), ""]
    o += ["## Điều chỉnh ưu tiên đề xuất (không tự thực hiện)", "- Đưa lên: ý thuộc cụm A/B có điểm cao và hợp video (xem bảng dưới).", "- Giữ nhưng đổi góc: ý thuộc cụm bão hòa (đã có Điện Máy Xanh, FPT Shop, Vinmec...). Cần góc khác biệt, không làm lại bản chữ.", "- Hạ ưu tiên/chờ dữ liệu: ý thuộc cụm X (make vs do, đứng dậy khỏi giường, tư thế tay) và các ý y tế (ngưng thở, thai kỳ).", ""]
    for n in C.ALL:
        o += [f"## {n}", ""]
        rows = []
        for b in sorted(b for b in BS if b.startswith(n)):
            st, r = BS[b]; rows.append((b, bl[b]["topic"], st, f"{r['cid']} {r['name']}", r["total"], bl[b]["status"]))
        o += [tbl(rows, ["ID", "Ý trong backlog", "Phân loại", "Cụm", "Điểm cụm", "Trạng thái sản xuất"]), ""]
    return "\n".join(o)
def top15_doc():
    o = ["# TOP15_VIDEO_CREATIVE_BRIEFS — 15 cơ hội đề xuất ưu tiên (+1 dự phòng) (20/12/2026)", "", "Liên kết: [Scorecard](CONTENT_OPPORTUNITY_SCORECARD.md) · [Thử nghiệm 30 ngày](30_DAY_KEYWORD_CONTENT_EXPERIMENT.md) · [Quyết định CEO](CEO_KEYWORD_DECISION_BRIEF.md)", "",
         "Chọn 5 cụm điểm cao/niche (đủ điều kiện 'đáng sản xuất'); thêm một cụm vệ sinh máy xay làm dự phòng. **Hook là giả thuyết, chưa chứng minh. Không clickbait, không tuyên bố y tế, không quảng cáo sản phẩm.** Không sản xuất khi chưa qua kiểm nguồn và CEO duyệt.", ""]
    for i, (cid, title, kw, status, hooks, vis, curi, outline, cta, why, risk, fmt, plat) in enumerate(BR.B, 1):
        n, k = cid.split("-K"); r = next(x for x in R if x["niche"] == n and x["cid"] == "K"+k)
        tag = f"{i}" if i <= 15 else "16 (dự phòng)"
        o += [f"## {tag}. [{n}] {title}", "",
              f"- **Cụm/điểm:** K{k} · điểm {r['total']} · bằng chứng {r['tier']} · phần có dữ liệu {int(r['cov']*100)}% · trạng thái: {status}",
              f"- **Từ khóa chính:** {kw} · **phụ:** {'; '.join(r['sec']) or '—'} · **ý định:** {INT[r['intent']]}",
              f"- **Người xem / vấn đề:** {r['aud']} / {r['prob']}",
              "- **3 hook:** " + " · ".join(f"({j}) {h}" for j, h in zip("ABC", hooks)),
              f"- **Cảnh mở đầu (hình):** {vis}", f"- **Điểm tạo tò mò:** {curi}",
              "- **Outline:** " + " → ".join(outline), f"- **CTA:** {cta}",
              f"- **Vì sao xem hết / lưu / chia sẻ:** {why}", f"- **Format / nền tảng ưu tiên:** {fmt} / {plat}",
              f"- **Nguồn và rủi ro:** {risk} (nguồn: {r['srcs'] or 'chưa có'})", ""]
    return "\n".join(o)
if __name__ == "__main__":
    out = sys.argv[1]; os.makedirs(out, exist_ok=True)
    for n in C.ALL: open(os.path.join(out, f"{n}_KEYWORD_INTELLIGENCE.md"), "w", encoding="utf8").write(niche_doc(n))
    open(os.path.join(out, "CONTENT_OPPORTUNITY_SCORECARD.md"), "w", encoding="utf8").write(score_doc())
    open(os.path.join(out, "BACKLOG_DEMAND_AUDIT.md"), "w", encoding="utf8").write(audit_doc())
    open(os.path.join(out, "TOP15_VIDEO_CREATIVE_BRIEFS.md"), "w", encoding="utf8").write(top15_doc()); print("ok")
