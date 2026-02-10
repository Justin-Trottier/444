# Data Model: Edit Schedule

## Entities

### Schedule
- **Purpose**: Represents the overall conference schedule.
- **Key Fields**:
  - `id` (unique identifier)
  - `status` (draft | final)
  - `published_at` (timestamp, set on finalization)
  - `updated_at` (timestamp)
- **Relationships**:
  - Has many `Session` records.
  - Has zero or one active `ScheduleEditLock`.
  - Has many `ScheduleNotification` records.
- **Validation Rules**:
  - Only one schedule can be `final` at a time.

### Session
- **Purpose**: A single scheduled entry in the conference agenda.
- **Key Fields**:
  - `id` (unique identifier)
  - `schedule_id` (foreign key to Schedule)
  - `title` (required)
  - `room` (required)
  - `start_time` (required)
  - `end_time` (required)
  - `speaker_ref` (reference to speaker profile)
- **Relationships**:
  - Belongs to one `Schedule`.
- **Validation Rules**:
  - `title`, `room`, `start_time`, `end_time` are required before finalization.
  - No overlapping sessions in the same room for the same time window when finalizing.

### ScheduleEditLock
- **Purpose**: Ensures only one editor can edit the draft schedule at a time.
- **Key Fields**:
  - `id` (unique identifier)
  - `schedule_id` (foreign key to Schedule)
  - `editor_id` (who holds the lock)
  - `locked_at` (timestamp)
- **Relationships**:
  - Belongs to one `Schedule`.

### Attendee
- **Purpose**: A registered participant who can receive notifications.
- **Key Fields**:
  - `id` (unique identifier)
  - `contact_address` (email or messaging endpoint)
  - `status` (active | inactive)

### ScheduleNotification
- **Purpose**: Records when the final schedule was announced to attendees.
- **Key Fields**:
  - `id` (unique identifier)
  - `schedule_id` (foreign key)
  - `sent_at` (timestamp)
  - `recipient_count` (number of attendees notified)

## State Transitions

- **Schedule**: `draft` → `final` (on explicit final save when no conflicts and required fields present).
- **ScheduleEditLock**: `unlocked` → `locked` (when an editor opens draft) → `unlocked` (on save, discard, or session end).

## Notes

- Draft history/versioning should be tracked to support audit/rollback per FR-004.
