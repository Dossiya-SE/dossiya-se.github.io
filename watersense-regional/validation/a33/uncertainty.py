"""A33 deterministic sensitivity report. Run python uncertainty.py > uncertainty.md.
Requires Playwright Chromium (optional CHROME executable). No site data.
"""
import ast, itertools, os, re
from pathlib import Path
from collections import Counter
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parent
source = (root.parents[2]/'watersense/index.html').read_text()
cases = ast.literal_eval(re.search(r'const cases=(\[.*?\])\.map',source)[1])
assert len(cases)==9
def study(page, actual, assumed, budget):
    records=[]
    labels=[]
    for name,i,s,u,l,start in cases:
        assert i-s-u==l and 0<=start+s<=300
        for signs in itertools.product([-1,1],repeat=3):
            records.append(dict(zip('isu',[v+actual*z for v,z in zip((i,s,u),signs)])))
            labels.append('positive' if l else 'none')
    results=page.evaluate('([rows,e,b])=>rows.map(o=>policies(o,e,b,0).slice(1))',[records,assumed,budget])
    counts=Counter()
    for (fixed,seq),truth in zip(results,labels,strict=True):
        a=seq['state']
        counts[a]+=1
        counts['wrong']+=a in ('positive','none') and a!=truth
        counts['cost']+=seq['cost']
        assert seq['cost']<=budget
        if budget==4 and assumed>=actual:
            assert a==fixed['state']
    if assumed>=actual:
        assert not counts['wrong'] and not counts['inconsistent']
    return counts

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROME'))
    page=browser.new_page()
    page.goto((root/'WaterSense_Demo.html').as_uri())
    print("""# WaterSense ONE | Measurement uncertainty and repair choice

Synthetic sensitivity test of the A33 review demonstration. Nine A10 cases, eight signed error corners per case. Zero error repeats identical readings. Each row is a deterministic stress test, not an independent sample or a field accuracy estimate.

## When can the operator decide?

Positive means loss indicated. Negative means no positive loss supported. Neither identifies a cause. The budget covers added observations only. Storage costs one unit and independent use costs three. Fixed full evidence costs 288 units across 72 cases. Only compare fixed and sequential spending at budget four. With correct bounds both methods agree on every full-budget classification. No determinate answer contradicted the constructed truth.

| Bound per reading (L) | Budget | Positive | Negative | Abstain | Total units | Units per resolved case* |
|---:|---:|---:|---:|---:|---:|---:|""")
    for e in [0,1,2,5,10,15,20,30]:
        for budget in [0,1,4]:
            c=study(page,e,e,budget)
            n=c['positive']+c['none']
            ratio=format(c['cost']/n,'.2f') if n else 'undefined'
            print(f"| {e} | {budget} | {c['positive']} | {c['none']} | {c['abstain']} | {c['cost']} | {ratio} |")
    print("""
*Total cost including unresolved cases divided by resolved count. Each row changes both the error magnitude and the declared bound. The next test fixes the errors.

## What happens when uncertainty is misreported?

All readings are displaced by ±5 L at the same eight corners. Only the bound supplied to the decision rule changes. Inconsistent observations are flagged separately. Wrong answers are a subset of determinate answers.

| Declared ±L | Decided | Wrong | Abstained | Inconsistent | Units |
|---:|---:|---:|---:|---:|""")
    for e in [0,1,2,5,10,15,20,30]:
        c=study(page,5,e,4)
        print(f"| {e} | {c['positive']+c['none']} | {c['wrong']} | {c['abstain']} | {c['inconsistent']} | {c['cost']} |")
    print("""
## When can uncertainty change the investment decision?

Separate analysis after independent confirmation of overflow. Hold readings fixed at 100 L inlet, zero stock change and 40 L use over one hour. Assume the indicated loss rate persists while waiting, with ten comparable incidents per year for five years. Compare equivalent service and immediate assisted control against delayed direct repair. Only loss magnitude varies. The bound is conservative and uses the demo balance without additional site constraints. This sensitivity calculation is separate from the original fixed-rate slider.

Discounted premium = 500 + (100 + 4.38 × 8) × annuity factor at 8%. Avoided value per litre = (30 + 8 × pumping kWh/m³) / 1000 in INR. Divide the premium by discounted avoided value per hour across ten annual incidents. Below the lower threshold direct repair is cheaper throughout the interval. Above the upper threshold assistance is cheaper throughout. At or between bounds there is no strict winner across every admissible rate.

| Bound ±L | Loss L/h | Break-even hours per incident | At 15 hours |
|---:|---:|---:|---|""")
    A=sum(1.08**(-y) for y in range(1,6))
    premium=500+A*(100+4.38*8)
    volume=premium/(10*A*(30+8*page.evaluate('pipe(p).k'))/1000)
    for e in [0,1,2,5,10,15,20,30]:
        r=page.evaluate('e=>decide({i:100,s:0,u:40},e)',e)
        lo,hi=max(0,r['lo']),r['hi']
        assert (lo,hi)==(max(0,60-3*e),60+3*e)
        early,late=volume/hi,volume/lo if lo else float('inf')
        label='Direct' if 15<early else 'Assisted' if 15>late else 'Unresolved'
        if e==5: assert 11<early<12 and 18<late<19 and label=='Unresolved'
        print(f"| {e} | {lo}–{hi} | {early:.3f} to {late:.3f} | {label} |")
    browser.close()
    print("""
An infinite upper limit means that the observations alone do not exclude zero loss. The interval calculation does not change the site or authorize a repair. At 15 hours the break-even rate is %.2f L/h. Verify discharge duration, actual rate, local prices and service constraints before making an investment. No field benefit, optimal sensing policy or probability of success follows from these cases."""%(volume/15))
