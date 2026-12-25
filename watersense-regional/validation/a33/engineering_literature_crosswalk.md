# WaterSense ONE — Engineering literature crosswalk (9 publications)
25 December 2026 | Focused scientific review for the Sustainability Solution application and A33 qualification

## Scope and evidence contract
Question: For a metered residential building with intermittent water supply and storage, when is additional observation sufficiently reliable and valuable to improve a service-safe intervention decision? Nine journal articles selected purposively for direct applicability: supply and water balance; sensor/diagnostic uncertainty; conventional benchmark; decision value; environmental lifecycle; durable human outcomes. This is a targeted technical reading, not a systematic review or patent search. The earlier [A33 literature review](./literature_review.md) remains intact; the present shortlist emphasizes the engineering acceptance implications and reads the available methods/results of two overlapping works (Meyer; López). The authoritative [technical master](https://docs.google.com/document/d/1wEmnJKNxJ26wNGlyVq0kknVn6cbmdiK9/edit), computational tests, and field protocol remain distinct.

## Evidence-to-design register

### P1 — India and service heterogeneity (existing reference [2])
Meyer, D.D.J., Singh, S., Singh, J., Kumar, M., & He, M. (2023). Learning from intermittent water supply schedules: Visualizing equality, equity, and hydraulic capacity in Bengaluru and Delhi, India. Science of the Total Environment, 892, 164393. [DOI](https://doi.org/10.1016/j.scitotenv.2023.164393).
Read publisher full-text sections: abstract, Figs. 1–2, §3.2.
- **Result:** 3,278 supply schedules in the two cities (1,218 Delhi and 2,060 Bengaluru). Scheduled Bengaluru storage requirement was approximately four times Delhi's. The study also examines population-weighted service variation.
- **Transfer/limit:** Schedule-derived storage requirements are not measured building demand, overflow or actual tank sizes. Do not use their city-level values as site-specific inputs.
- **Requirement:** Record supply regime, stock limits and total legitimate consumption; report continuity and household-level access variation, not only average water savings. Applies to A23/A32/RES-01, SOC-01/02.

### P2 — Physical versus apparent loss; correct boundary and tariff
Mastaller, M., & Klingel, P. (2018). Application of a water balance adapted to intermittent water supply and flat-rate tariffs without customer metering in Tiruvannamalai, India. Water Supply, 18(1), 347–356. [DOI](https://doi.org/10.2166/ws.2017.121); [KIT record](https://publikationen.bibliothek.kit.edu/en/1000080967).
Read repository metadata and published abstract; full methods/results not accessible in this review.
- **Result at abstract scope:** Adapted an IWA-style balance to distinguish consumption and water wastage in the initially unmetered intermittent system.
- **Transfer/limit:** Private-site water loss, utility non-revenue water and billable volume have different accounting boundaries; volumetric marginal tariffs need qualification. No numeric loss estimate imported.
- **Requirement:** Document meter boundary, water ownership, distinguish real from apparent loss and ascertain actual avoidable cost; if customer flat rate is not avoidable, do not credit customer with volumetric bill savings. Applies to ENV-01/08, ECO-02/03.

### P3 — Supply restoration measurement validity (highest-priority corrective requirement)
Ferrante, M., Rogers, D., Mugabi, J., & Casinini, F. (2022). Impact of intermittent supply on water meter accuracy. AQUA — Water Infrastructure, Ecosystems and Society, 71(11), 1241–1250. [DOI](https://doi.org/10.2166/aqua.2022.091); [open author proof](https://www.researchgate.net/publication/365057618_Impact_of_intermittent_supply_on_water_meter_accuracy/fulltext/636420a72f4bca7fd02b3ef5/Impact-of-intermittent-supply-on-water-meter-accuracy.pdf).
Read journal abstract and proof's introduction, test/over-reading and discussion/conclusion sections.
- **Result:** Laboratory pipe filling experiments demonstrate that expelled air can register as water and impair mechanical meter reliability during intermittent-supply restoration. Conditions, meter and pipe geometry matter.
- **Transfer/limit:** No universal error magnitude follows; neither every sensor nor every supply restart is affected equally. Published rough annual example is conditional and must not be used as a building loss estimate.
- **Requirement:** A33 instrumentation qualification must stratify stable/full-pipe versus restart/air-affected conditions and verify independent actual liquid volume. If validity cannot be established, abstain and use independent verification before recommending repair. Applies directly to A23 packet uncertainty; TEC-01/03.

### P4 — Physics-based falsification with uncertainty
Goulet, J.A., Coutu, S., & Smith, I.F.C. (2013). Model falsification diagnosis and sensor placement for leak detection in pressurized pipe networks. Advanced Engineering Informatics, 27(2), 261–269. [DOI](https://doi.org/10.1016/j.aei.2013.01.001); [accepted manuscript](https://publications.polymtl.ca/2876/1/2013_Goulet_Model_falsification_diagnosis_sensor_placement.pdf).
Read abstract and model falsification/case-study sections of the accepted manuscript.
- **Result:** Retaining physically plausible leak scenarios under combined model/measurement error is an established method. Lausanne network case: 295 pipes, 263 junctions, simulated observations; measuring velocity in 14 pipes narrowed locations, with good detection expected at leak flows of 50 L/min or greater.
- **Transfer/limit:** Network-specific simulation, not measured detection at our 45–75 L/h building scale; no direct threshold transfer. Not all consistent states are the actual state.
- **Requirement:** Maintain a set of compatible explanations (normal use, refill, physical loss, measurement fault); exclude only those contradicted by qualified observations. Empty feasible set means incompatible evidence/model; conflicting actions mean abstention. Applies to A07/A10/A23.

### P5 — Uncertainty-aware sensor placement; challenge minimal sensors
Steffelbauer, D.B., & Fuchs-Hanusch, D. (2016). Efficient Sensor Placement for Leak Localization Considering Uncertainties. Water Resources Management, 30, 5517–5533. [DOI/full text](https://doi.org/10.1007/s11269-016-1504-6).
Read abstract, §2.7, results discussion, §5.
- **Result:** Pressure locations most responsive to leakage may also be strongly responsive to uncertain demand. Uncertainty shifts optimal locations and can require additional sensors. For their modeled 392-node network, the optimal set for N−1 sensors was not necessarily contained in that for N.
- **Transfer/limit:** Study concerns network sensor placement with single leaks; no universal power-law or proof of sequential sensing optimality.
- **Requirement:** Compare fixed evidence, sequential evidence and direct inspection by matched service and error regime; report attempts, cost, recall and abstention jointly. More accurate/additional sensors are allowed if necessary. Applies to A10/A22/A33; no unconditional sensor-reduction claim.

### P6 — An empirical conventional metering comparator
Luciani, C., Casellato, F., Alvisi, S., & Franchini, M. (2019). Green Smart Technology for Water (GST4Water): Water Loss Identification at User Level by Using Smart Metering Systems. Water, 11(3), 405. [DOI/full text](https://doi.org/10.3390/w11030405).
Read §§2–4, Tables 2–3 and case-study limitations.
- **Result:** 193 residential users retained from an Italian field laboratory; hourly flow and daily classification. Against an expert time-series benchmark, 24-hour zero-flow rule achieved 0.98 accuracy, 0.95 recall and 0.96 precision, versus 0.94, 0.99 and 0.73 for the 02:00–05:00 rule. False positives fell from 5,990 to 718 while false negatives increased from 199 to 880; classified days vary slightly due to missing records.
- **Transfer/limit:** Expert labels based on time-series review are not fully independent ground truth. Authors expressly note that their zero-flow rule fails for intermittent supply. Meter failures and missing data were excluded, not proof of robustness.
- **Requirement:** Include this as a named conventional time-series benchmark where supply permits; predefine handling of missing/invalid readings and intermittent-supply applicability. Use independent physical labels for A33, compare false alerts, true-fault recall, abstention/coverage and time-to-isolation rather than accuracy alone.

### P7 — Direct prior work on information value in water networks
López, E., & Alfonso, L. (2022). Methodology to Optimally Place Pressure Sensors for Leak Detection in Water Distribution Systems Using Value of Information. Journal of Water Resources Planning and Management, 148(8), 04022043. [DOI](https://doi.org/10.1061/(ASCE)WR.1943-5452.0001578); [IHE Delft abstract/introduction](https://ihedelftrepository.contentdm.oclc.org/digital/api/collection/p21063coll3/id/16569/download); [method excerpt](https://ihedelftrepository.contentdm.oclc.org/digital/api/collection/p21063coll3/id/16572/download).
Read publisher abstract and repository pages with leak size thresholds, detection score, prior belief, action costs and penalization; not entire paper.
- **Result at accessible scope:** Model-based pressure sensor placement in a Western European water district values information through its decisions and consequences, including detecting or missing leakage and unnecessary investigation. The authors report improved detection for their optimized placement relative to installed sensors.
- **Transfer/limit:** Not an experimental proof that WaterSense performs better; initial prior and some costs are assumptions. The same decision-theoretic concept is already published in water engineering.
- **Requirement:** For A33, define actions and consequences before measuring, estimate site-specific priors/error and all-in acquisition cost, compare fixed sensing and direct inspection. Our proposed distinction is building-level sequential evidence with tank state, intermittent supply, service and environmental safeguards and learning, not invention of VoI.

### P8 — Lifecycle burden of smart instrumentation
Hajibabaei, M., Oberascher, M., Shahangian, S.A., Gschösser, F., & Sitzenfrei, R. (2025). How sustainable is digitalization in urban water infrastructure? A life cycle assessment of the implementation of smart water meters. AQUA — Water Infrastructure, Ecosystems and Society, 74(10), 677–693. [DOI](https://doi.org/10.2166/aqua.2025.032).
Read publisher-indexed abstract and accessible goal/scope, lifecycle boundaries and scenario passages; direct full-page open was blocked.
- **Result:** Scenario LCA for planned Austrian smart-meter deployment includes device life, electricity supply and changes in water treatment, pumping, consumption/heating and wastewater. Leakage-only scenarios have limited climate benefits at short device life; effects depend on lifecycle assumptions.
- **Transfer/limit:** GWP-focused city scenario, not a complete multidimensional sustainability analysis or verified India outcome. Household hot-water mechanism is not automatically applicable to avoided cold-water overflow.
- **Requirement:** Compare equal essential service over a common horizon. Include local pumping/treatment and emission factors, added electronics, battery replacements, data/maintenance energy, material mass, repair/reuse and end-of-life routes. Leave unavailable metrics unquantified (ENV-03/04/10, CIR-01/02); do not credit all repair savings to monitoring.

### P9 — Human capability and persistence (existing reference [3])
Vivek, V., Malghan, D., & Mukherjee, K. (2021). Toward achieving persistent behavior change in household water conservation. PNAS, 118(24), e2023014118. [DOI](https://doi.org/10.1073/pnas.2023014118); [full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC8214704/).
Read study setting, intervention timeline and results (Figs. 3–4).
- **Result:** 120 dwellings in one affluent Bengaluru community, randomized four groups; 738 days of monitoring and five-week behavioral intervention, with observed persistence through long follow-up. Initially fixed condominium fee, followed by marginal pricing.
- **Transfer/limit:** Conservation behavior not diagnostic learning, one affluent site, no generalizable effect on independent engineering competence. Users could retain reports. Do not claim lower consumption is automatically desirable where essential access is inadequate.
- **Requirement:** A08's proposed delayed unassisted assessment is appropriate; use novel scenario tasks and comparison groups, score justification and safe action independent of guided tool use. Monitor essential service and equitable access.

## Engineering implications (proposed, not implemented)
1. Define interval liquid-volume conservation for one bounded time interval: R = V_in − V_use − ΔS − V_other_known, all in litres. Physical loss = leakage + overflow under the defined boundary. Let observed meter volume Y_in = V_in + b(m) + ε_in, where m is qualified operating regime, b(m) is regime-dependent systematic error (e.g. air registration), ε_in is remaining measurement error. Propagate the admissible set for b and other errors; do not assign numeric bounds without calibration. Conservative loss interval from the displayed 100/40/0 L example assumes bounded ±5 L readings and valid liquid sensing. If those assumptions fail, 45–75 L does not follow. Correct error before classifying; incompatible or unresolved/invalid measurements trigger independent inspection or abstention. No unqualified automatic shutoff.
2. Reliability: use reference collection with a qualified independent meter/volume method; test restart, stable supply, legitimate refill, variable demand, overflow, leak, sensor bias, missing/invalid observation and simultaneous causes where rig allows. Pre-register tolerances and holdout criteria in existing A33 protocol, not a new module.
3. Decision value: for a qualified probability model and feasible service-safe actions a, current expected cost is min_a E[C(a,θ)]; expected cost after an optional observation Y is E_Y[min_a E[C(a,θ)|Y]]. Difference is EVSI, excluding the all-in measurement price. Acquire when positive net value and the procedure meets non-economic service/safety constraints. Unknown probabilities require bounded/scenario or ambiguity-aware decisions, not a forced expected value. The existing A33 uniform 45–75 L/h rate and independent uniform test noise are sensitivity assumptions, not fitted distributions.
4. A24.1 has 27 defined indicators, not 27 validated measurements. Use P1/P2/P8/P9 to qualify service distribution, accounting boundary, lifecycle environmental and human outcomes. Do not aggregate away service failures or hide missing metrics.
5. Compare conventional immediate maintenance, existing-meter heuristic, fixed observations and adaptive observations with matched problems and independently confirmed truth. Measure actual leak/overflow cessation, costs and response time under equivalent service. A33's existing planned feasibility runs are not field results.

## Competition wording
WaterSense ONE applies established water-balance, uncertainty-aware diagnosis, and value-of-information principles to storage-dependent buildings. It is designed to distinguish legitimate filling and consumption from potential loss, recognize unreliable observations, and request further evidence only when needed for a justified decision. The proposed integration compares conventional repair, assisted diagnosis and selective instrumentation under equivalent essential service and lifecycle boundaries, while supporting independent human learning. Computational verification establishes conditional behavior; the comparative benefit and field performance remain to be tested.

## Status
Nine papers reviewed at the documented levels (six from full-text/accepted-proof sources using relevant sections; one verified abstract; two retrieved methodological/section excerpts). Literature supports the engineering rationale and identifies direct prior art; it does not establish novelty, physical validation, carbon savings, commercial success, or optimal sensing. Proposed qualification additions are recommendations for A33, not new implementation. No changes to the master, platform, experiment gates or results.
