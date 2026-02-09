# Research: Assign Referee

**Feature**: Assign Referee
**Date**: 2026-02-09

## Decision 1

**Decision**: Use MVC with vanilla HTML/CSS/JavaScript for all UI and controller layers.
**Rationale**: Constitution requires MVC and vanilla web stack; aligns with existing project constraints.
**Alternatives considered**: None (disallowed by constitution).

## Decision 2

**Decision**: Persist referee, assignment, and invitation records in Supabase Postgres (metadata only).
**Rationale**: Plan specifies Supabase Postgres for metadata; invitations and assignments are metadata records.
**Alternatives considered**: File-based storage (rejected due to consistency and query needs).

## Decision 3

**Decision**: Allow invitations to any email and create a referee record if missing.
**Rationale**: Clarification explicitly chose open invitation to support reviewer recruitment.
**Alternatives considered**: Restrict to existing accounts (rejected to avoid blocking editor workflow).

## Decision 4

**Decision**: Enforce a maximum of 5 active assignments (pending + in-progress only).
**Rationale**: UC-06 and clarifications define the limit and active states.
**Alternatives considered**: Counting completed reviews (rejected as it would block new assignments unfairly).

## Decision 5

**Decision**: On invitation delivery failure, record the assignment, mark invitation as failed, and notify the editor.
**Rationale**: Clarification requires visibility and state tracking without losing the assignment record.
**Alternatives considered**: Blocking assignment on failure; silent retries only (rejected due to editor visibility needs).
