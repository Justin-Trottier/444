---

description: "Task list template for feature implementation"
---

# Tasks: Submit Review (Paper Evaluation)

**Input**: Design documents from `/specs/001-submit-review/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Required (per spec.md Testing Commitment)

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

**Use Cases**: UC-08.md, UC-08-AT.md

**Architecture**: MVC boundaries with vanilla HTML/CSS/JS only.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [ ] T001 Confirm MVC folders exist and align with plan in /home/just/493/src/
- [ ] T002 [P] Create baseline review routes file at /home/just/493/src/controllers/reviews_controller.js
- [ ] T003 [P] Create review service placeholder at /home/just/493/src/services/review_service.js
- [ ] T004 [P] Create review validation helper placeholder at /home/just/493/src/services/review_validation.js
- [ ] T005 [P] Create notification service placeholder at /home/just/493/src/services/notification_service.js

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T006 Implement assignment check helper in /home/just/493/src/services/assignment_service.js
- [ ] T007 Implement deadline check helper in /home/just/493/src/services/review_deadline.js
- [ ] T008 Implement review data access layer in /home/just/493/src/models/review.js
- [ ] T009 Implement review form model/config loader in /home/just/493/src/models/review_form.js
- [ ] T010 Implement review status view model in /home/just/493/src/models/review_status.js
- [ ] T011 Wire shared error message rendering in /home/just/493/src/views/review_errors.html

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Submit a Complete Review (Priority: P1) 🎯 MVP

**Goal**: Referee submits a complete review for an assigned paper, review is saved and editor notified.

**Independent Test**: A referee can submit a fully completed review and see status as submitted, with editor notification triggered.

### Tests for User Story 1 (tests required) ⚠️

> **NOTE: Write these tests FIRST and ensure they FAIL before implementation**

- [ ] T012 [P] [US1] Integration test for successful submission in /home/just/493/tests/integration/review_submit_success.test.js
- [ ] T013 [P] [US1] Integration test for review status view in /home/just/493/tests/integration/review_status.test.js

### Implementation for User Story 1

- [ ] T014 [P] [US1] Implement review form view in /home/just/493/src/views/review_form.html
- [ ] T015 [US1] Implement GET review form handler in /home/just/493/src/controllers/reviews_controller.js
- [ ] T016 [US1] Implement submit review handler in /home/just/493/src/controllers/reviews_controller.js
- [ ] T017 [US1] Implement save review logic in /home/just/493/src/services/review_service.js
- [ ] T018 [US1] Implement editor notification call in /home/just/493/src/services/notification_service.js
- [ ] T019 [US1] Implement review status view in /home/just/493/src/views/review_status.html

**Checkpoint**: User Story 1 is fully functional and independently testable

---

## Phase 4: User Story 2 - Block Submission with Missing Required Fields (Priority: P2)

**Goal**: Referees cannot submit a review with missing required fields and receive a clear error message.

**Independent Test**: Leaving any required field blank blocks submission and shows a correction message.

### Tests for User Story 2 (tests required) ⚠️

- [ ] T020 [P] [US2] Integration test for missing required field errors in /home/just/493/tests/integration/review_required_fields.test.js
- [ ] T021 [P] [US2] Unit test for required field validation in /home/just/493/tests/unit/review_validation_required.test.js

### Implementation for User Story 2

- [ ] T022 [US2] Implement required-field checks in /home/just/493/src/services/review_validation.js
- [ ] T023 [US2] Wire required-field validation into submit flow in /home/just/493/src/services/review_service.js
- [ ] T024 [US2] Add required-field error rendering in /home/just/493/src/views/review_errors.html

**Checkpoint**: User Story 2 is independently testable and blocks incomplete submissions

---

## Phase 5: User Story 3 - Validate Field Content (Priority: P3)

**Goal**: Markup or script content in review fields is blocked with a clear validation error.

**Independent Test**: Submitting markup/script content is blocked and produces a clear message.

### Tests for User Story 3 (tests required) ⚠️

- [ ] T025 [P] [US3] Integration test for markup/script blocking in /home/just/493/tests/integration/review_script_block.test.js
- [ ] T026 [P] [US3] Unit test for markup/script detection in /home/just/493/tests/unit/review_validation_script.test.js

### Implementation for User Story 3

- [ ] T027 [US3] Implement markup/script detection rules in /home/just/493/src/services/review_validation.js
- [ ] T028 [US3] Add validation error message copy for markup/script in /home/just/493/src/views/review_errors.html

**Checkpoint**: User Story 3 is independently testable and blocks unsafe content

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T029 [P] Add deadline and finality enforcement tests in /home/just/493/tests/integration/review_deadline_finality.test.js
- [ ] T030 Implement deadline enforcement in /home/just/493/src/services/review_deadline.js
- [ ] T031 Implement finality (no resubmission) checks in /home/just/493/src/services/review_service.js
- [ ] T032 Update controllers to surface deadline/finality errors in /home/just/493/src/controllers/reviews_controller.js
- [ ] T033 Run quickstart validation steps and note results in /home/just/493/specs/001-submit-review/quickstart.md

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2 → P3)
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - Independent, but integrates with shared validation
- **User Story 3 (P3)**: Can start after Foundational (Phase 2) - Independent, but integrates with shared validation

### Within Each User Story

- Tests MUST be written and FAIL before implementation
- Models before services
- Services before controllers/views
- Core implementation before integration
- Story complete before moving to next priority

### Parallel Opportunities

- Setup tasks marked [P] can run in parallel
- Foundational tasks can run in parallel where they touch different files
- Once Foundational completes, all user stories can start in parallel
- All tests for a user story marked [P] can run in parallel
- Models within a story marked [P] can run in parallel

---

## Parallel Example: User Story 1

```bash
# Launch all tests for User Story 1 together:
Task: "Integration test for successful submission in /home/just/493/tests/integration/review_submit_success.test.js"
Task: "Integration test for review status view in /home/just/493/tests/integration/review_status.test.js"

# Launch view and controller work in parallel:
Task: "Implement review form view in /home/just/493/src/views/review_form.html"
Task: "Implement GET review form handler in /home/just/493/src/controllers/reviews_controller.js"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Test User Story 1 independently
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test independently → Deploy/Demo
4. Add User Story 3 → Test independently → Deploy/Demo
5. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1
   - Developer B: User Story 2
   - Developer C: User Story 3
3. Stories complete and integrate independently

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Verify tests fail before implementing
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence
