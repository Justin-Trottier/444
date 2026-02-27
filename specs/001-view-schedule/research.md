# Research: Pay for Attendance (UC-12)

## Decision 1: Test Runner

- **Decision**: Use the existing `npm test` configuration as the test runner for unit and integration tests.
- **Rationale**: The repo already defines `npm test` as the standard command; using the configured runner avoids introducing new tooling.
- **Alternatives considered**: Adopting a new framework (e.g., Jest or Mocha) was not selected because the current project setup is unknown and adding tooling would expand scope.

## Decision 2: Performance Target for Payment Submission

- **Decision**: 95% of payment submissions complete in under 5 seconds.
- **Rationale**: This aligns with typical user expectations for web payments while remaining feasible for gateway interactions.
- **Alternatives considered**: A stricter sub-2-second target was rejected because external gateway latency is variable.

## Decision 3: Scale/Scope Assumptions

- **Decision**: Support up to 10,000 registered users and 1,000 concurrent payment attempts during peak.
- **Rationale**: These bounds are reasonable for a single conference event and provide enough headroom for peak registration windows.
- **Alternatives considered**: Higher-scale targets (100k+ users) were not selected due to lack of evidence for that scale.
