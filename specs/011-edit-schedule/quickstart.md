# Quickstart: Edit Schedule

## 1. Scope

Implement UC-11 schedule finalization workflow so editors can modify a generated draft schedule, save final changes, publish them on the CMS webpage, and notify the audience.

## 2. Prerequisites

- Feature docs exist in `specs/011-edit-schedule/`
- MVC structure under `src/` and tests under `tests/`
- Quality gate command: `npm test && npm run lint`

## 3. Implementation Sequence

1. Implement edit validation helper in `src/lib/schedule-edit-validator.js`.
2. Implement model methods in `src/models/edit-schedule-model.js` for:
   - loading draft schedule and sessions
   - conflict validation support queries
   - final version persistence and publication tracking
   - audience notification outcome recording
3. Implement orchestration in `src/services/edit-schedule-service.js`.
4. Implement request/response mapping in `src/controllers/edit-schedule-controller.js`.
5. Implement editor UI flow in `src/views/edit-schedule.html` and `src/views/edit-schedule.css`.

## 4. Test Mapping to Acceptance Tests

- **TC-26 Edit and Publish Final Schedule**:
  - Add acceptance coverage in `tests/acceptance/uc-11-edit-schedule.test.js`
  - Add integration success-flow coverage in `tests/integration/edit-schedule-flow.test.js`
  - Add unit validation coverage in `tests/unit/schedule-edit-validator.test.js`

## 5. Verification

1. Ensure acceptance/integration/unit tests fail before implementation.
2. Implement features incrementally per tasks.
3. Run `npm test && npm run lint`.
4. Confirm final-save, publication, and audience notification behavior matches UC-11 outcomes.
