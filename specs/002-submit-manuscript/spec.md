# Feature Specification: Submit Manuscript

**Feature Branch**: `002-submit-manuscript`  
**Created**: February 9, 2026  
**Status**: Draft  
**Input**: User description: "(Target UC-04.md and UC-04-AT.md)."

## Use Cases *(mandatory)*

- **Use Cases**: UC-04.md
- **Acceptance Tests**: UC-04-AT.md

## Clarifications

### Session 2026-02-09

- Q: Who can submit a manuscript? → A: Only authenticated Authors.
- Q: What file packaging is allowed for LaTeX submissions? → A: Accept either `.tex` or `.zip` containing LaTeX sources.
- Q: What level of email validation is required for contact information? → A: Standard format validation (common email pattern, no advanced checks).
- Q: What does the 7MB file size limit apply to? → A: The uploaded file only.
- Q: What submission status details must appear on the user home page after submission? → A: Show status as “Submitted” and a timestamp.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Submit a Manuscript Successfully (Priority: P1)

An authenticated author completes the submission form, uploads a valid manuscript file, and submits the paper successfully.

**Why this priority**: This is the primary user goal and core business value of the submission feature.

**Independent Test**: Can be fully tested by submitting a complete form with a valid file and confirming success message and redirect.

**Acceptance Scenarios**:

1. **Given** an authenticated author on the submission page, **When** they complete all required metadata and upload a valid manuscript file under 7MB, **Then** the system stores the submission, shows a success message, and redirects them to their home page.
2. **Given** an authenticated author on the submission page, **When** they upload a valid file type (PDF, Word, or LaTeX) and submit, **Then** the system accepts the file and completes the submission.

---

### User Story 2 - Correct Validation Errors and Resubmit (Priority: P2)

An authenticated author attempts to submit with invalid or incomplete data, receives clear feedback, corrects the issues, and resubmits.

**Why this priority**: Prevents invalid submissions while allowing users to recover and successfully complete the task.

**Independent Test**: Can be tested by submitting invalid inputs and confirming no data is stored, then resubmitting valid data successfully.

**Acceptance Scenarios**:

1. **Given** an authenticated author with missing required fields, **When** they submit the form, **Then** the system blocks the submission and displays error messages for missing fields.
2. **Given** an authenticated author uploading an unsupported file format, **When** they submit the form, **Then** the system blocks the submission and displays a file format error message.
3. **Given** an authenticated author uploading a file larger than 7MB, **When** they submit the form, **Then** the system blocks the submission and displays a size limit error message.
4. **Given** the author corrects the errors, **When** they resubmit with valid data, **Then** the submission succeeds and the user is redirected to their home page.

### Edge Cases

- What happens when the uploaded file is larger than 7MB?
- How does the system handle unsupported file formats (e.g., .jpg, .txt, .pages)?
- What happens when required metadata fields are left blank (e.g., Abstract)?
- How does the system handle an invalid contact email address?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The system MUST require the user to be authenticated to access manuscript submission.
- **FR-001a**: The system MUST restrict manuscript submission to users with the Author role.
- **FR-002**: The system MUST provide a submission form that collects authors, affiliation, contact information, abstract, and keywords.
- **FR-003**: The system MUST allow uploading a manuscript file in PDF, Word, or LaTeX formats.
- **FR-003a**: For LaTeX submissions, the system MUST accept either a single `.tex` file or a `.zip` archive containing LaTeX sources.
- **FR-004**: The system MUST enforce a maximum manuscript file size of 7MB for the uploaded file.
- **FR-005**: The system MUST validate that all required fields are completed before accepting a submission.
- **FR-006**: The system MUST validate the contact email address format using standard pattern validation (no domain existence checks).
- **FR-007**: The system MUST reject submissions with unsupported file formats or oversized files.
- **FR-008**: The system MUST prevent storage of invalid submissions when validation fails.
- **FR-009**: The system MUST display clear error messages indicating invalid or missing fields.
- **FR-010**: The system MUST allow the user to correct errors and resubmit.
- **FR-011**: The system MUST store valid submission data in persistent storage.
- **FR-012**: The system MUST display a success message upon successful submission.
- **FR-013**: The system MUST redirect the user to their home page after successful submission.
- **FR-014**: The user’s home page MUST reflect the newly submitted manuscript as "Submitted" and include the submission timestamp after a successful submission.

### Assumptions

- Each submission includes a single manuscript file.
- Required fields are authors, affiliation, contact information, abstract, and keywords.

### Dependencies

- User authentication and session management are available.
- The user home page exists and can display submission status.

## Testing Commitment *(mandatory)*

- **Testing Required**: Yes
- **Required Test Types** (if Yes): Functional workflow tests, validation/error handling tests
- **Test Scope Notes**: Primary submission flow, invalid input handling (format, size, missing fields), and resubmission path

## Architecture & Stack Constraints *(mandatory)*

- **Architecture**: MVC
- **Frontend Stack**: Vanilla HTML, CSS, JavaScript
- **Exceptions/Justifications**: None

### Key Entities *(include if feature involves data)*

- **Manuscript Submission**: Captures submission metadata (authors, affiliation, contact info, abstract, keywords), status, and submission timestamp.
- **Manuscript File**: The uploaded file associated with a submission, including file name, type, and size.
- **Author**: The authenticated user submitting the manuscript and associated contact details.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Authors can complete a valid manuscript submission in under 5 minutes.
- **SC-002**: 95% of submissions with valid inputs succeed on the first attempt.
- **SC-003**: 100% of submissions with invalid file types or sizes are blocked with clear error messages.
- **SC-004**: Authors receive validation feedback within 3 seconds of submitting the form.
