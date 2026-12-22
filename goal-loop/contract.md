# Durable contract

Keep the goal compact. Name each document that already defines part of the
task under `Read first`, with when to read it, and refer to it instead of
restating it. The goal carries only what those documents lack: authority,
coordination, and completion evidence. Keep permissions and execution policy
explicit in the goal, or in the contract file when the length limit applies.
Use exact paths and validation commands discovered from its environment rather
than guessed commands. For how the environment behaves (ports, test databases,
parallel runs, timeouts), point to the repo doc or config that owns it instead
of restating it: a restated fact goes stale while the run still obeys it.

```text
Objective: <one concrete outcome and included stages>
Execution harness: <harness that will run and coordinate this loop>
Span: <starting state, included work, and relevant exclusions>
Read first: <task sources and relevant instructions>
Can do: <actions and decisions taken without asking, with targets, limits,
  and alternatives the agent may choose>
Ask first: <actions allowed only after approval, whether approval is per use
  or once per target, and whether the supervisor may grant it>
Never: <actions prohibited even when they seem needed>
Hard stop: <conditions that halt dependent work until the user responds>
Coordination: <approach and reason; per concern, the harness, model or named
  agent, and effort the user confirmed; parallel or isolated work; and how
  delegated results are verified>
Supervisor: <session reference once started; harness, model, and effort; its
  approach and per-concern rows; how it reads and messages the goal session>
Lead model: <pinned model the coordinating session must run, and its harness's
  model selection command when a change is needed there>
Sessions: <goal session and supervisor, each fresh, compact, or this; the
  supervisor may be none; the deciding factors>
Workspaces: <goal worktree path and branch; the supervisor's folder; any
  single-writer or shared output paths and who writes them; any gitignored
  file in the goal worktree another session writes, and who>
Constraints: <task-specific invariants and exclusions>
Human checkpoints: <required decisions, inputs, or actions and when needed>
Validate: <commands and other evidence required for progress and completion>
Document: Write concise, targeted documentation for changes.
Progress: <verified completed work and evidence pointers, when applicable>
Execution policy: Continue meaningful work within the approved scope. Take a
  reversible action the contract does not list when it serves the objective
  within the span, and report it with progress. When one dependency is
  blocked, advance independent work that is safe under the current state. An
  Ask first action waits only for its own approval; other authorized work
  continues. Messages beginning SUPERVISOR: carry the authority the
  Supervisor field and Ask first give the supervisor, no more. Keep progress
  and approvals current. Before blocking, check
  for useful authorized work that remains. If none remains, identify whether
  the dependency is permission, human action, evidence, access, or capability;
  ask one specific question directly in the conversation when an answer can
  resolve it. State the required action when a question cannot resolve it.
  Record answers within their approved scope and follow the runtime's actual
  resumption requirements.
Complete when: <observable end state, with each requirement backed by evidence>
```

Adapt the contract to the task; omit empty fields. State any hard safety
boundary that requires an immediate stop, including cases where independent
work is also prohibited. Keep routine progress reports brief; they do not
require a reply.

Completion evidence must cover the requested outcome, not merely passing unit
tests. Do not delete, skip, weaken, or narrow tests, checks, or guardrail
scripts to make the goal pass. Scope or acceptance changes require the user's
agreement. New ADRs require explicit approval.

## Length limit

The goal text you set or return is at most 4000 characters, whatever the
runtime allows. Measure the final text, for example with `wc -m`.

When the full contract is longer:

1. Write the full contract to a Markdown file at a durable path that every
   session pursuing the goal can read. Default:
   `~/.agents/projects/<project>/goals/<goal-slug>.md`. Ask the user for a
   location when the goal may run where that path is unavailable, such as a
   cloud session or another machine.
2. Set a short goal that keeps `Objective`, a pointer line, `Never`,
   `Hard stop`, and `Complete when` inline, plus the blocked-exit clause when
   the execution harness is Claude Code `/goal`. Pointer line:
   `Contract: <absolute path>. Read in full before acting, after every resume,
   before any outward or irreversible action or new dispatch, before editing
   it, and when told it changed. It defines Can do, Ask first, Coordination,
   Supervisor, and checkpoints. Act only within it.`
3. Measure the short goal again. If it still exceeds 4000 characters, shorten
   the inline fields; the file stays complete.
4. Give the user the file path. Keep later progress and approval updates in the
   file by reading it first and patching only the changed sections; replace the
   short goal only when its inline fields change. After a manual edit that must
   apply before the next resume, send the running session `"Contract changed,
   reread it."`

## Runtime controls

Use the execution harness's supported tools and documentation for creation,
updates, budgets, pause, and resume. Authentication, headless support, objective
limits, and lifecycle behavior differ between agents; do not infer them from
another agent's `/goal` feature.

Approval and resumption are distinct. If the runtime requires an explicit resume
command after a blocker is resolved, give the user that exact command together
with the approval question. A conversational answer does not automatically
reactivate a blocked goal unless the runtime implements that behavior. Provider
limits and aborted turns can stop pursuit regardless of task permissions.
