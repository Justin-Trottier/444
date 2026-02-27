# Data Model: Edit Schedule

## ScheduleEditRequest

- Description: A single editor submission that applies proposed schedule edits before finalization.
- Fields:
  - `edit_request_id` (string, unique)
  - `editor_id` (string, required)
  - `schedule_id` (string, required)
  - `submitted_at` (ISO timestamp, required)
  - `proposed_changes` (array, required)
  - `validation_status` (enum: `pending`, `valid`, `conflict`, `invalid`)
  - `validation_message` (string, optional)
- Validation Rules:
  - `proposed_changes` must contain at least one editable schedule change.
  - `validation_status` must be terminal (`valid`, `conflict`, `invalid`) before save response is returned.

## FinalScheduleVersion

- Description: Persisted official schedule snapshot promoted from validated edits.
- Fields:
  - `final_schedule_id` (string, unique)
  - `schedule_id` (string, required)
  - `version_number` (integer, required)
  - `html_content` (string, required)
  - `is_published` (boolean, required)
  - `published_at` (ISO timestamp, optional)
  - `created_by` (string, required)
  - `created_at` (ISO timestamp, required)
- Validation Rules:
  - `version_number` increments by 1 from the previous final version.
  - `html_content` must be non-empty for saved final versions.
  - `published_at` is required when `is_published` is `true`.

## AudienceNotificationDispatch

- Description: Per-audience-recipient status for final schedule notification delivery.
- Fields:
  - `dispatch_id` (string, unique)
  - `final_schedule_id` (string, required)
  - `recipient_id` (string, required)
  - `delivery_status` (enum: `pending`, `sent`, `failed`, `skipped`)
  - `sent_at` (ISO timestamp, optional)
  - `failure_reason` (string, optional)
- Validation Rules:
  - Duplicate `(final_schedule_id, recipient_id)` sends are not allowed.
  - `failure_reason` is required when `delivery_status` is `failed`.
