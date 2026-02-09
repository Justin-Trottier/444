# Phase 0 Research: Submit Manuscript

## Decision 1: Storage Approach

- **Decision**: Use Supabase Postgres for submission metadata and Supabase Storage for manuscript files.
- **Rationale**: Aligns with the required Supabase platform and keeps large binaries out of relational tables.
- **Alternatives considered**: Store files directly in Postgres (rejected due to size/management overhead).

## Decision 2: LaTeX Submission Packaging

- **Decision**: Accept either a single `.tex` file or a `.zip` archive containing LaTeX sources.
- **Rationale**: Covers common author workflows while keeping validation rules straightforward.
- **Alternatives considered**: `.tex` only; `.zip` only.

## Decision 3: File Size Limit Interpretation

- **Decision**: Enforce the 7MB limit on the uploaded file only.
- **Rationale**: Matches UC-04 and user expectations for upload validation.
- **Alternatives considered**: Combined metadata + file; per-file-type limits.

## Decision 4: Email Validation Strictness

- **Decision**: Standard email format validation (common pattern, no domain existence checks).
- **Rationale**: Avoids false negatives while catching obvious mistakes.
- **Alternatives considered**: Strict validation with DNS checks; no validation.

## Decision 5: Home Page Status Display

- **Decision**: Show submission status as "Submitted" with a timestamp.
- **Rationale**: Satisfies the scenario without adding lifecycle scope.
- **Alternatives considered**: Full lifecycle status; no status display.

## Decision 6: Access Control

- **Decision**: Only authenticated Authors can submit manuscripts.
- **Rationale**: Matches UC-04 primary actor and keeps scope aligned.
- **Alternatives considered**: Any authenticated user; authors and admins.

## Decision 7: Scale/Scope Assumptions

- **Decision**: Plan for up to 10,000 submissions per submission window with peak 200 concurrent submitters.
- **Rationale**: Reasonable for a medium-sized academic conference and sufficient for sizing validation and storage workflows.
- **Alternatives considered**: No stated scale (rejected due to planning ambiguity).

## Decision 8: Testing Approach

- **Decision**: Use browser-based functional tests written in vanilla JS plus a manual test checklist for validation scenarios.
- **Rationale**: Meets test-first commitment without adding frameworks or build tooling.
- **Alternatives considered**: Introduce a test framework (rejected due to stack constraints).
