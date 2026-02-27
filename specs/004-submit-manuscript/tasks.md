# Tasks: Submit Manuscript

**Input**: Design documents from `/specs/004-submit-manuscript/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Acceptance and implementation tests are REQUIRED. For UC-04, derive tests from `UC-04-AT.md` and ensure tests fail before implementation.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2)
- Include exact file paths in descriptions

## Path Conventions

- **Single project (required for CMS)**: `src/`, `tests/` at repository root

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and baseline configuration

- [ ] T001 Create manuscript-submission MVC and test directories in `src/controllers/`, `src/models/`, `src/views/`, `src/services/`, `src/lib/`, `tests/acceptance/`, `tests/integration/`, and `tests/unit/`
- [ ] T002 Create manuscript submission API contract file at `specs/004-submit-manuscript/contracts/manuscript-submission-api.yaml` aligned to `POST /api/manuscripts`
- [ ] T003 Create feature documentation files at `specs/004-submit-manuscript/research.md`, `specs/004-submit-manuscript/data-model.md`, and `specs/004-submit-manuscript/quickstart.md` if missing

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core submission infrastructure required by all user stories

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T004 Implement shared manuscript validation helpers in `src/lib/manuscript-validation.js`
- [ ] T005 [P] Implement manuscript persistence model methods in `src/models/manuscript-model.js`
- [ ] T006 [P] Implement manuscript service skeleton in `src/services/manuscript-service.js` with model boundary calls only
- [ ] T007 Implement manuscript controller skeleton in `src/controllers/manuscript-controller.js` for request handling and response mapping
- [ ] T008 [P] Create submission view scaffold in `src/views/submit-manuscript.html` and style scaffold in `src/views/submit-manuscript.css`
- [ ] T009 Configure manuscript test harness files in `tests/acceptance/uc-04-submit-manuscript.test.js`, `tests/integration/manuscript-submission-flow.test.js`, and `tests/unit/manuscript-validation.test.js`

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - Submit Valid Manuscript Successfully (Priority: P1) 🎯 MVP

**Goal**: Logged-in authors can submit required metadata and an allowed file under 7MB.

**Independent Test**: Submit valid metadata and valid PDF/Word/Latex file under 7MB, then verify persistence, success message, and redirect.

### Tests for User Story 1 ⚠️

- [ ] T010 [P] [US1] Add TC-10 acceptance test for successful submission in `tests/acceptance/uc-04-submit-manuscript.test.js`
- [ ] T011 [P] [US1] Add integration test for controller-to-service success flow in `tests/integration/manuscript-submission-flow.test.js`
- [ ] T012 [P] [US1] Add unit tests for required metadata and accepted file rules in `tests/unit/manuscript-validation.test.js`

### Implementation for User Story 1

- [ ] T013 [US1] Implement successful metadata persistence and file reference storage in `src/models/manuscript-model.js`
- [ ] T014 [US1] Implement valid submission orchestration in `src/services/manuscript-service.js`
- [ ] T015 [US1] Implement success response mapping and redirect handling in `src/controllers/manuscript-controller.js`
- [ ] T016 [P] [US1] Implement submission form fields and file input in `src/views/submit-manuscript.html`
- [ ] T017 [P] [US1] Implement base submit-manuscript styles in `src/views/submit-manuscript.css`
- [ ] T018 [US1] Wire client-side submission request to `POST /api/manuscripts` from `src/views/submit-manuscript.html`

**Checkpoint**: User Story 1 is independently functional and testable

---

## Phase 4: User Story 2 - Block Invalid Submission Inputs (Priority: P2)

**Goal**: Unsupported file formats, oversized files, and missing fields are rejected with clear feedback.

**Independent Test**: Submit invalid format, >7MB file, and missing field cases; verify blocked persistence and precise validation feedback.

### Tests for User Story 2 ⚠️

- [ ] T019 [P] [US2] Add TC-11 unsupported-file-format acceptance test in `tests/acceptance/uc-04-submit-manuscript.test.js`
- [ ] T020 [P] [US2] Add TC-12 oversized-file acceptance test in `tests/acceptance/uc-04-submit-manuscript.test.js`
- [ ] T021 [P] [US2] Add TC-13 missing-required-field acceptance test in `tests/acceptance/uc-04-submit-manuscript.test.js`
- [ ] T022 [P] [US2] Add integration tests for validation-failure response mapping in `tests/integration/manuscript-submission-flow.test.js`
- [ ] T023 [P] [US2] Add unit tests for file-type, file-size, and blank-field failures in `tests/unit/manuscript-validation.test.js`

### Implementation for User Story 2

- [ ] T024 [US2] Implement invalid-format and oversized-file rejection logic in `src/services/manuscript-service.js`
- [ ] T025 [US2] Implement validation-error response mapping in `src/controllers/manuscript-controller.js`
- [ ] T026 [US2] Implement inline error message rendering and resubmit behavior in `src/views/submit-manuscript.html`
- [ ] T027 [P] [US2] Implement validation error-state styling in `src/views/submit-manuscript.css`
- [ ] T028 [US2] Expand validation helpers for MIME mismatch, extension mismatch, and whitespace-only fields in `src/lib/manuscript-validation.js`

**Checkpoint**: User Story 1 and User Story 2 both work independently

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Final quality, documentation, and regression guardrails

- [ ] T029 [P] Update UC-04 implementation notes and test mapping in `specs/004-submit-manuscript/quickstart.md`
- [ ] T030 Add regression test for correction-and-resubmission after validation failure in `tests/integration/manuscript-submission-flow.test.js`
- [ ] T031 Run full quality gate `npm test && npm run lint` and record outcomes in `specs/004-submit-manuscript/quickstart.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies
- **Foundational (Phase 2)**: Depends on Setup completion; blocks all user stories
- **User Story 1 (Phase 3)**: Depends on Foundational completion
- **User Story 2 (Phase 4)**: Depends on Foundational completion and integrates with US1 flow
- **Polish (Phase 5)**: Depends on completion of US1 and US2

### User Story Dependencies

- **US1 (P1)**: First MVP increment, no dependency on other user stories
- **US2 (P2)**: Depends on US1 submission baseline but remains independently testable

### Within Each User Story

- Tests first and failing before implementation
- Model/service/controller behavior before UI wiring completion
- Story complete before cross-story polish

### Parallel Opportunities

- Phase 2: T005, T006, and T008 can run in parallel
- US1: T010, T011, T012, T016, and T017 can run in parallel
- US2: T019, T020, T021, T022, T023, and T027 can run in parallel
- Polish: T029 and T030 can run in parallel

---

## Parallel Example: User Story 1

```bash
Task: "T010 [US1] Add TC-10 acceptance test in tests/acceptance/uc-04-submit-manuscript.test.js"
Task: "T011 [US1] Add integration success-flow test in tests/integration/manuscript-submission-flow.test.js"
Task: "T012 [US1] Add validation unit tests in tests/unit/manuscript-validation.test.js"
Task: "T016 [US1] Implement submission form fields in src/views/submit-manuscript.html"
Task: "T017 [US1] Implement submission form styles in src/views/submit-manuscript.css"
```

## Parallel Example: User Story 2

```bash
Task: "T019 [US2] Add unsupported-format acceptance test in tests/acceptance/uc-04-submit-manuscript.test.js"
Task: "T020 [US2] Add oversized-file acceptance test in tests/acceptance/uc-04-submit-manuscript.test.js"
Task: "T021 [US2] Add missing-field acceptance test in tests/acceptance/uc-04-submit-manuscript.test.js"
Task: "T022 [US2] Add integration validation-failure tests in tests/integration/manuscript-submission-flow.test.js"
Task: "T023 [US2] Add validation unit failure tests in tests/unit/manuscript-validation.test.js"
Task: "T027 [US2] Implement validation-error styles in src/views/submit-manuscript.css"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1 and Phase 2
2. Complete Phase 3 (US1)
3. Validate US1 independently
4. Demo/deploy MVP manuscript submission flow

### Incremental Delivery

1. Deliver US1 (successful manuscript submission)
2. Deliver US2 (validation rejection and correction flow)
3. Run polish and full regression gate

### Team Parallel Strategy

1. One developer handles model/service tasks while another handles view tasks
2. Test authoring for acceptance/integration/unit can proceed in parallel before implementation
3. Merge per phase after tests pass

---

## Notes

- All tasks follow required checklist format: `- [ ] T### [P] [US#] Description with file path`
- Setup/Foundational/Polish tasks intentionally omit story labels
- User story tasks include required `[US1]` or `[US2]` labels
- Each story has independent test criteria and runnable validation scope
