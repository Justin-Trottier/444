# Quickstart: User Login (UC-02)

## Prerequisites

- Node/npm environment for project commands.
- Existing UC-01 registration data path available for user records.

## Implement

1. Create/confirm MVC files for login flow:
   - `src/views/login.html`, `src/views/login.css`
   - `src/controllers/login-controller.js`
   - `src/services/auth-service.js`
   - `src/models/user-model.js` (login query methods)
   - `src/lib/validation.js` (login validators)
2. Implement `POST /api/login` per
   `specs/002-login-user/contracts/login-api.yaml`.
3. Ensure failed login returns shared invalid-credentials message.
4. Redirect successful login to role-specific home path.

## Test

1. Author tests from `UC-02-AT.md`:
   - TC-05 successful login
   - TC-06 invalid password
   - TC-07 unregistered username
2. Run quality gate:

```bash
npm test && npm run lint
```

## Expected Outcomes

- Valid credentials authenticate and redirect to home page.
- Invalid password and unknown username are denied with clear error message.
- Tests and lint pass for UC-02 scope.
