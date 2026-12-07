# Verification and release discipline

The standalone lead intake example covers validation, normalization, consent, bot-field detection, invalid channels, routing, repeated events, conflicting events, repeat-contact updates and no side effects after rejection.

Run the example locally with Node.js 20+; the test command is documented in the root README. Passing local tests establish the behavior of this sample only, not the live status of the original projects.

## Release checklist

- Define expected input/output and failure behavior.
- Run regression tests with synthetic data.
- Check secrets, credentials, private files and real contact records are excluded.
- Verify idempotency and reject unsafe inputs.
- Separate real external operations from test adapters.
- Require appropriate approvals for publishing, sending or spend.
- Track the environment, test evidence and unverified assumptions.
