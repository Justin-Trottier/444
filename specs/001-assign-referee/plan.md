# Implementation Plan: Assign Referee

**Branch**: `001-assign-referee` | **Date**: February 9, 2026 | **Spec**: /home/just/493/specs/001-assign-referee/spec.md
**Input**: Feature specification from `/home/just/493/specs/001-assign-referee/spec.md`

## Summary

Enable editors to assign referees by email, enforce a maximum of 5 active assignments, allow multiple referees per paper, prevent duplicate assignments to the same referee for the same paper, and record invitation failures while notifying editors. Invitations may target any email and create a referee record if none exists.

## Technical Context

**Language/Version**: JavaScript (ES2020), HTML5, CSS3  
**Primary Dependencies**: None (vanilla web stack)  
**Storage**: Supabase Postgres (metadata)  
**Testing**: `npm test && npm run lint`  
**Target Platform**: Modern web browsers  
**Project Type**: Web  
**Performance Goals**: Editor completes assignment in under 2 minutes; invitations delivered within 5 minutes for successful sends  
**Constraints**: MVC architecture; vanilla HTML/CSS/JS only  
**Scale/Scope**: Conference CMS review setup; multiple referees per paper; limit 5 active assignments per referee

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- Spec and plan exist in `/home/just/493/specs/001-assign-referee/` and match current scope. **Pass**
- User stories are prioritized and independently testable with acceptance scenarios. **Pass**
- Requirements and tasks reference story/requirement IDs and include exact file paths. **Pass (plan includes file paths; tasks in Phase 2 will reference FR/US IDs)**
- Use cases are documented in `UC-06.md` and acceptance tests in `UC-06-AT.md`, and both are referenced from the spec and plan. **Pass**
- CMS architecture and stack constraints are captured: MVC with vanilla HTML, CSS, and JavaScript only (or explicitly justified exceptions). **Pass**
- Testing commitment is explicit; if tests are required, test-first strategy is planned and tasked. **Pass (tests required; test-first noted in Phase 2 planning)**
- Complexity additions are justified (or recorded) in the Complexity Tracking table. **Pass (no additions)**

## Project Structure

### Documentation (this feature)

```text
/home/just/493/specs/001-assign-referee/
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
/home/just/493/tests/
```

**Structure Decision**: Single web project using `/home/just/493/src/` with tests under `/home/just/493/tests/`.

## Phase 0: Outline & Research

### Research Tasks

- Confirm existing referee and review-assignment data structures and how active assignments are counted.
- Confirm current email invitation delivery mechanism and how failures are surfaced to editors.
- Confirm any existing UI patterns for reviewer assignment in the CMS.

### Output

- `/home/just/493/specs/001-assign-referee/research.md`

## Phase 1: Design & Contracts

### Data Model

- Define referee, paper, review assignment, and invitation records with status fields.
- Capture assignment lifecycle and which states count as active (pending, in-progress only).
- Capture uniqueness constraint for one referee per paper (no duplicates).

### Contracts

- Define endpoints for creating assignments by email, querying assignment counts, and handling duplicate attempts.
- Include responses for limit violations and invitation delivery failure notices.

### Quickstart

- Document minimal end-to-end flow: assign a referee, hit limit at 5, attempt duplicate, and simulate invitation failure.

### Outputs

- `/home/just/493/specs/001-assign-referee/data-model.md`
- `/home/just/493/specs/001-assign-referee/contracts/openapi.yaml`
- `/home/just/493/specs/001-assign-referee/quickstart.md`

## Phase 1 Constitution Re-check

All constitution requirements remain satisfied after design updates. **Pass**

## Phase 2: Planning (Stop After Phase 2)

- Prepare tasks in `/home/just/493/specs/001-assign-referee/tasks.md` with FR/US references and exact file paths.
- Ensure tests are defined first per testing commitment.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| None | N/A | N/A |
