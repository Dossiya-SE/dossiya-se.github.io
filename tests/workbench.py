"""Verify derived inventories against the existing model in the offline studio."""
import os, tempfile, zipfile
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]/'watersense-regional/one'
with tempfile.TemporaryDirectory() as folder,sync_playwright() as pw:
    zipfile.ZipFile(root/'offline.zip').extractall(folder)
    browser=pw.chromium.launch(executable_path=os.environ.get('CHROME'))
    for w in [320,375,768,1440]:
        t=browser.new_page(viewport={'width':w,'height':900})
        t.set_default_timeout(3000)
        t.context.set_offline(True)
        errors=[]
        t.on('pageerror',lambda e:errors.append(str(e)))
        t.goto((Path(folder)/'studio.html').as_uri()+'#engineering')
        def view(key):
            t.click('[data-page='+key+']')
            assert t.is_visible('#'+key)
            assert t.evaluate('document.documentElement.scrollWidth<=innerWidth')
        t.click('#network button:last-child')
        assert t.input_value('#part')=='Losses'
        t.locator('#hour').press('End')
        assert 'Hour 24' in t.inner_text('#reading')
        view('inventory')
        assert '360 L' in t.inner_text('#inventory') and '960 L' in t.inner_text('#inventory')
        assert t.inner_text('#inventory b')=='0 L'
        for key in ['impact','results','docs','diagram']:view(key)
        if w<761:t.click('#tree summary')
        t.click('#branches a[href="#research"]')
        t.wait_for_selector('#fflow')
        view('impact')
        assert 'unquantified' in t.inner_text('#impact')
        t.click('#branches button:last-child')
        assert t.is_visible('#fowner')
        t.click('#branches button:has-text("Equipment lifecycle")')
        t.fill('#fco2','2')
        assert '-2' in t.inner_text('#impact')
        t.fill('#fco2','-1')
        assert 'unavailable' in t.inner_text('#impact')
        assert not errors,errors
        t.close()
        print(w,'offline workbench passed')
