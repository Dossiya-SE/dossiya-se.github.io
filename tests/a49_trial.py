"""Run after build_offline.py with CHROME set to the Chromium executable."""
import os, tempfile, zipfile, hashlib
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]/'watersense-regional/one'
with tempfile.TemporaryDirectory() as d,sync_playwright() as pw:
    zipfile.ZipFile(root/'offline.zip').extractall(d)
    b=pw.chromium.launch(executable_path=os.environ.get('CHROME'))
    for folder in [root,Path(d)]:
        assert hashlib.sha256((folder/'evidence.zip').read_bytes()).hexdigest()=='fcc7288f0f29b0dd2909184f63da08e2c8388752d23af4b0902127b40364a9ae'
        for w in (320,375,768,1440):
            t=b.new_page(viewport={'width':w,'height':850})
            t.context.set_offline(True)
            t.set_default_timeout(3000)
            t.goto((folder/'index.html').as_uri())
            assert t.evaluate('document.documentElement.scrollWidth<=innerWidth')
            for anchor in ['lab','comparison','evidence']:
                t.click('nav a[href="#'+anchor+'"]')
                assert t.locator('#'+anchor).bounding_box()['y']>=t.locator('header').bounding_box()['height']-1
            t.click('nav a[href="#lab"]')
            t.click('a[href="studio.html#engineering"]')
            t.select_option('#part','Residents')
            t.locator('#hour').press('End')
            assert 'Hour 24' in t.inner_text('#reading') and 'Unmet' in t.inner_text('#reading')
            t.evaluate("""()=>{const original=simulate; simulate=v=>{const rows=original(v);rows[0].end+=10;return rows};update()}""")
            assert t.is_disabled('#csv') and 'failed' in t.inner_text('#error')
            assert not t.is_visible('#inspector')
            t.close()
        print('Passed', 'offline bundle' if folder!=root else 'source')
