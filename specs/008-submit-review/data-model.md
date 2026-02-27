# Data Model: Submit Review (UC-08)

## PaperReviewSubmission

- Purpose: Represents a referee's submitted evaluation for an assigned paper.
- Key fields:
  - `reviewSubmissionId` (string, required, unique)
  - `paperId` (string, required)
  - `refereeUserId` (string, required)
  - `assignmentId` (string, required)
  - `scores` (object/map of criterion -> numeric score, required)
  - `commentsForAuthor` (string, required)
  - `commentsForEditor` (string, optional)
  - `status` (enum: `draft|submitted|invalid`, required)
  - `submittedAt` (datetime, nullable until submitted)
- Relationships:
  - Belongs to one paper, one referee, and one accepted assignment.
  - Produces one `EditorReviewInboxEvent` when submitted successfully.
- Validation rules:
  - Submission can transition to `submitted` only when all mandatory fields are present and non-whitespace.
  - Only one finalized `submitted` review is permitted per `assignmentId`.

## ReviewFormValidationResult

- Purpose: Captures required-field validation outcome for a review submission attempt.
- Key fields:
  - `isValid` (boolean, required)
  - `missingFields` (array of strings, required when invalid)
  - `errorMessage` (string, required when invalid)
  - `validatedAt` (datetime, required)
- Relationships:
  - Evaluates one candidate `PaperReviewSubmission` payload.
- Validation rules:
  - `isValid=false` when any required field is empty after trimming.
  - Error message is `All fields are required` for required-field violations.

## EditorReviewInboxEvent

- Purpose: Represents successful delivery readiness of a submitted review to the editor workflow.
- Key fields:
  - `eventId` (string, required, unique)
  - `reviewSubmissionId` (string, required)
  - `paperId` (string, required)
  - `editorUserId` (string, required)
  - `deliveryStatus` (enum: `queued|visible|failed`, required)
  - `triggeredAt` (datetime, required)
- Relationships:
  - Linked to one `PaperReviewSubmission` and one responsible editor.
- Validation rules:
  - Event can be created only when review status is `submitted`.

## State Transitions

- Review submission flow: `draft -> submitted` or `draft -> invalid`.
- Validation flow: `unvalidated -> valid|invalid`.
- Editor delivery flow: `queued -> visible|failed`.
