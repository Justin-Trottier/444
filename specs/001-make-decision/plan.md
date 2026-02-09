# Implementation Plan: Make Decision

**Branch**: `001-make-decision` | **Date**: 2026-02-09 | **Spec**: `/home/just/493/specs/001-make-decision/spec.md`
**Input**: Feature specification from `/home/just/493/specs/001-make-decision/spec.md`



## Summary

Deliver the editor’s final decision flow: allow Accept/Reject only when exactly three reviews are complete, persist the decision and paper status, and notify the author. The plan follows MVC with vanilla HTML/CSS/JS, adds decision persistence and notification tracking, and includes tests for accept, reject, and blocked flows.

## Use Case References

- **Use Case**: `/home/just/493/UC-09.md`
- **Acceptance Tests**: `/home/just/493/UC-09-AT.md`

## Technical Context

**Language/Version**: JavaScript (ES2020), HTML5, CSS3  
**Primary Dependencies**: None (vanilla web stack)  
**Storage**: Supabase Postgres (CMS metadata)  
**Testing**: `npm test` (project test runner)  
**Target Platform**: Web (browser + server-rendered MVC)  
**Project Type**: Web application  
**Performance Goals**: Decision recorded within 2 minutes; notifications delivered within 5 minutes for 95% of cases  
**Constraints**: MVC architecture; vanilla HTML/CSS/JS only; decision only with exactly three completed reviews; single final decision without override in this scope  
**Scale/Scope**: Conference CMS scope; one decision per paper, per review cycle

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- [x] Spec and plan exist in `specs/001-make-decision/` and match current scope.
- [x] User stories are prioritized and independently testable with acceptance scenarios.
- [x] Requirements and tasks reference story/requirement IDs and include exact file paths.
- [x] Use cases are documented in `UC-09.md` and acceptance tests in `UC-09-AT.md`, and both are referenced from the spec and plan.
- [x] CMS architecture and stack constraints are captured: MVC with vanilla HTML, CSS, and JavaScript only (or explicitly justified exceptions).
- [x] Testing commitment is explicit; tests are required and a test-first strategy is planned and tasked.
- [x] Complexity additions are justified (or recorded) in the Complexity Tracking table.

## Project Structure

### Documentation (this feature)

```text
/home/just/493/specs/001-make-decision/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

```text
/home/just/493/src/
├── controllers/
├── models/
├── services/
└── views/

/home/just/493/tests/
├── integration/
└── unit/
```

**Structure Decision**: Use a single web application structure under `/home/just/493/src/` with MVC folders and `/home/just/493/tests/` for unit and integration tests.

## Complexity Tracking

No constitution violations requiring justification.

## Phase 0: Outline & Research

**Inputs**: `/home/just/493/specs/001-make-decision/spec.md`, `/home/just/493/specify/.specify/memory/constitution.md`  
**Outputs**: `/home/just/493/specs/001-make-decision/research.md`

## Phase 1: Design & Contracts

**Outputs**:
- `/home/just/493/specs/001-make-decision/data-model.md`
- `/home/just/493/specs/001-make-decision/contracts/openapi.yaml`
- `/home/just/493/specs/001-make-decision/quickstart.md`

**Agent Context Update**:
- Run `/home/just/493/specify/.specify/scripts/bash/update-agent-context.sh` for `codex`

## Phase 2: Task Planning

All tasks are test-first, reference user story (US) and requirement (FR) IDs, and include exact file paths.

1. **US1, FR-001, FR-002, FR-003, FR-006**: Add decision persistence and status transitions in `/home/just/493/src/models/decision.js` and `/home/just/493/src/models/paper.js`.
2. **US1, FR-001, FR-002, FR-003, FR-006**: Implement decision validation and save logic in `/home/just/493/src/services/decision-service.js`.
3. **US1, FR-004**: Implement author notification dispatch and status tracking in `/home/just/493/src/services/notification-service.js`.
4. **US1, FR-001, FR-002, FR-003, FR-004, FR-006**: Wire controller actions and routes in `/home/just/493/src/controllers/decision-controller.js`.
5. **US1, FR-001, FR-002, FR-005**: Update decision UI and blocking states in `/home/just/493/src/views/paper-details.html` and `/home/just/493/src/views/paper-details.js`.
6. **US2, FR-005**: Ensure decision action is disabled/hidden when fewer than three reviews in `/home/just/493/src/views/paper-details.html` and `/home/just/493/src/views/paper-details.js`.
7. **US1, FR-001, FR-002, FR-003, FR-004, FR-005, FR-006**: Add integration tests for accept/reject/block flows in `/home/just/493/tests/integration/make-decision.test.js`.
8. **US1, FR-004**: Add notification delivery failure coverage in `/home/just/493/tests/integration/decision-notification.test.js`.
9. **US2, FR-005**: Add unit validation tests in `/home/just/493/tests/unit/decision-eligibility.test.js`.

## Constitution Check (Post-Design)

- [x] Spec and plan exist in `specs/001-make-decision/` and match current scope.
- [x] User stories are prioritized and independently testable with acceptance scenarios.
- [x] Requirements and tasks reference story/requirement IDs and include exact file paths.
- [x] Use cases are documented in `UC-09.md` and acceptance tests in `UC-09-AT.md`, and both are referenced from the spec and plan.
- [x] CMS architecture and stack constraints are captured: MVC with vanilla HTML, CSS, and JavaScript only (or explicitly justified exceptions).
- [x] Testing commitment is explicit; tests are required and a test-first strategy is planned and tasked.
- [x] Complexity additions are justified (or recorded) in the Complexity Tracking table.
