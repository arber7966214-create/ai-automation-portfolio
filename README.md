# Viacheslav Potalap

**AI Automation Engineer · Business Systems & API Integration**

I design and build dependable automations that connect business tools, reduce manual handoffs, and keep important actions under human control. My focus is practical delivery: clear data contracts, integrations that tolerate failures, tested workflows, and documented handover.

[LinkedIn](https://www.linkedin.com/in/viacheslav-potalap/) · [VIASTRIDE](https://viastride.com/en) · [GitHub profile](https://github.com/arber7966214-create)

---

## Working code — inspect, run, verify

Three independent, dependency-free JavaScript reference implementations use synthetic data. They require **Node.js 20+** and make no external requests.

| Reference implementation | What it demonstrates | Verification |
| --- | --- | --- |
| [Sales-event synchronization](demos/sales-sync/README.md) | Reliable order-to-table integration, duplicate protection, revision ordering, refund reconciliation, currency-safe amounts | [9 tests](demos/sales-sync/sales-sync.test.mjs) |
| [Lead intake & routing](demos/lead-intake/README.md) | Validated webhook payloads, contact normalization, consent, deduplication, safe routing and review state | [11 tests](demos/lead-intake/lead-intake.test.mjs) |
| [Human approval gate](demos/approval-gate/README.md) | Revision-bound approvals, rejection, stale approval protection and once-only simulated execution | [8 tests](demos/approval-gate/approval-gate.test.mjs) |

```bash
git clone https://github.com/arber7966214-create/ai-automation-portfolio.git
cd ai-automation-portfolio
npm test
npm run demo
```

### Architecture approach

```mermaid
flowchart LR
    A[Business event] --> B[Validate and normalize]
    B --> C[State and rules]
    C --> D[Approval when needed]
    D --> E[Execute and record]
```

These are reproducible portfolio demonstrations, **not** exports of private production systems or claims of completed client contracts. See the individual implementation notes for production requirements.

## Selected project experience

| Project | Scope | Evidence boundary |
| --- | --- | --- |
| [VIASTRIDE — lead intake](case-studies/business-automation.md#viastride) | Webhooks, CRM, Google Sheets, notifications, duplicate-safe intake | Historical integration tests; current deployment not independently verified |
| [CyberSafe UA](case-studies/content-systems.md#cybersafe-ua) | AI content pipeline, approval, rendering callbacks, QA and publication | Historical partial live tests |
| [RenewalProof](case-studies/business-automation.md#renewalproof) | B2B cybersecurity evidence workflow | Product prototype |
| [KINETACTIC](case-studies/content-systems.md#kinetactic) | Modular orchestration, state transitions and quality gates | Offline and synthetic tests |
| [VELYNTO](case-studies/business-automation.md#velynto) | Productized automation templates, onboarding and governance | Historical catalogue and product QA |
| [Meta Traffic Engine](case-studies/business-automation.md#meta-traffic-engine) | Marketing API integration and campaign safety | Historical paused campaign test |
| [Additional engineering prototypes](case-studies/engineering-prototypes.md) | Architecture, continuity, asset management and release QA | Prototype and design work |

## Technical capabilities

| Area | Tools and engineering practices |
| --- | --- |
| Workflow automation | n8n, webhooks, conditional routing, retries, idempotency, review gates |
| API integration | REST, JSON, Google Sheets, CRM, Telegram, validation and field mapping |
| AI-assisted systems | Structured outputs, prompt design, orchestration, evaluation and human approval |
| Software delivery | JavaScript, Node.js, GitHub, terminal, regression tests and handover documentation |
| Security & reliability | Data minimization, least privilege, secret isolation, controlled side effects |

**Training:** GoIT AI Automator program (243 hours, completed November 2026).

## How I deliver projects

1. **Scope:** understand the business process, desired outcome, current tools and constraints.
2. **Design:** map inputs, system boundaries, exceptions and acceptance criteria.
3. **Build:** implement the smallest reliable end-to-end workflow.
4. **Verify:** test duplicates, invalid data, retries, approvals and failure behavior.
5. **Handover:** deliver configuration, documentation, test evidence and operational guidance.

## Work with me

I am available for scoped automation and integration engagements: workflow builds and repairs, CRM and data synchronization, AI-assisted operations, and reliability improvements.

For a project discussion, share the current process, tools involved, desired result and known constraints.

[VIASTRIDE — project inquiry](https://viastride.com/en#contact) · [LinkedIn](https://www.linkedin.com/in/viacheslav-potalap/)

---

**Verification and confidentiality:** [Quality notes](quality/README.md). The public demos use synthetic inputs; historical case studies distinguish conceptual work, tests and independently verified results. No credentials, private source exports, customer data or unverified financial results are included.
