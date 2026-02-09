# Data Model: Submit Manuscript

## Overview

This data model supports manuscript submissions by authenticated Authors, capturing submission metadata and a single uploaded manuscript file per submission.

## Entities

### Author

- **Description**: Authenticated user who submits a manuscript.
- **Key Fields**:
  - `id` (UUID, from auth system)
  - `display_name`
  - `contact_email`
- **Relationships**:
  - One Author has many Manuscript Submissions.

### Manuscript Submission

- **Description**: A single manuscript submission with metadata and status.
- **Key Fields**:
  - `id` (UUID)
  - `author_id` (FK → Author.id)
  - `authors` (string; full author list as entered)
  - `affiliation` (string)
  - `contact_email` (string)
  - `abstract` (text)
  - `keywords` (string; comma-separated or array-like)
  - `status` (string; expected value: `Submitted`)
  - `submitted_at` (timestamp)
- **Validation Rules**:
  - `authors`, `affiliation`, `contact_email`, `abstract`, `keywords` are required
  - `contact_email` must pass standard email format validation
- **Relationships**:
  - One Manuscript Submission has one Manuscript File.

### Manuscript File

- **Description**: The file uploaded for a submission.
- **Key Fields**:
  - `id` (UUID)
  - `submission_id` (FK → Manuscript Submission.id)
  - `file_name` (string)
  - `file_type` (enum: `pdf`, `doc`, `docx`, `tex`, `zip`)
  - `file_size_bytes` (integer; max 7MB)
  - `storage_path` (string; Supabase Storage path)
- **Validation Rules**:
  - `file_type` must be one of PDF, Word, or LaTeX source (`.tex` or `.zip`)
  - `file_size_bytes` must be ≤ 7MB

## State Transitions

- **Manuscript Submission**: `Submitted` (only state for this feature)

## Notes

- Single file per submission is enforced by design.
- File storage uses Supabase Storage; metadata persists in Supabase Postgres.
