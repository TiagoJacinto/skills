# Scheduling and off hours

## Off hours

Off hours are the period when the machine is awake and the user is not working.
Take them from the user's instructions for the host; ask when they are not
stated. Choosing off hours sets the scheduled start's `once` `runAt` to the
next start of off hours (see [Scheduled start](#scheduled-start)).

A machine that suspends when off hours end stops a running goal, so say so
when the goal may run past that time. A goal that runs in off hours does not
compete with the user's own usage, so its Coordination rows may recommend
bigger models than the same work would get in working hours. First list the
starts already scheduled for those off hours; when several goal loops share
them, keep the usual models.

## Scheduled start

A scheduled start posts the loop's first goal message once, at the agreed
time, in the thread that runs it. Create every session it needs now, with its
harness, model, and effort, without starting a goal; the scheduled run only
posts the message. Use the harness's scheduler. In T3 Code, read
[`t3-code.md`](t3-code.md#scheduled-start).
