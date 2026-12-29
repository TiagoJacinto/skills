---
name: goal-loop
description: >-
  Create or revise a long-running agent goal: agree on the outcome, execution
  authority, and human dependencies before starting or changing the loop. Use
  when the user asks to create a goal, update an existing goal, or draft a goal
  prompt for `/goal` or a persistent autonomous run.
disable-router-invocation: true
activation: model
disable-model-invocation: false
---

# Goal authoring (phased)

A goal is an execution contract, not just a finish line. Follow the phases in
order and **load each linked file only when you reach its phase**.

To update an existing goal, read [`update.md`](update.md). Drafting a goal is
not authorization to start it.

## Phase 1 — Inspect
Read the task, project instructions, and verification docs. Identify the
**execution harness** (the harness that will run the loop; may differ from
this one), its goal controls, and any existing goal. Reuse prior decisions.

## Phase 2 — Rate risk & decide route
Print the shared rubric using [`risk-rating`](../risk-rating/SKILL.md):
```sh
node /home/tiago/.agents/skills/risk-rating/scripts/cli.mjs rubric
```
Split contract values into:
- **Loop-meta default:** `start time = now` (unless user asks to schedule).
- **Work-derived choices** (always pick a concrete value + brief reason): span,
  outcome/verification, authority tiers, coordination/models/effort, session
  strategy & supervisor, workspace, limits/discretion.

For non-trivial or multi-agent choices, read [`decisions.md`](decisions.md)
(and [`session-strategy.md`](session-strategy.md) if strategy is unclear).

## Phase 3 — Check feasibility
Locate and run the outcome check; if missing or insufficient, read
[`verification.md`](verification.md). Record the exact command, result, and
evidence path. A future plan to write verification does **not** satisfy this
gate. If a prerequisite cannot be met, stop at mode **`blocked`**
(**Draft — not ready to start**).

## Phase 4 — Pick one mode
Choose exactly one exit:
- **`ordinary`** — tiny work that fits in one turn (no durable loop needed).
- **`instant`** — *all* hold: `one-way: false`, `danger: low`, clear span &
  Phase 3 passed, user asked to start (not draft), and no unusual
  harness/model/supervisor choice.
- **`propose`** — any `instant` condition fails (e.g., `one-way: true`,
  `danger: medium/high`, vague scope, draft-only request, non-trivial
  harness/model/supervisor choice).
- **`blocked`** — Phase 3 prerequisite or required capability is unmet.

## Phase 5 — Read `output.md` right before replying
Read [`output.md`](output.md) **last**, immediately before writing your final
message, and follow the section for your chosen mode (`ordinary`, `instant`,
`propose`, or `blocked`).

After alignment, in `instant` mode, or when the user explicitly requests a
draft only (omit the `/goal` prefix), read [`contract.md`](contract.md)
to draft the goal (plus [`claude-code-goal.md`](claude-code-goal.md)
for Claude Code `/goal`, [`supervision.md`](supervision.md) if supervised,
[`t3-code.md`](t3-code.md) for T3 session actions, and
[`scheduling.md`](scheduling.md) if starting later).

Pipe any drafted `/goal` text through the validator before returning it:
```sh
node /home/tiago/.agents/skills/goal-loop/scripts/check-goal.mjs
```
Fix any reported issue before replying.

Preserve higher-priority safety requirements regardless of the execution
agreement.
