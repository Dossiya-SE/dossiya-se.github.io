# WaterSense ONE | Algorithms and release policies for A43 through A50

Proposed specification for review. All acceptance criteria below are prospective. No new solver, service or field result is claimed.

Start with [the studio](../watersense-regional/one/studio.js), [browser tests](studio_test.py), [offline build](build_offline.py) and [participant protocol](WaterSense_A34_A42.md). Preserve the existing portfolio and calculation paths until replacements pass regression tests.

## Execution policy

```text
freeze baseline commit, input fixtures, environment and expected outputs
implement A43, then A44 using the existing JavaScript model
if spatial interpretation requires depth, trial A45
if measured solver latency exceeds a registered target, trial A46
develop A47 independently against the same versioned fixtures
if an approved sensor pilot requires shared ingestion, trial A48
run A49 on each change and A50 on each release candidate
if any required check fails or lacks evidence, keep the affected feature off
```

Record owner, reviewer, rationale, commit, evidence link and status for each milestone. Allowed states are proposed, testing, blocked, passed and deferred. A deferred module remains unavailable. Document why it was deferred. No silent fallback between measured and simulated data.

**Shared contract.** Every scenario carries schema version, scenario ID, revision, source class (synthetic, imported or observed), time origin, interval, units, uncertainty type, service limits, budget and model version. Each result records its input revision, engine, assumptions, quality flags and time series. Use L, L/h, hours, kWh, kg CO₂e and INR internally for the building ledger. Convert at boundaries, record exchange rate and date, and rank before rounding. Distinguish operational CO₂ from lifecycle CO₂e. Preserve original readings. Reject unknown schemas, inconsistent units, impossible bounds and nonfinite values. Missing data are never zero by default.

## A43 | Professional interface | JavaScript

```text
resolve route and mode from existing links or default to Overview
offer Overview, Laboratory, Scenarios, Research and Documentation
on input change increment revision and clear stale recommendations
validate active fields and dependencies
if invalid, identify field, explain correction and disable result export
else compute once, discard late responses and render one shared result
if essential service is uncertain or breached, show escalation before cost
on export include assumptions, units, provenance and unresolved findings
```

**Policy.** Keep Guided, Engineering and Research deep links. On desktop use inputs, system view and decision panels. On mobile present inputs, a direct jump to the decision, then optional detail. Use white #FFFFFF, navy #102F40 for structure, teal #007C83 for actions and sky #38BDF8 for water. Pair warnings with words and symbols. Support keyboard focus, reduced motion, text alternatives and zoom. Adopt TypeScript or React incrementally only when required for maintainability.

**Gate.** At 320, 375, 768 and 1440 px verify navigation, focus, error recovery, scenario round trip, offline operation and identical rankings in USD and INR. Target contrast of 4.5 to 1 for normal text. Test keyboard and screen reader tasks manually.

## A44 | Interactive 2D system | JavaScript and SVG

```text
validate unique component IDs, connections and tank capacity
read hourly records from simulate, never recalculate flows in the renderer
for each interval with volumes in litres
    residual = start + inlet - delivered - leak - spill - end
    reject if abs(residual) exceeds tolerance or end outside [0, capacity]
    verify requested demand = delivered + unmet within tolerance
on time selection synchronize tank fill, flow arrows, chart and ledger
on component selection show source, units, uncertainty and relevant records
```

**Policy.** Keep simulated physical loss distinct from a measured balance gap. A measured gap equals inlet minus use minus storage change over the same interval. With bounded input errors, sum absolute bounds for a conservative interval. If zero is plausible, leave loss unresolved. Positive gaps alone cannot identify a location. Label unmodelled pressure and unknown flows explicitly. Animation conveys direction only unless a scale is provided.

**Gate.** Reconcile every hourly row within 1e−7 L on the existing fixture scale. Test a 100 L inlet, 40 L use and unchanged storage with ±5 L per reading. Expect 45 to 75 L unexplained. With a 60 L storage increase expect an interval containing zero. Verify no flow animation on a zero flow path.

## A45 | Optional 3D building | JavaScript and Three.js

```text
start in accessible 2D mode
if user requests 3D and graphics support exists, load local scene assets
bind each mesh to a validated component ID
for each selected time use the same immutable A44 record
    compute water height from the tank geometry or label schematic
    synchronize camera selection, labels and accessible table
on pause, hidden tab or reduced motion stop animation
on context loss restore 2D at the same time and selection
dispose unused assets when leaving the view
```

**Policy.** No second physics engine. Use volume fraction as height fraction only for constant cross section. No inference of pressure from animation. Preserve offline use and avoid mandatory graphics downloads.

**Gate.** Compare empty, half full and full tanks across both views. Test unavailable graphics, offline fallback and repeated mode changes. Retain 3D only if a registered spatial task improves without additional critical errors.

## A46 | Optional numerical engine | C++ and WebAssembly

```text
profile JavaScript on declared devices and network sizes
freeze latency target, solver scope, boundary conditions and tolerances
if target already met, defer port
convert ledger units to solver units and validate network connectivity
for each interval split at control changes and tank limits
    solve junction continuity and signed link head relations iteratively
    stop at residual tolerance or declared iteration limit
    if singular, infeasible or unconverged return diagnostics without ranking
    integrate accepted flows, check storage and return values in ledger units
run browser solver in a worker and reject obsolete revision IDs
```

**Policy.** Declare friction law, pump curves, demand model and head datum. Distinguish pressure deficient service from satisfied demand. Never substitute the hourly tank model for a failed network solve. Preserve the original offline screening option separately.

**Gate.** Compare native and Wasm results with analytical cases and matched EPANET fixtures. Freeze flow and head tolerances separately before testing. Check disconnected nodes, reversed flow, empty tanks, invalid curves and nonconvergence. Report startup, memory and median and 95th percentile runtime including data transfer.

## A47 | Sequential measurement and optimization | Python

Let b denote the current probability distribution over faults, B the remaining budget and h the remaining measurement opportunities. Define R(b,B) as the smallest expected discounted lifecycle cost among affordable interventions meeting essential service constraints. Include direct repair and a reviewed referral option. If none is feasible, stop and escalate.

```text
V(b,B,h):
    if essential service at risk, return ESCALATE
    if no feasible intervention or referral exists, return ESCALATE
    best = R(b,B), action = best feasible intervention
    if h == 0, return best and action
    for each feasible measurement m with acquisition cost c <= B
        skip if delay violates service limits
        predict outcomes y from registered prior and observation likelihood
        for each outcome with positive probability
            update belief by Bayes rule, including state changes during delay
            remaining = B - c - incremental cash spent during delay for y
            if remaining < 0, reject m
            future[y] = V(updated belief, remaining, h-1)
            if future[y] requires escalation, reject m
        score = c + expected incremental delay loss
                + sum over positive probability outcomes of P(y) * future[y].cost
        if score improves best beyond numerical tolerance
            best = score, action = measure m
    return best and action
execute only the next simulated step, then re-evaluate with new evidence
```

**Policy.** Use the same horizon and price basis throughout. Charge each cost once. B covers actual spending, track any additional cash outlay during delay separately and deduct it before recursion. Treat service violations as exclusions. If a branch has no feasible continuation, exclude the measurement. With unsupported probabilities report bounds and sensitivity instead of expected value. Report water, energy, emissions, equipment use and service separately. Retain the stopping action on ties.

**Gate.** Verify zero budget, zero horizon, an uninformative test, a dominant repair, and a case where the second reading changes the choice. Check against exhaustive enumeration on small decision trees. Compare conventional inspection, fixed sensing, information gain and decision value on matched held out cases with identical resources. Record unresolved cases and independent evaluation costs.

## A48 | Optional sensor ingestion | Go

```text
receive read only MQTT or HTTPS event
authenticate device and authorize site, channel and topic
validate size, schema, timestamp, sequence, units and calibration status
deduplicate by site, device, session and sequence
quarantine conflicting duplicates, invalid or late events for review
persist accepted event and quality flags before acknowledgement
align clocks and integrate valid flow over elapsed time
mark gaps, stale data and unqualified intervals unavailable
publish authorized summaries through REST or WebSocket
on disconnect show last valid timestamp and suspend live conclusions
```

**Policy.** Separate the Go service from static hosting. Use encrypted transport, least privilege, bounded queues, rate limits and retention limits. Keep credentials, personal data and raw site records out of GitHub and browser bundles. No pump or valve commands. Require site authorization, calibration evidence and independent reference instruments before pilot use.

**Gate.** Replay synthetic duplicates, clock drift, missing samples, expired calibration, restart and cross site access attempts. Expect no double counting, no cross site disclosure and no simulated replacement for missing observations. Constant 100 L/h over 10 seconds must integrate to 100 × 10 / 3600 L.

## A49 | Integrated verification | All enabled components

```text
pin versions, fixtures, seeds, comparator and acceptance criteria
run baseline browser suite and repeat with extracted offline package
compare enabled engines on equivalent inputs and physical boundaries
check units, balances, service, uncertainty, discounting and currency
inject failures and confirm that stale outputs cannot be exported as current
archive deviations, test logs, exclusions and independent reviewer decision
block promotion if any required check fails or was skipped
```

**Policy.** Reuse the existing 432 research comparisons and 12,960 hourly checks. Store new expected values independently of the implementation. Separate numerical verification, human usability and physical validation. For paired strategy trials register primary cost difference, practical margin, power, missing outcome rules and multiplicity before confirmation. Report paired uncertainty intervals and failures.

**Gate.** Require reproducible results from a clean checkout and review of every unexplained discrepancy. Existing tests alone cannot qualify a new solver or sensor.

## A50 | Usability and release | Human review and GitHub

```text
prepare isolated candidate and retain last working release
obtain consent and run the A42 tasks without coaching
record completion, time, assistance, interpretation and unsafe decisions
if critical misunderstanding occurs, revise and retest
confirm review of the exact candidate SHA and required checks
publish only approved scope, verify public links and offline downloads
if a critical regression appears, restore last working version and verify
```

**Policy.** Start with five facility managers for exploratory feedback. Include residents and engineers separately. Do not publish participant records. Test unaided recall after 14 days. Set task success targets before recruitment. Label simulations clearly. A public simulation release grants no field or commercial approval.

**Gate.** Log release SHA, scope, test evidence, reviewer, remaining limits and rollback owner. Verify Overview, all lab modes, evidence, exports and offline launch. Keep live sensors disabled until separate physical and data governance approval.
