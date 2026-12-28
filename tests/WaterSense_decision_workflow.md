# WaterSense ONE | From a water discrepancy to a verified decision

Proposed revision to the A43 through A50 plan. This document specifies work for review. It does not change production or certify usability. Start with the building manager responsible for a shared tank. Success means the manager can explain what is known, what remains uncertain, the next justified action and how to check it.

## P1. Assign each item one purpose

The current [homepage](../watersense-regional/one/index.html) asks visitors to choose a technical mode and presents an investment result before establishing the cause. The [quick calculator](../watersense-regional/one/model.js) ranks rounded USD values. The [studio](../watersense-regional/one/studio.js) compares unrounded INR values with a numerical tolerance and tests the flow range. The modes retain separate state. Resolve those differences before polishing visuals.

~~~text
for each heading, paragraph, control, chart and link
    identify the user, current question, evidence and decision it changes
    if mandatory limitation or service warning, keep beside the affected action
    else if no decision or verification purpose, remove from the interface
    else if duplicate, retain one authoritative explanation and link to it
    else if needed for the next step, show now
    else if used to change assumptions, move to Engineering
    else move to Evidence
for each screen
    write a question in the user's words
    give the finding, uncertainty, next action and reason in that order
    expose calculations on request and keep one primary action
    check every quantity against the current scenario and model revision
~~~

| Destination | What to write | Why and how |
|---|---|---|
| Investigate | What happened? What should I check next? | Start with the building problem. Ask only questions that affect the next decision. |
| Engineering | Which options meet demand and what do they cost? | Put the building model, sensing schedules, scenario comparison, regional tools and advanced assumptions here. Open the current case by default. |
| Evidence | What supports the recommendation? | Group methods, limitations, validation status, downloads, pilot budget and research results. State source, version and boundary beside each claim. |

Keep the brand as a home link. Preserve links to #lab, #comparison, #evidence and studio.html#guided, #engineering and #research through a route map. The first two homepage anchors open investigation and engineering comparison respectively. Research opens engineering analysis. Preserve browser Back, refresh of the route, keyboard focus and local file navigation. Never put readings in URLs.

## P2. Write the homepage

**Navigation**   Investigate · Engineering · Evidence

# Find the cause before deciding what to repair.

Check where water may be going, what you still need to measure and which repairs can keep water available to residents.

**Primary action**   Start an investigation

**Illustration caption**   One simulated hour. The tank received 100 L, residents used 40 L and storage stayed constant. Where did the remaining 60 L go?

**Secondary link**   Review the scientific evidence

**Status**   Computational prototype. Physical validation is pending.

Keep the original tank drawing with a dashed line labelled “Unexplained”. Give the same information in text. Do not depict a confirmed leak. Use that example once. Carry it into the investigation only if the user chooses the example. Keep the homepage free of sliders, investment rankings, budgets, equations and tool directories.

## P3. Connect the investigation

| Step | Onscreen question and action | Why and implementation |
|---|---|---|
| Observe | “What changed in your building?” Choose “Use the example” or “Enter readings”. | Separate synthetic data from user entries. Ask for interval, inlet, legitimate use, storage change and measurement bounds. Offer “Unknown”. |
| Diagnose | “Can the readings explain the difference?” Show “Check the tank level” when storage is missing. | A filling tank can explain an apparent loss. Ask for the same start and end times before inferring a discrepancy. |
| Protect | “Can residents still get essential water?” Choose “Check service”. | Record minimum demand, reserve, duration and constraints for affected groups. Treat unknown service as unresolved. Screen urgent concerns immediately on entry. |
| Compare | “Which options keep water available?” Choose “Compare feasible options”. | Show exclusions and reasons. Compare direct repair, ongoing monitoring and intermittent sensing. Include redesign only when equivalent data exist. |
| Decide and verify | “What would confirm the repair worked?” Choose “Save verification plan”. | Identify the responsible person, baseline, expected change, review date and independent follow up reading. Keep the case open until checked. |

**Shared case contract**

~~~text
case = {schemaVersion, id, revision, source, boundary, interval, timezone,
        observations[], assumptions[], constraints, alternatives[],
        evidence[], modelVersion, decisions[], verification[]}
observation = {quantity, value, unit, timeWindow, source, quality,
               errorType, errorBound, instrument, calibrationStatus}
on edit or import
    validate schema, units, timestamps, physical bounds and dependencies
    preserve raw input and distinguish unknown, zero and assumed
    increment revision and invalidate dependent results and exports
    transfer only fields with matching quantity, time basis and boundary
    show transferred fields, exclusions and reasons for confirmation
    recompute once and discard responses for obsolete revisions
    keep previously saved decisions as history with their input revisions
~~~

One hour of unexplained volume is not evidence of recurring overflow. Never prefill a fault rate from the gap. Require independent cause evidence, measured duration and a justified recurrence assumption for a case specific projection. Otherwise offer an explicitly separate hypothetical scenario. Keep old JSON readable through a versioned migration. Ask before replacing a case. Default to local memory. Export an anonymous case on request.

## P4. Use one calculation and one decision policy

Extract pure functions from studio.js for input qualification, water balance, service checks, lifecycle evaluation and ranking. Retain the old calculator as a frozen regression fixture outside the user flow. Both quick and detailed views must consume the same result object. Keep an independently implemented Python reference.

~~~text
if immediate service concern, suspend comparison and refer for authorized review
if a required reading is missing, ask for the next relevant observation and stop
integrate rates across aligned timestamps and flag gaps
gap = inlet volume - legitimate use - (end storage - start storage)
bound = inlet bound + use bound + storage change bound
if storage change uses two level readings, propagate both through tank geometry
if no justified bounds, report unqualified uncertainty and withhold a firm diagnosis
if gap + bound < 0, reconcile clocks, meters and missing inflows
else if gap - bound <= 0, report that zero loss is plausible
else report unexplained volume and request independent localization
if cause unresolved, allow only a labelled simulation of possible interventions
exclude alternatives with unmet essential service, reserve or mandatory limits
hold any option with unknown critical constraints for review
if no feasible option remains, return reasons and escalate
for each feasible option under the same service and time horizon
    compute discounted costs, physical changes and uncertainty relative to baseline
    charge equipment, measurement, installation, maintenance and delay once
    compare full precision INR values before presentation conversion
    test whether any competing option reverses the ranking within admitted bounds
if ranking changes or ties occur, display the uncertainty and switching condition
else report the lowest financial cost under stated assumptions and trade-offs
never execute equipment controls or infer intervention success from diagnosis
~~~

Only use endpoints to certify ordering when pairwise differences are affine or proven monotone on the interval. Otherwise bound the full domain or label sensitivity as sampled and inconclusive. A numerical tolerance is not a practical benefit threshold. Reject unsupported responses later than direct repair. Keep direct repair as a reference even when its affordability is unknown, without declaring it affordable.

**When to measure.** First ask whether the observation could change a feasible decision. With qualified probabilities and likelihoods, evaluate the best expected cost of stopping versus measuring and acting on outcomes. Include acquisition and delay once. Respect remaining cash, time and service in every branch. Stop on ties. Without probability evidence, give a switching threshold or range and explain what to verify. Do not present the A47 synthetic trial as a calibrated field policy.

**Reference copy for the comparison**

> The financial choice depends on the overflow rate. At 60 L/h, intermittent monitoring saves an estimated $2.02 over five years. Across 45 to 75 L/h, it could cost $0.96 more or save $4.99 compared with direct repair. Check the overflow rate and response time before spending money.

Recalculated synthetic fixture, using 10 incidents per year, 15 hours gained, 10% active time, zero extra delay, standby and communications, 0.5 W active power, five years, 8% discount, 500 INR equipment, 100 INR annual maintenance, 30 INR/m³, 8 INR/kWh, 0.07442535686403495 kWh/m³ and 92.31 INR per USD. Equivalent service assumed. Annual water saved W = 0.15q m³ for q in L/h. Annual net electricity saved E = 0.07442535686403495W − 0.438 kWh. USD benefit = ((30W + 8E − 100)(1 − 1.08⁻⁵)/0.08 − 500)/92.31. Bounds are not probabilities.

## P5. Make sustainability visible at the decision

| Dimension | Where to apply it | What to show |
|---|---|---|
| Environmental | Observe and compare | Water and net electricity per year, operational emissions, separately scoped embodied impacts |
| Economic | Compare | Upfront cash, affordability, maintenance, discounted cost and interval |
| Social | Protect | Essential access and affordability by affected group, including missing data |
| Technical | Diagnose | Calibration, uncertainty, reliability and unresolved causes |
| Resilience | Protect | Hours below reserve, unmet litres and recovery time |
| Circularity | Compare | Repair, reuse, replacement count and material burden |
| Institutional | Verify | Authorized owner, maintenance schedule, evidence access and retention |

Apply mandatory conditions first. Show feasible alternatives side by side and flag dominance only on comparable, complete indicators. Keep unknown impacts visible. Never aggregate incompatible units into one sustainability score. If priorities conflict, explain the trade and leave the choice to the authorized person.

Use one aligned water balance drawing, a storage timeline with a labelled reserve line and an interval plot centred on zero financial benefit. Supply plain text, units, time horizon, baseline and a data table for each. Use navy for text, teal for actions, sky blue for water and white for background. Pair status colors with labels. Show assumptions on demand. Keep critical limitations beside the result.

**Verification record.** Compare matched demand, supply and storage conditions before and after intervention. Record independent measurements, uncertainty, service continuity and recurrence. Mark verified only if prespecified criteria pass. Otherwise show inconclusive or unsuccessful and reopen the investigation.

## P6. Test comprehension and accessibility

Use the [existing participant protocol](WaterSense_A34_A42.md). Start with five consenting managers, then test residents and engineers separately. Ask participants to investigate a refilling tank, interpret an ambiguous financial result and respond to a service deficit without coaching. Record time, errors, assistance, abandonment and explanation in their own words. Repeat with changed inputs after 14 days. No participant data in GitHub.

Proposed pilot target for approval before recruitment is four of five managers completing the core case unaided within five minutes and zero unsafe interpretations. Any unsafe interpretation blocks release. Report counts and failures. A pilot cannot certify population performance.

Verify keyboard only use, visible focus, programmatic labels, error recovery, screen reader announcements, reduced motion, 200% zoom and 320 CSS pixel reflow. Check WCAG 2.2 AA contrast including controls. Record manual and automated evidence separately.

## P7. Regression and release

1. Freeze current source, test fixtures, evidence archive fingerprint and baseline outputs. Create a feature branch. Write failing regression cases before changing navigation.
2. Implement the shared contract and pure calculations before wiring the revised screens. Update offline packaging and both old and new route tests together. Preserve model inputs and document intentional presentation changes.
3. Run tests/build_offline.py, tests/studio_test.py, tests/a47_trial.py and tests/a49_trial.py. Extend coverage for each case below. Test source and extracted archive without a network. Retain original portfolio cases as numerical fixtures after removing its calculator.
4. Require calculation parity, accessible task completion, independent engineering review and explicit approval of the release commit. If evidence is missing, leave the candidate in draft. After approval deploy, check public routes, exports, downloads and mobile flow. Restore the last working version on a critical regression.

| Regression case | Required outcome |
|---|---|
| 100 L in, 40 L used, storage up 60 L | Zero central discrepancy |
| Same readings, unchanged storage, three ±5 L bounds | 45 to 75 L unexplained, cause remains open |
| Missing storage, incompatible timestamps or unknown duration | Request evidence, no automatic annual projection |
| Reserve breach despite lower cost | Exclude that intervention |
| 45, 60 and 75 L/h reference cases | −$0.96, +$2.02 and +$4.99. Range crosses zero |
| Change USD to INR or litres to cubic metres | Same feasible set and decision |
| Modify upstream reading after comparison | Previous conclusion invalidated |
| Corrupt ledger or unsupported delay | Block ranking and result export |
| Navigate back, reopen old JSON or work offline | Preserve qualified inputs and disclose migration limits |

Design references supplied for review include [ISO 9241-210](https://www.iso.org/standard/77520.html), [GOV.UK user needs](https://www.gov.uk/guidance/content-design/user-needs), [progressive disclosure](https://www.nngroup.com/articles/progressive-disclosure/) and [WCAG 2.2](https://www.w3.org/TR/WCAG22/). No certification is implied.
