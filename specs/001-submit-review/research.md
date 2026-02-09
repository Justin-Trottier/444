# Research: Submit Review (Paper Evaluation)

## Decision 1: Text Field Validation

- **Decision**: Block markup or script content; allow normal punctuation.
- **Rationale**: Prevents unsafe or malformed content while preserving natural review language.
- **Alternatives considered**: Allow any Unicode characters; restrict to letters/numbers only.

## Decision 2: Submission Finality

- **Decision**: Reviews are final once submitted (no resubmission after success).
- **Rationale**: Avoids conflicting versions and aligns with a clear, auditable review state.
- **Alternatives considered**: Allow resubmission until deadline; allow resubmission anytime.

## Decision 3: Deadline Enforcement

- **Decision**: Block submission after the review deadline.
- **Rationale**: Supports predictable editorial workflows and review phase closure.
- **Alternatives considered**: Allow submissions anytime; allow a grace period.

## Decision 4: Scale Assumptions

- **Decision**: Plan for a single conference instance with up to 10,000 papers and 50,000 reviews.
- **Rationale**: Represents a large-but-common conference workload without over-engineering.
- **Alternatives considered**: Smaller single-event scale; multi-conference or multi-tenant scale.
