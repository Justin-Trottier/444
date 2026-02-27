# Tasks: Make Decision

**Input**: Design documents from `/specs/009-make-decision/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Acceptance and implementation tests are REQUIRED. For UC-09, derive tests from `UC-09-AT.md` and ensure tests fail before implementation.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2)
- Include exact file paths in descriptions

## Path Conventions

- **Single project (required for CMS)**: `src/`, `tests/` at repository root

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and baseline documentation

- [ ] T001 Create make-decision MVC and test directories in `src/controllers/`, `src/models/`, `src/views/`, `src/services/`, `src/lib/`, `tests/acceptance/`, `tests/integration/`, and `tests/unit/`
- [ ] T002 Create decision API contract file at `specs/009-make-decision/contracts/decision-api.yaml`
- [ ] T003 Create feature documentation files at `specs/009-make-decision/research.md`, `specs/009-make-decision/data-model.md`, and `specs/009-make-decision/quickstart.md` if missing

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core decision infrastructure required by all user stories

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T004 Implement shared decision eligibility helpers in `src/lib/decision-eligibility.js`
- [ ] T005 [P] Implement decision model methods in `src/models/make-decision-model.js`
- [ ] T006 [P] Implement decision service skeleton in `src/services/make-decision-service.js`
- [ ] T007 Implement decision controller skeleton in `src/controllers/make-decision-controller.js`
- [ ] T008 [P] Add decision view scaffold in `src/views/make-decision.html` and `src/views/make-decision.css`
- [ ] T009 Configure decision test harness in `tests/acceptance/uc-09-make-decision.test.js`, `tests/integration/make-decision-flow.test.js`, and `tests/unit/decision-eligibility.test.js`

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - Record Final Editorial Decision (Priority: P1) 🎯 MVP

**Goal**: Editor submits Accept/Reject for review-ready paper, with persistence and author notification.

**Independent Test**: Submit decision for a paper with three completed reviews and verify saved status plus author notification.

### Tests for User Story 1 ⚠️

- [ ] T010 [P] [US1] Add TC-22 acceptance test in `tests/acceptance/uc-09-make-decision.test.js`
- [ ] T011 [P] [US1] Add integration test for successful decision submission flow in `tests/integration/make-decision-flow.test.js`
- [ ] T012 [P] [US1] Add unit tests for valid eligibility and decision options in `tests/unit/decision-eligibility.test.js`

### Implementation for User Story 1

- [ ] T013 [US1] Implement review-readiness and persistence logic in `src/models/make-decision-model.js`
- [ ] T014 [US1] Implement decision orchestration and notification trigger in `src/services/make-decision-service.js`
- [ ] T015 [US1] Implement success response mapping in `src/controllers/make-decision-controller.js`
- [ ] T016 [P] [US1] Implement decision submit action in `src/views/make-decision.html`
- [ ] T017 [P] [US1] Implement base decision confirmation styles in `src/views/make-decision.css`
- [ ] T018 [US1] Wire client request to `POST /api/papers/{paperId}/decision` in `src/views/make-decision.html`

**Checkpoint**: User Story 1 is independently functional and testable

---

## Phase 4: User Story 2 - Prevent Early Decision (Priority: P2)

**Goal**: Decision action is blocked until all three reviews are complete.

**Independent Test**: Attempt decision for paper with fewer than three completed reviews and verify blocked action with clear message.

### Tests for User Story 2 ⚠️

- [ ] T019 [P] [US2] Add TC-23 acceptance test in `tests/acceptance/uc-09-make-decision.test.js`
- [ ] T020 [P] [US2] Add integration test for blocked decision submission in `tests/integration/make-decision-flow.test.js`
- [ ] T021 [P] [US2] Add unit tests for incomplete-review blocking rules in `tests/unit/decision-eligibility.test.js`

### Implementation for User Story 2

- [ ] T022 [US2] Implement incomplete-review gating rules in `src/lib/decision-eligibility.js`
- [ ] T023 [US2] Implement blocked-response mapping in `src/controllers/make-decision-controller.js`
- [ ] T024 [US2] Implement disabled/hidden decision action and warning text in `src/views/make-decision.html`
- [ ] T025 [P] [US2] Implement blocked-state styles in `src/views/make-decision.css`
- [ ] T026 [US2] Extend model checks for duplicate decision submission rejection in `src/models/make-decision-model.js`

**Checkpoint**: User Story 1 and User Story 2 both work independently

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Final quality, docs, and regression safety

- [ ] T027 [P] Update UC-09 implementation notes and test mapping in `specs/009-make-decision/quickstart.md`
- [ ] T028 Add regression test for duplicate decision handling in `tests/integration/make-decision-flow.test.js`
- [ ] T029 Run quality gate `npm test && npm run lint` and record outcomes in `specs/009-make-decision/quickstart.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies
- **Foundational (Phase 2)**: Depends on Setup completion; blocks all user stories
- **User Story 1 (Phase 3)**: Depends on Foundational completion
- **User Story 2 (Phase 4)**: Depends on Foundational completion and builds on decision baseline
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
Task: "T010 [US1] Add TC-22 acceptance test in tests/acceptance/uc-09-make-decision.test.js"
Task: "T011 [US1] Add integration success-flow test in tests/integration/make-decision-flow.test.js"
Task: "T012 [US1] Add eligibility unit tests in tests/unit/decision-eligibility.test.js"
Task: "T016 [US1] Implement decision submit action in src/views/make-decision.html"
Task: "T017 [US1] Implement confirmation styles in src/views/make-decision.css"
```

## Parallel Example: User Story 2

```bash
Task: "T019 [US2] Add TC-23 acceptance test in tests/acceptance/uc-09-make-decision.test.js"
Task: "T020 [US2] Add integration blocked-decision test in tests/integration/make-decision-flow.test.js"
Task: "T021 [US2] Add incomplete-review rule unit tests in tests/unit/decision-eligibility.test.js"
Task: "T025 [US2] Implement blocked-state styles in src/views/make-decision.css"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1 and Phase 2
2. Complete Phase 3 (US1)
3. Validate US1 independently
4. Demo/deploy MVP decision flow

### Incremental Delivery

1. Deliver US1 (final decision save + author notification)
2. Deliver US2 (blocked decision when reviews incomplete)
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
