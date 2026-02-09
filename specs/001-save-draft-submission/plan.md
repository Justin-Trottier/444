# Implementation Plan: Save Draft Submission

**Branch**: `001-save-draft-submission` | **Date**: February 9, 2026 | **Spec**: /home/just/493/specs/001-save-draft-submission/spec.md
**Input**: Feature specification from `/home/just/493/specs/001-save-draft-submission/spec.md`

## Summary

Enable authors to save draft submissions at any point with validation, explicit success confirmation, concurrent edit detection with overwrite confirmation, and draft expiration after 180 days of inactivity. Scope includes draft access restriction to the submitting author and clear feedback for invalid data.

## Technical Context

**Language/Version**: JavaScript (ES2020), HTML5, CSS3  
**Primary Dependencies**: None (vanilla web stack)  
**Storage**: Supabase Postgres (metadata) + Supabase Storage (manuscript file)  
**Testing**: `npm test` (project default)  
**Target Platform**: Modern web browsers  
**Project Type**: Web  
**Performance Goals**: Save confirmation within 15 seconds of user action  
**Constraints**: MVC architecture; vanilla HTML/CSS/JS only  
**Scale/Scope**: Conference CMS submissions; single-author draft ownership

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- Spec and plan exist in `/home/just/493/specs/001-save-draft-submission/` and match current scope. **Pass**
- User stories are prioritized and independently testable with acceptance scenarios. **Pass**
- Requirements and tasks reference story/requirement IDs and include exact file paths. **Pass (plan includes file paths; tasks in Phase 2 will reference FR/US IDs)**
- Use cases are documented in `UC-05.md` and acceptance tests in `UC-05-AT.md`, and both are referenced from the spec and plan. **Pass**
- CMS architecture and stack constraints are captured: MVC with vanilla HTML, CSS, and JavaScript only (or explicitly justified exceptions). **Pass**
- Testing commitment is explicit; if tests are required, test-first strategy is planned and tasked. **Pass (tests required; test-first noted in Phase 2 planning)**
- Complexity additions are justified (or recorded) in the Complexity Tracking table. **Pass (no additions)**

## Project Structure

### Documentation (this feature)

```text
/home/just/493/specs/001-save-draft-submission/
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

- Confirm existing draft persistence patterns in the CMS to align save/restore flows.
- Confirm existing validation rules for submission fields (e.g., email format).
- Confirm current navigation patterns for save confirmations in the submission flow.

### Output

- `/home/just/493/specs/001-save-draft-submission/research.md`

## Phase 1: Design & Contracts

### Data Model

- Derive draft submission entity fields and relationships from spec.
- Capture draft lifecycle transitions (active → expired).

### Contracts

- Define REST endpoints for create/save draft, retrieve draft, and list drafts for the submitting author.
- Include validation error and concurrency conflict responses.

### Quickstart

- Document minimal local flow to exercise saving a draft and handling validation/concurrency/expiration.

### Outputs

- `/home/just/493/specs/001-save-draft-submission/data-model.md`
- `/home/just/493/specs/001-save-draft-submission/contracts/openapi.yaml`
- `/home/just/493/specs/001-save-draft-submission/quickstart.md`

## Phase 1 Constitution Re-check

All constitution requirements remain satisfied after design updates. **Pass**

## Phase 2: Planning (Stop After Phase 2)

- Prepare tasks in `/home/just/493/specs/001-save-draft-submission/tasks.md` with FR/US references and exact file paths.
- Ensure tests are defined first per testing commitment.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| None | N/A | N/A |
