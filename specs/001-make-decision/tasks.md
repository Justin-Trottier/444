---

description: "Task list for feature implementation"
---

# Tasks: Make Decision

**Input**: Design documents from `/home/just/493/specs/001-make-decision/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Required (per spec). Tests must be written first and fail before implementation.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

**Use Cases**: `/home/just/493/UC-09.md`, `/home/just/493/UC-09-AT.md`

**Architecture**: MVC with vanilla HTML/CSS/JS only.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2)
- Include exact file paths in descriptions

## Implementation Strategy

Deliver MVP by completing Phase 3 (US1) after foundations. Phase 4 (US2) adds the blocked-decision behavior. Polish phase tightens edge-case coverage and documentation.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [ ] T001 Verify/create MVC directories at `/home/just/493/src/controllers`, `/home/just/493/src/models`, `/home/just/493/src/services`, `/home/just/493/src/views`
- [ ] T002 [P] Verify/create test directories at `/home/just/493/tests/integration` and `/home/just/493/tests/unit`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

- [ ] T003 Create shared eligibility helper in `/home/just/493/src/services/decision-eligibility.js`
- [ ] T004 [P] Define decision outcome and status constants in `/home/just/493/src/models/decision.js` and `/home/just/493/src/models/paper.js`

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - Record Final Decision (Priority: P1) 🎯 MVP

**Goal**: Editor records Accept/Reject when exactly three reviews are complete, decision is saved, paper status updates, and author is notified.

**Independent Test**: With three completed reviews, editor can record Accept or Reject, decision persists, paper status changes, and author notification is recorded.

### Tests for User Story 1 (REQUIRED)

- [ ] T005 [P] [US1] Add integration test for accept flow in `/home/just/493/tests/integration/make-decision-accept.test.js`
- [ ] T006 [P] [US1] Add integration test for reject flow in `/home/just/493/tests/integration/make-decision-reject.test.js`
- [ ] T007 [P] [US1] Add integration test for notification dispatch/status in `/home/just/493/tests/integration/decision-notification.test.js`
- [ ] T008 [P] [US1] Add unit tests for decision model validation in `/home/just/493/tests/unit/decision-model.test.js`

### Implementation for User Story 1

- [ ] T009 [P] [US1] Implement Decision model fields and validation in `/home/just/493/src/models/decision.js`
- [ ] T010 [P] [US1] Update Paper status transitions on decision in `/home/just/493/src/models/paper.js`
- [ ] T011 [US1] Implement decision save and validation in `/home/just/493/src/services/decision-service.js`
- [ ] T012 [US1] Implement author notification dispatch/status tracking in `/home/just/493/src/services/notification-service.js`
- [ ] T013 [US1] Add decision controller actions in `/home/just/493/src/controllers/decision-controller.js`
- [ ] T014 [US1] Add decision submit UI and form handling in `/home/just/493/src/views/paper-details.html` and `/home/just/493/src/views/paper-details.js`

**Checkpoint**: User Story 1 is fully functional and testable independently

---

## Phase 4: User Story 2 - Block Decisions Until Reviews Complete (Priority: P2)

**Goal**: Editor cannot submit a final decision when fewer than three reviews are complete.

**Independent Test**: With fewer than three completed reviews, decision controls are blocked and submission is prevented.

### Tests for User Story 2 (REQUIRED)

- [ ] T015 [P] [US2] Add integration test for blocked decision flow in `/home/just/493/tests/integration/make-decision-blocked.test.js`
- [ ] T016 [P] [US2] Add unit tests for eligibility helper in `/home/just/493/tests/unit/decision-eligibility.test.js`

### Implementation for User Story 2

- [ ] T017 [US2] Wire eligibility state to UI controls in `/home/just/493/src/views/paper-details.html` and `/home/just/493/src/views/paper-details.js`
- [ ] T018 [US2] Enforce eligibility check before save in `/home/just/493/src/controllers/decision-controller.js` and `/home/just/493/src/services/decision-service.js`

**Checkpoint**: User Story 2 is functional and testable independently

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T019 [P] Add edge-case coverage for notification failure and decision immutability in `/home/just/493/tests/integration/decision-edge-cases.test.js`
- [ ] T020 [P] Update verification steps in `/home/just/493/specs/001-make-decision/quickstart.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - blocks all user stories
- **User Stories (Phase 3+)**: Depend on Foundational phase completion
- **Polish (Phase 5)**: Depends on completion of desired user stories

### User Story Dependencies

- **User Story 1 (P1)**: Starts after Foundational phase
- **User Story 2 (P2)**: Starts after Foundational phase; independent of US1 implementation but shares eligibility helper

### Dependency Graph (User Story Order)

- **Foundational → US1 → US2 → Polish**

### Parallel Opportunities

- **US1**: T005, T006, T007, T008 can run in parallel; T009 and T010 can run in parallel
- **US2**: T015 and T016 can run in parallel
- **Polish**: T019 and T020 can run in parallel

