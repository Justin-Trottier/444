# Feature Specification: Submit Manuscript

**Feature Branch**: `004-submit-manuscript`  
**Created**: 2026-02-27  
**Status**: Draft  
**Input**: User description: "UC-04.md"

## Use Case Traceability *(mandatory)*

- Source use case files: `UC-04.md`
- Source acceptance test files: `UC-04-AT.md`
- Traceability notes: User stories, requirements, and success criteria in this
  specification map to UC-04 manuscript submission flow and acceptance tests
  TC-10, TC-11, TC-12, and TC-13.

## Architecture Constraints *(mandatory)*

- Implementation MUST use MVC architecture.
- UI stack MUST be vanilla HTML5, CSS3, and JavaScript (ES2020).
- Production code MUST be placed under `src/`; tests MUST be placed under
  `tests/`.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Submit Valid Manuscript Successfully (Priority: P1)

As an author, I want to submit manuscript metadata and an allowed source file so
my paper is saved and appears in my account.

**Why this priority**: Successful submission is the primary UC-04 outcome and is
required for all downstream review workflows.

**Independent Test**: Submit valid manuscript metadata and an allowed file under
7MB, then verify persistence, success message, and redirect to home page.

**Acceptance Scenarios**:

1. **Given** a logged-in author opens new submission, **When** the author enters
   valid metadata and uploads a valid PDF/Word/Latex file under 7MB,
   **Then** the system stores the submission, shows success, and redirects to
   home page.
2. **Given** a logged-in author opens new submission, **When** the page loads,
   **Then** the system shows required fields for authors, affiliation, contact,
   abstract, keywords, and file upload.

---

### User Story 2 - Block Invalid Submission Inputs (Priority: P2)

As an author, I want clear validation feedback when submission data is invalid
so I can correct errors and resubmit.

**Why this priority**: UC-04 extension 6a explicitly requires rejection for
invalid fields/file rules with corrective messaging.

**Independent Test**: Submit unsupported format, oversized file, and missing
required fields, then verify rejection and actionable error feedback while
keeping draft input for correction.

**Acceptance Scenarios**:

1. **Given** valid metadata is entered, **When** an unsupported file type is
   uploaded, **Then** the system blocks submission and displays the allowed file
   types message.
2. **Given** valid metadata is entered, **When** a file larger than 7MB is
   uploaded, **Then** the system blocks submission and displays file-size-limit
   feedback.
3. **Given** a required metadata field is blank, **When** submit is clicked,
   **Then** the system blocks submission and displays required-field feedback.

### Edge Cases

- What happens when author names or keywords include extra separators or
  whitespace-only values?
- What happens when uploaded file extension appears valid but MIME type does
  not match allowed types?
- What happens when storage upload succeeds but metadata persistence fails?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The system MUST provide a manuscript submission form for logged-in
  authors.
- **FR-002**: The system MUST require manuscript metadata fields: authors,
  affiliation, contact information, abstract, and keywords.
- **FR-003**: The system MUST require an uploaded manuscript source file before
  processing submission.
- **FR-004**: The system MUST allow only PDF, Word, or Latex manuscript formats.
- **FR-005**: The system MUST reject files larger than 7MB.
- **FR-006**: The system MUST validate required fields and file rules before
  persistence.
- **FR-007**: The system MUST store valid manuscript metadata and file
  references when validation passes.
- **FR-008**: The system MUST show success feedback and redirect the author to
  home page after successful submission.
- **FR-009**: The system MUST show clear validation errors and preserve the
  author's ability to correct and resubmit when validation fails.

### Key Entities *(include if feature involves data)*

- **ManuscriptSubmission**: Represents one author submission with manuscript
  metadata and status.
- **SubmissionFile**: Represents the uploaded manuscript file metadata, storage
  location, and validation attributes.
- **SubmissionValidationResult**: Represents validation outcome for required
  metadata, file type, and file size checks.

## Assumptions

- Author authentication/session handling exists from prior login features.
- Allowed Word and Latex formats are interpreted as `.doc/.docx` and
  `.tex/.latex` plus corresponding MIME checks.
- Submission status defaults to `submitted` immediately after successful
  creation.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: At least 95% of valid manuscript submissions complete with
  success feedback and redirect in under 30 seconds.
- **SC-002**: 100% of unsupported-format upload attempts are rejected with
  explicit allowed-format feedback.
- **SC-003**: 100% of files larger than 7MB are rejected with size-limit
  feedback and no persistence.
- **SC-004**: 100% of submissions with missing required fields are rejected and
  not stored.
