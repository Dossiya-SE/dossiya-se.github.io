---
layout: research
title: Research Architecture
kicker: Seven-stage framework
description: A publication view of the research system from structural evidence to sustainable transformation.
permalink: /research/
---

## Current research

**Engineering of Power–Electrified Transportation Interdependencies for Resilience**

Transformer thermal inertia, EV charging demand, temperature-dependent constraints, extreme heat, and charging-service feasibility. Conservation-based dynamics, numerical verification, inverse problems, and uncertainty. Independent coupled-system validation remains open.

[Research evidence]({{ '/research-evidence.html' | relative_url }}) · [Thesis research]({{ '/thesis/' | relative_url }}) · [Mathematical methods]({{ '/methods.html' | relative_url }}) · [Computational laboratory]({{ '/lab.html' | relative_url }})

## Research framework

<div class="research-grid">
{% assign ordered_stages = site.stages | sort: "stage" %}
{% for stage in ordered_stages %}
  <article class="research-card">
    <p class="research-kicker">Stage {{ stage.stage }}</p>
    <h3><a href="{{ stage.url | relative_url }}">{{ stage.title }}</a></h3>
    <p>{{ stage.question }}</p>
  </article>
{% endfor %}
</div>

## System boundary

\[
\boxed{
\text{Python computes}
\rightarrow
\text{structured files preserve}
\rightarrow
\text{Jekyll organizes}
\rightarrow
\text{TypeScript visualizes}
}
\]

The Jekyll layer publishes research objects. It does not replace simulation, inference, optimization, or scientific verification.
