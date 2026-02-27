# Quickstart: Submit Manuscript (UC-04)

## Prerequisites

- Node/npm environment for project commands.
- Existing authenticated-session flow from prior login features.

## Implement

1. Create/confirm MVC files for manuscript submission flow:
   - `src/views/submit-manuscript.html`, `src/views/submit-manuscript.css`
   - `src/controllers/manuscript-controller.js`
   - `src/services/manuscript-service.js`
   - `src/models/manuscript-model.js`
   - `src/lib/manuscript-validation.js`
2. Implement `POST /api/manuscripts` per
   `specs/004-submit-manuscript/contracts/manuscript-submission-api.yaml`.
3. Validate required fields and enforce allowed file types + 7MB size limit
   before storage/database persistence.
4. Show success message + redirect on valid submit; show actionable inline
   errors and allow retry on invalid submit.

## Test

1. Author tests from `UC-04-AT.md`:
   - TC-10 successful manuscript submission
   - TC-11 unsupported file format rejection
   - TC-12 oversized file rejection (>7MB)
   - TC-13 missing required field rejection
2. Run quality gate:

```bash
npm test && npm run lint
```

## Expected Outcomes

- Valid submissions persist metadata and file references, show success, and
  redirect to home page.
- Invalid format, oversized file, and missing required fields are blocked with
  explicit validation errors.
- Tests and lint pass for UC-04 scope.
