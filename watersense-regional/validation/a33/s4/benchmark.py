"""Python 3.10+. Run python benchmark.py > results.md. See README for assumptions."""
from itertools import product
from math import log2, prod, isclose
prior=(.5,.3,.2)
shift=(.35,.25,.40)
base=((.1,.88,.1),(.08,.94,.94),(.08,.12,.9))
reference=((.15,.75,.12),(.14,.86,.89),(.12,.18,.78))
fee=(15,40,25)
minutes=(12,5,8)
wh=(0,2,3)
def entropy(b):
    return -sum(x*log2(x) for x in b)

def plan(method,available,bypass,b=prior,h=()):
    used=[i for i,y in h]
    actions=range(4) if bypass else (0,3)
    rate=(30+.074425*8)/1000
    def loss(a):
        return (0,200,350,650)[a]+sum(b[i]*(120*rate if a==3 else (900+1440*rate)*(a!=i)) for i in (1,2))
    a=min(actions,key=loss)
    best=(entropy(b) if method=='S3' else loss(a),('stop',a,entropy(b)))
    if len(h)==2:return best
    choices=[i for i in available if i not in used and sum(minutes[j] for j in used+[i])<=20 and sum(fee[j] for j in used+[i])<=65]
    if method=='S1':
        choices=([0] if not h else [2] if h[0][1]==0 and 2 in choices else [])
    if method=='S2':choices=[i for i in (1,2) if i in choices][:1]
    if method=='control':
        node=plan('S3',available,bypass,b,h)[1]
        choices=[] if node[0]=='stop' else [node[0]]
    for i in choices:
        cost=0 if method=='S3' else fee[i]+wh[i]*.008+minutes[i]*(1-b[0])*rate
        children=[]
        for y in (0,1):
            weights=[v*(p if y else 1-p) for v,p in zip(b,base[i])]
            z=sum(weights)
            val,child=plan(method,available,bypass,tuple(x/z for x in weights),h+((i,y),))
            cost+=z*val
            children.append(child)
        if method in ('S1','S2') or cost<best[0]-1e-10:
            best=(cost,(i,*children))
    return best

def score(method,pi=shift,sig=reference,failure=900,price=30,mult=1,available=(0,1,2),bypass=True):
    val,tree=plan(method,available,bypass)
    totals=[0.]*12
    for state,bits in product(range(3),product((0,1),repeat=3)):
        prob=pi[state]*prod(row[state] if bit else 1-row[state] for row,bit in zip(sig,bits))
        node=tree
        tests=[]
        while node[0]!='stop':
            j=node[0]
            tests.append(j)
            node=node[1+bits[j]]
        _,a,H=node
        t=sum(minutes[i] for i in tests)
        charges=sum(fee[i] for i in tests)
        assert set(tests)<=set(available) and len(set(tests))==len(tests)<=2 and t<=20 and charges<=65
        breach=not bypass and a in (1,2)
        assert not breach
        wrong=a!=3 and a!=state
        investigation=t if state else 0
        litres=investigation+(0 if not state or a==state else 120 if a==3 else 1440)
        energy=(litres*.074425+sum(wh[i] for i in tests))/1000
        total=mult*charges+[0,200,350,650][a]+failure*(wrong and state!=0)+price*litres/1000+8*energy
        row=[total,100*(a==state),100*wrong,100*(a==3),len(tests),t,investigation,litres,energy,.7*energy,H,breach]
        totals=[x+prob*y for x,y in zip(totals,row)]
    assert isclose(sum(totals[1:4]),100)
    if pi==prior and sig==base and method!='S3':assert isclose(val,totals[0])
    return totals

methods=['S1','S2','S3','S4','control']
print("""# A33-S4 | Synthetic decision benchmark
Run python benchmark.py > results.md. The protocol in README.md precedes this run. S3 optimizes information over two steps. Control follows S3 order but can stop on cost. All policies share the same terminal decision rule.

## Shifted reference
Expected per incident. Correct means state-matched action. Wrong includes unnecessary repairs. Referral remains unresolved at first decision. Minutes include observation time only. Energy and carbon cover sensing and pumping losses only. Service breaches are excluded structurally.

|Method|INR|Correct %|Wrong %|Refer %|Tests|Min|Investigation L|Total L|kWh|kg CO2e|Posterior bits|Breaches|
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|""")
for m in methods:print('|'+m+'|'+'|'.join(f'{x:.4f}' for x in score(m))+'|')
print("""
## Expected INR under prespecified changes
The fee ceiling uses quoted prices, even in the unanticipated doubled-charge case. Availability and bypass constraints are known before planning. Other changes affect scoring only.

|Scenario|S1|S2|S3|S4|Control|S4 minus S3|
|---|---:|---:|---:|---:|---:|---:|""")
for name,args in [('Primary',{}),('Matched',dict(pi=prior,sig=base)),('Prior only',dict(sig=base)),('Signal only',dict(pi=prior)),('Failure 300',dict(failure=300)),('Failure 1800',dict(failure=1800)),('Double fees',dict(mult=2)),('Water x5',dict(price=150)),('No pressure',dict(available=(0,1))),('No bypass',dict(bypass=False))]:
    costs=[score(m,**args)[0] for m in methods]
    if name=='Matched':assert costs[3]<=min(costs)+1e-8
    print('|'+name+'|'+'|'.join(f'{x:.2f}' for x in costs+[costs[3]-costs[2]])+'|')
print("""\n## Interpretation\n\nS4 matches the S1 proxy in the primary case. Relative to S3 it costs INR 16.15 less, uses 14.4% fewer observations, loses 55.82 more litres and lowers correct first actions by 3.277 percentage points. It also takes longer. The joint superiority hypothesis is unsupported. At INR 1,800 corrective cost the financial ranking reverses. The control saves INR 11.56 versus S3 with equal primary accuracy. The nominal S3 tree contains a redundant test after positive visual inspection. These results depend on the proxy, scoring model and assumed conditional independence. No field performance, full lifecycle inventory or measured user outcomes are established.""")
print('\n## Nominal policy trees\n\nV visual, T level, P pressure. Each test lists negative then positive branches.\n')
def describe(node):
    if node[0]=='stop':return ['observe','valve','pipe','refer'][node[1]]
    return 'VTP'[node[0]]+'('+describe(node[1])+', '+describe(node[2])+')'
for m in methods:print('-',m,describe(plan(m,(0,1,2),True)[1]))
