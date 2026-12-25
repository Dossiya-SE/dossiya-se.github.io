/* WaterSense ONE A24.1 — additive, bounded synthetic sustainability assessment. */
(()=>{'use strict';
const VERSION='A24.1', SOURCE='A23 fixture, Git blob 87f9e17025d7a98839241acc5e9577825170545f', TOL=1e-4;
const evidenceRegistry={E0:'Assumed / user supplied, unverified',E1:'Synthetic model',E2:'Secondary-data supported',E3:'Laboratory validated',E4:'Field validated'};
const scenarios=[
 {id:'S0',name:'Existing operation',description:'Unchanged A23 baseline; no new intervention.',
  path:'base'},
 {id:'S1',name:'Conventional repair',description:'Independently confirmed overflow; ideal passive valve restoration, represented by the A23 control bound.',
  path:'control'},
 {id:'S2',name:'WaterSense-guided repair',description:'Same physical repair after A23 selective evidence acquisition; added equipment and operating inputs shown separately.',
  path:'control'}
];
const definitions=[
 ['ENV-01','Environmental','Avoided source withdrawal','m³/yr','S0 withdrawal − scenario withdrawal; repeated comparable weeks','max'],
 ['ENV-07','Environmental','Source withdrawal within modeled weeks','m³/yr','Weekly inlet × comparable weeks / 1000','min'],
 ['ENV-08','Environmental','Physical loss within modeled weeks','m³/yr','(Leak + overflow) × comparable weeks / 1000','min'],
 ['ENV-05','Environmental','Physical loss reduction','%','100 × (S0 loss − scenario loss) / S0 loss; undefined for zero baseline loss','max'],
 ['ENV-09','Environmental','Modeled operating electricity','kWh/yr','Marginal pump energy + device power × 8760 / 1000 + other annual electricity','min'],
 ['ENV-02','Environmental','Net operating electricity saved','kWh/yr','S0 modeled electricity − scenario electricity','max'],
 ['ENV-03','Environmental','Operational GHG emissions','kg CO₂e/yr','Modeled electricity × supplied emissions factor; excludes embodied emissions','min'],
 ['ENV-10','Environmental','Operational GHG avoided','kg CO₂e/yr','S0 operational GHG − scenario operational GHG','max'],
 ['ENV-04','Environmental','Material footprint','kg','Component mass inventory; not available',null],
 ['ECO-01','Economic','New capital expenditure','INR','Entered installed costs (capital only)','min'],
 ['ECO-02','Economic','Modeled annual operating cost','INR/yr','Water charge + electricity charge + maintenance; excludes common costs','min'],
 ['ECO-03','Economic','Incremental NPV vs S0','INR','S0 discounted modeled cost − scenario discounted modeled cost','max'],
 ['ECO-04','Economic','Undiscounted payback','years','First end-of-year cumulative cash flow ≥ 0, including replacement costs, if positive capital','min'],
 ['ECO-05','Economic','Discounted modeled lifecycle cost','INR','Capital + discounted annual operating and scheduled replacement costs; no residual value','min'],
 ['ECO-06','Economic','Levelized incremental cost of conserved water','INR/m³','(Scenario lifecycle cost − S0 lifecycle cost) / discounted avoided withdrawal','min'],
 ['SOC-01','Social','Essential demand served','%','Weekly essential volume served / weekly essential demand × 100','max'],
 ['SOC-02','Social','Household affordability / access equity',null,'Requires household costs, population and distribution of service',null],
 ['SOC-03','Social','Independent learning outcome',null,'A23 exercise is formative; validated learning effect requires independent study',null],
 ['TEC-01','Technical','Weekly water-balance residual','L/wk','Initial + inlet − served − leak − overflow − final; tolerance 0.0001 L','min'],
 ['TEC-02','Technical','End-of-week storage','L','A23 simulated final stock','max'],
 ['TEC-03','Technical','Water quality / equipment reliability',null,'Requires qualified water-quality and reliability observations',null],
 ['RES-01','Resilience','Essential demand unmet','L/wk','A23 simulated unmet demand under this schedule','min'],
 ['RES-02','Resilience','Recovery time / disruption stress test',null,'Requires specified disturbance and recovery trajectories',null],
 ['CIR-01','Circularity','Repairable / reused component fraction',null,'Requires repairability criteria and component inventory',null],
 ['CIR-02','Circularity','End-of-life recovery / e-waste',null,'Requires component masses and documented recovery routes',null],
 ['GOV-01','Institutional','Site authorization / maintenance responsibility',null,'Requires documented authority and maintenance owner',null],
 ['GOV-02','Institutional','Data privacy / governance compliance',null,'Requires data handling and governance assessment',null]
];
const metricRegistry=Object.fromEntries(definitions.map(([id,dimension,label,unit,method,direction])=>[id,{id,dimension,label,unit,method,direction}]));
const assumptionRegistry={
 weeks:{label:'Comparable weeks per year',unit:'weeks/yr',min:0,max:52,int:true,initial:10,source:'A23 10 comparable weeks; other weeks not modeled'},
 repeat:{label:'Repeat identical balanced week',source:'A23 repeat assumption'},
 pumped:{label:'Marginal source water is pumped',source:'A23 hypothetical pumping condition'},
 head:{label:'Total dynamic head',unit:'m',min:0,max:10000,initial:15,source:'A23 assumed'},
 eta:{label:'Overall pumping efficiency',unit:'%',min:.000001,max:100,initial:55,source:'A23 assumed'},
 waterRate:{label:'Avoidable water charge',unit:'INR/m³',min:0,max:1e7,initial:30,source:'A23 hypothetical; excludes separately charged electricity'},
 electricRate:{label:'Electricity charge',unit:'INR/kWh',min:0,max:1e7,initial:8,source:'A23 hypothetical'},
 carbon:{label:'Electricity emissions factor',unit:'kg CO₂e/kWh',min:0,max:100,initial:null,source:'Not supplied; enter a qualified factor'},
 years:{label:'Assessment horizon',unit:'years',min:1,max:50,int:true,initial:5,source:'A23 assumed'},
 discount:{label:'Real discount rate',unit:'%',min:0,max:100,initial:8,source:'A23 assumed'},
 priceYear:{label:'Constant price year',unit:'year',min:1900,max:2200,int:true,initial:2026,source:'A24 convention for demonstration; not observed prices'},
 reserve:{label:'Required terminal storage',unit:'L',min:0,max:300,initial:300,source:'A23 assumed'},
 maxUnmet:{label:'Allowed essential demand unmet',unit:'L/wk',min:0,max:6720,initial:0,source:'A23 requirement'},
 capex:{label:'Installed capital',unit:'INR',min:0,max:1e12,source:'Hypothetical scenario input, not quote'},
 power:{label:'Average added device power (all year)',unit:'W',min:0,max:1e6,source:'Includes monitoring and communication if applicable'},
 otherEnergy:{label:'Other electricity (annual)',unit:'kWh/yr',min:0,max:1e12,source:'Other incremental loads not in pumping or average device power'},
 maintenance:{label:'Annual maintenance',unit:'INR/yr',min:0,max:1e12,source:'Incremental modeled cost, not verified'},
 replaceCost:{label:'Replacement cost per event',unit:'INR',min:0,max:1e12,source:'Scoped equipment replacement; 0 explicitly assumes none'},
 replaceInterval:{label:'Replacement interval',unit:'years',min:1,max:50,int:true,source:'First end-of-year replacement; none at horizon'}
};
const fields=['capex','power','otherEnergy','maintenance','replaceCost','replaceInterval'];
const initial=()=>({weeks:10,repeat:true,pumped:true,head:15,eta:55,waterRate:30,electricRate:8,carbon:null,years:5,discount:8,priceYear:2026,reserve:300,maxUnmet:0,
 costs:{S0:{capex:0,power:0,otherEnergy:0,maintenance:0,replaceCost:0,replaceInterval:null},
 S1:{capex:null,power:null,otherEnergy:null,maintenance:null,replaceCost:null,replaceInterval:null},
 S2:{capex:1000,power:.5,otherEnergy:0,maintenance:200,replaceCost:0,replaceInterval:null}}});
const valid=(k,v)=>{const d=assumptionRegistry[k];return v===null||typeof v==='number'&&Number.isFinite(v)&&v>=d.min&&v<=d.max&&(!d.int||Number.isInteger(v));};
function validate(a){
 const errors=[];for(const k of ['weeks','head','eta','waterRate','electricRate','carbon','years','discount','priceYear','reserve','maxUnmet'])if(!valid(k,a[k]))errors.push('Invalid '+assumptionRegistry[k].label);
 if(typeof a.repeat!=='boolean'||![true,false,null].includes(a.pumped))errors.push('Invalid operating assumption');
 for(const {id} of scenarios)for(const k of fields)if(!valid(k,a.costs?.[id]?.[k]))errors.push(id+': invalid '+assumptionRegistry[k].label);
 return errors;
}
const known=(...a)=>a.every(x=>typeof x==='number'&&Number.isFinite(x));
const clean=x=>Math.abs(x)<1e-8?0:x;
const safe=x=>Number.isFinite(x)?clean(x):null;
function weekly(r,p) {
 const all=['inlet','served','leak','overflow','unmet','end','residual'];
 if(!all.every(k=>known(r[k]))||all.filter(k=>k!=='residual').some(k=>r[k]<-TOL))throw Error('Invalid physical solver output');
 const loss=r.leak+r.overflow, residual=p.initial+r.inlet-r.served-loss-r.end;
 const expected=p.demand*168;
 if(r.end>p.cap+TOL||Math.abs(residual)>TOL||Math.abs(r.residual)>TOL||Math.abs(r.served+r.unmet-expected)>TOL)throw Error('Water balance, capacity or demand conservation failed');
 return {...r,loss,residual:clean(residual),expected};
}
function evaluate(a,fixture,p,confirmed=false){
 const errors=validate(a);
 if(errors.length)throw Error(errors.join('; '));
 const w0=weekly(fixture.r.base,p),w1=weekly(fixture.r.control,p);
 const shared={weeks:a.weeks,head:a.head,efficiency:a.eta===null?null:a.eta/100,discount:a.discount===null?null:a.discount/100,priceYear:a.priceYear,years:a.years};
 const rows=scenarios.map(s=>{
  const w=s.path==='base'?w0:w1,c=a.costs[s.id],gates=[];
  if(s.id!=='S0'&&!confirmed)gates.push('Independent simulated inspection required');
  if(a.maxUnmet===null||w.unmet>a.maxUnmet+TOL)gates.push('Essential service limit missing or failed');
  if(a.reserve===null||w.end<a.reserve-TOL)gates.push('Terminal reserve missing or failed');
  if(Math.abs(w.served-w0.served)>TOL||Math.abs(w.unmet-w0.unmet)>TOL||Math.abs(w.end-w0.end)>TOL)gates.push('Not equivalent service or terminal storage');
  const projectionGates=[...gates];if(!a.repeat)projectionGates.push('Comparable repetition not affirmed');
  if(a.weeks===null)projectionGates.push('Comparable weeks unknown');
  if(Math.abs(w.end-p.initial)>TOL)projectionGates.push('Weekly storage state does not close for identical repetition');
  const qualified=projectionGates.length===0;
  const withdrawal=qualified?safe(w.inlet*a.weeks/1000):null,loss=qualified?safe(w.loss*a.weeks/1000):null;
  const pump=withdrawal!==null?(a.pumped===false?0:a.pumped===true&&known(a.head,a.eta)?safe(1000*9.81*withdrawal*a.head/(3.6e6*(a.eta/100))):null):null;
  const energy=known(pump,c.power,c.otherEnergy)?safe(pump+c.power*8.76+c.otherEnergy):null;
  const emissions=known(energy,a.carbon)?safe(energy*a.carbon):null;
  const opex=known(withdrawal,a.waterRate,energy,a.electricRate,c.maintenance,a.priceYear)?safe(withdrawal*a.waterRate+energy*a.electricRate+c.maintenance):null;
  let lcc=null,annualCosts=null,pvFactor=null;
  if(known(opex,c.capex,c.replaceCost,a.years,a.discount,a.priceYear)&&(c.replaceCost===0||known(c.replaceInterval))){
   annualCosts=Array.from({length:a.years},(_,i)=>opex+(i+1<a.years&&c.replaceCost>0&&(i+1)%c.replaceInterval===0?c.replaceCost:0));
   pvFactor=annualCosts.reduce((n,_,i)=>n+1/(1+a.discount/100)**(i+1),0);
   lcc=safe(c.capex+annualCosts.reduce((n,v,i)=>n+v/(1+a.discount/100)**(i+1),0));
  }
  return {...s,weekly:w,physicalGates:gates,projectionGates,qualified,withdrawal,loss,pump,energy,emissions,opex,lcc,annualCosts,pvFactor,costs:c};
 });
 const b=rows[0];
 function diff(x,y){return known(x,y)?safe(x-y):null}
 for(const r of rows){
  const avoided=diff(b.withdrawal,r.withdrawal), netEnergy=diff(b.energy,r.energy),npv=diff(b.lcc,r.lcc);
  let payback=null,paybackStatus='Unavailable (cash flows incomplete or reference)';
  if(r.id!=='S0'&&r.annualCosts&&b.annualCosts&&known(r.costs.capex,b.costs.capex)){
   let cumulative=b.costs.capex-r.costs.capex;
   if(cumulative>=0){payback=0;paybackStatus='No incremental upfront capital';}
   else{
    for(let i=0;i<a.years;i++){cumulative+=b.annualCosts[i]-r.annualCosts[i];if(cumulative>=0){payback=i+1;break;}}
    paybackStatus=payback===null?'Not recovered within horizon':'First end-year crossing (undiscounted)';
   }
  }
  const val={'ENV-01':avoided,'ENV-07':r.withdrawal,'ENV-08':r.loss,'ENV-05':known(b.loss,r.loss)&&b.loss>0?safe(100*(b.loss-r.loss)/b.loss):null,
   'ENV-09':r.energy,'ENV-02':netEnergy,'ENV-03':r.emissions,'ENV-10':diff(b.emissions,r.emissions),'ECO-01':r.costs.capex,
   'ECO-02':r.opex,'ECO-03':npv,'ECO-04':payback,'ECO-05':r.lcc,'ECO-06':known(npv,avoided,r.pvFactor)&&avoided>0?safe(-npv/(avoided*r.pvFactor)):null,
   'SOC-01':r.weekly.expected>0?safe(100*r.weekly.served/r.weekly.expected):null,'TEC-01':r.weekly.residual,'TEC-02':r.weekly.end,'RES-01':r.weekly.unmet};
  r.metrics=Object.fromEntries(definitions.map(([id,dimension,label,unit,method])=>{
   let value=val[id]??null;
   const physical=['SOC-01','TEC-01','TEC-02','RES-01'].includes(id);
   // Do not disclose an unqualified intervention as actionable. Weekly records remain diagnostic.
   if(r.id!=='S0'&&!confirmed)value=null;
   const status=value!==null?(id==='ECO-01'?'Assumed capital input':physical?'Verified synthetic arithmetic':'Conditional projection / assumed inputs'):(id==='ECO-04'?paybackStatus:'Not quantified or comparison not qualified');
   return [id,{metric_id:id,scenario_id:r.id,comparator_id:'S0',value,unit,method,evidence_level:id==='ECO-01'?'E0':'E1',validation_status:status,uncertainty:{lower:null,upper:null,coverage:null},assumptions:physical?['A23 synthetic fixed schedule']:id==='ECO-01'?['Installed capital supplied for '+r.id]:id.startsWith('ENV-')?['Comparable weeks, source withdrawal and physical loss','Pumping head, efficiency and annual added load as applicable','Supply emission factor if entered']:['Comparable weeks and equivalent service','Constant price year and real discount rate','Installed capital, operating and scheduled replacement costs','Common existing costs excluded'],data_sources:physical?[SOURCE]:[SOURCE,'A24 assumption registry (unverified)']}];
  }));
  r.paybackStatus=paybackStatus;
 }
 const objectives=['ENV-07','ENV-09','ECO-05']; // comparable physical/economic scope, not an aggregate sustainability score
 const complete=r=>r.qualified&&objectives.every(k=>known(r.metrics[k].value));
 const eligible=rows.filter(complete);
 const dominance=(x,y)=>objectives.every(k=>x.metrics[k].value<=y.metrics[k].value+1e-7)&&objectives.some(k=>x.metrics[k].value<y.metrics[k].value-1e-7);
 const nondominated=eligible.filter(x=>!eligible.some(y=>y!==x&&dominance(y,x))).map(x=>x.id);
 const excluded=rows.filter(r=>!complete(r)).map(r=>r.id);
 const decision={objectives,nondominated,excluded,scope:'Partial Pareto screen, modeled withdrawal, electricity and lifecycle cost only; not a complete sustainability ranking',
 recommendation:excluded.length?'Complete missing or unqualified comparisons before selecting an intervention.':'Review nondominated alternatives and unresolved safety, environmental, social and institutional evidence; obtain site approval before action.'};
 return {version:VERSION,source:SOURCE,scenarioRegistry:scenarios,assumptionRegistry,evidenceRegistry,metricRegistry,assumptions:a,shared,rows,decision,
 limitations:['Synthetic case; no field validation or hardware control.','Both repair pathways share exactly the same idealized physical outcomes; incremental sensing benefit is not established.','Only specified repeated weeks of water and pump operation are modeled; device loads, maintenance and replacements cover full years. Remaining water/pump weeks and common existing costs are outside scope.','No pressure model, water quality assessment, full lifecycle inventory, site quotes, verified tariffs or population impacts.','All economic inputs are hypothetical or user entered; constant price year and real discount rate; no salvage.','No aggregate score; missing data withheld, no field recommendation.','S3 monitoring and S4 adaptive control not independently simulated; excluded from ranking.']};
}
window.WaterSenseA24={version:VERSION,evaluate,validate,initial,metricRegistry,assumptionRegistry,scenarioRegistry:scenarios,evidenceRegistry};
const el=id=>document.getElementById(id), dom=(tag,text,cls)=>{const d=document.createElement(tag);if(text!==undefined)d.textContent=text;if(cls)d.className=cls;return d;};
const fmt=n=>n===null?'Not quantified':Math.abs(n)<1e-8?'0':Number(n).toLocaleString('en-IN',{maximumFractionDigits:2});
const panel=dom('div',undefined,'a24');panel.id='a24Assessment';
panel.innerHTML=`<div class="a24-title"><div><p class="a24-kicker">Engineering assessment / A24.1</p><h3>Sustainable intervention comparison</h3><p>Same building, same essential service. Compare modeled costs and resource consequences before selecting a repair pathway.</p></div><div class="a24-export"><button id="a24Text" type="button" class="secondary">Engineering report</button><button id="a24Report" type="button" class="secondary">Data (JSON)</button></div></div>
<div class="a24-context"><span>Model boundary: 300 L tank · 40 L/h essential demand · continuous supply</span><span>Evidence: E1 synthetic / E0 assumptions</span></div>
<div class="a24-layout">
<aside class="a24-inputs"><h4>Assessment conditions</h4><p>Values are hypothetical, not site measurements. Empty inputs remain unknown.</p><form id="a24Form"><div id="a24Shared"></div><label class="a24-check"><input type="checkbox" id="a24-repeat" checked> Identical comparable operating weeks</label><label>Marginal pumping<select id="a24-pumped"><option value="yes">Yes (assumed)</option><option value="no">No</option><option value="unknown">Unknown</option></select></label><button type="button" id="a24Reset" class="secondary">Restore A23 assumptions</button></form></aside>
<div class="a24-results"><h4>Engineering constraints</h4><div id="a24Gates" role="status" class="a24-gates"></div>
<h4>Water accounting <small>One simulated week</small></h4><div class="a24-table"><table><thead><tr><th scope="col">Flow / storage (L)</th><th scope="col">S0 Existing</th><th scope="col">S1 Direct repair</th><th scope="col">S2 Guided repair</th></tr></thead><tbody id="a24Water"></tbody></table></div>
<h4>Intervention costs and equipment loading</h4><p>Direct repair has not been quoted. Enter site assumptions, or load an explicitly hypothetical passive-valve comparator. S0 zeros refer only to new costs and added loads; common incumbent costs are excluded.</p><div class="a24-table"><table><thead><tr><th scope="col">Input</th><th scope="col">S0 Existing</th><th scope="col">S1 Direct repair</th><th scope="col">S2 Guided repair</th></tr></thead><tbody id="a24Costs"></tbody></table></div><button type="button" id="a24Example" class="secondary">Load hypothetical direct repair</button>
<h4>Decision matrix <small>Annual projections / discounted cost</small></h4><p>Negative savings are burdens. Operational carbon is not lifecycle carbon. Costs are constant-price INR within the defined model boundary.</p><div class="a24-table"><table><thead><tr><th scope="col">Indicator</th><th scope="col">Unit</th><th scope="col">S0 Existing</th><th scope="col">S1 Direct repair</th><th scope="col">S2 Guided repair</th></tr></thead><tbody id="a24Metrics"></tbody></table></div>
<div id="a24Decision" role="status" class="a24-decision"></div>
<h4>Operating schedule sensitivity</h4><p>Hold other inputs fixed; vary only the number of identical modeled weeks. Endpoints are scenarios, not statistical confidence limits.</p><div class="a24-sensitivity"><label>Lower weeks/yr<input id="a24Low" type="number" min="0" max="52" step="1" value="10"></label><label>Upper weeks/yr<input id="a24High" type="number" min="0" max="52" step="1" value="52"></label></div><div class="a24-table"><table><thead><tr><th>Guided repair vs S0</th><th id="a24LowHead">Lower</th><th id="a24HighHead">Upper</th></tr></thead><tbody id="a24Sense"></tbody></table></div>
<details class="a24-details"><summary>Evidence, metric methods and unresolved dimensions</summary><p>Diagnostic interval: <strong>60 L estimate, 45–75 L admissible range</strong> for the A23 synthetic hour; statistical coverage not established. This is not an annual saving interval.</p><p>E0 assumed · E1 synthetic · E2 secondary data · E3 laboratory validated · E4 field validated. Current calculations use E0/E1 only.</p><div id="a24Methods" class="a24-table"></div><p id="a24Limit"></p></details>
</div></div><p id="a24Error" role="alert" class="a24-error"></p>`;
el('a23Compare').append(panel);
const form=el('a24Form');form.onsubmit=e=>e.preventDefault();
const common=['weeks','head','eta','waterRate','electricRate','carbon','years','discount','priceYear','reserve','maxUnmet'];
function input(k,id,value,label){
 const d=assumptionRegistry[k],i=dom('input');i.type='number';i.id=id;i.min=d.min;i.max=d.max;i.step=d.int?'1':'any';i.value=value??'';i.placeholder='Unknown';i.setAttribute('aria-label',label||d.label+' ('+d.unit+')');return i;
}
for(const k of common){const d=assumptionRegistry[k],l=dom('label',d.label+' ('+d.unit+')');l.htmlFor='a24-'+k;l.append(input(k,l.htmlFor,d.initial));el('a24Shared').append(l);}
for(const k of fields){const d=assumptionRegistry[k],tr=dom('tr'),th=dom('th',d.label+' ('+d.unit+')');th.scope='row';tr.append(th);for(const {id} of scenarios){const td=dom('td');if(id==='S0')td.textContent=k==='replaceInterval'?'—':'0';else td.append(input(k,'a24-'+id+'-'+k,initial().costs[id][k],id+' '+d.label+' ('+d.unit+')'));tr.append(td);}el('a24Costs').append(tr);}
function number(id){const x=el(id);return x.validity.badInput?NaN:x.value.trim()===''?null:Number(x.value);}
function read(){const a=initial();for(const k of common)a[k]=number('a24-'+k);a.repeat=el('a24-repeat').checked;a.pumped=({yes:true,no:false,unknown:null})[el('a24-pumped').value];for(const id of ['S1','S2'])for(const k of fields)a.costs[id][k]=number('a24-'+id+'-'+k);return a;}
function row(body,values,headers=1){const tr=dom('tr');values.forEach((v,i)=>{const c=dom(i<headers?'th':'td',v);if(i<headers)c.scope='row';tr.append(c);});body.append(tr);}
const listIds=['a24Water','a24Metrics','a24Sense'];
let current=null, sensitivity=null;
function render(){
 current=null;sensitivity=null;el('a24Report').disabled=true;el('a24Text').disabled=true;for(const id of listIds)el(id).replaceChildren();el('a24Gates').textContent='';el('a24Decision').textContent='';el('a24Error').textContent='';
 if(el('a23Compare').hidden)return;
 try{
  const api=window.WaterSenseA23,a=read(), f=api.fixture();current=evaluate(a,f,api.p,true);
  el('a24Gates').textContent=current.rows.every(r=>r.qualified)?'PASS — conserved water balance, equivalent essential service, equal end storage and repeated-week condition. Synthetic feasibility only; site approval remains required.':current.rows.map(r=>r.id+': '+(r.projectionGates.join('; ')||'passes')).join(' | ');
  for(const [k,label] of [['inlet','Source withdrawal'],['served','Essential demand served'],['leak','Leakage'],['overflow','Overflow'],['unmet','Unmet essential demand'],['end','Final storage'],['residual','Balance residual']])row(el('a24Water'),[label,...current.rows.map(r=>fmt(r.weekly[k]))]);
  let last='';
  for(const [id,dimension,label,unit] of definitions){
   if(dimension!==last){const tr=dom('tr',undefined,'a24-dimension'),th=dom('th',dimension);th.colSpan=5;th.scope='colgroup';tr.append(th);el('a24Metrics').append(tr);last=dimension;}
   row(el('a24Metrics'),[label,unit||'—',...current.rows.map(r=>{const m=r.metrics[id];return id==='ECO-04'&&m.value===null&&r.paybackStatus.startsWith('Not recovered')?'Not recovered':fmt(m.value);})]);
  }
  const d=current.decision;el('a24Decision').replaceChildren(dom('strong','Partial decision screen'),dom('p',d.recommendation),dom('p','Objectives: minimize modeled withdrawal, electricity and discounted cost. Nondominated among complete alternatives: '+(d.nondominated.join(', ')||'none')+'. Incomplete/excluded: '+(d.excluded.join(', ')||'none')+'.'),dom('p','S1 and S2 have identical modeled hydraulic outcomes. No incremental WaterSense water benefit is demonstrated.'));
  const low=number('a24Low'),high=number('a24High');
  if(low!==null&&high!==null&&valid('weeks',low)&&valid('weeks',high)&&low<=high){
   const x=evaluate({...a,weeks:low},f,api.p,true),y=evaluate({...a,weeks:high},f,api.p,true);
   sensitivity={parameter:'weeks',values:[low,high],coverage:null,results:[x.rows[2].metrics,y.rows[2].metrics]};
   el('a24LowHead').textContent=low+' weeks';el('a24HighHead').textContent=high+' weeks';
   for(const k of ['ENV-01','ENV-02','ECO-03'])row(el('a24Sense'),[metricRegistry[k].label+' ('+metricRegistry[k].unit+')',fmt(x.rows[2].metrics[k].value),fmt(y.rows[2].metrics[k].value)]);
  }else row(el('a24Sense'),['Enter ordered integer weeks in 0–52','—','—']);
  el('a24Limit').textContent=current.limitations.join(' ');el('a24Report').disabled=false;el('a24Text').disabled=false;
 }catch(e){current=null;el('a24Error').textContent=e.message;el('a24Gates').textContent='Invalid assumptions; results withheld.';}
}
let table=dom('table'),head=table.createTHead();row(head,['ID','Method','Evidence / qualification'],0);const body=table.createTBody();for(const [id,dimension,label,unit,method] of definitions)row(body,[id,method,unit?'E0/E1 inputs; computed if qualified':'Evidence missing']);el('a24Methods').append(table);
panel.addEventListener('input',render);
el('a24Example').onclick=()=>{for(const [k,v] of Object.entries({capex:1000,power:0,otherEnergy:0,maintenance:0,replaceCost:0,replaceInterval:null}))el('a24-S1-'+k).value=v??'';render();};
el('a24Reset').onclick=()=>{const a=initial();for(const k of common)el('a24-'+k).value=a[k]??'';for(const id of ['S1','S2'])for(const k of fields)el('a24-'+id+'-'+k).value=a.costs[id][k]??'';el('a24-repeat').checked=true;el('a24-pumped').value='yes';el('a24Low').value=10;el('a24High').value=52;render();};
el('a24Report').onclick=()=>{if(!current)return;const data={...current,sensitivity,diagnostic:{estimate_L:60,admissible_range_L:[45,75],coverage:null,evidence:'E1',validation:'A23 synthetic; separate simulated inspection confirmed overflow'}};const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'})),a=dom('a');a.href=url;a.download='WaterSense_A24_Engineering_Assessment.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
el('a24Text').onclick=()=>{
 if(!current)return;
 const lines=['WATERSENSE ONE | A24.1 ENGINEERING ASSESSMENT','Synthetic demonstration, not field validation','Source: '+SOURCE,'',
 'Scenario: 300 L tank, 40 L/h essential demand, 100 L/h continuous supply. A23 simulated inspection confirms overflow. Bounded one-hour estimate 60 L, admissible range 45–75 L, coverage not established.','',
 'ASSESSMENT CONDITIONS',...Object.entries(current.assumptions).filter(([k])=>k!=='costs').map(([k,v])=>k+': '+(v??'unknown')),
 '',...current.rows.flatMap(r=>[r.id+' — '+r.name,r.description,'Gate: '+(r.projectionGates.join('; ')||'passes synthetic conditions'),'Entered costs: '+JSON.stringify(r.costs),'Weekly water account (L): '+JSON.stringify(r.weekly),...definitions.map(([k,dimension,label,unit])=>label+' ['+k+']: '+fmt(r.metrics[k].value)+' '+(unit||'')+' | '+r.metrics[k].validation_status+' | '+r.metrics[k].evidence_level),'']),
 'DECISION',current.decision.scope,current.decision.recommendation,'Nondominated among complete cases: '+current.decision.nondominated.join(', '),'Incomplete/excluded: '+current.decision.excluded.join(', '),'Both interventions have identical simulated hydraulic outcomes; no incremental WaterSense water saving demonstrated.',
 '', 'SENSITIVITY',sensitivity?'Comparable weeks endpoints: '+sensitivity.values.join(', ')+'; deterministic, no statistical coverage. See JSON for all values.':'Not available',
 '', 'LIMITATIONS',...current.limitations,'S3 permanent monitoring and S4 adaptive control: not independently simulated; not ranked.'];
 const url=URL.createObjectURL(new Blob([lines.join('\n')],{type:'text/plain'})),a=dom('a');a.href=url;a.download='WaterSense_A24_Engineering_Report.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
};
new MutationObserver(render).observe(el('a23Compare'),{attributes:true,attributeFilter:['hidden']});
render();
})();
