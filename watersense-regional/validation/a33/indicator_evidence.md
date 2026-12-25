# WaterSense ONE — Indicator evidence and visual acceptance audit
25 December 2026 | FPA-2026-27-416 | Documentation only

## Authority and scope
The authoritative technical master remains [WaterSense_BEEAH.docx](https://docs.google.com/document/d/1wEmnJKNxJ26wNGlyVq0kknVn6cbmdiK9/edit). This audit qualifies the existing A24.1 review release and A33 exhibit; it does not create a new model, modify software, approve a site intervention, change the master or deploy anything.

Evidence chain: [A24.1 review PR 44](https://github.com/Dossiya-SE/dossiya-se.github.io/pull/44), tested commit `6adf4ded7a47df3f25b83e0a6ed3adc2aa00b6fa`, index blob `3428872e5644df1f27ba3802d1ab40597d110729`; [run 51810878057](https://github.com/Dossiya-SE/dossiya-se.github.io/actions/runs/51810878057), [artifact 17858570613](https://github.com/Dossiya-SE/dossiya-se.github.io/actions/runs/51810878057/artifacts/17858570613). Downloaded ZIP SHA-256 `e22a4a1ab96e8929fdb8b4aae9169b89d5c16cceb7c3f86381ad905a0c7cc2e9` matches the GitHub digest. Audit reads metricRegistry, each row.metrics object, verification JSON and both PNGs; code inspected directly at the tested commit.

## 27 indicators: explicit evidence state, not 27 measured results
S0 = existing; S1 = conventional repair; S2 = guided repair. Default exported assessment after simulated cause confirmation, 10 comparable weeks/year, 5 years, 8% real discount, hypothetical tariffs and inputs. S1 prices/loads remain blank. The three scenarios pass synthetic weekly conservation, essential service and terminal reserve gates. Status: **S** = verified synthetic arithmetic (E1); **P** = conditional projection from unverified inputs (E1); **A** = assumed capital (E0); **U** = not quantified/not qualified. Null is not zero; even an E1 label attached to a null is not a result. These codes summarize the actual exported validation_status, including unavailable payback. No E3/E4 results.

| ID | Indicator (unit) | S0 | S1 | S2 | Qualification / missing evidence |
|---|---|---|---|---|---|
| ENV-01 | Avoided source withdrawal (m³/yr) | P | P | P | S0-relative, repeated comparable weeks; both repairs have same physical outcome. |
| ENV-07 | Source withdrawal (m³/yr) | P | P | P | Modeled weeks only, not all-year site measurements. |
| ENV-08 | Physical loss (m³/yr) | P | P | P | Simulated leak + overflow, repeated weeks. |
| ENV-05 | Physical loss reduction (%) | P | P | P | Undefined for zero baseline loss. |
| ENV-09 | Modeled operating electricity (kWh/yr) | P | U | P | S1 power/other load missing; pump assumptions and full-year device power. |
| ENV-02 | Net operating electricity saved (kWh/yr) | P | U | P | S0-relative; S1 loads missing. |
| ENV-03 | Operational GHG (kg CO₂e/yr) | U | U | U | Qualified emissions factor missing; excludes embodied GHG. |
| ENV-10 | Operational GHG avoided (kg CO₂e/yr) | U | U | U | Same factor and qualified energy comparison required. |
| ENV-04 | Material footprint (kg) | U | U | U | Component mass and boundary inventory required. |
| ECO-01 | New installed capital (INR) | A | U | A | S0 is no new capital; S2 ₹1,000 assumed, not quoted. |
| ECO-02 | Annual modeled operating cost (INR/yr) | P | U | P | S1 loads and upkeep missing; excludes common costs. |
| ECO-03 | Incremental NPV vs S0 (INR) | P | U | P | Matched service, complete cost assumptions, 5-year model. |
| ECO-04 | Undiscounted payback (years) | U | U | P | S0 reference; S1 incomplete; crossing within horizon only. |
| ECO-05 | Discounted modeled lifecycle cost (INR) | P | U | P | S1 incomplete; scoped capital/upkeep/replacement, no residual value. |
| ECO-06 | Levelized incremental cost of conserved water (INR/m³) | U | U | P | Positive discounted avoided withdrawal and valid NPV required; S0 denominator zero. |
| SOC-01 | Essential demand served (%) | S | S | S | Fixed synthetic demand schedule, not quality/equity. |
| SOC-02 | Household affordability / access equity | U | U | U | Household cost, population and service distribution data required. |
| SOC-03 | Independent learning outcome | U | U | U | Formative exercise is not independent delayed-learning evidence. |
| TEC-01 | Weekly water balance residual (L/wk) | S | S | S | Conservation tolerance 0.0001 L; not hydraulic validation. |
| TEC-02 | End-of-week storage (L) | S | S | S | Simulated stock; not measured. |
| TEC-03 | Water quality / equipment reliability | U | U | U | Qualified measured quality/reliability observations required. |
| RES-01 | Essential demand unmet (L/wk) | S | S | S | Fixed schedule only; not disruption recovery. |
| RES-02 | Recovery time / disruption stress | U | U | U | A32 has separate scenario stress tests; A24.1 requires qualified disturbance/recovery trajectories. |
| CIR-01 | Repairable / reused fraction | U | U | U | Component inventory and repairability criteria required. |
| CIR-02 | End-of-life recovery / e-waste | U | U | U | Mass inventory and documented recovery pathways required. |
| GOV-01 | Site authorization / maintenance responsibility | U | U | U | Named authority, responsibility and site authorization required. |
| GOV-02 | Data privacy / governance compliance | U | U | U | Document data access, retention, consent and applicable governance. |

**Result:** 27 distinct indicators, 7 dimensions and 81 scenario–indicator records; all 81 have nonempty evidence level, method and validation status. Count of non-null values: S0 14/27, S1 8/27, S2 16/27 (4 S, 11 P, 1 A). Eleven indicators unquantified across all alternatives. Exported uncertainty bounds/coverage remain null; scenario sensitivity is not statistical confidence. PASS for evidence-status completeness; PARTIAL for quantified assessment; NOT YET TESTABLE for field benefits. The master groups technical and resilience together; its six headings are compatible with the seven-dimensional engine.

## A33 uncertainty review
GitHub [uncertainty.md](./uncertainty.md) and Drive [report](https://drive.google.com/file/d/1D2VUY41YIFKPhyKwkOJ5jqJpmTrIWM36/view) text identical. Independently executed the actual demo JavaScript in Node (mock DOM, not browser) using the nine archived A10 cases and eight signed error corners, full budget four; reproduced all eight correctly bounded rows and all eight fixed ±5 L/misdeclared-bound rows, with matching fixed/sequential classification at valid full-budget bounds. These are deterministic tests, not independent field samples.

| True/declared per-reading bound | Resolved / 72 | Wrong | Abstain | Inconsistent | Added units |
|---|---:|---:|---:|---:|---:|
| 0/0 L | 72 | 0 | 0 | 0 | 240 |
| 5/5 L | 30 | 0 | 42 | 0 | 276 |
| 10/10 L | 24 | 0 | 48 | 0 | 276 |
| 5/0 L | 47 | 17 | 0 | 25 | 232 |

At correctly declared ±5 L, sequential sensing spends 276 versus 288 fixed full-evidence units (4.17% lower assumed additional observation expenditure, with equal classifications); at ±10 L, 24/72 resolve. Correct bounds are an essential assumption. The demo overflow case itself uses four units by either policy. No verified labour, hardware, or field savings.

The A33 economic sensitivity extends the A32 point estimate after independent simulated inspection. At 60 L/h, assistance recovers its ₹1,039.18 added cost if direct repair is delayed about 14.18 h per incident, with ten comparable incidents/year for five years. At a 45–75 L/h admissible range (±5 L per reading), the crossover spans approximately 11.34–18.90 h per incident. A 15 h delay does **not** establish a robust winner over that range. Direct repair is lower-cost throughout below the lower bound, and assistance throughout above the upper bound; equality/interval overlap does not establish a strict robust preference. This assumes identical essential service, immediate assisted repair, persistence of the indicated rate during delay and hypothetical tariffs. It is not a field or optimal-policy claim.

## Manual visual acceptance — PARTIAL / hold review branch
Inspected both downloaded real Chromium captures: desktop 1330 × 2855 px and mobile 334 × 4433 px (element captures of the default assessment). Desktop typography, readable aligned data, plain engineering controls, unknown inputs, seven dimensions and explicit partial decision screen are visible. Desktop sticky navigation overlays part of the captured assessment. Mobile capture visibly cuts off right-column input labels/fields, prose and the guided-repair comparison column. Tables may legitimately scroll within their own containers; the screenshot does not establish access to their hidden columns. The previous automated viewport check measures only the outer assessment box, not inner overflow, so its PASS cannot close this concern. No fresh local browser rerun was available; distinguish capture defect from confirmed live usability defect.

Required narrow acceptance correction/check (no feature additions): verify actual viewport at 390 px and a smaller phone width; all non-table labels, inputs, text and decisions must fit; comparison tables must support deliberate contained horizontal scrolling with all three options accessible; sticky navigation must not obstruct essential content/controls. Use actual viewport screenshots and scroll checks after any necessary CSS-only change. Test keyboard and focus order, then rerun the existing numerical/browser regression. Keep PR 44 draft/unmerged until accepted; use the separate reviewed offline A33 exhibit for the application rather than imply A24.1 is deployed.

## Competition review
Public [category requirements](https://futurepioneersaward.com/who-can-apply/) confirm an evidence-based solution proposal with problem analysis and solution design; no finished physical prototype required. [Official deadline announcement](https://beeahgroup.com/news/future-pioneers-award-opens-submissions-for-its-15th-edition-introducing-new-opportunities-for-winners/) confirms 29 December 2026. The internal deadline remains 27 December. Attachment types, sizes, field limits and exact submission time in the authenticated portal are unverified.

Read the current brief and master. The brief's 14.18 h crossover is conditional on 60 L/h, stated in its footnote. To avoid implying that 15 h always favors assistance, recommended clarification in brief: “At the assumed 60 L/h loss rate, the crossover is about 14.18 h per incident. With the 45–75 L/h admissible interval, it ranges from 11.34 to 18.90 h; at 15 h the decision remains unresolved.” This is a proposed wording, not an edit to the authoritative master or brief. Keep A24.1 and A32 cost boundary/results distinct (A24.1 pump model excludes pipe head loss; A32 includes it). Do not claim full LCA, physical validation, customer adoption, or superiority over conventional repair. All A33 field gates remain open.

**Decision:** freeze new features. Evidence-status audit complete; mobile visual acceptance and portal checks pending; brief qualification recommended for final human review. No deployment, merge, submission, hardware purchase or new field observations.
