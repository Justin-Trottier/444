# Data Model: UC-01 Use Case Documentation

## Entities

### Use Case
- **Identifier**: UC-XX (two-digit numbering)
- **File**: `UC-XX.md` stored at repository root
- **Purpose**: Describes user goal, steps, and outcomes

### Acceptance Test
- **Identifier**: UC-XX-AT (matches use case number)
- **File**: `UC-XX-AT.md` stored at repository root
- **Purpose**: Defines acceptance criteria that map to each use case step

## Relationships

- One Use Case has one Acceptance Test document.
- Each Use Case step must map to at least one Acceptance Test entry.

## Validation Rules

- Use case identifiers must be two-digit numbers (e.g., UC-01).
- Acceptance test identifiers must mirror the use case identifier.
- Use case and acceptance test updates must be in the same change set.

## State Transitions

- Draft → Ready (author marks Ready) → Implemented
