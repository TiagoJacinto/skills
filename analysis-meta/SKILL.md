---
name: analysis-meta
description: "Analyze execution history, existing analysis skills and scheduled tasks for recurring subjects that no recurring analysis covers to propose ready-to-run /schedule-analysis requests with subject, title, desired_outcome, optimization_objective, decision_criterion and (when more specific than default) proposal filled in."
activation: manual
disable-model-invocation: true
disable-router-invocation: true
kind: [analysis]
scope: global
metadata:
  min_hours: 24
---

# Meta analysis

When a time window (`since` .. `until`) is provided by the caller, scope your inspection strictly to activity in that window. If invoked manually without a window, default to `7d`.

## Instructions

Analyze execution history, existing analysis skills and scheduled tasks for recurring subjects that no recurring analysis covers in the target time window (provided by the caller, or the past 7 days if none is given), identify consistent patterns or principles that emerge, and propose ready-to-run /schedule-analysis requests with subject, title, desired_outcome, optimization_objective, decision_criterion and (when more specific than default) proposal filled in so each recurring gap worth ongoing review can be added with one user approval. Optimize for high-value, evidence-grounded analysis candidates that do not overlap so each candidate cites repeated occurrences, names the future behavior its findings would change, is distinct from every existing analysis skill and scheduled task, and is left unscheduled until the user approves it, with no candidate proposed when the evidence is weak.
