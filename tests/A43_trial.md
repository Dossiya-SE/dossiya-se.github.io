# WaterSense ONE | Candidate review

Baseline cf9ee8b683f494a6b2e624f92d12888d35f3f984. The original evidence archive fingerprint is asserted in a49_trial.py. Scope follows the proposal in PR #46. No production approval. Reviewers unassigned.

| Stage | Status | Evidence or reason |
|---|---|---|
| A43 | Testing | Five portfolio destinations and CSV session metadata. Existing JSON format preserved. Full versioned contract, zoom and assistive technology review remain open. |
| A44 | Testing | Fixed rooftop system, component selector, hourly volume, capacity and demand checks. No editable network or pressure verification. |
| A45 | Deferred | No demonstrated spatial task requiring extra rendering resources. |
| A46 | Deferred | No registered latency target or demonstrated bottleneck to justify another engine. |
| A47 | Testing | Python research fixture only. Four equiprobable locations, wrong action costs 100, independent binary observations. Expected losses 75 without testing, 55 after one optimal test and 11 with both. Synthetic INR only. Static state, fixed cash costs and external permission flags. No time varying service model, field calibration, UI integration or four strategy benchmark yet. |
| A48 | Deferred | No approved shared sensor pilot or qualified instruments supplied. |
| A49 | Testing | Local Chromium passed the commands below. Reference agreement does not establish field performance. |
| A50 | Blocked | Independent engineering and accessibility review, consented usability sessions, repeat assessment and release approval outstanding. |

## Reproduction

From the repository root with Python 3.11+, Playwright and CHROME set to a Chromium executable, run without Python optimization.

```sh
python tests/build_offline.py
python tests/studio_test.py
python tests/a47_trial.py
python tests/a49_trial.py
```

The studio suite checked 432 model cases and 12,960 hourly balances. The new suite checked navigation, keyboard time selection, the evidence fingerprint and an injected balance error at four widths on source and extracted files. A separate local portfolio harness checked 432 original cases and the walkthrough. That harness is outside the repository. Repeat on a clean checkout before release.

## Review request

Engineering reviewer should inspect the conservation check, test a plausible but ambiguous loss and verify the cost tree by hand. Accessibility reviewer should check keyboard order, zoom, screen reader output and status announcements. Use the A42 protocol for participant testing. Record failures and dispositions before authorizing release. Keep the baseline available for rollback.
