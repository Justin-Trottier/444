# Research: Edit Schedule

## Decision 1: Conflict Validation Timing

- Decision: Validate room/time collisions before persisting final schedule edits.
- Rationale: UC-11 requires failed saves when changes are invalid, and editors need immediate correction feedback.
- Alternatives considered: Persist first then rollback on conflict (rejected due to risk of temporary inconsistent final schedule state).

## Decision 2: Finalization and Publication Order

- Decision: Persist final schedule version first, then publish the same version to the CMS webpage.
- Rationale: Guarantees that published content always maps to a stored, auditable final version.
- Alternatives considered: Publish directly from in-memory edits (rejected because publication could drift from persisted state).

## Decision 3: Notification Dispatch Robustness

- Decision: Dispatch audience notifications after publication and store per-recipient outcomes with idempotency checks.
- Rationale: Supports reliable retry for failures without duplicate sends and aligns with UC-11 audience-notification requirement.
- Alternatives considered: Fire-and-forget notifications without tracking (rejected due to poor auditability and retry safety).
