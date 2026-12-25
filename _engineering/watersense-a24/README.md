# WaterSense ONE — A24.1 review release
Date: 25 December 2026. Competition scope: A24.1, not full A24.2/3.

## Use
Open release/index.html in a modern web browser. In the Explore workflow, read the existing meter, request storage, request independent legitimate-use readings, and click Simulate independent inspection. The sustainability assessment then appears below the original A23 comparison. The conventional repair comparator is financially unknown by default; explicitly load a hypothetical comparator or enter project assumptions. Enter an independently qualified emissions factor if applicable. Export a human-readable engineering report or JSON. Use the original learning module to complete the demonstration.

## Scope and provenance
- Immutable A23 baseline: SHA-256 edb9283948943299353facbbb5d4e7cdcb1f5dc6e6c428856944bc8fc43edefa; Git blob 87f9e17025d7a98839241acc5e9577825170545f; main commit 1595f5a58a0533a8d8cd9b1e14c440fe1d7e5155.
- A24.1 review blob 3428872e5644df1f27ba3802d1ab40597d110729; branch watersense-a24.1-review; commit d19db559e096a99418771a13f3cc33259261fc63; draft PR https://github.com/Dossiya-SE/dossiya-se.github.io/pull/44.
- All eight A23 scripts are preserved verbatim; A19 physical trace, A20 assessment and A23 fixture are reused. New code calls A23 directly; no new simulator.
- Stock and demand gates use 0.0001 L numerical tolerance. S1/S2 share the same idealized tank control bound. There is no measured incremental WaterSense benefit.
- 10 comparable weeks, rather than 52, explains A23 annual avoided withdrawal of 100.8 m³. 52 identical weeks would imply 524.16 m³; no claim that 52 weeks occurs. Added device power and maintenance are annual. The nonmodeled weeks and common existing costs are outside the defined accounting boundary.
- A23 assumptions: 15 m head, 55% efficiency, 0.5 W added power, 30 INR/m³, 8 INR/kWh, 200 INR/year maintenance, 1,000 INR installed capital, 5 years at 8% real discount. 2026 price year is an A24 illustrative convention. All are hypothetical or user-entered, not quotes. No assumed carbon factor. Conventional repair financial inputs remain unknown until entered.
- Annual cost and NPV are discounted in constant prices. Replacements are end-year (none at horizon); residual value excluded. Payback is first undiscounted end-of-year crossing, not discounted payback.
- 27 registry indicators cover environmental, economic, social, technical, resilience, circularity and institutional dimensions. Detailed material/circular/social/equity/governance/field-reliability metrics are explicitly unquantified. Partial Pareto objectives only modeled withdrawal, electricity and lifecycle cost; no aggregate sustainability score. S3/S4 remain out of scope.
- Visual design: restrained engineering workbench with plain tables, typography, clear units and evidence, minimal decoration, existing laboratory navigation retained.

## Reproducibility and verification
From the directory above release:
1. python release/build.py
2. node release/test_engine.cjs
3. python release/regression.py (requires Python Playwright and working Chromium at /usr/bin/chromium; adapt executable path if needed)
4. python baseline/test.py (same requirements; reruns archival A23 checks against A20)

80 Node checks passed, including original eight-script identity, prior A20 seven-script identity, actual A23 computational kernels, physical invariants, independent pump/discounted cost/replacement computations, missing and invalid values, scenario gates, sensitivity, and mock-DOM callback wiring. These are **not** an actual browser regression. The archived 39 A23 browser checks could not be rerun because Chromium binary was missing in this executor and opening a local file in the cloud browser was blocked. Desktop/mobile rendering and actual interaction testing remain pending, as do independent field validation and site data. Main is not updated; review PR is draft. The duplicate id 'diagnostic' exists already in A23 and is retained (no new static duplicate ids). Do not merge until full browser/visual checks pass.

## Contents
- release/index.html: self-contained candidate HTML
- release/a24.js and a24.css: new code
- release/build.py: deterministic integration
- release/test_engine.cjs and verification_engine.json: computational and mock-DOM checks
- release/example_assessment.json: reproducible example result; illustrative, unverified assumptions
- release/regression.py: original browser checks adapted to assert all eight baseline scripts preserved
- baseline/index.html, baseline/a20/index.html, baseline/test.py: verified source artifacts and archival browser test

## Repository verification
The repository's production candidate is `watersense-regional/index.html`. The source and tests in this directory are not published by Jekyll. With complete Git history and Python Playwright/Chromium installed, run `bash _engineering/watersense-a24/run_checks.sh`. It reconstructs exact pinned baseline blobs, checks the generated HTML equals the checked-out candidate, runs the 80 numerical and mock-integration checks, then executes the extended A23/A24 browser regression. The workflow runs on the pull request, with no secrets and read-only repository access. Successful CI results must be distinguished from field validation. The existing 80-check result was produced before the browser workflow; this new workflow's browser result is pending until GitHub reports it.
