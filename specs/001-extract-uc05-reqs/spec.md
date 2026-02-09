# Feature Specification: Save Draft Submission

**Feature Branch**: `001-extract-uc05-reqs`  
**Created**: 2026-02-09  
**Status**: Draft  
**Input**: User description: "Target UC-05.md and UC-05-AT.md. Extract all functional requirements."

## Use Cases *(mandatory)*

- **Use Cases**: UC-05.md
- **Acceptance Tests**: UC-05-AT.md

## Clarifications

### Session 2026-02-09

- Q: What is the minimum data required to save a draft? → A: Require at least one valid field to save.
- Q: How many drafts can an author have per submission? → A: One draft per author per submission; saving updates the existing draft.
- Q: What validation feedback is shown when save fails? → A: Field-specific validation messages for each invalid field.
- Q: How should concurrent edit conflicts be handled on save? → A: Detect conflict and block save with a message.
- Q: How long should drafts persist? → A: Drafts persist until the submission deadline.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Save Valid Draft (Priority: P1)

As an author, I want to save my submission progress even if some fields are still incomplete, as long as the information I have entered is valid.

**Why this priority**: Saving progress prevents data loss and supports the core submission workflow.

**Independent Test**: Can be fully tested by entering partial but valid data and saving, then confirming the draft is saved and a success message is shown.

**Acceptance Scenarios**:

1. **Given** an author is in the submission form with valid title and author details and other fields left blank, **When** the author clicks **Save**, **Then** the system validates entered fields and saves the draft successfully.
2. **Given** an author has saved a draft with valid partial data, **When** the author views their submissions list, **Then** the saved draft is available to continue later.

---

### User Story 2 - Resume Saved Draft (Priority: P2)

As an author, I want to return to a saved draft so I can continue completing the submission later.

**Why this priority**: Resuming a draft is the primary value of saving progress.

**Independent Test**: Can be fully tested by saving a draft, leaving the flow, then reopening the draft and confirming the previously entered data is present.

**Acceptance Scenarios**:

1. **Given** a saved draft exists for an author, **When** the author reopens the draft, **Then** the system displays the previously saved information for continued editing.

---

### User Story 3 - Block Save on Invalid Data (Priority: P3)

As an author, I want to be told when entered data is invalid so I can fix it before saving my draft.

**Why this priority**: Clear validation feedback prevents storing invalid submissions.

**Independent Test**: Can be fully tested by entering invalid data in one field and attempting to save, then confirming the save is blocked and an error message is shown.

**Acceptance Scenarios**:

1. **Given** an author has entered an invalid email format in a contact field, **When** the author clicks **Save**, **Then** the system blocks the save and displays a validation message identifying the invalid field.

---

### Edge Cases

- What happens when the author clicks **Save** with no fields filled in (should not be allowed to save)?
- How does the system handle a draft save when one or more entered fields are invalid while others are valid?
- How does the system handle concurrent edits to the same draft when a save occurs?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The system MUST allow an author to save a draft at any stage of the submission process.
- **FR-002**: The system MUST validate all entered fields when an author attempts to save a draft.
- **FR-003**: The system MUST save the draft when all entered fields are valid, even if required fields for final submission are missing.
- **FR-004**: The system MUST persist the saved draft so the author can return to it later.
- **FR-005**: The system MUST notify the author when a draft is saved successfully.
- **FR-006**: The system MUST block the save and inform the author of validation violations when any entered field is invalid.
- **FR-007**: The system MUST require at least one valid field to be entered before a draft can be saved.
- **FR-008**: The system MUST maintain a single draft per author per submission and update that draft on subsequent saves.
- **FR-009**: The system MUST display field-specific validation messages for each invalid field when save is blocked.
- **FR-010**: The system MUST detect concurrent edit conflicts and block the save with a conflict message.
- **FR-011**: The system MUST retain drafts until the submission deadline.

## Testing Commitment *(mandatory)*

- **Testing Required**: Yes
- **Required Test Types** (if Yes): Functional, user acceptance
- **Test Scope Notes**: Save draft with valid partial data; save blocked with invalid data; resume saved draft.

## Architecture & Stack Constraints *(mandatory)*

- **Architecture**: MVC
- **Frontend Stack**: Vanilla HTML, CSS, JavaScript
- **Exceptions/Justifications**: None

### Key Entities *(include if feature involves data)*

- **Draft Submission**: A saved, incomplete submission containing the author-entered data to date.
- **Submission Metadata**: Title, abstract, author details, and other form fields entered so far.
- **Validation Issue**: A specific field-level error that prevents saving.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Authors can save a valid draft within 5 seconds of clicking **Save**.
- **SC-002**: 95% of attempts to save a valid draft succeed on the first try.
- **SC-003**: 100% of attempts with invalid entered data are blocked with a clear validation message.
- **SC-004**: At least 90% of authors who save a draft can reopen it and see their previously entered data.

## Assumptions

- Drafts can be saved with incomplete data as long as entered fields are valid.
- Validation rules are the same as in the submission form for any field that has been entered.

## Scope

- **In Scope**: Saving drafts during submission, validating entered fields on save, notifying authors of success or validation issues, and resuming saved drafts.
- **Out of Scope**: Final submission completion, review/approval workflows, and post-submission editing.

## Dependencies

- Existing submission form and its validation rules are available for draft saving.
