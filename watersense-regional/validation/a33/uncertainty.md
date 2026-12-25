# WaterSense ONE | Measurement uncertainty and repair choice

Synthetic sensitivity test of the A33 review demonstration. Nine A10 cases, eight signed error corners per case. Zero error repeats identical readings. Each row is a deterministic stress test, not an independent sample or a field accuracy estimate.

## When can the operator decide?

Positive means loss indicated. Negative means no positive loss supported. Neither identifies a cause. The budget covers added observations only. Storage costs one unit and independent use costs three. Fixed full evidence costs 288 units across 72 cases. Only compare fixed and sequential spending at budget four. With correct bounds both methods agree on every full-budget classification. No determinate answer contradicted the constructed truth.

| Bound per reading (L) | Budget | Positive | Negative | Abstain | Total units | Units per resolved case* |
|---:|---:|---:|---:|---:|---:|---:|
| 0 | 0 | 0 | 0 | 72 | 0 | undefined |
| 0 | 1 | 0 | 16 | 56 | 72 | 4.50 |
| 0 | 4 | 32 | 40 | 0 | 240 | 3.33 |
| 1 | 0 | 0 | 0 | 72 | 0 | undefined |
| 1 | 1 | 0 | 4 | 68 | 72 | 18.00 |
| 1 | 4 | 31 | 7 | 34 | 276 | 7.26 |
| 2 | 0 | 0 | 0 | 72 | 0 | undefined |
| 2 | 1 | 0 | 4 | 68 | 72 | 18.00 |
| 2 | 4 | 28 | 7 | 37 | 276 | 7.89 |
| 5 | 0 | 0 | 0 | 72 | 0 | undefined |
| 5 | 1 | 0 | 4 | 68 | 72 | 18.00 |
| 5 | 4 | 23 | 7 | 42 | 276 | 9.20 |
| 10 | 0 | 0 | 0 | 72 | 0 | undefined |
| 10 | 1 | 0 | 4 | 68 | 72 | 18.00 |
| 10 | 4 | 17 | 7 | 48 | 276 | 11.50 |
| 15 | 0 | 0 | 0 | 72 | 0 | undefined |
| 15 | 1 | 0 | 4 | 68 | 72 | 18.00 |
| 15 | 4 | 11 | 7 | 54 | 276 | 15.33 |
| 20 | 0 | 0 | 0 | 72 | 0 | undefined |
| 20 | 1 | 0 | 4 | 68 | 72 | 18.00 |
| 20 | 4 | 11 | 7 | 54 | 276 | 15.33 |
| 30 | 0 | 0 | 0 | 72 | 0 | undefined |
| 30 | 1 | 0 | 4 | 68 | 72 | 18.00 |
| 30 | 4 | 5 | 7 | 60 | 276 | 23.00 |

*Total cost including unresolved cases divided by resolved count. Each row changes both the error magnitude and the declared bound. The next test fixes the errors.

## What happens when uncertainty is misreported?

All readings are displaced by ±5 L at the same eight corners. Only the bound supplied to the decision rule changes. Inconsistent observations are flagged separately. Wrong answers are a subset of determinate answers.

| Declared ±L | Decided | Wrong | Abstained | Inconsistent | Units |
|---:|---:|---:|---:|---:|
| 0 | 47 | 17 | 0 | 25 | 232 |
| 1 | 38 | 14 | 3 | 31 | 250 |
| 2 | 27 | 3 | 26 | 19 | 250 |
| 5 | 30 | 0 | 42 | 0 | 276 |
| 10 | 18 | 0 | 54 | 0 | 288 |
| 15 | 14 | 0 | 58 | 0 | 288 |
| 20 | 8 | 0 | 64 | 0 | 288 |
| 30 | 0 | 0 | 72 | 0 | 288 |

## When can uncertainty change the investment decision?

Separate analysis after independent confirmation of overflow. Hold readings fixed at 100 L inlet, zero stock change and 40 L use over one hour. Assume the indicated loss rate persists while waiting, with ten comparable incidents per year for five years. Compare equivalent service and immediate assisted control against delayed direct repair. Only loss magnitude varies. The bound is conservative and uses the demo balance without additional site constraints. This sensitivity calculation is separate from the original fixed-rate slider.

Discounted premium = 500 + (100 + 4.38 × 8) × annuity factor at 8%. Avoided value per litre = (30 + 8 × pumping kWh/m³) / 1000 in INR. Divide the premium by discounted avoided value per hour across ten annual incidents. Below the lower threshold direct repair is cheaper throughout the interval. Above the upper threshold assistance is cheaper throughout. At or between bounds there is no strict winner across every admissible rate.

| Bound ±L | Loss L/h | Break-even hours per incident | At 15 hours |
|---:|---:|---:|---|
| 0 | 60–60 | 14.178 to 14.178 | Assisted |
| 1 | 57–63 | 13.503 to 14.924 | Assisted |
| 2 | 54–66 | 12.889 to 15.753 | Unresolved |
| 5 | 45–75 | 11.342 to 18.904 | Unresolved |
| 10 | 30–90 | 9.452 to 28.356 | Unresolved |
| 15 | 15–105 | 8.102 to 56.712 | Unresolved |
| 20 | 0–120 | 7.089 to inf | Unresolved |
| 30 | 0–150 | 5.671 to inf | Unresolved |

An infinite upper limit means that the observations alone do not exclude zero loss. The interval calculation does not change the site or authorize a repair. At 15 hours the break-even rate is 56.71 L/h. Verify discharge duration, actual rate, local prices and service constraints before making an investment. No field benefit, optimal sensing policy or probability of success follows from these cases.
