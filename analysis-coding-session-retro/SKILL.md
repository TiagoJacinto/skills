---
name: analysis-coding-session-retro
description: "Run a retrospective across recent coding agent sessions and propose automated checks for recurring mistakes."
activation: manual
disable-model-invocation: true
disable-router-invocation: true
kind: [analysis]
scope: global
metadata:
  min_hours: 24
---

# Coding session retro analysis

When a time window (`since` .. `until`) is provided by the caller, scope your inspection strictly to activity in that window. If invoked manually without a window, default to `7d`.

## Instructions

Analyze my coding agent sessions as a retrospective (read the retro skill file in my global agents skills folder and apply its categories across all sessions) in the target time window (provided by the caller, or the past 7 days if none is given), identify consistent patterns or principles that emerge, and propose automated checks (such as lint rules, type checks, tests, pre-commit hooks or CI jobs), falling back to standing directions only where no check can work, so mistakes agents made in those sessions are caught automatically before they reach me or a reviewer. Optimize for recurring mistakes prevented per check added, with few false positives so I can accept or reject each check from its session evidence, the existing guardrail it extends and its expected upkeep.
