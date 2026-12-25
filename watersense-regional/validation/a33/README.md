# WS1-A33-VP-001 • Working protocol v1.1
25 December 2026 | Conditionally approved for planning | No physical trials conducted

The source protocol is archived in the A33 Drive kit. conditions.tsv extracts its test matrix and gates. See [G1 reference instrument qualification](G1.md) for measurement rules and the proposed analysis plan. All gates remain open. No instrument release, calibration or validation is implied.

## Before G1 and G2
Record instrument uncertainty, calibration range, timing drift, reference independence, rig review and named signatories. The proposed 0.2–2.0 m³/h range excludes the A32 duty point of 0.1 m³/h. Add a separate qualified 100 L/h check if supported by the instruments. Otherwise exclude claims about that point. A32 uses 60 L/h overflow at 100 L/h inlet. Do not equate it with the 0–15% leakage arm. Specify overflow separately.

A32 accepts hourly volumes while the rig records every 1–10 seconds for 15–60 minutes. Preserve native streams. Integrate flow over actual intervals, convert L/min to L using elapsed seconds divided by 60, and deduct the measured change in stored litres. Reference volume in litres equals 1000 times collected kg divided by density in kg/m³. Flag missing intervals. Never relabel short runs as hours. Use a separately verified analysis routine for subhourly data. A32 takes inlet flow as an input. To validate predicted flow, first freeze an independent head-driven model or restrict the claim to head loss conditional on measured flow.

## Trial allocation
The coordinator holds the workbook and truth.csv separately from operator-facing records. Use coded IDs for blinded staff. Seed 332026 fixes the planning order. Days are blocks, not calendar commitments.

* Feasibility covers all 12 conditions once per day across five days, 60 runs. Record resets and deviations. Repeated samples within a run are not independent trials.
* The additional paired pilot uses T01–T07 only. Five blocks per condition give 35 pairs or 70 runs. T01–T03 are negative controls. T04–T07 give 20 fault pairs. T08–T12 remain separate robustness challenges. Randomize C1/C2 order within blocks, use independent operators or conceal remapped faults, reset the physical state and mask reference channels. C3 requires a separate design.
* Compare fixed and adaptive policies on held-out streams with identical start information and no future data. Log every channel requested and count acquisition attempts. Replay estimates selection burden. Physical energy and elapsed-time claims require timed live trials. Freeze the actual decision algorithm and the conventional procedure before enrollment.

## Analysis decisions to lock before confirmatory testing
Primary comparison on true faults is paired time from task start to correct diagnosis. Choose one common observation limit before testing. Use time capped at that limit for unresolved cases and report failures separately. Record physical onset, isolation and recovery independently. For negative controls report alarms per trial and exposure hour. Count missed and abstained faults in the recall denominator. Report localization among all true faults. A32's balance residual alone cannot locate a fault.

For H1 define normalized MAE as sum of absolute errors divided by sum of absolute reference volumes on positive-loss runs. Report absolute errors in litres on zero-loss controls. For H2 fix the pressure span in advance and separate zero-flow cases. For H4 require both a lower confidence bound on measurement reduction of at least 20% and a lower bound on adaptive minus fixed recall above −5 percentage points. Prespecify confidence levels, multiplicity handling, service margins, missing-data rules and the smallest meaningful time improvement. Estimate paired variability and operator/day effects before powering a new held-out study. Five days do not establish generalizability.

## Cost and reporting
Use full precision before rounding. The A32 premium is ₹1,039.18 over five years. The displayed totals differ by ₹1,039.17. The workbook assumes ten identical events per year, uninterrupted overflow and constant avoided volume per hour. Break-even concerns avoided discharge time, not diagnosis time alone. Record actual event recurrence and tariffs separately. Count each avoided cost once.

G1–G10 remain open. The supplied timeline is conditional. Defer claims of field validation, approved specifications, measured commercial benefit and regional transfer. Leave reports requiring observations blank until independent records exist.

## Files
A33_Pilot.xlsx holds planning and results sheets. Meter_kWh denotes pump-only energy. Monitor_kWh includes monitoring and communication. Store raw, calibration and truth records separately with access controls. make.py regenerates blank templates using Python, XlsxWriter and openpyxl. Run only in a fresh directory with conditions.tsv to avoid overwriting results.
