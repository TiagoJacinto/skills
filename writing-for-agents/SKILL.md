---
name: writing-for-agents
description: Writing documents for agents. Use when creating or editing skills, or modifying AGENTS.md or CLAUDE.md.
activation: model
disable-model-invocation: false
disable-router-invocation: false
---

Reference for any document an agent consumes (skills, `AGENTS.md` / `CLAUDE.md`, linked docs).

- When authoring or editing a skill: read [`SKILL-MECHANICS.md`](SKILL-MECHANICS.md) (frontmatter, installed skills, invocation, router skills, splitting by invocation).
- When a rule can be made runnable or mechanically enforced instead of prose: Read ~/.agents/skills/compile-instruction/SKILL.md and follow it.

## Context pointers and loads

Always-loaded text (skill descriptions, `AGENTS.md` lines) spends **context load** every turn; pointer-free docs spend human **cognitive load**. Move branch-only material behind a pointer to protect context load.

- Sharpen a pointer's wording before inlining its target.
- Front-load the leading word; keep one trigger per distinct branch (collapse synonyms); cut identity the body already carries.

## Invoking other skills

- **Model-invoked** (in catalog): `Call the Skill tool with "<skill_name>".` or `Call the Skill tool <n> times, for "<skill_1>", "<skill_2>", ..., and "<skill_n>".`
- **`disable-model-invocation: true`**: `Read ~/.agents/skills/<skill_name>/SKILL.md.` (global) or `Read .agents/skills/<skill_name>/SKILL.md.` (repo); list multiple paths in one `Read` instruction.
- Use ordinary paths or Markdown links for non-skill files. State only the invocation and trigger condition; the target owns its own rules and procedure.

## Information hierarchy

**Start declarative; earn every imperative step.** Express general craft as flat declarative sections (goal, invariants, scope limits, hard gates, done-criteria) with **no numbered steps or phases**, leaving sequence to the agent. Write ordered steps only for (a) local or custom mechanics (exact commands, flags, file formats, handoffs) or (b) a specific sequence failure present in run evidence you have in hand—never assumptions about what agents "commonly" break.

Place material on three tiers:
1. **In-file core**: declarative invariants, hard gates, done-criteria, and any earned steps.
2. **In-file reference**: consulted on demand (a flat peer-set is fine).
3. **Disclosed reference**: separate file behind a context pointer, loaded only when its branch fires.

Co-locate each concept's definition, rules, and caveats under one heading. Disclose branch-only material when a document sprawls.

## Semantic fidelity

Distinguish a **faithful rewrite** from a **structural revision**:
- **Faithful rewrite** (editorial cleanup, no behavior change): preserve intended behavior, latitude, priorities, and demand (empty behavioral delta).
- **Structural revision** (pruning bloat or updating a skill): preserve every local mechanic, exact command, file/skill pointer, frontmatter key, and hard gate—while **dissolving un-earned numbered phases, step-by-step craft recipes, and textbook menus** into flat declarative invariants and done-criteria.

**Expansion is change.** Remove every invented action, example, priority, quantifier, or completion criterion not supported by the source.

## Completion criteria and splitting

- Make completion bounds checkable without raising demand (add "every" or checklists only when the source behavior is exhaustive).
- Prevent premature completion by sharpening the bound first; split a sequence across a real context boundary (hand-off or subagent) only if the bound is irreducibly fuzzy and rushing is observed.

## Leading words and framing

- Collapse repeated multi-word concepts into a single pretrained **leading word** (e.g., _tight_, _red_) repeated as a token; prefer pretrained words over coined ones.
- State the **positive** target behavior. Use prohibitions only as hard guardrails paired with the positive target.

## Pruning

- **Prune structure before sentences.** When revising a multi-phase or numbered craft document, dissolve un-earned `Phase 1..N` / numbered step lists into flat declarative invariants, hard gates, and done-criteria first—instead of compressing the old phases in place. Delete generic craft option menus (lists of standard ways to test, debug, or refactor) outright rather than reformatting them into bullets. Keep ordered steps only where local mechanics or run evidence in hand earn them. Before finishing a revision, scan the source for every file or script path, CLI command, skill invocation, tag/token, and frontmatter key, and verify every one survives in the revised document.
- **Single source of truth**: keep each meaning in one place (no duplication).
- **Environment as source of truth**: leave cheap lookups (`package.json`, config, layout, `--help`) to the environment; document only unwritten conventions, reasons, and gotchas.
- **Cut no-ops**: delete lines that never bear on the task or restate model defaults (settle disagreements by running the document, not debate).
