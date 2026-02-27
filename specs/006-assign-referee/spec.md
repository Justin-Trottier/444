# Feature Specification: Assign Referee

**Feature Branch**: `006-assign-referee`  
**Created**: 2026-02-27  
**Status**: Draft  
**Input**: User description: "UC-06.md"

## Use Case Traceability *(mandatory)*

- Source use case files: `UC-06.md`
- Source acceptance test files: `UC-06-AT.md`
- Traceability notes: User stories and requirements map to UC-06 main flow and extension 4a, with acceptance coverage from TC-16 and TC-17.

## Architecture Constraints *(mandatory)*

- Implementation MUST use MVC architecture.
- UI stack MUST be vanilla HTML5, CSS3, and JavaScript (ES2020).
- Production code MUST be placed under `src/`; tests MUST be placed under `tests/`.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Assign Eligible Referee (Priority: P1)

As an editor, I want to assign a referee by email for a submitted paper so the review process can start quickly.

**Why this priority**: This is UC-06 main value path and is required to progress submissions into review.

**Independent Test**: Select a paper, enter referee email with current assignment count below limit, and verify invitation dispatch with success confirmation.

**Acceptance Scenarios**:

1. **Given** an editor is logged in and a paper is in the submission pool, **When** the editor enters an existing referee email with fewer than 5 active assignments and confirms assignment, **Then** the system records the assignment and sends an invitation email.
2. **Given** a successful assignment, **When** the operation completes, **Then** the editor sees confirmation that the referee invitation was sent.

---

### User Story 2 - Enforce Referee Workload Limit (Priority: P2)

As an editor, I want assignment to be blocked when a referee already has the maximum workload so assignment rules stay fair.

**Why this priority**: UC-06 extension 4a requires blocking overloaded referees and informing the editor.

**Independent Test**: Select a paper, enter referee email where assignment count is 5 or more, and verify assignment is rejected with a clear workload-limit message.

**Acceptance Scenarios**:

1. **Given** an editor selects a paper, **When** the editor enters a referee email whose active assignment count is 5, **Then** the system blocks assignment and shows workload-limit violation.
2. **Given** a blocked assignment due to workload, **When** the editor enters a different eligible referee email and confirms, **Then** the system completes assignment successfully.

### Edge Cases

- What happens when the entered referee email does not match any reviewer profile?
- What happens when the same referee is already assigned to the selected paper?
- What happens when invitation email delivery fails after assignment validation succeeds?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The system MUST allow an authenticated editor to initiate referee assignment for a specific submitted paper.
- **FR-002**: The system MUST prompt for and accept a referee email address.
- **FR-003**: The system MUST validate that the entered email belongs to a known referee account.
- **FR-004**: The system MUST compute the referee's current active assignment count before confirming assignment.
- **FR-005**: The system MUST block assignment when the referee has 5 or more active assignments.
- **FR-006**: The system MUST show a clear violation message when assignment is blocked by workload limit.
- **FR-007**: The system MUST persist assignment metadata when the referee is eligible.
- **FR-008**: The system MUST send an invitation email containing paper information after successful assignment.
- **FR-009**: The system MUST return success confirmation to the editor when invitation dispatch is requested.
- **FR-010**: The system MUST allow retry with a different referee after workload-limit rejection.

### Key Entities *(include if feature involves data)*

- **RefereeAssignment**: Represents the mapping of a paper to a referee and its assignment status.
- **RefereeWorkloadSnapshot**: Represents the referee's active assignment count used for policy evaluation.
- **RefereeInvitation**: Represents the outgoing review invitation payload and delivery status.

## Assumptions

- "Maximum 5 papers" is interpreted as a hard cap, so counts `>= 5` are rejected.
- Active assignments include pending and accepted review assignments that are not closed.
- Invitation dispatch is attempted immediately after successful assignment persistence.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of assignment attempts where referee active count is 5 or more are blocked with workload-limit feedback.
- **SC-002**: At least 95% of eligible referee assignment attempts complete with success confirmation in under 10 seconds.
- **SC-003**: 100% of successful assignments trigger an invitation dispatch request with paper information.
- **SC-004**: At least 90% of editors can recover from a blocked assignment by successfully assigning a different eligible referee in the same session.
