# Research: Assign Referee (UC-06)

## Decision 1: Workload-limit interpretation

- Decision: Treat 5 assignments as the maximum allowed, so assignment is rejected when active count is `>= 5`.
- Rationale: UC-06 constraint says reviewers should not have more than five papers; TC-17 explicitly expects blocking at count 5.
- Alternatives considered: Reject only when count is greater than 5; rejected because it conflicts with acceptance test TC-17.

## Decision 2: Eligibility evaluation order

- Decision: Validate referee identity and workload before creating assignment records.
- Rationale: Prevents partial writes and avoids invitation side effects for invalid assignments.
- Alternatives considered: Create assignment first then rollback on workload failure; rejected due to unnecessary complexity and inconsistency risk.

## Decision 3: Invitation dispatch timing

- Decision: Trigger invitation dispatch immediately after successful assignment persistence and report dispatch request outcome.
- Rationale: Matches UC-06 success condition requiring invitation sent on successful assignment.
- Alternatives considered: Batch invitation sending later; rejected because it delays review setup feedback for editors.
