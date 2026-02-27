# Data Model: Assign Referee (UC-06)

## RefereeAssignment

- Purpose: Represents assignment of one referee to one submitted paper.
- Key fields:
  - `assignmentId` (string, required, unique)
  - `paperId` (string, required)
  - `refereeUserId` (string, required)
  - `refereeEmail` (string, required)
  - `status` (enum: `assigned|blocked|cancelled`, required)
  - `assignedByEditorId` (string, required)
  - `assignedAt` (datetime, required)
- Relationships:
  - Belongs to one paper and one referee user.
  - Produces one `RefereeInvitation` on successful assignment.
- Validation rules:
  - `paperId` must reference a paper in submission pool.
  - Duplicate active assignment for the same `paperId` + `refereeUserId` is not allowed.

## RefereeWorkloadSnapshot

- Purpose: Captures reviewer active assignment count used by policy evaluation.
- Key fields:
  - `refereeUserId` (string, required)
  - `activeAssignmentCount` (integer, required)
  - `limit` (integer, required, default `5`)
  - `isEligible` (boolean, required)
  - `evaluatedAt` (datetime, required)
- Relationships:
  - Evaluated before `RefereeAssignment` creation.
- Validation rules:
  - `isEligible=true` only when `activeAssignmentCount < limit`.

## RefereeInvitation

- Purpose: Represents invitation dispatch intent and status for assigned review.
- Key fields:
  - `invitationId` (string, required, unique)
  - `assignmentId` (string, required, references `RefereeAssignment.assignmentId`)
  - `recipientEmail` (string, required)
  - `paperSummary` (object, required)
  - `deliveryStatus` (enum: `pending|sent|failed`, required)
  - `requestedAt` (datetime, required)
- Relationships:
  - Belongs to one `RefereeAssignment`.
- Validation rules:
  - `recipientEmail` must match assigned referee email.

## State Transitions

- Assignment flow: `requested -> workload_checked -> assigned|blocked`.
- Invitation flow: `pending -> sent|failed`.
