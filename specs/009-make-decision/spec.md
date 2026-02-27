# Feature Specification: Make Decision

**Feature Branch**: `009-make-decision`  
**Created**: 2026-02-27  
**Status**: Draft  
**Input**: User description: "UC-09.md"

## Use Case Traceability *(mandatory)*

- Source use case files: `UC-09.md`
- Source acceptance test files: `UC-09-AT.md`
- Traceability notes: User stories and requirements map to UC-09 main acceptance/rejection flow and precondition blocking behavior, with acceptance coverage from TC-22 and TC-23.

## Architecture Constraints *(mandatory)*

- Implementation MUST use MVC architecture.
- UI stack MUST be vanilla HTML5, CSS3, and JavaScript (ES2020).
- Production code MUST be placed under `src/`; tests MUST be placed under `tests/`.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Record Final Editorial Decision (Priority: P1)

As an editor, I want to submit a final Accept or Reject decision for a fully reviewed paper so the paper outcome is finalized and sent to the author.

**Why this priority**: UC-09's primary value is finalizing publication outcome once all required reviews are complete.

**Independent Test**: Open a paper with three completed reviews, submit Accept or Reject, and verify decision persistence plus author notification.

**Acceptance Scenarios**:

1. **Given** a paper has exactly three completed reviews, **When** the editor selects Accept and confirms, **Then** the system saves the final decision and notifies the author of acceptance.
2. **Given** a paper has exactly three completed reviews, **When** the editor selects Reject and confirms, **Then** the system saves the final decision and notifies the author of rejection.

---

### User Story 2 - Prevent Decision Before Reviews Complete (Priority: P2)

As an editor, I want decision actions blocked until all three reviews are complete so no premature final outcome is submitted.

**Why this priority**: UC-09 failed end condition requires strict prevention when fewer than three reviews are submitted.

**Independent Test**: Open a paper with one or two completed reviews and verify that the decision action is disabled or blocked with clear guidance.

**Acceptance Scenarios**:

1. **Given** a paper has fewer than three completed reviews, **When** the editor views paper details, **Then** the Make Decision action is disabled or hidden.
2. **Given** a paper has fewer than three completed reviews, **When** the editor attempts direct decision submission, **Then** the system rejects the submission and states that all three reviews are required.

### Edge Cases

- What happens when the editor double-submits the same decision due to repeated confirm clicks?
- What happens when all three reviews are present but one is later withdrawn during decision submission?
- What happens when notification delivery fails after decision persistence succeeds?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The system MUST allow an authenticated editor to open decision controls for a specific paper.
- **FR-002**: The system MUST verify review-completion count for the target paper before accepting any final decision.
- **FR-003**: The system MUST allow only two final decisions: Accept or Reject.
- **FR-004**: The system MUST save a valid final decision with editor identity, paper identity, selected outcome, and decision timestamp.
- **FR-005**: The system MUST notify the author after a final decision is saved.
- **FR-006**: The system MUST block decision submission when fewer than three reviews are complete.
- **FR-007**: The system MUST provide a clear blocked-decision message when submission is denied due to incomplete reviews.
- **FR-008**: The system MUST prevent duplicate final-decision records for repeated submission of the same decision event.
- **FR-009**: The system MUST reject decision submission for papers outside the editor's authorization scope.
- **FR-010**: The system MUST expose final decision status for the paper after successful submission.

### Key Entities *(include if feature involves data)*

- **EditorialDecision**: Represents the editor's final Accept or Reject outcome for one paper.
- **ReviewCompletionStatus**: Represents the per-paper count and readiness state of submitted referee reviews.
- **AuthorDecisionNotification**: Represents the outbound acceptance/rejection message sent to the paper's author.

## Assumptions

- Each paper requires exactly three referee reviews before final editor decision is allowed.
- Each paper receives one finalized editorial decision in this workflow.
- Author notification is triggered immediately after successful decision persistence.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of decisions submitted for papers with three completed reviews are persisted and visible in paper status.
- **SC-002**: 100% of decision attempts for papers with fewer than three completed reviews are blocked.
- **SC-003**: At least 95% of valid final decisions complete with author notification in under 5 seconds.
- **SC-004**: 0 duplicate decision records are created from repeated confirm attempts for the same paper decision event.
