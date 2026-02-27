# Tasks: User Login

**Input**: Design documents from `/specs/002-login-user/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Acceptance and implementation tests are REQUIRED. For UC-02, derive tests from `UC-02-AT.md` and ensure tests fail before implementation.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2)
- Include exact file paths in descriptions

## Path Conventions

- **Single project (required for CMS)**: `src/`, `tests/` at repository root

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and baseline configuration

- [ ] T001 Create login MVC and test directories in `src/controllers/`, `src/models/`, `src/views/`, `src/services/`, `src/lib/`, `tests/acceptance/`, `tests/integration/`, and `tests/unit/`
- [ ] T002 Create login API contract file at `specs/002-login-user/contracts/login-api.yaml` aligned to `POST /api/login`
- [ ] T003 Create feature documentation files at `specs/002-login-user/research.md`, `specs/002-login-user/data-model.md`, and `specs/002-login-user/quickstart.md` if missing

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core login infrastructure required by all user stories

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T004 Implement shared login validation helpers in `src/lib/validation.js` for required username/password checks
- [ ] T005 [P] Implement user lookup and password-hash comparison support in `src/models/user-model.js`
- [ ] T006 [P] Implement authentication service skeleton in `src/services/auth-service.js` with model boundary calls only
- [ ] T007 Implement login controller skeleton in `src/controllers/login-controller.js` for request handling and response mapping
- [ ] T008 [P] Create login view scaffold in `src/views/login.html` and style scaffold in `src/views/login.css`
- [ ] T009 Configure login test harness files in `tests/acceptance/uc-02-login.test.js`, `tests/integration/login-flow.test.js`, and `tests/unit/auth-validation.test.js`

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - Authenticate With Valid Credentials (Priority: P1) 🎯 MVP

**Goal**: Registered users can log in with valid credentials and are redirected to home.

**Independent Test**: Submit valid credentials for an existing user and verify successful authentication plus home-page redirect.

### Tests for User Story 1 ⚠️

- [ ] T010 [P] [US1] Add TC-05 acceptance test for successful login in `tests/acceptance/uc-02-login.test.js`
- [ ] T011 [P] [US1] Add integration test for controller-to-service successful authentication flow in `tests/integration/login-flow.test.js`
- [ ] T012 [P] [US1] Add unit tests for required-field validation and valid credential handling in `tests/unit/auth-validation.test.js`

### Implementation for User Story 1

- [ ] T013 [US1] Implement successful credential verification in `src/models/user-model.js`
- [ ] T014 [US1] Implement successful authentication orchestration and session creation in `src/services/auth-service.js`
- [ ] T015 [US1] Implement success response and role-home redirect mapping in `src/controllers/login-controller.js`
- [ ] T016 [P] [US1] Implement login form fields and submit action in `src/views/login.html`
- [ ] T017 [P] [US1] Implement base login form styles in `src/views/login.css`
- [ ] T018 [US1] Wire client-side login submission flow to login controller endpoint from `src/views/login.html`

**Checkpoint**: User Story 1 is independently functional and testable

---

## Phase 4: User Story 2 - Recover From Failed Login (Priority: P2)

**Goal**: Users get clear error feedback for invalid credentials and can retry.

**Independent Test**: Submit wrong password and unknown username attempts and verify denied access with clear error messaging.

### Tests for User Story 2 ⚠️

- [ ] T019 [P] [US2] Add TC-06 invalid-password acceptance test in `tests/acceptance/uc-02-login.test.js`
- [ ] T020 [P] [US2] Add TC-07 unknown-username acceptance test in `tests/acceptance/uc-02-login.test.js`
- [ ] T021 [P] [US2] Add integration test for authentication-failure response mapping in `tests/integration/login-flow.test.js`

### Implementation for User Story 2

- [ ] T022 [US2] Implement shared invalid-credentials failure mapping for unknown username and wrong password in `src/services/auth-service.js`
- [ ] T023 [US2] Implement failed-login response handling and field-retention behavior in `src/controllers/login-controller.js`
- [ ] T024 [US2] Implement error message rendering and retry behavior in `src/views/login.html`
- [ ] T025 [P] [US2] Implement error-state styling for login failures in `src/views/login.css`
- [ ] T026 [US2] Expand validation helpers for whitespace-only and empty field handling in `src/lib/validation.js`

**Checkpoint**: User Story 1 and User Story 2 both work independently

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Final quality, documentation, and regression guardrails

- [ ] T027 [P] Update UC-02 implementation notes and test mapping in `specs/002-login-user/quickstart.md`
- [ ] T028 Add regression test for repeated failed attempts in `tests/integration/login-flow.test.js`
- [ ] T029 Run full quality gate `npm test && npm run lint` and record outcomes in `specs/002-login-user/quickstart.md`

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
- **US2 (P2)**: Depends on US1 login flow components but remains independently testable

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
Task: "T010 [US1] Add TC-05 acceptance test in tests/acceptance/uc-02-login.test.js"
Task: "T011 [US1] Add integration success-flow test in tests/integration/login-flow.test.js"
Task: "T012 [US1] Add validation unit tests in tests/unit/auth-validation.test.js"
Task: "T016 [US1] Implement login form fields in src/views/login.html"
Task: "T017 [US1] Implement login form styles in src/views/login.css"
```

## Parallel Example: User Story 2

```bash
Task: "T019 [US2] Add invalid-password acceptance test in tests/acceptance/uc-02-login.test.js"
Task: "T020 [US2] Add unknown-username acceptance test in tests/acceptance/uc-02-login.test.js"
Task: "T021 [US2] Add integration failure-flow test in tests/integration/login-flow.test.js"
Task: "T025 [US2] Implement login error-state styles in src/views/login.css"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1 and Phase 2
2. Complete Phase 3 (US1)
3. Validate US1 independently
4. Demo/deploy MVP login flow

### Incremental Delivery

1. Deliver US1 (successful authentication and redirect)
2. Deliver US2 (invalid credential recovery)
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
