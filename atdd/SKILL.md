---
name: atdd
description: 'ATDD: author or revise .feature scenarios and hand off implementation to hvtdd. Use when acceptance behavior needs feature-file changes.'
activation: manual
disable-model-invocation: true
disable-router-invocation: true
---

# Acceptance-Test-Driven Development

1. Read [Feature authoring](feature-authoring.md) to decide scenario coverage and follow the project's feature-file conventions. If existing scenarios already specify the requested behavior accurately, continue to step 3 without changing them.
2. For new or changed scenarios: Read ~/.agents/skills/behavior-specification/SKILL.md. Write the `.feature` changes directly as specified by Feature authoring.
3. Hand off bindings, implementation, and acceptance verification: Read ~/.agents/skills/hvtdd/SKILL.md.
