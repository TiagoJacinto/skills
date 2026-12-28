---
name: writing-for-agents
description: Writing documents for agents. Use when writing or editing the text of a skill, AGENTS.md, CLAUDE.md, or another document agents read.
activation: model
disable-model-invocation: false
disable-router-invocation: true
source: https://github.com/mattpocock/skills/tree/321658273cb1d20b76026717d027d505790106d4/skills/productivity/writing-for-agents
---

How to write any text an agent reads: a skill, `AGENTS.md` / `CLAUDE.md`, a spec, a ticket, a prompt, a linked doc.

The goal is **predictability**: the agent follows the same process on every run, even when the output differs. The reader already knows general craft, so a sentence earns its place only by changing what the agent does.

- When the document is a skill: call the Skill tool with "skill-mechanics".
- When a rule applies only in some situations, or code could enforce it: read [`CONDITIONAL-RULES.md`](CONDITIONAL-RULES.md).

## Say only what changes behavior

- **Cut no-ops**: delete any sentence the agent would obey by default or that never bears on the task. Delete it whole rather than trimming words. Settle disagreements by running the document, not by debate.
- **The document is the output**: it holds only what its reader needs to do the work. The process and inputs that produced it stay out.
- **Leave lookups to the environment**: `package.json`, config, layout, `--help` and tool descriptions stay current; a copy goes stale. Document what the agent cannot find by looking: unwritten conventions, reasons, gotchas.
- **Single source of truth**: keep each meaning in one place.

## Write what the reader can't work out

The reader is as capable as you. Whatever you can write from general knowledge, it can decide later, with the real situation in front of it. Writing it down only fixes your guess.

What it lacks is what the user wants: the outcome, how to judge it, what is off limits, and facts it can't find. Write those. When you don't know one, find out or ask; don't fill the gap with method or structure.

The answer's layout is the reader's to decide too, once it has something to say. Name what the user wants to know, not the sections, order or tables to put it in. Fix a format only when a program or another skill reads the result.

Write a request as connected prose, with a list only for parallel items. Headings are for documents people look things up in; in a request, each one asks to be filled.

Leave sequence to the reader, with **no numbered steps or phases**. Write ordered steps only for:

- local or custom mechanics: exact commands, flags, file formats, handoffs; or
- a specific sequence failure present in run evidence you have in hand, never assumptions about what agents "commonly" break.

## Make "done" checkable

- Give the work one bound the agent can test, in the sentence that asks for the work: "every modified model accounted for", not "produce a change list". Demand exhaustiveness only when the work really is exhaustive.
- When agents stop too early, sharpen the bound first. Split the sequence across a real context boundary (hand-off or subagent) only if the bound is irreducibly fuzzy and rushing is observed.

## Show it when it is needed

Always-loaded text (skill descriptions, `AGENTS.md` lines) spends **context load** every turn. A document nothing points to spends the human's **cognitive load**: they must remember it exists.

- Keep in the file what every run needs. Move what only some runs need (a **branch**) to a separate file behind a **context pointer**: a line that names the material and says when to read it.
- The pointer's wording decides whether the agent follows it. Sharpen the wording before inlining the target.
- In a pointer, front-load the leading word, keep one trigger per distinct branch (collapse synonyms), and cut identity the body already carries.
- Keep each concept's definition, rules and caveats under one heading.

## Choose words that steer

- Collapse a repeated multi-word idea into one **leading word** the model already knows, and reuse it: _tight_ for "fast, deterministic, low-overhead". Prefer existing words over coined ones.
- State the behavior you want. Use a prohibition only as a hard guardrail, paired with the positive target.

## Revising a document

Know which revision you are making:

- **Faithful rewrite** (editorial cleanup): behavior, latitude, priorities and demand stay the same.
- **Structural revision** (pruning bloat or updating a skill): **prune structure before sentences**. Cut un-earned `Phase 1..N` and numbered step lists down to what the reader can't work out, instead of compressing the old phases in place. Delete generic craft menus (standard ways to test, debug or refactor) outright rather than reformatting them into bullets.

In both, **expansion is change**: add no action, example, priority, quantifier or completion criterion the source does not support.

When revising, scan the source for every hard gate, file or script path, CLI command, skill invocation, tag/token and frontmatter key, and verify that every one survives in the revised document.

## Before finishing

Go through the document sentence by sentence and ask what the reader would do if that sentence were missing:

- **The same thing**: delete it. "Be careful with the data" changes nothing.
- **Something that spoils the result**: keep it, even if the user never mentioned it. Without "back up the table first", a migration can lose data.
- **Guess at a choice that is the user's**: write what the user said. If they didn't say, write the default you think fits best and ask about it in your reply.

Then delete every sentence about producing the document rather than doing its work.
