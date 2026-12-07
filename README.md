# Viacheslav Potalap | AI Automation Engineer

I build AI-assisted tools, workflow automation and integration prototypes for business operations, digital products and content production. My approach is to map the process, validate inputs, connect APIs, design for failure, test outcomes and keep a human approval step where the risk warrants it.

[LinkedIn](https://www.linkedin.com/in/viacheslav-potalap/) · [GitHub profile](https://github.com/arber7966214-create)

## Start here

| Project | What it demonstrates | Evidence / status |
| --- | --- | --- |
| [VIASTRIDE lead intake](case-studies/business-automation.md#viastride) | Webhooks, validation, idempotency, CRM and notifications | Historical integration tests |
| [RenewalProof](case-studies/business-automation.md#renewalproof) | B2B evidence workflow, product prototyping | Demo; no commercial adoption claimed |
| [VELYNTO](case-studies/business-automation.md#velynto) | Productized automation templates, onboarding, governance | Historical listing and product QA |
| [CyberSafe UA](case-studies/content-systems.md#cybersafe-ua) | Multi-step AI content pipeline, QA and human approval | Historical partial live tests |
| [KINETACTIC](case-studies/content-systems.md#kinetactic) | Modular orchestration, state transitions and quality gates | Offline and synthetic tests |
| [Meta Traffic Engine](case-studies/business-automation.md#meta-traffic-engine) | Marketing API integration, campaign safety | Paused campaign test |
| [Creative and software prototypes](case-studies/engineering-prototypes.md) | Modular architecture, continuity, asset and release QA | Prototype and design work |

## Run a working example

[Lead intake demo](demos/lead-intake/README.md) — a clean, standalone JavaScript implementation with validation, consent, safe routing, event-ID deduplication, and automated tests. It uses synthetic inputs and does not send real messages or call external services.

```bash
node --test demos/lead-intake/lead-intake.test.mjs
node demos/lead-intake/example.mjs
```

## Technical focus

- **AI-assisted engineering:** Codex, prompt design, structured outputs, agent orchestration and verification.
- **Automation:** n8n, webhooks, conditional flows, retries, idempotency, approval gates.
- **Integrations:** REST APIs, JSON, Google Sheets, CRM and Telegram integration patterns.
- **Delivery:** terminal, GitHub, JavaScript, regression tests, process documentation and troubleshooting.
- **Security:** data minimization, secret separation, least privilege and controlled side effects.

Training: GoIT AI Automator program, 243 hours, completed November 2026.

## How I work

1. Identify the manual task, measurement and constraints.
2. Map the happy path, exception paths and data contracts.
3. Implement the smallest safe end-to-end workflow.
4. Test invalid inputs, duplicates and failures before enabling side effects.
5. Document handover and improve based on feedback.

## Evidence and confidentiality

This public repository contains curated case descriptions and newly recreated, independent examples. The case studies distinguish historical tests, prototypes and live verification. They do not claim unverified revenue, savings, adoption, employment or current production operation. Private repositories, production configurations, credentials and customer data are not included. External links, where supplied, are historical references; availability can change.

[Quality and verification notes](quality/README.md)
