# Implementation Plan: Edit Schedule

**Branch**: `011-edit-schedule` | **Date**: 2026-02-27 | **Spec**: [/home/just7/444/444/specs/011-edit-schedule/spec.md](/home/just7/444/444/specs/011-edit-schedule/spec.md)
**Input**: Feature specification from `/specs/011-edit-schedule/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

Implement UC-11 so editors can modify a generated draft schedule, save it as the final version, publish it on the CMS webpage, and notify the audience with auditable delivery outcomes.

## Technical Context

**Language/Version**: JavaScript (ES2020), HTML5, CSS3  
**Primary Dependencies**: Vanilla web stack only; Supabase REST API via `fetch`  
**Storage**: Supabase Postgres (schedule/session/announcement metadata)  
**Testing**: npm test && npm run lint  
**Target Platform**: Modern desktop and mobile web browsers
**Project Type**: web application (single project)  
**Performance Goals**: 95% of successful finalize operations publish final schedule within 5 seconds  
**Constraints**: MVC separation required; no direct DB calls from views/controllers; conflict validation required before final save; publication must not expose partial edits  
**Scale/Scope**: UC-11 schedule-edit workflow only (edit/save final, publish, notify)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- [x] `UC-XX.md` source use cases are identified for this feature.
  - Evidence: `UC-11.md`
- [x] `UC-XX-AT.md` acceptance tests are identified and mapped to user stories.
  - Evidence: `UC-11-AT.md` (TC-26)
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
specs/011-edit-schedule/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── schedule-edit-api.yaml
└── tasks.md
```

### Source Code (repository root)

```text
src/
├── controllers/
│   └── edit-schedule-controller.js
├── models/
│   └── edit-schedule-model.js
├── views/
│   ├── edit-schedule.html
│   └── edit-schedule.css
├── services/
│   └── edit-schedule-service.js
└── lib/
    └── schedule-edit-validator.js

tests/
├── acceptance/
│   └── uc-11-edit-schedule.test.js
├── integration/
│   └── edit-schedule-flow.test.js
└── unit/
    └── schedule-edit-validator.test.js
```

**Structure Decision**: Single-project MVC structure under `src/` with acceptance/integration/unit tests under `tests/`, consistent with CMS project standards.

## Phase 0: Research Summary

- Chosen edit-save policy: validate room/time conflicts before promoting any schedule changes to final.
- Chosen publication policy: persist final schedule version before announcing it on the CMS webpage.
- Chosen notification policy: execute audience dispatch after publication and record per-recipient outcomes for retry safety.

## Phase 1: Design Summary

- Data model defines `ScheduleEditRequest`, `FinalScheduleVersion`, and `AudienceNotificationDispatch`.
- Contract defines `PATCH /api/schedule/final` for edit-save-finalize workflow with explicit success and error outcomes.
- Quickstart maps implementation and verification steps directly to TC-26.

## Constitution Check (Post-Design)

- [x] Use-case and acceptance-test traceability is preserved in all artifacts.
- [x] MVC boundaries are explicit in structure and quickstart workflow.
- [x] Test-first acceptance coverage from `UC-11-AT.md` is captured.
- [x] Supabase access is constrained to model/service layers.
- [x] `npm test && npm run lint` remains the quality gate.

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| None | N/A | N/A |
