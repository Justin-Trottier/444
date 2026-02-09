# Implementation Plan: Submit Manuscript

**Branch**: `002-submit-manuscript` | **Date**: February 9, 2026 | **Spec**: /home/just/493/specs/002-submit-manuscript/spec.md  
**Input**: Feature specification from `/home/just/493/specs/002-submit-manuscript/spec.md`

## Summary

Enable authenticated Authors to submit a manuscript by completing required metadata, uploading a valid file (PDF, Word, or LaTeX source), validating inputs (including size and email format), persisting the submission in Supabase, and showing status with timestamp on the home page.

## Technical Context

**Language/Version**: JavaScript (ES2020) + HTML5 + CSS3  
**Primary Dependencies**: None (vanilla web stack only); Supabase REST/Storage APIs accessed via `fetch`  
**Storage**: Supabase Postgres (metadata) + Supabase Storage (manuscript file)  
**Testing**: Browser-based functional tests written in vanilla JS + manual test checklist (test-first for required flows)  
**Target Platform**: Modern desktop browsers (latest two versions of Chrome, Firefox, Safari)  
**Project Type**: Web application (single MVC codebase)  
**Performance Goals**: Client receives validation feedback within 3 seconds of submission attempt  
**Constraints**: MVC architecture; vanilla HTML/CSS/JS only; Supabase for data; 7MB max per uploaded file; Authors only can submit  
**Scale/Scope**: Assume up to 10,000 submissions per submission window; peak 200 concurrent submitters

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- Spec and plan exist in `specs/[###-feature-name]/` and match current scope. **PASS**
- User stories are prioritized and independently testable with acceptance scenarios. **PASS**
- Requirements and tasks reference story/requirement IDs and include exact file paths. **PASS for plan; tasks will be added in `/speckit.tasks`.**
- Use cases are documented in `UC-XX.md` and acceptance tests in `UC-XX-AT.md`, and both are referenced from the spec and plan. **PASS**
- CMS architecture and stack constraints are captured: MVC with vanilla HTML, CSS, and JavaScript only (or explicitly justified exceptions). **PASS**
- Testing commitment is explicit; if tests are required, test-first strategy is planned and tasked. **PASS**
- Complexity additions are justified (or recorded) in the Complexity Tracking table. **PASS (no additions)**

## Project Structure

### Documentation (this feature)

```text
/home/just/493/specs/002-submit-manuscript/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
└── tasks.md
```

### Source Code (repository root)

```text
/home/just/493/src/
├── models/
│   ├── submission.js
│   └── file.js
├── views/
│   ├── submit.html
│   ├── submit.css
│   └── home.html
├── controllers/
│   ├── submission-controller.js
│   └── home-controller.js
├── services/
│   └── supabase-service.js
└── lib/
    └── validation.js

/home/just/493/tests/
├── functional/
│   └── submit-manuscript.test.js
└── fixtures/
    └── files/
```

**Structure Decision**: Single MVC web application codebase under `/home/just/493/src/` with a lightweight `tests/` folder for browser-run functional tests.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| None | N/A | N/A |

## Phase 0: Outline & Research

Research completed with decisions recorded in `/home/just/493/specs/002-submit-manuscript/research.md`.

## Phase 1: Design & Contracts

Artifacts generated:
- Data model: `/home/just/493/specs/002-submit-manuscript/data-model.md`
- API contracts: `/home/just/493/specs/002-submit-manuscript/contracts/openapi.yaml`
- Quickstart: `/home/just/493/specs/002-submit-manuscript/quickstart.md`

## Constitution Check (Post-Design)

All constraints remain satisfied after Phase 1 design. **PASS**
