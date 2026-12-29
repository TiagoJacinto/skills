# Decision areas & scope review

Read this file in Phase 2 when resolving non-trivial or multi-agent contract
values. Never turn every bullet into a separate question: fill in a concrete
value and brief reason, then surface everything once in `propose` mode (or
start immediately in `instant` mode).

## Scope review

Define the **goal span** first: starting state/prerequisites, included work,
observable finish, and relevant exclusions. Add a **surrounding span** only
where it clarifies the boundary (label as already agreed, prerequisite, or
possible follow-up). Keep checkpoints together when they advance one coherent
outcome within the same authority; split at distinct outcome or execution
boundaries. Recommend keeping, merging, splitting, or downgrading to an
**ordinary task** when no loop is warranted.

## Decision areas

- **Outcome:** Closed-loop check the agent runs without the user, clear
  pass/fail, cheap enough to repeat. Satisfies Phase 3 feasibility. For
  measured targets, state baseline, command, and attribution vs. noise.
- **Reach:** Which stages are included (implementation, deploy, live check,
  or a narrower endpoint)?
- **Authority:** Sort every material action into three tiers bound to targets
  and limits:
  - **Can do:** reversible actions inside the span.
  - **Ask first:** one-way or outward-facing actions, credentials, or
    undelegated taste calls (in supervised loops, note which entries the
    supervisor may grant).
  - **Must never do:** hard prohibitions even when seemingly needed.
  Name any hard stop that halts dependent work until the user responds.
- **Coordination:** List concerns per coordinator (lead, and supervisor if
  present). Discover available harnesses, models, efforts, and named agents.
  Call the Skill tool with "choose-orchestration" to pick the approach (e.g.,
  single lead, or cheaper coordinator with strong workers). Summarize one table
  grouped by coordinator (harness, model/agent, effort), how results are
  verified, and which workers get their own worktree.
- **Capabilities:** Match each concern's needs (tools, MCP, network, sandbox,
  data safety, goal/session controls, context size) to the chosen harness,
  model, and effort. A missing need that no available harness satisfies is a
  Phase 3 capability blocker (`blocked` mode).
- **Session strategy:** Read [`session-strategy.md`](session-strategy.md) to
  choose `fresh`, `fork` (T3 Code low-risk auto-start), `compact`, or `this`,
  and whether a supervisor is needed. State the deciding factors.
- **Workspaces:** One writer per worktree. Goal session owns a fresh worktree
  from remote (unless `fork`/`this` fits). Supervisor works in a non-code
  folder and reads without writing. Name any gitignored file another session
  must write.
- **Lead model:** Pick independently of the authoring model. If different from
  the current session, give the exact harness command to switch before
  setting the goal.
- **Human dependencies:** Prefer in order: (1) user supplies before start,
  (2) tool/harness/grant removes the need, (3) supervisor resolves during run.
  Keep a human checkpoint only when none can. Note independent work that can
  continue while waiting.
- **Discretion:** Which fallback approaches/trade-offs the agent may choose
  on its own vs. bring back to the user.
- **Limits:** Cost, time, scope, and risk limits that matter for this task.
- **Start time:** Loop-meta default is `now` unless the user specifies
  scheduling or off-hours (read [`scheduling.md`](scheduling.md) if later).
