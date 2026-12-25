const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),path=require('path'),crypto=require('crypto');
const dir=__dirname,base=fs.readFileSync(path.join(dir,'../baseline/index.html'),'utf8'),release=fs.readFileSync(path.join(dir,'index.html'),'utf8'),a20=fs.readFileSync(path.join(dir,'../baseline/a20/index.html'),'utf8');
const scripts=s=>[...s.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
const checks=[];function check(name,cond){assert.ok(cond,name);checks.push(name);}function near(a,b,tol=1e-7){return Math.abs(a-b)<tol;}
check('A23 original eight scripts preserved byte for byte',JSON.stringify(scripts(base))===JSON.stringify(scripts(release).slice(0,-1)));
check('A20 original seven scripts preserved byte for byte',JSON.stringify(scripts(base).slice(0,-1))===JSON.stringify(scripts(a20)));
check('Baseline SHA-256 matches archive',crypto.createHash('sha256').update(base).digest('hex')==='edb9283948943299353facbbb5d4e7cdcb1f5dc6e6c428856944bc8fc43edefa');
const ctx=vm.createContext({window:{},console});const run=s=>vm.runInContext(s,ctx);
const between=(s,a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)));
run('const W=10080,EPS=1e-6,EPS20=1e-5;'+between(base,'function parse(text)','function num(id')+between(base,'function traceWeek(p,mode)','const NS=')+'window.WaterSenseWorkspace={traceWeek};'+between(base,'function assess(p,r,mode,a)','const fields=[[\'weeks\'')+'window.WaterSenseA20={assess};');
const sa=scripts(base).at(-1);
run('const capacity=300,e=5;'+between(sa,'function bounds(x','const f=fixture()')+'window.WaterSenseA23={fixture,packet,qualify,diagnose,decide,policies,assumptions,p};');
const core=fs.readFileSync(path.join(dir,'a24.js'),'utf8').split('const el=id=>')[0]+'})();';
run(core);
const A=ctx.window.WaterSenseA24,X=ctx.window.WaterSenseA23,fixture=X.fixture(),p=X.p;
const b=fixture.r.base,z=fixture.r.control;
check('Original A23 observation extracted from weekly solver',near(fixture.o.i,100)&&near(fixture.o.s,0)&&near(fixture.o.u,40));
check('Original A23 hourly loss exactly 60 L',near(fixture.truth,60));
check('Original A23 base weekly loss 10080 L',near(b.overflow,10080));
check('Original A23 intervention weekly loss 0 L',near(z.overflow,0));
check('Original A23 balances conserved',near(b.residual,0)&&near(z.residual,0));
check('Original A23 essential service equivalent',near(b.served,z.served)&&near(b.unmet,z.unmet)&&near(b.end,z.end));
let pk=['i','s','u'].map(k=>X.packet(k,fixture.o[k]));
check('Inlet alone abstains',X.diagnose(pk.slice(0,1)).state==='abstain');
check('Inlet and storage abstain',X.diagnose(pk.slice(0,2)).state==='abstain');
const diag=X.diagnose(pk);check('Full diagnosis bounded positive',diag.state==='positive'&&near(diag.lo,45)&&near(diag.hi,75));
check('Invalid packet unit rejected',X.diagnose([{...pk[0],unit:'m3'}]).state==='invalid');
check('Duplicate packets rejected',X.diagnose([pk[0],pk[0]]).state==='invalid');
check('Invalid time rejected',X.diagnose([{...pk[0],end_minute:61}]).state==='invalid');
check('Invalid site rejected',X.diagnose([{...pk[0],site:'other'}]).state==='invalid');
check('Missing inlet rejected',X.diagnose([pk[1]]).state==='invalid');
check('Bad measurement bound rejected',X.diagnose([{...pk[0],absolute_error_L:0}]).state==='invalid');
check('Invalid quality rejected',X.diagnose([{...pk[0],quality:'unknown'}]).state==='invalid');
check('NaN observation rejected',X.diagnose([{...pk[0],value:NaN}]).state==='invalid');
const old=ctx.window.WaterSenseA20.assess({...p,evidence:'overflow'},fixture.r,'control',X.assumptions).annual;
check('Original A20 annualization reproduced',near(old.mainsAvoidedM3,100.8)&&near(old.netEnergyKWh,3.11127272727)&&near(old.netAnnualINR,2598.43372725));
let a=A.initial(),r=A.evaluate(a,fixture,p,true),m=(i,k)=>r.rows[i].metrics[k].value;
check('All three scenarios computed by existing solver',near(r.rows[0].weekly.inlet,16800)&&near(r.rows[1].weekly.inlet,6720)&&near(r.rows[2].weekly.inlet,6720));
check('Equal repair pathways',JSON.stringify(r.rows[1].weekly)===JSON.stringify(r.rows[2].weekly));
check('All weekly physical/service gates pass',r.rows.every(x=>x.qualified));
check('Annual withdrawal 168, 67.2, 67.2 m3',near(m(0,'ENV-07'),168)&&near(m(1,'ENV-07'),67.2)&&near(m(2,'ENV-07'),67.2));
check('Annual avoided withdrawal 100.8 m3',near(m(2,'ENV-01'),100.8));
check('Loss reduction 100%',near(m(2,'ENV-05'),100));
const unit=1000*9.81*15/(3.6e6*.55);
check('Independent pumping equation absolute base',near(m(0,'ENV-09'),168*unit));
check('Guided energy including full-year device load',near(m(2,'ENV-09'),67.2*unit+4.38));
check('Net energy matches A20',near(m(2,'ENV-02'),old.netEnergyKWh));
check('Unknown factor withholds carbon',m(2,'ENV-03')===null&&m(2,'ENV-10')===null);
check('Direct repair unquoted cost withheld',m(1,'ECO-01')===null&&m(1,'ECO-05')===null);
check('Material inventory unknown',m(2,'ENV-04')===null);
const pv=(1-1.08**-5)/.08,cb=168*30+168*unit*8,cg=67.2*30+(67.2*unit+4.38)*8+200;
check('Base absolute modeled OPEX independent',near(m(0,'ECO-02'),cb));
check('Guided absolute modeled OPEX independent',near(m(2,'ECO-02'),cg));
check('Guided discounted modeled LCC independent',near(m(2,'ECO-05'),1000+pv*cg));
check('Guided incremental NPV independent',near(m(2,'ECO-03'),pv*(cb-cg)-1000));
check('A20 annual equivalent value reconciles with NPV',near(m(2,'ECO-03')/pv,old.netAnnualINR));
check('Levelized incremental cost independent',near(m(2,'ECO-06'),-(pv*(cb-cg)-1000)/(100.8*pv)));
check('Payback end year 1',m(2,'ECO-04')===1);
check('Unknown direct comparator specifically excluded',r.decision.excluded.includes('S1'));
check('Seven dimensions registered',new Set(Object.values(A.metricRegistry).map(x=>x.dimension)).size===7);
check('27 metric records per scenario',r.rows.every(x=>Object.keys(x.metrics).length===27));
check('Metric provenance present',r.rows.every(x=>Object.values(x.metrics).every(v=>v.metric_id&&v.evidence_level&&v.method&&v.data_sources.length&&v.uncertainty.coverage===null)));
a.costs.S1={capex:1000,power:0,otherEnergy:0,maintenance:0,replaceCost:0,replaceInterval:null};a.carbon=.5;r=A.evaluate(a,fixture,p,true);
check('Direct comparator energy lacks device load',near(m(1,'ENV-09'),67.2*unit));
check('Carbon factor explicit',near(m(2,'ENV-03'),(67.2*unit+4.38)*.5));
check('Direct repair dominates guided in scoped demonstration',r.decision.nondominated.includes('S1')&&!r.decision.nondominated.includes('S2')&&!r.decision.excluded.length);
check('No incremental water credit for WaterSense',near(m(1,'ENV-01'),m(2,'ENV-01')));
a.weeks=52;r=A.evaluate(a,fixture,p,true);check('52-week sensitivity reconciles 524.16 m3',near(m(2,'ENV-01'),524.16));
a.weeks=0;r=A.evaluate(a,fixture,p,true);check('Zero weeks retains device energy burden',near(m(2,'ENV-02'),-4.38)&&m(2,'ECO-06')===null);
a=A.initial();a.repeat=false;r=A.evaluate(a,fixture,p,true);check('Non-repeat condition withholds projections',m(2,'ENV-07')===null&&m(2,'ECO-05')===null);
a=A.initial();a.weeks=null;r=A.evaluate(a,fixture,p,true);check('Unknown weeks withholds projections',m(0,'ENV-07')===null);
a=A.initial();a.pumped=null;r=A.evaluate(a,fixture,p,true);check('Unknown pumping withholds energy and cost',m(2,'ENV-09')===null&&m(2,'ECO-05')===null);
a.pumped=false;r=A.evaluate(a,fixture,p,true);check('No pump assumption retains device energy burden',near(m(2,'ENV-02'),-4.38));
a=A.initial();a.waterRate=null;r=A.evaluate(a,fixture,p,true);check('Unknown tariff withholds cost, preserves water metric',m(2,'ECO-02')===null&&near(m(2,'ENV-01'),100.8));
a=A.initial();a.discount=0;r=A.evaluate(a,fixture,p,true);check('Zero discount correctly yields arithmetic cost',near(m(2,'ECO-05'),1000+5*cg));
a=A.initial();a.costs.S2.replaceCost=400;a.costs.S2.replaceInterval=2;r=A.evaluate(a,fixture,p,true);
check('Replacement at year 2 and 4 (no horizon replacement)',near(m(2,'ECO-05'),1000+pv*cg+400/1.08**2+400/1.08**4));
a.costs.S2.replaceInterval=null;r=A.evaluate(a,fixture,p,true);check('Missing replacement schedule withholds LCC',m(2,'ECO-05')===null);
a=A.initial();a.waterRate=0;a.electricRate=0;r=A.evaluate(a,fixture,p,true);check('Nonpositive benefit no payback',m(2,'ECO-04')===null&&r.rows[2].paybackStatus.includes('Not recovered'));
a=A.initial();r=A.evaluate(a,fixture,p,false);check('No simulated confirmation withholds intervention metrics',m(1,'ENV-07')===null&&m(2,'ECO-01')===null);
for(const [k,v] of [['weeks',53],['weeks',1.5],['eta',0],['eta',101],['eta',-5],['head',-1],['carbon',-1],['years',0],['discount',-1],['priceYear',null+1]]){a=A.initial();a[k]=v;let bad=false;try{A.evaluate(a,fixture,p,true)}catch(e){bad=true;}check('Reject invalid '+k+'='+v,bad);}
a=A.initial();a.costs.S2.power=-1;let bad=false;try{A.evaluate(a,fixture,p,true)}catch(e){bad=true;}check('Reject negative device load',bad);
const corrupt=JSON.parse(JSON.stringify(fixture));corrupt.r.control.inlet+=1;bad=false;try{A.evaluate(A.initial(),corrupt,p,true)}catch(e){bad=true;}check('Reject broken water conservation',bad);
const diff=JSON.parse(JSON.stringify(fixture));diff.r.control.served-=5;diff.r.control.unmet+=5;diff.r.control.inlet-=5;r=A.evaluate(A.initial(),diff,p,true);check('Reject non-equivalent service',!r.rows[2].qualified&&m(2,'ENV-01')===null);
// Minimal DOM-contract harness: tests actual event callback wiring, not layout or browser behavior.
const ids=new Map();let observer=null;
class Element {
 constructor(tag){this.tag=tag;this.children=[];this._text='';this._value='';this.validity={badInput:false};this.hidden=false;this.checked=false;this.disabled=false;this.listeners={};}
 set id(v){this._id=v;ids.set(v,this)} get id(){return this._id}
 set value(v){this._value=String(v)} get value(){return this._value}
 set textContent(v){this._text=String(v);this.children=[]} get textContent(){return this._text+this.children.map(c=>c.textContent).join(' ')}
 set innerHTML(v){for(const hit of v.matchAll(/<([a-z][a-z0-9-]*)\b([^>]*\bid="([^"]+)"[^>]*)>/gi)){const t=new Element(hit[1]);t.id=hit[3];let val=hit[2].match(/\bvalue="([^"]*)"/);if(val)t.value=val[1];t.checked=/\bchecked\b/.test(hit[2]);if(t.id==='a24-pumped')t.value='yes';this.append(t);}}
 append(...x){this.children.push(...x)}
 replaceChildren(...x){this._text='';this.children=x}
 setAttribute(k,v){this[k]=v}
 addEventListener(k,v){this.listeners[k]=v}
 createTHead(){const t=new Element('thead');this.append(t);return t}
 createTBody(){const t=new Element('tbody');this.append(t);return t}
}
let host=new Element('div');host.id='a23Compare';host.hidden=true;
ctx.document={getElementById:id=>ids.get(id),createElement:tag=>new Element(tag)};
ctx.MutationObserver=class{constructor(fn){observer=fn}observe(){}};
run(fs.readFileSync(path.join(dir,'a24.js'),'utf8'));
const get=id=>ids.get(id);
check('A24 UI initializes with report disabled before inspection',get('a24Report').disabled===true);
host.hidden=false;observer();
check('Actual integration renders comparison when A23 inspection unlocks',get('a24Gates').textContent.includes('PASS')&&get('a24Metrics').children.length>27&&!get('a24Report').disabled);
check('Actual integration supports hypothetical direct comparator',typeof get('a24Example').onclick==='function');
get('a24Example').onclick();
check('Conventional input populated only by explicit action',get('a24-S1-capex').value==='1000'&&get('a24Decision').textContent.includes('Incomplete/excluded: none'));
get('a24-eta').value='0';get('a24Assessment').listeners.input();
check('Actual integration withholds invalid result and reports error',get('a24Report').disabled&&get('a24Error').textContent.includes('Invalid'));
get('a24Reset').onclick();
check('Reset restores A23 defaults, clears direct repair price',get('a24-eta').value==='55'&&get('a24-S1-capex').value===''&&!get('a24Report').disabled);
host.hidden=true;observer();
check('A23 reset removes A24 outputs and disables export',get('a24Metrics').children.length===0&&get('a24Report').disabled);
a=A.initial();r=A.evaluate(a,fixture,p,true);fs.writeFileSync(path.join(dir,'example_assessment.json'),JSON.stringify(r,null,2));
fs.writeFileSync(path.join(dir,'verification_engine.json'),JSON.stringify({scope:'Node: A23 computational kernel and A24 equations, not browser/UI regression',passed:checks.length,checks,limitations:['Browser test blocked by unavailable local Chromium and file URL policy','39 archived browser checks not rerun','Synthetic scenario only']},null,2));
console.log('Passed '+checks.length+' checks; no numerical test failures');
