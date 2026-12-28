'use strict';
// A32 duty_cycle_sensitivity.py. Conversion to USD occurs after discounting.
const byId = id => document.getElementById(id);
const fields = [
  ['flow','Overflow','L/h',45,75,1,60],
  ['gain','Continuous response gain','h',0,24,.5,15],
  ['duty','Selected active time','%',1,100,1,10],
  ['lag','Extra response delay','h',0,15,.1,0],
  ['standby','Idle power','W',0,.5,.01,0]
];
const speed = .1/3600/(Math.PI*.02**2/4);
const friction = 64/(speed*.02/1e-6);
const pump = 9.81*(15+friction*30/.02*speed**2/19.62)/(3600*.55);
const annuity = (1-1.08**-5)/.08;
function calculate(flow,gain,duty,lag,idle) {
  const hours=Math.max(0,gain-lag);
  const water=10*flow*hours/1000;
  const monitor=8.76*(.5*duty+idle*(1-duty));
  const energy=water*pump-monitor;
  const benefit=(annuity*(30*water+8*energy-100)-500)/92.31;
  const threshold=(500/annuity+100+8*monitor)/(.01*flow*(30+8*pump));
  return [hours,water,monitor,energy,.727*energy,benefit,threshold];
}
const metrics=['Hours gained per incident','Water saved (m³/yr)','Sensor use (kWh/yr)','Net energy saved (kWh/yr)','CO₂ avoided (kg/yr)','Five year benefit (USD)','Break even gain (h)'];
for(const [id,name,unit,min,max,step,value] of fields){
  byId('controls').insertAdjacentHTML('beforeend','<label for="'+id+'">'+name+'<output id="'+id+'Value" for="'+id+'"></output></label><input type="range" id="'+id+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+value+'">');
}
let csv;
function render(){
  const inputs=fields.map(([id,,unit])=>{
    const n=byId(id).valueAsNumber;
    byId(id+'Value').textContent=n+' '+unit;
    return n;
  });
  const [flow,gain,duty,lag,idle]=inputs;
  const a=calculate(flow,gain,1,0,0), b=calculate(flow,gain,duty/100,lag,idle);
  const names=['Direct repair','Continuous sensing','Selected schedule'];
  const values=[0,a[5],b[5]].map(x=>Math.round(x*100));
  const best=Math.max(...values);
  const winners=names.filter((_,i)=>values[i]===best);
  byId('winner').textContent=winners.length>1?'Tie to nearest cent: '+winners.join(' / '):winners[0];
  const range=[45,75].map(q=>calculate(q,gain,duty/100,lag,idle)[5]);
  byId('why').textContent=(range[0]<=0 && range[1]>=0?'At 45 to 75 L/h, the selected schedule could gain or lose money. ':'Across 45 to 75 L/h, the selected schedule '+(range[0]>0?'saves money. ':'costs more. '))+'Its five year value versus direct repair ranges from '+range[0].toFixed(2)+' to '+range[1].toFixed(2)+' USD.'+(lag>gain?' The selected gain is capped at zero.':'');
  byId('rows').innerHTML=metrics.map((m,i)=>'<tr><th scope="row">'+m+'</th><td>'+a[i].toFixed(2)+'</td><td>'+b[i].toFixed(2)+'</td></tr>').join('');
  csv=[['WaterSense ONE synthetic scenario','Value'],...fields.map(([,name,unit],i)=>[name+' ('+unit+')',inputs[i]]),['INR per USD',92.31],['Incidents per year',10],['Metric','Continuous','Selected'],...metrics.map((m,i)=>[m,a[i],b[i]])].map(r=>r.join(',')).join('\r\n');
}
byId('controls').addEventListener('input',render);
for(const [preset,changes] of Object.entries({reset:{},slow:{lag:2},idle:{standby:.05}})){
  byId(preset).onclick=()=>{
    for(const [id,,,,,,value] of fields)byId(id).value=changes[id]??value;
    render();
  };
}
byId('download').onclick=()=>{
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}));
  link.download='WaterSense-scenario.csv';link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),1000);
};
render();
