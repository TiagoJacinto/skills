---
name: skill-mechanics
description: Front matter and local conventions for skills. Use when adding, installing or copying a skill from elsewhere, or creating, editing, splitting or renaming one, wherever it is stored.
activation: model
edit-paths:
  - "**/SKILL.md"
  - "**/.agents/skills/*"
source: https://github.com/mattpocock/skills/blob/321658273cb1d20b76026717d027d505790106d4/skills/productivity/writing-for-agents/SKILL-MECHANICS.md
disable-model-invocation: false
disable-router-invocation: true
---

# Skill mechanics

When you write or change a skill's body, also call the Skill tool with "writing-for-agents". Adding someone else's skill unchanged doesn't need it.

## Adding a skill from elsewhere

Change only the front matter. Everything below it, and every other file in the skill's folder, stays identical to upstream, even where it breaks a convention here or names a skill that isn't installed; tell the user about those instead of fixing them.

Copy the whole folder at a pinned commit instead of running `npx skills add`, whose updates would overwrite the front matter. Then set the fields below: `source` always, `activation` by who will notice the need, and `kind` and `scope` when they apply. Keep upstream fields such as `license`. Tell the user which `activation` you chose and why.

## Before creating or extending a skill

Search project and global skills for the intended outcome, including non-`model` skills omitted from the catalog. Read likely matches and compare when they run, what they deliver and which steps they own.

- Same outcome and trigger → extend the existing editable skill. Put provider, domain or mode differences behind conditional references.
- Shared steps across distinct outcomes → reference one authoritative procedure from each consumer.
- Create a separate skill only when its trigger and outcome are independently useful. Check who manages an existing skill before editing it.

## Frontmatter

```yaml
name: <folder name>
description: <see activation>
activation: model | router | manual | dependency | deprecated
edit-paths: [<glob>]    # only when editing certain files calls for the skill
kind: [analysis]        # only when it applies
scope: project | global # required with kind
source: <pinned URL>    # only when copied or adapted
tool-source: <repo URL>  # only when it documents an installed tool: where the tool is released
tool-version: <command>  # with tool-source: prints the installed version
```

Leave out `disable-model-invocation` and `disable-router-invocation`: they are generated from `activation`. After creating or editing a skill, run `bun ~/.agents/context-router/check-skills.ts`: it generates them, checks the frontmatter and the references between skills, and explains each problem. Where that script doesn't exist, set `disable-model-invocation: true` by hand for every value except `model`.

### activation

`activation` decides which ways of needing a skill load it:

| `activation` | Agent notices mid-task | User's prompt matches | Another skill needs it | User types its name |
|---|---|---|---|---|
| `model` | loads | – | Skill tool | loads |
| `router` | – | loads | by path | loads |
| `manual` | – | – | by path | loads |
| `dependency` | – | – | by path (its main use) | loads |
| `deprecated` | – | – | only from deprecated skills | loads |

The prompt router is a hook that reads each user prompt and picks the matching `router` skills. Claude Code is told to load them with the Skill tool, so they survive compaction; other harnesses get the full text. It never sees a need that arises mid-task.

Choose by who notices the need:

- **Only the agent can, mid-task** → `model`. Its description costs context every turn, so write trigger branches and nothing else.
- **The user's prompt shows it** → `router` for a narrow skill, `model` for one needed often. A `router` description uses the words a user would type; keep the body small, since a match loads all of it.
- **It should run only when asked** → `manual`. The description is a one-line summary for the user.
- **Only other skills use it** → `dependency`. It behaves like `manual`; the label records who is expected to load it. Shared reference can also live in a plain file outside the skill system.
- **It is retired** → `deprecated`. Leave it out of bulk audits and edits.

When two values still fit, read `~/.agents/context-router/ACTIVATION-MATRIX.md` if it exists.

### Changing activation

Run `bun ~/.agents/context-router/set-activation.ts <skill> <activation>`. It makes the change and prints what that particular change leaves for you to do, with the lines to edit. `--dry-run` only prints. Where that script doesn't exist, change the field, rewrite the description for its new reader, and update every reference to the skill.

### edit-paths

Globs, as a list or a comma-separated string. When the agent edits a matching file, a hook tells it to load the skill, once until compaction. Reading a file doesn't count. This adds to `activation`: a `model` skill still loads by its description, and a `manual` one with `edit-paths` loads only for those files or when asked.

Use it when the file alone shows the need. The agent hears of the skill as it makes the first edit, so a skill it must read before that also needs a trigger in its description. Only global skills in Claude Code, Codex and Antigravity get this.

Never use `paths`: Claude Code hides a skill that has it until a matching file is touched.

### kind

A label for searching; no tool acts on it. Add it when the skill itself names what it analyses (codebase, app, docs, machine) and leads to improvements there:

- `[analysis]`: reports findings; fixes only if asked or approved.
- `[analysis, fix]`: also makes the changes as part of the job.

Omit it when the user must bring the object (a bug, a text, a metric), when the skill reviews work done, or when it proposes no improvements.

### scope

What an analysis skill examines: `project` for one codebase or its product, `global` for the machine, agent sessions or work across projects.

### source

When a skill is copied or adapted from a repository, record its origin in front matter as a commit-pinned URL: `source: https://github.com/<owner>/<repo>/tree/<40-character commit>/<skill folder>`. When only parts were used, list each part as a `blob` URL to the file, with `#<heading-anchor>` for a single section. The commit is the last upstream version reviewed. `source` names where the skill started; the local copy may differ freely. Keep `source` when editing the skill; omit it for original skills.

### tool-source and tool-version

When a skill, copied or original, documents an installed app or CLI, record where the tool is released and the command that prints its installed version: `tool-source: https://github.com/<owner>/<repo>` and `tool-version: <tool> --version`. Write the skill for that version; for a copied skill, take the upstream text that matches it. Omit both for tools run at their latest version, such as `npx <tool>@latest`.

## Invoking other skills

Reference another skill when this skill makes some specific use of it, not just because the two are related.

- **`activation: model`** (in catalog): `Call the Skill tool with "<skill_name>".` or `Call the Skill tool <n> times, for "<skill_1>", "<skill_2>", ..., and "<skill_n>".`
- **Any other `activation`** (`disable-model-invocation: true`): `Read ~/.agents/skills/<skill_name>/SKILL.md.` (global) or `Read .agents/skills/<skill_name>/SKILL.md.` (repo); list multiple paths in one `Read` instruction.
- Use ordinary paths or Markdown links for non-skill files. State only the invocation and trigger condition; the target owns its own rules and procedure.

## Editing an installed skill

Before editing a skill in `~/.agents/skills/`, check whether it is installed via `npx skills` (listed in `~/.agents/.skill-lock.json`). If it is, uninstall it from `npx skills` first (preserving the local copy you intend to edit, or removing its lockfile entry) so future `npx skills update` runs do not overwrite your changes. Before removing the entry, record its origin as `source`.

## Splitting by invocation

The invocation cut of splitting (the sequence cut lives in `writing-for-agents`): split off a `model` skill only when you have a distinct leading word that should trigger it autonomously (a trigger word you actually use in your prompts). You pay context load for the new always-loaded description, so that autonomous reach has to be worth it.

## Index skills

When `manual` skills multiply past what you can remember, that piled-up cognitive load is cured by an **index skill**: one `manual` skill that names the others, their `SKILL.md` paths, and when to reach for each, so the human has one skill to remember instead of many and the agent can read the chosen skill's `SKILL.md` directly.
