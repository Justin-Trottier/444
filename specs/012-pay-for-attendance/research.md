# Research: Pay for Attendance

## Decision 1: Payment Attempt Lifecycle

- Decision: Record every payment attempt with explicit status (`approved`, `declined`, `error`) and only promote to paid registration on approval.
- Rationale: Supports auditability and clean retry behavior after declines without issuing tickets incorrectly.
- Alternatives considered: Store only successful payments (rejected because decline/retry diagnostics and fraud review need full attempt history).

## Decision 2: Ticket Issuance Timing

- Decision: Issue ticket only after successful payment confirmation is persisted.
- Rationale: Ensures no ticket can exist without durable proof of payment.
- Alternatives considered: Generate ticket immediately after gateway approval before persistence (rejected because storage failures would create orphan tickets).

## Decision 3: Duplicate Purchase Guard

- Decision: Enforce a uniqueness guard on paid registration per user and conference before charging.
- Rationale: Prevents duplicate charges and aligns with TC-30.
- Alternatives considered: Allow multiple charges with manual refund flow (rejected as high-risk and poor user experience).

## Decision 4: Currency Enforcement

- Decision: Accept only USD at API boundary and return clear error for unsupported currency inputs.
- Rationale: Matches UC-12 open issue and TC-33 while keeping billing deterministic.
- Alternatives considered: Dynamic multi-currency conversion (rejected because no confirmed exchange-rate governance is in scope).
