# Quickstart: Make Decision

## 1. Scope

Implement UC-09 decision workflow so editors can finalize Accept/Reject only when three reviews are complete, with author notification after save.

## 2. Prerequisites

- Feature docs exist in `specs/009-make-decision/`
- MVC structure under `src/` and tests under `tests/`
- Quality gate command: `npm test && npm run lint`

## 3. Implementation Sequence

1. Implement shared decision-eligibility validation in `src/lib/decision-eligibility.js`.
2. Implement model methods in `src/models/make-decision-model.js` for:
   - review completion lookup
   - decision persistence
   - duplicate decision protection
   - author notification state recording
3. Implement orchestration in `src/services/make-decision-service.js`.
4. Implement request/response mapping in `src/controllers/make-decision-controller.js`.
5. Implement editor-facing decision UI in `src/views/make-decision.html` and `src/views/make-decision.css`.

## 4. Test Mapping to Acceptance Tests

- **TC-22 Make Decision (All Reviews Ready)**:
  - Add acceptance coverage in `tests/acceptance/uc-09-make-decision.test.js`
  - Add integration success-flow coverage in `tests/integration/make-decision-flow.test.js`
- **TC-23 Decision Blocked (Incomplete Reviews)**:
  - Add acceptance coverage in `tests/acceptance/uc-09-make-decision.test.js`
  - Add integration blocked-flow coverage in `tests/integration/make-decision-flow.test.js`
  - Add unit validation coverage in `tests/unit/decision-eligibility.test.js`

## 5. Verification

1. Ensure acceptance/integration/unit tests fail before implementation.
2. Implement features incrementally per tasks.
3. Run `npm test && npm run lint`.
4. Confirm decision state and notification behavior match UC-09 outcomes.
