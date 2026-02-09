# Quickstart: Make Decision

## Prerequisites

- Project dependencies installed
- Access to a CMS environment with sample papers and reviews

## Run Tests

```bash
npm test
npm run lint
```

## Manual Verification

1. Create or select a paper with three completed reviews.
2. Open the paper details page and confirm the decision controls are enabled.
3. Record an “Accept” decision and verify the author is notified and the paper status updates.
4. Repeat with a different paper and record a “Reject” decision.
5. Select a paper with fewer than three completed reviews and confirm the decision controls are blocked.
