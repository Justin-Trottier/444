# Implementation Plan: Generate Schedule

**Branch**: `010-generate-schedule` | **Date**: 2026-02-27 | **Spec**: [/home/just7/444/444/specs/010-generate-schedule/spec.md](/home/just7/444/444/specs/010-generate-schedule/spec.md)
**Input**: Feature specification from `/specs/010-generate-schedule/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

Implement UC-10 so administrators can run Algorithm X to generate an HTML conference schedule from accepted papers and notify accepted-paper authors, while safely handling empty-input and conflict conditions.

## Technical Context

**Language/Version**: JavaScript (ES2020), HTML5, CSS3  
**Primary Dependencies**: Vanilla web stack only; Supabase REST API via `fetch`  
**Storage**: Supabase Postgres (schedule/session/notification metadata)  
**Testing**: npm test && npm run lint  
**Target Platform**: Modern desktop and mobile web browsers
**Project Type**: web application (single project)  
**Performance Goals**: 95% of successful schedule generations complete HTML render and author notifications in under 10 seconds  
**Constraints**: MVC separation required; no direct DB calls from views/controllers; generation blocked or explicit-empty when no accepted papers; conflict failures must be explicit  
**Scale/Scope**: UC-10 schedule-generation workflow only (success path, no-accepted-papers handling, and conflict failure path)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- [x] `UC-XX.md` source use cases are identified for this feature.
  - Evidence: `UC-10.md`
- [x] `UC-XX-AT.md` acceptance tests are identified and mapped to user stories.
  - Evidence: `UC-10-AT.md` (TC-24 through TC-25)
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
specs/010-generate-schedule/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── schedule-generation-api.yaml
└── tasks.md
```

### Source Code (repository root)

```text
src/
├── controllers/
│   └── generate-schedule-controller.js
├── models/
│   └── generate-schedule-model.js
├── views/
│   ├── generate-schedule.html
│   └── generate-schedule.css
├── services/
│   └── generate-schedule-service.js
└── lib/
    └── schedule-algorithm-runner.js

tests/
├── acceptance/
│   └── uc-10-generate-schedule.test.js
├── integration/
│   └── generate-schedule-flow.test.js
└── unit/
    └── schedule-algorithm-runner.test.js
```

**Structure Decision**: Single-project MVC structure under `src/` with acceptance/integration/unit tests under `tests/`, consistent with CMS project standards.

## Phase 0: Research Summary

- Chosen generation precondition policy: require at least one accepted paper before Algorithm X execution.
- Chosen publication policy: persist generation outcome and rendered HTML before dispatching author notifications.
- Chosen failure policy: represent unschedulable conflicts as explicit conflict outcomes with actionable error messaging.

## Phase 1: Design Summary

- Data model defines `ScheduleGenerationRequest`, `GeneratedSchedule`, and `ScheduleNotificationDispatch`.
- Contract defines `POST /api/schedule/generate` with success, empty-input, conflict, and unauthorized outcomes.
- Quickstart maps implementation and verification steps directly to TC-24 and TC-25.

## Constitution Check (Post-Design)

- [x] Use-case and acceptance-test traceability is preserved in all artifacts.
- [x] MVC boundaries are explicit in structure and quickstart workflow.
- [x] Test-first acceptance coverage from `UC-10-AT.md` is captured.
- [x] Supabase access is constrained to model/service layers.
- [x] `npm test && npm run lint` remains the quality gate.

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| None | N/A | N/A |
