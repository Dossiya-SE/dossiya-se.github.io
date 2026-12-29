# WaterSense ONE | Engineering qualification record Q01

**Disposition.** Review candidate for synthetic screening only. No building, instrument, operational recommendation, human performance or savings claim is approved. Baseline f075ed87cf052e002b4fd4cf6d4aafd70938171c. The evidence archive remains unchanged.

## Scope and evidence

Managers inspect a single tank over one hour. Engineers screen a 24 hour supply profile at hourly resolution. Analysts compare five years of equal service against direct repair. The hourly ledger cannot verify pressure, transient events or real continuity. The one hour gap cannot establish a sustained overflow rate.

The review recovered the A32 audit summary, A33 G1 protocol, the [archived studies](../watersense-regional/one/evidence.zip), [participant protocol](WaterSense_A34_A42.md), A47 decision fixture and [refinement checks](Refinement_review.md). Earlier A23 and EPANET results are historical here. No new independent hydraulic run is claimed. Missing evidence is open, never assumed passed.

## Requirements and claim controls

| ID and user | Measurable requirement | Evidence and status | If unmet |
|---|---|---|---|
| Q1 researcher | Exact archive digest and five byte identical reruns | qualification.py passed | Freeze claims and audit versions |
| Q2 operator | All 93 sensitivity coordinates within 0.001 SVG units of independent Python conversion | qualification.py passed for three delays | Withdraw affected figure |
| Q3 metrologist | Each required point inside approved uncertainty guard band, timing and drift limits | Synthetic rule tested. No signed G1 records | Block sensor claims |
| Q4 manager | No cost ranking with known unmet essential service or reserve breach | studio_test.py and refinement_test.py passed selected fixtures | Return to service model |
| Q5 engineer | Exclude over budget monitoring from frontier, compare unrounded outcomes | Limited budget and endpoint checks passed | Suppress affected comparison |
| Q6 evaluator | Prespecified operating thresholds and independent blinded outcome records | Open. No field denominator | Block reliability and superiority claims |
| Q7 operator | Proposed pilot target at least 4 of 5 unaided within five minutes and zero unsafe interpretations | Open. Requires preregistration and consent | Revise interface and repeat |
| Q8 site lead | Traceable paired results, approved scope, reviewer signature and review date | Open | Withhold operational release |

## Visualization and decision audit

Use the tank to explain the balance, the reserve ledger for continuity, and the endpoint table and sensitivity curve for investment uncertainty. The new comparison removes an overlapping three point scatter plot. It names the central water and cost frontier after the monitoring budget check. The response plot starts at the added delay. Equal endpoints display a single condition. Source is synthetic. Test whether users can identify the comparator, unit, decision reversal and unknown cause without coaching. Comprehension remains untested.

Reference overflow 45 to 75 L/h with midpoint 60, ten events per year, continuous response gain 15 h, duty 10%, zero standby and extra power. At the midpoint the frontier contains intermittent monitoring for zero delay and continuous monitoring at 2 h and 15 h extra delay. These are two criteria only. Direct repair remains a baseline with unknown absolute affordability. The financial ranking varies across the flow interval.

For fixed feasible options and affine net benefit B over flow q, the bound is min over actions a of max over endpoints q of [max over actions b of B(b,q) minus B(a,q)]. The maximum of affine differences is convex, so endpoints suffice. For any flow distribution the expected regret of the best fixed action cannot exceed that bound. Perfect information removes at most this expected regret. Imperfect flow information is worth no more. This proof requires unchanged action sets, equal service and no other uncertainty. Recompute if the model changes.

| Extra delay in hours | Upper bound in INR before charges |
|---|---:|
| 0 | 88.69 |
| 2 | 198.63 |
| 15 | 214.61 |

Never spend based on this ceiling alone. Use unrounded figures. Discard tests whose total cost exceeds the ceiling for financial ranking alone. If a decision can switch, use existing independent observations first. Require credible priors, likelihoods, test cost and delay before comparing expected net value of the smallest feasible test set. Otherwise refer the decision. Mandatory service checks take precedence. The separate archived two action experiment estimated INR 39.35 under a specified prior. It cannot be transferred to this three option problem.

## Measurement and intervention protocol

Freeze serial number, configuration, range, smallest actionable difference, point tolerance T, resolution, repeatability, maximum time offset, calibration chain and expiry before testing. No universal tolerance is approved. For an exact 100 L/h inlet, 40 L/h use and unchanged storage over one hour, three absolute bounds of 5 L yield 45 to 75 L unexplained. A positive lower bound supports further inspection only. With three equal independent-channel worst case allowances the central 60 L gap requires each bound strictly below 20 L to exclude zero. This does not qualify a meter.

Use a separate calibrated reference and a concealed fault log. Verify zero and proposed 50, 100 and 200 L/h points only within approved equipment limits. Cover the actual extremes and loss branch separately. Preserve timestamps, repeat readings in both directions, check post-run drift and hold out verification points. Integrate irregular samples by elapsed time. Reject missing, reversed or excessively separated samples. Never substitute zero. Reconcile conflicting records before decision.

The point fixture assumes independent single reading terms and zero other contributions. Include covariance, correction uncertainty, drift, timing and collection losses in a real budget. Avoid double counting resolution. Accept only if absolute corrected error plus expanded uncertainty is at most T. Fail if absolute error minus expanded uncertainty exceeds T. Otherwise report inconclusive. Missing evidence stays open. A fixture pass cannot qualify a channel.

## Lifecycle and negative results

Functional unit is five years serving the same building demand, essential access and terminal storage. Compare incremental equipment, installation, maintenance, replacement and discounted water and energy costs at 8% in the reference. Report water, electricity, operational carbon, user supplied embodied impacts, reserve, deficits, recovery, group coverage, reuse, oversight and overdue checks separately. The reference uses 0.727 kg CO₂/kWh. The older benchmark uses 0.70. Transport, disposal, measured repairability, service failure probabilities, site quotations and subgroup outcomes are incomplete. Flow sensitivity alone is not joint lifecycle uncertainty.

The archived shifted benchmark gives S4 and conventional S1 identical expected cost (INR 380.7118) and action correctness (72.386%). Compared with S3, S4 used 0.288 fewer tests but lost 55.8228 L more per incident and had 3.277 percentage points lower correctness. In the failure cost 1800 scenario S4 cost INR 18.70 more than S3. At ±5 L the separate stress test abstained in 42 of 72 deterministic cases. None are field rates.

## Independent validation and maintenance

Pair concealed matched faults, randomize order and separate operators or account for learning. Keep feasibility runs exploratory. Lock predictions before unblinding. Record false alarms divided by true clear trials and misses divided by true fault trials, showing unresolved trials by truth separately and a conservative analysis counting unresolved faults as misses. Report missing reference records separately. Distinguish detection, location and verified corrective action. Compare matched lost water, delay, cost, recovery, group access and repeat failures. Register practical differences, power, uncertainty intervals and stopping rules before confirmation.

Use the adjacent CSV header in approved private storage only. Record linked calibration and raw data IDs outside the repository. On any essential deficit, expired calibration, inconsistent balance or out of range condition, suspend the affected claim, notify the responsible reviewer and investigate. Compare prediction intervals with follow up outcomes after each repair and at recurrence. Log deviations, negative outcomes, corrective actions and reviewer decisions. Requalify every change to sensor configuration, model, service boundary or intended use. Keep prior releases reproducible.

## Reproduction

Use Python 3.11+, Playwright and a compatible Chromium executable in CHROME. Run from repository root with assertions enabled.

~~~sh
python tests/build_offline.py
python tests/qualification.py
python tests/studio_test.py
python tests/a47_trial.py
python tests/a49_trial.py
python tests/refinement_test.py
~~~

Local runs passed. Browser agreement is computational verification only. Independent replication and signoff remain open.
