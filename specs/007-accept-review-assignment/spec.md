# Feature Specification: Accept Review Assignment

**Feature Branch**: `007-accept-review-assignment`  
**Created**: 2026-02-27  
**Status**: Draft  
**Input**: User description: "UC-07.md"

## Use Case Traceability *(mandatory)*

- Source use case files: `UC-07.md`
- Source acceptance test files: `UC-07-AT.md`
- Traceability notes: User stories and requirements map to UC-07 main flow and extension 3a, with acceptance coverage from TC-18 and TC-19.

## Architecture Constraints *(mandatory)*

- Implementation MUST use MVC architecture.
- UI stack MUST be vanilla HTML5, CSS3, and JavaScript (ES2020).
- Production code MUST be placed under `src/`; tests MUST be placed under `tests/`.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Accept Assigned Review (Priority: P1)

As a referee, I want to accept a review invitation so the assigned paper appears in my review workload.

**Why this priority**: This is the core UC-07 value path and enables reviewers to start their review work.

**Independent Test**: Open a valid pending invitation for a paper with fewer than 3 accepted reviewers, click accept, and verify the paper appears in the referee's review list.

**Acceptance Scenarios**:

1. **Given** a referee has a pending invitation for a paper with accepted reviewer count of 0 to 2, **When** the referee accepts the invitation, **Then** the system links the paper to the referee account and marks the invitation as accepted.
2. **Given** an invitation is accepted successfully, **When** the acceptance flow completes, **Then** the referee can view the paper in "My Reviews" without any policy alert.

---

### User Story 2 - Notify Editor When Reviewer Limit Is Exceeded (Priority: P2)

As an editor, I want an automatic alert when accepted reviewers exceed three so I can resolve policy violations quickly.

**Why this priority**: UC-07 extension 3a requires alerting the editor when reviewer assignments exceed the three-reviewer rule.

**Independent Test**: Accept a valid invitation when a paper already has 3 accepted reviewers and verify acceptance still succeeds while an editor alert is generated.

**Acceptance Scenarios**:

1. **Given** a referee has a pending invitation for a paper that already has 3 accepted reviewers, **When** the referee accepts the invitation, **Then** the system assigns the paper to that referee and detects reviewer count greater than 3.
2. **Given** reviewer count exceeds 3 after acceptance, **When** the acceptance transaction completes, **Then** the system sends an alert notification to the responsible editor with paper identification and violation details.

### Edge Cases

- What happens when the referee clicks accept for an invitation that is already accepted or expired?
- What happens when the paper is no longer eligible for review assignment (for example withdrawn) at acceptance time?
- What happens when assignment succeeds but editor alert delivery fails?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The system MUST allow a referee to accept a pending review invitation.
- **FR-002**: The system MUST validate invitation authenticity and pending state before processing acceptance.
- **FR-003**: The system MUST link the paper to the referee account when acceptance succeeds.
- **FR-004**: The system MUST mark the invitation as accepted and store acceptance timestamp.
- **FR-005**: The system MUST recompute accepted reviewer count for the paper immediately after acceptance.
- **FR-006**: The system MUST complete paper assignment even when accepted reviewer count becomes greater than 3.
- **FR-007**: The system MUST create an editor-facing violation alert when accepted reviewer count is greater than 3.
- **FR-008**: The system MUST include paper identity, current accepted reviewer count, and acceptance event details in the alert payload.
- **FR-009**: The system MUST show the referee a clear acceptance outcome, including whether an over-limit alert was triggered.
- **FR-010**: The system MUST prevent duplicate assignment links when repeated accept attempts occur for the same invitation.

### Key Entities *(include if feature involves data)*

- **ReviewInvitationAcceptance**: Represents acceptance of a specific invitation by a referee for a paper, including status and timestamp.
- **PaperReviewerCountSnapshot**: Represents accepted reviewer count evaluated immediately after an acceptance event.
- **ReviewerLimitAlert**: Represents an editor notification record triggered when accepted reviewer count exceeds 3.

## Assumptions

- A referee acceptance remains valid and assignment is preserved even when it causes count to exceed 3; the system response is alerting rather than rollback.
- Each invitation can transition to accepted state only once.
- The editor to notify is the paper's assigned handling editor.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of valid acceptance attempts add the paper to the referee account and mark invitation accepted.
- **SC-002**: 100% of acceptances that push reviewer count above 3 generate an editor alert with paper ID and count details.
- **SC-003**: At least 95% of acceptance operations complete with visible referee feedback in under 5 seconds.
- **SC-004**: 0 duplicate assignment records are created for repeated acceptance attempts on the same invitation.
