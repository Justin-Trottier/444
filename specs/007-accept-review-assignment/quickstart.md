# Quickstart: Accept Review Assignment (UC-07)

## Prerequisites

- Node/npm environment for project commands.
- Existing referee invitation delivery flow and referee authentication context.

## Implement

1. Create/confirm MVC files for invitation acceptance flow:
   - `src/views/accept-review-assignment.html`, `src/views/accept-review-assignment.css`
   - `src/controllers/review-assignment-controller.js`
   - `src/services/review-assignment-service.js`
   - `src/models/review-assignment-model.js`
   - `src/lib/reviewer-limit-policy.js`
2. Implement `POST /api/review-invitations/{invitationId}/accept` per `specs/007-accept-review-assignment/contracts/invitation-acceptance-api.yaml`.
3. Validate invitation is pending and belongs to the authenticated referee before acceptance.
4. Persist assignment acceptance and then compute accepted reviewer count for the paper.
5. If accepted reviewer count is greater than 3, trigger editor alert while preserving acceptance success.

## Test

1. Author tests from `UC-07-AT.md`:
   - TC-18 successful acceptance with reviewer count up to 3
   - TC-19 successful acceptance that triggers over-limit editor alert
2. Run quality gate:

```bash
npm test && npm run lint
```

## Expected Outcomes

- Referee can accept invitation and see paper in assigned review list.
- System records accepted reviewer count after each acceptance.
- Editor receives automatic alert whenever accepted reviewer count exceeds 3.
- Tests and lint pass for UC-07 scope.
