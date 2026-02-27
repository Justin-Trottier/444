# Research: Change Password (UC-03)

## Decision 1: Password policy baseline

- Decision: Require at least 8 characters including one letter, one number,
  and one special character for new passwords.
- Rationale: Satisfies UC-03 security standard requirement while remaining
  practical for end users.
- Alternatives considered: Length-only policy; rejected for insufficient
  strength guarantees.

## Decision 2: Validation and persistence boundary

- Decision: Validate new password before any model/repository update call.
- Rationale: Prevents invalid password persistence and keeps business rule
  ownership in service/validation layers.
- Alternatives considered: Validate only in the view; rejected because server
  side enforcement is mandatory.

## Decision 3: Failure feedback strategy

- Decision: Return a clear policy-violation message and keep the user on
  change-password view for immediate retry.
- Rationale: Meets UC-03 extension requirement and improves completion rate.
- Alternatives considered: Generic failure message without guidance; rejected
  for poor usability.
