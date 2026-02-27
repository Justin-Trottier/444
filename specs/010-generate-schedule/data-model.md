# Data Model: Generate Schedule

## ScheduleGenerationRequest

- Description: A single administrator-triggered request to produce a conference schedule.
- Fields:
  - `request_id` (string, unique)
  - `admin_id` (string, required)
  - `requested_at` (ISO timestamp, required)
  - `accepted_paper_count` (integer, required)
  - `generation_status` (enum: `pending`, `success`, `empty`, `conflict`, `failed`)
  - `failure_reason` (string, optional)
- Validation Rules:
  - `accepted_paper_count` must be >= 0.
  - `generation_status` must transition from `pending` to one terminal status.

## GeneratedSchedule

- Description: Algorithm X output containing session assignments and HTML representation.
- Fields:
  - `schedule_id` (string, unique)
  - `request_id` (string, required)
  - `conference_id` (string, required)
  - `html_content` (string, required for `success`)
  - `session_count` (integer, required)
  - `generated_at` (ISO timestamp, required)
- Validation Rules:
  - `html_content` must be present and non-empty when `generation_status` is `success`.
  - `session_count` must be > 0 for successful generation.

## ScheduleNotificationDispatch

- Description: Delivery records for schedule messages sent to authors of accepted papers.
- Fields:
  - `dispatch_id` (string, unique)
  - `request_id` (string, required)
  - `author_id` (string, required)
  - `delivery_status` (enum: `pending`, `sent`, `failed`, `skipped`)
  - `sent_at` (ISO timestamp, optional)
  - `error_message` (string, optional)
- Validation Rules:
  - `delivery_status` is `skipped` for `empty` and `conflict` generation outcomes.
  - duplicate `(request_id, author_id)` dispatches are not allowed.
