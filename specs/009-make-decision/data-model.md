# Data Model: Make Decision

## EditorialDecision

- Description: Final Accept/Reject decision for a paper made by an authorized editor.
- Fields:
  - `decision_id` (string, unique)
  - `paper_id` (string, required)
  - `editor_id` (string, required)
  - `outcome` (enum: `accept`, `reject`)
  - `decided_at` (ISO timestamp, required)
  - `reason_summary` (string, optional)
- Validation Rules:
  - `outcome` must be one of `accept` or `reject`.
  - One final decision per paper for this workflow.

## ReviewCompletionStatus

- Description: Tracks whether a paper has enough completed referee reviews for decision.
- Fields:
  - `paper_id` (string, unique)
  - `required_review_count` (integer, fixed at 3)
  - `completed_review_count` (integer, required)
  - `is_decision_ready` (boolean)
  - `last_review_submitted_at` (ISO timestamp, optional)
- Validation Rules:
  - `completed_review_count` must be between 0 and 3.
  - `is_decision_ready` is true only when `completed_review_count` equals 3.

## AuthorDecisionNotification

- Description: Message payload and delivery status for decision communication to the author.
- Fields:
  - `notification_id` (string, unique)
  - `paper_id` (string, required)
  - `author_id` (string, required)
  - `decision_outcome` (enum: `accept`, `reject`)
  - `sent_at` (ISO timestamp, required on success)
  - `delivery_status` (enum: `pending`, `sent`, `failed`)
- Validation Rules:
  - `decision_outcome` must match the persisted `EditorialDecision.outcome`.
  - `delivery_status` transitions: `pending` -> `sent` or `failed`.
