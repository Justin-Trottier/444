# Research: Generate Schedule

## Decision 1: Generation Preconditions

- Decision: Require at least one accepted paper before Algorithm X is executed.
- Rationale: UC-10 precondition and TC-25 require generation to be blocked or explicitly empty when accepted papers do not exist.
- Alternatives considered: Always run Algorithm X and return empty schedule (rejected because it obscures precondition failure and risks accidental distribution behavior).

## Decision 2: Publication and Notification Order

- Decision: Persist generation outcome and rendered HTML schedule before sending author notifications.
- Rationale: Ensures notifications always reference a stable generated schedule artifact and supports auditability.
- Alternatives considered: Notify immediately during generation (rejected due to risk of notifying on partially-completed or failed runs).

## Decision 3: Conflict Failure Representation

- Decision: Surface unschedulable outcomes as explicit conflict results with administrator-facing error details.
- Rationale: UC-10 extension 2a requires clear feedback when scheduling constraints prevent a valid schedule.
- Alternatives considered: Generic error response only (rejected because it hides actionable cause and weakens administrator recovery).
