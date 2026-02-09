# Feature Specification: Make Decision

**Feature Branch**: `001-make-decision`  
**Created**: 2026-02-09  
**Status**: Draft  
**Input**: User description: "UC-09.md and UC-09-AT.md"

## Use Cases *(mandatory)*

- **Use Cases**: UC-09.md
- **Acceptance Tests**: UC-09-AT.md

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Record Final Decision (Priority: P1)

An editor reviews the completed reviews for a paper and records a final decision so the author is informed and the paper status is finalized.

**Why this priority**: This is the core business outcome of the review process and unblocks author communication and program decisions.

**Independent Test**: Can be fully tested by submitting three reviews for a paper, having the editor choose a decision, and verifying the decision is saved and communicated to the author.

**Acceptance Scenarios**:

1. **Given** a paper has three completed reviews, **When** the editor selects “Accept” and confirms, **Then** the decision is saved, the paper status becomes “Accepted,” and the author is notified.
2. **Given** a paper has three completed reviews, **When** the editor selects “Reject” and confirms, **Then** the decision is saved, the paper status becomes “Rejected,” and the author is notified.

---

### User Story 2 - Block Decisions Until Reviews Complete (Priority: P2)

An editor is prevented from making a final decision if the required reviews are not complete.

**Why this priority**: Prevents premature or invalid decisions, protecting fairness and process integrity.

**Independent Test**: Can be fully tested by attempting to make a decision with fewer than three completed reviews and confirming the action is blocked.

**Acceptance Scenarios**:

1. **Given** a paper has fewer than three completed reviews, **When** the editor views the paper, **Then** the system does not allow submitting a final decision.

---

### Edge Cases

- What happens when an editor attempts to change a decision that was already finalized?
- How does the system handle notifying the author if the decision notification cannot be delivered?
- What happens when the review count changes after a decision attempt (e.g., a review is withdrawn or marked incomplete)?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST allow an editor to record a final decision only when a paper has exactly three completed reviews.
- **FR-002**: System MUST support the final decision options “Accept” and “Reject.”
- **FR-003**: System MUST persist the final decision and the resulting paper status change.
- **FR-004**: System MUST notify the author of the final decision after it is recorded.
- **FR-005**: System MUST prevent submitting a final decision when fewer than three reviews are completed.
- **FR-006**: System MUST prevent multiple final decisions for the same paper without an explicit reversal or override process.

## Assumptions

- A paper requires exactly three completed reviews before any final decision can be recorded.
- The editor making the decision is already authorized to act on the paper.
- Authors expect a single, definitive decision notification per paper.

## Dependencies

- Review completion status is available and accurate for each paper.
- Author contact information is available to deliver decision notifications.

## Testing Commitment *(mandatory)*

- **Testing Required**: Yes
- **Required Test Types** (if Yes): Functional user flow tests, negative/permission tests, notification delivery checks
- **Test Scope Notes**: Cover accept/reject paths, blocked decision with incomplete reviews, and author notification for each decision.

## Architecture & Stack Constraints *(mandatory)*

- **Architecture**: MVC
- **Frontend Stack**: Vanilla HTML, CSS, JavaScript
- **Exceptions/Justifications**: None

### Key Entities *(include if feature involves data)*

- **Paper**: The submission under review, including its current review count and decision status.
- **Review**: A reviewer’s completed evaluation that contributes to eligibility for decision.
- **Decision**: The editor’s final outcome for a paper (Accept/Reject) with a recorded timestamp.
- **Author Notification**: The message delivered to the author communicating the decision.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Editors can record a final decision in under 2 minutes once three reviews are complete.
- **SC-002**: 0% of papers with fewer than three completed reviews allow a final decision to be submitted.
- **SC-003**: 95% of authors receive the decision notice within 5 minutes of the decision being recorded.
- **SC-004**: 99% of recorded decisions are visible to authors and editors immediately after submission.
