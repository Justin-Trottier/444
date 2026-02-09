# Quickstart: Save Draft Submission

## Purpose

Validate the core draft-save flow, validation blocking, concurrency warning, and expiration notice.

## Prerequisites

- Access to the CMS submission form as an author
- Ability to create and edit a draft submission

## Steps

1. Start a new submission and enter a valid title and author name.
2. Click Save and verify a success confirmation with options to continue editing or leave and return later.
3. Enter an invalid email and click Save; confirm the save is blocked and errors are shown while all entered values remain.
4. Open the same draft in a second session, make a change, and save.
5. Return to the first session and attempt to save; confirm a concurrency warning requires explicit overwrite confirmation.
6. Attempt to access a draft inactive for 180 days; confirm an expiration notice is shown.
