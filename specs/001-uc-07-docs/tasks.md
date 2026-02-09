---

description: "Task list for Accept Review Assignment implementation"
---

# Tasks: Accept Review Assignment

**Input**: Design documents from `/specs/001-uc-07-docs/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Required (Functional, end-to-end) per spec.md

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

**Use Cases**: Tasks reference `UC-07.md` and `UC-07-AT.md` artifacts where applicable.

**Architecture**: MVC boundaries with vanilla HTML/CSS/JS only (no framework exceptions).

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2)
- Include exact file paths in descriptions

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [ ] T001 Review use cases and acceptance tests for alignment in /home/just/493/UC-07.md and /home/just/493/UC-07-AT.md
- [ ] T002 Create base routing registry for feature controllers in src/controllers/routes.js
- [ ] T003 [P] Add environment configuration loader for Supabase settings in src/services/config.js
- [ ] T004 [P] Add Supabase client wrapper used by services in src/services/supabase.js

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T005 Create shared HTTP response helpers (error + JSON) in src/controllers/http.js
- [ ] T006 [P] Define base model utilities (timestamps, required-field checks) in src/models/base-model.js
- [ ] T007 Add invitation validation helpers (token, expiry, withdrawn) in src/services/validation/invitation.js
- [ ] T008 [P] Define notification channel constants in src/services/notifications/constants.js

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Accept Review Invitation (Priority: P1) 🎯 MVP

**Goal**: Referees can accept invitations after login, resulting in a single assignment and updated reviewer count.

**Independent Test**: Use a valid invitation link, complete login, accept the invite, and verify the paper appears once in the referee’s assignments list.

### Tests for User Story 1 (REQUIRED) ⚠️

> **NOTE: Tests must be written FIRST and fail before implementation**

- [ ] T009 [P] [US1] Contract test for POST /review-invitations/{invitationId}/accept in tests/integration/review-invitations.accept.test.js
- [ ] T010 [P] [US1] Contract test for GET /referees/{refereeId}/assignments in tests/integration/referee-assignments.list.test.js
- [ ] T011 [P] [US1] End-to-end acceptance flow test in tests/integration/review-invitations.flow.test.js
- [ ] T012 [P] [US1] Unit test for duplicate assignment prevention in tests/unit/review-assignments.test.js
- [ ] T013 [P] [US1] Unit test for invitation expiry/withdrawn validation in tests/unit/review-invitations.test.js

### Implementation for User Story 1

- [ ] T014 [P] [US1] Create Paper model in src/models/paper.js
- [ ] T015 [P] [US1] Create Referee model in src/models/referee.js
- [ ] T016 [P] [US1] Create ReviewInvitation model in src/models/review-invitation.js
- [ ] T017 [P] [US1] Create ReviewAssignment model in src/models/review-assignment.js
- [ ] T018 [US1] Implement review invitation validation service in src/services/review-invitations.js
- [ ] T019 [US1] Implement review assignment service (linking + count update + duplicate guard) in src/services/review-assignments.js
- [ ] T020 [US1] Implement accept invitation controller + route wiring in src/controllers/review-invitations.js
- [ ] T021 [US1] Implement referee assignments controller + route wiring in src/controllers/referee-assignments.js
- [ ] T022 [US1] Add acceptance result view template in src/views/review-invitations/accept.html
- [ ] T023 [US1] Add acceptance view behavior for messaging in src/views/review-invitations/accept.js

**Checkpoint**: User Story 1 fully functional and testable independently

---

## Phase 4: User Story 2 - Exceeding Reviewer Limit Triggers Alert (Priority: P2)

**Goal**: Block acceptances that would exceed the reviewer limit and notify editors via in-app and email.

**Independent Test**: Attempt acceptance when a paper already has three reviewers and verify no assignment is created and the editor receives notifications.

### Tests for User Story 2 (REQUIRED) ⚠️

- [ ] T024 [P] [US2] Contract test for GET /editors/{editorId}/notifications in tests/integration/editor-notifications.list.test.js
- [ ] T025 [P] [US2] End-to-end limit-exceeded flow test in tests/integration/review-invitations.limit.test.js
- [ ] T026 [P] [US2] Unit test for editor notification payload (paper title + reviewer count) in tests/unit/notifications.test.js

### Implementation for User Story 2

- [ ] T027 [P] [US2] Create EditorNotification model in src/models/editor-notification.js
- [ ] T028 [US2] Implement editor notifications service (in-app + email records) in src/services/notifications.js
- [ ] T029 [US2] Enforce reviewer limit and emit notifications in src/controllers/review-invitations.js
- [ ] T030 [US2] Implement editor notifications controller + route wiring in src/controllers/editor-notifications.js

**Checkpoint**: User Stories 1 and 2 both functional and independently testable

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T031 [P] Update acceptance verification steps in /home/just/493/specs/001-uc-07-docs/quickstart.md
- [ ] T032 [P] Record any manual verification notes in /home/just/493/specs/001-uc-07-docs/quickstart.md

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: Depend on Foundational phase completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2)
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - Integrates with US1 but should be independently testable

### Within Each User Story

- Tests MUST be written and FAIL before implementation
- Models before services
- Services before controllers/routes
- Core implementation before UI messaging
- Story complete before moving to next priority

### Parallel Opportunities

- Setup tasks marked [P] can run in parallel
- Foundational tasks marked [P] can run in parallel
- Within a story, tests and models marked [P] can run in parallel
- User stories can proceed in parallel after Foundational (if team capacity allows)

---

## Parallel Example: User Story 1

```bash
# Launch tests together (US1):
Task: "Contract test for POST /review-invitations/{invitationId}/accept in tests/integration/review-invitations.accept.test.js"
Task: "Contract test for GET /referees/{refereeId}/assignments in tests/integration/referee-assignments.list.test.js"
Task: "End-to-end acceptance flow test in tests/integration/review-invitations.flow.test.js"

# Launch models together (US1):
Task: "Create Paper model in src/models/paper.js"
Task: "Create Referee model in src/models/referee.js"
Task: "Create ReviewInvitation model in src/models/review-invitation.js"
Task: "Create ReviewAssignment model in src/models/review-assignment.js"
```

---

## Parallel Example: User Story 2

```bash
# Launch tests together (US2):
Task: "Contract test for GET /editors/{editorId}/notifications in tests/integration/editor-notifications.list.test.js"
Task: "End-to-end limit-exceeded flow test in tests/integration/review-invitations.limit.test.js"
Task: "Unit test for editor notification payload (paper title + reviewer count) in tests/unit/notifications.test.js"

# Launch models/services together (US2):
Task: "Create EditorNotification model in src/models/editor-notification.js"
Task: "Implement editor notifications service (in-app + email records) in src/services/notifications.js"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Run US1 tests independently

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Demo (MVP)
3. Add User Story 2 → Test independently → Demo
4. Each story adds value without breaking previous stories
