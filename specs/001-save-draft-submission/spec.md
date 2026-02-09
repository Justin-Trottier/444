# Feature Specification: Save Draft Submission

**Feature Branch**: `001-save-draft-submission`  
**Created**: February 9, 2026  
**Status**: Draft  
**Input**: User description: "UC-05.md UC-05-AT.md"

## Use Cases *(mandatory)*

- **Use Cases**: UC-05.md
- **Acceptance Tests**: UC-05-AT.md

## Clarifications

### Session 2026-02-09

- Q: How should the system handle concurrent edits when the same draft is open in multiple sessions? → A: Detect concurrent edits and warn; user must confirm overwrite.
- Q: Who is allowed to view and edit a saved draft? → A: Only the submitting author can view/edit the draft.
- Q: What should the user see immediately after a successful save? → A: Confirmation with options to continue editing or leave and return later.
- Q: How long should inactive drafts be retained? → A: Drafts expire after 180 days of inactivity.
- Q: What happens to invalid entries when a save is blocked? → A: Block save, show errors, and keep all invalid field entries for correction.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Save Valid Draft (Priority: P1)

An author can save a partially completed submission without losing progress, as long as the entered fields are valid.

**Why this priority**: Saving progress is essential to prevent data loss during a multi-step submission process.

**Independent Test**: Can be fully tested by entering valid partial data and saving, confirming the draft persists.

**Acceptance Scenarios**:

1. **Given** an author is in the submission form with valid title and author details entered, **When** they click Save, **Then** the system saves the draft and confirms success.
2. **Given** an author has left some fields empty but all entered fields are valid, **When** they click Save, **Then** the system saves the draft without requiring completion of all fields.
3. **Given** a successful save, **When** the confirmation is shown, **Then** the author can choose to continue editing or leave and return later.

---

### User Story 2 - Block Save on Invalid Data (Priority: P2)

An author is prevented from saving when any entered field fails validation, and is informed what to fix.

**Why this priority**: Prevents invalid data from being stored while giving clear guidance to the author.

**Independent Test**: Can be tested by entering an invalid email and attempting to save, verifying the save is blocked and an error is shown.

**Acceptance Scenarios**:

1. **Given** an author has entered an invalid email address, **When** they click Save, **Then** the system blocks the save and displays a specific validation message.
2. **Given** a save is blocked due to invalid entries, **When** validation feedback is shown, **Then** all entered values remain in place for correction.

---

### Edge Cases

- What happens when an author tries to save with only a title filled and all other fields empty?
- How does the system handle multiple simultaneous validation errors in different fields?
- What happens if a user clicks Save repeatedly in quick succession?
- What happens when a draft has been modified in another session since it was opened?
- What happens when a draft is accessed after 180 days of inactivity?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST allow authors to save a draft submission at any point during the submission process.
- **FR-002**: System MUST validate all entered fields before saving a draft.
- **FR-003**: System MUST allow saving drafts with incomplete data if all entered fields are valid.
- **FR-004**: System MUST block saving when any entered field is invalid.
- **FR-005**: System MUST present clear validation feedback identifying each invalid field when a save is blocked.
- **FR-006**: System MUST confirm a successful save to the author.
- **FR-007**: System MUST detect when a draft has been modified elsewhere since the author last loaded it and require explicit confirmation before overwriting.
- **FR-008**: System MUST restrict draft view and edit access to the submitting author only.
- **FR-009**: System MUST present a successful save confirmation with options to continue editing or leave and return later.
- **FR-010**: System MUST expire drafts after 180 days of inactivity and inform the author when an expired draft is accessed.
- **FR-011**: System MUST preserve all entered field values when a save is blocked due to validation errors.

## Testing Commitment *(mandatory)*

- **Testing Required**: Yes
- **Required Test Types**: Functional tests, validation tests
- **Test Scope Notes**: Primary save flow, invalid data blocking, multiple validation errors, repeated save attempts

## Architecture & Stack Constraints *(mandatory)*

- **Architecture**: MVC
- **Frontend Stack**: Vanilla HTML, CSS, JavaScript
- **Exceptions/Justifications**: None

### Key Entities *(include if feature involves data)*

- **Draft Submission**: A partially completed submission with any valid entered metadata saved for later completion.
- **Author**: The user creating and saving the draft submission.
- **Submission Metadata**: Title, abstract, author details, and other entered fields subject to validation.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 95% of save attempts with valid entered data complete successfully on the first try.
- **SC-002**: 100% of save attempts with invalid entered data are blocked with a specific, actionable message.
- **SC-003**: Authors can complete a save action in under 15 seconds from clicking Save to confirmation.
- **SC-004**: At least 90% of users report that saving progress prevents loss of work in post-task feedback.
- **SC-005**: 100% of attempts to access an expired draft result in a clear expiration notice.

## Assumptions

- Drafts can be saved with incomplete data as long as all entered fields are valid.
- Validation rules for fields (e.g., email format) are already defined by the submission form.
- Saving a draft does not submit the paper or require a manuscript file to be uploaded.
- Only the submitting author can view or edit a draft.
- Drafts are considered inactive after 180 days without activity.
