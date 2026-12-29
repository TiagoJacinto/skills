---
name: analysis-recurring-host-failures
description: "Analyze host health alerts and failed background services on this machine, including failures that returned after a repair to propose root-cause fixes (such as config, service unit or script changes) paired with post-repair verification checks."
activation: manual
disable-model-invocation: true
disable-router-invocation: true
kind: [analysis]
scope: global
metadata:
  min_hours: 24
---

# Recurring host failures analysis

When a time window (`since` .. `until`) is provided by the caller, scope your inspection strictly to activity in that window. If invoked manually without a window, default to `7d`.

## Instructions

Analyze host health alerts and failed background services on this machine, including failures that returned after a repair in the target time window (provided by the caller, or the past 7 days if none is given), identify consistent patterns or principles that emerge, and propose root-cause fixes (such as config, service unit or script changes) paired with post-repair verification checks so each recurring failure is fixed at its cause and a repair counts as done only after it holds. Optimize for fewer repeat failures of the same service so each proposal names a failure seen on at least two separate days, the earlier repair that did not hold, the cause supported by logs, and the check that would prove the fix, while one-off failures are only listed.
