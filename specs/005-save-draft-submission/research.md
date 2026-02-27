# Research: Save Draft Submission (UC-05)

## Decision 1: Partial-save validity policy

- Decision: Allow draft saves with incomplete data, but require every entered
  field to pass validation.
- Rationale: UC-05 scenario explicitly supports incomplete progress while still
  blocking invalid values.
- Alternatives considered: Require full submission completeness before saving;
  rejected because it defeats draft-save purpose.

## Decision 2: Draft persistence strategy

- Decision: Use upsert semantics for one active draft record per author and
  submission context.
- Rationale: Authors frequently save multiple times during editing; upsert keeps
  a single authoritative draft snapshot.
- Alternatives considered: New record on every save; rejected due to duplicate
  draft sprawl and unclear restore behavior.

## Decision 3: Validation feedback granularity

- Decision: Return explicit field-level messages (e.g., invalid email format)
  and keep current form values for correction.
- Rationale: UC-05 extension 3a requires violation feedback and efficient retry.
- Alternatives considered: Generic save failure message; rejected because it
  provides poor corrective guidance.
