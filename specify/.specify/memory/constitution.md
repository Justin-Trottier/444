<!-- Sync Impact Report
- Version change: 0.1.0 → 0.2.0
- Modified principles: Spec-First Delivery; User Story Independence; Traceability & File-Path Specificity; Explicit Testing Commitment; Simplicity & Incremental Scope
- Added principles: Use Case File Standard; MVC + Vanilla Web Stack
- Added sections: None
- Removed sections: None
- Templates requiring updates: ✅ updated `.specify/templates/plan-template.md`; ✅ updated `.specify/templates/spec-template.md`; ✅ updated `.specify/templates/tasks-template.md`; ⚠ pending `.specify/templates/commands/*.md` (directory not found); ⚠ pending runtime guidance docs (none found)
- Follow-up TODOs: TODO(RATIFICATION_DATE): original adoption date not found in repo
-->
# Specify Constitution

## Core Principles

### Spec-First Delivery
Every feature MUST begin with a completed `spec.md` and `plan.md` in
`specs/[###-feature-name]/` before implementation starts. Any material change
to scope or behavior MUST update the spec and plan first. This preserves a
single, stable source of truth for delivery decisions.

### User Story Independence
User stories MUST be prioritized and independently testable, with clear
acceptance scenarios. Each story must deliver standalone value such that it can
ship as an MVP increment. This enables incremental delivery and reduces risk.

### Traceability & File-Path Specificity
Requirements and decisions MUST map to concrete tasks, and tasks MUST include
exact file paths. Story IDs (US1, US2, etc.) and requirement IDs (FR-###) must
be referenced wherever work is planned or executed. This keeps work auditable
and actionable.

### Explicit Testing Commitment
Every feature spec MUST explicitly declare whether tests are required. If tests
are required, they MUST be written first and demonstrate failure before
implementation, and the plan/tasks MUST include a test strategy. This ensures
quality without assuming tests where the spec does not demand them.

### Use Case File Standard
Use cases MUST be documented in `UC-XX.md`, and their acceptance tests MUST be
documented in `UC-XX-AT.md`. These files MUST be referenced from the feature
spec and plan, and kept in sync with any scope changes. This preserves clear
traceability between requirements and acceptance criteria.

### MVC + Vanilla Web Stack
The CMS application MUST follow an MVC architecture and be implemented using
vanilla HTML, CSS, and JavaScript only. Frameworks, build tools, or additional
libraries require explicit justification in the plan and governance approval.
This keeps delivery lightweight and aligned with the platform constraints.

### Simplicity & Incremental Scope
Prefer the smallest viable change that satisfies the spec. New frameworks,
services, or architectural layers MUST be justified in the plan, and any
complexity violations must be recorded in the plan's complexity tracking table.
This keeps the system lean and maintainable.

## Documentation & Templates
Project artifacts MUST use the templates in `.specify/templates/`. Generated
docs MUST resolve placeholders before delivery, and all feature work MUST live
under `specs/[###-feature-name]/` with consistent naming. Use case files must
use the `UC-XX.md` and `UC-XX-AT.md` naming convention. If the constitution
changes, dependent templates MUST be updated to match.

## Workflow & Reviews
The Implementation Plan MUST include a Constitution Check gate before Phase 0
research and re-check after Phase 1 design. Reviews MUST verify compliance with
this constitution, including traceability and testing commitments. If a
principle is violated, the plan must document the exception and the simpler
alternative that was rejected.

## Governance
This constitution supersedes all other practices and templates.

- Amendments MUST be documented in `.specify/memory/constitution.md`, include a
  Sync Impact Report, and update dependent templates as required.
- Versioning follows semantic versioning: MAJOR for incompatible governance or
  principle removals/redefinitions, MINOR for new principles/sections or
  material expansions, PATCH for clarifications and wording-only changes.
- Compliance MUST be checked during planning and review; any exception requires
  explicit justification in the plan.

**Version**: 0.2.0 | **Ratified**: TODO(RATIFICATION_DATE): original adoption date not found in repo | **Last Amended**: 2026-02-04
