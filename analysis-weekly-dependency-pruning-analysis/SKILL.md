---
name: analysis-weekly-dependency-pruning-analysis
description: "Analyze repository dependencies to propose deterministic rules or standing directions."
activation: manual
disable-model-invocation: true
disable-router-invocation: true
kind: [analysis]
scope: global
metadata:
  min_hours: 24
---

# Weekly dependency pruning analysis analysis

When a time window (`since` .. `until`) is provided by the caller, scope your inspection strictly to activity in that window. If invoked manually without a window, default to `7d`.

## Instructions

Analyze repository dependencies in the target time window (provided by the caller, or the past 7 days if none is given), identify consistent patterns or principles that emerge, and propose deterministic rules or standing directions so identify unused, duplicate, and unnecessarily heavy dependencies and propose safe removals. Optimize for reduce dependency footprint, bundle size, and install time so recommend only changes supported by repository usage and measurable build/install impact.
