# Data Model: Save Draft Submission

## Entities

### Draft Submission
- **Purpose**: Stores partially completed submission data for later completion.
- **Key Fields**:
  - `draft_id` (unique identifier)
  - `submitting_author_id` (owner; only this author can view/edit)
  - `title` (optional until submission)
  - `abstract` (optional until submission)
  - `author_details` (list of co-authors and contact details)
  - `metadata_fields` (other submission metadata fields entered to date)
  - `last_saved_at` (timestamp of most recent save)
  - `last_loaded_at` (timestamp of most recent load, used for concurrency detection)
  - `expires_at` (timestamp when draft becomes inactive/expired)
  - `status` (active, expired)

### Author
- **Purpose**: Represents the submitting author who owns the draft.
- **Key Fields**:
  - `author_id` (unique identifier)
  - `name`
  - `email`

## Relationships

- **Author 1 → N Draft Submissions**: An author can own multiple drafts; each draft has exactly one submitting author.

## Validation Rules (from requirements)

- Any entered email field must be valid format before saving.
- Draft save is blocked if any entered field is invalid.

## State Transitions

- **active → expired**: After 180 days of inactivity.
- **expired**: Access attempts surface an expiration notice; draft is not editable.

## Notes

- Drafts can be incomplete, but all entered fields must be valid.
- Concurrency detection compares current save to last known load to require explicit overwrite confirmation.
