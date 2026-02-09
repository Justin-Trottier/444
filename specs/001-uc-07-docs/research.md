# Research: Accept Review Assignment

## Decision 1: Storage for Invitations and Assignments

- **Decision**: Use existing CMS metadata storage in Supabase Postgres for invitations, assignments, and reviewer counts.
- **Rationale**: The CMS already relies on Supabase Postgres for metadata, and reviewer assignments are core metadata entities.
- **Alternatives considered**: Separate storage layer or file-based storage (rejected due to consistency and query requirements).

## Decision 2: Editor Notification Channels

- **Decision**: Notify editors via both in-app notifications and email when a blocked acceptance occurs.
- **Rationale**: Provides immediate visibility in the CMS while ensuring delivery when the editor is offline.
- **Alternatives considered**: In-app only; email only.

## Decision 3: Invitation Acceptance Security

- **Decision**: Allow tokenized invitation links, but require login to complete acceptance.
- **Rationale**: Balances convenience with identity confirmation and auditability.
- **Alternatives considered**: Accept without login; require login without link.
