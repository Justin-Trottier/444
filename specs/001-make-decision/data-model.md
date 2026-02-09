# Data Model: Make Decision

## Entities

### Paper
- **Fields**: id, title, status, review_count, decision_id (nullable)
- **Relationships**: One Paper has many Reviews; one Paper has zero or one Decision
- **Validation Rules**:
  - status must be “Under Review” before a decision is created
  - decision_id must be null when creating a new Decision

### Review
- **Fields**: id, paper_id, reviewer_id, status, submitted_at
- **Relationships**: Many Reviews belong to one Paper
- **Validation Rules**:
  - status must be “Completed” to count toward eligibility

### Decision
- **Fields**: id, paper_id, editor_id, outcome, decided_at
- **Relationships**: One Decision belongs to one Paper; one Decision has one or more Author Notifications
- **Validation Rules**:
  - outcome must be “Accept” or “Reject”
  - may be created only when the paper has exactly three completed reviews
  - only one Decision per Paper

### Author Notification
- **Fields**: id, decision_id, paper_id, author_id, status, sent_at, last_error
- **Relationships**: Notifications belong to one Decision and one Paper
- **Validation Rules**:
  - status must be one of “Pending”, “Sent”, “Failed”

## State Transitions

### Paper Status
- Under Review → Accepted
- Under Review → Rejected

### Notification Status
- Pending → Sent
- Pending → Failed
