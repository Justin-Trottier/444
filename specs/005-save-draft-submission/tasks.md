# Tasks: Save Draft Submission

**Input**: Design documents from `/specs/005-save-draft-submission/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Acceptance and implementation tests are REQUIRED. For UC-05, derive tests from `UC-05-AT.md` and ensure tests fail before implementation.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2)
- Include exact file paths in descriptions

## Path Conventions

- **Single project (required for CMS)**: `src/`, `tests/` at repository root

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and baseline configuration

- [ ] T001 Create draft-save MVC and test directories in `src/controllers/`, `src/models/`, `src/views/`, `src/services/`, `src/lib/`, `tests/acceptance/`, `tests/integration/`, and `tests/unit/`
- [ ] T002 Create draft-submission API contract file at `specs/005-save-draft-submission/contracts/draft-submission-api.yaml` aligned to `POST /api/manuscripts/draft`
- [ ] T003 Create feature documentation files at `specs/005-save-draft-submission/research.md`, `specs/005-save-draft-submission/data-model.md`, and `specs/005-save-draft-submission/quickstart.md` if missing

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core draft-save infrastructure required by all user stories

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T004 Implement shared draft validation helpers in `src/lib/draft-validation.js`
- [ ] T005 [P] Implement draft persistence model methods in `src/models/draft-submission-model.js`
- [ ] T006 [P] Implement draft-save service skeleton in `src/services/draft-submission-service.js` with model boundary calls only
- [ ] T007 Implement draft-save controller skeleton in `src/controllers/draft-submission-controller.js` for request handling and response mapping
- [ ] T008 [P] Add save-draft view scaffold updates in `src/views/submit-manuscript.html` and `src/views/submit-manuscript.css`
- [ ] T009 Configure draft-save test harness files in `tests/acceptance/uc-05-save-draft-submission.test.js`, `tests/integration/draft-submission-flow.test.js`, and `tests/unit/draft-validation.test.js`

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - Save Valid Draft Progress (Priority: P1) 🎯 MVP

**Goal**: Authors can save valid partial submission progress and receive success notification.

**Independent Test**: Enter valid partial draft data, click Save, and verify draft persistence plus success feedback.

### Tests for User Story 1 ⚠️

- [ ] T010 [P] [US1] Add TC-14 acceptance test for valid draft save in `tests/acceptance/uc-05-save-draft-submission.test.js`
- [ ] T011 [P] [US1] Add integration test for controller-to-service successful draft upsert flow in `tests/integration/draft-submission-flow.test.js`
- [ ] T012 [P] [US1] Add unit tests for valid entered-field checks in `tests/unit/draft-validation.test.js`

### Implementation for User Story 1

- [ ] T013 [US1] Implement successful draft upsert persistence in `src/models/draft-submission-model.js`
- [ ] T014 [US1] Implement valid draft-save orchestration in `src/services/draft-submission-service.js`
- [ ] T015 [US1] Implement success response mapping in `src/controllers/draft-submission-controller.js`
- [ ] T016 [P] [US1] Implement Save Draft UI action in `src/views/submit-manuscript.html`
- [ ] T017 [P] [US1] Implement base save-draft button and notification styles in `src/views/submit-manuscript.css`
- [ ] T018 [US1] Wire client-side Save Draft request to `POST /api/manuscripts/draft` from `src/views/submit-manuscript.html`

**Checkpoint**: User Story 1 is independently functional and testable

---

## Phase 4: User Story 2 - Block Invalid Draft Data (Priority: P2)

**Goal**: Invalid entered draft data is rejected with clear feedback and retry path.

**Independent Test**: Enter invalid email in draft data, click Save, and verify blocked save with explicit error messaging.

### Tests for User Story 2 ⚠️

- [ ] T019 [P] [US2] Add TC-15 invalid-data draft-save acceptance test in `tests/acceptance/uc-05-save-draft-submission.test.js`
- [ ] T020 [P] [US2] Add integration test for validation-failure response mapping in `tests/integration/draft-submission-flow.test.js`
- [ ] T021 [P] [US2] Add unit tests for invalid-email and invalid-entered-field cases in `tests/unit/draft-validation.test.js`

### Implementation for User Story 2

- [ ] T022 [US2] Implement invalid-draft rejection handling in `src/services/draft-submission-service.js`
- [ ] T023 [US2] Implement validation-error response mapping in `src/controllers/draft-submission-controller.js`
- [ ] T024 [US2] Implement inline validation error rendering and retry behavior in `src/views/submit-manuscript.html`
- [ ] T025 [P] [US2] Implement validation error-state styles for draft save in `src/views/submit-manuscript.css`
- [ ] T026 [US2] Expand draft validation helpers for whitespace-only and malformed entered values in `src/lib/draft-validation.js`

**Checkpoint**: User Story 1 and User Story 2 both work independently

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Final quality, documentation, and regression guardrails

- [ ] T027 [P] Update UC-05 implementation notes and test mapping in `specs/005-save-draft-submission/quickstart.md`
- [ ] T028 Add regression test for invalid-then-corrected draft save retry in `tests/integration/draft-submission-flow.test.js`
- [ ] T029 Run full quality gate `npm test && npm run lint` and record outcomes in `specs/005-save-draft-submission/quickstart.md`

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
- **US2 (P2)**: Depends on US1 draft-save baseline but remains independently testable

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
Task: "T010 [US1] Add TC-14 acceptance test in tests/acceptance/uc-05-save-draft-submission.test.js"
Task: "T011 [US1] Add integration success-flow test in tests/integration/draft-submission-flow.test.js"
Task: "T012 [US1] Add validation unit tests in tests/unit/draft-validation.test.js"
Task: "T016 [US1] Implement Save Draft UI action in src/views/submit-manuscript.html"
Task: "T017 [US1] Implement Save Draft styles in src/views/submit-manuscript.css"
```

## Parallel Example: User Story 2

```bash
Task: "T019 [US2] Add invalid-data acceptance test in tests/acceptance/uc-05-save-draft-submission.test.js"
Task: "T020 [US2] Add integration validation-failure test in tests/integration/draft-submission-flow.test.js"
Task: "T021 [US2] Add invalid-entered-field unit tests in tests/unit/draft-validation.test.js"
Task: "T025 [US2] Implement draft-save error styles in src/views/submit-manuscript.css"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1 and Phase 2
2. Complete Phase 3 (US1)
3. Validate US1 independently
4. Demo/deploy MVP draft-save flow

### Incremental Delivery

1. Deliver US1 (successful valid draft save)
2. Deliver US2 (invalid data rejection and correction flow)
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
