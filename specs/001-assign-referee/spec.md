# Feature Specification: Assign Referee

**Feature Branch**: `001-assign-referee`  
**Created**: 2026-02-09  
**Status**: Draft  
**Input**: User description: "UC-06.md and UC-06-AT.md"

## Use Cases *(mandatory)*

- **Use Cases**: UC-06.md
- **Acceptance Tests**: UC-06-AT.md

## Clarifications

### Session 2026-02-09

- Q: Should editors be able to invite any email, or only existing referee accounts? → A: Allow invitations to any email; create a new referee record if not found.
- Q: Should a paper allow multiple referees? → A: Allow multiple referees per paper (each assignment independent).
- Q: Should duplicate assignments to the same referee for the same paper be allowed? → A: Block duplicate assignments to the same referee for the same paper.
- Q: What should happen if sending the invitation fails? → A: Record the assignment but mark invitation as failed and notify the editor.
- Q: What counts as an active assignment? → A: Pending + in-progress only.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Assign Referee by Email (Priority: P1)

An editor assigns a referee to a submitted paper by entering the referee's email address and receives confirmation that the invitation was sent.

**Why this priority**: Assigning referees is the core step to start the review process.

**Independent Test**: Can be fully tested by assigning a referee with fewer than 5 active assignments and verifying a confirmation is shown.

**Acceptance Scenarios**:

1. **Given** an editor is logged in and a paper is in the submission pool, **When** the editor enters a referee email with fewer than 5 active assignments, **Then** the system sends an invitation and confirms the assignment.
2. **Given** an editor is logged in and selects a paper in the submission pool, **When** the editor submits the referee email, **Then** the system records the assignment and shows a success message.

---

### User Story 2 - Prevent Overloaded Referee Assignment (Priority: P2)

An editor is blocked from assigning a referee who already has the maximum allowed number of active review assignments and is informed why.

**Why this priority**: Protects reviewer workload limits and ensures policy compliance.

**Independent Test**: Can be fully tested by attempting to assign a referee with 5 active assignments and verifying the block message.

**Acceptance Scenarios**:

1. **Given** an editor is logged in and a referee already has 5 active assignments, **When** the editor attempts to assign that referee, **Then** the system blocks the assignment and displays a clear limit violation message.

### Edge Cases

- What happens when the referee email is not in a valid email format?
- What happens when the selected paper is no longer in the submission pool at the time of assignment?
- How does the system handle an assignment attempt for a referee exactly at the limit of 5 active assignments?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The system MUST allow an editor to request referee assignment for a paper that is in the submission pool.
- **FR-002**: The system MUST prompt the editor to provide a referee email address when initiating assignment.
- **FR-003**: The system MUST count the referee's active assignments before completing an assignment.
- **FR-004**: The system MUST block assignment when the referee has 5 active assignments and inform the editor of the limit.
- **FR-005**: The system MUST send a referee invitation containing the paper information when assignment succeeds.
- **FR-006**: The system MUST record each successful assignment with the paper, referee email, and assignment status.
- **FR-007**: The system MUST allow the editor to cancel the assignment attempt after a limit violation is shown.
- **FR-008**: The system MUST allow invitations to any email address and create a referee record when no existing referee matches that email.
- **FR-009**: The system MUST allow multiple referees to be assigned to the same paper, with each assignment tracked independently.
- **FR-010**: The system MUST prevent assigning the same referee to the same paper more than once.
- **FR-011**: The system MUST record assignment attempts even if invitation delivery fails, mark the invitation as failed, and notify the editor.

## Testing Commitment *(mandatory)*

- **Testing Required**: Yes
- **Required Test Types** (if Yes): Functional, integration, boundary condition
- **Test Scope Notes**: Primary assignment flow, limit enforcement at 5 active assignments, and user-facing messages.

## Architecture & Stack Constraints *(mandatory)*

- **Architecture**: MVC
- **Frontend Stack**: Vanilla HTML, CSS, JavaScript
- **Exceptions/Justifications**: None

### Key Entities *(include if feature involves data)*

- **Paper**: Submitted manuscript with title, identifier, and status (submission pool or not).
- **Referee**: Reviewer identified by email address with a current count of active assignments; may be created upon first invitation.
- **Review Assignment**: Link between a paper and a referee, including status (pending, accepted, completed).
- **Invitation**: Record of the invitation sent to a referee, including timestamp and delivery outcome.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Editors can complete a successful referee assignment in under 2 minutes on average.
- **SC-002**: 100% of assignment attempts for referees at the 5-assignment limit are blocked with a clear message.
- **SC-003**: At least 95% of successful assignments result in referees receiving invitations within 5 minutes.
- **SC-004**: At least 90% of editors report the assignment process as clear and easy to complete.

## Assumptions

- The maximum active assignment limit is exactly 5, as defined in UC-06.
- A referee is uniquely identified by email address.
- “Active assignments” include pending and in-progress reviews.
- Completed or declined reviews are not counted as active assignments.

## Dependencies

- Access to current referee assignment counts at the time of assignment.
- An email delivery mechanism capable of sending referee invitations.

## Out of Scope

- Bulk or automated referee assignment.
- Assignment methods that do not use referee email addresses.
- Changes to the maximum assignment limit of 5.
