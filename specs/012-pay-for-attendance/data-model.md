# Data Model: Pay for Attendance

## AttendancePaymentAttempt

- Description: A single payment submission from an authorized user for conference attendance.
- Fields:
  - `payment_attempt_id` (string, unique)
  - `user_id` (string, required)
  - `conference_id` (string, required)
  - `attempted_at` (ISO timestamp, required)
  - `amount_usd` (decimal, required)
  - `currency` (string, required, must be `USD`)
  - `card_last4` (string, optional)
  - `gateway_transaction_id` (string, optional)
  - `gateway_status` (enum: `approved`, `declined`, `error`)
  - `decline_reason` (string, optional)
- Validation Rules:
  - `amount_usd` must be greater than zero.
  - `gateway_transaction_id` is required when `gateway_status` is `approved`.
  - `decline_reason` is required when `gateway_status` is `declined`.

## AttendanceRegistration

- Description: Paid attendance entitlement for a user at a specific conference.
- Fields:
  - `attendance_registration_id` (string, unique)
  - `user_id` (string, required)
  - `conference_id` (string, required)
  - `payment_attempt_id` (string, required)
  - `registration_status` (enum: `active`, `revoked`)
  - `created_at` (ISO timestamp, required)
- Validation Rules:
  - `(user_id, conference_id)` must be unique for `registration_status = active`.
  - `payment_attempt_id` must reference an `approved` attempt.

## AttendanceTicket

- Description: Ticket artifact generated for a successful paid registration and delivered to the attendee.
- Fields:
  - `ticket_id` (string, unique)
  - `attendance_registration_id` (string, required)
  - `ticket_code` (string, required, unique)
  - `delivery_status` (enum: `pending`, `sent`, `failed`)
  - `delivered_at` (ISO timestamp, optional)
  - `delivery_channel` (enum: `email`, `download`)
  - `resend_count` (integer, required, default `0`)
- Validation Rules:
  - Exactly one active ticket per `attendance_registration_id`.
  - `delivered_at` is required when `delivery_status` is `sent`.
  - Ticket resend increments `resend_count` without creating a new payment attempt.
