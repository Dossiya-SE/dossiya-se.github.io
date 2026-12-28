# WaterSense ONE | Review protocol

This branch is for researcher review. The original tank demo, sensing equations, technical evidence and regional lab are frozen comparators. The workspace is a separate, exploratory simulation. Do not merge on the strength of a software pass alone.

## A34 and A35 | Tasks before features

These are design hypotheses. No interviews or observed completion times are claimed.

| Participant | First task | Evidence of success |
|---|---|---|
| Resident | Explain a moving inlet meter | Distinguishes use, refilling and a loss |
| Manager | Investigate a 60 L discrepancy within five minutes | Requests independent inspection before choosing repair |
| Technician | Examine a pump failure | Finds the first deficit and identifies the reference measurement |
| Engineer | Reconcile a daily record | Reproduces physical conservation and describes the hourly approximation |
| Researcher | Recreate a cost reversal | Exports assumptions and reproduces the decision with Python |
| Judge | Inspect the uncertainty case | Identifies the evidence limit and locates the public model |
| Buyer | Evaluate a quote | Separates incremental benefit from full purchase and service costs |

Start at the portfolio. Guided mode handles observations. Engineering mode runs synthetic faults. Research mode compares assumed response schedules. Never transfer the true simulated fault into a diagnostic answer. City and climate are descriptive only.

## A36 to A41 | Release conditions

* Keep labels, directions, numeric values and textual warnings independent of colour. Motion requires explicit activation and respects reduced motion. Test keyboard order, contrast, screen readers and zoom manually before any accessibility claim.
* Check the tank and ribbon diagrams against the hourly ledger. Reconcile initial stock plus inflow with delivery, end stock, leak and spill. Total daily demand is fixed when peak shape changes. The hourly model does not resolve transients or guarantee pressure.
* Never recommend isolation or issue controls. Essential service warnings take priority. Stop on missing or inconsistent readings. Treat uncertain outcomes as open. Do not infer a fault from the sign of the residual alone.
* State units, physical boundary, response assumptions and cost comparator. The uncertainty interval is a bound, not a probability. The frontier uses annual water and five year cost only. No claim of whole lifecycle savings follows from partial emissions.
* Export anonymous scenario JSON only. Validate schema, types, bounds and dependencies before importing. No uploads, tracking or autosave. Source code, tests, failure cases and human review are required for any new calculation. Never commit participant records.
* Test the original lab separately. Rebuild the offline bundle with python tests/build_offline.py after changes. Extract offline.zip and open studio.html. External citations, PDFs and regional tools need a connection.

## A42 | Verification and participant protocol

Run python tests/studio_test.py with Python 3.11+, Playwright and Chromium. Set CHROME for a local executable. The test reads the Python comparator in the repository evidence ZIP. It checks 432 combinations at default financial and hydraulic inputs. It cannot validate hardware, field outcomes or accessibility conformance.

Before recruitment, obtain permission and informed consent. Start with five facility decision makers. Use the interview worksheet in evidence.zip. Observe without coaching, rotate the order of uncertain loss and refilling examples, record time, assistance, errors, interpretation and abandonment. Ask for an unaided repeat with different inputs after 14 days. Record all failures and withdrawals in the denominator where consent permits. Stop and revise after any unsafe interpretation. Test engineers and residents separately before generalising. Customer demand, field utility and human usability remain open.

### Draft review, 28 December 2026

Chromium screenshot inspection covered Guided at 375 px and Engineering and Research at 1280 px. The first mobile decision began about 1,855 px below the document top. Use Review decision to bypass the diagrams. Revealing the final reading now focuses the finding.

At 60 L/h, zero flow uncertainty and 12.461 hours gained, rounding before comparison produced a tie in USD and a single winner in INR. Rank in INR before formatting with a numerical tolerance of 1e-8 INR. Flag gaps below INR 1 as a display caution only. This threshold has no empirical significance. Pause the comparison if extra delay exceeds the continuous gain because the reference calculation clips negative gains to zero.

The browser suite checks 540 synthetic days across five faults, four inlet capacities, three peaks, three supply durations and three starting volumes. Check every hourly stock balance and capacity bound and each daily demand total. The Python comparison tests numerical agreement within the shared assumptions.

Release gates remain open. Ask an independent engineer to check the service assumptions, cost boundary and measurement uncertainty against the exported ledger. For each consented session record anonymous role, device, task order, time, assistance, interpretation, critical errors and repeat result outside this repository. Ask the participant to explain what evidence could change the repair choice. Record accessible navigation barriers separately. Keep production unchanged pending review.
