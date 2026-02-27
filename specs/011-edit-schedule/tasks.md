# Tasks: Edit Schedule

**Input**: Design documents from `/specs/011-edit-schedule/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Acceptance and implementation tests are REQUIRED. For UC-11, derive tests from `UC-11-AT.md` and ensure tests fail before implementation.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2)
- Include exact file paths in descriptions

## Path Conventions

- **Single project (required for CMS)**: `src/`, `tests/` at repository root

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and baseline documentation

- [ ] T001 Create edit-schedule MVC and test directories in `src/controllers/`, `src/models/`, `src/views/`, `src/services/`, `src/lib/`, `tests/acceptance/`, `tests/integration/`, and `tests/unit/`
- [ ] T002 Create schedule-edit API contract file at `specs/011-edit-schedule/contracts/schedule-edit-api.yaml`
- [ ] T003 Create feature documentation files at `specs/011-edit-schedule/research.md`, `specs/011-edit-schedule/data-model.md`, and `specs/011-edit-schedule/quickstart.md` if missing

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core schedule-edit infrastructure required by all user stories

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T004 Implement shared edit-validation helper in `src/lib/schedule-edit-validator.js`
- [ ] T005 [P] Implement schedule edit model methods in `src/models/edit-schedule-model.js`
- [ ] T006 [P] Implement schedule edit service skeleton in `src/services/edit-schedule-service.js`
- [ ] T007 Implement schedule edit controller skeleton in `src/controllers/edit-schedule-controller.js`
- [ ] T008 [P] Add schedule edit view scaffold in `src/views/edit-schedule.html` and `src/views/edit-schedule.css`
- [ ] T009 Configure schedule edit test harness in `tests/acceptance/uc-11-edit-schedule.test.js`, `tests/integration/edit-schedule-flow.test.js`, and `tests/unit/schedule-edit-validator.test.js`

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - Edit and Save Final Schedule (Priority: P1) 🎯 MVP

**Goal**: Editor updates draft schedule sessions and saves a validated final version.

**Independent Test**: Apply edit changes and verify saved final schedule plus conflict rejection behavior.

### Tests for User Story 1 ⚠️

- [ ] T010 [P] [US1] Add TC-26 acceptance test coverage in `tests/acceptance/uc-11-edit-schedule.test.js`
- [ ] T011 [P] [US1] Add integration test for successful final save in `tests/integration/edit-schedule-flow.test.js`
- [ ] T012 [P] [US1] Add unit tests for conflict validation outcomes in `tests/unit/schedule-edit-validator.test.js`

### Implementation for User Story 1

- [ ] T013 [US1] Implement draft-schedule loading and final-version persistence in `src/models/edit-schedule-model.js`
- [ ] T014 [US1] Implement edit validation and finalize orchestration in `src/services/edit-schedule-service.js`
- [ ] T015 [US1] Implement save-final response mapping in `src/controllers/edit-schedule-controller.js`
- [ ] T016 [P] [US1] Implement editable schedule table interactions in `src/views/edit-schedule.html`
- [ ] T017 [P] [US1] Implement edit and validation styles in `src/views/edit-schedule.css`
- [ ] T018 [US1] Wire client request to `PATCH /api/schedule/final` in `src/views/edit-schedule.html`

**Checkpoint**: User Story 1 is independently functional and testable

---

## Phase 4: User Story 2 - Publish Final Schedule on CMS Webpage (Priority: P2)

**Goal**: A successfully finalized schedule is announced as the official CMS webpage schedule.

**Independent Test**: Save final schedule and verify public webpage content updates to final version.

### Tests for User Story 2 ⚠️

- [ ] T019 [P] [US2] Add acceptance-style publication verification in `tests/acceptance/uc-11-edit-schedule.test.js`
- [ ] T020 [P] [US2] Add integration test for final schedule webpage publication in `tests/integration/edit-schedule-flow.test.js`
- [ ] T021 [P] [US2] Add unit tests for publication-state transitions in `tests/unit/schedule-edit-validator.test.js`

### Implementation for User Story 2

- [ ] T022 [US2] Implement final schedule publication persistence in `src/models/edit-schedule-model.js`
- [ ] T023 [US2] Implement publish orchestration and rollback-safe behavior in `src/services/edit-schedule-service.js`
- [ ] T024 [US2] Implement publication response mapping in `src/controllers/edit-schedule-controller.js`
- [ ] T025 [US2] Implement published-schedule rendering in `src/views/edit-schedule.html`
- [ ] T026 [P] [US2] Implement publication-state styling in `src/views/edit-schedule.css`

**Checkpoint**: User Story 1 and User Story 2 both work independently

---

## Phase 5: User Story 3 - Send Final Schedule to Audience (Priority: P3)

**Goal**: Audience members receive final schedule notifications with auditable delivery outcomes.

**Independent Test**: Publish final schedule and verify notification dispatch records for recipients.

### Tests for User Story 3 ⚠️

- [ ] T027 [P] [US3] Add acceptance-style audience notification assertions in `tests/acceptance/uc-11-edit-schedule.test.js`
- [ ] T028 [P] [US3] Add integration test for notification dispatch and failure logging in `tests/integration/edit-schedule-flow.test.js`
- [ ] T029 [P] [US3] Add unit tests for duplicate-notification prevention in `tests/unit/schedule-edit-validator.test.js`

### Implementation for User Story 3

- [ ] T030 [US3] Implement notification target loading and dispatch-result persistence in `src/models/edit-schedule-model.js`
- [ ] T031 [US3] Implement audience notification orchestration and idempotency checks in `src/services/edit-schedule-service.js`
- [ ] T032 [US3] Implement notification summary response behavior in `src/controllers/edit-schedule-controller.js`
- [ ] T033 [US3] Implement audience notification feedback UI in `src/views/edit-schedule.html`
- [ ] T034 [P] [US3] Implement notification-status styles in `src/views/edit-schedule.css`

**Checkpoint**: All user stories are independently functional

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Final quality, docs, and regression safety

- [ ] T035 [P] Update UC-11 implementation notes and test mapping in `specs/011-edit-schedule/quickstart.md`
- [ ] T036 Add regression test for concurrent edit-save race handling in `tests/integration/edit-schedule-flow.test.js`
- [ ] T037 Run quality gate `npm test && npm run lint` and record outcomes in `specs/011-edit-schedule/quickstart.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies
- **Foundational (Phase 2)**: Depends on Setup completion; blocks all user stories
- **User Story 1 (Phase 3)**: Depends on Foundational completion
- **User Story 2 (Phase 4)**: Depends on Foundational completion and builds on final-save baseline
- **User Story 3 (Phase 5)**: Depends on Foundational completion and publication baseline
- **Polish (Phase 6)**: Depends on completion of US1, US2, and US3

### User Story Dependencies

- **US1 (P1)**: First MVP increment; no dependency on other user stories
- **US2 (P2)**: Depends on US1 baseline but remains independently testable
- **US3 (P3)**: Depends on US2 publication baseline and remains independently testable

### Within Each User Story

- Tests first and failing before implementation
- Model/service/controller behavior before UI wiring completion
- Story complete before cross-story polish

### Parallel Opportunities

- Phase 2: T005, T006, and T008 can run in parallel
- US1: T010, T011, T012, T016, and T017 can run in parallel
- US2: T019, T020, T021, and T026 can run in parallel
- US3: T027, T028, T029, and T034 can run in parallel
- Polish: T035 and T036 can run in parallel

---

## Parallel Example: User Story 1

```bash
Task: "T010 [US1] Add TC-26 acceptance test coverage in tests/acceptance/uc-11-edit-schedule.test.js"
Task: "T011 [US1] Add integration final-save test in tests/integration/edit-schedule-flow.test.js"
Task: "T012 [US1] Add validation unit tests in tests/unit/schedule-edit-validator.test.js"
Task: "T016 [US1] Implement editable schedule table interactions in src/views/edit-schedule.html"
Task: "T017 [US1] Implement edit and validation styles in src/views/edit-schedule.css"
```

## Parallel Example: User Story 3

```bash
Task: "T027 [US3] Add acceptance-style notification assertions in tests/acceptance/uc-11-edit-schedule.test.js"
Task: "T028 [US3] Add notification dispatch integration test in tests/integration/edit-schedule-flow.test.js"
Task: "T029 [US3] Add duplicate-notification unit tests in tests/unit/schedule-edit-validator.test.js"
Task: "T034 [US3] Implement notification-status styles in src/views/edit-schedule.css"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1 and Phase 2
2. Complete Phase 3 (US1)
3. Validate US1 independently
4. Demo/deploy MVP final-save flow

### Incremental Delivery

1. Deliver US1 (edit + conflict validation + final save)
2. Deliver US2 (webpage publication)
3. Deliver US3 (audience notifications + idempotency)
4. Run polish and full regression gate

### Team Parallel Strategy

1. One developer handles model/service tasks while another handles view/controller tasks
2. Test authoring for acceptance/integration/unit can proceed in parallel before implementation
3. Merge per phase after tests pass

---

## Notes

- All tasks follow required checklist format: `- [ ] T### [P] [US#] Description with file path`
- Setup/Foundational/Polish tasks intentionally omit story labels
- User story tasks include `[US1]`, `[US2]`, or `[US3]` labels
- Each story has independent test criteria and runnable validation scope
