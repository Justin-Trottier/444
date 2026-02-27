# Research: Accept Review Assignment (UC-07)

## Decision 1: Overflow handling behavior

- Decision: Preserve acceptance and assignment when reviewer count exceeds 3, then create an editor alert.
- Rationale: UC-07 extension 3a expects alerting behavior after acceptance, not rejection or rollback.
- Alternatives considered: Reject fourth acceptance; rejected because UC-07 scenario explicitly shows assignment retained with alert to editor.

## Decision 2: Acceptance transaction order

- Decision: Validate invitation state, persist acceptance link, then compute reviewer count and evaluate overflow.
- Rationale: Guarantees accepted invitation state and reviewer linkage are authoritative before policy alerting.
- Alternatives considered: Compute count before persistence; rejected because it can miss race-adjacent post-write truth of accepted assignments.

## Decision 3: Editor alert payload design

- Decision: Include paper ID, paper title, accepted reviewer count, and acceptance event timestamp in alert payload.
- Rationale: Gives editor enough information to triage reviewer over-assignment without extra lookup.
- Alternatives considered: Send only a generic warning message; rejected because it increases manual investigation effort.
