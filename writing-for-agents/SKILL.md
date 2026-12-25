---
name: writing-for-agents
description: Writing documents for agents. Use when creating or editing skills, or modifying AGENTS.md or CLAUDE.md.
activation: model
disable-model-invocation: false
disable-router-invocation: true
source: https://github.com/mattpocock/skills/tree/321658273cb1d20b76026717d027d505790106d4/skills/productivity/writing-for-agents
---

Reference for any document an agent consumes (skills, `AGENTS.md` / `CLAUDE.md`, linked docs).

- When authoring or editing a skill: read [`SKILL-MECHANICS.md`](SKILL-MECHANICS.md) (frontmatter: `activation` and changing it, `kind`, `source`, `tool-source` and `tool-version`; installed skills, splitting by invocation, index skills).
- When a rule can be made runnable or mechanically enforced instead of prose: Read ~/.agents/skills/compile-instruction/SKILL.md and follow it.

## Context pointers and loads

Always-loaded text (skill descriptions, `AGENTS.md` lines) spends **context load** every turn; pointer-free docs spend human **cognitive load**. Move branch-only material behind a pointer to protect context load.

- Sharpen a pointer's wording before inlining its target.
- Front-load the leading word; keep one trigger per distinct branch (collapse synonyms); cut identity the body already carries.

## Conditional instructions

Text that applies only in some situations is a **branch**. Every reader pays for all the branches and needs one of them. Signs of a branch: "if", "when", "unless" or "only for"; a list or table with one entry per case; a rule for moving from one state to another, or for one tool, environment or file type.

For each branch, ask who can tell that its condition holds:

- **Code, from an input the agent can name** (from what to what, which type, which provider) → a command that holds the switch. It does the mechanical part and prints only the matching case's instructions. The document keeps the command and when to run it.
- **Code, from something the agent does** (runs a command, edits a file) → a hook that enforces or shows the rule at that moment.
- **Only the agent, by judgement** → keep the condition visible and put the instruction behind a context pointer. Leave it inline when it is about as short as the pointer.
- **A decision model, from the prompt, action or reply** → one Markdown file per rule in `~/.agents/instructions/`: the condition in the `when:` frontmatter field, the rule as the body. The user's router judges the condition and shows only the body, so write a rule that makes sense without its condition. Add `at: reply` when the rule is only about replies, and with it `send-back-if:`, a problem to look for in the finished reply, when missing the rule is worth a second reply. Name something visible in the reply ("the reply names a file without linking to it") and try it on good and bad replies. The other fields are at the top of `~/.agents/context-router/instructions.mjs`. Check the files with `node ~/.agents/context-router/check-skills.mjs`. `AGENTS.md` holds only what every agent should always see.

For the first two, read ~/.agents/skills/compile-instruction/SKILL.md and follow it.

## Invoking other skills

Reference another skill when this skill makes some specific use of it, not just because the two are related.

- **`activation: model`** (in catalog): `Call the Skill tool with "<skill_name>".` or `Call the Skill tool <n> times, for "<skill_1>", "<skill_2>", ..., and "<skill_n>".`
- **Any other `activation`** (`disable-model-invocation: true`): `Read ~/.agents/skills/<skill_name>/SKILL.md.` (global) or `Read .agents/skills/<skill_name>/SKILL.md.` (repo); list multiple paths in one `Read` instruction.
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
