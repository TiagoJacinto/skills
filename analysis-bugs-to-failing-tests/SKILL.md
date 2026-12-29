---
name: analysis-bugs-to-failing-tests
description: "Find bugs in recently changed code across unarchived T3 projects and propose one failing test case per bug."
activation: manual
disable-model-invocation: true
disable-router-invocation: true
kind: [analysis]
scope: global
metadata:
  min_hours: 24
---

# Bugs to failing tests analysis

When a time window (`since` .. `until`) is provided by the caller, scope your inspection strictly to activity in that window. If invoked manually without a window, default to `7d`.

## Instructions

Analyze bugs in the code that changed across the repositories of my unarchived T3 projects in the target time window (provided by the caller, or the past 7 days if none is given), identify consistent patterns or principles that emerge, and propose one failing test case per bug found so each bug found is encoded as a test case that fails because of that bug and passes once it is fixed. Optimize for real, reproducible bugs over the number of findings so every proposed test has been run and observed failing for the reason the bug predicts.
