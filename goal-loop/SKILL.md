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

# Goal authoring

A goal is an execution contract, not just a finish line. Agree on what the agent
may decide and do, then carry that agreement in the durable goal so execution
can continue without relying on this skill remaining in context.

A loop may have a **supervisor**: a second session that keeps the goal agent
working and resolves its blockers, so the run reaches the user only when
nothing else can unblock it. The **session strategy** decides whether it has
one and which session plays each role. Aim for a run with no human
checkpoints.

Use the creation branch below for a new goal; to update an existing goal, read
[`update.md`](update.md). Drafting a goal is not authorization to start it.

The **execution harness** is the harness that will run and coordinate the loop.
It may differ from the harness authoring the goal. Base the goal text, model
selection, commands, lifecycle rules, and handoff instructions on the execution
harness. Identify it from the request and established context, or recommend
one from the capabilities the work needs (see Capabilities); if still unclear,
ask which harness will run the loop before finalizing the output.

## Create a goal

1. **Inspect.** Read the task, relevant project instructions, and enough of the
   environment to identify the completion evidence and likely dependencies.
   Reuse decisions and approvals already established in the conversation.
   Inspect any current goal before proposing a replacement. Identify the
   execution harness and its supported goal controls. Read the project's
   verification, which its project instructions point to; `<project>` in goal
   paths is the repository name.
2. **Fill in the agreement.** Settle every decision area below with your own
   recommendation, reusing what the user already decided. Settle now what the
   run would otherwise stop to ask.
3. **Check feasibility.** Identify a plausible path within the agreed authority
   and the fewest human checkpoints it needs. Establish verification readiness
   now: locate and run the outcome check; if it is missing or does not cover the
   outcome, read [`verification.md`](verification.md) and follow it before
   proceeding. Record the exact command, observed result, and evidence path.
   For new behavior, establish an expected failure that demonstrates the missing
   behavior; distinguish it from a broken test setup. A plan for the future loop
   to create verification does not satisfy this gate. Distinguish missing
   permission from unavailable evidence, access, or capability; a capability
   another available harness provides is a harness choice, not a blocker. If a
   prerequisite cannot be met, leave the goal unstarted and label any saved
   contract **Draft — not ready to start**, naming the unmet prerequisite.
   Present the actual choice: supply it or explicitly revise the scope or
   approach.
   Give start instructions only after this gate passes. Permission alone cannot
   manufacture evidence.
4. **Ask or proceed.** Your defaults stand without a question, except where:
   - the outcome or span is unclear;
   - authority is risky: a one-way or outward-facing action, such as a merge,
     deploy, push to `main`, or destructive action; credentials; a choice of
     taste the user has not delegated; or what a supervisor may grant among
     these;
   - step 3 found an unmet prerequisite.

   Ask everything open in one message, each question with its limits and your
   recommendation, and wait for the answers. Show the summary once, in that
   message or, with nothing to ask, when you set or return the goal: the
   span, the three authority tiers, the execution harness, the session strategy,
   each coordinator's approach and per-concern harness, model, effort, and
   supervision, any model selection command the user must run there first,
   human checkpoints, the start time, and material limits. The user can change
   any of it. With nothing to ask, continue to step 5 in the same turn. This
   step is done when every risky or unclear decision is answered and remaining
   human dependencies are explicit.
5. **Draft and set.** Read [`contract.md`](contract.md) for the contract
   template, length limit, and runtime controls. When the execution harness is
   Claude Code `/goal`, read [`claude-code-goal.md`](claude-code-goal.md)
   before drafting: it adds a required clause and the start commands. When the
   goal has a supervisor, read [`supervision.md`](supervision.md) before
   drafting: it adds the contract file and the supervisor's goal, and the
   supervisor, not this session, starts the loop. If the user requested only a
   draft, return the goal text without a `/goal` prefix. If they requested
   creation, use an available tool that creates the goal in the execution
   harness once step 4 is done. If that harness cannot be controlled
   here, give the user its exact start instructions. Replace an unfinished goal
   only when replacement was requested or approved.

   Start each role in the session the agreed session strategy names, with the
   harness, model, and effort the contract names; see
   [`session-strategy.md`](session-strategy.md#starting-each-strategy).

   When the agreed start time is later, schedule the start message instead of
   sending it; read [`scheduling.md`](scheduling.md#scheduled-start).

### Scope review

Put the **goal span** first in the summary: its starting state or assumed prerequisites, the
work included within its boundaries, and the observable finish. Name relevant
exclusions when needed to clarify the boundary. Make the included work concrete
enough for the user to judge its size without prescribing implementation detail.

Add a **surrounding span** only where it helps explain that boundary. Label
surrounding work as already agreed, a prerequisite, or a possible follow-up.
Suggestions remain suggestions; preserve the established scope and label
uncertainty rather than inventing a larger project or complete roadmap. An
inferred prerequisite remains unconfirmed; identifying it neither includes it
in the goal nor authorizes work on it. Resolve material dependencies during
the feasibility check.

Recommend whether to keep, merge, split, or use an ordinary task instead of a
loop. Keep checkpoints together when they advance one coherent outcome within
the same authority. Split at distinct outcome or execution boundaries, not
merely at context-window boundaries. An unresolved decision may be a human
checkpoint within one goal rather than a reason to split it.
When splitting agreed work, make clear which part this goal completes and what
remains of the overall request. Ask: “Does this span feel right, or should we
make it smaller or larger?” only when the boundary is unsettled; preserve a
boundary the user has already chosen.

### Decision areas

- **Outcome:** What result and evidence establish completion? The goal needs
  a closed loop: a check the agent runs without the user, with a clear pass or
  fail, cheap enough to repeat. Base the evidence on the project's
  verification and apply the verification-readiness gate in step 3.
  When completion is a measured number, agree on the baseline, the measurement
  command, and how a result is shown to come from the change rather than noise
  or setup.
- **Reach:** Which stages are included: implementation, deployment, live
  validation, or a narrower endpoint?
- **Authority:** Sort every material action and decision into three tiers:
  what the agent **can do** independently, what it **can do after asking**
  (each time, or once for a named target), and what it **must never do**, even
  when it seems needed. Bind each entry to its targets and limits. Name any hard
  stop: a condition that halts the dependent work until the user responds.
  Place reversible actions within the span in **can do** by default; reserve
  **can do after asking** for one-way or outward-facing actions, credentials,
  and choices of taste the user has not delegated. For each
  `Ask first` entry in a supervised loop, recommend whether the supervisor
  may grant it, so the run reaches the user only for the entries the user
  keeps.
- **Coordination:** The loop's coordinators are the goal's lead and its
  supervisor, when it has one. List the concerns each will handle: for the lead, derived from
  the span, the kinds of work it will do; for the supervisor, derived from the
  blockers that work is likely to meet. Discover the harnesses, models, and
  thinking-effort settings available, and the named agents each harness
  defines, such as Claude Code subagents. For each coordinator, call the Skill
  tool with "choose-orchestration" to pick the approach; recommend one named
  approach, such as a single lead, or "idiot-boss" for a cheaper coordinator
  with strong workers, and give its reason. Then show a table with one row per
  concern, grouped by coordinator: the recommended harness, model or named
  agent, and effort, each passing Capabilities. Apply these rows; the user's
  choices override them, including what
  runs in parallel and which workers get their own worktree. Also settle how
  delegated results are checked and integrated.
- **Capabilities:** For each coordinator and concern, match what the work
  needs against what its harness, model, and effort together provide: tools
  and MCP servers, network reach, sandbox and permissions, the data it can
  handle safely, goal and session controls, and context size. Discover the
  harnesses installed here and read their own documentation; a launcher or
  wrapper can change what a base harness provides. When the authoring harness
  lacks a need that another available harness meets, recommend that harness
  and name the need it meets. A need no available harness meets is a
  capability dependency for step 3.
- **Session strategy:** Recommend whether each role runs in a fresh session,
  in this session compacted, or in this session as it is, and whether the loop
  has a supervisor at all. Read [`session-strategy.md`](session-strategy.md)
  to recommend one; an agent that must loop, such as a model with a
  compaction limit, follows its Agents that must loop section. Name the factors that decide it, such as complexity,
  security, or state only this session holds. Apply it; the user's choice
  overrides. With a
  supervisor, also settle its harness, lead model, and effort, its
  coordination, the `Ask first` entries it may grant, and how it reads and
  messages the goal session.
- **Workspaces:** Give each worktree one writer at a time. The goal session
  owns a fresh worktree created from the remote and bound as its working
  directory, never the main checkout. A supervisor runs in a folder without
  code, such as the contract's folder, and reads the goal worktree without
  writing to it. Workers follow Coordination. Name every gitignored file in
  the goal worktree that another session must write, such as a local env
  file, and the one session that writes it.
- **Lead model:** Select the model for the execution harness's coordinating
  session, the coordination concern's row, independently of the model
  authoring the goal. A goal cannot change
  the model of the session that runs it.
  When the chosen approach needs a different lead model, give the user the exact
  command supported by that harness to run before setting the goal, and record
  it in the contract. Wait for the user to run it before setting the goal.
- **Human dependencies:** Which inputs, access, or actions must the user supply?
  For each, prefer in order: the user supplies it before the start; a harness,
  tool, or authority grant removes the need (see Capabilities); a supervisor
  resolves it during the run. Keep a human checkpoint only where none of these
  can. What independent work can advance while each remaining one is pending?
- **Discretion:** Which alternative approaches and trade-offs may the agent
  choose if its first approach fails? Which choices should return to the user?
- **Limits:** Which cost, time, scope, and risk limits matter to this task?
- **Start time:** Now, unless the user names off hours or a set time, or the
  task waits on something such as a quota reset. For off hours or a scheduled start, read
  [`scheduling.md`](scheduling.md).

Preserve higher-priority safety requirements regardless of the execution
agreement.
