# Tasks: Generate Schedule

**Input**: Design documents from `/specs/010-generate-schedule/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Acceptance and implementation tests are REQUIRED. For UC-10, derive tests from `UC-10-AT.md` and ensure tests fail before implementation.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2)
- Include exact file paths in descriptions

## Path Conventions

- **Single project (required for CMS)**: `src/`, `tests/` at repository root

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and baseline documentation

- [ ] T001 Create generate-schedule MVC and test directories in `src/controllers/`, `src/models/`, `src/views/`, `src/services/`, `src/lib/`, `tests/acceptance/`, `tests/integration/`, and `tests/unit/`
- [ ] T002 Create schedule-generation API contract file at `specs/010-generate-schedule/contracts/schedule-generation-api.yaml`
- [ ] T003 Create feature documentation files at `specs/010-generate-schedule/research.md`, `specs/010-generate-schedule/data-model.md`, and `specs/010-generate-schedule/quickstart.md` if missing

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core scheduling infrastructure required by all user stories

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T004 Implement shared algorithm runner helpers in `src/lib/schedule-algorithm-runner.js`
- [ ] T005 [P] Implement schedule model methods in `src/models/generate-schedule-model.js`
- [ ] T006 [P] Implement schedule service skeleton in `src/services/generate-schedule-service.js`
- [ ] T007 Implement schedule controller skeleton in `src/controllers/generate-schedule-controller.js`
- [ ] T008 [P] Add schedule view scaffold in `src/views/generate-schedule.html` and `src/views/generate-schedule.css`
- [ ] T009 Configure schedule test harness in `tests/acceptance/uc-10-generate-schedule.test.js`, `tests/integration/generate-schedule-flow.test.js`, and `tests/unit/schedule-algorithm-runner.test.js`

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - Generate and Publish Draft Schedule (Priority: P1) 🎯 MVP

**Goal**: Administrator generates HTML draft schedule and accepted-paper authors receive notifications.

**Independent Test**: Generate schedule with accepted papers and verify HTML output plus notification dispatch.

### Tests for User Story 1 ⚠️

- [ ] T010 [P] [US1] Add TC-24 acceptance test in `tests/acceptance/uc-10-generate-schedule.test.js`
- [ ] T011 [P] [US1] Add integration test for successful generation flow in `tests/integration/generate-schedule-flow.test.js`
- [ ] T012 [P] [US1] Add unit tests for successful algorithm-runner outcomes in `tests/unit/schedule-algorithm-runner.test.js`

### Implementation for User Story 1

- [ ] T013 [US1] Implement accepted-paper loading and schedule persistence logic in `src/models/generate-schedule-model.js`
- [ ] T014 [US1] Implement generation orchestration and notification dispatch in `src/services/generate-schedule-service.js`
- [ ] T015 [US1] Implement success response mapping in `src/controllers/generate-schedule-controller.js`
- [ ] T016 [P] [US1] Implement generate-action UI flow in `src/views/generate-schedule.html`
- [ ] T017 [P] [US1] Implement base generated-schedule styles in `src/views/generate-schedule.css`
- [ ] T018 [US1] Wire client request to `POST /api/schedule/generate` in `src/views/generate-schedule.html`

**Checkpoint**: User Story 1 is independently functional and testable

---

## Phase 4: User Story 2 - Prevent Invalid Generation Attempts (Priority: P2)

**Goal**: Generation is safely blocked or marked empty when accepted papers do not exist.

**Independent Test**: Generate schedule with no accepted papers and verify blocked/empty response with no notifications.

### Tests for User Story 2 ⚠️

- [ ] T019 [P] [US2] Add TC-25 acceptance test in `tests/acceptance/uc-10-generate-schedule.test.js`
- [ ] T020 [P] [US2] Add integration test for no-accepted-papers handling in `tests/integration/generate-schedule-flow.test.js`
- [ ] T021 [P] [US2] Add unit tests for empty-input precondition checks in `tests/unit/schedule-algorithm-runner.test.js`

### Implementation for User Story 2

- [ ] T022 [US2] Implement no-accepted-papers gating in `src/lib/schedule-algorithm-runner.js`
- [ ] T023 [US2] Implement blocked/empty response mapping in `src/controllers/generate-schedule-controller.js`
- [ ] T024 [US2] Implement empty-outcome messaging in `src/views/generate-schedule.html`
- [ ] T025 [P] [US2] Implement empty-state styles in `src/views/generate-schedule.css`
- [ ] T026 [US2] Implement notification-skip behavior for empty generation outcomes in `src/services/generate-schedule-service.js`

**Checkpoint**: User Story 1 and User Story 2 both work independently

---

## Phase 5: User Story 3 - Surface Scheduling Conflict Failures (Priority: P3)

**Goal**: Conflict failures are explicitly returned when Algorithm X cannot produce a valid schedule.

**Independent Test**: Generate schedule under unsatisfiable constraints and verify conflict response with no published HTML schedule.

### Tests for User Story 3 ⚠️

- [ ] T027 [P] [US3] Add acceptance-style conflict scenario in `tests/acceptance/uc-10-generate-schedule.test.js`
- [ ] T028 [P] [US3] Add integration conflict-flow test in `tests/integration/generate-schedule-flow.test.js`
- [ ] T029 [P] [US3] Add unit tests for conflict outcome mapping in `tests/unit/schedule-algorithm-runner.test.js`

### Implementation for User Story 3

- [ ] T030 [US3] Implement conflict detection and conflict result mapping in `src/lib/schedule-algorithm-runner.js`
- [ ] T031 [US3] Implement conflict response behavior in `src/controllers/generate-schedule-controller.js`
- [ ] T032 [US3] Implement administrator conflict feedback UI in `src/views/generate-schedule.html`
- [ ] T033 [P] [US3] Implement conflict-state styles in `src/views/generate-schedule.css`

**Checkpoint**: All user stories are independently functional

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Final quality, docs, and regression safety

- [ ] T034 [P] Update UC-10 implementation notes and test mapping in `specs/010-generate-schedule/quickstart.md`
- [ ] T035 Add regression test for duplicate generation-submit behavior in `tests/integration/generate-schedule-flow.test.js`
- [ ] T036 Run quality gate `npm test && npm run lint` and record outcomes in `specs/010-generate-schedule/quickstart.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies
- **Foundational (Phase 2)**: Depends on Setup completion; blocks all user stories
- **User Story 1 (Phase 3)**: Depends on Foundational completion
- **User Story 2 (Phase 4)**: Depends on Foundational completion and builds on generation baseline
- **User Story 3 (Phase 5)**: Depends on Foundational completion and extends error handling
- **Polish (Phase 6)**: Depends on completion of US1, US2, and US3

### User Story Dependencies

- **US1 (P1)**: First MVP increment; no dependency on other user stories
- **US2 (P2)**: Depends on US1 baseline but remains independently testable
- **US3 (P3)**: Depends on US1 baseline and remains independently testable

### Within Each User Story

- Tests first and failing before implementation
- Model/service/controller behavior before UI wiring completion
- Story complete before cross-story polish

### Parallel Opportunities

- Phase 2: T005, T006, and T008 can run in parallel
- US1: T010, T011, T012, T016, and T017 can run in parallel
- US2: T019, T020, T021, and T025 can run in parallel
- US3: T027, T028, T029, and T033 can run in parallel
- Polish: T034 and T035 can run in parallel

---

## Parallel Example: User Story 1

```bash
Task: "T010 [US1] Add TC-24 acceptance test in tests/acceptance/uc-10-generate-schedule.test.js"
Task: "T011 [US1] Add integration success-flow test in tests/integration/generate-schedule-flow.test.js"
Task: "T012 [US1] Add algorithm-runner unit tests in tests/unit/schedule-algorithm-runner.test.js"
Task: "T016 [US1] Implement generate-action UI flow in src/views/generate-schedule.html"
Task: "T017 [US1] Implement generated-schedule styles in src/views/generate-schedule.css"
```

## Parallel Example: User Story 2

```bash
Task: "T019 [US2] Add TC-25 acceptance test in tests/acceptance/uc-10-generate-schedule.test.js"
Task: "T020 [US2] Add integration no-accepted-papers test in tests/integration/generate-schedule-flow.test.js"
Task: "T021 [US2] Add empty-input unit tests in tests/unit/schedule-algorithm-runner.test.js"
Task: "T025 [US2] Implement empty-state styles in src/views/generate-schedule.css"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1 and Phase 2
2. Complete Phase 3 (US1)
3. Validate US1 independently
4. Demo/deploy MVP schedule-generation flow

### Incremental Delivery

1. Deliver US1 (successful HTML generation + author notifications)
2. Deliver US2 (safe no-accepted-papers handling)
3. Deliver US3 (explicit conflict failure handling)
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
