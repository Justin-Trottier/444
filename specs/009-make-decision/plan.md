# Implementation Plan: Make Decision

**Branch**: `009-make-decision` | **Date**: 2026-02-27 | **Spec**: [/home/just7/444/444/specs/009-make-decision/spec.md](/home/just7/444/444/specs/009-make-decision/spec.md)
**Input**: Feature specification from `/specs/009-make-decision/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

Implement UC-09 so editors can submit a final Accept/Reject decision only after three completed reviews, persist that decision, and notify the paper author.

## Technical Context

**Language/Version**: JavaScript (ES2020), HTML5, CSS3  
**Primary Dependencies**: Vanilla web stack only; Supabase REST API via `fetch`  
**Storage**: Supabase Postgres (decision and notification metadata)  
**Testing**: npm test && npm run lint  
**Target Platform**: Modern desktop and mobile web browsers
**Project Type**: web application (single project)  
**Performance Goals**: 95% of valid decision submissions complete with author notification in under 5 seconds  
**Constraints**: MVC separation required; no direct DB calls from views/controllers; decision blocked until 3 reviews complete; only authorized editors may decide  
**Scale/Scope**: UC-09 decision flow only (accept/reject success paths + incomplete-review blocking)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- [x] `UC-XX.md` source use cases are identified for this feature.
  - Evidence: `UC-09.md`
- [x] `UC-XX-AT.md` acceptance tests are identified and mapped to user stories.
  - Evidence: `UC-09-AT.md` (TC-22 through TC-23)
- [x] Architecture is MVC using vanilla HTML/CSS/JavaScript (ES2020) only.
  - Evidence: spec Architecture Constraints section
- [x] Source and test paths are rooted in `src/` and `tests/`.
  - Evidence: planned structure below
- [x] Data/storage access follows explicit service/model boundaries (no direct DB or storage calls from views/controllers).
  - Evidence: controller -> service -> model flow in design artifacts
- [x] Validation command `npm test && npm run lint` is defined and runnable.
  - Evidence: project command baseline in AGENTS.md

## Project Structure

### Documentation (this feature)

```text
specs/009-make-decision/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── decision-api.yaml
└── tasks.md
```

### Source Code (repository root)

```text
src/
├── controllers/
│   └── make-decision-controller.js
├── models/
│   └── make-decision-model.js
├── views/
│   ├── make-decision.html
│   └── make-decision.css
├── services/
│   └── make-decision-service.js
└── lib/
    └── decision-eligibility.js

tests/
├── acceptance/
│   └── uc-09-make-decision.test.js
├── integration/
│   └── make-decision-flow.test.js
└── unit/
    └── decision-eligibility.test.js
```

**Structure Decision**: Single-project MVC structure under `src/` with acceptance/integration/unit tests under `tests/`, consistent with CMS project standards.

## Phase 0: Research Summary

- Chosen eligibility policy: permit final decision only when review completion count is exactly three at submission time.
- Chosen persistence policy: save final decision only after authorization and eligibility checks pass.
- Chosen notification policy: trigger author notification immediately after successful decision persistence in the same workflow.

## Phase 1: Design Summary

- Data model defines `EditorialDecision`, `ReviewCompletionStatus`, and `AuthorDecisionNotification`.
- Contract defines `POST /api/papers/{paperId}/decision` with success, blocked, unauthorized, and duplicate outcomes.
- Quickstart maps implementation and verification steps directly to TC-22 and TC-23.

## Constitution Check (Post-Design)

- [x] Use-case and acceptance-test traceability is preserved in all artifacts.
- [x] MVC boundaries are explicit in structure and quickstart workflow.
- [x] Test-first acceptance coverage from `UC-09-AT.md` is captured.
- [x] Supabase access is constrained to model/service layers.
- [x] `npm test && npm run lint` remains the quality gate.

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| None | N/A | N/A |
