# Dossiya Dakou — Research Portfolio

[Portfolio](https://dossiya-se.github.io/) · [Research laboratory](https://dossiya-se.github.io/lab.html) · [ORCID](https://orcid.org/0009-0004-1071-9948)

Mathematical and computational research on interconnected physical systems, with emphasis on power–electrified transportation interdependencies, thermal dynamics, operating constraints and uncertainty.

## Scientific demonstrations

The browser laboratory includes:

- A reduced-order infrastructure dynamics model and service-feasibility demonstrations.
- Inverse-problem and Monte Carlo uncertainty experiments.
- Differential-geometry computations involving Frenet frames, sphere metrics, Gaussian curvature, geodesic integration and Laplace–Beltrami heat flow.
- A generalized infrastructure viability geometry demonstration.

These are numerical and educational demonstrators, not calibrated field models, validated digital twins or independent evidence of engineering performance. The generalized viability example does not expand the current thesis boundary.

## Research and evidence

The [public evidence registry](research-evidence.json) distinguishes application-reported achievements, historical research computations and commit-specific benchmark verification. Historical transformer evaluations are retained as separate configurations.

[Research evidence](https://dossiya-se.github.io/research-evidence.html) · [Projects](https://dossiya-se.github.io/projects.html) · [Mathematical methods](https://dossiya-se.github.io/methods.html) · [Academic profile](https://dossiya-se.github.io/academic.html).

The public repository atlas is a navigation tool; its links do not represent causality or scientific importance. Restricted source records are not published.

## Implementation

| Path | Purpose |
|---|---|
| [index.html](index.html) | Academic homepage |
| [lab.html](lab.html) | Interactive experiments |
| [assets/model.js](assets/model.js) | Reduced-order dynamics |
| [assets/app.js](assets/app.js) | Browser interaction |
| [research.json](research.json) | Research metadata |
| [mathematical-art/](mathematical-art/README.md) | Figure sources and reproducibility |
| [tests/](tests/) | Numerical and software checks |

## Reproducibility

Run from the repository root:

```bash
npm test
npm run verify
npm run verify:dg
npm run verify:f14
npm run verify:math-art
npm run audit:production
```

These checks cover numerical invariants, figure reproduction, rendering, public evidence consistency and deployed content. Software and numerical verification are distinct from empirical validation.

[Scientific limitations](RESEARCH_RIGOR.md) · [References](REFERENCES_2026.md) · [GitHub Actions](https://github.com/Dossiya-SE/dossiya-se.github.io/actions) · [GitHub profile](https://github.com/Dossiya-SE) · [LinkedIn](https://www.linkedin.com/in/dossiya-dakou-/).
