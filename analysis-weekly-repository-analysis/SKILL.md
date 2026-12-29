---
name: analysis-weekly-repository-analysis
description: "Analyze repository logging practices and recurring engineering patterns in the past seven days to propose deterministic rules or standing directions."
activation: manual
disable-model-invocation: true
disable-router-invocation: true
kind: [analysis]
scope: global
metadata:
  min_hours: 24
---

# Weekly repository analysis analysis

When a time window (`since` .. `until`) is provided by the caller, scope your inspection strictly to activity in that window. If invoked manually without a window, default to `7d`.

## Instructions

Analyze repository logging practices and recurring engineering patterns in the past seven days in the target time window (provided by the caller, or the past 7 days if none is given), identify consistent patterns or principles that emerge, and propose deterministic rules or standing directions so identify recurring patterns and produce actionable proposals for the repository. Optimize for improve signal, context, privacy, and maintainability while minimizing noise and unnecessary changes so recommend only changes supported by repeated evidence in the incremental window and aligned with repository instructions.
