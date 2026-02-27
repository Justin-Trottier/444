# Quickstart: Submit Review (UC-08)

## Prerequisites

- Node/npm environment for project commands.
- Existing referee authentication and accepted paper-assignment context.

## Implement

1. Create/confirm MVC files for review submission flow:
   - `src/views/submit-review.html`, `src/views/submit-review.css`
   - `src/controllers/submit-review-controller.js`
   - `src/services/submit-review-service.js`
   - `src/models/submit-review-model.js`
   - `src/lib/review-validation.js`
2. Implement `POST /api/reviews/submissions` per `specs/008-submit-review/contracts/review-submission-api.yaml`.
3. Validate referee authorization for the assignment before saving.
4. Validate required fields (including whitespace-only checks) and block invalid submissions with `All fields are required`.
5. Persist valid submissions and expose the review to editor workflow in the same successful flow.

## Test

1. Author tests from `UC-08-AT.md`:
   - TC-20 successful submission with all fields completed
   - TC-21 blocked submission when comments are blank
2. Run quality gate:

```bash
npm test && npm run lint
```

## Expected Outcomes

- Referee can submit a complete review for an assigned paper.
- System blocks incomplete submissions and displays `All fields are required`.
- Successfully submitted reviews are stored and visible to the editor.
- Tests and lint pass for UC-08 scope.
