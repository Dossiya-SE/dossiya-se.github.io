"""Run with Python 3 and Playwright Chromium. Set CHROME to override the executable."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import ast, itertools, os, re, math, hashlib

here = Path(__file__).resolve().parent
source = (here.parents[2] / 'watersense/index.html').read_text()
fixtures = ast.literal_eval(re.search(r'const cases=(\[.*?\])\.map', source)[1])
assert len(fixtures) == 9
demo = here / 'WaterSense_Demo.html'
print('Demo SHA256', hashlib.sha256(demo.read_bytes()).hexdigest())
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROME'))
    for width in (390, 1280):
        page = browser.new_page(viewport=dict(width=width, height=840))
        errors = []
        page.on('pageerror', lambda err: errors.append(str(err)))
        page.goto(demo.as_uri())
        for expected in ['Insufficient evidence','Insufficient evidence','45–75']:
            assert expected in page.inner_text('#story')
            page.click('#story button')
        assert '1039.18 more' in page.inner_text('#out')
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        for delay, label in [(14,'13.04 more'), (15,'60.25 less')]:
            page.locator('input').fill(str(delay))
            assert label in page.inner_text('#out')
        page.click('footer button')
        assert page.evaluate('step===0') and not errors
        print('Browser width', width, 'passed')
    for e in [0, 5, 15, 30]:
        observations, truth = [], []
        for name, i, s, u, loss, start in fixtures:
            assert i-s-u == loss and 0 <= start+s <= 300
            for signs in itertools.product([-1,1], repeat=3):
                observations.append(dict(zip('isu',[x+e*y for x,y in zip((i,s,u),signs)])))
                truth.append('positive' if loss else 'none')
        pairs = page.evaluate('([obs,e])=>obs.map(o=>policies(o,e,4,0).slice(1))',[observations,e])
        assert len(pairs)==72
        for (fixed, adaptive), actual in zip(pairs, truth):
            assert fixed['state']==adaptive['state']
            assert adaptive['state'] in (actual,'abstain')
        decisions=sum(a['state']!='abstain' for f,a in pairs)
        fixed_cost=sum(f['cost'] for f,a in pairs)
        adaptive_cost=sum(a['cost'] for f,a in pairs)
        print(f'±{e} L: {decisions}/72 resolved, {72-decisions} abstentions, fixed {fixed_cost}, sequential {adaptive_cost} units')
        if e==5:
            assert (decisions,fixed_cost,adaptive_cost)==(30,288,276)
    annuity=sum(1.08**(-year) for year in range(1,6))
    premium=500+annuity*(100+0.5*8760/1000*8)
    hourly=.06*(30+8*page.evaluate('pipe(p).k'))
    for delay in range(25):
        rows=page.evaluate('h=>solve({...p,manual:h}).b',delay)
        assert all(x['served']==6720 and x['s']==x['cap'] and x['balance']==0 for x in rows)
        assert math.isclose(rows[2]['cost']-rows[1]['cost'],premium-10*delay*hourly*annuity,abs_tol=1e-7)
    print('25 delay checks passed. Break-even hours per event',round(premium/(annuity*10*hourly),4))
    browser.close()
