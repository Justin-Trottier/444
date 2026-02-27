# Feature Specification: Pay for Attendance (UC-12)

**Feature Branch**: `001-view-schedule`  
**Created**: 2026-02-10  
**Status**: Draft  
**Input**: User description: "UC-12.md and UC-12-AT.md"

## Clarifications

### Session 2026-02-10

- Q: Ticket quantity per user account? → A: One paid ticket per user account for the conference.
- Q: Ticket delivery format? → A: Email ticket with PDF attachment.
- Q: Payment retry behavior after decline? → A: Allow unlimited retries or abandon the transaction.
- Q: Who can access payment flow? → A: Only logged-in, authorized users can access payment.
- Q: Payment confirmation identifier? → A: Store the payment gateway transaction ID.
- Q: Registration fee structure? → A: Single fixed fee for all attendees.
- Q: Payment currency? → A: Single currency (USD).
- Q: Ticket resend policy? → A: User can request resend anytime.
- Q: Duplicate payment prevention? → A: Block duplicate purchases and show "already registered."
- Q: Payment failure messaging? → A: Show a generic failure message with retry guidance.

## Use Cases *(mandatory)*

- **Use Cases**: UC-12.md
- **Acceptance Tests**: UC-12-AT.md

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Pay for Conference Attendance (Priority: P1)

An authorized attendee pays the registration fee and receives a ticket by email.

**Why this priority**: This is the primary value delivered by UC-12.

**Independent Test**: Can be fully tested by completing a payment with a valid card and verifying ticket delivery.

**Acceptance Scenarios**:

1. **Given** an authorized user who has not registered, **When** they submit valid payment details, **Then** the payment is processed, a confirmation is stored, and a ticket is emailed.
2. **Given** an authorized user with insufficient funds, **When** they submit payment, **Then** the transaction is declined, no ticket is issued, and a retry guidance message is shown.

### User Story 2 - Retry After Decline (Priority: P2)

An authorized attendee can retry payment after a decline or abandon the attempt.

**Why this priority**: Reduces failed registrations without requiring support intervention.

**Independent Test**: Can be fully tested by declining once and retrying successfully.

**Acceptance Scenarios**:

1. **Given** a declined payment attempt, **When** the user retries with valid details, **Then** the payment succeeds and the ticket is sent.

### User Story 3 - Resend Ticket (Priority: P3)

An authorized attendee can request their ticket email be resent at any time after purchase.

**Why this priority**: Minimizes support load and ensures access to the ticket.

**Independent Test**: Can be fully tested by completing a purchase and triggering a resend.

**Acceptance Scenarios**:

1. **Given** a completed purchase, **When** the user requests a resend, **Then** the ticket email is sent again.

### Edge Cases

- What happens when a user who already purchased a ticket attempts to pay again?
- How does the system handle payment gateway errors that do not return a decline reason?

## Acceptance Tests *(generated)*

### Functional Test Scenarios

| Test Case ID | Scenario | Preconditions | Steps | Expected Result |
| :---- | :---- | :---- | :---- | :---- |
| **TC-27** | **Successful Ticket Purchase** | User is authorized/registered; Valid credit card available. | 1. User selects "Attend Conference". 2. Enter valid credit card details. 3. Submit payment. | 1. Payment is processed successfully. 2. Payment confirmation is stored in the system. 3. A ticket is generated and sent to the user. |
| **TC-28** | **Payment Declined** | User is authorized; Credit card has insufficient funds. | 1. User selects "Attend Conference". 2. Enter card details. 3. Submit payment. | 1. System/gateway declines the transaction. 2. No ticket is generated. 3. Error message displayed to the user. |
| **TC-29** | **Retry After Decline** | User is authorized; first payment attempt declined. | 1. Retry payment with valid details. 2. Submit payment. | 1. Payment succeeds. 2. Ticket is sent by email with PDF attachment. |
| **TC-30** | **Duplicate Purchase Blocked** | User already purchased a ticket. | 1. Attempt to pay again. | 1. Purchase is blocked. 2. "Already registered" message shown. |
| **TC-31** | **Ticket Resend** | User has completed purchase. | 1. Request ticket resend. | 1. Ticket email is resent. |
| **TC-32** | **Payment Confirmation Stored** | User submits valid payment. | 1. Complete payment. | 1. Gateway transaction ID is stored as confirmation. |
| **TC-33** | **Currency Enforcement** | User attempts non-USD payment. | 1. Submit non-USD currency. | 1. Payment is rejected or normalized to USD with user-visible confirmation. |

### Coverage Notes

- Tests are aligned to UC-12 Main Success Scenario and Extension 4a.
- Scenarios from UC-12 (Sarah/John) are covered by TC-27 and TC-28.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST allow an authorized user to purchase exactly one paid ticket per user account for the conference.
- **FR-002**: System MUST deliver the ticket by email with a PDF attachment after successful payment.
- **FR-003**: System MUST allow users to retry payment after a decline or abandon the transaction.
- **FR-004**: System MUST restrict the payment flow to logged-in, authorized users.
- **FR-005**: System MUST store the payment gateway transaction ID as the payment confirmation.
- **FR-006**: System MUST apply a single fixed registration fee for all attendees.
- **FR-007**: System MUST charge the registration fee in USD only.
- **FR-008**: System MUST allow users to request the ticket email be resent at any time after purchase.
- **FR-009**: System MUST prevent duplicate purchases per user and show an "already registered" message.
- **FR-010**: System MUST display a generic payment failure message that includes retry guidance.

## Testing Commitment *(mandatory)*

- **Testing Required**: Yes
- **Required Test Types**: unit, integration
- **Test Scope Notes**: Critical payment flow, decline and retry behavior, ticket delivery and resend.

## Architecture & Stack Constraints *(mandatory)*

- **Architecture**: MVC
- **Frontend Stack**: Vanilla HTML, CSS, JavaScript
- **Exceptions/Justifications**: None

### Key Entities

- **User**: Authorized attendee with a single registration eligibility.
- **Registration**: Represents a user's paid attendance status and ticket issuance.
- **Payment Confirmation**: Stores the payment gateway transaction ID and payment status.
- **Ticket**: Email-delivered PDF tied to a registration.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 95% of authorized users can complete payment and receive a ticket on first attempt.
- **SC-002**: Users receive the ticket email within 2 minutes of successful payment.
- **SC-003**: Duplicate purchase attempts are prevented 100% of the time for a registered user.
