# Quickstart: Pay for Attendance (UC-12)

## Overview

This feature enables authorized users to pay a fixed registration fee and receive a ticket by email.

## Preconditions

- An authorized user account exists.
- A payment gateway is available for transaction processing.

## Manual Verification Steps

1. Log in as an authorized user who has not registered.
2. Navigate to the conference registration page.
3. Enter valid card details and submit payment.
4. Confirm the success message and verify ticket email with PDF attachment.
5. Attempt to pay again and confirm the "already registered" message.
6. Trigger a ticket resend and confirm a second email is received.

## Decline Flow Check

1. Use a card that will be declined.
2. Submit payment and confirm the generic failure message with retry guidance.
3. Retry with valid details and confirm ticket delivery.
