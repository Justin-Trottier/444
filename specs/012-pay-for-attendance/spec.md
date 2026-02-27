# Feature Specification: Pay for Attendance

**Feature Branch**: `012-pay-for-attendance`  
**Created**: 2026-02-27  
**Status**: Draft  
**Input**: User description: "UC-12.md"

## Use Case Traceability *(mandatory)*

- Source use case files: `UC-12.md`
- Source acceptance test files: `UC-12-AT.md`
- Traceability notes: User stories and requirements map to UC-12 main success flow for payment and ticket delivery, plus extension flow 4a for decline/retry and acceptance coverage from TC-27 through TC-33.

## Architecture Constraints *(mandatory)*

- Implementation MUST use MVC architecture.
- UI stack MUST be vanilla HTML5, CSS3, and JavaScript (ES2020).
- Production code MUST be placed under `src/`; tests MUST be placed under `tests/`.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Complete Ticket Purchase (Priority: P1)

As an authorized attendee, I want to pay the conference fee so I receive a valid attendance ticket.

**Why this priority**: Successful payment and ticket issuance are the core UC-12 outcome.

**Independent Test**: Submit valid card data, confirm successful charge, persisted payment confirmation, and ticket delivery.

**Acceptance Scenarios**:

1. **Given** an authorized user has not yet purchased attendance, **When** they submit valid payment details, **Then** the system processes payment, stores confirmation, and sends a ticket.
2. **Given** a payment is approved by the gateway, **When** processing completes, **Then** the stored confirmation includes the gateway transaction identifier.

---

### User Story 2 - Handle Decline and Retry (Priority: P2)

As an authorized attendee, I want clear failure feedback and the ability to retry after a declined payment.

**Why this priority**: Decline handling is explicitly required in UC-12 extension 4a and prevents user dead ends.

**Independent Test**: Simulate decline, verify no ticket issued and error shown; retry with valid payment and verify success.

**Acceptance Scenarios**:

1. **Given** a payment attempt is declined, **When** the response returns, **Then** the system shows a decline message and does not issue a ticket.
2. **Given** a previous attempt was declined, **When** the user retries with valid card data, **Then** payment succeeds and the ticket is sent.

---

### User Story 3 - Enforce Registration Integrity (Priority: P3)

As the CMS, I want to prevent duplicate paid registrations and support ticket resend for already-paid users.

**Why this priority**: This protects billing integrity while still supporting user recovery actions from acceptance tests.

**Independent Test**: Attempt second purchase after success and verify block; request ticket resend and verify re-delivery without new charge.

**Acceptance Scenarios**:

1. **Given** a user already has a paid attendance record, **When** they attempt another purchase, **Then** the system blocks payment and shows an already-registered message.
2. **Given** a user completed payment, **When** they request ticket resend, **Then** the system resends the existing ticket without creating a new payment record.
3. **Given** a non-USD payment submission is attempted, **When** payment is processed, **Then** the system rejects or normalizes to USD with explicit user-visible confirmation.

### Edge Cases

- What happens when the payment gateway approves a charge but confirmation storage fails?
- What happens when ticket email delivery fails after payment is confirmed?
- What happens when duplicate submits occur from double-click or network retry during payment?
- What happens when currency input is missing or unsupported?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The system MUST allow only authorized users to access attendance payment.
- **FR-002**: The system MUST display the conference attendance fee before payment submission.
- **FR-003**: The system MUST capture and validate required credit card payment inputs before gateway submission.
- **FR-004**: The system MUST process payment through the configured payment gateway.
- **FR-005**: The system MUST store successful payment confirmation including gateway transaction ID.
- **FR-006**: The system MUST issue and send a ticket to the user after successful payment confirmation storage.
- **FR-007**: The system MUST display clear failure messaging when payment is declined and MUST NOT issue a ticket on declined payment.
- **FR-008**: The system MUST allow retry after decline without requiring account re-registration.
- **FR-009**: The system MUST prevent duplicate paid registrations for the same user and conference.
- **FR-010**: The system MUST support ticket resend for users with existing successful payment records.
- **FR-011**: The system MUST enforce USD currency policy by rejecting unsupported currency input or explicitly normalizing to USD with user-visible confirmation.
- **FR-012**: The system MUST maintain auditable payment and ticket-delivery status for each purchase attempt.

### Key Entities *(include if feature involves data)*

- **AttendancePaymentAttempt**: Represents a single payment submission with request payload, gateway response, and attempt outcome.
- **AttendanceRegistration**: Represents a successful paid registration for a specific user and conference.
- **AttendanceTicket**: Represents the issued ticket artifact and delivery lifecycle for a successful registration.

## Assumptions

- Conference fee value is published by the University and available to the CMS at payment time.
- A payment gateway integration endpoint is already available to the system.
- Ticket delivery uses existing CMS notification/email infrastructure.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of approved gateway payments persist a confirmation record with transaction ID.
- **SC-002**: 100% of declined payments produce no ticket issuance and show explicit failure feedback.
- **SC-003**: 100% of successful payments generate a ticket and initiate ticket delivery.
- **SC-004**: 100% of duplicate purchase attempts after success are blocked from creating additional charges.
