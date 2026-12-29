# Output checklist (read right before replying)

Include every item for the ONE mode you selected in Phase 4. Omit items from
other modes.

## Mode: `ordinary` (no goal loop needed)
- [ ] State clearly: **ordinary task — no `/goal` loop needed**, and why (e.g., fits one turn).
- [ ] Risk rating from `risk-rating` (`danger: ...`, `one-way: ...`).
- [ ] Either execute (if low-risk, two-way, and already authorized) or ask one crisp confirmation naming any one-way/outward action.

## Mode: `instant` (start now)
- [ ] **Risk rating:** `danger: low`, `one-way: false` (explicitly printed).
- [ ] **Compact chosen contract:** span, outcome + verification command/result, three authority tiers (`Can do` / `Ask first` / `Must never do`), strategy (`fork` preferred in T3 Code when workspace/model/permissions fit), workspace, start time (`now`).
- [ ] **Action taken / next step:** proceed straight to Phase 5 (`contract.md` + `scripts/check-goal.mjs`). Never ask the user to type `/compact` or `/goal` if `fork` or a launch tool can do it.

## Mode: `propose` (propose everything once, pause before acting)
- [ ] **Do NOT execute one-way or mutating actions yet.**
- [ ] **Risk rating:** `danger: low|medium|high`, `one-way: true|false` + brief reason.
- [ ] **Span & exclusions:** starting state, included work, observable finish, excluded work.
- [ ] **Verification & feasibility:** exact command, observed result (from Phase 3), evidence path.
- [ ] **Authority (3 tiers):** `Can do`, `Ask first` (with supervisor-grantable note if supervised), `Must never do`, plus any hard stop.
- [ ] **Execution setup:** harness, session strategy (`fresh` / `fork` / `compact` / `this` + supervisor yes/no + deciding factors), coordination/model/effort (with reason), workspace, start time, material limits, human checkpoints.
- [ ] **Clear next step:** state what happens when the user replies (e.g., *"Reply `go` to draft and return `/goal ...`"* — never blur this with ordinary execution). List only genuine open decisions.

## Mode: `blocked` (**Draft — not ready to start**)
- [ ] Label clearly: **Draft — not ready to start**.
- [ ] Risk rating (`danger: ...`, `one-way: ...`).
- [ ] Exact unmet prerequisite from Phase 3 (distinguish missing permission vs. missing evidence/access/capability). **Do NOT fabricate verification evidence or give `/goal` start commands.**
- [ ] Present the concrete choice: supply the prerequisite, or revise scope/approach.
