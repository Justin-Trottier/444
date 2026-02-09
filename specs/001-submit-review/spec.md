# Feature Specification: Submit Review (Paper Evaluation)

**Feature Branch**: `001-submit-review`  
**Created**: 2026-02-09  
**Status**: Draft  
**Input**: User description: "UC-08.md UC-08-AT.md"

## Use Cases *(mandatory)*

- **Use Cases**: UC-08.md
- **Acceptance Tests**: UC-08-AT.md

## Assumptions

- Referees can only submit reviews for papers they have accepted and are currently assigned.
- The review form includes required quantitative ratings and required text comments.
- Editors receive a notification when a review is successfully submitted.

## Scope

- In scope: Submitting a completed review for an assigned paper with validation of required fields and invalid characters.
- In scope: Notifying the editor when a review is successfully submitted.
- Out of scope: Editing or withdrawing a submitted review.
- Out of scope: Changing review assignment or reviewer permissions.
- Out of scope: Submitting reviews after the review deadline.

## Clarifications

### Session 2026-02-09

- Q: What should count as “invalid characters” in review text fields? → A: Block markup/scripts only; allow normal punctuation.
- Q: Should resubmission be allowed after a successful submit? → A: No; once submitted, the review is final.
- Q: Should review submission be allowed after the review deadline? → A: No; block submission after the deadline.

## Dependencies

- Dependency: Existing authentication and reviewer assignment workflows are already available in the CMS.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Submit a Complete Review (Priority: P1)

A referee opens an assigned paper's review form, completes all required ratings and comments, and submits it so the editor can proceed with decision-making.

**Why this priority**: This is the primary value of the feature and the core workflow for the review phase.

**Independent Test**: Can be fully tested by completing the form for an assigned paper and confirming the review is saved and visible to the editor.

**Acceptance Scenarios**:

1. **Given** a referee is logged in and assigned to a paper, **When** they complete all required fields and submit, **Then** the review is saved and the editor is notified.
2. **Given** a referee has submitted a complete review, **When** they view the paper's review status, **Then** the submission is marked as complete.

---

### User Story 2 - Block Submission with Missing Required Fields (Priority: P2)

A referee attempts to submit a review with one or more required fields missing and receives a clear prompt to complete the form.

**Why this priority**: Prevents incomplete reviews from reaching editors and preserves decision quality.

**Independent Test**: Can be tested by leaving a required field blank and attempting to submit.

**Acceptance Scenarios**:

1. **Given** a referee leaves a required comment field blank, **When** they submit, **Then** submission is blocked and an error message explains that all fields are required.
2. **Given** the referee corrects the missing field, **When** they resubmit, **Then** the review is successfully submitted.

---

### User Story 3 - Validate Field Content (Priority: P3)

A referee enters markup or script content in a review field and is prompted to correct the input before submission.

**Why this priority**: Ensures data quality and prevents unusable reviews from being stored or sent.

**Independent Test**: Can be tested by entering invalid characters and verifying the submission is blocked with a clear message.

**Acceptance Scenarios**:

1. **Given** a referee enters markup or script content in a text field, **When** they submit, **Then** the system blocks submission and explains the validation issue.

---

### Edge Cases

- What happens when a referee tries to submit a review for a paper that is no longer assigned to them?
- How does the system handle multiple missing required fields in a single submission?
- What happens if a referee submits the form twice in quick succession?
- What happens when a referee submits text containing markup or scripts?
- What happens when a referee tries to resubmit after a successful submission?
- What happens when a referee tries to submit after the review deadline?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The system MUST allow a logged-in referee to open the review form for any currently assigned paper.
- **FR-002**: The system MUST require completion of all mandatory rating and comment fields before submission.
- **FR-003**: The system MUST validate inputs to block markup or script content while allowing normal punctuation in review fields.
- **FR-004**: The system MUST block submission when validation fails and display a clear error message indicating required corrections.
- **FR-005**: The system MUST save a successfully submitted review and associate it with the correct paper and referee.
- **FR-006**: The system MUST notify the editor when a review is successfully submitted.
- **FR-007**: Referees MUST be able to correct validation errors and resubmit the review.
- **FR-008**: The system MUST prevent resubmission after a successful submission and display a clear message that the review is final.
- **FR-009**: The system MUST block submission after the review deadline and display a clear message indicating the deadline has passed.

## Testing Commitment *(mandatory)*

- **Testing Required**: Yes
- **Required Test Types** (if Yes): Functional, integration
- **Test Scope Notes**: Cover successful submission, validation failures (blank and invalid content), resubmission after correction, and duplicate-submit protection.

## Architecture & Stack Constraints *(mandatory)*

- **Architecture**: MVC
- **Frontend Stack**: Vanilla HTML, CSS, JavaScript
- **Exceptions/Justifications**: None

### Key Entities *(include if feature involves data)*

- **Review**: A referee's evaluation for a specific paper, including ratings, comments, status, and timestamps.
- **Review Form**: The set of required questions and fields used to capture a review.
- **Paper**: The manuscript under review, linked to assigned referees and submitted reviews.
- **Referee**: The reviewer who submits evaluations for assigned papers.
- **Editor**: The recipient of submitted reviews who uses them for decisions.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: At least 95% of complete reviews are submitted successfully on the first attempt.
- **SC-002**: 100% of submissions with missing required fields are blocked and present a clear correction message.
- **SC-003**: 90% of referees can complete and submit a review within 5 minutes of opening the form.
- **SC-004**: Editors receive notification of a submitted review within 5 minutes of submission.
