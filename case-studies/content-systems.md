# AI content and workflow orchestration

## CyberSafe UA

**Problem:** coordinate editorial work, AI generation, media rendering, QA and publication across independent tasks.

**Architecture:** an eight-workflow n8n design spanning topic/source selection, scripts, Telegram review, voice/media rendering, callbacks, quality review and publishing. The design explicitly separates approval from external publication.

```mermaid
flowchart TD
    A[Topic and sources] --> B[Script generation]
    B --> C[Human approval]
    C --> D[Media generation]
    D --> E[Callback and QA]
    E --> F[Publish gate]
```

**Evidence:** historical C002 testing recorded a Telegram delivery and a YouTube Shorts upload accepted by YouTube. A full live end-to-end run across all planned channels is not established. [Channel](https://www.youtube.com/@cybersafe_ua) · [Historical example](https://youtu.be/TeqtXiyy2mE).

## KINETACTIC

**Problem:** make a multi-stage content pipeline inspectable, resumable and safer to operate.

**Approach:** 11 modules (S00–S10), with explicit state transitions, artifact handoffs, approval and quality gates. Paid generation and publication are gated.

**Evidence:** historical documentation reports 18/18 offline state tests passing, plus a synthetic end-to-end path through approval. A complete live execution with external generation and publication is not verified. [Historical channel](https://www.youtube.com/@kinetactic).

## What these projects demonstrate

- Decomposition of long workflows into stages with clear responsibility.
- Human review before publishing; explicit approval and rejection pathways.
- Validation of structured outputs and management of asynchronous callbacks.
- Distinction between local tests, synthetic end-to-end tests and actual external-service runs.

