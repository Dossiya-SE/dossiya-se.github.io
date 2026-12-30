"""Offline integration checks. Run after build_offline.py with CHROME set."""
import os,tempfile,zipfile
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]/'watersense-regional/one'
with tempfile.TemporaryDirectory() as temp, sync_playwright() as pw:
    zipfile.ZipFile(root/'offline.zip').extractall(temp)
    browser=pw.chromium.launch(executable_path=os.environ.get('CHROME'))
    for folder in (root,Path(temp)):
        t=browser.new_page(viewport={'width':320,'height':800})
        t.context.set_offline(True)
        t.set_default_timeout(3000)
        errors=[]
        t.on('pageerror',lambda e:errors.append(str(e)))
        base=folder.as_uri()+'/'
        for old,new in [('evidence','evidence.html'),('comparison','studio.html#research'),('lab','studio.html#guided')]:
            t.goto(base+'index.html#'+old)
            t.wait_for_url(base+new)
            assert t.evaluate('document.documentElement.scrollWidth<=innerWidth')
            assert t.locator('h1').count()==1
        def go(name):
            t.click('nav a[href="#'+name+'"]')
            t.wait_for_selector('#f'+dict(guided='stage',engineering='type',research='flow')[name])
        t.select_option('#fservice','2')
        go('research')
        assert t.is_disabled('#csv') and 'suspended' in t.inner_text('#decision')
        go('guided')
        t.select_option('#fservice','0')
        t.select_option('#fstage','2')
        t.fill('#finlet','110')
        go('research')
        assert '55 L to 85 L' in t.inner_text('#handoff')
        assert t.input_value('#fflow')=='60'
        for q,ref in [(45,-.96),(60,2.02),(75,4.99)]:
            assert abs(t.evaluate('q=>estimate(values,.1,0,q).value/92.31',q)-ref)<.005
        go('engineering')
        go('research')
        t.get_by_text('Use this pump estimate',exact=True).click()
        original=t.input_value('#fintensity')
        go('engineering')
        t.evaluate("document.querySelector('#flift').closest('details').open=true")
        t.fill('#flift','26')
        go('research')
        assert original!=t.input_value('#fintensity')
        assert t.evaluate("Array.from(document.querySelectorAll('input:not([type=file]),select')).every(x=>x.labels.length>0)")
        assert not errors,errors
        print('Case transfer, legacy links, service, sensitivity and labels passed',folder==root)
        t.close()
        t=browser.new_page(viewport={'width':320,'height':800})
        t.context.set_offline(True)
        t.set_default_timeout(3000)
        t.goto(base+'studio.html#research')
        t.locator('#inputs').get_by_text('Reuse, access and maintenance',exact=True).click()
        assert t.is_disabled('#faccessA')
        for k,v in [('mass','4'),('reuse','1'),('due','8'),('done','6')]:
            t.fill('#f'+k,v)
        assert all(v in t.inner_text('#analysis') for v in ('25%','3 kg','75%'))
        t.select_option('#fassessed','1')
        for k in ('accessA','accessB'):
            t.fill('#f'+k,'80')
        assert '0 percentage points' in t.inner_text('#analysis')
        assert 'suspended' in t.inner_text('#decision') and t.is_disabled('#csv')
        t.fill('#fdone','9')
        assert 'cannot exceed' in t.inner_text('#error')
        t.close()
