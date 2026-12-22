# Supervision

Read this when drafting, setting, or updating a goal that has a supervisor.

The **supervisor** is a separate session that runs goal-supervise against the
goal session. It keeps the goal agent working until `Complete when` holds and
resolves its blockers itself, so the run reaches the user only when nothing
within the supervisor's authority can unblock it. It is a coordinator: it
delegates fixes to the workers its rows in `Coordination` name.

## Before start

- Write the full contract to its file, as in Length limit step 1, even when the
  goal text fits inline. The goal agent and the supervisor share it, and the
  supervisor logs its interventions there. Save the final goal text there
  under `Goal text`; the supervisor sets the goal from it.
- The supervisor must read the goal session and send it messages. Check that
  the chosen harnesses allow both; in T3 Code, see
  [`t3-code.md`](t3-code.md#sessions). Where the supervisor can only read, each message
  becomes a relay through the user, which is a human checkpoint; prefer placing
  both sessions where it can message (see Capabilities).

## Supervisor goal

The supervisor runs as its own goal loop in its execution harness, so it keeps
going across turns and compactions. Apply that harness's goal rules, such as
the blocked-exit clause in [`claude-code-goal.md`](claude-code-goal.md) for
Claude Code `/goal`.

```text
Objective: Start the goal loop in <goal session reference>, then keep it working until its goal is complete, resolving its blockers yourself.
Supervise: Call the Skill tool with "goal-supervise" before acting and after every resume, and follow it for <goal session reference>.
Contract: <absolute contract path>. Read it in full before acting and after every resume. Its Supervisor field defines your authority and coordination; its Never and Hard stop bind you too.
Complete when: you have run the contract's Validate checks yourself and they show its Complete when holds.
```

## Start

Create the sessions as
[`session-strategy.md`](session-strategy.md#starting-each-strategy) describes.
Then start only the supervisor's goal, `/goal <supervisor goal text>` for
Claude Code; the supervisor starts the goal loop, so it watches from the
loop's first turn. For a later start time, schedule that goal message instead
(see [`scheduling.md`](scheduling.md#scheduled-start)).

Record the supervisor's session reference in the `Supervisor` field, and
confirm its goal is active or the scheduled start's run time. When this
session is the goal session, end this turn; the supervisor sends `/compact`
and `/goal` here, and the user runs neither. When this session is the
supervisor, end this turn; the user runs its `/compact` and `/goal` here.

## Updates

When the contract changes, send the supervisor a message naming the change; it
rereads the contract. The supervisor ends when the goal completes.
