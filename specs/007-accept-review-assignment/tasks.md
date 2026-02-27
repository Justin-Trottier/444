# Tasks: Accept Review Assignment

**Input**: Design documents from `/specs/007-accept-review-assignment/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Acceptance and implementation tests are REQUIRED. For UC-07, derive tests from `UC-07-AT.md` and ensure tests fail before implementation.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2)
- Include exact file paths in descriptions

## Path Conventions

- **Single project (required for CMS)**: `src/`, `tests/` at repository root

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and baseline documentation

- [ ] T001 Create review-assignment acceptance MVC and test directories in `src/controllers/`, `src/models/`, `src/views/`, `src/services/`, `src/lib/`, `tests/acceptance/`, `tests/integration/`, and `tests/unit/`
- [ ] T002 Create invitation acceptance API contract file at `specs/007-accept-review-assignment/contracts/invitation-acceptance-api.yaml`
- [ ] T003 Create feature documentation files at `specs/007-accept-review-assignment/research.md`, `specs/007-accept-review-assignment/data-model.md`, and `specs/007-accept-review-assignment/quickstart.md` if missing

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core acceptance infrastructure required by all user stories

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T004 Implement shared reviewer-limit policy helpers in `src/lib/reviewer-limit-policy.js`
- [ ] T005 [P] Implement invitation acceptance model methods in `src/models/review-assignment-model.js`
- [ ] T006 [P] Implement acceptance service skeleton in `src/services/review-assignment-service.js`
- [ ] T007 Implement acceptance controller skeleton in `src/controllers/review-assignment-controller.js`
- [ ] T008 [P] Add acceptance view scaffold in `src/views/accept-review-assignment.html` and `src/views/accept-review-assignment.css`
- [ ] T009 Configure acceptance test harness in `tests/acceptance/uc-07-accept-review-assignment.test.js`, `tests/integration/review-assignment-acceptance-flow.test.js`, and `tests/unit/reviewer-limit-policy.test.js`

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - Accept Assigned Review (Priority: P1) 🎯 MVP

**Goal**: Referee accepts a pending invitation and gets the paper in assigned reviews.

**Independent Test**: Accept a valid pending invitation with count 0-2 and verify successful assignment plus referee confirmation.

### Tests for User Story 1 ⚠️

- [ ] T010 [P] [US1] Add TC-18 acceptance test in `tests/acceptance/uc-07-accept-review-assignment.test.js`
- [ ] T011 [P] [US1] Add integration test for successful invitation acceptance flow in `tests/integration/review-assignment-acceptance-flow.test.js`
- [ ] T012 [P] [US1] Add unit tests for non-overflow reviewer count evaluation in `tests/unit/reviewer-limit-policy.test.js`

### Implementation for User Story 1

- [ ] T013 [US1] Implement pending-invitation validation and acceptance persistence in `src/models/review-assignment-model.js`
- [ ] T014 [US1] Implement acceptance orchestration and reviewer-count evaluation in `src/services/review-assignment-service.js`
- [ ] T015 [US1] Implement success response mapping in `src/controllers/review-assignment-controller.js`
- [ ] T016 [P] [US1] Implement acceptance submit action in `src/views/accept-review-assignment.html`
- [ ] T017 [P] [US1] Implement base acceptance confirmation styles in `src/views/accept-review-assignment.css`
- [ ] T018 [US1] Wire client request to `POST /api/review-invitations/{invitationId}/accept` in `src/views/accept-review-assignment.html`

**Checkpoint**: User Story 1 is independently functional and testable

---

## Phase 4: User Story 2 - Notify Editor When Reviewer Limit Is Exceeded (Priority: P2)

**Goal**: Acceptance above reviewer limit still succeeds and triggers editor alert.

**Independent Test**: Accept invitation when paper already has 3 accepted reviewers and verify assignment success plus editor alert creation.

### Tests for User Story 2 ⚠️

- [ ] T019 [P] [US2] Add TC-19 acceptance test in `tests/acceptance/uc-07-accept-review-assignment.test.js`
- [ ] T020 [P] [US2] Add integration test for overflow alert dispatch in `tests/integration/review-assignment-acceptance-flow.test.js`
- [ ] T021 [P] [US2] Add unit tests for `acceptedReviewerCount > 3` evaluation and alert trigger in `tests/unit/reviewer-limit-policy.test.js`

### Implementation for User Story 2

- [ ] T022 [US2] Implement overflow alert creation workflow in `src/services/review-assignment-service.js`
- [ ] T023 [US2] Implement overflow alert response mapping in `src/controllers/review-assignment-controller.js`
- [ ] T024 [US2] Implement editor-alert status messaging in `src/views/accept-review-assignment.html`
- [ ] T025 [P] [US2] Implement overflow warning styles in `src/views/accept-review-assignment.css`
- [ ] T026 [US2] Extend model operations for alert payload data retrieval in `src/models/review-assignment-model.js`

**Checkpoint**: User Story 1 and User Story 2 both work independently

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Final quality, docs, and regression safety

- [ ] T027 [P] Update UC-07 implementation notes and test mapping in `specs/007-accept-review-assignment/quickstart.md`
- [ ] T028 Add regression test for duplicate acceptance prevention in `tests/integration/review-assignment-acceptance-flow.test.js`
- [ ] T029 Run quality gate `npm test && npm run lint` and record outcomes in `specs/007-accept-review-assignment/quickstart.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies
- **Foundational (Phase 2)**: Depends on Setup completion; blocks all user stories
- **User Story 1 (Phase 3)**: Depends on Foundational completion
- **User Story 2 (Phase 4)**: Depends on Foundational completion and builds on acceptance baseline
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
Task: "T010 [US1] Add TC-18 acceptance test in tests/acceptance/uc-07-accept-review-assignment.test.js"
Task: "T011 [US1] Add integration success-flow test in tests/integration/review-assignment-acceptance-flow.test.js"
Task: "T012 [US1] Add reviewer-limit unit tests in tests/unit/reviewer-limit-policy.test.js"
Task: "T016 [US1] Implement acceptance submit action in src/views/accept-review-assignment.html"
Task: "T017 [US1] Implement acceptance confirmation styles in src/views/accept-review-assignment.css"
```

## Parallel Example: User Story 2

```bash
Task: "T019 [US2] Add TC-19 acceptance test in tests/acceptance/uc-07-accept-review-assignment.test.js"
Task: "T020 [US2] Add integration overflow alert test in tests/integration/review-assignment-acceptance-flow.test.js"
Task: "T021 [US2] Add over-limit unit tests in tests/unit/reviewer-limit-policy.test.js"
Task: "T025 [US2] Implement overflow warning styles in src/views/accept-review-assignment.css"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1 and Phase 2
2. Complete Phase 3 (US1)
3. Validate US1 independently
4. Demo/deploy MVP acceptance flow

### Incremental Delivery

1. Deliver US1 (successful invitation acceptance)
2. Deliver US2 (overflow alerting to editor)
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
