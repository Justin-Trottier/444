# Data Model: Account Registration (UC-01)

## Entity: UserAccount

- Purpose: Represents a registered CMS user identity.

### Fields

- `user_id`: string (UUID), immutable primary identifier.
- `email`: string, required, unique, normalized lowercase.
- `password_hash`: string, required, non-reversible credential representation.
- `created_at`: datetime, required, set at creation.
- `status`: enum (`active`, `disabled`), default `active`.

### Validation Rules

- `email` MUST be non-empty and match valid email format.
- `email` MUST be unique across all user accounts.
- Password input MUST satisfy security policy before hash creation.
- System MUST NOT persist plain-text password.

## Entity: RegistrationSubmission

- Purpose: Tracks one attempt to register, including validation outcomes.

### Fields

- `submission_id`: string (UUID), immutable identifier.
- `email_input`: string, required.
- `password_input_present`: boolean, required.
- `validation_errors`: array of strings, optional.
- `result_state`: enum (`received`, `rejected`, `created`), required.
- `submitted_at`: datetime, required.

### Validation Rules

- `email_input` required for every submission.
- `result_state` is `rejected` when one or more validation errors exist.
- `result_state` is `created` only when account record is successfully written.

## Relationships

- A `RegistrationSubmission` may create exactly one `UserAccount`.
- A `UserAccount` may have zero or one originating `RegistrationSubmission`
  retained for audit/troubleshooting contexts.

## State Transitions

- `RegistrationSubmission.received -> rejected`
  - Trigger: invalid email, duplicate email, weak password, or missing fields.
- `RegistrationSubmission.received -> created`
  - Trigger: all validation checks pass and account persistence succeeds.

## Derived Business Rules

- Email uniqueness is authoritative at persistence boundary.
- Failed submissions do not create partial user records.
- Successful submission must be followed by login redirect behavior.
