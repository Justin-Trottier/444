# Implementation Plan: Pay for Attendance

**Branch**: `012-pay-for-attendance` | **Date**: 2026-02-27 | **Spec**: [/home/just7/444/444/specs/012-pay-for-attendance/spec.md](/home/just7/444/444/specs/012-pay-for-attendance/spec.md)
**Input**: Feature specification from `/specs/012-pay-for-attendance/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

Implement UC-12 so authorized users can pay conference attendance fees, receive tickets on successful payment, handle declines with retry, and enforce duplicate-purchase protection with auditable outcomes.

## Technical Context

**Language/Version**: JavaScript (ES2020), HTML5, CSS3  
**Primary Dependencies**: Vanilla web stack only; payment gateway integration via `fetch`; Supabase REST API via `fetch`  
**Storage**: Supabase Postgres (payment, registration, and ticket metadata)  
**Testing**: npm test && npm run lint  
**Target Platform**: Modern desktop and mobile web browsers
**Project Type**: web application (single project)  
**Performance Goals**: 95% of successful payment flows complete ticket issuance in under 6 seconds  
**Constraints**: MVC separation required; no direct DB calls from views/controllers; no ticket on declined payment; duplicate charge prevention required; currency policy is USD  
**Scale/Scope**: UC-12 payment workflow only (pay, confirm, ticket, decline/retry, duplicate block, resend)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- [x] `UC-XX.md` source use cases are identified for this feature.
  - Evidence: `UC-12.md`
- [x] `UC-XX-AT.md` acceptance tests are identified and mapped to user stories.
  - Evidence: `UC-12-AT.md` (TC-27..TC-33)
- [x] Architecture is MVC using vanilla HTML/CSS/JavaScript (ES2020) only.
  - Evidence: spec Architecture Constraints section
- [x] Source and test paths are rooted in `src/` and `tests/`.
  - Evidence: planned structure below
- [x] Data/storage access follows explicit service/model boundaries (no direct DB or storage calls from views/controllers).
  - Evidence: controller -> service -> model flow in design artifacts
- [x] Validation command `npm test && npm run lint` is defined and runnable.
  - Evidence: project command baseline in AGENTS.md

## Project Structure

### Documentation (this feature)

```text
specs/012-pay-for-attendance/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── attendance-payment-api.yaml
└── tasks.md
```

### Source Code (repository root)

```text
src/
├── controllers/
│   └── attendance-payment-controller.js
├── models/
│   └── attendance-payment-model.js
├── views/
│   ├── attendance-payment.html
│   └── attendance-payment.css
├── services/
│   └── attendance-payment-service.js
└── lib/
    └── attendance-payment-validator.js

tests/
├── acceptance/
│   └── uc-12-pay-for-attendance.test.js
├── integration/
│   └── attendance-payment-flow.test.js
└── unit/
    └── attendance-payment-validator.test.js
```

**Structure Decision**: Single-project MVC structure under `src/` with acceptance/integration/unit tests under `tests/`, consistent with CMS project standards.

## Phase 0: Research Summary

- Chosen payment policy: persist confirmation only for approved transactions and never issue ticket on decline.
- Chosen retry policy: each retry creates a new payment attempt linked to the same registration intent until one success exists.
- Chosen duplicate policy: block additional purchase attempts once an active paid registration exists while supporting ticket resend.

## Phase 1: Design Summary

- Data model defines `AttendancePaymentAttempt`, `AttendanceRegistration`, and `AttendanceTicket`.
- Contract defines `POST /api/attendance/pay` plus `POST /api/attendance/ticket/resend` with explicit decline, duplicate, and currency outcomes.
- Quickstart maps implementation and verification steps to TC-27 through TC-33.

## Constitution Check (Post-Design)

- [x] Use-case and acceptance-test traceability is preserved in all artifacts.
- [x] MVC boundaries are explicit in structure and quickstart workflow.
- [x] Test-first acceptance coverage from `UC-12-AT.md` is captured.
- [x] Supabase access is constrained to model/service layers.
- [x] `npm test && npm run lint` remains the quality gate.

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| None | N/A | N/A |
