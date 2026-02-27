# Implementation Plan: Submit Review

**Branch**: `008-submit-review` | **Date**: 2026-02-27 | **Spec**: [/home/just7/444/444/specs/008-submit-review/spec.md](/home/just7/444/444/specs/008-submit-review/spec.md)
**Input**: Feature specification from `/specs/008-submit-review/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

Implement UC-08 so referees can submit complete paper evaluations, with required-field validation that blocks incomplete submissions and only persists valid reviews for editor use.

## Technical Context

**Language/Version**: JavaScript (ES2020), HTML5, CSS3  
**Primary Dependencies**: Vanilla web stack only; Supabase REST API via `fetch`  
**Storage**: Supabase Postgres (review metadata)  
**Testing**: npm test && npm run lint  
**Target Platform**: Modern desktop and mobile web browsers
**Project Type**: web application (single project)  
**Performance Goals**: 95% of valid review submissions complete in under 5 seconds  
**Constraints**: MVC separation required; no direct DB calls from views/controllers; required fields cannot be blank; only assigned referees may submit reviews  
**Scale/Scope**: UC-08 submission flow only (main success + required-field validation extension)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- [x] `UC-XX.md` source use cases are identified for this feature.
  - Evidence: `UC-08.md`
- [x] `UC-XX-AT.md` acceptance tests are identified and mapped to user stories.
  - Evidence: `UC-08-AT.md` (TC-20 through TC-21)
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
specs/008-submit-review/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── review-submission-api.yaml
└── tasks.md
```

### Source Code (repository root)

```text
src/
├── controllers/
│   └── submit-review-controller.js
├── models/
│   └── submit-review-model.js
├── views/
│   ├── submit-review.html
│   └── submit-review.css
├── services/
│   └── submit-review-service.js
└── lib/
    └── review-validation.js

tests/
├── acceptance/
│   └── uc-08-submit-review.test.js
├── integration/
│   └── submit-review-flow.test.js
└── unit/
    └── review-validation.test.js
```

**Structure Decision**: Single-project MVC structure under `src/` with acceptance/integration/unit tests under `tests/`, consistent with CMS project standards.

## Phase 0: Research Summary

- Chosen validation policy: enforce strict required-field validation at submission, including trimming whitespace-only values.
- Chosen persistence behavior: save review only after validation passes and assignment authorization is confirmed.
- Chosen delivery behavior: mark review as editor-visible in the same successful submission flow to satisfy UC-08 "sent to editor" outcome.

## Phase 1: Design Summary

- Data model defines `PaperReviewSubmission`, `ReviewFormValidationResult`, and `EditorReviewInboxEvent`.
- Contract defines `POST /api/reviews/submissions` with success, validation-failure, unauthorized, and duplicate-submission outcomes.
- Quickstart maps implementation and test steps directly to TC-20 and TC-21.

## Constitution Check (Post-Design)

- [x] Use-case and acceptance-test traceability is preserved in all artifacts.
- [x] MVC boundaries are explicit in structure and quickstart workflow.
- [x] Test-first acceptance coverage from `UC-08-AT.md` is captured.
- [x] Supabase access is constrained to model/service layers.
- [x] `npm test && npm run lint` remains the quality gate.

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| None | N/A | N/A |
