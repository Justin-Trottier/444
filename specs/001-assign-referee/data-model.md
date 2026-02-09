# Data Model: Assign Referee

**Feature**: Assign Referee
**Date**: 2026-02-09

## Entities

### Paper

- **Fields**: id, title, status
- **Notes**: status includes whether the paper is in the submission pool.

### Referee

- **Fields**: id, email, created_at, active_assignment_count
- **Identity**: email is unique.
- **Notes**: Referee records may be created when inviting an unknown email.

### ReviewAssignment

- **Fields**: id, paper_id, referee_id, status, created_at
- **Relationships**: many assignments per paper; one assignment per referee per paper.
- **Status**: pending, in_progress, completed, declined
- **Active definition**: pending + in_progress only.

### Invitation

- **Fields**: id, assignment_id, status, sent_at, failure_reason
- **Relationships**: one invitation per assignment attempt.
- **Status**: sent, failed

## Validation Rules

- Referee email must be valid format and required.
- A referee cannot be assigned to the same paper more than once.
- Assignment allowed only when paper status is in submission pool.
- Assignment blocked when referee has 5 active assignments.

## State Transitions

- ReviewAssignment: pending → in_progress → completed
- ReviewAssignment: pending → declined
- Invitation: sent or failed (terminal)

## Relationships Summary

- Paper 1..* ReviewAssignment
- Referee 1..* ReviewAssignment
- ReviewAssignment 1..1 Invitation
