# Verification and release discipline

## Reproduce the current code evidence

Requires Node.js 20+. No installation of external dependencies is needed.

```bash
npm test
npm run demo
```

| Suite | Local verification, 2026-12-11 |
| --- | ---: |
| Lead intake | 11/11 |
| Sales-event synchronization | 9/9 |
| Human approval gate | 8/8 |
| **Total** | **28/28** |

All three examples also executed locally. This establishes the behavior of the standalone reference implementations, not the live status of original projects.

## Release checklist

- Define input/output, acceptance criteria and failure behavior.
- Use synthetic data and isolate credentials outside examples.
- Test idempotency, malformed input, stale events and approval boundaries.
- Keep external calls behind explicit, production-specific adapters.
- Validate provider capabilities and event contracts before integration.
- Add concurrent, persistence and recovery testing for production deployments.
- Require appropriate authorization for publication, payment or other consequential actions.
- Document the environment, test evidence and remaining assumptions.

## Limitations

The reference stores are in-memory and single-process. They are not production-ready persistence layers. Real deployments require authenticated requests, durable transaction boundaries, retention controls, role authorization, monitoring and provider-specific integration tests.
