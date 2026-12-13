# A13 — Regional geospatial evidence qualification

Date: 2026-12-13. Status: PARTIAL, published-summary integration only.

## Inputs and provenance
See a13-regional-evidence.json for exact sources, observation dates, scales, values, access limits and explicit city-to-context mappings. Official 2025 groundwater volumes were cross-checked against the 5 February 2026 parliamentary release. The published percentages were preserved; rounded volume ratios were checked using rounding intervals, not treated as exact replacements. The November 2024 monitoring summary combines three districts and cannot be assigned to Bengaluru alone.

## Acquisition gates
- NWIC district catalog revision 2025-05-05, 733 listed districts; direct district ZIP download failed (runtime DNS; web resource inaccessible). No geometry, topology, license or completeness acceptance.
- Meyer et al. 2023: publication summary verified; 3,278 schedules across both cities, 0.5–168 h/week, relative continuity and storage burden confirmed. DOI and Borealis API inaccessible; no raw data ingested, no empirical simulation.
- India-WRIS/IN-GRES and official regional data remain future raw-data acquisition routes. No unqualified geometry published.

## Integration and verification
- A11 physical and decision script unchanged byte-for-byte. A12 catalog wording updated to reflect A13; map mechanics unchanged.
- Embedded JSON equals canonical snapshot. Reference-city mapping explicit, unknown region remains unknown. All A13 numerical/context checks (19) passed in connector JavaScript. Check list: version; three spatial aggregates; India scale; India numeric domain; India extractable resource; India stage consistent with displayed rounding; Karnataka scale; Karnataka numeric domain; Karnataka extractable resource; Karnataka stage consistent with displayed rounding; Delhi scale; Delhi numeric domain; Delhi extractable resource; Delhi stage consistent with displayed rounding; well monitoring rounded fraction; schedule range; study count; boundary catalog count; explicit city lookup; unknown stays unknown.
- A13 displays regional and national summaries and adds source records to local TXT and JSON exports through the existing render wrapper. No site input assignments and no change to decision rules.
- No new full browser or physical regression suite run in this execution; direct live URL DNS failed. Verify deployment independently before claiming live availability.

## Acceptance
Published regional summaries: PASS. Administrative geometry, raw historical schedules, district-level joins, empirical simulation, optimization: NOT ACCEPTED. No field validation or measured savings.
