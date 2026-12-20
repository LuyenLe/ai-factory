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
if __name__ == "__main__": unittest.main()
