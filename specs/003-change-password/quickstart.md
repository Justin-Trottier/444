# Quickstart: Change Password (UC-03)

## Prerequisites

- Node/npm environment for project commands.
- Existing authenticated-session flow from login features.

## Implement

1. Create/confirm MVC files for password-change flow:
   - `src/views/change-password.html`, `src/views/change-password.css`
   - `src/controllers/password-controller.js`
   - `src/services/password-service.js`
   - `src/models/user-model.js` (password update methods)
   - `src/lib/validation.js` (password policy validators)
2. Implement `POST /api/account/change-password` per
   `specs/003-change-password/contracts/change-password-api.yaml`.
3. Ensure weak passwords are rejected before persistence update.
4. Show clear success and policy-violation messages on the view.

## Test

1. Author tests from `UC-03-AT.md`:
   - TC-08 successful password change
   - TC-09 weak password rejection
2. Run quality gate:

```bash
npm test && npm run lint
```

## Expected Outcomes

- Valid password submissions update persisted credentials and show success.
- Weak password submissions are rejected and existing password remains unchanged.
- Tests and lint pass for UC-03 scope.
