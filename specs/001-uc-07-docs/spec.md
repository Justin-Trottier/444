# Feature Specification: Accept Review Assignment

**Feature Branch**: `001-uc-07-docs`  
**Created**: 2026-02-09  
**Status**: Draft  
**Input**: User description: "uc-07.md and UC-07-AT.md"

## Use Cases *(mandatory)*

- **Use Cases**: UC-07.md
- **Acceptance Tests**: UC-07-AT.md

## Clarifications

### Session 2026-02-09

- Q: How should the editor be notified when the reviewer limit is exceeded? → A: Both in-app and email
- Q: Can a referee accept via an email link without logging in? → A: Tokenized link allowed, but login required to complete
- Q: What happens if accepting would exceed three reviewers? → A: Block the acceptance; notify editor
- Q: How long are invitation links valid? → A: 14 days
- Q: What should editor notifications include? → A: Paper title and current reviewer count

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Accept Review Invitation (Priority: P1)

As a referee, I can accept an invitation to review a paper so the paper is assigned to my account and I can begin my review.

**Why this priority**: Accepting the assignment is the core action that enables the review process.

**Independent Test**: Can be fully tested by having a referee use a valid invitation link, complete login, and verifying the paper appears in their account.

**Acceptance Scenarios**:

1. **Given** a referee has a valid invitation and the paper has fewer than 3 accepted reviewers, **When** the referee uses the invitation link and completes login to accept, **Then** the paper is linked to the referee's account and the reviewer count remains at or below 3.
2. **Given** a referee has already accepted the invitation, **When** they attempt to accept it again, **Then** the system does not create a duplicate assignment and clearly indicates the invitation is already accepted.

---

### User Story 2 - Exceeding Reviewer Limit Triggers Alert (Priority: P2)

As an editor, I am notified in-app and by email if a referee acceptance attempt would exceed three assigned reviewers so I can resolve the over-assignment.

**Why this priority**: The system must enforce the three-reviewer constraint and alert the editor when it is violated.

**Independent Test**: Can be fully tested by accepting an invitation when a paper already has three accepted reviewers and verifying the editor is notified.

**Acceptance Scenarios**:

1. **Given** a referee has a valid invitation and the paper already has 3 accepted reviewers, **When** the referee attempts to accept the invitation, **Then** the system blocks the acceptance, does not assign the paper to the referee, and notifies the editor that the limit was exceeded.

---

### Edge Cases

- What happens when an invitation link is expired or invalid?
- How does the system handle acceptance when the paper or invitation is withdrawn?
- What happens when a referee is already assigned to the paper by another process?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST allow a referee to accept a valid review invitation after completing login initiated from a valid invitation link.
- **FR-002**: System MUST link the accepted paper to the referee's account upon acceptance.
- **FR-003**: System MUST update the total count of accepted reviewers for the paper after acceptance.
- **FR-004**: System MUST notify the editor via in-app notification and email when an acceptance attempt would exceed three reviewers, and the notification MUST include the paper title and current reviewer count.
- **FR-007**: System MUST block acceptance when the paper already has three accepted reviewers.
- **FR-005**: System MUST prevent duplicate reviewer assignments when the same invitation is accepted more than once.
- **FR-006**: System MUST present a clear message when an invitation is invalid, expired, or withdrawn.
- **FR-008**: System MUST treat invitation links as valid for 14 days from issuance.

## Assumptions

- Acceptance is blocked if it would result in more than three assigned reviewers, and the editor is notified of the blocked attempt.
- Referees can initiate acceptance from an invitation link but must complete login before the acceptance is finalized.

## Testing Commitment *(mandatory)*

- **Testing Required**: Yes
- **Required Test Types** (if Yes): Functional, end-to-end
- **Test Scope Notes**: Primary acceptance flow, limit-exceeded alert, duplicate acceptance prevention, invalid/expired invitation handling.

## Architecture & Stack Constraints *(mandatory)*

- **Architecture**: MVC
- **Frontend Stack**: Vanilla HTML, CSS, JavaScript
- **Exceptions/Justifications**: None

### Key Entities *(include if feature involves data)*

- **Paper**: A submitted manuscript requiring reviewer assignments; tracked by reviewer count.
- **Referee**: A reviewer who can accept an invitation and be assigned to a paper.
- **Editor**: Receives notifications when reviewer limits are exceeded.
- **Review Invitation**: The invitation sent to a referee to accept a review assignment.
- **Review Assignment**: The relationship linking a referee to a paper after acceptance.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of valid invitation acceptances result in the paper appearing in the referee's account within 1 minute.
- **SC-002**: When an acceptance causes the reviewer count to exceed three, the editor is notified within 5 minutes in 100% of cases.
- **SC-003**: Duplicate acceptance attempts do not create additional assignments in 100% of tested cases.
- **SC-004**: At least 95% of referees can complete invitation acceptance without assistance in usability testing.
