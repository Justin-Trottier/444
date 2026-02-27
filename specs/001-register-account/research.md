# Research: Account Registration (UC-01)

## Decision 1: Registration validation strategy

- Decision: Validate email format, required fields, and password strength before
  attempting account creation; return actionable errors without page reset.
- Rationale: UC-01 requires clear invalid-field messaging and resubmission.
  Early validation reduces failed write attempts and improves recovery.
- Alternatives considered:
  - Server-only validation after submit: rejected because feedback is slower and
    less usable for repeated correction.
  - Minimal validation (required fields only): rejected because it does not
    satisfy UC-01-AT invalid format and weak password tests.

## Decision 2: Password security baseline for UC-01

- Decision: Enforce minimum 8 characters with at least one letter and one
  number; reject known weak patterns like all-numeric short passwords.
- Rationale: UC-01-AT includes weak password rejection but does not define a
  complete policy. This baseline is clear, testable, and aligned with common
  registration expectations.
- Alternatives considered:
  - Minimum 12 + symbol + uppercase policy: rejected for now as overly strict
    for initial UC scope and may reduce completion rate.
  - No policy beyond non-empty: rejected because it fails acceptance objective.

## Decision 3: Duplicate email conflict handling

- Decision: Enforce unique email at persistence boundary and map conflicts to
  explicit user message: "Email already registered".
- Rationale: Guarantees correctness under concurrency and directly satisfies
  UC-01-AT duplicate-email behavior.
- Alternatives considered:
  - Pre-check only in UI before submit: rejected because race conditions remain.
  - Generic failure message for all errors: rejected because it hurts recovery.

## Decision 4: Registration success navigation behavior

- Decision: After successful registration, redirect user to login screen and
  display non-sensitive success confirmation.
- Rationale: Matches UC-01 success end condition and supports immediate next
  user action.
- Alternatives considered:
  - Auto-login after registration: rejected because not specified in UC-01 and
    expands scope.
  - Stay on registration page with modal: rejected because it conflicts with the
    required redirect behavior.
