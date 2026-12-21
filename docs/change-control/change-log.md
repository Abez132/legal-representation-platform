# Centralized Change Log

**Project:** Online Platform for Finding and Managing Legal Representation in Addis Ababa  
**Configuration Item:** `LR-CI-DOC-016`  
**Document Version:** 1.0  
**SCMP Reference:** `SCI-DOC-001`, Version 1.1 — Section 7 (Change Control Procedure) & Section 8 (Configuration Status Accounting)  

## Purpose

This Change Log provides a single authoritative summary of all formal Change Requests submitted under **Delivery 4 – Change Control**, tracking submission dates, priorities, governance decisions, actual implementation statuses, and Git/PR references.

## Change Log Table

| CR ID | Date Submitted | Change Description | Priority | Decision | Implementation Status | Commit/PR Reference |
| --- | --- | --- | --- | --- | --- | --- |
| [`CR-001`](change-requests/CR-001.md) | 2026-12-21 | Implement interactive lawyer discovery search/filtering (`src/lib/lawyers.ts`, `GET /api/lawyers`, and interactive `#discovery` directory in `LandingPage.tsx`) with unit tests. | High | Approved for feature-branch implementation (pending peer PR review) | Implemented & locally verified (`npm test` 10/10, `lint`, `tsc`, `build` passed) | Branch `feature/scm-delivery-4-change-control` (PR to `main` pending) |
| [`CR-002`](change-requests/CR-002.md) | 2026-12-21 | Implement initial consultation enquiry validation (`src/lib/enquiries.ts`), `POST /api/enquiries` endpoint, and interactive `#enquiry-form` UI with unit tests (demonstration validation mode). | High | Approved for feature-branch implementation (pending peer PR review) | Implemented & locally verified (`npm test` 10/10, `lint`, `tsc`, `build` passed) | Branch `feature/scm-delivery-4-change-control` (PR to `main` pending) |
| [`CR-003`](change-requests/CR-003.md) | 2026-12-21 | Add role-based authentication (`Auth.js`) and PostgreSQL `ConsultationEnquiry` / `User` schema migrations (`prisma/migrations/`). | Medium | Deferred (Pending CCB, Security Reviewer, Supervisor approval & DB provisioning) | Not implemented (deferred per SCMP Section 7.5 & 12.5) | None (Deferred) |

## Status Accounting Notes

- No changes have been merged directly into `main`; `CR-001` and `CR-002` reside on `feature/scm-delivery-4-change-control` awaiting GitHub Pull Request peer review.
- Prior repository-setup records (`LR-001` through `LR-003`) remain tracked in [`docs/configuration/change-request-register.md`](../configuration/change-request-register.md).
