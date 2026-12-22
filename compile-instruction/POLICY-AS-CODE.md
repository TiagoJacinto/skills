# Policy as code

Use this branch when the instruction is a **policy** that must hold at a decision point. Turn it into **policy as code (PaC)**: executable logic that gives the same result for the same inputs and enforces the policy at the applicable decision point.

This branch replaces steps 1–4 of [SKILL.md](SKILL.md) for that policy.

## Locate the policy and decision point

Read the policy at its source. Identify its subjects, governed resources or actions, and the point where compliance can be evaluated and enforced. Find the existing execution path for that point, such as application authorization, infrastructure admission, deployment validation, tests, hooks, or CI.

**Complete when:** the policy scope, inputs, and enforceable decision point are named.

## Define the invariant

Rewrite the instruction as an observable invariant over repository state or command output. Specify:

- the inputs the gate reads
- the exact pass condition
- the exact failure condition
- cases outside the gate's scope

Use observable facts, not subjective judgement. If the full policy depends on intent or meaning that code cannot observe, isolate the enforceable part and state the remaining judgement explicitly.

**Complete when:** each in-scope input has one reproducible pass or fail result.

## Build the smallest gate

Implement the invariant with the system's existing policy engine, runtime, and conventions. Produce actionable denials or failures that name the subject or resource, the violated invariant, and the required fix. Add no new framework when an existing policy rule, authorization check, validator, script, test, or linter rule can enforce it.

**Complete when:** one command runs the gate locally and exits zero only when the invariant holds.

## Put the gate at the decision point

Wire the gate into every in-scope path that reaches the decision point. Keep one implementation as the source of truth. When code replaces policy prose, delete the replaced policy block and any redundant pointer from agent instructions. Do not add documentation by default; if documentation is explicitly required, describe usage without duplicating the policy.

**Complete when:** an in-scope action cannot bypass the gate through a normal execution path.

## Prove red and green

Create or use a minimal violating case and record that the gate fails for the intended reason. Restore or create the compliant case and record that the same command passes. Test important scope boundaries when they can cause false failures.

**Complete when:** evidence shows the gate red on a violation and green on compliance, with the system left green.

## Example: enforce an agent instruction

An `AGENTS.md` file tells an AI coding agent to follow a repository rule. Convert the enforceable part of that instruction into code, add it to the repository's required validation command, and make CI run the same command. The instruction then points to the gate instead of relying on the agent to interpret and remember the rule. The agent can report completion only after the gate passes.
