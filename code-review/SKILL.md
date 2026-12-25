---
name: code-review
description: "Review the changes since a fixed point (commit, branch, tag, or merge-base) along two axes: Standards (does the code follow this repo's documented coding standards?) and Spec (does the code match what the originating issue/spec asked for?). Runs both reviews in parallel sub-agents and reports them side by side. Use when the user wants to review a branch, a PR, work-in-progress changes, or asks to \"review since X\"."
activation: manual
disable-model-invocation: true
disable-router-invocation: true
source: https://github.com/mattpocock/skills/tree/688f28b1fffc493a91d0d92f4a41ec1a8a853194/skills/engineering/code-review
---

Two-axis review of the changes since a fixed point the user supplies:

- **Standards**: does the code conform to this repo's documented coding standards?
- **Spec**: does the code faithfully implement the originating issue / spec?

Both axes run as **parallel sub-agents** so they don't pollute each other's context; this skill aggregates their findings. Start every sub-agent with a fresh context window.

The issue tracker should have been provided to you. If not, tell the user to run `/setup-engineering-skills`.

## Process

### 1. Pin the fixed point

The user's fixed point is a commit SHA, branch, tag, `main`, `HEAD~5`, etc.; ask if they gave none. The diff is `git diff --merge-base <fixed-point>` plus the untracked files (`git ls-files --others --exclude-standard`). List the commits with `git log <fixed-point>..HEAD --oneline`. Confirm the ref resolves (`git rev-parse <fixed-point>`) and the diff is non-empty, so a bad ref or empty diff fails here, not inside two parallel sub-agents.

### 2. Identify the spec source

In this order:

1. Issue references in commit messages (`#123`, `Closes #45`, GitLab `!67`), fetched via the workflow in the tracker doc.
2. A path the user passed.
3. A spec file under `docs/`, `specs/`, or `.scratch/` matching the branch name or feature.
4. Otherwise ask the user where the spec is. If there is none, the **Spec** sub-agent skips and reports "no spec available".

### 3. Identify the standards sources

Search the repo for every file that documents how code should be written. When `CODING_STANDARDS.md` or `CONTRIBUTING.md` exists, it must be on the list.

The Standards axis also always carries the **smell baseline**, even when a repo documents nothing: Fowler's code smells (_Refactoring_, ch.3) **Mysterious Name, Duplicated Code, Feature Envy, Data Clumps, Primitive Obsession, Repeated Switches, Shotgun Surgery, Divergent Change, Speculative Generality, Message Chains, Middle Man, Refused Bequest**, matched against the diff. Two rules bind it:

- **The repo overrides.** A documented repo standard wins; where it endorses something the baseline would flag, suppress the smell.
- **Always a judgement call.** Each smell is a labelled heuristic ("possible Feature Envy"), never a hard violation. Skip anything tooling already enforces.

### 4. Spawn both sub-agents in parallel

Issue both sub-agent calls together, in the foreground, and aggregate the reports they return.

**Standards sub-agent prompt**:

- Both diff commands and the commit list.
- The standards-source files from step 3, **plus the smell baseline pasted in full**, names and both rules (the sub-agent has no other access to it).
- The brief: "Report, per file/hunk where relevant, (a) every place the diff violates a documented standard: cite the standard (file + the rule); and (b) any baseline smell you spot: name it and quote the hunk. Distinguish hard violations from judgement calls: documented-standard breaches can be hard, but baseline smells are always judgement calls, and a documented repo standard overrides the baseline. Skip anything tooling enforces. Report every finding, each in one or two sentences."

**Spec sub-agent prompt**:

- Both diff commands and the commit list.
- The path or fetched contents of the spec.
- The brief: "Report: (a) requirements the spec asked for that are missing or partial; (b) behaviour in the diff that wasn't asked for (scope creep); (c) requirements that look implemented but where the implementation looks wrong. Quote the spec line for each finding. Report every finding, each in one or two sentences."

If the spec is missing, skip the Spec sub-agent and note this in the final report.

### 5. Aggregate

Present the two reports under `## Standards` and `## Spec` headings, verbatim or lightly cleaned. Do **not** merge or rerank findings: the axes are deliberately separate, because a change can pass one and fail the other (code that follows every standard but implements the wrong thing; code that does what the issue asked but breaks conventions), and reporting them together lets one mask the other.

End with a one-line summary: total findings per axis, and the worst issue _within each axis_ (if any). Don't pick a single winner across axes.
