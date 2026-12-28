---
name: cross-thread-change-triage
description: Review analysis and change-making threads together, find repeated repository work, and classify it as merge-ready, draft PR, GitHub issue, or defer with linked evidence.
activation: manual
kind: [analysis]
scope: global
metadata:
  min_hours: 24
disable-model-invocation: true
disable-router-invocation: true
---

I have a lot of analysis threads and can't review them all. Go through them, along with the threads that acted on them, and tell me what to do with what they found. Include settled and archived threads. If I don't say which threads, look at the past 7 days.

For each project, tell me what the analyses say overall and what keeps repeating across the threads. Then tell me which changes are worth making, which matter most, and where each one should go:

- **Merge to origin/main**: the PR is ready, its checks and reviews pass, and nothing blocks it.
- **Draft PR**: the change is worth keeping as code but isn't finished. Tell me what's missing.
- **GitHub issue**: the problem is real but needs scoping or discussion before anyone writes code. Tell me what the issue would say.
- **Defer**: the evidence is weak, the value is low, or something is blocking it. Tell me what would make it worth picking up again.

If several threads ask for the same change, treat it as one. Check GitHub for what's already merged, open or filed, so you don't suggest work that's already done.

Read the threads themselves, not just their titles. Link the threads, PRs and issues behind everything you tell me, make clear what is fact and what is your opinion, and say what you couldn't read or check. If you leave a finding out, list it in one line.

Settle the threads whose findings are all stored on GitHub, whether that's a merged PR, an open or draft PR, or an issue. Do this without asking, using `t3_thread_organize`, and again after you merge or file anything I ask for. First check that the PR or issue really covers what the thread found and that its commits are pushed. If something exists only in the thread, or the thread is still working or waiting for my answer, leave it open and tell me why. Tell me which threads you settled and where each one's work is stored.

Don't merge, open or change PRs or issues, or archive or delete threads unless I ask. If I ask you to archive or delete threads, first save any work that exists only there.

`/home/tiago/.local/bin/t3-threads-range <since> <until> --limit 5000` lists the threads active in a time window. Add `--exclude-group 63ecaa61-e43b-4fab-b313-df9b48954b16` to leave out the Analysis group.
