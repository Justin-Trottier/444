# Quickstart: Accept Review Assignment

## Prerequisites

- Node.js and npm available
- Access to the CMS development environment

## Run Tests

```bash
npm test
```

## Manual Verification Flow

1. Create or locate a pending review invitation for a referee.
2. Open the invitation link and complete login.
3. Confirm the paper appears in the referee's assignments list.
4. Attempt acceptance when the paper already has 3 reviewers and verify:
   - Acceptance is blocked
   - Editor receives in-app and email notification with paper title and reviewer count
