# Data Model: Change Password (UC-03)

## UserAccount

- Purpose: Registered account with persisted password credential.
- Key fields:
  - `userId` (string, required, unique)
  - `passwordHash` (string, required)
  - `status` (enum: `active|disabled`, required)
  - `updatedAt` (datetime, required)
- Relationships:
  - One `UserAccount` can create many `PasswordChangeRequest` records over time.
- Validation rules:
  - Password hash is replaced only after policy-compliant password submission.
  - Account status MUST be `active` for update operations.

## PasswordChangeRequest

- Purpose: Represents one submitted password-change operation.
- Key fields:
  - `requestId` (string, required, unique)
  - `userId` (string, required, references `UserAccount.userId`)
  - `newPasswordInput` (string, required, transient)
  - `submittedAt` (datetime, required)
  - `result` (enum: `accepted|rejected`, required)
  - `failureReason` (enum: `policy_violation|none`, required)
- Relationships:
  - Each request belongs to one `UserAccount`.
  - Each request includes one `PasswordPolicyResult`.
- Validation rules:
  - Blank or whitespace-only input is rejected before persistence.

## PasswordPolicyResult

- Purpose: Captures security-standard evaluation for submitted password.
- Key fields:
  - `isCompliant` (boolean, required)
  - `violations` (array of enum:
    `too_short|missing_letter|missing_number|missing_special`, required)
  - `message` (string, required)
- Relationships:
  - One result is generated per `PasswordChangeRequest`.
- Validation rules:
  - `isCompliant=true` requires an empty `violations` array.
  - `isCompliant=false` requires at least one violation code.

## State Transitions

- `PasswordChangeRequest`: `received -> validated -> accepted|rejected`.
- `UserAccount` password state: `current_hash -> updated_hash` only on
  `accepted` requests.
