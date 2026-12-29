# T3 Code

Read this when a session, message, or schedule in the loop runs in T3 Code.

## Sessions

- **Start a session:** use `t3_thread_launch` to create each fresh session,
  with the harness, model, and effort the contract names.
- **Fork a session:** for the `fork` strategy, call `t3_thread_transfer`
  (`action: "fork"`), send `/compact` first via `t3_thread_send` when context
  is heavy, then send `/goal <text>`, and put both threads in one group with
  `t3_thread_group` (same pattern as `split-threads`). If forking fails with
  no stable source run, fall back to asking the user to reply `"yes"` or launch
  a `fresh` thread instead.
- **Read and message:** a supervisor reads a goal thread with `t3_thread_read`
  and messages it with `t3_thread_send`.
- **Compact:** a T3 thread resumes the old, uncleared session after its process
  restarts, so use `/compact`, not `/clear`.

## Scheduled start

Bind the task to the thread that runs the first goal message, the supervisor's
when the loop has one. `schedule_task` binds only to the thread that calls it,
so that thread creates its own task:

1. Send it one setup message through `t3_thread_send`: call `schedule_task`
   with `bindToCurrentThread: true`, `schedule: {type: "once", runAt: "<ISO
   8601 timestamp with UTC offset>"}`, and its start message, such as
   `/goal <text>`, as the `prompt`; start no goal or other work now; reply with
   the returned `scheduledTaskId`, `boundThreadId`, and `nextRunAt`. This turn
   also shows the session can load and call T3 tools before the start.
2. Confirm with `list_scheduled_tasks` for that thread's project that
   `boundThreadId` is that thread, `nextRunAt` is the intended moment, and
   `prompt` is the full start message. Read the IDs from the listing: a masked
   harness can show them as placeholders in the reply.
3. Tell the user, and record the task ID in the contract so the start can be
   cancelled with `delete_scheduled_task`.

After it fires, T3 keeps the task listed with `nextRunAt` null and
`lastRunStatus` `succeeded`; it does not run again.
