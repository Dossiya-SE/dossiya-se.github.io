# A12 — Geospatial evidence and release pipeline

Status: partial implementation; research demonstrator. A11 engine preserved byte-for-byte within the original script. A10 remains a separate diagnostic experiment.

## Gates

1. **Acquire:** Obtain official Survey of India or NWIC state/district data from the source catalog. Preserve original bytes and source URL, agency, release/revision, resolution and license or redistribution permission. Do not use scraped tiles as vector boundaries.
2. **Prepare:** In QGIS, verify source CRS and topology, transform to EPSG:4326 (longitude/latitude in GeoJSON), preserve stable administrative identifiers, and document any simplification and geometry loss. Keep the original archive separate. Do not change the official political boundary to match a third-party basemap.
3. **Qualify:** Run `python qualify_boundary.py boundary.geojson metadata.json --output qualification.json`. The metadata object requires `agency`, `source_url`, `revision`, `resolution`, `license_or_permission`, `expected_sha256`, `crs` (EPSG:4326). The expected SHA-256 must be independently established for the prepared derivative; preserve the source archive hash and processing history separately. Structure and hash checks do not establish legal permission, authenticity or topological validity.
4. **Review:** Compare topology, feature counts, names, administrative codes, coverage and border alignment with authoritative source documentation. Record review and permission before redistribution. Until this gate passes, use the local-only GeoJSON preview; no official polygons are shipped.
5. **Join regional data:** Join observations on verified administrative IDs and observation periods, retain units, spatial resolution, uncertainty, and source lineage. Missing observations remain missing. Published 2023 Delhi/Bengaluru study summaries are included; raw schedules have not been ingested. Other layers are catalog entries, not numerical observations.
6. **Design:** Use regional evidence to guide requirements, not to impute actual site demand, leakage, budgets, tariffs or supply intervals. Require building inputs and cause confirmation before provisional intervention screening. Preserve A11 calculations and A10 diagnostic scope.
7. **Verify:** `node --check gis.js`; rerun the A11 physical stress matrix, invalid input cases, geographic selection, unknown-region gate, local report export and mobile layout checks. Validate real Leaflet rendering, network tile delivery, overlay interactions and map attribution in an online browser before declaring GIS runtime acceptance.
8. **Release:** Commit the verified HTML, qualification utility and this pipeline under `watersense-regional/`. Check exact GitHub readback, Pages workflow result and live URL. Do not weaken existing portfolio checks. No automatic external data downloads or unreviewed vector publication.

## Source catalog

- Survey of India: https://surveyofindia.gov.in/pages/administrative-boundary-data-base-abdb-
- NWIC state GeoJSON catalog: https://nwdp.nwic.gov.in/dataset/state-boundary/resource/f039e721-132c-4a24-9e5e-07af03064b4d
- NWIC district catalog: https://nwdp.nwic.gov.in/dataset/district-boundary (catalog identifies 733 districts, update 2025-05-05; raw geometry not acquired).
- Leaflet 1.9.4: https://leafletjs.com/reference-1.9.4.html
- OSM: https://operations.osmfoundation.org/policies/tiles/ (normal interactive tiles, visible attribution, no bulk downloads, no offline prefetch).
- Meyer et al. (2023): https://doi.org/10.1016/j.scitotenv.2023.164393 ; replication data: https://doi.org/10.5683/SP3/QA0YQM.

## Acceptance evidence for this release

Local Chromium offline/fallback tests passed: 576 deterministic physical runs; five structural GeoJSON cases (one accepted and four rejected); city selection and other-region gating, geographic JSON export, invalid schedule rejection and mobile width. Original A11 script is identical. Real Leaflet/CDN/tiles, authenticated official polygons, raw regional dataset joins, topology and field results remain unverified. No global optimization or measured sustainability benefit is claimed. 
