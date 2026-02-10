# Tasks: Edit Schedule

**Input**: Design documents from `/home/just/493/specs/001-edit-schedule/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Required (Functional, integration, end-to-end per spec).

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

**Use Cases**: UC-11.md, UC-11-AT.md

**Architecture**: MVC with vanilla HTML/CSS/JS only.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [ ] T001 Validate MVC structure exists in `src/` and `tests/` per plan in `/home/just/493/specs/001-edit-schedule/plan.md`
- [ ] T002 [P] Document local test command usage in `/home/just/493/specs/001-edit-schedule/quickstart.md`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

- [ ] T003 Define schedule edit lock data access layer in `src/services/schedule_lock_service.js`
- [ ] T004 [P] Define schedule conflict detection helper in `src/services/schedule_conflict_service.js`
- [ ] T005 [P] Define schedule finalization validation helper in `src/services/schedule_validation_service.js`
- [ ] T006 [P] Define schedule notification service interface in `src/services/schedule_notification_service.js`
- [ ] T007 Create shared schedule model definitions in `src/models/schedule.js`
- [ ] T008 [P] Create session model definitions in `src/models/session.js`
- [ ] T009 [P] Create schedule notification model definitions in `src/models/schedule_notification.js`
- [ ] T010 [P] Create schedule edit lock model definitions in `src/models/schedule_edit_lock.js`

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Edit And Finalize Schedule (Priority: P1) 🎯 MVP

**Goal**: Enable editors to edit a draft schedule, resolve conflicts, and finalize as the official version.

**Independent Test**: Editor can edit a draft schedule, resolve conflicts, and finalize with lock enforcement and validation.

### Tests for User Story 1 (Required) ⚠️

- [ ] T011 [P] [US1] Create contract tests for draft schedule endpoints in `tests/contract/schedule_draft_contract.test.js`
- [ ] T012 [P] [US1] Create integration tests for edit/finalize flow in `tests/integration/schedule_edit_finalize.test.js`
- [ ] T013 [P] [US1] Create integration tests for lock contention in `tests/integration/schedule_locking.test.js`
- [ ] T014 [P] [US1] Create integration tests for conflict blocking in `tests/integration/schedule_conflict_blocking.test.js`
- [ ] T015 [P] [US1] Create integration tests for discard changes flow in `tests/integration/schedule_discard_changes.test.js`

### Implementation for User Story 1

- [ ] T016 [P] [US1] Implement draft schedule controller in `src/controllers/schedule_draft_controller.js`
- [ ] T017 [P] [US1] Implement schedule lock controller in `src/controllers/schedule_lock_controller.js`
- [ ] T018 [P] [US1] Implement session update controller in `src/controllers/session_controller.js`
- [ ] T019 [US1] Implement draft schedule edit view in `src/views/schedule_edit.html`
- [ ] T020 [US1] Implement draft schedule edit client logic in `src/views/js/schedule_edit.js`
- [ ] T021 [US1] Wire draft schedule routes in `src/controllers/schedule_routes.js`
- [ ] T022 [US1] Implement draft schedule service orchestration in `src/services/schedule_service.js`
- [ ] T023 [US1] Implement discard changes endpoint handling in `src/controllers/schedule_discard_controller.js`
- [ ] T024 [US1] Implement finalize schedule endpoint handling in `src/controllers/schedule_finalize_controller.js`
- [ ] T025 [US1] Add validation for required fields in `src/services/schedule_validation_service.js`
- [ ] T026 [US1] Add conflict detection logic in `src/services/schedule_conflict_service.js`
- [ ] T027 [US1] Add lock acquisition/release flows in `src/services/schedule_lock_service.js`
- [ ] T028 [US1] Add audit history recording in `src/services/schedule_history_service.js`
- [ ] T029 [US1] Add edit/finalize error messaging in `src/views/js/schedule_edit.js`

**Checkpoint**: User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - Publish And Notify Audience (Priority: P2)

**Goal**: Publish the final schedule to the public page and notify all registered attendees.

**Independent Test**: Finalization publishes to the public schedule page and triggers attendee notification.

### Tests for User Story 2 (Required) ⚠️

- [ ] T030 [P] [US2] Create contract tests for final schedule endpoints in `tests/contract/schedule_final_contract.test.js`
- [ ] T031 [P] [US2] Create integration tests for publish-and-notify flow in `tests/integration/schedule_publish_notify.test.js`

### Implementation for User Story 2

- [ ] T032 [US2] Implement public schedule controller in `src/controllers/schedule_public_controller.js`
- [ ] T033 [US2] Implement public schedule view in `src/views/schedule_public.html`
- [ ] T034 [US2] Implement final schedule fetch logic in `src/views/js/schedule_public.js`
- [ ] T035 [US2] Implement notification dispatch in `src/services/schedule_notification_service.js`
- [ ] T036 [US2] Wire public schedule routes in `src/controllers/schedule_routes.js`
- [ ] T037 [US2] Add publish-on-finalize flow in `src/services/schedule_service.js`

**Checkpoint**: User Stories 1 and 2 are independently functional

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T038 [P] Validate quickstart instructions in `/home/just/493/specs/001-edit-schedule/quickstart.md`
- [ ] T039 [P] Update documentation references to UC-11 in `/home/just/493/specs/001-edit-schedule/plan.md`
- [ ] T040 Run `npm test` and `npm run lint` per `/home/just/493/specs/001-edit-schedule/quickstart.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - no dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - depends on US1 finalization outputs but should be independently testable

### Parallel Opportunities

- Foundational tasks T004, T005, T006, T008, T009, T010 can run in parallel.
- US1 tests T011-T015 can run in parallel.
- US1 controllers T016-T018 can run in parallel.
- US2 tests T030-T031 can run in parallel.

---

## Parallel Example: User Story 1

```bash
Task: "Create contract tests for draft schedule endpoints in tests/contract/schedule_draft_contract.test.js"
Task: "Create integration tests for edit/finalize flow in tests/integration/schedule_edit_finalize.test.js"
Task: "Create integration tests for lock contention in tests/integration/schedule_locking.test.js"
Task: "Create integration tests for conflict blocking in tests/integration/schedule_conflict_blocking.test.js"
Task: "Create integration tests for discard changes flow in tests/integration/schedule_discard_changes.test.js"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational
3. Complete Phase 3: User Story 1
4. Validate User Story 1 independently via tests and UI walkthrough

### Incremental Delivery

1. Complete Setup + Foundational
2. Deliver User Story 1 (MVP)
3. Deliver User Story 2
4. Re-run test suites and validate success criteria
