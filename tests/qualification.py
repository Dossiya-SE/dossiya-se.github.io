"""Synthetic checks only. Python 3.11+, Playwright, CHROME. Run without -O."""
import hashlib,math,os,statistics,subprocess,sys,tempfile,zipfile
from pathlib import Path
from playwright.sync_api import sync_playwright
if not __debug__: raise RuntimeError('Assertions required')
root=Path(__file__).resolve().parents[1]/'watersense-regional/one'

def point(errors,step,u_ref,k,tolerance):
    """Independent single-reading contributions. Exclude duplicated rounding noise."""
    if not errors or len(errors)<2 or any(v is None or not math.isfinite(v)
        for v in [*errors,step,u_ref,k,tolerance]): return 'open'
    if min(step,u_ref)<0 or min(k,tolerance)<=0:return 'open'
    u=k*math.hypot(statistics.stdev(errors),step/math.sqrt(12),u_ref)
    e=abs(statistics.mean(errors))
    return ('accept' if e+u<=tolerance else 'fail' if e-u>tolerance else 'inconclusive',e,u)

def integrate(samples,max_gap):
    if len(samples)<2 or not math.isfinite(max_gap) or max_gap<=0:return None
    if any(x is None or not math.isfinite(x) for pair in samples for x in pair):return None
    total=0
    for (t,q),(s,r) in zip(samples,samples[1:]):
        if not 0<s-t<=max_gap:return None
        total+=(s-t)*(q+r)/7200
    return total

def outcomes(rows):
    """Pairs of concealed binary truth and locked prediction. None means abstain."""
    if any(t not in (0,1) or p not in (0,1,None) for t,p in rows):raise ValueError()
    return {k:rows.count(pair) for k,pair in zip(
        ('TP','FP','TN','FN','unresolved_fault','unresolved_clear'),
        [(1,1),(0,1),(0,0),(1,0),(1,None),(0,None)])}

assert point([None,1],1,.1,2,1)=='open'
for e,label in [(.1,'accept'),(1,'inconclusive'),(2,'fail')]:
    assert point([e,e,e],.1,.1,2,1)[0]==label
assert integrate([(0,0),(2,60),(10,60)],8)==.15
assert math.isclose(integrate([(0,100),(10,100)],10),100/360)
for last in [(0,10),(11,10),(1,None),(-1,10)]:
    assert integrate([(0,100),last],10) is None
assert all(x==1 for x in outcomes([(1,1),(1,0),(0,0),(0,1),(1,None),(0,None)]).values())
archive=root/'evidence.zip'
assert hashlib.sha256(archive.read_bytes()).hexdigest()=='fcc7288f0f29b0dd2909184f63da08e2c8388752d23af4b0902127b40364a9ae'
with tempfile.TemporaryDirectory() as tmp:
    d=Path(tmp)
    zipfile.ZipFile(archive).extractall(d)
    for name,expected in [('annual','annual.txt'),('benchmark','results.md'),
        ('duty_cycle_sensitivity','duty.txt'),('uncertainty','uncertainty.md'),
        ('value_of_information','value_of_information.md')]:
        assert subprocess.check_output([sys.executable,name+'.py'],cwd=d)==(d/expected).read_bytes(),name
        print(name,'identical')
    sys.path.insert(0,tmp)
    import duty_cycle_sensitivity as ref
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=os.environ.get('CHROME'))
        t=browser.new_page(viewport={'width':375,'height':810})
        t.context.set_offline(True)
        t.goto((root/'studio.html').as_uri()+'#research')
        t.select_option('#currency','INR')
        for lag in (0,2,15):
            t.fill('#flag',str(lag))
            vectors=[[0,ref.evaluate(q,15,1)[-1],ref.evaluate(q,15-lag,.1)[-1]] for q in (45,75)]
            bound=min(max(max(y)-y[i] for y in vectors) for i in range(3))
            summary=t.evaluate("report.slice(report.findIndex(r=>r[0]==='Flow information upper bound INR'))")
            assert abs(summary[0][1]-bound)<1e-7
            for i in range(3):
                assert all(abs(summary[i+2][j+1]-vectors[j][i])<1e-7 for j in range(2))
            xy=t.evaluate("""()=>Array.from(document.querySelector('#chart polyline').points,p=>[p.x,p.y])""")
            ys=[ref.evaluate(q,15-lag,.1)[-1] for q in range(45,76)]
            high=max(0,*ys)
            low=min(0,*ys)
            assert len(xy)==31
            for i,(x,y) in enumerate(xy):
                assert abs(x-70-335*i/30)<.001
                assert abs(y-162+130*(ys[i]-low)/(high-low))<.001
            assert t.evaluate('document.documentElement.scrollWidth<=innerWidth')
            print('delay',lag,'information ceiling INR',round(bound,2),'frontier',t.inner_text('#frontier'))
        t.select_option('#example','Limited budget')
        assert t.inner_text('#frontier')=='Direct repair'
        t.select_option('#example','A32 reference')
        t.fill('#fmargin','0')
        assert t.locator('#chart polyline').count()==1
        assert 'No further flow test' in t.inner_text('#chart')
        t.select_option('#example','Two hours late')
        assert t.evaluate("document.querySelectorAll('#chart svg:last-of-type text')[2]?.textContent")=='2'
print('Synthetic qualification checks passed')
