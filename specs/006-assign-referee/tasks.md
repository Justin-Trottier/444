# Tasks: Assign Referee

**Input**: Design documents from `/specs/006-assign-referee/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Acceptance and implementation tests are REQUIRED. For UC-06, derive tests from `UC-06-AT.md` and ensure tests fail before implementation.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2)
- Include exact file paths in descriptions

## Path Conventions

- **Single project (required for CMS)**: `src/`, `tests/` at repository root

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and baseline configuration

- [ ] T001 Create referee-assignment MVC and test directories in `src/controllers/`, `src/models/`, `src/views/`, `src/services/`, `src/lib/`, `tests/acceptance/`, `tests/integration/`, and `tests/unit/`
- [ ] T002 Create referee assignment API contract file at `specs/006-assign-referee/contracts/referee-assignment-api.yaml`
- [ ] T003 Create feature documentation files at `specs/006-assign-referee/research.md`, `specs/006-assign-referee/data-model.md`, and `specs/006-assign-referee/quickstart.md` if missing

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core referee-assignment infrastructure required by all user stories

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T004 Implement shared workload policy helpers in `src/lib/referee-workload-policy.js`
- [ ] T005 [P] Implement referee assignment model methods in `src/models/referee-assignment-model.js`
- [ ] T006 [P] Implement assignment service skeleton in `src/services/referee-assignment-service.js`
- [ ] T007 Implement assignment controller skeleton in `src/controllers/referee-assignment-controller.js`
- [ ] T008 [P] Add assign-referee view scaffold in `src/views/assign-referee.html` and `src/views/assign-referee.css`
- [ ] T009 Configure assignment test harness in `tests/acceptance/uc-06-assign-referee.test.js`, `tests/integration/referee-assignment-flow.test.js`, and `tests/unit/referee-workload-policy.test.js`

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - Assign Eligible Referee (Priority: P1) 🎯 MVP

**Goal**: Editors can assign an eligible referee and trigger invitation dispatch.

**Independent Test**: Enter eligible referee email and verify assignment success plus invitation status.

### Tests for User Story 1 ⚠️

- [ ] T010 [P] [US1] Add TC-16 acceptance test in `tests/acceptance/uc-06-assign-referee.test.js`
- [ ] T011 [P] [US1] Add integration test for successful workload check and assignment flow in `tests/integration/referee-assignment-flow.test.js`
- [ ] T012 [P] [US1] Add unit tests for eligible workload evaluation in `tests/unit/referee-workload-policy.test.js`

### Implementation for User Story 1

- [ ] T013 [US1] Implement successful assignment persistence in `src/models/referee-assignment-model.js`
- [ ] T014 [US1] Implement successful assignment orchestration in `src/services/referee-assignment-service.js`
- [ ] T015 [US1] Implement success response mapping in `src/controllers/referee-assignment-controller.js`
- [ ] T016 [P] [US1] Implement assign-referee submit action in `src/views/assign-referee.html`
- [ ] T017 [P] [US1] Implement base assign-referee form and confirmation styles in `src/views/assign-referee.css`
- [ ] T018 [US1] Wire client request to `POST /api/papers/{paperId}/referees/assign` in `src/views/assign-referee.html`

**Checkpoint**: User Story 1 is independently functional and testable

---

## Phase 4: User Story 2 - Enforce Referee Workload Limit (Priority: P2)

**Goal**: Overloaded referees are blocked with clear editor feedback.

**Independent Test**: Enter referee email with 5 active assignments and verify blocked assignment with violation message.

### Tests for User Story 2 ⚠️

- [ ] T019 [P] [US2] Add TC-17 acceptance test in `tests/acceptance/uc-06-assign-referee.test.js`
- [ ] T020 [P] [US2] Add integration test for workload-limit rejection mapping in `tests/integration/referee-assignment-flow.test.js`
- [ ] T021 [P] [US2] Add unit tests for threshold and over-threshold workload cases in `tests/unit/referee-workload-policy.test.js`

### Implementation for User Story 2

- [ ] T022 [US2] Implement workload-limit rejection in `src/services/referee-assignment-service.js`
- [ ] T023 [US2] Implement workload violation response mapping in `src/controllers/referee-assignment-controller.js`
- [ ] T024 [US2] Implement inline workload error rendering and retry behavior in `src/views/assign-referee.html`
- [ ] T025 [P] [US2] Implement workload violation styles in `src/views/assign-referee.css`
- [ ] T026 [US2] Extend model checks for duplicate or ineligible assignment paths in `src/models/referee-assignment-model.js`

**Checkpoint**: User Story 1 and User Story 2 both work independently

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Final quality, docs, and regression safety

- [ ] T027 [P] Update UC-06 implementation notes and test mapping in `specs/006-assign-referee/quickstart.md`
- [ ] T028 Add regression test for blocked-then-successful reassignment in `tests/integration/referee-assignment-flow.test.js`
- [ ] T029 Run quality gate `npm test && npm run lint` and record outcomes in `specs/006-assign-referee/quickstart.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies
- **Foundational (Phase 2)**: Depends on Setup completion; blocks all user stories
- **User Story 1 (Phase 3)**: Depends on Foundational completion
- **User Story 2 (Phase 4)**: Depends on Foundational completion and builds on assignment baseline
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
Task: "T010 [US1] Add TC-16 acceptance test in tests/acceptance/uc-06-assign-referee.test.js"
Task: "T011 [US1] Add integration success-flow test in tests/integration/referee-assignment-flow.test.js"
Task: "T012 [US1] Add workload policy unit tests in tests/unit/referee-workload-policy.test.js"
Task: "T016 [US1] Implement assign-referee submit action in src/views/assign-referee.html"
Task: "T017 [US1] Implement assign-referee styles in src/views/assign-referee.css"
```

## Parallel Example: User Story 2

```bash
Task: "T019 [US2] Add TC-17 acceptance test in tests/acceptance/uc-06-assign-referee.test.js"
Task: "T020 [US2] Add integration workload rejection test in tests/integration/referee-assignment-flow.test.js"
Task: "T021 [US2] Add workload threshold unit tests in tests/unit/referee-workload-policy.test.js"
Task: "T025 [US2] Implement workload violation styles in src/views/assign-referee.css"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1 and Phase 2
2. Complete Phase 3 (US1)
3. Validate US1 independently
4. Demo/deploy MVP assignment flow

### Incremental Delivery

1. Deliver US1 (eligible referee assignment)
2. Deliver US2 (workload-limit enforcement and retry)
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
