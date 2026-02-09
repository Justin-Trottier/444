# Quickstart: Assign Referee

**Goal**: Exercise the referee assignment flow, limit enforcement, duplicate prevention, and invitation failure handling.

## Prerequisites

- A paper in the submission pool
- An editor account

## Scenario 1: Successful Assignment

1. Enter a referee email with fewer than 5 active assignments.
2. Submit the assignment.
3. Verify a success confirmation and an assignment record with invitation status = sent.

## Scenario 2: Limit Reached

1. Use a referee with 5 active assignments (pending/in-progress).
2. Submit the assignment.
3. Verify the assignment is blocked and a clear limit violation message is shown.

## Scenario 3: Duplicate Assignment

1. Assign a referee to a paper.
2. Attempt to assign the same referee to the same paper again.
3. Verify the duplicate assignment is blocked with a clear message.

## Scenario 4: Invitation Failure

1. Simulate invitation delivery failure for a new assignment.
2. Verify the assignment is recorded and invitation status = failed.
3. Verify the editor is notified of the failure.
