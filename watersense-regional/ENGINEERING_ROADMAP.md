# WaterSense India — Master engineering laboratory roadmap

Revision 2026-12-13. This document reconciles the proposed seven-laboratory architecture with the existing investigation IDs; prior completed evidence is not renumbered. It is the repository implementation roadmap, not the BEEAH master application document.

## Canonical workflow
Regional intelligence → human-centred requirements → physical modelling → design generation → diagnostic evidence → comparative sustainability and economics → implementation, learning and monitoring.

## Investigation and acceptance ledger
| ID | Scope | Status |
|---|---|---|
| A01–A03 | Baseline computational evidence and research qualification | Preserved; limitations retained |
| A10 | Synthetic diagnostic and evidence sufficiency lab | Existing demonstrator; not field-validated |
| A11 | Weekly physical model, four design scenarios, evidence/budget screening and exports | Existing demonstrator |
| A12 | GIS interface and boundary intake | Partial: live mapping dependent on network; official geometry not qualified |
| A13 | Regional evidence integration | Partial: published aggregate data integrated; raw schedules and boundaries outstanding |
| A14 | Constrained finite-candidate design comparison | Bounded three-objective Pareto module; physical loss, new investment and end stock only |
| A15 | Lifecycle sustainability and economics | Pending verified energy, equipment, maintenance, cost and lifetime inputs |
| A16 | Implementation plan | Existing provisional report; complete specifications, commissioning, monitoring and learning protocol pending |
| A17 | Integrated verification and usability | Pending full browser and stakeholder validation |

## Scientific rules
- Local context is not a building-level observation. Maintain explicit provenance and missing-data status.
- Candidate set includes ordinary maintenance, repair, tank control and storage; no predetermined WaterSense winner.
- Preserve essential-service, storage and budget constraints. Refuse an unqualified design rather than invent data or relax safety/service requirements.
- Do not combine incomparable diagnostic and physical objectives. Do not claim field effectiveness from synthetic simulations.
- Qualified personnel must confirm design, plumbing, commissioning and maintenance feasibility.

## A14 scope and verification
Four physical scenarios from A11 are screened on evidence, quotation, budget, essential demand and terminal reserve. Minimize modeled physical loss and incremental investment while maximizing final stored volume. Pairwise weak dominance with a 1e-6 numerical tolerance and at least one strict improvement defines the non-dominated set. The baseline is a comparator, not authority to ignore a fault. Zero incremental cost is not zero lifecycle cost. Diagnostic assessment remains a separate evidence-acquisition action.

Tests executed in connector JavaScript: 18 passed (loss-cost tradeoff; unconfirmed cause exclusion; incremental baseline cost; unknown quote excluded; budget exclusion; essential demand exclusion; terminal reserve exclusion and empty front; strict dominance; equal objective vectors retained; terminal stock tradeoff retained; zero capacity expansion excluded; unknown cause prevents physical recommendation; inclusive budget and reserve limits; infeasible reference excluded; unknown objectives not fabricated; A11 A12 A13 scripts identical; UI hooks present; tested function embedded exactly). Pure function fixture tests and source integration checks only; no new browser or full physical regression run in this execution. A11–A13 script contents unchanged. The tested function is embedded unchanged. No global optimum, lifecycle ranking, field validation or measured savings claimed. Live website and CI status must be confirmed separately.

## Next acceptance gate
Qualify raw boundary and schedule archives without repeating failed retrievals unnecessarily. A15 should compare lifecycle scenarios only when site input provenance and complete cost boundaries are explicit. A16 should add a professional-review-ready report, and A17 should test the full workflow and independent users. Update the master BEEAH document only with verified capabilities and limitations.
