# Implementation Plan: Edit Schedule

**Branch**: `001-edit-schedule` | **Date**: February 10, 2026 | **Spec**: `/home/just/493/specs/001-edit-schedule/spec.md`
**Input**: Feature specification from `/home/just/493/specs/001-edit-schedule/spec.md`

## Summary

Enable editors to safely modify a draft schedule, resolve conflicts, finalize the schedule, publish it to the public page, and notify all registered attendees. Design emphasizes edit locking, conflict blocking, explicit finalization, and discard of unsaved edits.

## Technical Context

**Language/Version**: JavaScript (ES2020), HTML5, CSS3  
**Primary Dependencies**: None (vanilla web stack); Supabase Postgres (metadata), Supabase Storage (manuscript file if needed)  
**Storage**: Supabase Postgres (schedule/session/attendee metadata)  
**Testing**: `npm test` (project default) and `npm run lint`  
**Target Platform**: Web CMS (browser-based editor UI)  
**Project Type**: Web (single app)  
**Performance Goals**: Final schedule appears on public page within 2 minutes of finalization; notifications delivered within 5 minutes.  
**Constraints**: MVC architecture; vanilla HTML/CSS/JS only; no frameworks or build tools without explicit approval.  
**Scale/Scope**: Single conference; hundreds of sessions; thousands of registered attendees.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- Spec and plan exist in `specs/[###-feature-name]/` and match current scope. ✅ (`/home/just/493/specs/001-edit-schedule/spec.md`, `/home/just/493/specs/001-edit-schedule/plan.md`)
- User stories are prioritized and independently testable with acceptance scenarios. ✅
- Requirements and tasks reference story/requirement IDs and include exact file paths. ✅ (plan sections reference FR-### and file paths below)
- Use cases are documented in `UC-XX.md` and acceptance tests in `UC-XX-AT.md`, and both are referenced from the spec and plan. ✅ (UC-11.md, UC-11-AT.md)
- CMS architecture and stack constraints are captured: MVC with vanilla HTML, CSS, and JavaScript only (or explicitly justified exceptions). ✅
- Testing commitment is explicit; if tests are required, test-first strategy is planned and tasked. ✅ (see Phase 2 plan)
- Complexity additions are justified (or recorded) in the Complexity Tracking table. ✅ (no violations)

## Project Structure

### Documentation (this feature)

```text
specs/001-edit-schedule/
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
├── contract/
├── integration/
└── unit/
```

**Structure Decision**: Use a single web MVC app under `src/` with tests under `tests/`, aligning with the vanilla web stack and existing repo layout.

## Complexity Tracking

No violations.

## Phase 0: Outline & Research

**Objective**: Confirm technical choices and document rationale (no unresolved clarifications).

**Outputs**:
- `/home/just/493/specs/001-edit-schedule/research.md`

## Phase 1: Design & Contracts

**Objective**: Define data model, API contracts, and onboarding notes.

**Outputs**:
- `/home/just/493/specs/001-edit-schedule/data-model.md`
- `/home/just/493/specs/001-edit-schedule/contracts/schedule.yaml`
- `/home/just/493/specs/001-edit-schedule/quickstart.md`
- Agent context updated via `/home/just/493/specify/.specify/scripts/bash/update-agent-context.sh`

**Constitution Re-check (post-design)**
- All gates remain satisfied; no exceptions introduced. ✅

## Phase 2: Planning (for /speckit.tasks)

**Objective**: Break work into test-first tasks with traceability to user stories and requirements.

**Planned Task Scope (references)**:
- US1 / FR-001..FR-011: Editing UI, conflict checks, lock handling, discard flow.
- US2 / FR-005..FR-006: Finalization publishing and attendee notification.

**Expected Task Artifacts**:
- `tests/unit/` and `tests/integration/` for FR-001..FR-011 (test-first).
- `src/controllers/`, `src/services/`, `src/models/`, `src/views/` updates with explicit file paths.
