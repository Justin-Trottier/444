# Implementation Plan: User Login

**Branch**: `002-login-user` | **Date**: 2026-02-27 | **Spec**: [/home/just7/444/444/specs/002-login-user/spec.md](/home/just7/444/444/specs/002-login-user/spec.md)
**Input**: Feature specification from `/specs/002-login-user/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

Deliver UC-02 login so registered users can authenticate with valid credentials,
reach their home page, and receive clear denial feedback for invalid credentials.

## Technical Context

**Language/Version**: JavaScript (ES2020), HTML5, CSS3  
**Primary Dependencies**: Vanilla web stack only; Supabase REST API via `fetch`  
**Storage**: Supabase Postgres (user metadata and credential checks)  
**Testing**: npm test && npm run lint  
**Target Platform**: Modern desktop and mobile web browsers
**Project Type**: web application (single project)  
**Performance Goals**: 95% of valid logins complete in under 30 seconds  
**Constraints**: MVC separation required; `src/` and `tests/` only; shared
invalid-credentials response on failures  
**Scale/Scope**: UC-02 login flow only (happy path + invalid password + unknown
username)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- [x] `UC-XX.md` source use cases are identified for this feature.
  - Evidence: `UC-02.md`
- [x] `UC-XX-AT.md` acceptance tests are identified and mapped to user stories.
  - Evidence: `UC-02-AT.md` (TC-05 through TC-07)
- [x] Architecture is MVC using vanilla HTML/CSS/JavaScript (ES2020) only.
  - Evidence: spec Architecture Constraints section
- [x] Source and test paths are rooted in `src/` and `tests/`.
  - Evidence: planned structure below
- [x] Data/storage access follows explicit service/model boundaries (no direct
      DB or storage calls from views/controllers).
  - Evidence: controller -> service -> model/repository flow in design artifacts
- [x] Validation command `npm test && npm run lint` is defined and runnable.
  - Evidence: project command baseline in AGENTS.md

## Project Structure

### Documentation (this feature)

```text
specs/002-login-user/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── login-api.yaml
└── tasks.md
```

### Source Code (repository root)

```text
src/
├── controllers/
│   └── login-controller.js
├── models/
│   └── user-model.js
├── views/
│   ├── login.html
│   └── login.css
├── services/
│   └── auth-service.js
└── lib/
    └── validation.js

tests/
├── acceptance/
│   └── uc-02-login.test.js
├── integration/
│   └── login-flow.test.js
└── unit/
    └── auth-validation.test.js
```

**Structure Decision**: Single-project MVC structure under `src/` with
acceptance/integration/unit testing under `tests/` to match constitution and
existing project conventions.

## Phase 0: Research Summary

- Chosen login UX pattern: simple username/password form with deterministic
  error display and preserved inputs (except password) after failure.
- Chosen credential failure policy: return a shared invalid-credentials response
  for wrong password and unknown username.
- Chosen redirect policy: users land on their role home page immediately after
  successful authentication.

## Phase 1: Design Summary

- Data model defines `UserAccount`, `LoginAttempt`, and `AuthenticatedSession`
  with validation and state transitions.
- Contract defines `POST /api/login` request/response behavior for success and
  authentication failure outcomes.
- Quickstart defines local implementation and test workflow for UC-02.

## Constitution Check (Post-Design)

- [x] Use-case and acceptance-test traceability is preserved in all artifacts.
- [x] MVC boundaries are explicit in structure and quickstart workflow.
- [x] Test-first acceptance coverage from `UC-02-AT.md` is captured.
- [x] Supabase boundary discipline is enforced via service/model boundaries.
- [x] `npm test && npm run lint` remains the quality gate.

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| None | N/A | N/A |
