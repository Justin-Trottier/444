# Data Model: Submit Manuscript (UC-04)

## ManuscriptSubmission

- Purpose: Represents one authored manuscript submission and its metadata.
- Key fields:
  - `submissionId` (string, required, unique)
  - `authorUserId` (string, required)
  - `authors` (array<string>, required, min 1)
  - `affiliation` (string, required)
  - `contactEmail` (string, required)
  - `abstract` (string, required)
  - `keywords` (array<string>, required, min 1)
  - `status` (enum: `submitted|validation_failed`, required)
  - `createdAt` (datetime, required)
- Relationships:
  - One `ManuscriptSubmission` has one `SubmissionFile`.
  - One `ManuscriptSubmission` has one `SubmissionValidationResult` per attempt.
- Validation rules:
  - Required textual fields cannot be blank or whitespace-only.
  - `contactEmail` must pass email-format validation.

## SubmissionFile

- Purpose: Represents uploaded manuscript file metadata and storage location.
- Key fields:
  - `fileId` (string, required, unique)
  - `submissionId` (string, required, references `ManuscriptSubmission.submissionId`)
  - `originalFilename` (string, required)
  - `storagePath` (string, required)
  - `mimeType` (string, required)
  - `extension` (string, required)
  - `sizeBytes` (number, required)
- Relationships:
  - Each `SubmissionFile` belongs to one `ManuscriptSubmission`.
- Validation rules:
  - `extension` and `mimeType` must both map to allowed formats.
  - `sizeBytes` must be `<= 7340032` (7MB).

## SubmissionValidationResult

- Purpose: Captures the full validation outcome for one submission attempt.
- Key fields:
  - `isValid` (boolean, required)
  - `fieldErrors` (array<string>, required)
  - `fileErrors` (array<string>, required)
  - `message` (string, required)
- Relationships:
  - One result is produced per submission attempt.
- Validation rules:
  - `isValid=true` requires both error arrays to be empty.
  - `isValid=false` requires at least one field or file error.

## State Transitions

- Submission attempt: `received -> validated -> persisted|rejected`.
- `ManuscriptSubmission.status`: `submitted` on success;
  `validation_failed` for rejected attempts (no persistence record required).
