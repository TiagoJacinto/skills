---
name: analysis-out-of-context-prompts
description: "Analyze out-of-context prompts to catch project and thread mismatches early."
activation: manual
disable-model-invocation: true
disable-router-invocation: true
kind: [analysis]
scope: global
metadata:
  min_hours: 24
---

# Out-of-context prompt analysis

When a time window (`since` .. `until`) is provided by the caller, scope your inspection strictly to activity in that window. If invoked manually without a window, default to `7d`.

## Instructions

Analyze prompts I sent across all projects that did not fit the context the agent was working in, such as prompts asking about features, files or concepts that the software in that project does not have, in the target time window (provided by the caller, or the past 7 days if none is given), identify consistent patterns or principles that emerge, and propose deterministic rules or standing directions so each prompt reaches the project and thread it belongs to, or the mismatch is caught before the agent acts on it. Optimize for early and precise detection of real mismatches, excluding requests to build something new so agents spend no work on a prompt meant for a different context and prompts that do fit are not interrupted.
