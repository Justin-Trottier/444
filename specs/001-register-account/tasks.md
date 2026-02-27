# Tasks: Account Registration

**Input**: Design documents from `/specs/001-register-account/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Acceptance and implementation tests are REQUIRED. For UC-01, derive tests from `UC-01-AT.md` and ensure tests fail before implementation.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2)
- Include exact file paths in descriptions

## Path Conventions

- **Single project (required for CMS)**: `src/`, `tests/` at repository root

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and baseline configuration

- [ ] T001 Create MVC and test directory structure in `src/controllers/`, `src/models/`, `src/views/`, `src/services/`, `src/lib/`, `tests/acceptance/`, `tests/integration/`, and `tests/unit/`
- [ ] T002 Create registration API contract file at `specs/001-register-account/contracts/registration-api.yaml` aligned to `POST /api/register`
- [ ] T003 Create feature documentation stubs at `specs/001-register-account/research.md`, `specs/001-register-account/data-model.md`, and `specs/001-register-account/quickstart.md` if missing

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core registration infrastructure required by all user stories

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T004 Implement shared validation helpers in `src/lib/validation.js` for required fields, email format, and password policy
- [ ] T005 [P] Implement user persistence model in `src/models/user-model.js` with unique-email create/query operations
- [ ] T006 [P] Implement registration service skeleton in `src/services/registration-service.js` with model boundary calls only
- [ ] T007 Implement registration controller skeleton in `src/controllers/registration-controller.js` for request handling and response mapping
- [ ] T008 [P] Create registration view scaffold in `src/views/register.html` and style scaffold in `src/views/register.css`
- [ ] T009 Configure test harness entry points in `tests/acceptance/uc-01-registration.test.js`, `tests/integration/registration-flow.test.js`, and `tests/unit/validation.test.js`

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - Register New Account (Priority: P1) 🎯 MVP

**Goal**: Guest users can register with valid, unique credentials and are redirected to login.

**Independent Test**: Submit unique valid email/password and verify account creation plus redirect to `/login`.

### Tests for User Story 1 ⚠️

- [ ] T010 [P] [US1] Add TC-01 acceptance test for successful registration in `tests/acceptance/uc-01-registration.test.js`
- [ ] T011 [P] [US1] Add integration test for controller-to-service successful flow in `tests/integration/registration-flow.test.js`
- [ ] T012 [P] [US1] Add unit tests for valid email/password rules in `tests/unit/validation.test.js`

### Implementation for User Story 1

- [ ] T013 [US1] Implement happy-path account creation and uniqueness check in `src/models/user-model.js`
- [ ] T014 [US1] Implement successful registration orchestration in `src/services/registration-service.js`
- [ ] T015 [US1] Implement success response and login redirect mapping in `src/controllers/registration-controller.js`
- [ ] T016 [P] [US1] Implement registration form fields and submit action in `src/views/register.html`
- [ ] T017 [P] [US1] Implement base form layout styles in `src/views/register.css`
- [ ] T018 [US1] Wire client-side submission flow to controller endpoint from `src/views/register.html`

**Checkpoint**: User Story 1 is independently functional and testable

---

## Phase 4: User Story 2 - Correct Invalid Registration Input (Priority: P2)

**Goal**: Users receive clear validation feedback for duplicate or invalid input and can correct/resubmit.

**Independent Test**: Submit duplicate email, invalid email, and weak password; verify clear errors and successful correction in same session.

### Tests for User Story 2 ⚠️

- [ ] T019 [P] [US2] Add TC-02 duplicate email acceptance test in `tests/acceptance/uc-01-registration.test.js`
- [ ] T020 [P] [US2] Add TC-03 invalid email acceptance test in `tests/acceptance/uc-01-registration.test.js`
- [ ] T021 [P] [US2] Add TC-04 weak password acceptance test in `tests/acceptance/uc-01-registration.test.js`
- [ ] T022 [P] [US2] Add integration test for error mapping and resubmission flow in `tests/integration/registration-flow.test.js`

### Implementation for User Story 2

- [ ] T023 [US2] Implement duplicate-email conflict handling and error payloads in `src/services/registration-service.js`
- [ ] T024 [US2] Implement invalid-input and conflict response mapping in `src/controllers/registration-controller.js`
- [ ] T025 [US2] Implement client-side validation error rendering and field retention in `src/views/register.html`
- [ ] T026 [P] [US2] Implement error-state and helper-text styling in `src/views/register.css`
- [ ] T027 [US2] Expand validation helpers for weak-password and whitespace-only handling in `src/lib/validation.js`

**Checkpoint**: User Story 1 and User Story 2 both work independently

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Final quality, documentation, and regression guardrails

- [ ] T028 [P] Update UC-01 implementation notes and test mapping in `specs/001-register-account/quickstart.md`
- [ ] T029 Add edge-case regression tests for near-concurrent duplicate submissions in `tests/integration/registration-flow.test.js`
- [ ] T030 Run full quality gate `npm test && npm run lint` and record outcomes in `specs/001-register-account/quickstart.md`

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
- **US2 (P2)**: Depends on US1 registration flow components but remains independently testable

### Within Each User Story

- Tests first and failing before implementation
- Model/service/controller behavior before UI wiring completion
- Story complete before cross-story polish

### Parallel Opportunities

- Phase 2: T005, T006, and T008 can run in parallel
- US1: T010, T011, T012, T016, and T017 can run in parallel
- US2: T019, T020, T021, T022, and T026 can run in parallel
- Polish: T028 and T029 can run in parallel

---

## Parallel Example: User Story 1

```bash
Task: "T010 [US1] Add TC-01 acceptance test in tests/acceptance/uc-01-registration.test.js"
Task: "T011 [US1] Add integration success-flow test in tests/integration/registration-flow.test.js"
Task: "T012 [US1] Add validation unit tests in tests/unit/validation.test.js"
Task: "T016 [US1] Implement form fields in src/views/register.html"
Task: "T017 [US1] Implement form styles in src/views/register.css"
```

## Parallel Example: User Story 2

```bash
Task: "T019 [US2] Add duplicate-email acceptance test in tests/acceptance/uc-01-registration.test.js"
Task: "T020 [US2] Add invalid-email acceptance test in tests/acceptance/uc-01-registration.test.js"
Task: "T021 [US2] Add weak-password acceptance test in tests/acceptance/uc-01-registration.test.js"
Task: "T022 [US2] Add integration error-flow test in tests/integration/registration-flow.test.js"
Task: "T026 [US2] Implement error-state styles in src/views/register.css"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1 and Phase 2
2. Complete Phase 3 (US1)
3. Validate US1 independently
4. Demo/deploy MVP registration flow

### Incremental Delivery

1. Deliver US1 (happy path registration)
2. Deliver US2 (validation recovery and duplicate/invalid handling)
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
