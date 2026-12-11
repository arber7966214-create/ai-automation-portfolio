# Lead intake reference implementation

A dependency-free offline JavaScript demonstration of a business automation pattern. It is newly recreated for this public portfolio; it contains no production workflow exports or personal data.

## Run

Requires Node.js 20+.

```bash
node --test demos/lead-intake/lead-intake.test.mjs
node demos/lead-intake/example.mjs
```

Expected example: created → duplicate → rejected; one simulated action.

## Design

```mermaid
flowchart TD
    A[Incoming request] --> B{Valid and consented?}
    B -->|No| C[Reject]
    B -->|Yes| D{Known event ID?}
    D -->|Yes| E[Duplicate or conflict]
    D -->|No| F[Upsert lead]
    F --> G[Record simulated action if new]
```

- Validates required fields and allowed contact channels.
- Normalizes contact information and computes a deterministic lead key.
- Deduplicates retries using an event identifier; conflicts reject different content with the same ID.
- Preserves review status and manager notes when the same contact submits a new event.
- Never performs external calls; the outbox is a simulated action record.

## Integrating with real systems

For real deployment, replace the in-memory store with a durable transactional database, add a unique event key and transactional outbox, authenticate webhooks, restrict access and retention, protect sensitive data, and use retry-safe CRM/notification adapters. SHA-256 contact keys are not anonymous identifiers; protect them as personal data. Add concurrency, integration, failure-recovery and monitoring tests before use.

## Files

- [Core logic](lead-intake.mjs)
- [Regression tests](lead-intake.test.mjs)
- [Example](example.mjs)

