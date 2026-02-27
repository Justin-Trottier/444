# Data Model: User Login (UC-02)

## UserAccount

- Purpose: Registered identity used for credential verification.
- Key fields:
  - `userId` (string, required, unique)
  - `username` (string, required, unique, non-empty)
  - `passwordHash` (string, required)
  - `role` (enum: `author|editor|referee|attendee`, required)
  - `status` (enum: `active|disabled`, required)
- Relationships:
  - One `UserAccount` can produce many `LoginAttempt` records.
  - One `UserAccount` can own many `AuthenticatedSession` records over time.
- Validation rules:
  - `username` MUST be unique and case-normalized.
  - `status` MUST be `active` for successful authentication.

## LoginAttempt

- Purpose: Represents one login request and its result.
- Key fields:
  - `attemptId` (string, required, unique)
  - `usernameInput` (string, required)
  - `occurredAt` (datetime, required)
  - `result` (enum: `success|failure`, required)
  - `failureReason` (enum: `invalid_credentials|inactive_account|none`,
    required)
- Relationships:
  - Optional link to `UserAccount` when username exists.
- Validation rules:
  - Empty username/password attempts are rejected before authentication query.

## AuthenticatedSession

- Purpose: Stores active login state after successful authentication.
- Key fields:
  - `sessionId` (string, required, unique)
  - `userId` (string, required, references `UserAccount.userId`)
  - `createdAt` (datetime, required)
  - `expiresAt` (datetime, required)
  - `homePath` (string, required)
- Relationships:
  - Each session belongs to one `UserAccount`.
- Validation rules:
  - Session is created only when credential verification succeeds.
  - `homePath` is derived from the authenticated user role.

## State Transitions

- `LoginAttempt`: `received -> validated -> success|failure`.
- `AuthenticatedSession`: `created -> active -> expired|invalidated`.
