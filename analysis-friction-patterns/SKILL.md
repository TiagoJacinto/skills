---
name: analysis-friction-patterns
description: "Analyze interaction friction and high-friction outputs to reduce follow-up clarification."
activation: manual
disable-model-invocation: true
disable-router-invocation: true
kind: [analysis]
scope: global
metadata:
  min_hours: 24
---

# Friction patterns and high friction outputs analysis

When a time window (`since` .. `until`) is provided by the caller, scope your inspection strictly to activity in that window. If invoked manually without a window, default to `7d`.

## Instructions

Analyze friction between the user's initial request and the output that satisfied him in the target time window (provided by the caller, or the past 7 days if none is given), identify consistent patterns or principles that emerge, and propose deterministic rules or standing directions so the user receives frequently requested outputs without having to question ask about or explain what he wants. Optimize for reducing repeated clarification and correction cycles so the resulting rules make those outputs reliably satisfactory on the first useful response.
