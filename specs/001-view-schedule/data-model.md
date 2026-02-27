# Data Model: Pay for Attendance (UC-12)

## Entities

### User

- **Purpose**: Authorized attendee who can register and pay.
- **Key Fields**:
  - `user_id` (unique identifier)
  - `email`
  - `status` (authorized or not)

### Registration

- **Purpose**: Represents a user's paid attendance status and links to ticket issuance.
- **Key Fields**:
  - `registration_id` (unique identifier)
  - `user_id` (FK to User)
  - `status` (pending, paid, declined)
  - `created_at`
- **Rules**:
  - One registration per user for the conference.
  - Duplicate purchase attempts are blocked.

### PaymentConfirmation

- **Purpose**: Stores payment confirmation data from the gateway.
- **Key Fields**:
  - `payment_confirmation_id` (unique identifier)
  - `registration_id` (FK to Registration)
  - `gateway_transaction_id` (required)
  - `status` (succeeded, declined)
  - `amount`
  - `currency` (USD)
  - `created_at`

### Ticket

- **Purpose**: Email-delivered PDF proving attendance purchase.
- **Key Fields**:
  - `ticket_id` (unique identifier)
  - `registration_id` (FK to Registration)
  - `delivery_status` (sent, resend_requested)
  - `sent_at`

## Relationships

- User 1 — 1 Registration
- Registration 1 — 1 PaymentConfirmation (latest successful or declined attempt stored)
- Registration 1 — 1 Ticket

## State Transitions

- Registration: `pending` → `paid` when payment succeeds.
- Registration: `pending` → `declined` when payment fails.
- Ticket: `sent` remains until a resend request sets `resend_requested`, then returns to `sent` after delivery.
