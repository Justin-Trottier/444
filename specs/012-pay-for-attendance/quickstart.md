# Quickstart: Pay for Attendance

## 1. Scope

Implement UC-12 payment workflow so authorized users can purchase conference attendance, receive tickets on success, recover from declines, and avoid duplicate paid registrations.

## 2. Prerequisites

- Feature docs exist in `specs/012-pay-for-attendance/`
- MVC structure under `src/` and tests under `tests/`
- Quality gate command: `npm test && npm run lint`

## 3. Implementation Sequence

1. Implement payment validation helper in `src/lib/attendance-payment-validator.js`.
2. Implement model methods in `src/models/attendance-payment-model.js` for:
   - loading fee and existing registration state
   - persisting payment attempts and confirmations
   - creating/reading attendance registration and ticket records
   - recording ticket resend outcomes
3. Implement orchestration in `src/services/attendance-payment-service.js`.
4. Implement request/response mapping in `src/controllers/attendance-payment-controller.js`.
5. Implement attendee payment UI in `src/views/attendance-payment.html` and `src/views/attendance-payment.css`.

## 4. Test Mapping to Acceptance Tests

- **TC-27 Successful Ticket Purchase**:
  - Add acceptance coverage in `tests/acceptance/uc-12-pay-for-attendance.test.js`
  - Add integration flow in `tests/integration/attendance-payment-flow.test.js`
- **TC-28 Payment Declined** and **TC-29 Retry After Decline**:
  - Add decline and retry coverage in acceptance and integration tests.
- **TC-30 Duplicate Purchase Blocked** and **TC-31 Ticket Resend**:
  - Add duplicate guard and resend flows in acceptance/integration tests.
- **TC-32 Payment Confirmation Stored** and **TC-33 Currency Enforcement**:
  - Add persistence and validation assertions in unit + integration tests.

## 5. Verification

1. Ensure acceptance/integration/unit tests fail before implementation.
2. Implement features incrementally per tasks.
3. Run `npm test && npm run lint`.
4. Confirm payment, ticket delivery, decline/retry, duplicate block, and currency policy behaviors match UC-12 outcomes.
