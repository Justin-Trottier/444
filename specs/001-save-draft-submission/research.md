# Research Notes: Save Draft Submission

## Decision 1: Draft Validation Behavior
- **Decision**: Validate all entered fields on save and block save if any entered field is invalid; preserve entered values for correction.
- **Rationale**: Aligns with spec requirements and prevents storing invalid data while minimizing user frustration.
- **Alternatives considered**: Allow save with invalid fields (rejected due to data integrity risk).

## Decision 2: Concurrency Handling
- **Decision**: Detect concurrent edits and warn; require explicit confirmation before overwrite.
- **Rationale**: Prevents silent data loss while avoiding heavy locking.
- **Alternatives considered**: Last-write-wins without warning; hard lock drafts.

## Decision 3: Draft Retention
- **Decision**: Expire drafts after 180 days of inactivity with clear expiration notice on access.
- **Rationale**: Balances storage management with user expectations for long-running submissions.
- **Alternatives considered**: Never expire; 30-day expiry.

## Decision 4: Access Control
- **Decision**: Only the submitting author can view or edit a draft.
- **Rationale**: Minimizes permission complexity and matches current scope.
- **Alternatives considered**: Co-author access; institutional access.
