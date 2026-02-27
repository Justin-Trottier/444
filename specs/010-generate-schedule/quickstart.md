# Quickstart: Generate Schedule

## 1. Scope

Implement UC-10 schedule workflow so administrators can generate an HTML draft schedule using Algorithm X and notify accepted-paper authors, with safe handling for no-accepted-paper and conflict outcomes.

## 2. Prerequisites

- Feature docs exist in `specs/010-generate-schedule/`
- MVC structure under `src/` and tests under `tests/`
- Quality gate command: `npm test && npm run lint`

## 3. Implementation Sequence

1. Implement algorithm orchestration helper in `src/lib/schedule-algorithm-runner.js`.
2. Implement model methods in `src/models/generate-schedule-model.js` for:
   - accepted-paper precondition checks
   - generation outcome persistence
   - HTML schedule storage
   - notification dispatch recording
3. Implement flow orchestration in `src/services/generate-schedule-service.js`.
4. Implement request/response mapping in `src/controllers/generate-schedule-controller.js`.
5. Implement administrator schedule UI in `src/views/generate-schedule.html` and `src/views/generate-schedule.css`.

## 4. Test Mapping to Acceptance Tests

- **TC-24 Successful Schedule Generation**:
  - Add acceptance coverage in `tests/acceptance/uc-10-generate-schedule.test.js`
  - Add integration success-flow coverage in `tests/integration/generate-schedule-flow.test.js`
- **TC-25 Generation with No Accepted Papers**:
  - Add acceptance coverage in `tests/acceptance/uc-10-generate-schedule.test.js`
  - Add integration blocked/empty coverage in `tests/integration/generate-schedule-flow.test.js`
  - Add unit precondition validation coverage in `tests/unit/schedule-algorithm-runner.test.js`

## 5. Verification

1. Ensure acceptance/integration/unit tests fail before implementation.
2. Implement features incrementally per tasks.
3. Run `npm test && npm run lint`.
4. Confirm HTML rendering, notification behavior, and failure messaging match UC-10 outcomes.
