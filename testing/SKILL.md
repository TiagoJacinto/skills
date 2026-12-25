---
name: testing
description: 'Testing taxonomy: test purposes, levels, verification modes, and doubles. Use when choosing the kind of test, its boundary, or how to observe its subject.'
activation: manual
disable-model-invocation: true
disable-router-invocation: true
source: https://github.com/mattpocock/skills/blob/688f28b1fffc493a91d0d92f4a41ec1a8a853194/skills/engineering/tdd/SKILL.md#anti-patterns
---

# Testing model

Use this model to choose the subject, verification style, and test doubles for each test. A level describes how the test views its subject, so the same component can take different roles at different test boundaries.

## Test purposes

A temporary developer test helps explore or implement something and may be deleted afterward. A retained behavior-verifying test protects a specified behavior. Acceptance tests implement concrete acceptance examples. Purpose and level are separate: the level describes the subject boundary, not whether a test should be retained or what makes it valuable.

## Test levels

- **Level 1, Stateless Input-Output.** A typical unit test exercises a direct Input-Output System and uses result verification. The subject retains no state: input enters one of its operations and a direct output returns. A policy object is Level 1 when the test exercises `policy.isAllowed(input)` and observes its returned decision.
- **Level 2, Stateful.** A typical unit test exercises a Stateful System and uses state verification. The subject retains information across interactions, so the test performs an action and then inquires about the resulting state. Aggregates, entities, and stateful adapters can be Level 2 subjects.
- **Level 3, Application.** An application test verifies a Service, Use Case, or Application Layer API directly. A **high-value unit test** is an application-boundary unit test implementing a concrete acceptance example. It can use result, state, or communication verification according to whether the observed behavior is a direct output, a state transition, or an indirect input/output interaction.

A use case is a *Controller* in the Responsibility-Driven Design sense: it controls and directs collaborators, makes application-level decisions, delegates lower-level work, and makes collaborators interact. Controller describes a responsibility carried by a behavior-bearing module, component, aggregate, function, or class.

Application tests exercise those application-level decisions and coordination. Typical unit tests exercise lower-level responsibilities assigned to collaborators, including responsibilities reused across features. Those responsibilities may also execute transitively in application tests; that overlap is valid because the tests operate at different levels.

When selecting high-value acceptance tests as the approach: Read ~/.agents/skills/high-value-testing/SKILL.md for its specialized requirements.

## Test dimensions

Keep these dimensions separate from the subject level:

- **Boundary:** unit exercises the chosen system without communicating with another system; integration crosses an architectural boundary into infrastructure code or dependencies we did not write and are not responsible for. Several owned modules executing together does not itself make an integration test.
- **E2E scope:** Frontend Only E2E uses a real frontend with a fake backend; From Frontend E2E goes from UI to database; From API E2E goes from API to database. Name the real and replaced parts. Frontend tests act through user interactions and assert user-perceivable outcomes.
- **Classification:** high-value protects valuable outcomes; typical protects technical/internal responsibilities. Either can occur at different levels and boundaries.
- **Type:** contract, incoming integration, outgoing managed/unmanaged integration, domain rule, use-case acceptance, and other responsibility-specific tests.
- **Technique/environment:** property-based testing, mutation testing, fixtures, and local/deployed execution are independent choices.

## Choosing a boundary

Find the smallest boundary that exposes each real failure. A fake cannot prove a real adapter works; a state-model test cannot prove browser focus; a correct AI plan does not establish correct action execution.

For external services, distinguish managed and unmanaged dependencies. Controlled responses verify adapter handling; real infrastructure verifies managed adapters; sandbox/live checks verify current provider compatibility.

## Subject verification

The test level determines the available verification modes:

| Test level | System view | Verification |
| --- | --- | --- |
| Level 1 | Stateless direct Input-Output System | Result only |
| Level 2 | Stateful System | State only |
| Level 3 | Application System | Result, state, or communication |

- **Result verification** (Level 1 and 3): treat the observed operation as a direct Input-Output System: provide input and observe its direct output.
- **State verification** (Level 2 and 3): perform an action against a Stateful System, then inquire about the state it retained: at Level 2 through the stateful subject, at Level 3 through the application API.
- **Communication verification** (Level 3 only): treat a collaborator as an Indirect Input & Output System: preload its indirect inputs, execute the application subject, then inspect its recorded indirect outputs to verify attempted state changes.

At Level 3, one application action supports all three modes:

```ts
const createUserResponse = await application.users.createUser(createUserInput)

// result verification
expect(createUserResponse.email).toEqual(createUserInput.email)

// state verification
const getUserResponse = await application.users.getUserByEmail(createUserInput.email)
expect(getUserResponse.email).toEqual(createUserInput.email)

// communication verification
expect(contactListAPISpy.getTimesMethodCalled("addEmailToList")).toEqual(1)
```

An adapter can have different views at different test boundaries. As a Level 2 subject, a stateful adapter is verified through the state it retains. As a Level 3 collaborator, an outgoing adapter is an Indirect Input & Output System used to verify the application's communication with it rather than the adapter's correctness. A repository is one example: at Level 2, verify the state it retains; at Level 3, its queries supply indirect input and its recorded saves expose indirect output.

## Adapter test doubles

A double may only return, raise or write what the real dependency could. Take its behavior from an independent source: a recorded response, the dependency's docs or types, or a contract test. Otherwise the test passes against behavior that doesn't exist.

**Outgoing adapters** (repositories, gateways, notification senders, and others): prefer a hand-written in-memory spy. It implements the production interface, supplies controlled indirect input, and records outgoing calls for later inspection:

```ts
export class InMemoryUserRepositorySpy
  extends Spy<UsersRepository>
  implements UsersRepository
```

**Incoming adapters** (request handlers, HTTP controllers, and others): prefer the unit-test runner's native mocking facilities for their collaborators: `jest.fn()` under Jest, `vi.fn()` under Vitest, or the ecosystem equivalent. Use the runner already present in the project.
