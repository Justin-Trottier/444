<!--
Sync Impact Report
- Version change: template (unversioned) -> 1.0.0
- Modified principles:
  - PRINCIPLE_1_NAME -> I. Use-Case-Driven Delivery
  - PRINCIPLE_2_NAME -> II. MVC with Vanilla Web Stack
  - PRINCIPLE_3_NAME -> III. Deterministic Repository Structure
  - PRINCIPLE_4_NAME -> IV. Acceptance-Test-First Validation
  - PRINCIPLE_5_NAME -> V. Supabase Boundary Discipline
- Added sections:
  - Implementation Standards
  - Workflow & Review Standards
- Removed sections:
  - Placeholder section SECTION_2_NAME
  - Placeholder section SECTION_3_NAME
- Templates requiring updates:
  - ✅ .specify/templates/plan-template.md
  - ✅ .specify/templates/spec-template.md
  - ✅ .specify/templates/tasks-template.md
  - ⚠ pending: .specify/templates/commands/*.md (directory not present)
- Follow-up TODOs:
  - None
-->

# 493 CMS Constitution

## Core Principles

### I. Use-Case-Driven Delivery
Every feature specification MUST map to existing use-case files named `UC-XX.md`
and acceptance test files named `UC-XX-AT.md`. New behavior MUST cite the source
use case(s), and each requirement MUST be traceable to one or more acceptance
tests. This keeps delivery aligned with explicit business flows and prevents
unscoped implementation work.

### II. MVC with Vanilla Web Stack
The CMS application MUST be implemented with MVC architecture using only vanilla
HTML5, CSS3, and JavaScript (ES2020). No frontend framework abstractions are
allowed in core UI rendering, routing, or state handling. This preserves
transparency and keeps implementation consistent with course and project
constraints.

### III. Deterministic Repository Structure
All production code MUST reside under `src/`, and all automated tests MUST reside
under `tests/`. MVC responsibilities MUST be separated into clear paths such as
`src/models`, `src/views`, and `src/controllers` (or equivalent explicit naming).
This reduces onboarding cost and ensures predictable code navigation.

### IV. Acceptance-Test-First Validation
For each implemented use case, tests derived from `UC-XX-AT.md` MUST exist before
feature completion and MUST fail at least once prior to final implementation.
Merges are blocked unless the full suite passes via `npm test && npm run lint`.
This enforces verifiable behavior and protects against regressions.

### V. Supabase Boundary Discipline
Persistence and file storage integrations MUST use Supabase Postgres/Storage
interfaces through explicit service boundaries. Controllers and views MUST NOT
perform direct data-access calls; they interact through model/service layers.
This keeps data operations auditable and prevents tight coupling.

## Implementation Standards

- Language/runtime MUST be JavaScript (ES2020) with vanilla HTML5/CSS3.
- Feature directories MUST preserve MVC boundaries and avoid mixed concerns.
- API/storage access MUST use `fetch`-based integrations compatible with existing
  Supabase usage in project guidelines.
- Naming for use-case artifacts MUST remain `UC-XX.md` and `UC-XX-AT.md`.

## Workflow & Review Standards

- Plan and spec artifacts MUST include a Constitution Check that explicitly
  validates all five Core Principles.
- Task lists MUST include traceability tasks linking each user story to relevant
  `UC-XX` and `UC-XX-AT` artifacts.
- Code review MUST verify architecture boundaries (MVC), test evidence, and
  repository structure compliance before approval.
- Any exception MUST include written justification and an approved migration path
  back to compliance.

## Governance

This constitution is the highest-priority engineering policy for this repository.
When conflicts exist, this document overrides plan/spec/task conventions until
those templates are updated.

Amendments require:
- A pull request that includes proposed text changes and rationale.
- Explicit impact analysis covering templates, tasks, and runtime guidance docs.
- Approval by project maintainers before merge.

Versioning policy follows Semantic Versioning for governance:
- MAJOR: Removes or redefines a principle in a backward-incompatible way.
- MINOR: Adds a new principle/section or materially expands required practices.
- PATCH: Clarifications, wording improvements, and non-semantic refinements.

Compliance review is required for every feature PR. Reviewers MUST confirm the
Constitution Check is complete and that evidence is present for use-case
traceability, MVC compliance, and passing tests.

**Version**: 1.0.0 | **Ratified**: 2026-02-27 | **Last Amended**: 2026-02-27
