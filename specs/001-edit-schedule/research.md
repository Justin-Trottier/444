# Research: Edit Schedule

## Decision 1: Web MVC with Vanilla JS
- **Decision**: Use MVC with vanilla HTML/CSS/JavaScript for the editor experience.
- **Rationale**: Required by constitution and aligns with existing repo constraints.
- **Alternatives considered**: Introduce a frontend framework (rejected by constraints).

## Decision 2: Supabase Postgres for Schedule Data
- **Decision**: Store schedules, sessions, locks, and notifications in Supabase Postgres.
- **Rationale**: Active project technology and supports relational integrity for conflicts and locking.
- **Alternatives considered**: Flat files or client-only storage (insufficient for multi-user editing and audit history).

## Decision 3: Publish-on-Finalize Behavior
- **Decision**: Publish only when an editor explicitly saves as final.
- **Rationale**: Prevents accidental public updates and matches clarified requirement FR-005.
- **Alternatives considered**: Auto-publish on any edit or separate publish toggle.

## Decision 4: Conflict Blocking and Edit Locking
- **Decision**: Block finalization if time/room conflicts exist; allow only one editor to edit at a time.
- **Rationale**: Avoids invalid final schedules and prevents conflicting edits.
- **Alternatives considered**: Allow conflicts with override; multi-editor with merge resolution.

## Decision 5: Notification Audience
- **Decision**: Notify all registered attendees on finalization.
- **Rationale**: Aligns with UC-11 and clarified requirement FR-006.
- **Alternatives considered**: Opt-in only or impacted-session-only notifications.
