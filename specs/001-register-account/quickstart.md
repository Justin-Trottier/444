# Quickstart: Account Registration (UC-01)

## Prerequisites

- Node.js installed
- Project dependencies installed
- Access to configured Supabase project for registration metadata

## Implement

1. Create MVC files under `src/controllers`, `src/services`, `src/models`, and
   `src/views` for the registration flow.
2. Implement validation rules for required fields, email format, and password
   security baseline.
3. Implement registration service behavior:
   - Reject duplicate email
   - Persist valid user account data
   - Return login redirect target on success
4. Ensure views show clear validation errors and allow correction/resubmission.

## Test First

1. Create acceptance tests from `UC-01-AT.md` in
   `tests/acceptance/uc-01-registration.test.js`:
   - TC-01 successful registration
   - TC-02 duplicate email rejection
   - TC-03 invalid email format rejection
   - TC-04 weak password rejection
2. Add integration tests in `tests/integration/registration-flow.test.js`.
3. Add validation unit tests in `tests/unit/validation.test.js`.

## Validate

Run:

```bash
npm test && npm run lint
```

Expected result:

- All tests pass.
- Lint passes.
- Registration success redirects to login and failure cases present expected
  messages.
