from pathlib import Path
import json,re,math,hashlib,os
from playwright.sync_api import sync_playwright
p=Path(__file__).parent; html=(p/'index.html').read_text(); checks=[]
def check(name,cond):
 assert cond,name
 checks.append(name)
pat=r'<script(?:\s[^>]*)?>(.*?)</script>'
check('8 A23 scripts byte-identical',re.findall(pat,html,re.S)[:-1]==re.findall(pat,(p.parent/'baseline'/'index.html').read_text(),re.S))
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_EXECUTABLE'),headless=True,args=['--no-sandbox']); page=browser.new_page(viewport={'width':1440,'height':1050},accept_downloads=True); errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.route('https://**/*',lambda r:r.abort());page.set_content(html,wait_until='load');page.wait_for_selector('#a23Demo',state='visible'); page.wait_for_function('!!window.WaterSenseA23')
 x=page.evaluate('WaterSenseA23.fixture()');b=x['r']['base'];z=x['r']['control'];check('hour observation derives from solver',all(abs(x['o'][k]-v)<1e-6 for k,v in {'i':100,'s':0,'u':40}.items()));check('truth is 60 L',abs(x['truth']-60)<1e-6)
 check('weekly base loss 10080 L',abs(b['overflow']-10080)<1e-5);check('weekly control loss zero',abs(z['overflow'])<1e-5);check('weekly water conservation',all(abs(r['residual'])<1e-5 for r in [b,z]));check('equivalent served demand',abs(b['served']-z['served'])<1e-5);check('zero unmet demand',b['unmet']==z['unmet']==0);check('equal terminal storage',abs(b['end']-z['end'])<1e-5)
 before=page.locator('#cap').input_value();page.locator('#a23Acquire').click();check('inlet only abstains','Insufficient evidence' in page.locator('#a23Status').inner_text());check('inspection blocked before evidence',page.locator('#a23Inspection').is_disabled());page.locator('#a23Acquire').click();check('storage stage abstains','Insufficient evidence' in page.locator('#a23Status').inner_text());page.locator('#a23Acquire').click();check('full evidence positive','Investigate possible physical loss' in page.locator('#a23Status').inner_text());check('admissible interval 45–75 L','[45, 75]' in page.locator('#a23Interval').inner_text());check('stop acquisition on definite decision',page.locator('#a23Acquire').is_disabled());check('cost is 4','4 / 4' in page.locator('#a23Cost').inner_text());check('physical results withheld before simulated inspection',page.locator('#a23Compare').is_hidden());page.locator('#a23Inspection').click();check('separate simulated confirmation unlocks comparison',page.locator('#a23Compare').is_visible());check('A20 projection exists','100.8 m³' in page.locator('#a23Annual').inner_text());check('site inputs unchanged',page.locator('#cap').input_value()==before)
 # A24: actual DOM interaction and reports after A23 inspection, not a mock.
 page.wait_for_selector('#a24Assessment',state='visible')
 check('A24 qualified constraints displayed','PASS' in page.locator('#a24Gates').inner_text())
 check('A24 missing conventional quote remains blank',page.locator('#a24-S1-capex').input_value()=='')
 check('A24 27 comparison rows rendered',page.locator('#a24Metrics tr:not(.a24-dimension)').count()==27)
 check('A24 excluded provisional comparator', 'S1' in page.locator('#a24Decision').inner_text())
 page.locator('#a24Example').click()
 check('A24 example comparator requires explicit action',page.locator('#a24-S1-capex').input_value()=='1000')
 check('A24 complete comparator set','Incomplete/excluded: none' in page.locator('#a24Decision').inner_text())
 with page.expect_download() as data:page.locator('#a24Report').click()
 assessment=json.loads(Path(data.value.path()).read_text())
 check('A24 report exports all three scenarios',len(assessment['rows'])==3)
 check('A24 report exports evidence-qualified diagnostic',assessment['diagnostic']['admissible_range_L']==[45,75] and assessment['diagnostic']['coverage'] is None)
 check('A24 report retains unknown input', assessment['assumptions']['carbon'] is None)
 with page.expect_download() as report:page.locator('#a24Text').click()
 check('A24 human-readable report downloaded','WATERSENSE' in Path(report.value.path()).read_text().upper())
 page.locator('#a24-eta').fill('0')
 check('A24 invalid value withheld',page.locator('#a24Report').is_disabled() and 'Invalid' in page.locator('#a24Error').inner_text())
 page.locator('#a24Reset').click()
 check('A24 reset clears direct quote',page.locator('#a24-S1-capex').input_value()=='' and page.locator('#a24-eta').input_value()=='55' and not page.locator('#a24Report').is_disabled())
 page.locator('#a24Assessment').screenshot(path=str(p/'a24-desktop.png'))
 page.set_viewport_size({'width':390,'height':844})
 check('A24 mobile assessment fits viewport',page.locator('#a24Assessment').bounding_box()['width']<=390)
 page.locator('#a24Assessment').screenshot(path=str(p/'a24-mobile.png'))
 page.set_viewport_size({'width':1440,'height':1050})
 # independent numerical check of scenario, using analytical constant flow
 pump=1000*9.81*15*100.8/(3.6e6*.55);net=pump-.5*8.76;crf=.08/(1-1.08**-5);val=100.8*30+net*8-200-1000*crf
 a=page.evaluate('WaterSenseA20.assess({...WaterSenseA23.p,evidence:"overflow"},WaterSenseA23.fixture().r,"control",WaterSenseA23.assumptions).annual');check('annual energy independent check',abs(a['netEnergyKWh']-net)<1e-8);check('annual value independent check',abs(a['netAnnualINR']-val)<1e-7)
 page.locator('#a23Quiz').select_option('b');page.locator('#a23Learn').click();check('formative exercise works','Correct' in page.locator('#a23Feedback').inner_text());page.add_style_tag(content='.workspace-nav{position:static!important}');page.locator('#a23Demo').screenshot(path=str(p/'demo.png'))
 with page.expect_download() as download:page.locator('#a23Export').click()
 path=download.value.path();out=json.loads(Path(path).read_text());check('export retains evidence and conditional outcomes',len(out['records'])==3 and out['inspection'] and out['assessment']['annual'] is not None);(p/'example_trace.json').write_text(json.dumps(out,indent=2))
 page.locator('#a23Budget').select_option('1');page.locator('#a23Acquire').click();page.locator('#a23Acquire').click();check('limited budget abstains and stops',page.locator('#a23Acquire').is_disabled() and 'Insufficient evidence' in page.locator('#a23Status').inner_text());check('limited budget cannot confirm cause',page.locator('#a23Inspection').is_disabled());page.locator('#a23Budget').select_option('0');page.locator('#a23Acquire').click();check('zero budget stops after existing meter',page.locator('#a23Acquire').is_disabled());page.locator('#a23Bad').check();page.locator('#a23Acquire').click();check('invalid units rejected','Packet rejected' in page.locator('#a23Status').inner_text());check('invalid packet blocks acquisition and inspection',page.locator('#a23Acquire').is_disabled() and page.locator('#a23Inspection').is_disabled());
 results=page.evaluate('''()=>{const w=WaterSenseA23,x=w.packet('i',100),s=w.packet('s',0);return [w.diagnose([]).state,w.diagnose([x,x]).state,w.diagnose([{...x,end_minute:61}]).state,w.diagnose([{...x,site:'other'}]).state,w.diagnose([{...x,absolute_error_L:1}]).state,w.diagnose([s]).state,w.diagnose([{...x,value:NaN}]).state,w.diagnose([{...x,quality:'unknown'}]).state]}''');check('8 invalid packet variants rejected',results==['invalid']*8)
 page.locator('#a23Bad').uncheck();page.locator('#a23Budget').select_option('4');check('reset hides previous physical outcomes',page.locator('#a23Compare').is_hidden());
 for stage in ['design','simulate','decide','learn','explore']:
  page.locator('#tab-'+stage).click();check('existing '+stage+' workflow visible',page.locator('#work-'+stage).is_visible())
 page.locator('#tab-learn').click();page.locator('#a23Start').click();check('guided demo accessible from other tabs',page.locator('#a23Demo').is_visible())
 page.set_viewport_size({'width':390,'height':844});page.locator('#a23Demo').screenshot(path=str(p/'mobile.png'));check('mobile demo fits viewport',page.locator('#a23Demo').bounding_box()['width']<=390);check('no browser runtime errors',not errors);browser.close()
 result={'scope':'A23 regression plus A24.1 real browser integration; deterministic synthetic fixture only','checks':checks,'passed':len(checks),'errors':errors,'source_blob':'e877a54d44599a016de76ed369728f4ded422dd3','weekly_base':b,'weekly_control':z,'annual':a,'limitations':['No hardware connection or field validation','A10 costs hypothetical; no cost reduction in this fixture','Only incremental device power and specified operating/capital assumptions; no full LCA','Physical comparison does not attribute savings to WaterSense']};(p/'verification.json').write_text(json.dumps(result,indent=2));print(json.dumps({'passed':len(checks),'annual':a,'errors':errors},indent=2))
