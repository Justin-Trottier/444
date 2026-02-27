# Data Model: Accept Review Assignment (UC-07)

## ReviewInvitationAcceptance

- Purpose: Represents acceptance of a review invitation and resulting paper assignment to a referee.
- Key fields:
  - `acceptanceId` (string, required, unique)
  - `invitationId` (string, required, unique)
  - `paperId` (string, required)
  - `refereeUserId` (string, required)
  - `status` (enum: `pending|accepted|invalid`, required)
  - `acceptedAt` (datetime, nullable until accepted)
- Relationships:
  - Belongs to one invitation, one paper, and one referee user.
  - Can produce one `ReviewerLimitAlert` when overflow occurs.
- Validation rules:
  - Invitation must be in `pending` state to transition to `accepted`.
  - Duplicate acceptance for the same invitation is not allowed.

## PaperReviewerCountSnapshot

- Purpose: Captures the accepted reviewer count for a paper immediately after acceptance.
- Key fields:
  - `paperId` (string, required)
  - `acceptedReviewerCount` (integer, required)
  - `limit` (integer, required, default `3`)
  - `isOverLimit` (boolean, required)
  - `evaluatedAt` (datetime, required)
- Relationships:
  - Derived from accepted invitation assignments for one paper.
- Validation rules:
  - `isOverLimit=true` only when `acceptedReviewerCount > limit`.

## ReviewerLimitAlert

- Purpose: Represents an editor-facing notification created when reviewer count exceeds allowed limit.
- Key fields:
  - `alertId` (string, required, unique)
  - `paperId` (string, required)
  - `editorUserId` (string, required)
  - `triggeredByInvitationId` (string, required)
  - `acceptedReviewerCount` (integer, required)
  - `message` (string, required)
  - `status` (enum: `queued|sent|failed`, required)
  - `triggeredAt` (datetime, required)
- Relationships:
  - Linked to one `ReviewInvitationAcceptance` event and one paper's handling editor.
- Validation rules:
  - Alert can be created only when `acceptedReviewerCount > 3`.

## State Transitions

- Invitation acceptance flow: `pending -> accepted` or `pending -> invalid`.
- Reviewer count evaluation flow: `unevaluated -> within_limit|over_limit`.
- Alert flow: `queued -> sent|failed`.
