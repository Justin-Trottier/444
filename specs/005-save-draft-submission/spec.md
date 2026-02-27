# Feature Specification: Save Draft Submission

**Feature Branch**: `005-save-draft-submission`  
**Created**: 2026-02-27  
**Status**: Draft  
**Input**: User description: "UC-05.md"

## Use Case Traceability *(mandatory)*

- Source use case files: `UC-05.md`
- Source acceptance test files: `UC-05-AT.md`
- Traceability notes: User stories, requirements, and success criteria in this
  specification map to UC-05 draft-save behavior and acceptance tests TC-14 and
  TC-15.

## Architecture Constraints *(mandatory)*

- Implementation MUST use MVC architecture.
- UI stack MUST be vanilla HTML5, CSS3, and JavaScript (ES2020).
- Production code MUST be placed under `src/`; tests MUST be placed under
  `tests/`.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Save Valid Draft Progress (Priority: P1)

As an author, I want to save a partially completed submission draft so I can
resume later without losing valid work.

**Why this priority**: UC-05 main flow centers on preserving entered paper
information during submission and is required for frequent author workflows.

**Independent Test**: Enter valid partial submission data, click Save, then
verify draft persistence and success notification.

**Acceptance Scenarios**:

1. **Given** an author is filling the submission form, **When** the author
   enters valid title and author values with other optional sections incomplete
   and clicks Save, **Then** the system validates entered fields, saves a draft,
   and confirms successful save.
2. **Given** an author has an existing draft, **When** the author updates valid
   fields and clicks Save again, **Then** the system updates the existing draft
   and confirms successful save.

---

### User Story 2 - Block Invalid Draft Data (Priority: P2)

As an author, I want clear feedback when a draft contains invalid entered data
so I can correct it and save successfully.

**Why this priority**: UC-05 extension 3a requires save rejection and clear
violation feedback when validity checks fail.

**Independent Test**: Enter invalid email data with otherwise valid fields,
click Save, then verify save is blocked with explicit validation message and
retry remains possible.

**Acceptance Scenarios**:

1. **Given** an author enters invalid contact email format, **When** Save is
   clicked, **Then** the system blocks draft persistence and displays an invalid
   email error.
2. **Given** an invalid save attempt is rejected, **When** the author corrects
   the invalid field and clicks Save, **Then** the system saves the draft and
   shows success notification.

### Edge Cases

- What happens when all fields are empty and Save is clicked?
- What happens when a previously valid field becomes invalid in a later save
  attempt?
- What happens when draft persistence fails after validation succeeds?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The system MUST provide a Save Draft action during manuscript
  submission.
- **FR-002**: The system MUST validate all currently entered draft fields before
  saving.
- **FR-003**: The system MUST allow partial/incomplete drafts to be saved when
  entered fields are valid.
- **FR-004**: The system MUST persist draft data for the authenticated author in
  the database.
- **FR-005**: The system MUST update the existing draft when the author saves
  again.
- **FR-006**: The system MUST reject draft saves when any entered field fails
  validation.
- **FR-007**: The system MUST display clear validation feedback describing the
  violation when save is rejected.
- **FR-008**: The system MUST display confirmation when draft save succeeds.
- **FR-009**: The system MUST allow retrying save after correction in the same
  session.

### Key Entities *(include if feature involves data)*

- **DraftSubmission**: Represents an author's in-progress manuscript metadata
  snapshot stored for later completion.
- **DraftFieldSet**: Represents the currently entered fields (possibly partial)
  and their normalized values.
- **DraftValidationResult**: Represents pass/fail validation outcome and
  user-facing error details for one save attempt.

## Assumptions

- Authors are authenticated and already inside the submission workflow from
  UC-04.
- Draft save validates only fields currently entered; incomplete untouched
  fields are allowed.
- Each author can maintain one active draft per manuscript-in-progress context.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: At least 95% of valid draft save attempts complete with
  confirmation in under 10 seconds.
- **SC-002**: 100% of invalid-email draft save attempts are rejected with clear
  validation feedback.
- **SC-003**: 100% of valid partial drafts are persisted and retrievable for
  continued editing.
- **SC-004**: At least 90% of authors who receive validation errors
  successfully save after correcting data within the same session.
