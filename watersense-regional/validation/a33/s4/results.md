# A33-S4 | Synthetic decision benchmark
Run python benchmark.py > results.md. The protocol in README.md precedes this run. S3 optimizes information over two steps. Control follows S3 order but can stop on cost. All policies share the same terminal decision rule.

## Shifted reference
Expected per incident. Correct means state-matched action. Wrong includes unnecessary repairs. Referral remains unresolved at first decision. Minutes include observation time only. Energy and carbon cover sensing and pumping losses only. Service breaches are excluded structurally.

|Method|INR|Correct %|Wrong %|Refer %|Tests|Min|Investigation L|Total L|kWh|kg CO2e|Posterior bits|Breaches|
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|S1|380.7118|72.3860|27.6140|0.0000|1.7120|17.6960|11.1160|281.7496|0.0231|0.0162|0.7599|0.0000|
|S2|422.6917|75.4980|24.5020|0.0000|2.0000|13.0000|8.4500|290.7188|0.0266|0.0186|0.6507|0.0000|
|S3|396.8643|75.6630|24.3370|0.0000|2.0000|17.0000|11.0500|225.9268|0.0188|0.0132|0.7131|0.0000|
|S4|380.7118|72.3860|27.6140|0.0000|1.7120|17.6960|11.1160|281.7496|0.0231|0.0162|0.7599|0.0000|
|control|385.3037|75.6630|24.3370|0.0000|1.7120|15.5600|9.8725|224.7493|0.0182|0.0127|0.8064|0.0000|

## Expected INR under prespecified changes
The fee ceiling uses quoted prices, even in the unanticipated doubled-charge case. Availability and bypass constraints are known before planning. Other changes affect scoring only.

|Scenario|S1|S2|S3|S4|Control|S4 minus S3|
|---|---:|---:|---:|---:|---:|---:|
|Primary|380.71|422.69|396.86|380.71|385.30|-16.15|
|Matched|239.37|276.19|268.80|239.37|255.39|-29.43|
|Prior only|315.53|347.36|337.96|315.53|326.12|-22.43|
|Signal only|297.60|336.72|330.04|297.60|317.04|-32.44|
|Failure 300|267.95|305.08|307.33|267.95|295.77|-39.38|
|Failure 1800|549.86|599.11|531.16|549.86|519.60|18.70|
|Double fees|413.51|487.69|451.86|413.51|428.78|-38.35|
|Water x5|414.52|457.58|423.98|414.52|412.27|-9.45|
|No pressure|509.47|574.78|396.86|385.30|385.30|-11.56|
|No bypass|552.74|544.98|535.03|519.79|535.03|-15.24|

## Interpretation

S4 matches the S1 proxy in the primary case. Relative to S3 it costs INR 16.15 less, uses 14.4% fewer observations, loses 55.82 more litres and lowers correct first actions by 3.277 percentage points. It also takes longer. The joint superiority hypothesis is unsupported. At INR 1,800 corrective cost the financial ranking reverses. The control saves INR 11.56 versus S3 with equal primary accuracy. The nominal S3 tree contains a redundant test after positive visual inspection. These results depend on the proxy, scoring model and assumed conditional independence. No field performance, full lifecycle inventory or measured user outcomes are established.

## Nominal policy trees

V visual, T level, P pressure. Each test lists negative then positive branches.

- S1 V(P(observe, pipe), valve)
- S2 T(P(observe, observe), P(valve, pipe))
- S3 V(T(observe, pipe), T(valve, valve))
- S4 V(P(observe, pipe), valve)
- control V(T(observe, pipe), valve)
