# Implementation Plan: Save Draft Submission

**Branch**: `005-save-draft-submission` | **Date**: 2026-02-27 | **Spec**: [/home/just7/444/444/specs/005-save-draft-submission/spec.md](/home/just7/444/444/specs/005-save-draft-submission/spec.md)
**Input**: Feature specification from `/specs/005-save-draft-submission/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

Deliver UC-05 draft-save behavior so authors can persist valid partial
submission progress at any stage, while invalid entered fields are blocked with
clear corrective feedback.

## Technical Context

**Language/Version**: JavaScript (ES2020), HTML5, CSS3  
**Primary Dependencies**: Vanilla web stack only; Supabase REST API via `fetch`  
**Storage**: Supabase Postgres (draft submission metadata)  
**Testing**: npm test && npm run lint  
**Target Platform**: Modern desktop and mobile web browsers
**Project Type**: web application (single project)  
**Performance Goals**: 95% of valid draft saves complete in under 10 seconds  
**Constraints**: MVC separation required; `src/` and `tests/` only; validate
entered fields before persistence; allow incomplete drafts when entered data is
valid  
**Scale/Scope**: UC-05 draft-save flow only (happy path + validation failure)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- [x] `UC-XX.md` source use cases are identified for this feature.
  - Evidence: `UC-05.md`
- [x] `UC-XX-AT.md` acceptance tests are identified and mapped to user stories.
  - Evidence: `UC-05-AT.md` (TC-14 through TC-15)
- [x] Architecture is MVC using vanilla HTML/CSS/JavaScript (ES2020) only.
  - Evidence: spec Architecture Constraints section
- [x] Source and test paths are rooted in `src/` and `tests/`.
  - Evidence: planned structure below
- [x] Data/storage access follows explicit service/model boundaries (no direct
      DB or storage calls from views/controllers).
  - Evidence: controller -> service -> model flow in design artifacts
- [x] Validation command `npm test && npm run lint` is defined and runnable.
  - Evidence: project command baseline in AGENTS.md

## Project Structure

### Documentation (this feature)

```text
specs/005-save-draft-submission/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── draft-submission-api.yaml
└── tasks.md
```

### Source Code (repository root)

```text
src/
├── controllers/
│   └── draft-submission-controller.js
├── models/
│   └── draft-submission-model.js
├── views/
│   ├── submit-manuscript.html
│   └── submit-manuscript.css
├── services/
│   └── draft-submission-service.js
└── lib/
    └── draft-validation.js

tests/
├── acceptance/
│   └── uc-05-save-draft-submission.test.js
├── integration/
│   └── draft-submission-flow.test.js
└── unit/
    └── draft-validation.test.js
```

**Structure Decision**: Single-project MVC structure under `src/` with
acceptance/integration/unit tests under `tests/`, aligned with constitution and
existing repository conventions.

## Phase 0: Research Summary

- Chosen draft policy: allow partial save at any stage, but validate all fields
  that are currently entered before persistence.
- Chosen save behavior: upsert a single active draft per author/session context
  to avoid duplicate in-progress records.
- Chosen rejection behavior: return field-level validation errors and keep
  current form state for immediate correction and retry.

## Phase 1: Design Summary

- Data model defines `DraftSubmission`, `DraftFieldSet`, and
  `DraftValidationResult` with partial-data semantics.
- Contract defines `POST /api/manuscripts/draft` behavior for successful save
  and validation-rejection paths.
- Quickstart defines local implementation workflow and test mapping to
  `UC-05-AT.md`.

## Constitution Check (Post-Design)

- [x] Use-case and acceptance-test traceability is preserved in all artifacts.
- [x] MVC boundaries are explicit in structure and quickstart workflow.
- [x] Test-first acceptance coverage from `UC-05-AT.md` is captured.
- [x] Supabase boundary discipline is enforced via service/model boundaries.
- [x] `npm test && npm run lint` remains the quality gate.

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| None | N/A | N/A |
