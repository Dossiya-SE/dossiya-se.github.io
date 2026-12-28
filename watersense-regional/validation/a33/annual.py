"""Illustrative incremental benefits versus delayed direct repair. Positive means saved."""
from math import pi
u=.1/3600/(pi*.02**2/4)
Re=u*.02/1e-6
f=64/Re if Re<2300 else .3164/Re**.25
k=9.81*(15+f*30/.02*u*u/19.62)/(3600*.55)
A=(1-1.08**-5)/.08
print('delay h, saved m3, saved kWh, avoided kg CO2 (CEA FY2023-24), net annual operating INR, net five year INR')
for h in (0,10,15,20,24):
    water=10*.06*h
    energy=water*k-.5*8.76
    net=30*water+8*energy-100
    print(h,*[round(x,2) for x in (water,energy,.727*energy,net,net*A-500)])
    if h==15: assert abs(net*A-500-60.25)<.01
print('Illustrative pilot subtotal:',sum([4000,2500,2000,1500,3500,12000,3000]))
