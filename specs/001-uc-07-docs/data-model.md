# Data Model: Accept Review Assignment

## Entities

### Paper

- **Fields**: id, title, reviewer_limit (default 3)
- **Relationships**: has many ReviewAssignments; has many ReviewInvitations

### Referee

- **Fields**: id, name, email
- **Relationships**: has many ReviewAssignments; has many ReviewInvitations

### Editor

- **Fields**: id, name, email
- **Relationships**: receives EditorNotifications

### ReviewInvitation

- **Fields**: id, paper_id, referee_id, token, issued_at, expires_at, status (pending, accepted, withdrawn, expired)
- **Relationships**: belongs to Paper; belongs to Referee
- **Validation**: expires_at = issued_at + 14 days; status must be pending to accept

### ReviewAssignment

- **Fields**: id, paper_id, referee_id, assigned_at
- **Relationships**: belongs to Paper; belongs to Referee
- **Uniqueness**: (paper_id, referee_id) unique

### EditorNotification

- **Fields**: id, editor_id, paper_id, reviewer_count, channel (in_app, email), created_at
- **Relationships**: belongs to Editor; references Paper

## Relationships Summary

- Paper 1..* ReviewInvitations
- Paper 1..* ReviewAssignments
- Referee 1..* ReviewInvitations
- Referee 1..* ReviewAssignments
- Editor 1..* EditorNotifications

## State Transitions

- ReviewInvitation: pending → accepted | withdrawn | expired
- ReviewAssignment: created when invitation accepted (only if reviewer_count < 3)

## Validation Rules

- Reviewer count for a paper MUST be <= 3 for acceptance to succeed.
- If reviewer_count is already 3, acceptance is blocked and an EditorNotification is created.
- Invitation token must be valid and unexpired; expired or withdrawn invitations cannot be accepted.
