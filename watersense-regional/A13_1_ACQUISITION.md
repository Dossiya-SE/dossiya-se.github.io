# A13.1 — Raw dataset acquisition and release gate

Date: 2026-12-13. Status: metadata qualified; raw data NOT acquired or accepted.

## NWIC district boundaries
- Publisher: National Water Data Portal (NWIC); catalog identifies Geological Survey of India as producer.
- Catalog: https://nwdp.nwic.gov.in/dataset/district-boundary
- Exact GeoJSON ZIP: https://nwdp.nwic.gov.in/dataset/6c1af675-1dec-4927-882c-c1ba9d73f76b/resource/8d9aa2e9-9806-4f26-a4ac-48ba21e9b96d/download/district_nwic_geojson.zip
- Catalog revision: 2025-05-05 07:23 UTC; 733 districts catalogued; GeoJSON, KML and SHP resources available.
- Portal copyright policy: https://nwdp.nwic.gov.in/footer/copyrightPolicy — accurate attributed reproduction permitted, excluding third-party copyrighted material. Resource-specific permission and any third-party restrictions not confirmed.
- Archive hash, feature count, geographic identifiers, CRS, validity and topology: not verified.

## Meyer replication archive
- Repository landing page: https://borealisdata.ca/dataset.xhtml?persistentId=doi:10.5683/SP3/QA0YQM
- DOI: https://doi.org/10.5683/SP3/QA0YQM
- V1.0, published 2023-05-26; 133 public files; original ZIP 101.0 MB; archival-format ZIP 101.2 MB (catalog displayed sizes).
- Includes original and transcribed schedules, processed long/wide schedules, code, census and spatially joined data. Article reports 3,278 schedules across both cities. These are published supply schedules, not measured building inflow time series.
- Catalog license: CC BY-NC 4.0 (https://creativecommons.org/licenses/by-nc/4.0/). Noncommercial research use with attribution; commercial reuse requires separate permission unless another applicable right permits it. Public redistribution in WaterSense's commercial pathway remains on hold. Individual file terms must be checked.
- Catalog ReadMe.md file ID 448028, MD5 8ba49c78bbb2d6023e6170ccd253c692; LICENSE.txt file ID 448024, MD5 a6376512a3a63b0cd57dfcdbdff067ce. Neither file's bytes retrieved or verified.
- Independent catalog: https://datasetcatalog.nlm.nih.gov/dataset?q=0000122764
- Associated paper: https://doi.org/10.1016/j.scitotenv.2023.164393

## Executed acquisition checks
NWIC catalog and copyright policy, Borealis landing page and NLM catalog were accessible. Direct NWIC ZIP and Borealis file/API access failed; local HTTPS requests reported DNS resolution failure. Searches of available project files and Drive by the exact archive-name terms returned no matching files. No raw bytes were recovered. No hashes have been calculated from the archives.

## Intake and acceptance sequence
1. Obtain original archives from source pages; retain unchanged in restricted research storage. Record retrieval date, source URL, version, byte count and SHA-256; compare supplied per-file checksums where available. Do not execute archived code.
2. Inspect archive entries safely; reject traversal, symlink and oversized extraction risks. Read actual license, schema, README and source metadata.
3. For geography: establish source CRS, valid coordinate transform to WGS84, polygon structure/topology, administrative IDs, duplicates and missing/ambiguous districts; reconcile with the dated catalog and authorized boundary reference. Run existing qualify_boundary.py structural gate on a documented derivative; never infer its expected digest or assert publication permission from structural tests.
4. For schedules: identify source files, units, observation dates, time zone, day conventions, recurrence and location keys; distinguish planned delivery from measured service. Verify original-to-processed transformations, duplicates, invalid intervals and reported count of 3278 before constructing weekly availability masks. Preserve missing values; do not silently infer continuous or zero service.
5. Review permitted uses and geographical joins independently. Keep research-only data separate from public or commercial deployment. Integrate only reviewed derivatives with provenance and explicit scope; do not change building parameters from regional records alone.

## Release decision
A13.1 is blocked at raw-byte acquisition. No official geometry, actual schedule record, empirical simulation or new regional design recommendation is accepted. A11–A14 and the public page are unchanged. Next action: obtain the two ZIP files via their catalog download controls and provide them to the research workspace. No further repeated network requests in this environment until access changes.
