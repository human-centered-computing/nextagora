import importlib.util
import json
from pathlib import Path
import subprocess
import sys
from tempfile import TemporaryDirectory
import unittest

SCRIPT=Path(__file__).with_name('refresh-rounds.py')
spec=importlib.util.spec_from_file_location('round_trace',SCRIPT)
mod=importlib.util.module_from_spec(spec)
spec.loader.exec_module(mod)


class TraceTest(unittest.TestCase):
    def setup_fixture(self, root):
        article=root/'article'
        article.mkdir()
        (article/'round-status.json').write_text(json.dumps({'1':'recorded','2':'open'}))
        for i in (1,2):
            r=root/f'rands/rand-{i:04d}'
            (r/'evidence/reference').mkdir(parents=True)
            (r/'RESOLVE.md').write_text('- **Decision / next direction:** Review & record.\n- **Next question:** Who can approve?\n')
            (r/'EVIDENCE.md').write_text('- **Evidence type and record:** A synthetic test.\n- **Weakness / limitation:** No actual human approval.\n')
            (r/'evidence/reference/README.md').write_text('[Private](https://github.com/human-centered-computing/nextevidence/blob/'+'1'*40+'/private.md)\n[Public](https://github.com/human-centered-computing/nextagora/blob/'+'1'*40+'/source.md)\n')

    def run_script(self, root, *args):
        return subprocess.run([sys.executable,str(SCRIPT),'--topic',str(root),*args],capture_output=True,text=True)

    def test_refresh_and_stale_check_do_not_change_human_narrative(self):
        with TemporaryDirectory() as tmp:
            root=Path(tmp)
            self.setup_fixture(root)
            manuscript=root/'article/manuscript.tex'
            manuscript.write_text('Author text unchanged.')
            self.assertEqual(self.run_script(root).returncode,0)
            self.assertEqual(self.run_script(root,'--check').returncode,0)
            trace=(root/'article/round-trace.tex').read_text()
            self.assertIn(r'Review \& record.',trace)
            self.assertIn('R02: Open design work',trace)
            self.assertNotIn('nextevidence',trace)
            self.assertIn('/source.md',trace)
            evidence=root/'rands/rand-0001/EVIDENCE.md'
            evidence.write_text(evidence.read_text().replace('synthetic test','different synthetic test'))
            self.assertNotEqual(self.run_script(root,'--check').returncode,0)
            self.assertEqual(self.run_script(root).returncode,0)
            self.assertEqual(self.run_script(root,'--check').returncode,0)
            self.assertEqual(manuscript.read_text(),'Author text unchanged.')

    def test_missing_round_or_unregistered_status_fails_closed(self):
        with TemporaryDirectory() as tmp:
            root=Path(tmp)
            self.setup_fixture(root)
            (root/'rands/rand-0002').rename(root/'rands/rand-0003')
            self.assertNotEqual(self.run_script(root).returncode,0)
            (root/'rands/rand-0003').rename(root/'rands/rand-0002')
            (root/'article/round-status.json').write_text('{"1":"recorded"}')
            self.assertNotEqual(self.run_script(root).returncode,0)
