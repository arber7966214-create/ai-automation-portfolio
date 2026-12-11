# Revision-bound human approval

A dependency-free offline reference for AI-generated content, customer communications or operations that require a review before action.

## Behavior

```mermaid
stateDiagram-v2
    [*] --> Pending
    Pending --> Approved: approve revision
    Pending --> Rejected: reject revision
    Approved --> Executed: simulated action
    Approved --> Pending: edit creates new revision
    Rejected --> Pending: edit creates new revision
```

Approvals are bound to a particular revision. Editing or reverting content creates a new revision and invalidates the old approval. Unapproved, stale or rejected content cannot execute; repeated execution produces no duplicate outbox entry.

```bash
node --test demos/approval-gate/approval-gate.test.mjs
node demos/approval-gate/example.mjs
```

**Boundary:** this is an in-memory demonstration with one process and no live sends. A production system needs authenticated reviewers, authorization/role policy, durable transaction boundaries, audit history, a retry-safe external adapter and concurrency tests.

[Implementation](approval-gate.mjs) · [Tests](approval-gate.test.mjs)
