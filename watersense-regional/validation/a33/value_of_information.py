"""Run python value_of_information.py > value_of_information.md with Playwright Chromium.
CHROME optionally points to a local Chromium executable. No empirical priors assumed.
"""
import os, math
from pathlib import Path
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.getenv("CHROME"))
    page=b.new_page()
    page.goto(Path(__file__).with_name("WaterSense_Demo.html").as_uri())
    p,k,reference,interval=page.evaluate("""() => [p,pipe(p).k,
        Array.from({length:25},(_,manual)=>{
        const rows=solve({...p,manual}).b;
        return rows[1].cost-rows[2].cost}),
        decide({i:100,u:40,s:0},5)]""")
    b.close()

lo,hi=interval["lo"],interval["hi"]
assert (lo,hi)==(45,75)
A=sum((1+p['rate']/100)**(-t) for t in range(1,p['years']+1))
premium=p['x01']-p['x00']+A*(p['x11']-p['x10']+8.76*p['power']*p['energy'])
unit=A*p['weeks']*(p['water']+k*p['energy'])/1000
def gain(q,h):
    return unit*q*h-premium
for h,v in enumerate(reference):
    assert math.isclose(v,gain(60,h),abs_tol=1e-7)

def value(h,error,prior='uniform',n=6000):
    # Uniform independent additive error. Equal-width bins, one midpoint per rate bin.
    # Range updates accumulate probability-weighted gain for each observation bin.
    step=(hi-lo)/n
    m=round(error/step)
    assert math.isclose(m*step,error)
    rates=[lo+(i+.5)*step for i in range(n)]
    weights=[{'uniform':1,'lower':hi-q,'higher':q-lo}[prior] for q in rates]
    total=math.fsum(weights)
    terms=[w*gain(q,h)/total for q,w in zip(rates,weights)]
    baseline=max(0,math.fsum(terms))
    perfect=sum(max(0,x) for x in terms)-baseline
    if m==0:
        return perfect,perfect
    change=[0.]*(n+2*m+1)
    for i,x in enumerate(terms):
        change[i]+=x/(2*m)
        change[i+2*m]-=x/(2*m)
    joint=post=0.
    for x in change[:-1]:
        joint+=x
        post+=max(0,joint)
    sample=post-baseline
    assert -1e-7<=sample<=perfect+1e-7
    return max(0,sample),perfect

qstar=premium/(unit*15)
exact=unit*15*(qstar-lo)**2/(2*(hi-lo))
assert abs(value(15,0)[0]-exact)<1e-5
assert abs(value(15,5)[0]-(exact-unit*15*25/(6*(hi-lo))))<1e-5
for h in [10,20]:
    assert value(h,5)[0]<1e-7
print(f"""# WaterSense ONE | What is another measurement worth?

A33 computational sensitivity study • Synthetic prices and observations • 25 December 2026

## Decision
After confirmation of overflow, choose immediate assisted control or delayed conventional repair. Compare equal service over five years. The extra test is a separate one-time investigation before choosing either option. Its price is additional to the operating and monitoring expenses in A32.

At 15 hours saved per event the break-even loss rate is {qstar:.3f} L/h. For a known rate of 60 L/h, assistance saves ₹{gain(60,15):.2f}. Across 45–75 L/h that difference ranges from ₹{gain(45,15):.2f} to ₹{gain(75,15):.2f}. Without probabilities this interval alone gives no unique expected value.

## Maximum one-time test price in INR
Each entry is expected reduction in discounted cost before paying for the test. Positive net value requires a lower all-in price. Equality gives zero net benefit. Values rounded to paise. Perfect information reveals only the loss rate.

| Hours saved per event | Initial choice | ±10 L/h | ±5 L/h | ±2 L/h | Perfect |
|---:|---|---:|---:|---:|---:|""")
for h in [10,12,14,15,16,18,20]:
    vals=[value(h,e)[0] for e in [10,5,2,0]]
    print(f"| {h} | {'Assisted' if gain(60,h)>0 else 'Direct'} | "+' | '.join(f'{v:.2f}' for v in vals)+' |')
print("""
## Distribution sensitivity at 15 hours
The initial distribution describes residual uncertainty after existing readings. The main table assumes a uniform rate. The alternatives use triangular densities peaking at the lower or upper endpoint. These are sensitivity assumptions, not fitted probabilities.

| Rate weighting | Initial choice | ±5 L/h test | Perfect |
|---|---|---:|---:|""")
for prior,mean in [('lower',55),('uniform',60),('higher',65)]:
    a,v=value(15,5,prior)
    print(f"| {prior} | {'Assisted' if gain(mean,15)>0 else 'Direct'} | {a:.2f} | {v:.2f} |")
    for e in [0,2,5,10]:
        assert abs(value(15,e,prior)[0]-value(15,e,prior,12000)[0])<.001
v=value(15,5)[0]
print(f"""
Under the uniform assumption, a ±5 L/h test at ₹30 yields ₹{v-30:.2f} expected net value. At ₹60 it yields ₹{v-60:.2f}. Both prices are examples. Include labour, delay, equipment, processing and any added losses once. The A10 observation units have no calibrated INR conversion.

## Method and limits
A32 assumes ten comparable events per year, 8% real discount and fixed tariffs. Hold the pumping intensity at {k:.8f} kWh/m³. One unknown persistent rate q applies across incidents. This marginal calculation holds other conditions fixed and does not rerun site hydraulics at each q. Net savings from assistance are G = {unit:.8f} × q × hours saved − {premium:.6f} INR. The decision maker minimizes expected cost. For a measurement Y, the value is E[max(0,E[G given Y])] − max(0,E[G]). The perfect-information bound replaces the conditional mean by G.

Y equals q plus independent uniform noise over the specified symmetric range. This is an additional direct flow test. It differs from the original ±5 L errors on each of three volume readings. Under the uniform prior and ±5 L/h noise, choose assistance above an observed {qstar:.3f} L/h and direct repair below it. At equality the modeled costs tie. At 10 or 20 hours no measurement of q changes the preferred option anywhere inside the interval.

The script reads WaterSense_Demo.html, checks 25 original delay settings, integrates 6,000 rate bins and checks 12,000-bin convergence at 15 hours. Analytical uniform-prior checks cover perfect and ±5 L/h observations. No measured financial return follows. Obtain independent rate and error distributions, recurrence, action delays and test quotes before applying a price threshold to a building. Preserve safety and essential service constraints regardless of modeled cost.""")
