# Research: Submit Manuscript (UC-04)

## Decision 1: Accepted source formats and validation approach

- Decision: Accept manuscript files as PDF, Word, or Latex via extension + MIME
  validation before persistence.
- Rationale: UC-04 requires specific source formats and format validation must
  be deterministic at submission time.
- Alternatives considered: Extension-only validation; rejected because MIME
  mismatch can bypass client-side assumptions.

## Decision 2: File size enforcement boundary

- Decision: Enforce 7MB maximum file size in shared validation/service layer
  prior to storage and metadata writes.
- Rationale: Prevents oversized uploads from reaching persistence boundaries and
  satisfies UC-04 extension requirements.
- Alternatives considered: Enforce in view only; rejected because server-side
  enforcement is mandatory.

## Decision 3: Validation error experience

- Decision: Return field/file-specific errors and keep user on the submission
  page for correction and resubmission.
- Rationale: Matches UC-04 extension 6a while minimizing resubmission friction.
- Alternatives considered: Generic submission failure message; rejected due to
  poor corrective guidance.
