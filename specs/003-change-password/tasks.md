# Tasks: Change Password

**Input**: Design documents from `/specs/003-change-password/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Acceptance and implementation tests are REQUIRED. For UC-03, derive tests from `UC-03-AT.md` and ensure tests fail before implementation.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2)
- Include exact file paths in descriptions

## Path Conventions

- **Single project (required for CMS)**: `src/`, `tests/` at repository root

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and baseline configuration

- [ ] T001 Create password-change MVC and test directories in `src/controllers/`, `src/models/`, `src/views/`, `src/services/`, `src/lib/`, `tests/acceptance/`, `tests/integration/`, and `tests/unit/`
- [ ] T002 Create change-password API contract file at `specs/003-change-password/contracts/change-password-api.yaml` aligned to `POST /api/account/change-password`
- [ ] T003 Create feature documentation files at `specs/003-change-password/research.md`, `specs/003-change-password/data-model.md`, and `specs/003-change-password/quickstart.md` if missing

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core password-change infrastructure required by all user stories

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T004 Implement shared password policy validation helpers in `src/lib/validation.js`
- [ ] T005 [P] Implement user password update model methods in `src/models/user-model.js`
- [ ] T006 [P] Implement password-change service skeleton in `src/services/password-service.js` with model boundary calls only
- [ ] T007 Implement password-change controller skeleton in `src/controllers/password-controller.js` for request handling and response mapping
- [ ] T008 [P] Create password-change view scaffold in `src/views/change-password.html` and style scaffold in `src/views/change-password.css`
- [ ] T009 Configure password-change test harness files in `tests/acceptance/uc-03-change-password.test.js`, `tests/integration/change-password-flow.test.js`, and `tests/unit/password-validation.test.js`

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - Update Password Successfully (Priority: P1) 🎯 MVP

**Goal**: Logged-in users can set a compliant password and persist the change.

**Independent Test**: Submit a compliant new password and verify persistence update plus success message.

### Tests for User Story 1 ⚠️

- [ ] T010 [P] [US1] Add TC-08 acceptance test for successful password change in `tests/acceptance/uc-03-change-password.test.js`
- [ ] T011 [P] [US1] Add integration test for controller-to-service successful password update flow in `tests/integration/change-password-flow.test.js`
- [ ] T012 [P] [US1] Add unit tests for compliant password validation in `tests/unit/password-validation.test.js`

### Implementation for User Story 1

- [ ] T013 [US1] Implement successful password update persistence in `src/models/user-model.js`
- [ ] T014 [US1] Implement compliant password orchestration in `src/services/password-service.js`
- [ ] T015 [US1] Implement success response mapping in `src/controllers/password-controller.js`
- [ ] T016 [P] [US1] Implement change-password form fields and submit action in `src/views/change-password.html`
- [ ] T017 [P] [US1] Implement base change-password styles in `src/views/change-password.css`
- [ ] T018 [US1] Wire client-side password submission flow to change-password endpoint from `src/views/change-password.html`

**Checkpoint**: User Story 1 is independently functional and testable

---

## Phase 4: User Story 2 - Reject Weak Passwords (Priority: P2)

**Goal**: Weak passwords are rejected with clear guidance and no credential change.

**Independent Test**: Submit weak password and verify rejection with violation message and no persistence change.

### Tests for User Story 2 ⚠️

- [ ] T019 [P] [US2] Add TC-09 weak-password acceptance test in `tests/acceptance/uc-03-change-password.test.js`
- [ ] T020 [P] [US2] Add integration test for policy-violation response mapping in `tests/integration/change-password-flow.test.js`
- [ ] T021 [P] [US2] Add unit tests for password-policy violation cases in `tests/unit/password-validation.test.js`

### Implementation for User Story 2

- [ ] T022 [US2] Implement weak-password rejection handling in `src/services/password-service.js`
- [ ] T023 [US2] Implement policy-violation response handling in `src/controllers/password-controller.js`
- [ ] T024 [US2] Implement error message rendering and retry behavior in `src/views/change-password.html`
- [ ] T025 [P] [US2] Implement error-state styling for policy violations in `src/views/change-password.css`
- [ ] T026 [US2] Expand validation helpers for blank/whitespace and missing-complexity rules in `src/lib/validation.js`

**Checkpoint**: User Story 1 and User Story 2 both work independently

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Final quality, documentation, and regression guardrails

- [ ] T027 [P] Update UC-03 implementation notes and test mapping in `specs/003-change-password/quickstart.md`
- [ ] T028 Add regression test for repeated weak-password attempts in `tests/integration/change-password-flow.test.js`
- [ ] T029 Run full quality gate `npm test && npm run lint` and record outcomes in `specs/003-change-password/quickstart.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies
- **Foundational (Phase 2)**: Depends on Setup completion; blocks all user stories
- **User Story 1 (Phase 3)**: Depends on Foundational completion
- **User Story 2 (Phase 4)**: Depends on Foundational completion and integrates with US1 flow
- **Polish (Phase 5)**: Depends on completion of US1 and US2

### User Story Dependencies

- **US1 (P1)**: First MVP increment, no dependency on other user stories
- **US2 (P2)**: Depends on US1 password-change baseline but remains independently testable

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
Task: "T010 [US1] Add TC-08 acceptance test in tests/acceptance/uc-03-change-password.test.js"
Task: "T011 [US1] Add integration success-flow test in tests/integration/change-password-flow.test.js"
Task: "T012 [US1] Add validation unit tests in tests/unit/password-validation.test.js"
Task: "T016 [US1] Implement change-password form fields in src/views/change-password.html"
Task: "T017 [US1] Implement change-password form styles in src/views/change-password.css"
```

## Parallel Example: User Story 2

```bash
Task: "T019 [US2] Add weak-password acceptance test in tests/acceptance/uc-03-change-password.test.js"
Task: "T020 [US2] Add integration policy-violation test in tests/integration/change-password-flow.test.js"
Task: "T021 [US2] Add password-policy unit tests in tests/unit/password-validation.test.js"
Task: "T025 [US2] Implement policy-violation styles in src/views/change-password.css"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1 and Phase 2
2. Complete Phase 3 (US1)
3. Validate US1 independently
4. Demo/deploy MVP password-change flow

### Incremental Delivery

1. Deliver US1 (successful password update)
2. Deliver US2 (weak password rejection and retry guidance)
3. Run polish and full regression gate

### Team Parallel Strategy

1. One developer handles model/service tasks while another handles view tasks
2. Test authoring for acceptance/integration/unit can proceed in parallel before implementation
3. Merge per phase after tests pass

---

## Notes

- All tasks follow required checklist format: `- [ ] T### [P] [US#] Description with file path`
- Setup/Foundational/Polish tasks intentionally omit story labels
- User story tasks include required `[US1]` or `[US2]` labels
- Each story has independent test criteria and runnable validation scope
