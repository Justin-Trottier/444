# Tasks: Pay for Attendance (UC-12)

**Spec**: /home/just/493/specs/001-view-schedule/spec.md  
**Plan**: /home/just/493/specs/001-view-schedule/plan.md  
**Date**: 2026-02-10

## Phase 1: Setup

- [ ] T001 Create MVC directory structure at /home/just/493/src/models, /home/just/493/src/services, /home/just/493/src/controllers, /home/just/493/src/views [FR-001]
- [ ] T002 Create tests structure at /home/just/493/tests/unit and /home/just/493/tests/integration [FR-001]
- [ ] T003 Add configuration module for registration settings in /home/just/493/src/config/registration.js (fee, currency, email template placeholders) [FR-006][FR-007]

## Phase 2: Foundational

- [ ] T004 Implement database client wrapper in /home/just/493/src/services/db.js [FR-005]
- [ ] T005 Implement payment gateway adapter interface in /home/just/493/src/services/payment_gateway.js [FR-005][FR-010]
- [ ] T006 Implement email delivery service interface in /home/just/493/src/services/email_service.js [FR-002][FR-008]
- [ ] T007 Implement registration repository helpers in /home/just/493/src/services/registration_repository.js [FR-001][FR-005][FR-009]

## Phase 3: User Story 1 (P1) - Pay for Conference Attendance

**Story Goal**: Authorized attendee pays registration fee and receives ticket by email.

**Independent Test Criteria**: A valid payment results in stored confirmation and emailed PDF ticket; duplicate purchase is blocked.

- [ ] T008 [US1] Define Registration model in /home/just/493/src/models/registration.js [FR-001]
- [ ] T009 [US1] Define PaymentConfirmation model in /home/just/493/src/models/payment_confirmation.js [FR-005]
- [ ] T010 [US1] Define Ticket model in /home/just/493/src/models/ticket.js [FR-002]
- [ ] T011 [US1] Implement registration service orchestration in /home/just/493/src/services/registration_service.js [FR-001][FR-002][FR-005][FR-006][FR-007]
- [ ] T012 [US1] Implement duplicate purchase guard in /home/just/493/src/services/registration_service.js [FR-009]
- [ ] T013 [US1] Implement ticket issuance logic in /home/just/493/src/services/ticket_service.js [FR-002]
- [ ] T014 [US1] Implement payment submission controller in /home/just/493/src/controllers/registration_controller.js [FR-001][FR-004][FR-010]
- [ ] T015 [US1] Implement payment request view in /home/just/493/src/views/registration.html [FR-001][FR-004]
- [ ] T016 [US1] Implement POST /registrations/pay contract handler in /home/just/493/src/controllers/registration_controller.js [FR-001][FR-005]
- [ ] T017 [US1] Add unit tests for registration service in /home/just/493/tests/unit/registration_service.test.js [FR-001][FR-005][FR-009]
- [ ] T018 [US1] Add integration test for successful payment in /home/just/493/tests/integration/registration_pay.success.test.js [FR-001][FR-002][FR-005]
- [ ] T019 [US1] Add integration test for duplicate purchase prevention in /home/just/493/tests/integration/registration_pay.duplicate.test.js [FR-009]
- [ ] T020 [US1] Add integration test for USD currency enforcement in /home/just/493/tests/integration/registration_pay.currency.test.js [FR-007]

## Phase 4: User Story 2 (P2) - Retry After Decline

**Story Goal**: Authorized attendee can retry payment after a decline or abandon the attempt.

**Independent Test Criteria**: Declined payment shows generic retry guidance and a subsequent valid attempt succeeds.

- [ ] T021 [US2] Implement declined payment handling in /home/just/493/src/services/registration_service.js [FR-003][FR-010]
- [ ] T022 [US2] Implement retry path in /home/just/493/src/services/registration_service.js [FR-003]
- [ ] T023 [US2] Add unit tests for decline and retry logic in /home/just/493/tests/unit/registration_service.decline.test.js [FR-003][FR-010]
- [ ] T024 [US2] Add integration test for decline then retry success in /home/just/493/tests/integration/registration_pay.retry.test.js [FR-003]

## Phase 5: User Story 3 (P3) - Resend Ticket

**Story Goal**: Authorized attendee can request ticket email resend after purchase.

**Independent Test Criteria**: Resend request sends a new ticket email and does not create a new registration.

- [ ] T025 [US3] Implement resend ticket service method in /home/just/493/src/services/ticket_service.js [FR-008]
- [ ] T026 [US3] Implement POST /registrations/resend-ticket handler in /home/just/493/src/controllers/registration_controller.js [FR-008]
- [ ] T027 [US3] Add unit test for ticket resend in /home/just/493/tests/unit/ticket_service.resend.test.js [FR-008]
- [ ] T028 [US3] Add integration test for resend endpoint in /home/just/493/tests/integration/registration_resend.test.js [FR-008]

## Phase 6: Polish & Cross-Cutting

- [ ] T029 Update quickstart validation steps in /home/just/493/specs/001-view-schedule/quickstart.md to reflect resend and duplicate-block behavior [FR-008][FR-009]
- [ ] T030 Add implementation notes in /home/just/493/specs/001-view-schedule/plan.md for test execution via npm test [FR-001]

## Dependencies

- User Story order: US1 → US2 → US3
- US2 depends on US1 payment flow and decline handling.
- US3 depends on US1 ticket issuance.

## Parallel Execution Examples

- US1: T008 and T009 can proceed in parallel with T010 (separate model files).
- US1: T017 and T018 can proceed in parallel after T011.
- US2: T021 and T022 can proceed in parallel (same file but separate functions).
- US3: T027 and T028 can proceed in parallel after T025.

## Implementation Strategy

- MVP scope: User Story 1 (P1) only.
- Deliver incrementally per story, with tests included in each story phase.
