# Reliable sales-event synchronization

A standalone reference for connecting a payment or sales provider to a spreadsheet or CRM without blindly appending duplicate rows.

**Scope:** independent synthetic demonstration, not a delivered Gumroad/Airtable integration. Provider authentication, webhooks and field mappings must be verified for each actual platform. No network activity, API keys or customer records.

## What it proves

- Stable sale ID, event-ID replay protection and revision order.
- Duplicate retry versus conflicting event detection.
- Refund updates and rejection of stale events.
- Integer minor-unit amounts, totals separated by currency.
- Validation before persistent actions would occur.

```mermaid
flowchart LR
    A[Normalized provider event] --> B{Validate}
    B -->|Invalid| C[Reject]
    B -->|Valid| D[Check ID and revision]
    D --> E[Upsert sale]
    E --> F[Reconcile totals]
```

## Run

```bash
node --test demos/sales-sync/sales-sync.test.mjs
node demos/sales-sync/example.mjs
```

The example creates one sale, handles an identical retry and applies a refund without producing a second sale record.

## Production requirements

Use verified provider event IDs, authenticated incoming events, a durable transactional database and a retry-safe table adapter. Some providers do not expose monotonic revisions; in that case use authoritative reconciliation rather than assuming webhook delivery order. Handle partial refunds, fees, taxes, backfills, rate limits and observability explicitly.

[Implementation](sales-sync.mjs) · [Tests](sales-sync.test.mjs)
