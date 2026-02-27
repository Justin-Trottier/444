# Quickstart: Save Draft Submission (UC-05)

## Prerequisites

- Node/npm environment for project commands.
- Existing authenticated-session and submission-form flow from prior features.

## Implement

1. Create/confirm MVC files for draft-save flow:
   - `src/views/submit-manuscript.html`, `src/views/submit-manuscript.css`
   - `src/controllers/draft-submission-controller.js`
   - `src/services/draft-submission-service.js`
   - `src/models/draft-submission-model.js`
   - `src/lib/draft-validation.js`
2. Implement `POST /api/manuscripts/draft` per
   `specs/005-save-draft-submission/contracts/draft-submission-api.yaml`.
3. Validate only currently entered fields before persistence; allow incomplete
   drafts when entered values are valid.
4. Show success notification on valid save; show inline validation errors and
   keep form state on invalid save.

## Test

1. Author tests from `UC-05-AT.md`:
   - TC-14 save valid draft
   - TC-15 reject draft save with invalid data
2. Run quality gate:

```bash
npm test && npm run lint
```

## Expected Outcomes

- Authors can save valid partial submission progress at any stage.
- Invalid entered fields (for example invalid email format) block save and show
  clear feedback.
- Correct-and-retry save flow works in the same session.
- Tests and lint pass for UC-05 scope.
