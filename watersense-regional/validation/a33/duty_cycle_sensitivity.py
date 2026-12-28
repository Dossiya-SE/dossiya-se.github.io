"""A32 extension: illustrative duty-cycle comparison, equal service, no field data.
All costs except cited grid factor are inherited model assumptions.
Temporary sensing is not assumed to achieve equal response in the field.
"""
from math import pi, isclose

N, Q, H = 10, 60.0, 15.0   # incidents/year, L/h overflow, hours saved/incident
WATER, ELECTRIC, CARBON = 30.0, 8.0, 0.727  # INR/m3, INR/kWh, kg CO2/kWh
CAPITAL, UPKEEP, P_ACTIVE = 500.0, 100.0, 0.5  # INR, INR/year, W
A = (1 - 1.08**-5) / 0.08
u = .1 / 3600 / (pi * .02**2 / 4)
Re = u * .02 / 1e-6
f = 64 / Re if Re < 2300 else .3164 / Re**.25
k = 9.81 * (15 + f * 30 / .02 * u*u / 19.62) / (3600 * .55)

def evaluate(q, h, d, idle_w=0., other_kwh=0., capital=CAPITAL, upkeep=UPKEEP):
    assert q >= 0 and h >= 0 and 0 <= d <= 1 and idle_w >= 0 and other_kwh >= 0
    v = N * q * h / 1000
    sensor = 8.76 * (P_ACTIVE*d + idle_w*(1-d)) + other_kwh
    energy = k*v - sensor
    annual_cash = WATER*v + ELECTRIC*energy - upkeep
    return v, sensor, energy, CARBON*energy, A*annual_cash-capital

def break_even_h(q, d):
    return (CAPITAL/A + UPKEEP + ELECTRIC*8.76*P_ACTIVE*d) / (N*q/1000*(WATER+ELECTRIC*k))

def break_even_q(h, d):
    return (CAPITAL/A + UPKEEP + ELECTRIC*8.76*P_ACTIVE*d) / (N*h/1000*(WATER+ELECTRIC*k))

assert isclose(evaluate(Q,H,1)[-1], 60.25, abs_tol=.005)
assert isclose(evaluate(Q,H,.1)[-1], 186.17, abs_tol=.005)
assert isclose(evaluate(Q,H,1)[0], evaluate(Q,H,.1)[0])
assert isclose(evaluate(Q,H,1)[2] - evaluate(Q,H,.1)[2], -3.942)
for d in (1., .25, .1):
    assert abs(evaluate(Q,break_even_h(Q,d),d)[-1]) < 1e-9
    assert abs(evaluate(break_even_q(H,d),H,d)[-1]) < 1e-9

if __name__ == "__main__":
    print("Conditional annual comparator: delayed direct repair. Positive net savings favor assisted repair.")
    print("Duty, water saved m3, monitor kWh, net kWh saved, net kg CO2 saved, five-year net INR")
    for d in (1., .25, .1):
        print(f"{d:.2f}", *(f"{x:.4f}" for x in evaluate(Q,H,d)))
    energy_ideal = k*N*Q*H/1000
    print(f"Energy-neutral average monitoring W: {energy_ideal/8.76:.6f}")
    print(f"Ideal maximum duty: {energy_ideal/(8.76*P_ACTIVE):.6f}")
    delay = ELECTRIC*8.76*P_ACTIVE*(1-.1)/(N*Q/1000*(WATER+ELECTRIC*k))
    assert isclose(evaluate(Q,H-delay,.1)[-1], evaluate(Q,H,1)[-1])
    print(f"Max extra delay vs permanent (hours/incident): {delay:.6f}")
    print("q, five-year INR permanent, five-year INR temporary 10%, minimum h permanent, minimum h temporary")
    for q in (45.,60.,75.):
        print(f"{q:.0f}", f"{evaluate(q,H,1)[-1]:.2f}", f"{evaluate(q,H,.1)[-1]:.2f}", f"{break_even_h(q,1):.4f}", f"{break_even_h(q,.1):.4f}")
    for d in (1.,.1):
        qstar = break_even_q(H,d)
        print(f"Duty {d:.2f}: economic flow threshold {qstar:.6f} L/h, margin at 60 L/h {Q-qstar:.6f} L/h")
    print(f"Maximum incremental capital at 10% duty: INR {evaluate(Q,H,.1)[-1]+CAPITAL:.2f}")
    print(f"Operational CO2 avoided over five years at 10% duty: {CARBON*5*evaluate(Q,H,.1)[2]:.6f} kg")
    print(f"Bench electronics listed price total INR {sum((249,1062,1841,349,1399,139))}")
    print("No measured duty cycle, standby/transport energy, lifecycle inventory, tariff, recurrence, service, price or site validation.")
