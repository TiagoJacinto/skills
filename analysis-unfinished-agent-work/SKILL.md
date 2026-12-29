---
name: analysis-unfinished-agent-work
description: "Recover valuable dropped or unfinished agent work across recent threads and propose prevention rules."
activation: manual
disable-model-invocation: true
disable-router-invocation: true
kind: [analysis]
scope: global
metadata:
  min_hours: 24
---

# Unfinished agent work analysis

When a time window (`since` .. `until`) is provided by the caller, scope your inspection strictly to activity in that window. If invoked manually without a window, default to `7d`.

## Instructions

Analyze work that agents started, were asked to do, or proposed but never finished, including requests dropped after a later prompt redirected the agent, across threads in all projects active in the target time window (provided by the caller, or the past 7 days if none is given), identify consistent patterns or principles that emerge, and propose a next step for each unfinished item plus deterministic rules or standing directions that prevent recurring causes so every still-relevant unfinished item, after checking later threads and current state and excluding work the user declined or replaced, is listed with its source thread link and likely reason it was dropped, and agents stop dropping work for the same reasons. Optimize for recovering valuable dropped work with few false positives so the user can decide to resume, ticket or drop each item without rereading its thread.
