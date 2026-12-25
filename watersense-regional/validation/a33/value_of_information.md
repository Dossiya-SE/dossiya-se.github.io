# WaterSense ONE | What is another measurement worth?

A33 computational sensitivity study • Synthetic prices and observations • 25 December 2026

## Decision
After confirmation of overflow, choose immediate assisted control or delayed conventional repair. Compare equal service over five years. The extra test is a separate one-time investigation before choosing either option. Its price is additional to the operating and monitoring expenses in A32.

At 15 hours saved per event the break-even loss rate is 56.712 L/h. For a known rate of 60 L/h, assistance saves ₹60.25. Across 45–75 L/h that difference ranges from ₹-214.61 to ₹335.11. Without probabilities this interval alone gives no unique expected value.

## Maximum one-time test price in INR
Each entry is expected reduction in discounted cost before paying for the test. Positive net value requires a lower all-in price. Equality gives zero net benefit. Values rounded to paise. Perfect information reveals only the loss rate.

| Hours saved per event | Initial choice | ±10 L/h | ±5 L/h | ±2 L/h | Perfect |
|---:|---|---:|---:|---:|---:|
| 10 | Direct | 0.00 | 0.00 | 0.00 | 0.00 |
| 12 | Direct | 1.13 | 2.26 | 3.80 | 4.13 |
| 14 | Direct | 48.28 | 55.40 | 57.40 | 57.78 |
| 15 | Assisted | 31.71 | 39.35 | 41.48 | 41.89 |
| 16 | Assisted | 11.83 | 19.02 | 21.30 | 21.73 |
| 18 | Assisted | 0.28 | 0.56 | 1.38 | 1.87 |
| 20 | Assisted | 0.00 | 0.00 | 0.00 | 0.00 |

## Distribution sensitivity at 15 hours
The initial distribution describes residual uncertainty after existing readings. The main table assumes a uniform rate. The alternatives use triangular densities peaking at the lower or upper endpoint. These are sensitivity assumptions, not fitted probabilities.

| Rate weighting | Initial choice | ±5 L/h test | Perfect |
|---|---|---:|---:|
| lower | Direct | 38.49 | 41.51 |
| uniform | Assisted | 39.35 | 41.89 |
| higher | Assisted | 9.04 | 10.90 |

Under the uniform assumption, a ±5 L/h test at ₹30 yields ₹9.35 expected net value. At ₹60 it yields ₹-20.65. Both prices are examples. Include labour, delay, equipment, processing and any added losses once. The A10 observation units have no calibrated INR conversion.

## Method and limits
A32 assumes ten comparable events per year, 8% real discount and fixed tariffs. Hold the pumping intensity at 0.07442536 kWh/m³. One unknown persistent rate q applies across incidents. This marginal calculation holds other conditions fixed and does not rerun site hydraulics at each q. Net savings from assistance are G = 1.22158572 × q × hours saved − 1039.175563 INR. The decision maker minimizes expected cost. For a measurement Y, the value is E[max(0,E[G given Y])] − max(0,E[G]). The perfect-information bound replaces the conditional mean by G.

Y equals q plus independent uniform noise over the specified symmetric range. This is an additional direct flow test. It differs from the original ±5 L errors on each of three volume readings. Under the uniform prior and ±5 L/h noise, choose assistance above an observed 56.712 L/h and direct repair below it. At equality the modeled costs tie. At 10 or 20 hours no measurement of q changes the preferred option anywhere inside the interval.

The script reads WaterSense_Demo.html, checks 25 original delay settings, integrates 6,000 rate bins and checks 12,000-bin convergence at 15 hours. Analytical uniform-prior checks cover perfect and ±5 L/h observations. No measured financial return follows. Obtain independent rate and error distributions, recurrence, action delays and test quotes before applying a price threshold to a building. Preserve safety and essential service constraints regardless of modeled cost.
