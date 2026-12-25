---
name: test-implementation
description: 'Test implementation: turn specified behavior into executable setup, invocation, and assertions. Use when implementing or reviewing behavior-verifying tests, agreeing public seams, or avoiding implementation-coupled assertions.'
activation: manual
disable-model-invocation: true
disable-router-invocation: true
source:
  - https://github.com/mattpocock/skills/blob/688f28b1fffc493a91d0d92f4a41ec1a8a853194/skills/engineering/tdd/SKILL.md#seams-where-tests-go
  - https://github.com/mattpocock/skills/blob/688f28b1fffc493a91d0d92f4a41ec1a8a853194/skills/engineering/tdd/SKILL.md#anti-patterns
  - https://github.com/mattpocock/skills/blob/688f28b1fffc493a91d0d92f4a41ec1a8a853194/skills/engineering/tdd/tests.md
  - https://github.com/mattpocock/skills/blob/688f28b1fffc493a91d0d92f4a41ec1a8a853194/skills/engineering/tdd/mocking.md#designing-for-mockability
---

# Test implementation

Use this reference to implement a check for specified behavior. These rules apply to tests intended to verify behavior, not automatically to temporary developer tests used to explore or implement something.

Before choosing test levels, verification modes, or test doubles: Read ~/.agents/skills/testing/SKILL.md.

When shaping an external interface for a test double, read [Designing external adapters for testability](mockability.md).

## Seams: where tests go

A **seam** is the public boundary you test at: the interface where you observe behavior without reaching inside. Tests live at seams, never against internals.

**Test only at pre-agreed seams.** Before writing any test, write down the seams under test. Seams agreed in the spec, ticket or test plan are already confirmed. Otherwise confirm them with the user. In an unattended run, use the highest existing seam and name it in the PR. You can't test everything, so agreeing the seams up front is how testing effort lands on the critical paths and complex logic instead of every edge case.

Ask: "What's the public interface, and which seams should we test?" Give each proposed seam a one-line note on what it catches and what it misses.

When the shape of that interface is itself in question (how deep the module is, where the seam belongs, what the interface should expose): Read ~/.agents/skills/codebase-design/SKILL.md. Use the module, interface, depth, seam, adapter, leverage, and locality vocabulary.

## Observable behavior

Observe what a caller can see, through the public interface rather than by bypassing it to inspect internal storage; several assertions may establish one behavior. Use an expectation independent of the implementation, such as a known value or an agreed example.

## Implementation coupling

A test that checks an internal collaborator, private method, or its call order can fail after a refactor even when behavior has not changed. Communication at an agreed external boundary can itself be observable behavior; choosing that verification mode belongs to the [testing model](../testing/SKILL.md).

## Tautological expectations

A test that recomputes the expected value like the implementation can pass by construction. Derive the expectation independently: a known value, not the implementation's own computation.
