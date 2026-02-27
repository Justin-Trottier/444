# Tasks: Pay for Attendance

**Input**: Design documents from `/specs/012-pay-for-attendance/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Acceptance and implementation tests are REQUIRED. For UC-12, derive tests from `UC-12-AT.md` and ensure tests fail before implementation.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2)
- Include exact file paths in descriptions

## Path Conventions

- **Single project (required for CMS)**: `src/`, `tests/` at repository root

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and baseline documentation

- [ ] T001 Create attendance-payment MVC and test directories in `src/controllers/`, `src/models/`, `src/views/`, `src/services/`, `src/lib/`, `tests/acceptance/`, `tests/integration/`, and `tests/unit/`
- [ ] T002 Create attendance payment API contract file at `specs/012-pay-for-attendance/contracts/attendance-payment-api.yaml`
- [ ] T003 Create feature documentation files at `specs/012-pay-for-attendance/research.md`, `specs/012-pay-for-attendance/data-model.md`, and `specs/012-pay-for-attendance/quickstart.md` if missing

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core payment infrastructure required by all user stories

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T004 Implement shared payment validation helper in `src/lib/attendance-payment-validator.js`
- [ ] T005 [P] Implement attendance payment model methods in `src/models/attendance-payment-model.js`
- [ ] T006 [P] Implement attendance payment service skeleton in `src/services/attendance-payment-service.js`
- [ ] T007 Implement attendance payment controller skeleton in `src/controllers/attendance-payment-controller.js`
- [ ] T008 [P] Add attendance payment view scaffold in `src/views/attendance-payment.html` and `src/views/attendance-payment.css`
- [ ] T009 Configure attendance payment test harness in `tests/acceptance/uc-12-pay-for-attendance.test.js`, `tests/integration/attendance-payment-flow.test.js`, and `tests/unit/attendance-payment-validator.test.js`

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - Complete Ticket Purchase (Priority: P1) 🎯 MVP

**Goal**: Authorized attendee submits valid payment and receives a ticket.

**Independent Test**: Complete valid payment flow and verify confirmation storage and ticket delivery.

### Tests for User Story 1 ⚠️

- [ ] T010 [P] [US1] Add TC-27 acceptance coverage in `tests/acceptance/uc-12-pay-for-attendance.test.js`
- [ ] T011 [P] [US1] Add integration test for successful payment and ticket issuance in `tests/integration/attendance-payment-flow.test.js`
- [ ] T012 [P] [US1] Add unit tests for payment input validation in `tests/unit/attendance-payment-validator.test.js`

### Implementation for User Story 1

- [ ] T013 [US1] Implement fee lookup and approved-payment persistence in `src/models/attendance-payment-model.js`
- [ ] T014 [US1] Implement payment gateway orchestration and success handling in `src/services/attendance-payment-service.js`
- [ ] T015 [US1] Implement pay endpoint response mapping in `src/controllers/attendance-payment-controller.js`
- [ ] T016 [P] [US1] Implement payment form interactions in `src/views/attendance-payment.html`
- [ ] T017 [P] [US1] Implement payment form and success-state styles in `src/views/attendance-payment.css`
- [ ] T018 [US1] Wire client request to `POST /api/attendance/pay` in `src/views/attendance-payment.html`

**Checkpoint**: User Story 1 is independently functional and testable

---

## Phase 4: User Story 2 - Handle Decline and Retry (Priority: P2)

**Goal**: Declined payments show clear errors and users can retry successfully.

**Independent Test**: Force decline, verify no ticket, then retry with valid payment and verify ticket issuance.

### Tests for User Story 2 ⚠️

- [ ] T019 [P] [US2] Add TC-28 decline assertions in `tests/acceptance/uc-12-pay-for-attendance.test.js`
- [ ] T020 [P] [US2] Add TC-29 retry-after-decline integration test in `tests/integration/attendance-payment-flow.test.js`
- [ ] T021 [P] [US2] Add unit tests for decline message mapping and retry eligibility in `tests/unit/attendance-payment-validator.test.js`

### Implementation for User Story 2

- [ ] T022 [US2] Implement declined-attempt persistence and retry-state loading in `src/models/attendance-payment-model.js`
- [ ] T023 [US2] Implement decline handling and retry orchestration in `src/services/attendance-payment-service.js`
- [ ] T024 [US2] Implement decline/retry response behavior in `src/controllers/attendance-payment-controller.js`
- [ ] T025 [US2] Implement decline feedback and retry UX in `src/views/attendance-payment.html`
- [ ] T026 [P] [US2] Implement error and retry styling in `src/views/attendance-payment.css`

**Checkpoint**: User Story 1 and User Story 2 both work independently

---

## Phase 5: User Story 3 - Enforce Registration Integrity (Priority: P3)

**Goal**: Prevent duplicate purchases, support ticket resend, and enforce USD policy.

**Independent Test**: Block duplicate purchase after success, resend existing ticket, and enforce currency rule.

### Tests for User Story 3 ⚠️

- [ ] T027 [P] [US3] Add TC-30 duplicate-purchase acceptance assertions in `tests/acceptance/uc-12-pay-for-attendance.test.js`
- [ ] T028 [P] [US3] Add TC-31 ticket-resend and TC-33 currency integration coverage in `tests/integration/attendance-payment-flow.test.js`
- [ ] T029 [P] [US3] Add TC-32 payment-confirmation storage unit checks in `tests/unit/attendance-payment-validator.test.js`

### Implementation for User Story 3

- [ ] T030 [US3] Implement duplicate registration guard and resend record updates in `src/models/attendance-payment-model.js`
- [ ] T031 [US3] Implement duplicate block, resend workflow, and currency enforcement in `src/services/attendance-payment-service.js`
- [ ] T032 [US3] Implement duplicate/resend/currency response mapping in `src/controllers/attendance-payment-controller.js`
- [ ] T033 [US3] Implement duplicate-block and resend UI actions in `src/views/attendance-payment.html`
- [ ] T034 [P] [US3] Implement duplicate/resend/currency status styles in `src/views/attendance-payment.css`

**Checkpoint**: All user stories are independently functional

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Final quality, docs, and regression safety

- [ ] T035 [P] Update UC-12 implementation notes and test mapping in `specs/012-pay-for-attendance/quickstart.md`
- [ ] T036 Add regression test for duplicate-submit/idempotency handling in `tests/integration/attendance-payment-flow.test.js`
- [ ] T037 Run quality gate `npm test && npm run lint` and record outcomes in `specs/012-pay-for-attendance/quickstart.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies
- **Foundational (Phase 2)**: Depends on Setup completion; blocks all user stories
- **User Story 1 (Phase 3)**: Depends on Foundational completion
- **User Story 2 (Phase 4)**: Depends on Foundational completion and builds on payment baseline
- **User Story 3 (Phase 5)**: Depends on Foundational completion and builds on successful purchase baseline
- **Polish (Phase 6)**: Depends on completion of US1, US2, and US3

### User Story Dependencies

- **US1 (P1)**: First MVP increment; no dependency on other user stories
- **US2 (P2)**: Depends on US1 baseline but remains independently testable
- **US3 (P3)**: Depends on US1 baseline and remains independently testable

### Within Each User Story

- Tests first and failing before implementation
- Model/service/controller behavior before UI wiring completion
- Story complete before cross-story polish

### Parallel Opportunities

- Phase 2: T005, T006, and T008 can run in parallel
- US1: T010, T011, T012, T016, and T017 can run in parallel
- US2: T019, T020, T021, and T026 can run in parallel
- US3: T027, T028, T029, and T034 can run in parallel
- Polish: T035 and T036 can run in parallel

---

## Parallel Example: User Story 2

```bash
Task: "T019 [US2] Add TC-28 decline assertions in tests/acceptance/uc-12-pay-for-attendance.test.js"
Task: "T020 [US2] Add TC-29 retry integration test in tests/integration/attendance-payment-flow.test.js"
Task: "T021 [US2] Add decline/retry unit tests in tests/unit/attendance-payment-validator.test.js"
Task: "T026 [US2] Implement error and retry styling in src/views/attendance-payment.css"
```

## Parallel Example: User Story 3

```bash
Task: "T027 [US3] Add duplicate-purchase acceptance assertions in tests/acceptance/uc-12-pay-for-attendance.test.js"
Task: "T028 [US3] Add resend/currency integration coverage in tests/integration/attendance-payment-flow.test.js"
Task: "T029 [US3] Add payment-confirmation storage unit checks in tests/unit/attendance-payment-validator.test.js"
Task: "T034 [US3] Implement duplicate/resend/currency status styles in src/views/attendance-payment.css"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1 and Phase 2
2. Complete Phase 3 (US1)
3. Validate US1 independently
4. Demo/deploy MVP payment flow

### Incremental Delivery

1. Deliver US1 (payment + confirmation + ticket)
2. Deliver US2 (decline handling + retry)
3. Deliver US3 (duplicate block + resend + currency enforcement)
4. Run polish and full regression gate

### Team Parallel Strategy

1. One developer handles model/service tasks while another handles view/controller tasks
2. Test authoring for acceptance/integration/unit can proceed in parallel before implementation
3. Merge per phase after tests pass

---

## Notes

- All tasks follow required checklist format: `- [ ] T### [P] [US#] Description with file path`
- Setup/Foundational/Polish tasks intentionally omit story labels
- User story tasks include `[US1]`, `[US2]`, or `[US3]` labels
- Each story has independent test criteria and runnable validation scope
