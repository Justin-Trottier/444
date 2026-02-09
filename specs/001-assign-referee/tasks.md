# Tasks: Assign Referee

**Input**: Design documents from `/home/just/493/specs/001-assign-referee/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Required (per spec).

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

**Use Cases**: UC-06.md, UC-06-AT.md

**Architecture**: MVC; vanilla HTML/CSS/JS only.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2)
- Include exact file paths in descriptions

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [ ] T001 Create MVC folders for this feature in `/home/just/493/src/` (add `src/models/`, `src/services/`, `src/controllers/`, `src/views/` if missing) (FR-001, FR-002, FR-003, FR-004, FR-005, FR-006, FR-007, FR-008, FR-009, FR-010, FR-011)
- [ ] T002 [P] Add test folders in `/home/just/493/tests/` (`tests/unit/`, `tests/integration/`) if missing (FR-001, FR-002, FR-003, FR-004, FR-005, FR-006, FR-007, FR-008, FR-009, FR-010, FR-011)
- [ ] T003 [P] Create feature view stub at `/home/just/493/src/views/assign-referee.html` (FR-001, FR-002)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T004 Define shared validation helpers in `/home/just/493/src/services/validation-service.js` (email format, required fields) (FR-002)
- [ ] T005 Define shared error message constants in `/home/just/493/src/services/assignment-messages.js` (FR-004, FR-007, FR-011)
- [ ] T006 Define data access stubs in `/home/just/493/src/services/assignment-repository.js` (read assignment counts, create assignment, record invitation outcome) (FR-003, FR-006, FR-011)

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Assign Referee by Email (Priority: P1) 🎯 MVP

**Goal**: Editor assigns a referee by email and gets a success confirmation when assignment and invitation succeed.

**Independent Test**: Assign a referee with fewer than 5 active assignments and observe a success confirmation with assignment recorded.

### Tests for User Story 1 (Required)

- [ ] T007 [P] [US1] Integration test for successful assignment flow in `/home/just/493/tests/integration/assign-referee-success.test.js` (FR-001, FR-002, FR-005, FR-006, FR-008, FR-009)
- [ ] T008 [P] [US1] Unit test for email validation rules in `/home/just/493/tests/unit/validation-email.test.js` (FR-002)

### Implementation for User Story 1

- [ ] T009 [P] [US1] Create `Paper` model in `/home/just/493/src/models/paper.js` (FR-001)
- [ ] T010 [P] [US1] Create `Referee` model in `/home/just/493/src/models/referee.js` (FR-008)
- [ ] T011 [P] [US1] Create `ReviewAssignment` model in `/home/just/493/src/models/review-assignment.js` (FR-006, FR-009, FR-010)
- [ ] T012 [P] [US1] Create `Invitation` model in `/home/just/493/src/models/invitation.js` (FR-005, FR-011)
- [ ] T013 [US1] Implement assignment service in `/home/just/493/src/services/assignment-service.js` (create assignment, create referee if missing) (FR-001, FR-006, FR-008, FR-009)
- [ ] T014 [US1] Implement invitation service in `/home/just/493/src/services/invitation-service.js` (send invitation, record success) (FR-005, FR-011)
- [ ] T015 [US1] Implement controller handler in `/home/just/493/src/controllers/assign-referee-controller.js` (invoke validation, services, respond with success) (FR-001, FR-002, FR-005, FR-006)
- [ ] T016 [US1] Wire assignment UI submit flow in `/home/just/493/src/views/assign-referee.html` (email input + submit action target) (FR-002)

**Checkpoint**: User Story 1 is fully functional and independently testable

---

## Phase 4: User Story 2 - Prevent Overloaded Referee Assignment (Priority: P2)

**Goal**: Block assignment when referee has 5 active assignments and inform the editor.

**Independent Test**: Attempt assignment with a referee at limit (5 active) and see a clear block message with no new assignment created.

### Tests for User Story 2 (Required)

- [ ] T017 [P] [US2] Unit test for assignment limit logic in `/home/just/493/tests/unit/assignment-limit.test.js` (FR-003, FR-004)
- [ ] T018 [P] [US2] Integration test for limit violation flow in `/home/just/493/tests/integration/assign-referee-limit.test.js` (FR-004, FR-007)

### Implementation for User Story 2

- [ ] T019 [US2] Add active-assignment counting logic in `/home/just/493/src/services/assignment-service.js` (pending + in-progress only) (FR-003)
- [ ] T020 [US2] Add limit-violation response handling in `/home/just/493/src/controllers/assign-referee-controller.js` (FR-004, FR-007)
- [ ] T021 [US2] Add limit-violation UI message in `/home/just/493/src/views/assign-referee.html` (FR-004, FR-007)
- [ ] T022 [US2] Update repository stub in `/home/just/493/src/services/assignment-repository.js` to return active assignment counts (FR-003)

**Checkpoint**: User Stories 1 and 2 both work independently

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T023 [P] Add integration test for duplicate assignment block in `/home/just/493/tests/integration/assign-referee-duplicate.test.js` (FR-010)
- [ ] T024 [P] Add integration test for invitation failure handling in `/home/just/493/tests/integration/assign-referee-invite-fail.test.js` (FR-011)
- [ ] T025 [P] Add duplicate-assignment prevention check in `/home/just/493/src/services/assignment-service.js` (same referee + same paper) (FR-010)
- [ ] T026 [P] Add invitation failure handling in `/home/just/493/src/services/invitation-service.js` (record failed outcome) (FR-011)
- [ ] T027 Add editor notification for invitation failures in `/home/just/493/src/controllers/assign-referee-controller.js` (FR-011)
- [ ] T028 Update quickstart placeholder in `/home/just/493/specs/001-assign-referee/quickstart.md` once created (reference this feature flow) (FR-001, FR-004, FR-010, FR-011)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - Extends assignment logic but remains independently testable

### Parallel Opportunities

- US1 model files (T009–T012) can be created in parallel
- US1 tests (T007–T008) can be written in parallel
- US2 tests (T017–T018) can be written in parallel
- Polish tests (T026–T027) can be written in parallel

## Implementation Strategy

- Start with User Story 1 to deliver the MVP assignment flow.
- Add User Story 2 to enforce workload limits and align with UC-06.
- Finish with polish tasks for duplicate prevention and invitation failure handling.
