# Tasks: Submit Review

**Input**: Design documents from `/specs/008-submit-review/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Acceptance and implementation tests are REQUIRED. For UC-08, derive tests from `UC-08-AT.md` and ensure tests fail before implementation.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2)
- Include exact file paths in descriptions

## Path Conventions

- **Single project (required for CMS)**: `src/`, `tests/` at repository root

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and baseline documentation

- [ ] T001 Create submit-review MVC and test directories in `src/controllers/`, `src/models/`, `src/views/`, `src/services/`, `src/lib/`, `tests/acceptance/`, `tests/integration/`, and `tests/unit/`
- [ ] T002 Create review submission API contract file at `specs/008-submit-review/contracts/review-submission-api.yaml`
- [ ] T003 Create feature documentation files at `specs/008-submit-review/research.md`, `specs/008-submit-review/data-model.md`, and `specs/008-submit-review/quickstart.md` if missing

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core submission infrastructure required by all user stories

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T004 Implement shared review validation helpers in `src/lib/review-validation.js`
- [ ] T005 [P] Implement review submission model methods in `src/models/submit-review-model.js`
- [ ] T006 [P] Implement submission service skeleton in `src/services/submit-review-service.js`
- [ ] T007 Implement submission controller skeleton in `src/controllers/submit-review-controller.js`
- [ ] T008 [P] Add submission view scaffold in `src/views/submit-review.html` and `src/views/submit-review.css`
- [ ] T009 Configure submission test harness in `tests/acceptance/uc-08-submit-review.test.js`, `tests/integration/submit-review-flow.test.js`, and `tests/unit/review-validation.test.js`

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - Submit Completed Review (Priority: P1) 🎯 MVP

**Goal**: Referee submits a complete review and the editor can access it.

**Independent Test**: Submit a fully completed review for an assigned paper and verify persistence plus editor visibility.

### Tests for User Story 1 ⚠️

- [ ] T010 [P] [US1] Add TC-20 acceptance test in `tests/acceptance/uc-08-submit-review.test.js`
- [ ] T011 [P] [US1] Add integration test for successful review submission flow in `tests/integration/submit-review-flow.test.js`
- [ ] T012 [P] [US1] Add unit tests for required-field pass cases in `tests/unit/review-validation.test.js`

### Implementation for User Story 1

- [ ] T013 [US1] Implement assignment authorization and review persistence in `src/models/submit-review-model.js`
- [ ] T014 [US1] Implement submission orchestration and editor-delivery trigger in `src/services/submit-review-service.js`
- [ ] T015 [US1] Implement success response mapping in `src/controllers/submit-review-controller.js`
- [ ] T016 [P] [US1] Implement review submit action in `src/views/submit-review.html`
- [ ] T017 [P] [US1] Implement base submission confirmation styles in `src/views/submit-review.css`
- [ ] T018 [US1] Wire client request to `POST /api/reviews/submissions` in `src/views/submit-review.html`

**Checkpoint**: User Story 1 is independently functional and testable

---

## Phase 4: User Story 2 - Block Submission on Missing Required Fields (Priority: P2)

**Goal**: Incomplete review forms are blocked with explicit validation feedback.

**Independent Test**: Leave required comments blank, submit, and verify blocked submission plus `All fields are required` message until corrected.

### Tests for User Story 2 ⚠️

- [ ] T019 [P] [US2] Add TC-21 acceptance test in `tests/acceptance/uc-08-submit-review.test.js`
- [ ] T020 [P] [US2] Add integration test for validation-blocked submission in `tests/integration/submit-review-flow.test.js`
- [ ] T021 [P] [US2] Add unit tests for blank and whitespace-only required fields in `tests/unit/review-validation.test.js`

### Implementation for User Story 2

- [ ] T022 [US2] Implement required-field and whitespace validation in `src/lib/review-validation.js`
- [ ] T023 [US2] Implement validation-failure response mapping in `src/controllers/submit-review-controller.js`
- [ ] T024 [US2] Implement blocked-submit error messaging in `src/views/submit-review.html`
- [ ] T025 [P] [US2] Implement validation error styles in `src/views/submit-review.css`
- [ ] T026 [US2] Extend model checks for duplicate-submission rejection in `src/models/submit-review-model.js`

**Checkpoint**: User Story 1 and User Story 2 both work independently

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Final quality, docs, and regression safety

- [ ] T027 [P] Update UC-08 implementation notes and test mapping in `specs/008-submit-review/quickstart.md`
- [ ] T028 Add regression test for duplicate submission handling in `tests/integration/submit-review-flow.test.js`
- [ ] T029 Run quality gate `npm test && npm run lint` and record outcomes in `specs/008-submit-review/quickstart.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies
- **Foundational (Phase 2)**: Depends on Setup completion; blocks all user stories
- **User Story 1 (Phase 3)**: Depends on Foundational completion
- **User Story 2 (Phase 4)**: Depends on Foundational completion and builds on submission baseline
- **Polish (Phase 5)**: Depends on completion of US1 and US2

### User Story Dependencies

- **US1 (P1)**: First MVP increment; no dependency on other user stories
- **US2 (P2)**: Depends on US1 baseline but remains independently testable

### Within Each User Story

- Tests first and failing before implementation
- Model/service/controller behavior before UI wiring completion
- Story complete before cross-story polish

### Parallel Opportunities

- Phase 2: T005, T006, and T008 can run in parallel
- US1: T010, T011, T012, T016, and T017 can run in parallel
- US2: T019, T020, T021, and T025 can run in parallel
- Polish: T027 and T028 can run in parallel

---

## Parallel Example: User Story 1

```bash
Task: "T010 [US1] Add TC-20 acceptance test in tests/acceptance/uc-08-submit-review.test.js"
Task: "T011 [US1] Add integration success-flow test in tests/integration/submit-review-flow.test.js"
Task: "T012 [US1] Add validation pass-case unit tests in tests/unit/review-validation.test.js"
Task: "T016 [US1] Implement review submit action in src/views/submit-review.html"
Task: "T017 [US1] Implement submission confirmation styles in src/views/submit-review.css"
```

## Parallel Example: User Story 2

```bash
Task: "T019 [US2] Add TC-21 acceptance test in tests/acceptance/uc-08-submit-review.test.js"
Task: "T020 [US2] Add integration validation-blocked submission test in tests/integration/submit-review-flow.test.js"
Task: "T021 [US2] Add blank/whitespace validation unit tests in tests/unit/review-validation.test.js"
Task: "T025 [US2] Implement validation error styles in src/views/submit-review.css"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1 and Phase 2
2. Complete Phase 3 (US1)
3. Validate US1 independently
4. Demo/deploy MVP submission flow

### Incremental Delivery

1. Deliver US1 (successful complete review submission)
2. Deliver US2 (validation-blocked incomplete submission)
3. Run polish and full regression gate

### Team Parallel Strategy

1. One developer handles model/service tasks while another handles view/controller tasks
2. Test authoring for acceptance/integration/unit can proceed in parallel before implementation
3. Merge per phase after tests pass

---

## Notes

- All tasks follow required checklist format: `- [ ] T### [P] [US#] Description with file path`
- Setup/Foundational/Polish tasks intentionally omit story labels
- User story tasks include `[US1]` or `[US2]` labels
- Each story has independent test criteria and runnable validation scope
