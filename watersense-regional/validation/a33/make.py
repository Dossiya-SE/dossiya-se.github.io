from pathlib import Path
import random,csv,xlsxwriter,openpyxl,collections
s=Path('conditions.tsv').read_text()
tests=[l.split('\t') for l in s.splitlines() if l.startswith('T') and l[1:3].isdigit()]
gates=[l.split('\t') for l in s.splitlines() if l.startswith('G') and l[1].isdigit()]
assert len(tests)==12 and len(gates)==10
rng=random.Random(332026)
w=xlsxwriter.Workbook('A33_Pilot.xlsx')
hd=w.add_format(dict(bold=True,bg_color='#153748',font_color='white',valign='vcenter'))
edit=w.add_format(dict(font_color='#1659A2',bg_color='#EDF6FA'))
def sheet(name,cols,rows,first=99):
 t=w.add_worksheet(name);t.freeze_panes(1,1);t.hide_gridlines(2);t.set_row(0,30);t.write_row(0,0,cols,hd)
 for i,col in enumerate(cols):t.set_column(i,i,min(70,max(16,len(col)+4,*[len(str(r[i]))+3 for r in rows if len(r)>i])))
 for j,row in enumerate(rows,1):
  for i in range(len(cols)):t.write(j,i,row[i] if i<len(row) else '',edit if i>=first else None)
 t.autofilter(0,0,len(rows),len(cols)-1);return t
sheet('Read first',['Topic','Instruction'],[['Status','Draft v1.1 • No observations or approvals recorded'],['Blue cells','Enter documented values. Preserve the original schedule.'],['Feasibility','Five planned days. Independently reset each run.'],['Paired','Separate optional pilot. Hide allocation and truth from operators.'],['Records','Store raw streams separately. Join using run ID.'],['Economics','Synthetic A32 inputs only. See protocol addendum.']])
rows=[];pairs=[]
orders={t[0]:rng.sample([0,0,1,1,i%2],5) for i,t in enumerate(tests)}
for d in range(5):
 for j,(k,a,b) in enumerate(rng.sample(tests,12)):
  rows.append([f'F{len(rows)+1:03}',d+1,j+1,k,a,b,'Planned'])
 for j,(k,a,b) in enumerate(rng.sample(tests[:7],7)):
  for n,m in enumerate(['C1','C2'][::1-2*orders[k][d]]):
   pairs.append([f'P{d+1}-{k}-{m}',d+1,j+1,f'{d+1}-{k}',k,n+1,m,'Planned'])
sheet('Feasibility','Run Day Order Test Condition Challenge Status Operator Instrument_set Raw_file Deviations'.split(),rows,6)
sheet('Paired pilot','Run Day Block_order Pair Test Sequence Method Status Operator Raw_file Deviations'.split(),pairs,7)
sheet('Gates',['Gate','Requirement','Evidence','Status','Owner','Evidence file','Review date'],[r+['Open'] for r in gates],3)
sheet('Instruments','Channel ID Serial Range Unit Resolution Standard_uncertainty Certificate Calibration_date Due_date Clock_offset_s Zero_check Reviewer'.split(),[[v] for v in ['Inlet','Outlet','Level','Upstream pressure','Downstream pressure','Reference mass','Temperature','Pump power','Monitor power','Clock','Valve state']],1)
sheet('Results','Run Start_UTC Correct_ID_s Censored Loss_L Unmet_L Restore_s Meter_kWh Monitor_kWh Diagnosis Zone Measurements Expense_INR Notes'.split(),[[r[0]] for r in rows+pairs],1)
sheet('Adaptive replay','Source_run Fixed_count Adaptive_count Fixed_alarm Adaptive_alarm Fixed_zone Adaptive_zone Fixed_seconds Adaptive_seconds Notes'.split(),[[r[0]] for r in rows],1)
t=sheet('A32 economics',['Parameter','Value','Units'],[['Added capital',500,'INR'],['Extra upkeep',100,'INR/year'],['Monitor',0.5,'W'],['Electricity',8,'INR/kWh'],['Water',30,'INR/m³'],['Pumping',.07442535686403494,'kWh/m³'],['Overflow',60,'L/h'],['Discount',.08,'fraction'],['Horizon',5,'years'],['Events',10,'per year'],['Annuity factor','','years'],['Added present cost','','INR'],['Avoided cost','','INR/hour'],['Break-even reduction','','hours/event']])
for i in range(1,11):t.write(i,1,[500,100,.5,8,30,.07442535686403494,60,.08,5,10][i-1],edit)
for j,(formula,v) in enumerate([('=IF(B9=0,B10,(1-(1+B9)^(-B10))/B9)',3.992710037078),('=B2+B12*(B3+B4*8.76*B5)',1039.175563407025),('=B8/1000*(B6+B5*B7)',1.8357241712947368),('=IF(B14*B11*B12>0,B13/(B14*B11*B12),"Undefined")',14.17795937719)],11):t.write_formula(j,1,formula,w.add_format({'num_format':'0.0000','bold':True}),v)
w.close()
b=openpyxl.load_workbook('A33_Pilot.xlsx',data_only=True)
assert len(rows)==60 and len(pairs)==70 and all(v==5 for v in collections.Counter(r[3] for r in rows).values())
assert len({r[0] for r in rows+pairs})==130 and all({p[6] for p in pairs if p[3]==k}=={'C1','C2'} for k in set(p[3] for p in pairs))
assert abs(b['A32 economics']['B15'].value-1039.175563407025/(3.992710037078*1.8357241712947368*10))<1e-8
for name,headers in [('raw','run_id timestamp_utc channel_id value unit quality_flag calibration_id clock_offset_ms'),('truth','run_id assessor_id onset_utc fault_class location reference_mass_kg density_kg_m3 reference_volume_L uncertainty_L evidence_file'),('calibration','channel_id timestamp_utc reference_id applied_value indicated_value unit uncertainty method certificate reviewer')]:
 with open(name+'.csv','w') as f:csv.writer(f).writerow(headers.split())
print('verified')
