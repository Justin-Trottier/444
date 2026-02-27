# Implementation Plan: Submit Manuscript

**Branch**: `004-submit-manuscript` | **Date**: 2026-02-27 | **Spec**: [/home/just7/444/444/specs/004-submit-manuscript/spec.md](/home/just7/444/444/specs/004-submit-manuscript/spec.md)
**Input**: Feature specification from `/specs/004-submit-manuscript/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

Deliver UC-04 manuscript submission so logged-in authors can submit required
metadata with an allowed manuscript file, receive success redirect on valid
submissions, and get actionable validation feedback for invalid inputs.

## Technical Context

**Language/Version**: JavaScript (ES2020), HTML5, CSS3  
**Primary Dependencies**: Vanilla web stack only; Supabase REST/Storage APIs via `fetch`  
**Storage**: Supabase Postgres (metadata) + Supabase Storage (manuscript file)  
**Testing**: npm test && npm run lint  
**Target Platform**: Modern desktop and mobile web browsers
**Project Type**: web application (single project)  
**Performance Goals**: 95% of valid submissions complete in under 30 seconds  
**Constraints**: MVC separation required; `src/` and `tests/` only; file format
and 7MB limits enforced before persistence  
**Scale/Scope**: UC-04 submission flow only (success + validation failures)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- [x] `UC-XX.md` source use cases are identified for this feature.
  - Evidence: `UC-04.md`
- [x] `UC-XX-AT.md` acceptance tests are identified and mapped to user stories.
  - Evidence: `UC-04-AT.md` (TC-10 through TC-13)
- [x] Architecture is MVC using vanilla HTML/CSS/JavaScript (ES2020) only.
  - Evidence: spec Architecture Constraints section
- [x] Source and test paths are rooted in `src/` and `tests/`.
  - Evidence: planned structure below
- [x] Data/storage access follows explicit service/model boundaries (no direct
      DB or storage calls from views/controllers).
  - Evidence: controller -> service -> model/repository flow in design artifacts
- [x] Validation command `npm test && npm run lint` is defined and runnable.
  - Evidence: project command baseline in AGENTS.md

## Project Structure

### Documentation (this feature)

```text
specs/004-submit-manuscript/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── manuscript-submission-api.yaml
└── tasks.md
```

### Source Code (repository root)

```text
src/
├── controllers/
│   └── manuscript-controller.js
├── models/
│   └── manuscript-model.js
├── views/
│   ├── submit-manuscript.html
│   └── submit-manuscript.css
├── services/
│   └── manuscript-service.js
└── lib/
    └── manuscript-validation.js

tests/
├── acceptance/
│   └── uc-04-submit-manuscript.test.js
├── integration/
│   └── manuscript-submission-flow.test.js
└── unit/
    └── manuscript-validation.test.js
```

**Structure Decision**: Single-project MVC structure under `src/` with
acceptance/integration/unit tests under `tests/`, aligned with constitution and
current project layout.

## Phase 0: Research Summary

- Chosen submission UX pattern: complete metadata + file upload in one form,
  then deterministic success redirect or validation error feedback.
- Chosen validation boundary: enforce required fields, file type, and file size
  in shared validation/service layers before storage/database writes.
- Chosen persistence ordering: upload file to storage, then persist metadata
  referencing stored file path; surface recoverable error if any step fails.

## Phase 1: Design Summary

- Data model defines `ManuscriptSubmission`, `SubmissionFile`, and
  `SubmissionValidationResult` entities with validation and persistence states.
- Contract defines `POST /api/manuscripts` behavior for success and validation
  failures, including file-type and size-limit errors.
- Quickstart defines local implementation workflow and test mapping to
  `UC-04-AT.md`.

## Constitution Check (Post-Design)

- [x] Use-case and acceptance-test traceability is preserved in all artifacts.
- [x] MVC boundaries are explicit in structure and quickstart workflow.
- [x] Test-first acceptance coverage from `UC-04-AT.md` is captured.
- [x] Supabase boundary discipline is enforced via service/model boundaries.
- [x] `npm test && npm run lint` remains the quality gate.

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| None | N/A | N/A |
