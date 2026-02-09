# Quickstart: Submit Review (Paper Evaluation)

## Purpose

Validate the referee review submission flow end-to-end and confirm validation rules and deadline enforcement.

## Preconditions

- An assigned paper exists with a future review deadline.
- A referee account is assigned to that paper.
- An editor account exists to receive submission notifications.

## Manual Check

1. Sign in as the assigned referee.
2. Open the review form for the assigned paper.
3. Complete all required rating and comment fields with normal punctuation and submit.
4. Confirm the submission completes and the status shows "submitted".
5. Attempt to resubmit the same review and confirm the system blocks the attempt with a finality message.
6. Attempt to submit with a required field blank and confirm the system blocks submission with a correction message.
7. Attempt to include markup or script content in a text field and confirm submission is blocked.
8. Attempt to submit after the review deadline and confirm the system blocks submission with a deadline message.

## Automated Tests

- Run `npm test` for automated checks.
- Run `npm run lint` for style validation.
