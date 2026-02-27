# Feature Specification: Submit Review

**Feature Branch**: `008-submit-review`  
**Created**: 2026-02-27  
**Status**: Draft  
**Input**: User description: "UC-08.md"

## Use Case Traceability *(mandatory)*

- Source use case files: `UC-08.md`
- Source acceptance test files: `UC-08-AT.md`
- Traceability notes: User stories and requirements map to UC-08 main flow and extension 5a, with acceptance coverage from TC-20 and TC-21.

## Architecture Constraints *(mandatory)*

- Implementation MUST use MVC architecture.
- UI stack MUST be vanilla HTML5, CSS3, and JavaScript (ES2020).
- Production code MUST be placed under `src/`; tests MUST be placed under `tests/`.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Submit Completed Review (Priority: P1)

As a referee, I want to submit a completed paper evaluation so the editor can use my recommendation in a decision.

**Why this priority**: UC-08's primary value is recording and delivering a finished review.

**Independent Test**: Open an assigned paper review form, complete all required fields, submit, and verify the review is saved and sent to the editor.

**Acceptance Scenarios**:

1. **Given** a referee is logged in and has an accepted assignment, **When** the referee submits a review form with all required fields completed, **Then** the system stores the review and marks it available to the editor.
2. **Given** a review is submitted successfully, **When** the submission completes, **Then** the referee receives a clear success confirmation for that paper.

---

### User Story 2 - Block Submission on Missing Required Fields (Priority: P2)

As a referee, I want immediate validation feedback when required fields are blank so I can correct the form before submission.

**Why this priority**: UC-08 extension 5a requires preventing invalid submissions and guiding correction.

**Independent Test**: Leave one required field blank, submit the form, and verify submission is blocked with a clear error message until corrected.

**Acceptance Scenarios**:

1. **Given** a referee is completing a review form, **When** at least one required field is blank at submission time, **Then** the system blocks submission and displays an "All fields are required" message.
2. **Given** submission was blocked for blank fields, **When** the referee fills all required fields and resubmits, **Then** the system accepts the review and delivers it to the editor.

### Edge Cases

- What happens when the referee submits with only whitespace in a required text comment field?
- What happens when the referee attempts to submit a review for a paper not assigned to that referee?
- What happens when the referee double-submits the same review due to repeated button clicks?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The system MUST allow an authenticated referee to open a review form for an assigned paper.
- **FR-002**: The system MUST require completion of all mandatory review fields before accepting submission.
- **FR-003**: The system MUST block submission when any mandatory field is blank or contains only whitespace.
- **FR-004**: The system MUST show a clear validation error message when submission is blocked for missing required fields.
- **FR-005**: The system MUST save a valid submitted review with referee identity, paper identity, scores, and comments.
- **FR-006**: The system MUST make each successfully submitted review available to the responsible editor.
- **FR-007**: The system MUST return an explicit success response to the referee after successful submission.
- **FR-008**: The system MUST prevent duplicate review records for repeated submissions of the same completed review event.
- **FR-009**: The system MUST reject submissions when the referee is not authorized for the target paper assignment.

### Key Entities *(include if feature involves data)*

- **PaperReviewSubmission**: Represents a referee's completed evaluation for one assigned paper.
- **ReviewFormValidationResult**: Represents validation outcome for required review fields at submission time.
- **EditorReviewInboxEvent**: Represents the delivery-ready event that exposes a submitted review to the editor workflow.

## Assumptions

- Each assignment expects a single finalized review submission from a referee.
- "Sent to editor" means the review is visible in the editor's review-management workflow immediately after save.
- The review form contains at least numeric scoring fields and one required textual comment field.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of valid review submissions are persisted and visible to the editor.
- **SC-002**: 100% of submissions with missing required fields are blocked with a validation error.
- **SC-003**: At least 95% of valid submissions complete with visible success feedback in under 5 seconds.
- **SC-004**: 0 duplicate review records are created from repeated submit attempts for the same review event.
