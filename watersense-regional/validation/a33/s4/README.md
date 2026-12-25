# A33-S4 | Decision-value benchmark • protocol 1
Exploratory computational sub-study. The paired laboratory endpoint in A33 v1.1 remains unchanged. All prices, rates, signal probabilities, delays and environmental factors below are synthetic. This protocol precedes the first benchmark run.

## Question and endpoint
Primary contrast is expected S4 minus S3 total discounted INR per building decision under the shifted reference model. Negative favors S4. Assess S1 and S2 secondarily. Report correct first action, unresolved referrals, incorrect actions, attempted measurements, minutes, loss during investigation, total avoidable litres, operational kWh and kg CO2e, service breaches and posterior entropy. Do not claim resource dominance when outcomes conflict. No weighted environmental score.

## Decision process
One observed high inlet flow of 100 L/h. Mutually exclusive states N (normal refill), O (overflow), L (pipe leak). Use 40 L/h legitimate use. Storage rises by 60 L/h for N and stays full for O/L with 60 L/h physical loss. Planning prior (.50,.30,.20). Each signal is binary. Conditional on state use independent Bernoulli probabilities of positive readings.

| Observation | P(+ given N,O,L) | Shifted reference | INR including labour | Minutes | Wh |
|---|---|---|---:|---:|---:|
| V visual spill check | .10,.88,.10 | .15,.75,.12 | 15 | 12 | 0 |
| T stable tank level | .08,.94,.94 | .14,.86,.89 | 40 | 5 | 2 |
| P pressure anomaly | .08,.12,.90 | .12,.18,.78 | 25 | 8 | 3 |

Each available test may be used once. At most two tests, 20 minutes and INR 65. Update beliefs by Bayes. All methods share the same evidence, actions and constraints. Exclude isolation or interruption of essential demand. All actions assume uninterrupted bypass service, successful reserve management and supervised correction. If no bypass exists, exclude both component repairs. This structural safeguard does not validate real hydraulics, quality or safety.

Stop actions are observe, valve repair, pipe repair and specialist referral. Base incremental present costs INR 0, 200, 350, 650. A missed or mistargeted active fault incurs INR 900 corrective expenditure plus 24 hours of loss. Referral resolves all states after two hours. Count each measurement once and price actual wasted litres once at INR 30/m³ plus 0.074425 kWh/m³ at INR 8/kWh. Include sensing electricity separately. Common future costs cancel. This is an incident model with present-valued downstream costs, not a complete asset inventory. Use 0.7 kg CO2e/kWh for illustrative operational emissions.

## Policies
All use the same minimum posterior expected cost terminal rule. S1 is a conventional proxy, visual first then pressure if visual negative. S2 always requests level then pressure. Skip unavailable tests. S3 maximizes expected entropy reduction over the remaining feasible tree. S4 minimizes expected decision cost. At belief b and remaining resources r, V is the minimum of terminal expected costs and each affordable test's expected incremental cost plus probability-weighted successor V. Stop at exhaustion or when stopping ties or improves acquisition. No policy sees the scenario truth. Add a sensitivity control restricting S4 to the S3 test order with optional early stopping to separate stopping from test selection.

## Independent scoring and sensitivity
Freeze nominal policies. Enumerate all 24 state and signal combinations with a separately implemented scorer using shifted prior (.35,.25,.40) and shifted likelihoods above. This separates scoring from planning but provides no independent physical evidence. Repeat with matched assumptions, shifted prior alone, shifted likelihoods alone, low and high failure costs (300, 1800), doubled acquisition charges after procurement, fivefold water price, pressure unavailable and no bypass. Report all reversals. Parameter shifts are stress cases, not estimated probabilities.

Exact enumeration needs no sampling p-values. For later confirmation randomize matched episodes across methods, conceal fault and reference channels, count timeouts and incomplete decisions, and estimate paired mean cost differences with 95% intervals resampling independent site clusters. Set minimum material benefit, resource and service margins and sample size from independent pilot variability before confirmation. Require service constraints and separately assess resource noninferiority. Use Holm adjustment for secondary strategy contrasts. Test delayed unaided user performance separately under A08. Qualify instruments under G1 and commission under G2 before trials. Record recurrence, actual labour, time to isolation, installation, replacement, embodied impacts and losses to establish site lifecycle costs. No novelty or field claims.
