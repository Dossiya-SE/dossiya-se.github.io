'use strict';
const $=id=>document.getElementById(id);
const modes=['guided','engineering','research'];
let mode,scenario,values,report=[];
const groups={
  guided:{
    'One hour readings':[
      ['inlet','Inlet',100,0,10000,'v'],['used','Recorded use',40,0,10000,'v'],
      ['change','Change in storage',0,-10000,10000,'v'],['error','Error per reading',5,0,500,'v']],
    'Investigation':[
      ['stage','Available evidence',['Inlet only','Tank checked','Use checked','Overflow observed','Leak observed']],
      ['service','Essential supply',['Available','At risk','Unknown']],
      ['experience','Explanation',['First investigation','Experienced operator']]]
  },
  engineering:{
    'Building and demand':[
      ['type','Building',['Apartments','Residence','School']],['homes','Units',10,1,500,'',true],['people','Occupants per unit',2,1,50,'',true],
      ['daily','Daily volume per person',48,1,500,'v'],['peak','Peak demand factor',1,1,4],['essential','Essential share (%)',60,0,100]],
    'Storage and supply':[
      ['source','Supply',['Pumped','Gravity']],['q','Inlet capacity',100,0,20000,'q'],['start','Supply starts (hour)',0,0,23,'',true],['duration','Supply hours',24,0,24,'',true],
      ['capacity','Tank capacity',300,1,100000,'v'],['initial','Initial volume',300,0,100000,'v'],['reserve','Reserve target',50,0,100000,'v']],
    'Fault and recovery':[
      ['fault','Event',['Float stuck open','Pipe leak','Pump failure','Supply outage','Healthy']],
      ['onset','Start hour',0,0,23,'',true],['length','Duration (h)',6,0,24,'',true],['leak','Leak rate',30,0,20000,'q']],
    'Pump and pipe':[
      ['diam','Diameter (mm)',20,5,500],['pipe','Length (m)',30,0,5000],['lift','Elevation (m)',15,0,300],['pressure','Residual pressure target (kPa)',0,0,1000],['rough','Roughness (mm)',0.01,0,1],['eff','Efficiency (%)',55,1,100]],
    'Measurement quality':[
      ['bias','Inlet bias (%)',0,-100,100],['precision','Accuracy bound',5,0,1000,'v'],['resolution','Resolution',1,0,100,'v'],['interval','Sampling interval (min)',10,1,1440,'',true]],
    'Site context':[['city','Reference city',['Bengaluru','Delhi']],['season','Climate context',['Unspecified','Dry season','Wet season']],['access','Maintenance access',['On site','External visit']]]
  },
  research:{
    'Response and uncertainty':[
      ['flow','Overflow',60,1,1000,'q'],['margin','Flow error bound',15,0,1000,'q'],['gain','Continuous gain (h)',15,0,48],['lag','Extra delay (h)',0,0,48],
      ['duty','Active time (%)',10,1,100],['idle','Standby (W)',0,0,.5]],
    'Monitoring and energy':[
      ['power','Active load (W)',.5,.01,50],['extra','Communications (kWh/yr)',0,0,500],['incidents','Incidents/year',10,1,100,'',true],
      ['intensity','Pump kWh/m³',.07442535686403495,0,10],['grid','Grid kg CO₂/kWh',.727,0,3]],
    'Costs and affordability':[
      ['water','Water per m³',30,0,10000,'c'],['powerPrice','Electricity per kWh',8,0,500,'c'],['capital','Equipment',500,0,1e6,'c'],['install','Installation',0,0,1e6,'c'],['upkeep','Annual upkeep',100,0,1e6,'c'],
      ['discount','Real discount (%)',8,0,50],['budget','Upfront budget',5000,0,1e7,'c']],
    'Equipment lifecycle':[['life','Lifetime (years)',5,1,50,'',true],['co2','Embodied kg CO₂e per device',0,0,500]]
  }
};
const reviewFields=[
 ['mass','Device mass in kg (0 if unknown)',0,0,10000],
 ['reuse','Reused mass per device in kg',0,0,10000],
 ['accessA','Group A essential demand met (%)',0,0,100],
 ['accessB','Group B essential demand met (%)',0,0,100],
 ['assessed','Group coverage evidence',['Unknown','Both groups assessed']],
 ['due','Maintenance checks due',0,0,100000,'',true],
 ['done','Checks completed on time',0,0,100000,'',true],
 ['owner','Responsible operator',['Unconfirmed','Assigned']]
];
groups.research['Reuse, access and maintenance']=reviewFields;
const examples={
 guided:{'Unexplained inlet':{},'Tank refilling':{change:60,stage:2},'Conflicting readings':{used:140,stage:2},'Service interruption':{service:1}},
 engineering:{'Stuck valve':{},'Overnight leak':{fault:1,length:10},'Interrupted supply':{fault:3,length:12},'Pump failure':{fault:2,length:9},'Healthy system':{fault:4}},
 research:{'A32 reference':{},'Two hours late':{lag:2},'Standby losses':{idle:.05},'Limited budget':{budget:300},'Short device life':{life:2,co2:1}}
};
const defs=()=>Object.values(groups[mode]).flat();
const fmt=(v,d=2)=>Number(v.toFixed(d)).toString();
const money=v=>$('currency').value+' '+(v*factor('c')).toFixed(2);
const vol=v=>fmt(v*factor('v'),$('unit').value==='L'?2:5)+' '+$('unit').value;
const factor=u=>u==='c'?($('currency').value==='USD'?1/92.31:1):u==='v'?($('unit').value==='L'?1:.001):u==='q'?({'L/h':1,'L/min':1/60,'m³/h':.001}[$('rate').value]):1;
const suffix=u=>({c:$('currency').value,v:$('unit').value,q:$('rate').value}[u]||'');
const pair=(name,v)=>'<div class="pair"><span>'+name+'</span><b>'+v+'</b></div>';
const button=(id,label)=>'<button class="primary" id="'+id+'">'+label+'</button>';
const table=rows=>'<div class="scroll" tabindex="0" role="region" aria-label="Scrollable results"><table>'+rows.map((row,i)=>'<tr>'+row.map((x,j)=>i&&j?'<td>'+x+'</td>':'<th scope="'+(i?'row':'col')+'">'+x+'</th>').join('')+'</tr>').join('')+'</table></div>';
const origins={};
function loadMode(data){
 showView("diagram");
 mode=modes.includes(location.hash.slice(1))?location.hash.slice(1):'guided';
 const i=modes.indexOf(mode);
 document.querySelectorAll('nav a').forEach((a,j)=>j===i?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 $('title').textContent=['Trace a water loss','Simulate a day of supply','Compare sensing schedules'][i];
 $('intro').textContent=['Start with the meter. Add evidence to find out whether the building needs a repair.','Change the building, supply and fault. Scrub through 24 hours to check storage and essential service.','Compare five year costs against direct repair. Check whether the ranking survives uncertainty.'][i];
 $('context').textContent=['Your evidence','Site assumptions','Model inputs'][i];
 $('example').innerHTML=Object.keys(examples[mode]).map(x=>'<option>'+x+'</option>').join('');
 $('scrub').hidden=mode!=='engineering';$('motion').hidden=mode==='research';
 $('hour').value=1;
 reset(data);
}
function reset(data){
 if(!data)origins[mode]='Example';
 scenario=$('example').value;
 values=data||Object.assign(Object.fromEntries(defs().map(([k,,d])=>[k,Array.isArray(d)?0:d])),examples[mode][scenario]);
 $('status').textContent=data?'Imported scenario':'';
 inputs();update();
}
function inputs(keep=false){
 const opened=new Set([...document.querySelectorAll('details[open]')].map(d=>d.dataset.group));
 $('inputs').innerHTML=Object.entries(groups[mode]).map(([name,list],i)=>'<details data-group="'+i+'" '+((keep?opened.has(String(i)):!i||mode==='guided')?'open':'')+'><summary>'+name+'</summary>'+list.map(([k,title,d,min,max,u])=>{
 const options=Array.isArray(d),unit=suffix(u);
 const field=options?'<select id="f'+k+'">'+d.map((x,j)=>'<option value="'+j+'" '+(values[k]===j?'selected':'')+'>'+x+'</option>').join('')+'</select>':
 '<input required id="f'+k+'" type="number" step="any" value="'+fmt(values[k]*factor(u),10)+'">';
 return '<label>'+title+(unit?' ('+unit+')':'')+field+'</label>';
 }).join('')+'</details>').join('');
 for(const [k,,d,,,u] of defs()){
  const input=$('f'+k);
  input.oninput=()=>{
    if(k==='assessed'){
      for(const key of ['accessA','accessB']){
        values[key]=Number(input.value)?NaN:0;
        $('f'+key).value='';
      }
    }
    if(k==='intensity'||origins[mode]!=='Pump estimate from daily model')origins[mode]='Edited simulation';$('status').textContent='Custom inputs';values[k]=input.value===''?NaN:Number(input.value)/factor(u);update()};
 }
}
function validate(v){
 for(const [k,title,d,min,max,u,int] of defs()){
  const x=v[k],choices=Array.isArray(d);
  if(!Number.isFinite(x)||(choices?(!Number.isInteger(x)||x<0||x>=d.length):(x<min-1e-9||x>max+1e-9||(int&&!Number.isInteger(x)))))
   return choices?'Invalid choice for '+title:title+' must be '+(int?'a whole number ':'')+'between '+fmt(min*factor(u),8)+' and '+fmt(max*factor(u),8)+'.';
 }
 if(v.reuse>v.mass)return 'Reused mass cannot exceed device mass.';
 if(v.done>v.due)return 'Completed checks cannot exceed checks due.';
 if(v.initial>v.capacity||v.reserve>v.capacity)return 'Initial storage and reserve must fit the tank.';
 if(v.source===1&&v.fault===2)return 'A pump failure requires a pumped supply.';
 if(v.lag>v.gain)return "Extra delay exceeds response gain. This model cannot evaluate repairs later than direct repair.";
 if(v.idle>v.power)return 'Standby power exceeds active power.';
 return '';
}
let revision=0;
function update(){
 try{refreshModel()}finally{refreshEditor()}
}
function refreshModel(){
 revision++;
 $('inspector').hidden=true;
 $('reading').textContent='';
 $('tick').textContent='';
 if(mode==='research'){
   for(const key of ['accessA','accessB']){
     const field=$('f'+key);
     field.disabled=!values.assessed;
     field.placeholder=values.assessed?'Enter coverage':'Unknown';
     if(!values.assessed)field.value='';
   }
 }
 const error=validate(values);
 $('tools').hidden=mode==='guided';
 $('handoff').textContent='';
 $('diagramTitle').textContent='Simulation paused';
 report=[];
 $('error').textContent=error;
 for(const id of ['json','csv','print'])$(id).disabled=!!error;
 for(const id of ['picture','summary','decision','practice','analysis','methods','chart'])$(id).innerHTML='';
 $('decision').className='card';
 if(error){$('decision').textContent='Results paused. Correct the inputs.';return}
 if(mode==='guided'){
   $('fused').disabled=values.stage<2;$('fchange').disabled=values.stage<1;
 }
 if(mode==='engineering')$('fleak').disabled=values.fault!==1;
 if(mode==='research'&&origins.research==='Pump estimate from daily model'&&saved.engineering){
   const e=saved.engineering[0];
   if(!checkCase('engineering',e)){
     const k=pumpModel(e).intensity;
     if(!e.q||!e.duration||k>10||!Number.isFinite(k)){
       verdict('Pump estimate outside model','Restore the example or edit the pump intensity.','stop');
       $('json').disabled=$('csv').disabled=$('print').disabled=true;
       return;
     }
     values.intensity=k;
     $('fintensity').value=fmt(k,10);
   }
 }
 let blocked=caseContext();
 if(mode==='research'){
   const v=values,known=v.assessed===1,n=Math.ceil(5/v.life);
   const metrics=[
    ['Five year device installations per monitored option',n],
    ['Reused material share',v.mass?fmt(100*v.reuse/v.mass)+'%':'Unknown'],
    ['New material over five years',v.mass?fmt(n*(v.mass-v.reuse),3)+' kg':'Unknown'],
    ['Essential coverage gap',known?fmt(Math.abs(v.accessA-v.accessB))+' percentage points':'Unknown'],
    ['Lower group coverage',known?fmt(Math.min(v.accessA,v.accessB))+'%':'Unknown'],
    ['Maintenance completed on time',v.due?fmt(100*v.done/v.due)+'%':'No checks due'],
    ['Responsible operator',v.owner?'Assigned':'Unconfirmed']
   ];
   $('analysis').innerHTML='<h2>Service and resources</h2>'+metrics.map(x=>pair(...x)).join('')+
    '<p>These are simulation inputs for a shared service scenario. Compare two anonymous groups over the same interval. Equal coverage can still mean shortages. Material estimates assume identical devices at replacement. Reuse does not automatically reduce costs or emissions.</p>';
   if(known&&Math.min(v.accessA,v.accessB)<100)blocked='Essential demand is unmet for at least one group. Recheck service before ranking costs.';
   if(!blocked){
     const review=$('analysis').innerHTML;
     research(v);
     $('analysis').insertAdjacentHTML('afterbegin',review);
     report.push([], ...metrics);
     const note=document.createElement('p');
     note.textContent=[!known?'Group access unverified.':'',!v.owner?'Assign an operator before acting.':'',v.done<v.due?'Review overdue checks.':''].filter(Boolean).join(' ');
     if(note.textContent)$('decision').append(note);
     return;
   }
 }
 if(mode==='research'&&blocked){
   verdict('Comparison suspended',blocked,'stop');
   $('csv').disabled=true;
   $('print').disabled=true;
   return;
 }
 ({guided,engineering,research}[mode])(values);
}
const svg=(body,title,h=250)=>'<svg viewBox="0 0 440 '+h+'" role="img" aria-label="'+title+'">'+body+'</svg>';
function tank(inlet,used,level,capacity,loss){
 const fill=125*level/capacity;
 return svg('<g stroke="#102f40" stroke-width="13" fill="none"><path d="M14 64H170V103M292 180H362V218H429"/></g>'+
 [[inlet,'M14 64H170V103'],[used,'M292 180H362V218H429']].map(([q,d])=>'<path d="'+d+'" stroke="'+(q?'#38BDF8':'#91a4ac')+'" stroke-width="8" fill="none"/>'+(q?'<path class="flow" d="'+d+'" stroke="#102F40" stroke-width="2" stroke-dasharray="7 14" fill="none"/>':'')).join('')+
 '<rect x="130" y="79" width="170" height="139" rx="9" fill="white" stroke="#102f40" stroke-width="3"/>'+
 '<rect x="137" y="'+(211-fill)+'" width="156" height="'+fill+'" fill="#38BDF8"/><path d="M114 222H315M145 222V239M280 222V239" stroke="#102f40" stroke-width="4"/>'+
 '<text x="12" y="24">Inlet</text><text x="12" y="46">'+vol(inlet)+'</text><text x="317" y="132">Served</text><text x="317" y="153">'+(used==null?'Unknown':vol(used))+'</text>'+
 '<text x="215" y="148" text-anchor="middle">'+(loss==null?'Storage unknown':vol(level))+'</text><text x="215" y="169" text-anchor="middle">'+(loss==null?'':fmt(level/capacity*100,1)+'% full')+'</text>'+
 '<path d="M300 95h30V74" stroke="#ae6900" stroke-width="3" stroke-dasharray="5 3" fill="none"/><text x="265" y="24">Loss / gap</text><text x="265" y="46">'+(loss==null?'Unknown':vol(loss))+'</text>','Storage and water paths. Exact volumes below.');
}
function verdict(title,message,kind=''){
 $('decision').className='card '+kind;
 $('decision').innerHTML='<small>Decision support</small><h2 tabindex="-1">'+title+'</h2><p>'+message+'</p>';
}
function bounds(v){
 const gap=v.inlet-v.used-v.change;
 return {gap,lo:gap-3*v.error,hi:gap+3*v.error};
}
function guided(v){
 const s=v.stage,{gap,lo,hi}=bounds(v);
 $('diagramTitle').textContent='One hour balance';
 const conflict=s>=2&&(hi<0||(s>2&&hi<=0));
 $('picture').innerHTML=tank(v.inlet,s>=2?v.used:null,0,300,s>=2?gap:null);
 $('picture').querySelectorAll('text')[4].textContent=s?'Δ '+vol(v.change):'Storage unknown';
 $('picture').querySelectorAll('text')[5].textContent='';
 $('picture').querySelector('rect:nth-of-type(2)').setAttribute('height',0);
 $('summary').innerHTML=pair('Inlet',vol(v.inlet))+pair('Storage change',s?vol(v.change):'Unknown')+pair('Use',s>=2?vol(v.used):'Unknown');
 $('chart').innerHTML='<h2>Unexplained volume</h2>'+(s<2?'Two independent checks are needed to close the balance.':pair('Possible gap',vol(lo)+' to '+vol(hi))+'The interval allows the three errors to align. A negative gap suggests inconsistent records or another inflow.');
 if(v.service!==0)verdict('Escalate to the site engineer','Essential service is uncertain or at risk. Suspend the repair comparison.','stop');
 else if(s<2){
  verdict(s?'Check actual use':'Check the tank first',s?'Obtain independent household use for this same hour.':'The tank could be refilling. Check its change in stored volume over the same hour.');
  $('decision').insertAdjacentHTML('beforeend',button('next',s?'Reveal simulated use':'Reveal storage change'));
  $('next').onclick=()=>{$('fstage').value=++v.stage;update();($('next')||$('decision').querySelector('h2')).focus()};
 }else if(conflict)verdict('Reconcile the evidence','Check all inflows, units, timestamps and meter bias before using this balance.','stop');
 else if(s>2)verdict(s===3?'Inspect the float valve':'Request a pipe inspection','The observation is a simulated input. Arrange an authorised inspection. Repeat the balance after repair.'+(lo<=0?' The loss magnitude is still uncertain.':''),'clear');
 else if(lo<=0)verdict('Loss remains uncertain','Zero is plausible. Repeat the readings with independent instruments before ordering a repair.');
 else verdict('Loss indicated, cause unknown','Inspect the overflow outlet and pipework independently. Record the observed result under Available evidence. The balance cannot locate a fault.');
 $('practice').innerHTML='<h2>Check your reasoning</h2>With 100 L in, 40 L used and storage rising by 60 L, how much is unexplained?<p><button id="zero">0 L</button> <button id="sixty">60 L</button></p><div id="learn" role="status"></div>';
 for(const k of ['zero','sixty'])$(k).onclick=()=>$('learn').textContent=(k==='zero'?'Correct. ':'Check the storage change. ')+'The tank retained the remaining 60 L. Repeat this check without assistance after 14 days.';
 $('analysis').innerHTML='<h2>After the inspection</h2>Record the cause, corrective action and comparable readings before and after repair. If the discrepancy returns, reopen the investigation. <a href="#engineering">Model an interruption</a> or <a href="#research">compare monitoring schedules</a>. The comparison uses separate assumptions for recurrence and flow.';
 $('methods').innerHTML='<h2>Balance rule</h2>'+(v.experience?'Residual = inlet − use − Δstorage. Conservative error bound = 3ε.':'Subtract household use and the increase in tank water from the amount entering. Each reading may be high or low by the amount you entered.')+' The boundary assumes no other supply. The illustration does not estimate an absolute tank level.';
 report=[['Evidence stage','Gap (L)','Lower (L)','Upper (L)'],[s,...(s<2?['unknown','unknown','unknown']:[gap,lo,hi])]];
}
function plot(points,title,band=0,dots=false){
 const xs=points.map(p=>p[0]),ys=points.map(p=>p[1]);
 const min=Math.min(0,...ys)-band,max=Math.max(0,...ys)+band;
 const X=x=>70+335*(x-Math.min(...xs))/(Math.max(...xs)-Math.min(...xs)||1);
 const Y=y=>162-130*(y-min)/(max-min||1);
 const line=(offset=0)=>points.map(([x,y])=>X(x)+','+Y(y+offset));
 let body='<path d="M70 30V162M70 '+Y(0)+'H410" stroke="#637884" fill="none"/>';
 if(band)body+='<polygon fill="#BDEAFF" points="'+line(band).concat(line(-band).reverse()).join(' ')+'"/>';
 if(!dots)body+='<polyline points="'+line().join(' ')+'" stroke="#007C83" stroke-width="3" fill="none"/>';
 else points.forEach(([x,y,name],i)=>body+='<circle cx="'+X(x)+'" cy="'+Y(y)+'" r="6" fill="'+(name?'#007C83':'#b77a1d')+'"/><text text-anchor="middle" x="'+X(x)+'" y="'+(Y(y)-10+i*3)+'">'+(i+1)+'</text>');
 return svg(body+'<text x="64" text-anchor="end" y="30">'+fmt(max)+'</text><text x="64" text-anchor="end" y="165">'+fmt(min)+'</text><text x="70" y="190">'+fmt(Math.min(...xs))+'</text><text x="405" text-anchor="end" y="190">'+fmt(Math.max(...xs))+'</text>',title,200);
}
function simulate(v){
 let level=v.initial;
 const rows=[];
 const demand=v.people*v.homes*v.daily;
 for(let t=0;t<24;t++){
  const event=t>=v.onset&&t<v.onset+v.length;
  const supply=(24+t-v.start)%24<v.duration&&!(event&&[2,3].includes(v.fault));
  const need=demand/24*([7,8,18,19].includes(t)?v.peak:(24-4*v.peak)/20);
  const leak=event&&v.fault===1?v.leak:0;
  const inlet=supply?Math.min(v.q,event&&v.fault===0?v.q:v.capacity-level+need+leak):0;
  const lost=Math.min(leak,level+inlet);
  const used=Math.min(need,level+inlet-lost);
  const overflow=Math.max(0,level+inlet-lost-used-v.capacity);
  const end=Math.max(0,level+inlet-lost-used-overflow);
  const residual=inlet*(1+v.bias/100)-used-(end-level);
  rows.push({t:t+1,level,inlet,used,lost,overflow,end,unmet:need-used,critical:Math.max(0,need*v.essential/100-used),residual});
  level=end;
 }
 return rows;
}
function balance(r){
 const total=r.inlet+r.level;
 let y=22;
 const parts=[['Served',r.used,'#007C83'],['Stored',r.end,'#38BDF8'],['Lost',r.lost+r.overflow,'#c0392b']];
 let body='';
 for(const [name,x,color] of parts){
  const w=120*x/(total||1),j=parts.findIndex(p=>p[0]===name);
  if(w>0)body+='<path d="M100 '+(y+w/2)+' C190 '+(y+w/2)+' 195 '+(72+j*80)+' 280 '+(72+j*80)+'" stroke="'+color+'" stroke-opacity=".68" stroke-width="'+w+'" fill="none"/>';
  body+='<text x="289" y="'+(68+j*80)+'">'+name+'</text><text x="289" y="'+(87+j*80)+'">'+vol(x)+'</text>';
  y+=w;
 }
 return svg(body+'<text x="6" y="178">Start + inlet</text><text x="6" y="199">'+vol(total)+'</text>','Ribbon widths show the share of start storage plus inflow allocated to each destination.',304);
}
function engineering(v){
 const rows=simulate(v),r=rows[+$('hour').value-1],sum=k=>rows.reduce((a,b)=>a+b[k],0);
 const {head,re,u,f,intensity:k}=pumpModel(v),time=v.q?sum('inlet')/v.q:0;
 const losses=sum('lost')+sum('overflow')>1e-7;
 const risk=sum('critical')>1e-7,low=rows.some(x=>x.end<v.reserve||x.level<v.reserve);
 const recovery=rows.find(x=>x.t>v.onset+v.length&&x.end>=v.initial-1e-7&&x.unmet<1e-7);
 if(!ledgerOK(rows,v)){
   $('error').textContent='Water balance failed. Results suspended.';
   for(const id of ['json','csv','print'])$(id).disabled=true;
   verdict('Review the hourly records','No decision is available.','stop');
   return;
 }
 $('tick').textContent=r.t+' of 24';
 $('diagramTitle').textContent=groups.engineering['Building and demand'][0][2][v.type]+' · hour '+r.t;
 $('picture').innerHTML=tank(r.inlet,r.used,r.end,v.capacity,r.overflow+r.lost);
 $('summary').innerHTML=pair('Inlet / served',vol(r.inlet)+' / '+vol(r.used))+pair('End storage',vol(r.end))+pair('Overflow / leak',vol(r.overflow)+' / '+vol(r.lost));
 inspectHour(r,v);
 const band=3*(v.precision+v.resolution/2);
 $('chart').innerHTML='<h2>Hourly balance</h2>'+balance(r)+'<h3>Storage by hour ('+suffix('v')+')</h3>'+plot([[0,v.initial],...rows.map(x=>[x.t,x.end])].map(([x,y])=>[x,y*factor('v')]),'End storage for each hour')+
 '<h3>Apparent gap with error band ('+suffix('v')+')</h3>'+plot(rows.map(x=>[x.t,x.residual*factor('v')]),'Hourly residual with worst case errors',band*factor('v'))+pair('Hour '+r.t+' interval',vol(r.residual-band)+' to '+vol(r.residual+band));
 verdict(risk?'Essential demand unmet':low?'Reserve target missed':sum('unmet')>1e-7?'Demand partly unmet':losses?'Demand met with water loss':'Demand supplied in this run',risk||low?'Review backup supply and recovery with the responsible engineer before considering cost.':'Check the full day and ending stock before comparing interventions.',risk?'stop':low||losses||sum('unmet')>1e-7?'':'clear');
 $('decision').innerHTML+=pair('Unmet demand',vol(sum('unmet')))+pair('Essential deficit',vol(sum('critical')))+pair('Physical losses',vol(sum('lost')+sum('overflow')))+pair('End minus start',vol(rows[23].end-v.initial))+pair('First full service check after event',v.fault===4||!v.length?'No event':recovery?fmt(recovery.t-v.onset-v.length)+' h':'Beyond run')+pair('Required head',fmt(head)+' m')+pair('Pump at rated flow',fmt(k*v.q)+' W')+pair('Runtime',fmt(v.source?0:time)+' h')+pair('Pumping',fmt(k*sum('inlet')/1000,4)+' kWh');
 const msg=[v.duration===0?'No inlet available during this run.':'',v.interval>60||60%v.interval?'Sampling does not align with hourly totals. Integrate timestamped readings.':'',re>=2300&&re<4000?'Transitional flow makes head loss uncertain.':'',v.source?'Gravity supply assumes adequate head. Verify available pressure.':'',v.bias?'Inlet bias shifts the apparent gap outside the stated instrument error model.':'',v.onset+v.length>24?'Event continues beyond this day.':''].filter(Boolean);
 $('practice').innerHTML='<h2>Review the site</h2>'+msg.map(x=>'<p class="bad">'+x+'</p>').join('')+locator(v.city)+'<p>City, building type, season and staff access describe context only. No local data are inferred.</p><a href="../">Regional design lab and atlas</a>';
 report=[Object.keys(r),...rows.map(x=>Object.values(x))];
 $('analysis').innerHTML='<h2>Hourly record · '+suffix('v')+'</h2><details><summary>Inspect all 24 hours</summary>'+table([['Hour','Start','In','Served','Leak','Spill','End','Unmet','Essential gap','Apparent gap'],...rows.map(x=>[x.t,...Object.values(x).slice(1).map(n=>fmt(n*factor('v'),5))])])+'</details>';
 $('methods').innerHTML='<h2>Screening model</h2><p>Each hour, storage gains inlet volume and loses leakage, served demand and spill, in that order. A working valve limits fill to free capacity plus withdrawals. Peak hours start at 07, 08, 18 and 19. Demand is redistributed across other hours. Events use a clock starting at 00. Reserve is a warning threshold. The error band adds three absolute bounds including half a resolution step per reading. Sampling affects readiness warnings only.</p><p>Rated flow uses Darcy friction (64/Re or Swamee–Jain), water viscosity 10⁻⁶ m²/s and steady pressure head. Runtime equals volume divided by rated flow. This hourly screen cannot size a pump, validate pressure, or resolve subhourly faults. Check actual service and instrument calibration independently.</p>';
}
function locator(city){
 return svg('<path stroke="#bdd3de" fill="none" d="M80 10V170H405M80 40H405M80 140H405M150 10V170M300 10V170"/><text x="10" y="45">30° N</text><text x="10" y="145">10° N</text><text x="127" y="191">75° E</text><text x="277" y="191">80° E</text>'+[['Delhi',216,47],['Bengaluru',228,125]].map(([name,x,y],j)=>'<circle cx="'+x+'" cy="'+y+'" r="'+(city!==j?10:4)+'" fill="#007c83"/><text x="28" y="'+(y+24)+'">'+(city!==j?'✓ ':'')+name+'</text>').join(''),'Schematic city locator in India. Selected '+(city?'Delhi':'Bengaluru'),202);
}
function estimate(v,duty,delay,q=v.flow,h=v.gain){
 const t=Math.max(0,h-delay),water=v.incidents*q*t/1000;
 const load=8.76*(v.power*duty+v.idle*(1-duty))+v.extra;
 const energy=water*v.intensity-load;
 let fixed=v.install,annual=0,count=0;
 for(let i=0;i<5;i++){
   if(i%v.life===0){fixed+=v.capital/(1+v.discount/100)**i;count++}
   annual+=1/(1+v.discount/100)**(i+1);
 }
 const value=annual*(v.water*water+v.powerPrice*energy-v.upkeep)-fixed;
 const perHour=v.incidents*q/1000*(v.water+v.powerPrice*v.intensity);
 const threshold=perHour?(fixed/annual+v.upkeep+load*v.powerPrice)/perHour:Infinity;
 return {water,load,energy,value,carbon:energy*v.grid,total:energy*v.grid*5-count*v.co2,threshold};
}
function research(v){
 const selected=(q,h)=>estimate(v,v.duty/100,v.lag,q,h);
 const a=estimate(v,1,0),b=selected(),low=Math.max(0,v.flow-v.margin),high=v.flow+v.margin;
 const range=[selected(low),selected(high)];
 const names=['Direct repair','Continuous','Selected'];
 const rows=[{value:0,water:0,total:0,load:0,energy:0,carbon:0},a,b];
 const allowed=v.capital+v.install<=v.budget;
 const choices=rows.map((x,i)=>!i||allowed?x.value:-Infinity);
 // Compare in canonical INR before converting for display.
 const eps=1e-8,best=Math.max(...choices),win=names.filter((_,i)=>best-choices[i]<=eps);
 const close=allowed&&win.length===1&&best-choices.slice().sort((a,b)=>b-a)[1]<1;
 const stable=[low,high].every(q=>{
   const costs=[0,estimate(v,1,0,q).value,selected(q).value];
   return costs.every((c,i)=>!allowed||i===names.indexOf(win[0])||c<costs[names.indexOf(win[0])]-eps)
 });
 $('diagramTitle').textContent='Five year benefit vs direct repair';
 const scale=Math.max(1,...rows.map(x=>Math.abs(x.value)));
 $('picture').innerHTML=svg(rows.map((x,i)=>{
  const size=180*Math.abs(x.value)/scale;
  return '<text x="18" y="'+(25+i*66)+'">'+names[i]+'</text><text x="415" text-anchor="end" y="'+(25+i*66)+'">'+money(x.value)+'</text><rect x="'+(x.value<0?220-size:220)+'" y="'+(34+i*66)+'" width="'+size+'" height="17" fill="'+(x.value<0?'#c0392b':'#007c83')+'"/>';
 }).join('')+'<path d="M220 30V190" stroke="#102f40"/><text x="30" y="218">Cost</text><text x="211" y="218">0</text><text x="350" y="218">Saving</text>','Five year benefit, exact values below',235);
 $('summary').innerHTML=pair('Continuous',money(a.value))+pair('Selected',money(b.value))+pair('Selected under uncertainty',range.map(x=>money(x.value)).join(' to '));
 verdict(!allowed?'Monitoring exceeds budget':win.length>1?'Tie at model precision':!stable?'Choice depends on flow':close?'Difference below INR 1':win[0]+' costs least',!allowed?'Direct repair is the baseline. Its own affordability is untested.':('At the central flow, lowest cost: '+win.join(' and ')+'. '+(!stable?'Check the flow independently before committing funds.':'Check actual response and service before acting.')),allowed&&stable&&!close&&win.length===1?'clear':'');
 if(range[0].value<0&&range[1].value>0&&allowed){
   const p=document.createElement('p');
   p.textContent='Compared with direct repair, the selected schedule could cost '+money(-range[0].value)+' more or save '+money(range[1].value)+' over five years.';
   $('decision').append(p);
 }
 $('decision').innerHTML+=pair('Upfront cost',money(v.capital+v.install))+pair('Selected break even',Number.isFinite(b.threshold)?fmt(b.threshold)+' h gained':'No positive return')+pair('Effective gain',fmt(Math.max(0,v.gain-v.lag))+' h')+pair('Annual water saved',vol(b.water*1000))+pair('Net electricity saved',fmt(b.energy,3)+' kWh/yr')+pair('Operational CO₂ avoided',fmt(b.carbon,3)+' kg/yr');
 $('practice').innerHTML='<h2>Test the decision</h2><p>Try a two hour delay or 0.05 W of standby power. Watch the preferred repair and the sign of the energy saving.</p><p>Costs assume equal service. Confirm essential supply first. A duty cycle cannot establish detection reliability.</p><a href="#engineering">Explore service disruptions</a>';
 // Conditional on equal service. Each value is affine in overflow at fixed settings.
 const candidates=allowed?rows:rows.slice(0,1);
 const frontier=candidates.filter(r=>!candidates.some(o=>
   o.water>=r.water&&o.value>=r.value&&(o.water>r.water||o.value>r.value)));
 const ends=[low,high].map(q=>[0,estimate(v,1,0,q).value,selected(q).value].slice(0,candidates.length));
 // The maximum regret of any fixed option occurs at an endpoint.
 const ceiling=Math.min(...candidates.map((_,i)=>Math.max(...ends.map(y=>Math.max(...y)-y[i]))));
 const hours=Array.from({length:49},(_,i)=>{
   const h=v.lag+(48-v.lag)*i/48;
   return [h,selected(v.flow,h).value*factor('c')];
 });
 const sweep=Array.from({length:31},(_,i)=>{const q=low+(high-low)*i/30;return [q*factor('q'),selected(q).value*factor('c')]});
 const limits=[['Option','Low flow','High flow'],...candidates.map((r,i)=>[names[i],money(ends[0][i]),money(ends[1][i])])];
 $('chart').innerHTML='<h2>Water and cost trade-offs</h2><p>At the central flow, these options are not outperformed on both water saved and five year benefit.</p>'+
   '<strong id="frontier">'+frontier.map(r=>names[rows.indexOf(r)]).join(', ')+'</strong>'+
   '<p>Equal service assumed. The upfront limit applies to added monitoring costs. Direct repair is the reference. Energy and access require separate review.</p>'+
   (allowed?'<h3>Does flow change the decision?</h3><p>Five year benefit vs direct repair. Simulated overflow spans '+fmt(low*factor('q'),5)+' to '+fmt(high*factor('q'),5)+' '+suffix('q')+'. Zero means equal cost.</p>'+
   table(limits)+(high>low?'<p>Selected benefit ('+suffix('c')+') by overflow ('+suffix('q')+')</p>'+plot(sweep,'Selected benefit in '+suffix('c')+' by flow in '+suffix('q')):'<p>Only one flow rate specified.</p>')+
   '<p>Flow information alone can improve expected financial value by at most <b id="ceiling">'+money(ceiling)+'</b> before testing costs. This conservative bound uses the smallest worst case regret across options. It is not an expected saving.</p>'+
   (ceiling>eps?'<p>Check independent overflow duration and volume first. Without probabilities and a test quote, refer any spending decision for review.</p>':'<p>No further flow test is justified for cost ranking alone.</p>')+
   (v.lag<48?'<h3>Response sensitivity</h3>Selected benefit ('+suffix('c')+') by continuous response gain (h). Starts at the extra delay.'+plot(hours,'Response gain in hours and five year benefit'):'<p>Only a 48 hour response gain is in range.</p>'):'<p>Both monitoring options exceed the upfront limit. The table below retains their estimates for audit only.</p>');
 report=[['Option','Water saved L/yr','Monitor kWh/yr','Saved kWh/yr','Avoided CO2 kg/yr','Five year partial CO2e kg','Benefit '+suffix('c')],...rows.map((x,i)=>[(i+1)+' '+names[i],x.water*1000,x.load,x.energy,x.carbon,x.total,x.value*factor('c')])];
 $('analysis').innerHTML='<h2>Comparison with direct repair</h2>'+table(report.map(row=>row.map(x=>typeof x==='number'?fmt(x,3):x)))+'<p>Negative values mean an increase in burden or cost. Five year partial emissions deduct the entered embodied emissions for each purchase. Zero by default means uncounted. Travel and disposal are excluded.</p>';
 report.push([],['Conditional frontier',frontier.map(r=>names[rows.indexOf(r)]).join(' / ')],['Flow information upper bound INR',ceiling],['Flow endpoints L/h',low,high],...candidates.map((r,i)=>[names[i]+' endpoints INR',ends[0][i],ends[1][i]]));
 $('methods').innerHTML='<h2>Reproduce the result</h2><p>Annual m³ saved = incidents × L/h × max(0, gain − extra delay) / 1000. Electricity saved = avoided pumping − 8.76 × average device watts − communications. Break even uses effective hours gained after delay. Five year benefit discounts yearly net water and power savings less maintenance, then deducts installation and equipment at purchase and replacement. No salvage credit. The initial budget applies to installation and equipment only.</p><p>Inputs use INR, litres and hours internally. USD uses 92.31 INR on 18 December 2026. Screen rounding does not change the model. Source: <a href="https://fred.stlouisfed.org/series/DEXINUS">DEXINUS</a>. Default grid factor 0.727 kg CO₂/kWh. Pump intensity rounded from the A32 fixture. Extreme flows and perfect response are hypothetical. Financial and carbon results exclude unpriced service failures.</p><a href="proposal.pdf">Sources and validation plan</a> · <a href="evidence.zip">Python reference and data</a>';
}
function download(name,body,type){
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([body],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);
}
$('inputs').onsubmit=e=>e.preventDefault();
$('reset').onclick=()=>reset();
$('example').onchange=()=>reset();
$('hour').oninput=update;
$('motion').onclick=()=>{
 const on=document.body.classList.toggle('moving');
 $('motion').textContent=on?'Pause motion':'Enable flow motion';
};
if(matchMedia('(prefers-reduced-motion: reduce)').matches){$('motion').disabled=true;$('motion').textContent='Reduced motion'}
for(const id of ['currency','unit','rate'])$(id).onchange=()=>{inputs(true);update()};
$('json').onclick=()=>download('WaterSense-'+mode+'.json',JSON.stringify({schema:3,mode,revision,units:'L,L/h,INR',source:'simulation',cases:caseValues(),origins},null,2),'application/json');
$('csv').onclick=()=>{
 const rows=[['Synthetic scenario',mode],['Model','A44 trial'],['Session revision',revision],['Source',origins[mode]],['Context',$('handoff').innerText],['Selected hour',mode==='engineering'?$('hour').value:'n/a'],['Currency', $('currency').value],['Conclusion',$('decision').querySelector('h2').textContent],['Input','Canonical value'],...defs().map(([k,label,d,,,u])=>[label+({q:' L/h',v:' L',c:' INR'}[u]||''),Array.isArray(d)?d[values[k]]:values[k]]),[],...report];
 download('WaterSense-'+mode+'.csv',rows.map(row=>row.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')).join('\r\n'),'text/csv');
};
$('print').onclick=()=>{for(const el of document.querySelectorAll('details'))el.open=true;window.print()};
$('upload').onchange=async e=>{
 const f=e.target.files[0];if(!f)return;
 try{
  if(f.size>20000)throw Error();
  const x=JSON.parse(await f.text());
  if(!modes.includes(x.mode)||![1,2,3].includes(x.schema))throw Error();
  const cases=x.schema===1?{[x.mode]:x.values}:x.cases;
  if(x.schema>=2&&(x.units!=='L,L/h,INR'||x.source!=='simulation'))throw Error();
  if(x.schema<3&&cases?.research){
    for(const [key,,d] of reviewFields)cases.research[key]=Array.isArray(d)?0:d;
  }
  if(!cases?.[x.mode]||Object.keys(cases).some(k=>!modes.includes(k)))throw Error();
  for(const [name,v] of Object.entries(cases)){
    if(!v||Array.isArray(v)||checkCase(name,v))throw Error();
  }
  if(!confirm('Replace the current session with this simulation?'))return;
  for(const k of modes){
    delete saved[k];delete origins[k];
    if(cases[k]){
      origins[k]=k==='research'&&cases.engineering&&x.schema>=2&&x.origins?.research==='Pump estimate from daily model'?'Pump estimate from daily model':'Imported simulation';
      saved[k]=[cases[k],Object.keys(examples[k])[0]];
    }
  }
  history.replaceState(null,'','#'+x.mode);loadMode(cases[x.mode]);
 }catch{$('status').textContent='Import rejected. Use an unmodified WaterSense JSON export.'}
 e.target.value='';
};
const saved={};
function caseValues(){
 return {...Object.fromEntries(Object.entries(saved).map(([k,v])=>[k,v[0]])),[mode]:values};
}
function checkCase(name,v){
 const before=mode;
 try{
   mode=name;
   return Object.keys(v).length!==defs().length||validate(v);
 }finally{mode=before}
}
function caseContext(){
 const all=caseValues(),g=all.guided,e=all.engineering;
 const panel=$('handoff');
 const line=text=>{const p=document.createElement('p');p.textContent=text;panel.append(p)};
 let stop='';
 for(const [name,v] of Object.entries(all)){
   if(checkCase(name,v)){
     stop='Correct the incomplete '+name+' inputs before comparison.';
     $('json').disabled=true;
   }
 }
 if(!stop&&g){
   if(g.service!==0)stop='Essential supply is uncertain or at risk. Review the investigation with the site engineer.';
   if(mode!=='guided'){
     const {lo,hi}=bounds(g);
     line(g.stage<2?'One hour balance incomplete.':'One hour gap ('+origins.guided+'): '+vol(lo)+' to '+vol(hi)+'. This is not an overflow rate.');
   }
 }
 if(!stop&&e&&mode!=='engineering'){
   const rows=simulate(e);
   if(!ledgerOK(rows,e)||rows.some(r=>r.critical>1e-7||r.end<e.reserve||r.level<e.reserve))
     stop='The daily simulation fails the service, reserve or balance check. Review the building inputs.';
   else line('The daily simulation meets the entered essential demand and hourly reserve targets.');
 }
 if(stop)line(stop);
 if(mode==='research'&&e&&!stop){
   const k=pumpModel(e).intensity;
   if(e.q>0&&e.duration>0&&k>=0&&k<=10){
     line((origins.research==='Pump estimate from daily model'?'Linked to daily supply. Edit pump intensity to unlink. ':'')+'Daily pump estimate '+fmt(k,5)+' kWh/m³. Apply only if the same supply and pump serve the overflow.');
     const transfer=document.createElement('button');
     transfer.textContent='Use this pump estimate';
     transfer.onclick=()=>{
       values.intensity=k;
       origins.research='Pump estimate from daily model';
       inputs(true);update();
       $('status').textContent='Pump estimate applied. Other assumptions unchanged.';
       $('jumpDecision').focus();
     };
     panel.append(transfer);
   }
 }
 if(mode==='research')line('Hypothetical comparison only. Equal service is assumed. Confirm the cause, recurrence and response time separately. No readings were converted to annual losses.');
 else if(mode==='engineering')line('Check essential supply and tank reserve before comparing costs. The daily profile is a separate assumption.');
 else line('Use one hour of readings from the same tank. Check essential supply first.');
 const link=document.createElement('a');
 link.href=mode==='guided'?'#engineering':mode==='engineering'?'#research':'#engineering';
 link.textContent=mode==='engineering'?'Compare monitoring costs →':'Check daily supply →';
 panel.append(link);
 return stop;
}

// The workbench is a view over the existing model. No external database is loaded.
$('tree').open=!matchMedia('(max-width:760px)').matches;
$('toEditor').onclick=()=>{
 const active=$('views').querySelector('[aria-pressed=true]');
 active.focus();active.scrollIntoView({block:'start'});
};
const network=$('network');
const processNames=['Inlet','Tank','Residents','Losses'];
for(const name of processNames){
 const node=document.createElement('button');
 node.type='button';
 node.append(document.createTextNode(name),document.createElement('b'));
 node.onclick=()=>{ $('part').value=name;$('part').onchange();highlightProcess() };
 network.append(node);
}
function highlightProcess(){
 for(const [i,node] of [...network.children].entries())
   node.setAttribute('aria-pressed',String(processNames[i]===$('part').value));
}
$('part').addEventListener('change',highlightProcess);

const viewButtons=[...document.querySelectorAll('#views button')];
$('results').append($('analysis'));
$('docs').append($('methods'));
function showView(id){

 for(const btn of viewButtons){
   const selected=btn.dataset.page===id;
   btn.setAttribute('aria-pressed',String(selected));
   btn.setAttribute('aria-controls',btn.dataset.page);
   $(btn.dataset.page).hidden=!selected;
 }
 $('chart').hidden=id!=='diagram';
}
for(const btn of viewButtons)btn.onclick=()=>showView(btn.dataset.page);
function explorer(){
 const tree=$('branches');
 if(tree.dataset.for===mode)return;
 tree.dataset.for=mode;
 tree.replaceChildren();
 for(const [hash,title] of [['guided','01   Water balance'],['engineering','02   Supply system'],['research','03   Interventions']]){
   const link=document.createElement('a');
   link.href='#'+hash;link.textContent=title;
   if(hash===mode)link.onclick=e=>{e.preventDefault();showView('diagram');$('toEditor').click()};
   if(mode===hash)link.setAttribute('aria-current','page');
   tree.append(link);
   if(mode!==hash)continue;
   Object.keys(groups[hash]).forEach((name,i)=>{
     const item=document.createElement('button');
     item.textContent=name;
     item.onclick=()=>{
       const panel=$('inputs').children[i];panel.open=true;
       panel.querySelector('summary').focus();panel.scrollIntoView({block:'center'});
     };
     tree.append(item);
   });
 }
}
function refreshEditor(){
 explorer();
 network.hidden=true;
 const v=values, inv=$('inventory'), impact=$('impact');
 if(!report.length||$('csv').disabled){
   inv.textContent=impact.textContent='Results unavailable. Review inputs and service constraints.';
   if(!$('analysis').textContent)$('analysis').textContent=inv.textContent;
   if(!$('methods').textContent)$('methods').textContent=inv.textContent;
   return;
 }
 const heading='<small>Simulation · '+revision+'</small>';
 const grid=(title,rows)=>heading+'<h2>'+title+'</h2>'+table(rows);
 if(mode==='guided'){
   const {lo,hi}=bounds(v);
   inv.innerHTML=grid('Tank inventory · one hour',[['Exchange','Volume'],['Inlet',vol(v.inlet)],['Storage change',v.stage?vol(v.change):'Unknown'],['Resident use',v.stage>=2?vol(v.used):'Unknown']])+
     '<p>Absolute error per reading is '+vol(v.error)+'.</p>';
   impact.innerHTML=heading+'<h2>Water discrepancy</h2><p>'+(v.stage>=2?'Possible gap from '+vol(lo)+' to '+vol(hi)+'.':'Check storage and actual use before estimating a gap.')+'</p><p>One hour cannot establish annual water savings or emissions. Confirm the cause and duration separately.</p><a href="#engineering">Review daily supply →</a>';
 }else if(mode==='engineering'){
   const records=report.slice(1);
   const row=records[Number($('hour').value)-1];
   network.hidden=false;
   const readings=[row[2],row[6],row[3],row[4]+row[5]];
   for(const [i,node] of [...network.children].entries())
     node.querySelector('b').textContent=vol(readings[i]);
   highlightProcess();
   const total=i=>records.reduce((a,row)=>a+row[i],0);
   const start=records[0][1],end=records[23][6];
   inv.innerHTML=grid('Daily water inventory',[['Exchange','Volume'],['Opening stock',vol(start)],['Supply',vol(total(2))],['Delivered',vol(total(3))],['Leakage',vol(total(4))],['Overflow',vol(total(5))],['Closing stock',vol(end)]])+
   pair('Balance residual',vol(start+total(2)-total(3)-total(4)-total(5)-end))+'<p>Open Results for individual hours.</p>';
   const losses=total(4)+total(5);
   impact.innerHTML=grid('Daily consequences',[['Indicator','Amount'],['Physical losses',vol(losses)],['Unmet demand',vol(total(7))],['Essential deficit',vol(total(8))],['Pumping electricity',fmt(total(2)/1000*pumpModel(v).intensity,4)+' kWh']])+
     '<p>Electricity uses the assumed pump operating point. No grid factor is assigned to this day.</p><a href="#research">Compare interventions →</a>';
 }else{
   const options=[['Continuous',estimate(v,1,0)],['Selected',estimate(v,v.duty/100,v.lag)]];
   const matrix=(name,unit,fields)=>grid(name,[['Indicator',...options.map(([label])=>label)],...fields.map(([label,f])=>[label,...options.map(([,r])=>fmt(f(r),4))])])+'<p>'+unit+'</p>';
   inv.innerHTML=matrix('Annual inventory','Changes relative to direct repair at central flow. Positive saved quantities indicate reductions.',[
    ['Water saved (m³)',r=>r.water],['Pumping avoided (kWh)',r=>r.water*v.intensity],['Monitor load (kWh)',r=>r.load],['Net saved (kWh)',r=>r.energy]]);
   impact.innerHTML=matrix('Climate contributions','Five years relative to direct repair. Positive values are avoided burdens. Negative values are additional burdens.',[
    ['Pumping (kg CO₂)',r=>5*r.water*v.intensity*v.grid],['Monitoring (kg CO₂)',r=>-5*r.load*v.grid],['Equipment (kg CO₂e)',()=>-Math.ceil(5/v.life)*v.co2],['Partial net (kg CO₂e)',r=>r.total]])+
    '<p>'+(!v.co2?'Equipment emissions are unquantified. Zero is a placeholder. ':'')+'Transport and disposal are excluded. This is a partial calculation. See Model for budget and uncertainty.</p>';
 }
}
window.onhashchange=()=>{if(location.hash==='#workspace')return;saved[mode]=[values,scenario];const state=saved[location.hash.slice(1)];loadMode(state?.[0]);if(state){$('example').value=scenario=state[1];$('status').textContent='Restored session'}};
loadMode();

// Keep the active mode hash when jumping past the diagrams.
$('error').insertAdjacentHTML('afterend',button('jumpDecision','Review decision ↓'));
$('jumpDecision').onclick=()=>{
 const target=$('decision').querySelector('h2')||$('error');
 target.tabIndex=-1;
 target.focus();
 target.scrollIntoView({block:'center'});
};

function ledgerOK(rows,v){
 const near=(a,b)=>Math.abs(a-b)<=1e-7;
 return rows.length===24 && rows.every((r,i)=>{
   const demand=v.people*v.homes*v.daily/24*([7,8,18,19].includes(i)?v.peak:(24-4*v.peak)/20);
   return r.t===i+1 && [r.inlet,r.end,r.used,r.unmet,r.lost,r.overflow,r.level].every(n=>Number.isFinite(n)&&n>=0)
     && r.end<=v.capacity+1e-7 && near(r.level,i?rows[i-1].end:v.initial)
     && near(r.used+r.unmet,demand) && near(r.level+r.inlet,r.end+r.used+r.lost+r.overflow);
 });
}
function inspectHour(r,v){
 $('inspector').hidden=false;
 const notes=[
   'Started at '+vol(r.level)+', ended at '+vol(r.end)+' of '+vol(v.capacity)+'.',
   vol(r.inlet)+' supplied. Pressure is not verified.',
   vol(r.used)+' delivered. Unmet demand was '+vol(r.unmet)+'.',
   'Simulated leak '+vol(r.lost)+', spill '+vol(r.overflow)+'. A meter gap alone cannot identify the cause.'
 ];
 const render=()=>{$('reading').textContent='Simulation · Hour '+r.t+' · '+notes[$('part').selectedIndex]};
 $('part').onchange=render;
 render();
}

function pumpModel(v){
 const d=v.diam/1000,u=v.q/3.6e6/(Math.PI*d*d/4),re=u*d/1e-6;
 const f=!re?0:re<2300?64/re:.25/Math.log10(v.rough/1000/(3.7*d)+5.74/re**.9)**2;
 const head=v.lift+v.pressure/9.81+f*v.pipe/d*u*u/19.62;
 const k=v.source?0:9.81*head/(3600*v.eff/100);
 return {head,re,u,f,intensity:k};
}
