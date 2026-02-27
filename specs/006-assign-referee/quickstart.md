# Quickstart: Assign Referee (UC-06)

## Prerequisites

- Node/npm environment for project commands.
- Existing authenticated editor session and submitted-paper listing flow.

## Implement

1. Create/confirm MVC files for referee assignment flow:
   - `src/views/assign-referee.html`, `src/views/assign-referee.css`
   - `src/controllers/referee-assignment-controller.js`
   - `src/services/referee-assignment-service.js`
   - `src/models/referee-assignment-model.js`
   - `src/lib/referee-workload-policy.js`
2. Implement `POST /api/papers/{paperId}/referees/assign` per `specs/006-assign-referee/contracts/referee-assignment-api.yaml`.
3. Enforce workload policy (`activeAssignmentCount < 5`) before assignment persistence.
4. On success, persist assignment and trigger invitation dispatch request.
5. On workload violation, return clear editor-facing message and keep assignment unmodified.

## Test

1. Author tests from `UC-06-AT.md`:
   - TC-16 successful referee assignment
   - TC-17 reviewer workload limit exceeded
2. Run quality gate:

```bash
npm test && npm run lint
```

## Expected Outcomes

- Eligible referees are assigned and invitation dispatch is triggered.
- Referees with 5 or more active assignments are blocked with clear feedback.
- Editors can retry assignment with a different referee within the same session.
- Tests and lint pass for UC-06 scope.
