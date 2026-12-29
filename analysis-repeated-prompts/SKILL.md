---
name: analysis-repeated-prompts
description: "Find recurring manual user prompts and propose scheduled tasks or spare-quota skills to automate them."
activation: manual
disable-model-invocation: true
disable-router-invocation: true
kind: [analysis]
scope: global
metadata:
  min_hours: 24
---

# Repeated prompts analysis

When a time window (`since` .. `until`) is provided by the caller, scope your inspection strictly to activity in that window. If invoked manually without a window, default to `7d`.

## Instructions

Analyze recurring work, such as fixing documentation drift, pruning, housekeeping of unused files and code, removing deprecated code and upgrading dependencies, that the user requested by hand in any project in the target time window (provided by the caller, or the past 7 days if none is given), identify consistent patterns or principles that emerge, and propose and create one scheduled task per recurring request, using schedule_task in the project the work belongs to, with a self-contained prompt based on the user's own wording, a cadence matching how often the user asked, a new thread for each run, and an instruction to deliver repository changes as a pull request without merging, so the scheduled task sends the recurring prompt instead of the user. Optimize for the most manual prompts removed with the fewest scheduled tasks so a task is created only for work the user personally requested at least three separate times, counting earlier history but not prompts sent by agents or scheduled tasks, that needs no fresh input from the user and that no scheduled task in any project already covers, existing tasks are left unchanged, and the final report links the evidence for each created task, gives its schedule and lists skipped candidates with the reason.
