# Session strategy

Read this when choosing which session plays each role in a goal loop.

The **session strategy** places two roles: the **goal session**, which pursues
the goal, and the **supervisor**. Each role runs in one of these sessions:

- **fresh:** a new session, seeded only by the goal text and contract.
- **fork:** (T3 Code) a forked copy of this authoring thread that leaves this
  thread free and lets this session send `/compact` (if context is heavy) and
  `/goal` automatically via `t3_thread_send`.
- **compact:** this authoring session, compacted before its goal starts.
- **this:** this authoring session as it is, with the full agreement in
  context.

The supervisor may also be **none**. One session cannot play both roles: a
supervisor watches a session other than its own, so at most one role runs in
this session, compacted or not. A `fork` is its own session, so this session
stays free.

With a supervisor, the supervisor sends the goal session every start command,
`/compact` first when the goal session is compact, then `/goal`; the user runs
none of them. Without a supervisor, this session sends them to a `fresh` or
`fork` goal session, and the user runs them only when the goal session is
`this` or `compact`.

## Factors

Weigh each factor for each role.

- **Agreement context.** A fresh session runs on what the contract actually
  says, so it exposes any gap in it. This session as it is also holds the
  authoring conversation: the reasons behind each decision, which help its
  judgment, and detail that can hide a gap in the contract until a later
  compaction or restart. Compaction keeps only a summary of both.
- **Session-bound state.** A login, an approved permission prompt, an
  authenticated MCP server, or a loaded environment made inside this session
  cannot travel in the contract. A role that needs such state runs here,
  compacted or not.
- **Complexity and length.** A long or many-step run needs the full context
  window. This session has spent context on the agreement. Compaction frees
  most of it but drops detail. Prefer fresh for a long or hard run, compact
  when that run must stay in this session, and this session as it is only
  when the run is short and its context has room.
- **Model and harness fit.** This session fits a role only when its harness,
  model, and effort match that role's row in `Coordination` or `Supervisor`, or the user
  switches them with the harness's command before the start.
- **Security and independence.** Give each role only the permissions it
  needs: the goal session writes its worktree; the supervisor writes no code.
  When this session runs with broader permissions than a role needs, such as
  a permission bypass or wide write access, a fresh session with narrower
  settings contains mistakes better; compaction does not narrow them. A
  supervisor that grants `Ask first` entries judges more independently when it
  did not author the requests' framing and reads only the contract and the
  goal session. The higher the risk of the authority it may grant, the
  stronger the case for a fresh supervisor.
- **Workspace.** The goal session must work in its own fresh worktree. This
  session qualifies only when it can bind its working directory there, such
  as with Claude Code `EnterWorktree`. The supervisor must not write the goal
  worktree; this session qualifies when its working directory is elsewhere.
- **User presence.** Without a supervisor, every blocker waits for the user.
  No supervisor fits when the user stays present and the run is short.
- **Cost and start time.** Reusing this session saves a cold start. A session
  reused for a later start stays reserved for the loop until then, so the user
  cannot use it for other work.

## Strategies

| Goal session | Supervisor | Choose when |
| --- | --- | --- |
| fresh | fresh | Default. The run is long or complex, its authority is risky, the user will be away, or no factor favors this session. |
| fresh | compact | This session fits the supervisor row and works outside the goal worktree, and the run is long enough to need the freed context. |
| fresh | this | This session fits the supervisor row and works outside the goal worktree, the run is short or its context has room, and the agreement holds nuance the supervisor's judgment should apply. |
| fresh | none | The user stays present, the run is short, and no state ties the goal to this session. |
| fork | none | T3 Code low-risk / instant-start (or short context-rich) goal where the current workspace, model, and permissions already fit and you want zero manual `/compact` or `/goal` commands while keeping this thread free. |
| compact | fresh | This session holds state the goal session needs and fits the lead row, and the run needs the freed context. |
| compact | none | As compact/fresh, and the user stays present. |
| this | fresh | This session holds state the goal session needs and fits the lead row, and the run is short. |
| this | none | The user stays present, the run is short, and this session holds the state it needs. |

Recommend one strategy, name the factors that decide it, and let the user
choose. When the factors conflict, a security factor outweighs cost and
convenience.

## Starting each strategy

Create each `fresh` session with the harness, model, and effort the contract
names, without starting its goal. Bind a fresh goal session to its worktree;
start a fresh supervisor in its `Workspaces` folder. For `fork`, copy this
thread with `t3_thread_transfer` (`action: "fork"`) and group the threads; see
[`t3-code.md`](t3-code.md#sessions). Use a tool that starts a session; in T3
Code, see [`t3-code.md`](t3-code.md#sessions). When no tool here can, give the
user the exact launch command.

Then start the goals:

- **With a supervisor:** start only the supervisor's goal; the supervisor
  starts the goal session's goal, so it watches from the first turn. See
  [`supervision.md`](supervision.md#start).
- **Without a supervisor:** start the goal session's goal. For `fork`, send
  `/compact` first when context is heavy, then `/goal <goal text>` via
  `t3_thread_send`.

A session cannot start its own goal within its turn, so the user runs the
commands here after this turn ends in exactly two cases: this session is the
supervisor, or it is the goal session (`this` or `compact`) of a loop without a
supervisor. Give the user, in order, `/compact` when the role is compact, then
`/goal <goal text>`. When this session is the goal session of a supervised loop,
or when using `fresh` or `fork`, the user runs nothing here.

Compact rather than clear: in Claude Code, `/clear` starts a new session ID,
which a supervisor watching the old one loses. In T3 Code, see
[`t3-code.md`](t3-code.md#sessions).

## Agents that must loop

Some agents must run in a goal loop, such as a model whose autocompact would
otherwise end its work. The user and this session define its goal first, as in
Create a goal. Then another agent or the user starts it:

- **Another agent starts it:** that agent sends it a prompt with the goal
  command, `/goal <goal text>`. The sender's own goal is the Supervisor goal in
  [`supervision.md`](supervision.md#supervisor-goal), which does this. The user
  sends the sender that goal.
- **No other agent starts it:** the user sends it `/goal <goal text>`.

Other harnesses have a goal primitive of their own; use that command in place
of `/goal`.
