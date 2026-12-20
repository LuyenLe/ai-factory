import json, subprocess, sys, os, tempfile, unittest
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
def run(*a): return subprocess.run([sys.executable, *a], capture_output=True, text=True, cwd=HERE)
class T(unittest.TestCase):
    def spec(self, **kw):
        s = json.load(open(os.path.join(HERE, "../content/N03-001.json"))); s.update(kw)
        p = tempfile.NamedTemporaryFile("w", suffix=".json", delete=False, encoding="utf8"); json.dump(s, p, ensure_ascii=False); p.close(); return p.name
    def test_real_specs_pass(self): self.assertEqual(run("qa_check.py", *[os.path.join(HERE, "../content", f) for f in os.listdir(os.path.join(HERE, "../content")) if f.endswith(".json")]).returncode, 0)
    def test_affiliate_before_approval_fails(self): self.assertEqual(run("qa_check.py", self.spec(affiliate={"link": "x"})).returncode, 1)
    def test_unverified_source_blocks_fact_checked(self): self.assertEqual(run("qa_check.py", self.spec(sources=[{"ref": "a", "url": "u", "verified": None}])).returncode, 1)
    def test_risky_wording_fails(self): self.assertEqual(run("qa_check.py", self.spec(hook="Chữa khỏi đau lưng")).returncode, 1)
    def test_published_needs_approver(self): self.assertEqual(run("qa_check.py", self.spec(status="published")).returncode, 1)
    def test_wilson(self):
        import importlib.util
        src = open(os.path.join(HERE, "metrics.py")).read().replace("\nmain()\n", "\n")
        ns = {}; exec(src, ns); lo, hi = ns["wilson"](30, 1000); self.assertTrue(0.020 < lo < 0.022 and 0.042 < hi < 0.043)
    def test_plan_matrix_valid(self): self.assertEqual(run("plan_build.py").returncode, 0)
    def test_audit_grade_rules(self):
        import backlog_audit as ba
        s = {c: 5 for c in ba.CRIT}; self.assertEqual(ba.grade(s)[1], "A")
        s["Credibility"] = 2; self.assertEqual(ba.grade(s)[1], "B")   # veto: cannot be A
        s["Credibility"] = 1; self.assertEqual(ba.grade(s)[1], "D")   # hard exclusion
        s = {c: 3 for c in ba.CRIT}; self.assertEqual(ba.grade(s)[1], "C")
    def test_audit_covers_all_backlog(self):
        import backlog_audit as ba
        self.assertEqual(len(ba.score_rows()), 90)
    def test_experiment_report_no_verdict_from_few_posts(self):
        p = tempfile.NamedTemporaryFile("w", suffix=".csv", delete=False, encoding="utf8")
        p.write("topic_id,platform,hook_variant,reach,views,three_s_views,avg_watch_s,duration_s,comments,shares,saves,follows\nN10-001,SYNTH,A,900,800,500,9,25,1,30,40,3\n"); p.close()
        out = run("experiment_report.py", p.name).stdout
        self.assertIn("NOT ENOUGH DATA", out); self.assertNotIn("CANDIDATE TĂNG", out)

class KeywordData(unittest.TestCase):
    def test_clusters_complete(self):
        import keyword_build as K, csv, os
        R = K.rows(); self.assertEqual(len(R), 60)
        self.assertEqual(round(sum(K.W.values()), 6), 1.0)
        ids = {b for r in R for b in r["bl"]}
        bl = {r["topic_id"] for r in csv.DictReader(open(os.path.join(K.ROOT, "content/backlog.csv"), encoding="utf8"))}
        self.assertEqual(ids, bl)
        for r in R:
            self.assertLessEqual(r["D"], 4); self.assertLessEqual(r["T"], 3)
            if r["tier"] in "CX": self.assertFalse(r["worth"])
class KeywordCollect(unittest.TestCase):
    def test_parse(self):
        import keyword_collect as k
        self.assertEqual(k.parse('["q",["a b","c"]]'), ["a b", "c"])
        with self.assertRaises(ValueError): k.parse('{"x":1}')
if __name__ == "__main__": unittest.main()
