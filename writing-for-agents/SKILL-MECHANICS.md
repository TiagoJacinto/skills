# Skill mechanics

The skill-specific branch of [`writing-for-agents`](SKILL.md): what changes when the document is a skill (frontmatter, editing installed skills, the invocation choice, and router skills). Everything else about writing it is the universal reference in `SKILL.md`.

## Before creating or extending a skill

Search project and global skills for the intended outcome, including user-invoked skills omitted from the catalog. Read likely matches and compare when they run, what they deliver and which steps they own.

- Same outcome and trigger → extend the existing editable skill. Put provider, domain or mode differences behind conditional references.
- Shared steps across distinct outcomes → reference one authoritative procedure from each consumer.
- Create a separate skill only when its trigger and outcome are independently useful. Check who manages an existing skill before editing it.

## Editing an installed skill

Before editing a skill in `~/.agents/skills/`, check whether it is installed via `npx skills` (listed in `~/.agents/.skill-lock.json`). If it is, uninstall it from `npx skills` first (preserving the local copy you intend to edit, or removing its lockfile entry) so future `npx skills update` runs do not overwrite your changes.

## Invocation

Two choices, trading the two loads:

- A **model-invoked** skill keeps a `description`, so the agent can discover and fire it autonomously, and other documents can invoke it via the Skill tool. You can still type its name: model-invocation always _includes_ user reach; a description only ever adds agent discovery, never removes the human's. The description is the skill's top-level context pointer, forced to stay loaded at all times: permanent context load in exchange for autonomous discoverability. Mechanics: omit `disable-model-invocation`, and write a model-facing description carrying the trigger branches (the pointer-writing rules in `SKILL.md` apply in full).
- A **user-invoked** skill strips the description from the agent's skill catalog: the agent won't discover it on its own and cannot invoke it via the Skill tool, while the human can still type its name, and `AGENTS.md` or another skill can still reach it by pointing to its `SKILL.md` path (see `Invoking other skills` in `SKILL.md`). Zero catalog context load; when triggered only by hand, it spends cognitive load (you are the index). Mechanics: set `disable-model-invocation: true`; the `description` becomes human-facing: a one-line summary, trigger lists stripped.

Decide by reach: if the agent should discover and fire the skill autonomously from the catalog (without an explicit pointer), keep it model-invoked. If it should only be reached when explicitly referenced in `AGENTS.md` or another skill, or when the user invokes it by hand, set `disable-model-invocation: true` so it pays no catalog context load, and point to its `SKILL.md` path.

Shared reference that multiple skills need can live in a user-invoked skill (reached by `SKILL.md` path) or in a plain reference file outside the skill system.

## Splitting by invocation

The invocation cut of splitting (the sequence cut lives in `SKILL.md`): split off a model-invoked skill only when you have a distinct leading word that should trigger it autonomously (a trigger word you actually use in your prompts). You pay context load for the new always-loaded description, so that autonomous reach has to be worth it.

## Router skills

When user-invoked skills multiply past what you can remember, that piled-up cognitive load is cured by a **router skill**: one user-invoked skill that names the others, their `SKILL.md` paths, and when to reach for each, so the human has one skill to remember instead of many and the agent can read the chosen skill's `SKILL.md` directly.
