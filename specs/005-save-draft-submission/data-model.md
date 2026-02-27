# Data Model: Save Draft Submission (UC-05)

## DraftSubmission

- Purpose: Represents one author's in-progress manuscript metadata snapshot.
- Key fields:
  - `draftId` (string, required, unique)
  - `authorUserId` (string, required)
  - `title` (string, optional)
  - `authors` (array<string>, optional)
  - `affiliation` (string, optional)
  - `contactEmail` (string, optional)
  - `abstract` (string, optional)
  - `keywords` (array<string>, optional)
  - `status` (enum: `draft_saved|validation_failed`, required)
  - `lastSavedAt` (datetime, required)
- Relationships:
  - One `DraftSubmission` has one current `DraftFieldSet` snapshot.
  - One `DraftSubmission` has one `DraftValidationResult` per save attempt.
- Validation rules:
  - Partial data is allowed.
  - Any provided field must be non-whitespace and format-valid for its type.

## DraftFieldSet

- Purpose: Represents normalized entered fields for one save attempt.
- Key fields:
  - `draftId` (string, required, references `DraftSubmission.draftId`)
  - `providedFields` (array<string>, required)
  - `normalizedValues` (object, required)
- Relationships:
  - Belongs to one `DraftSubmission`.
- Validation rules:
  - `providedFields` must list all entered form keys included in
    `normalizedValues`.
  - Email fields, when present, must satisfy email format constraints.

## DraftValidationResult

- Purpose: Captures validation outcome and user-facing errors for one draft save
  attempt.
- Key fields:
  - `isValid` (boolean, required)
  - `errors` (array<string>, required)
  - `message` (string, required)
- Relationships:
  - One result is produced per save attempt.
- Validation rules:
  - `isValid=true` requires empty `errors`.
  - `isValid=false` requires at least one error.

## State Transitions

- Save attempt: `editing -> validating -> saved|rejected`.
- `DraftSubmission.status`: `draft_saved` on valid save;
  `validation_failed` for rejected attempts.
