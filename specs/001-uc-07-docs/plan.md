# Implementation Plan: Accept Review Assignment

**Branch**: `001-uc-07-docs` | **Date**: 2026-02-09 | **Spec**: /home/just/493/specs/001-uc-07-docs/spec.md
**Input**: Feature specification from `/specs/001-uc-07-docs/spec.md`

## Summary

Enable referees to accept review invitations with login confirmation, enforce the three-reviewer limit, and notify editors via in-app and email when a blocked acceptance occurs. This plan delivers the required workflows using the existing MVC vanilla web stack and CMS data model, with contracts to support invitation acceptance and assignment visibility.

## Technical Context

**Language/Version**: JavaScript (ES2020)  
**Primary Dependencies**: None (vanilla web stack)  
**Storage**: Supabase Postgres (CMS metadata)  
**Testing**: `npm test` (project standard)  
**Target Platform**: Web application (modern browsers)  
**Project Type**: web  
**Performance Goals**: Invitation acceptance reflected in user account within 1 minute; editor notifications dispatched within 5 minutes  
**Constraints**: MVC architecture; vanilla HTML/CSS/JS only; reviewer limit enforced at 3  
**Scale/Scope**: Conference-scale usage (hundreds of papers, thousands of users)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- Spec and plan exist in `specs/001-uc-07-docs/` and match current scope. ✅
- User stories are prioritized and independently testable with acceptance scenarios. ✅
- Requirements and tasks reference story/requirement IDs and include exact file paths. ✅
- Use cases are documented in `UC-07.md` and acceptance tests in `UC-07-AT.md`, and both are referenced from the spec and plan. ✅
- CMS architecture and stack constraints are captured: MVC with vanilla HTML, CSS, and JavaScript only. ✅
- Testing commitment is explicit; if tests are required, test-first strategy is planned and tasked. ✅
- Complexity additions are justified (or recorded) in the Complexity Tracking table. ✅ (no violations)

## Project Structure

### Documentation (this feature)

```text
specs/001-uc-07-docs/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

```text
src/
├── models/
├── services/
├── controllers/
└── views/

tests/
├── integration/
└── unit/
```

**Structure Decision**: Use a single web application structure with MVC-aligned folders under `src/` and test suites under `tests/`.

## Phase 0: Outline & Research

### Research Questions

- Confirm CMS metadata storage for reviewer assignments and invitations (Supabase Postgres) and identify relevant tables and constraints.
- Confirm notification delivery paths for editor alerts (in-app + email) and existing notification conventions.

### Output

- /home/just/493/specs/001-uc-07-docs/research.md

## Phase 1: Design & Contracts

### Data Model

- Define entities and relationships for review invitations, review assignments, papers, referees, and editor notifications.
- Specify validation rules for invitation expiry (14 days) and reviewer limit (max 3 accepted).

**Output**: /home/just/493/specs/001-uc-07-docs/data-model.md

### Contracts

- Define endpoints for accepting invitations and listing referee assignments.
- Ensure contracts expose editor notification retrieval for over-limit attempts.

**Output**: /home/just/493/specs/001-uc-07-docs/contracts/accept-review-assignment.yaml

### Quickstart

- Document local setup assumptions and how to exercise the acceptance flow in a dev environment.

**Output**: /home/just/493/specs/001-uc-07-docs/quickstart.md

### Agent Context Update

- Run `specify/.specify/scripts/bash/update-agent-context.sh codex` to sync agent guidance.

## Phase 2: Planning (Task Seeds)

- **US1 / FR-001, FR-002, FR-003**: Implement invitation acceptance flow after login in `src/controllers/review-invitations.js` and `src/services/review-assignments.js`.
- **US2 / FR-004, FR-007**: Enforce reviewer limit and block acceptance; emit editor notifications in `src/services/notifications.js` and `src/controllers/review-invitations.js`.
- **FR-006, FR-008**: Validate invitation expiry and invalid/withdrawn cases with clear messaging in `src/controllers/review-invitations.js` and `src/views/`.
- **Testing**: Write failing tests first for acceptance, limit blocking, and expiry handling in `tests/integration/review-invitations.test.js` and `tests/unit/review-assignments.test.js`.

## Constitution Re-Check (Post-Design)

- All constitution checks remain satisfied after Phase 1 artifacts. ✅

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| None | N/A | N/A |
