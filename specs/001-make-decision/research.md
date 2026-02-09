# Research Summary: Make Decision

## Decision: Final decision is immutable in this feature
**Rationale**: The spec requires preventing multiple final decisions without an explicit reversal or override process, and no reversal flow is defined for this feature.
**Alternatives considered**: Allow a change within a short time window; allow override by admin role. Both add scope and policy decisions not required here.

## Decision: Eligibility is exactly three completed reviews
**Rationale**: The use case and requirements explicitly state a paper must have exactly three completed reviews before the editor can decide.
**Alternatives considered**: Allow “at least three” or configurable counts. These would require broader policy configuration beyond this feature.

## Decision: Notification failures are tracked and surfaced
**Rationale**: The spec includes an edge case for failed notification delivery and success criteria include timely author notifications.
**Alternatives considered**: Silent failure or retry only. Tracking status enables visibility and follow-up without committing to a specific delivery mechanism.

## Decision: Only Accept and Reject outcomes are supported
**Rationale**: The requirements list only “Accept” and “Reject,” and user scenarios focus on those outcomes.
**Alternatives considered**: Add “Revise” or “Borderline.” These outcomes are not part of the current use case.
