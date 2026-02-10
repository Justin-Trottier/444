# Feature Specification: Edit Schedule

**Feature Branch**: `001-edit-schedule`  
**Created**: February 10, 2026  
**Status**: Draft  
**Input**: User description: "use UC-11.md and UC-11-AT.md"

## Use Cases *(mandatory)*

- **Use Cases**: UC-11.md
- **Acceptance Tests**: UC-11-AT.md

## Clarifications

### Session 2026-02-10

- Q: Should finalization be blocked when schedule conflicts exist? → A: Block finalization if any time/room conflicts exist; require editor to resolve before saving final.
- Q: How should concurrent editing be handled? → A: Lock the draft to one editor at a time while editing; others are blocked.
- Q: When should the schedule be published to the public page? → A: Only publish when the editor explicitly saves as final.
- Q: How should discarding edits be handled? → A: Allow the editor to discard changes explicitly, leaving the draft unchanged.
- Q: Who should receive final schedule notifications? → A: All registered attendees.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Edit And Finalize Schedule (Priority: P1)

The editor opens the existing draft schedule, adjusts sessions (time/room) to resolve conflicts, and saves the schedule as the final version.

**Why this priority**: Finalizing the schedule is the core goal that enables publication and attendee communication.

**Independent Test**: Can be fully tested by editing a session in a draft schedule and verifying the final version is saved and marked as final.

**Acceptance Scenarios**:

1. **Given** a draft schedule exists, **When** the editor changes a session time or room and saves as final, **Then** the system stores the updated schedule as the final version.
2. **Given** a draft schedule exists, **When** the editor attempts to save without changes, **Then** the system confirms whether to proceed and keeps the final version consistent with the editor's choice.
3. **Given** a draft schedule with a time/room conflict, **When** the editor tries to finalize, **Then** the system blocks finalization and prompts the editor to resolve the conflict.
4. **Given** a draft schedule is currently being edited by another editor, **When** a second editor attempts to open it for editing, **Then** the system blocks the attempt and indicates the schedule is locked.
5. **Given** the editor has unsaved changes, **When** the editor chooses to discard changes, **Then** the system reverts to the last saved draft without finalizing.

---

### User Story 2 - Publish And Notify Audience (Priority: P2)

After the editor finalizes the schedule, the system publishes the final schedule to the public page and notifies the audience.

**Why this priority**: Publication and notification complete the workflow by making the final schedule visible and shared.

**Independent Test**: Can be tested by finalizing a schedule and verifying it appears on the public page and a notification is sent.

**Acceptance Scenarios**:

1. **Given** a schedule is saved as final, **When** the system completes publishing, **Then** the public schedule view shows the final version.
2. **Given** a schedule is saved as final, **When** notifications are triggered, **Then** all registered attendees receive the final schedule message.

### Edge Cases

- What happens when the editor tries to save a final schedule with overlapping sessions in the same room and time slot? (Finalization is blocked until conflicts are resolved.)
- How does the system handle an attempt to publish when there are no registered attendees to notify?
- What happens if the editor loses access or session expires while editing and tries to save?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The system MUST allow an editor to open an existing draft schedule for editing.
- **FR-002**: The system MUST allow an editor to change session time and room assignments.
- **FR-003**: The system MUST allow an editor to save changes as the final schedule version.
- **FR-004**: The system MUST retain the previous draft schedule history or version for audit and rollback needs.
- **FR-005**: The system MUST publish the final schedule on the public schedule page only after the editor explicitly saves it as final.
- **FR-006**: The system MUST notify all registered attendees when the final schedule is published.
- **FR-007**: The system MUST prevent saving a final schedule when required fields are missing (session title, time, and room).
- **FR-008**: The system MUST confirm with the editor before finalizing if no changes were made.
- **FR-009**: The system MUST block finalization when any time/room conflicts exist and require resolution before saving the final schedule.
- **FR-010**: The system MUST allow only one editor at a time to edit the draft schedule and block additional editors until the lock is released.
- **FR-011**: The system MUST allow an editor to discard unsaved edits and restore the last saved draft schedule.

## Assumptions & Dependencies *(optional)*

### Assumptions

- A draft schedule already exists before editing begins.
- Editors have permission to modify and finalize schedules.
- Registered attendees have valid contact details for receiving notifications.

### Dependencies

- A public schedule page exists to display the final schedule.
- An audience notification channel exists and is available when publishing.

## Out of Scope *(optional)*

- Building the initial schedule from submissions (handled in UC-10).
- Managing speaker profiles or attendee registration workflows.

## Testing Commitment *(mandatory)*

- **Testing Required**: Yes
- **Required Test Types**: Functional, integration, end-to-end
- **Test Scope Notes**: Core editing flow, finalization and publication, attendee notification, and edge cases around conflicts and missing required fields.

## Architecture & Stack Constraints *(mandatory)*

- **Architecture**: MVC
- **Frontend Stack**: Vanilla HTML, CSS, JavaScript
- **Exceptions/Justifications**: None

### Key Entities *(include if feature involves data)*

- **Schedule**: A collection of sessions with timing, room, and status (draft or final).
- **Session**: An individual event entry with title, time, room, and speaker reference.
- **Attendee**: A registered participant who receives final schedule notifications.
- **Schedule Notification**: A record of the final schedule announcement sent to attendees.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 95% of editors can complete schedule edits and finalize the schedule in under 10 minutes.
- **SC-002**: Final schedules appear on the public page within 2 minutes of editor confirmation.
- **SC-003**: 98% of registered attendees receive the final schedule notification within 5 minutes of publication.
- **SC-004**: At least 90% of editors report the edit-and-finalize process as clear and easy in post-task feedback.
