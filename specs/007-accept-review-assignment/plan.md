# Implementation Plan: Accept Review Assignment

**Branch**: `007-accept-review-assignment` | **Date**: 2026-02-27 | **Spec**: [/home/just7/444/444/specs/007-accept-review-assignment/spec.md](/home/just7/444/444/specs/007-accept-review-assignment/spec.md)
**Input**: Feature specification from `/specs/007-accept-review-assignment/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

Implement UC-07 so referees can accept review invitations and receive assigned papers while the system enforces the three-reviewer rule by notifying the editor whenever accepted reviewers exceed three.

## Technical Context

**Language/Version**: JavaScript (ES2020), HTML5, CSS3  
**Primary Dependencies**: Vanilla web stack only; Supabase REST API via `fetch`  
**Storage**: Supabase Postgres (review metadata)  
**Testing**: npm test && npm run lint  
**Target Platform**: Modern desktop and mobile web browsers
**Project Type**: web application (single project)  
**Performance Goals**: 95% of invitation acceptance flows complete in under 5 seconds  
**Constraints**: MVC separation required; no direct DB calls from views/controllers; acceptance remains committed even when reviewer count exceeds 3; editor must be notified on overflow  
**Scale/Scope**: UC-07 acceptance flow only (main success + overflow alert extension)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- [x] `UC-XX.md` source use cases are identified for this feature.
  - Evidence: `UC-07.md`
- [x] `UC-XX-AT.md` acceptance tests are identified and mapped to user stories.
  - Evidence: `UC-07-AT.md` (TC-18 through TC-19)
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
specs/007-accept-review-assignment/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── invitation-acceptance-api.yaml
└── tasks.md
```

### Source Code (repository root)

```text
src/
├── controllers/
│   └── review-assignment-controller.js
├── models/
│   └── review-assignment-model.js
├── views/
│   ├── accept-review-assignment.html
│   └── accept-review-assignment.css
├── services/
│   └── review-assignment-service.js
└── lib/
    └── reviewer-limit-policy.js

tests/
├── acceptance/
│   └── uc-07-accept-review-assignment.test.js
├── integration/
│   └── review-assignment-acceptance-flow.test.js
└── unit/
    └── reviewer-limit-policy.test.js
```

**Structure Decision**: Single-project MVC structure under `src/` with acceptance/integration/unit tests under `tests/`, consistent with CMS project standards.

## Phase 0: Research Summary

- Chosen overflow handling: keep acceptance committed and emit an editor alert when accepted reviewer count is greater than 3.
- Chosen sequencing: validate invitation state first, then persist acceptance, then evaluate reviewer count and alert.
- Chosen feedback model: provide referee confirmation that acceptance succeeded and indicate whether overflow alert was triggered.

## Phase 1: Design Summary

- Data model defines `ReviewInvitationAcceptance`, `PaperReviewerCountSnapshot`, and `ReviewerLimitAlert`.
- Contract defines `POST /api/review-invitations/{invitationId}/accept` with success, overflow-notified success, invalid invitation, and auth failure outcomes.
- Quickstart maps implementation and test steps directly to TC-18 and TC-19.

## Constitution Check (Post-Design)

- [x] Use-case and acceptance-test traceability is preserved in all artifacts.
- [x] MVC boundaries are explicit in structure and quickstart workflow.
- [x] Test-first acceptance coverage from `UC-07-AT.md` is captured.
- [x] Supabase access is constrained to model/service layers.
- [x] `npm test && npm run lint` remains the quality gate.

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| None | N/A | N/A |
