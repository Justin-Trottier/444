# Task Plan: Save Draft Submission

**Branch**: `001-save-draft-submission` | **Date**: February 9, 2026 | **Spec**: /home/just/493/specs/001-save-draft-submission/spec.md
**Input**: Implementation plan from `/home/just/493/specs/001-save-draft-submission/plan.md`

## Implementation Strategy

- Deliver MVP as User Story 1 (save valid draft with confirmation and post-save options).
- Add User Story 2 (block save on invalid data with preserved values) after US1 is stable.
- Layer concurrency detection and expiration handling as cross-cutting behaviors within US1/US2 flows.
- Tests are required and should be written before implementation for each story.

## Phase 1: Setup

- [ ] T001 Create base source and test directories at /home/just/493/src/ and /home/just/493/tests/
- [ ] T002 [P] Create MVC subdirectories at /home/just/493/src/models/, /home/just/493/src/services/, /home/just/493/src/controllers/, /home/just/493/src/views/

## Phase 2: Foundational

- [ ] T003 [P] Document draft data fields and lifecycle in /home/just/493/src/models/README.md (align with data-model.md)
- [ ] T004 [P] Define validation rules reference in /home/just/493/src/services/validation-rules.md (align with FR-002/FR-004)
- [ ] T005 [P] Add API contract reference in /home/just/493/src/services/contracts.md (align with contracts/openapi.yaml)

## Phase 3: User Story 1 (P1) - Save Valid Draft

**Story Goal**: Allow an author to save a partially completed draft with valid entered fields and receive confirmation with options to continue or leave.

**Independent Test Criteria**: A user can save valid partial data, receives confirmation, and can choose to continue editing or leave and return later.

**Tests (Required - write first)**

- [ ] T006 [US1] Create test scaffold for save-draft flow in /home/just/493/tests/us1-save-valid-draft.test.js
- [ ] T007 [US1] Define test for saving valid partial data in /home/just/493/tests/us1-save-valid-draft.test.js
- [ ] T008 [US1] Define test for post-save confirmation options in /home/just/493/tests/us1-save-valid-draft.test.js

**Implementation Tasks**

- [ ] T009 [US1] Create Draft model in /home/just/493/src/models/draft.js (fields per data-model.md)
- [ ] T010 [US1] Implement DraftService.saveDraft in /home/just/493/src/services/draft-service.js (FR-001, FR-002, FR-003, FR-006, FR-009)
- [ ] T011 [US1] Add DraftController.saveDraft in /home/just/493/src/controllers/draft-controller.js (handles save + confirmation options)
- [ ] T012 [US1] Create save confirmation view in /home/just/493/src/views/save-confirmation.html (continue/leave options)
- [ ] T013 [US1] Wire save action in submission form view /home/just/493/src/views/submission-form.html (save button behavior)

## Phase 4: User Story 2 (P2) - Block Save on Invalid Data

**Story Goal**: Prevent saving when any entered field is invalid, show clear feedback, and preserve entered values for correction.

**Independent Test Criteria**: Invalid entries block save, errors are shown, and all entered values remain in place.

**Tests (Required - write first)**

- [ ] T014 [US2] Create test scaffold for invalid-save flow in /home/just/493/tests/us2-block-invalid-save.test.js
- [ ] T015 [US2] Define test for blocking save with invalid data in /home/just/493/tests/us2-block-invalid-save.test.js
- [ ] T016 [US2] Define test for preserving values after validation errors in /home/just/493/tests/us2-block-invalid-save.test.js

**Implementation Tasks**

- [ ] T017 [US2] Implement validation in /home/just/493/src/services/validation-service.js (FR-002, FR-004, FR-005, FR-011)
- [ ] T018 [US2] Integrate validation results into DraftService.saveDraft in /home/just/493/src/services/draft-service.js
- [ ] T019 [US2] Update DraftController.saveDraft to return validation errors in /home/just/493/src/controllers/draft-controller.js
- [ ] T020 [US2] Update submission form view to display validation feedback and preserve values in /home/just/493/src/views/submission-form.html

## Phase 5: Polish & Cross-Cutting Concerns

- [ ] T021 [P] Add concurrency detection path in /home/just/493/src/services/draft-service.js (FR-007)
- [ ] T022 [P] Add overwrite confirmation handling in /home/just/493/src/controllers/draft-controller.js (FR-007)
- [ ] T023 [P] Add expiration handling in /home/just/493/src/services/draft-service.js (FR-010)
- [ ] T024 [P] Add expired-draft notice view in /home/just/493/src/views/expired-draft.html (FR-010)
- [ ] T025 [P] Add tests for concurrency warning in /home/just/493/tests/polish-concurrency.test.js
- [ ] T026 [P] Add tests for expired draft access in /home/just/493/tests/polish-expiration.test.js

## Dependencies

- User Story order: US1 → US2
- Cross-cutting tasks (T021–T026) depend on US1/US2 core flows.

## Parallel Execution Examples

- **US1**: T006 and T007 can run in parallel; T009 can proceed in parallel with T006–T008.
- **US2**: T014 and T015 can run in parallel; T017 can proceed in parallel with T014–T016.

## Validation

- All tasks use the required checklist format with IDs, checkboxes, and file paths.
- Tests are defined before implementation in each user story phase.
