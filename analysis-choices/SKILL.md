---
name: analysis-choices
description: "Analyze recent user choices to propose high-confidence deterministic rules or standing directions."
activation: manual
disable-model-invocation: true
disable-router-invocation: true
kind: [analysis]
scope: global
metadata:
  min_hours: 24
---

# Choices analysis

When a time window (`since` .. `until`) is provided by the caller, scope your inspection strictly to activity in that window. If invoked manually without a window, default to `7d`.

## Instructions

Analyze choices i've made in the target time window (provided by the caller, or the past 7 days if none is given), identify consistent patterns/principles that emerge, and propose deterministic rules or standing directions so i don't need to repeat the same choices moving forward. optimize for precision so every skip would be of high confidence.
