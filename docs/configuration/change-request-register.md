# Change Request Register

**Project:** Legal Representation Platform  
**Configuration Item:** `LR-CI-DOC-006`  
**Document version:** 0.2.0  
**SCMP Reference:** Section 7 (Change Control Procedure) and Section 8.2 (Configuration Status Accounting)  

## Purpose

This register records formal Change Requests (CRs) submitted under `SCMP-LR-001` / `SCI-DOC-001` Version 1.1, linking each CR to its branch, affected Configuration Items (CIs), verification criteria, and closure state.

## Change Request Log

| CR ID | Date | Title & Scope | Affected CIs | Priority | Branch | Verification / Acceptance Criteria | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `LR-001` | 2026-12-07 | Repository Documentation & SCM Configuration Organization: Establish `docs/scmp/` and `docs/design/` documentation, update `README.md`, and organize SCM registers and naming conventions. | `LR-CI-DOC-001`, `LR-CI-DOC-002`, `LR-CI-DOC-004`, `LR-CI-DOC-005`, `LR-CI-DOC-006`, `LR-CI-DOC-007`, `LR-CI-DSN-001` | High | `feature/LR-001-repository-documentation` | `npm test`, `npm run lint`, and `npm run build` pass; merged into `main` via PR #2 (`eaba15f`). | Merged (PR #2) |
| `LR-002` | 2026-12-07 | Testing, Release Management & Repository Configuration: Add `CONTRIBUTING.md`, `CHANGELOG.md`, `docs/testing/` verification plan, expanded structure tests, and `releases/` records. | `LR-CI-DOC-008`, `LR-CI-DOC-009`, `LR-CI-TST-001`, `LR-CI-TST-002`, `LR-CI-REL-001` | High | `feature/LR-002-testing-release-setup` | `npm test`, `npm run lint`, `npx tsc --noEmit`, and `npm run build` pass; merged into `main` via PR #3 (`a984dd1`). | Merged (PR #3) |
| `LR-003` | 2026-12-07 | SCMP v1.1 and Deliverable 3 PDFs: Add `Group 3 SCMP V1.1.pdf` (`docs/scmp/`) and `Group3_Deliverable_3.pdf` (`docs/`), and update CI inventory and CR register. | `LR-CI-DOC-001`, `LR-CI-DOC-006`, `LR-CI-DOC-010`, `LR-CI-DOC-011` | Normal | `feature/LR-003-scmp-deliverable-docs` | `npm test`, `npm run lint`, `npx tsc --noEmit`, and `npm run build` pass; PR reviewed and merged to `main`. | In progress (PR pending) |
