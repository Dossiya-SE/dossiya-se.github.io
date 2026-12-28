"""Run with Python 3.11+, Playwright and Chromium. Optional CHROME executable path."""
import os,sys,itertools,tempfile,zipfile,json
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]/'watersense-regional/one'
temp=tempfile.TemporaryDirectory()
with zipfile.ZipFile(root/'evidence.zip') as z:
    z.extract('duty_cycle_sensitivity.py',temp.name)
sys.path.insert(0,temp.name)
import duty_cycle_sensitivity as model
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROME'))
 for width in [1440,768,375,320]:
  t=b.new_page(viewport={'width':width,'height':900},reduced_motion='reduce')
  t.set_default_timeout(3500)
  t.on("dialog",lambda d:d.accept())
  errors=[]
  t.on('pageerror',lambda e:errors.append(str(e)))
  t.goto((root/'studio.html').as_uri())
  t.context.set_offline(True)
  def check():
   assert not errors,errors
   assert t.evaluate('document.documentElement.scrollWidth<=innerWidth'),width
  check()
  assert t.is_disabled('#motion')
  t.focus('#jumpDecision');t.keyboard.press('Enter')
  assert t.evaluate("document.activeElement.matches('#decision h2')")
  t.click('#next');t.click('#next')
  assert t.evaluate("document.activeElement.matches('#decision h2')")
  assert '45 L to 75 L' in t.inner_text('#chart')
  t.select_option('#fstage','3')
  assert 'valve' in t.inner_text('#decision')
  t.select_option('#fservice','1')
  assert 'Escalate' in t.inner_text('#decision')
  t.click('#zero');assert 'Correct' in t.inner_text('#learn')
  t.select_option('#example','Tank refilling')
  assert 'uncertain' in t.inner_text('#decision')
  t.select_option('#example','Conflicting readings')
  assert 'Reconcile' in t.inner_text('#decision')
  for mode in ['engineering','research']:
   t.click('nav a[href="#'+mode+'"]');t.wait_for_selector('#f'+('type' if mode=='engineering' else 'flow'))
   check()
   if os.getenv('PREVIEW'):t.screenshot(path='/tmp/'+mode+str(width)+'.png')
   if mode=='engineering':
    if width==1440:
     n=t.evaluate("""()=>{
       let n=0;
       for(let fault=0;fault<5;fault++)for(let q of [0,30,100,1000])
       for(let peak of [1,1.8,4])for(let duration of [0,8,24])for(let initial of [0,150,300]){
         const rows=simulate({...values,fault,q,peak,duration,initial});
         if(Math.abs(rows.reduce((s,r)=>s+r.used+r.unmet,0)-960)>1e-6)throw Error('demand');
         for(const r of rows){
           if(r.end<0||r.end>300.00001||Math.abs(r.inlet+r.level-r.used-r.lost-r.overflow-r.end)>1e-7)throw Error('stock');
           n++
         }
       }
       return n
     }""")
     assert n==12960
     print(n,'hourly balances')
    t.select_option('#example','Interrupted supply')
    assert 'unmet' in t.inner_text('#decision')
    t.locator('#hour').press('End');assert '24 of 24' in t.inner_text('#tick')
    sets=t.evaluate('Object.values(examples.engineering).map(o=>simulate({...Object.fromEntries(defs().map(([k,,d])=>[k,Array.isArray(d)?0:d])),...o}))')
    for r in itertools.chain(*sets):
     assert abs(r['inlet']+r['level']-r['used']-r['lost']-r['overflow']-r['end'])<1e-7
     assert 0<=r['end']<=300
    t.evaluate("document.querySelector('#finitial').closest('details').open=true")
    t.fill('#finitial','400')
    assert t.is_disabled('#csv') and 'tank' in t.inner_text('#error')
    t.click('#reset');t.select_option('#unit','m³');t.select_option('#rate','L/min')
    check()
   else:
    assert 'suspended' in t.inner_text('#decision') and t.is_disabled('#csv')
    t.click('nav a[href="#engineering"]');t.wait_for_selector('#ftype')
    t.select_option('#example','Healthy system')
    t.click('nav a[href="#research"]');t.wait_for_selector('#fflow')
    assert 'depends' in t.inner_text('#decision')
    t.select_option('#currency','INR')
    assert '186.17' in t.inner_text('#summary'),t.inner_text('#summary')
    if width==1440:
     cases=list(itertools.product([45,60,75],[0,10,15,24],[.01,.1,.25,1],[0,1.7,2],[0,.05,.5]))
     for args,row in zip(cases,t.evaluate('args=>args.map(([q,h,d,l,w])=>estimate({...values,idle:w},d,l,q,h))',cases)):
      q,h,d,l,w=args
      ref=model.evaluate(q,max(h-l,0),d,w)
      assert max(abs(x-row[k]) for x,k in zip(ref,['water','load','energy','carbon','value']))<1e-8
     print(len(cases),'reference checks')
    t.fill('#fmargin','0');t.fill('#fgain','12.461')
    verdict=t.inner_text('#decision h2')
    assert 'below INR 1' in verdict,verdict
    t.select_option('#currency','USD')
    assert t.inner_text('#decision h2')==verdict
    t.select_option('#currency','INR')
    t.fill('#flag','13')
    assert 'later' in t.inner_text('#error') and t.is_disabled('#csv')
    t.select_option('#example','Limited budget')
    assert 'budget' in t.inner_text('#decision')
    for fmt in ['json','csv']:
     with t.expect_download() as dl:t.click('#'+fmt)
     if fmt=='json':data=dl.value.path().read_bytes()
     else:assert 'Benefit INR' in dl.value.path().read_text()
    for content in [b'{}',data]:
     t.set_input_files('#upload',{'name':'test.json','mimeType':'application/json','buffer':content})
     t.wait_for_function("document.querySelector('#status').textContent.includes('"+('rejected' if content==b'{}' else 'Imported')+"')")
    assert 'budget' in t.inner_text('#decision')
    check()
  print(width,'passed');t.close()
