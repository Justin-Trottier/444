# Research: Submit Review (UC-08)

## Decision 1: Required-field validation strictness

- Decision: Treat blank and whitespace-only required fields as invalid at submission time.
- Rationale: UC-08 extension 5a requires blocking blank submissions; whitespace-only input is functionally blank.
- Alternatives considered: Permit whitespace as non-empty input; rejected because it undermines review quality requirements.

## Decision 2: Submission processing order

- Decision: Verify referee assignment authorization first, then validate fields, then persist submission and expose it to editor workflow.
- Rationale: Prevents unauthorized or invalid content from being written while preserving a deterministic success path.
- Alternatives considered: Validate form before authorization; rejected because it can leak form acceptance behavior for unauthorized assignments.

## Decision 3: Duplicate-submission handling

- Decision: Enforce idempotent submission by detecting existing finalized review for the same referee-assignment pair and returning a duplicate-submission error.
- Rationale: Prevents multiple review records from repeated submit clicks while preserving data integrity.
- Alternatives considered: Always overwrite existing submission; rejected because it obscures auditability of final review events.
