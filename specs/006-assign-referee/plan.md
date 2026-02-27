# Implementation Plan: Assign Referee

**Branch**: `006-assign-referee` | **Date**: 2026-02-27 | **Spec**: [/home/just7/444/444/specs/006-assign-referee/spec.md](/home/just7/444/444/specs/006-assign-referee/spec.md)
**Input**: Feature specification from `/specs/006-assign-referee/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

Implement UC-06 referee assignment so editors can assign eligible referees by email, while enforcing a strict workload cap of 5 active assignments and returning actionable feedback when blocked.

## Technical Context

**Language/Version**: JavaScript (ES2020), HTML5, CSS3  
**Primary Dependencies**: Vanilla web stack only; Supabase REST API via `fetch`  
**Storage**: Supabase Postgres (review metadata)  
**Testing**: npm test && npm run lint  
**Target Platform**: Modern desktop and mobile web browsers
**Project Type**: web application (single project)  
**Performance Goals**: 95% of eligible assignment flows complete in under 10 seconds  
**Constraints**: MVC separation required; no direct DB calls from views/controllers; enforce max-5 active assignments policy before persistence  
**Scale/Scope**: UC-06 assignment flow only (success path + workload-limit rejection)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- [x] `UC-XX.md` source use cases are identified for this feature.
  - Evidence: `UC-06.md`
- [x] `UC-XX-AT.md` acceptance tests are identified and mapped to user stories.
  - Evidence: `UC-06-AT.md` (TC-16 through TC-17)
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
specs/006-assign-referee/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── referee-assignment-api.yaml
└── tasks.md
```

### Source Code (repository root)

```text
src/
├── controllers/
│   └── referee-assignment-controller.js
├── models/
│   └── referee-assignment-model.js
├── views/
│   ├── assign-referee.html
│   └── assign-referee.css
├── services/
│   └── referee-assignment-service.js
└── lib/
    └── referee-workload-policy.js

tests/
├── acceptance/
│   └── uc-06-assign-referee.test.js
├── integration/
│   └── referee-assignment-flow.test.js
└── unit/
    └── referee-workload-policy.test.js
```

**Structure Decision**: Single-project MVC structure under `src/` with acceptance/integration/unit tests under `tests/`, consistent with CMS project standards.

## Phase 0: Research Summary

- Chosen workload rule: enforce hard cap at 5 active assignments, rejecting counts `>= 5`.
- Chosen assignment strategy: validate referee eligibility before creating assignment metadata.
- Chosen notification strategy: queue/send invitation immediately after successful assignment persistence and return clear status to editor.

## Phase 1: Design Summary

- Data model defines `RefereeAssignment`, `RefereeWorkloadSnapshot`, and `RefereeInvitation`.
- Contract defines `POST /api/papers/{paperId}/referees/assign` for success, workload-limit rejection, not-found, and auth failure outcomes.
- Quickstart maps implementation and test steps directly to TC-16 and TC-17.

## Constitution Check (Post-Design)

- [x] Use-case and acceptance-test traceability is preserved in all artifacts.
- [x] MVC boundaries are explicit in structure and quickstart workflow.
- [x] Test-first acceptance coverage from `UC-06-AT.md` is captured.
- [x] Supabase access is constrained to model/service layers.
- [x] `npm test && npm run lint` remains the quality gate.

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| None | N/A | N/A |
