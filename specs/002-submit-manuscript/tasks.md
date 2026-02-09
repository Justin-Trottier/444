---

description: "Task list for Submit Manuscript"
---

# Tasks: Submit Manuscript

**Input**: Design documents from `/home/just/493/specs/002-submit-manuscript/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Required (functional workflow + validation/error handling)

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

**Use Cases**: UC-04.md and UC-04-AT.md

**Architecture**: MVC with vanilla HTML/CSS/JS only.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [ ] T001 Create MVC directory structure under /home/just/493/src/ (models, views, controllers, services, lib)
- [ ] T002 Create tests directories /home/just/493/tests/functional and /home/just/493/tests/fixtures/files
- [ ] T003 [P] Add placeholder view files in /home/just/493/src/views/submit.html, /home/just/493/src/views/submit.css, /home/just/493/src/views/home.html

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

- [ ] T004 Implement Supabase client wrapper in /home/just/493/src/services/supabase-service.js
- [ ] T005 [P] Implement validation helpers (required fields, email format, file type/size) in /home/just/493/src/lib/validation.js
- [ ] T006 [P] Define Author, Manuscript Submission, and Manuscript File models in /home/just/493/src/models/submission.js and /home/just/493/src/models/file.js
- [ ] T007 Add auth/role guard helper for Author-only access in /home/just/493/src/controllers/submission-controller.js

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Submit a Manuscript Successfully (Priority: P1) 🎯 MVP

**Goal**: Authenticated Authors can submit a valid manuscript and see success + redirect with status on home page

**Independent Test**: Submit valid metadata + valid file under 7MB and verify success message, storage, and home page status with timestamp

### Tests for User Story 1 (Required)

- [ ] T008 [P] [US1] Write functional test for successful submission in /home/just/493/tests/functional/submit-manuscript.test.js

### Implementation for User Story 1

- [ ] T009 [US1] Build submission form UI (fields + file input) in /home/just/493/src/views/submit.html and /home/just/493/src/views/submit.css
- [ ] T010 [US1] Wire submission controller to gather form data and call validation in /home/just/493/src/controllers/submission-controller.js
- [ ] T011 [US1] Implement file upload + metadata persistence flow via Supabase in /home/just/493/src/services/supabase-service.js
- [ ] T012 [US1] Render home page status with timestamp in /home/just/493/src/views/home.html and /home/just/493/src/controllers/home-controller.js
- [ ] T013 [US1] Show success message and redirect on completion in /home/just/493/src/controllers/submission-controller.js

**Checkpoint**: User Story 1 is fully functional and testable independently

---

## Phase 4: User Story 2 - Correct Validation Errors and Resubmit (Priority: P2)

**Goal**: Authors receive clear validation feedback for invalid submissions and can correct and resubmit

**Independent Test**: Attempt submissions with missing fields, invalid formats, and oversized files; verify errors and successful resubmission

### Tests for User Story 2 (Required)

- [ ] T014 [P] [US2] Add functional tests for validation errors (missing fields, invalid format, oversized file) in /home/just/493/tests/functional/submit-manuscript.test.js

### Implementation for User Story 2

- [ ] T015 [US2] Implement client-side validation error rendering in /home/just/493/src/views/submit.html and /home/just/493/src/views/submit.css
- [ ] T016 [US2] Enforce validation rules on submit (required fields, email format, file type/size) in /home/just/493/src/controllers/submission-controller.js
- [ ] T017 [US2] Prevent persistence on validation failure and return errors in /home/just/493/src/services/supabase-service.js
- [ ] T018 [US2] Support resubmission flow after corrections in /home/just/493/src/controllers/submission-controller.js

**Checkpoint**: User Stories 1 and 2 are independently functional and testable

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T019 [P] Review UI copy for error/success messages in /home/just/493/src/views/submit.html
- [ ] T020 [P] Run quickstart validation steps and note issues in /home/just/493/specs/002-submit-manuscript/quickstart.md

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Story 1 (Phase 3)**: Depends on Foundational
- **User Story 2 (Phase 4)**: Depends on Foundational; can proceed after US1 or in parallel once foundation is ready
- **Polish (Phase 5)**: Depends on completion of desired user stories

### User Story Dependencies

- **User Story 1 (P1)**: No dependencies on other stories
- **User Story 2 (P2)**: Can be completed independently after Foundation; reuses US1 components but remains testable independently

### Parallel Opportunities

- Phase 1: T002 and T003 can run in parallel
- Phase 2: T005 and T006 can run in parallel
- Phase 3: T008 can run in parallel with UI/model tasks once foundation is ready
- Phase 4: T014 can run in parallel with validation UI work once foundation is ready

---

## Parallel Example: User Story 1

```bash
Task: "Write functional test for successful submission in /home/just/493/tests/functional/submit-manuscript.test.js"
Task: "Build submission form UI in /home/just/493/src/views/submit.html"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational
3. Complete Phase 3: User Story 1
4. Validate User Story 1 independently

### Incremental Delivery

1. Setup + Foundational
2. User Story 1 → test independently
3. User Story 2 → test independently
4. Polish
