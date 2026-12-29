---
name: analysis-decisions
description: "Analyze decisions in recent execution history to calibrate future irreversible decisions."
activation: manual
disable-model-invocation: true
disable-router-invocation: true
kind: [analysis]
scope: global
metadata:
  min_hours: 24
---

# Decisions analysis

When a time window (`since` .. `until`) is provided by the caller, scope your inspection strictly to activity in that window. If invoked manually without a window, default to `7d`.

## Instructions

Analyze decisions in execution history in the target time window (provided by the caller, or the past 7 days if none is given), identify consistent patterns or principles that emerge, and propose deterministic rules or standing directions so future irreversible decisions produce better results. Optimize for evidence-based decision calibration so attributable decision failures are prioritized while interpretation and execution failures, uncertain attribution and editable artifacts are treated separately.
