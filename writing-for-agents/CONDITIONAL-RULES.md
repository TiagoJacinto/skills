# Conditional and enforceable rules

Where to put a rule that applies only in some situations, or that code could enforce. The principles for all agent documents are in [`SKILL.md`](SKILL.md).

When a rule can be made runnable or mechanically enforced instead of prose: Read ~/.agents/skills/compile-instruction/SKILL.md and follow it.

## Choosing where a branch goes

Text that applies only in some situations is a **branch**. Every reader pays for all the branches and needs one of them. Signs of a branch: "if", "when", "unless" or "only for"; a list or table with one entry per case; a rule for moving from one state to another, or for one tool, environment or file type.

For each branch, ask who can tell that its condition holds:

- **Code, from an input the agent can name** (from what to what, which type, which provider) → a command that holds the switch. It does the mechanical part and prints only the matching case's instructions. The document keeps the command and when to run it.
- **Code, from something the agent does** (runs a command, edits a file) → a hook that enforces or shows the rule at that moment. To show it, use a rule file in `~/.agents/instructions/` that names the event (`before-command`, `before-subagent`, `after-edit`, …), the conditions (`matches`, `paths`, `if`) and what to `do` (`show`, `pause-once`, `refuse`). To load a whole skill when a file is edited, set `edit-paths` in the skill's frontmatter instead. These never ask the decision model, so prefer them whenever they settle the condition or come close.
- **Only the agent, by judgement** → keep the condition visible and put the instruction behind a context pointer. Leave it inline when it is about as short as the pointer.
- **A decision model, from the prompt, action or reply** → one Markdown file per rule in `~/.agents/instructions/`: the condition in the `when:` frontmatter field, `ask-model: when` under each event where it can come up, the rule as the body. Put `matches` or `paths` in the same step to ask less often. The user's router judges the condition and shows only the body, so write a rule that makes sense without its condition. For a rule about replies, use the `prompt` event, and add `before-reply-ends` with `do: send-back-once` when missing the rule is worth a second reply. Its `ask-model` is a problem to look for in the finished reply. Name something visible in the reply ("the reply names a file without linking to it") and try it on good and bad replies. The whole format is at the top of `~/.agents/context-router/rules.ts`. Check the files with `bun ~/.agents/context-router/check-skills.ts`. `AGENTS.md` holds only what every agent should always see.
