"""Finite synthetic decision tree. Costs in INR. Static faults, independent readings given fault."""
from math import isfinite, isclose
from dataclasses import dataclass

@dataclass(frozen=True)
class Test:
    name: str
    price: float
    delay_loss: float  # noncash impact monetized once
    positive: tuple  # P(positive | state)
    permitted: bool = True

def choose(prior, actions, tests, cash, horizon, service_ok=True):
    """Actions are (name, upfront cash, total losses by state including upfront, permitted)."""
    def valid(xs):
        return all(isfinite(x) and x >= 0 for x in xs)
    if not service_ok:
        return float('inf'), 'refer'
    if not (valid((*prior,cash)) and isclose(sum(prior),1) and
            isinstance(horizon,int) and horizon>=0):
        raise ValueError('Invalid belief or budget')
    for _,cost,loss,_ in actions:
        if len(loss)!=len(prior) or not valid((cost,*loss)):
            raise ValueError('Invalid action')
    for m in tests:
        if (len(m.positive)!=len(prior) or not valid((m.price,m.delay_loss,*m.positive))
                or max(m.positive)>1):
            raise ValueError('Invalid measurement')
    def solve(b,left,budget,h):
        best=min(((sum(p*x for p,x in zip(b,loss)),name)
                  for name,cost,loss,ok in actions if ok and cost<=budget),
                 default=(float('inf'),'refer'))
        if not h or not isfinite(best[0]):
            return best
        for i,m in enumerate(left):
            if not m.permitted or m.price>budget:
                continue
            value=m.price+m.delay_loss
            for yes in (True,False):
                weights=[p*(q if yes else 1-q) for p,q in zip(b,m.positive)]
                prob=sum(weights)
                if prob:
                    posterior=[x/prob for x in weights]
                    value+=prob*solve(posterior,left[:i]+left[i+1:],budget-m.price,h-1)[0]
            if value<best[0]-1e-8:
                best=value,'measure '+m.name
        return best
    return solve(prior,tests,cash,horizon)

if __name__=='__main__':
    # Four equally likely locations. Two binary readings distinguish all four.
    actions=[(str(i),0,tuple(100*(i!=j) for j in range(4)),True) for i in range(4)]
    tests=[Test('floor',4,1,(1,1,0,0)),Test('wing',5,1,(1,0,1,0))]
    def run(b=9,h=2,t=tests,a=actions,ok=True):
        return choose([.25]*4,a,t,b,h,ok)
    # Exhaustive independent cost table for the possible fixed subsets.
    assert run()[0]==min(75,5+50,6+50,5+6)
    assert run(h=1)==(55,'measure floor')
    assert run(b=8)[0]==55
    assert run(b=0)[0]==run(h=0)[0]==75
    assert run(t=[Test('noise',0,0,(.5,)*4)])==(75,'0')
    assert run(a=actions+[('repair',0,(1,)*4,True)])==(1,'repair')
    assert run(ok=False)[1]=='refer'
    assert run(a=[('repair',9,(1,)*4,True)])==(1,'repair')
    assert run(t=[Test('unsafe',0,0,(1,1,0,0),False)])[0]==75
    print('A47 synthetic checks passed')
