---
name: analysis-loaded-skill-failures
description: "Analyze skill runs where the skill was loaded but its instructions were skipped, contradicted, overridden or impossible to follow to propose targeted edits to the failing skill files, or mechanical hooks or scripts where code enforcement fits better."
activation: manual
disable-model-invocation: true
disable-router-invocation: true
kind: [analysis]
scope: global
metadata:
  min_hours: 24
---

# Loaded skill failures analysis

When a time window (`since` .. `until`) is provided by the caller, scope your inspection strictly to activity in that window. If invoked manually without a window, default to `7d`.

## Instructions

Analyze skill runs where the skill was loaded but its instructions were skipped, contradicted, overridden or impossible to follow in the target time window (provided by the caller, or the past 7 days if none is given), identify consistent patterns or principles that emerge, and propose targeted edits to the failing skill files, or mechanical hooks or scripts where code enforcement fits better so skills that agents load are followed as written or corrected at the exact instruction that fails. Optimize for the fewest skill edits that remove the most repeated failures so each proposed edit cites at least two separate runs, the exact instruction and its current text, and excludes skills that never loaded, catalog size and one-off user preferences.
