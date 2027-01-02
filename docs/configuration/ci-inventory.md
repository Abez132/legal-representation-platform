# Configuration Item Inventory

**Project:** Legal Representation Platform  
**Inventory version:** 0.7.0  
**Prepared:** 2027-01-02  
**Scope:** Controlled repository contents including Delivery 5 Baselines (`BL1`, `BL2`) and Delivery 6 Release Management (`v1.0.0`, `v1.1.0`)  

## Purpose

This inventory identifies the project artifacts that are under configuration control. It separates files already present in the repository from agreed stack or pending Change Request artifacts that have not yet been merged, so the record does not treat planned work as implemented work.

## Status values

| Status | Meaning |
| --- | --- |
| Baseline candidate | Present in `baseline-v0.2.0` and under configuration control. |
| Controlled | Added or updated via an approved or active Change Request (`LR-001`, `LR-002`, `LR-003`). |
| Planned | Identified in the SCMP or technology stack but not yet merged into `main`. |

## Current configuration items

| CI ID | Configuration item | Category | Repository location | Version | Status | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| LR-CI-DOC-001 | Configuration Item Inventory | Documentation | `docs/configuration/ci-inventory.md` | 0.7.0 | Controlled | This inventory. |
| LR-CI-DOC-002 | Configuration Identification and Naming Convention | Documentation | `docs/configuration/naming-convention.md` | 0.2.0 | Controlled | Identification, naming, branching, and commit rules. |
| LR-CI-DOC-003 | Initial Project Baseline | Documentation | `docs/configuration/initial-baseline.md` | 0.2.0 | Baseline candidate | Application-foundation baseline record (`LR-BL-0.2.0`). |
| LR-CI-DOC-004 | Project README | Documentation | `README.md` | 0.3.0 | Controlled | Setup, structure, verification commands, and SCM links. |
| LR-CI-DOC-005 | SCMP Repository Reference | Documentation | `docs/scmp/scmp-summary.md` | 0.1.0 | Controlled | Maps `SCMP-LR-001` / `SCI-DOC-001` v1.1 to repository rules. |
| LR-CI-DOC-006 | Change Request Register | Documentation | `docs/configuration/change-request-register.md` | 0.2.0 | Controlled | Tracks earlier repository setup CRs (`LR-001` to `LR-003`). |
| LR-CI-DOC-007 | Baseline Register | Documentation | `docs/configuration/baseline-register.md` | 0.2.0 | Controlled | Tracks tagged baselines (`BL1`, `BL2`, `baseline-v0.1.0`, `baseline-v0.2.0`). |
| LR-CI-DOC-008 | Contribution Guidelines | Documentation | `CONTRIBUTING.md` | 0.1.0 | Controlled | Branching, commit, verification, and PR review workflow. |
| LR-CI-DOC-009 | Project Changelog | Documentation | `CHANGELOG.md` | 0.1.0 | Controlled | Release and baseline change history. |
| LR-CI-DOC-010 | Deliverable 3 – GitHub Repository Setup Report | Documentation | `docs/Group3_Deliverable_3.pdf` | 1.0 | Controlled | Deliverable 3 repository setup record (`LR-003`). |
| LR-CI-DOC-011 | Software Configuration Management Plan (SCMP) PDF | Documentation | `docs/scmp/Group 3 SCMP V1.1.pdf` | 1.1 | Controlled | Approved `SCI-DOC-001` v1.1 PDF (`LR-003`). |
| LR-CI-DOC-012 | Change Request Form & Procedure | Documentation | `docs/change-control/change-request-form.md` | 1.0 | Controlled | Delivery 4 standardized CR form (`CR-001`..`CR-003`). |
| LR-CI-DOC-013 | Change Request CR-001 Record | Documentation | `docs/change-control/change-requests/CR-001.md` | 1.0 | Controlled | Interactive lawyer discovery filter & search API. |
| LR-CI-DOC-014 | Change Request CR-002 Record | Documentation | `docs/change-control/change-requests/CR-002.md` | 1.0 | Controlled | Consultation enquiry validation & submission API. |
| LR-CI-DOC-015 | Change Request CR-003 Record | Documentation | `docs/change-control/change-requests/CR-003.md` | 1.0 | Controlled | Deferred `Auth.js` & PostgreSQL migration CR. |
| LR-CI-DOC-016 | Centralized Change Log | Documentation | `docs/change-control/change-log.md` | 1.0 | Controlled | Delivery 4 centralized Change Log table. |
| LR-CI-DOC-017 | Baseline Management Guide | Documentation | `docs/baselines/README.md` | 1.0 | Controlled | Deliverable 5 baseline identification, tagging, and verification guide. |
| LR-CI-DOC-018 | BL1 Baseline Record | Documentation | `docs/baselines/BL1-baseline-record.md` | 1.0 | Controlled | One-page record for `BL1` (`fadfa47`). |
| LR-CI-DOC-019 | BL2 Baseline Record | Documentation | `docs/baselines/BL2-baseline-record.md` | 1.0 | Controlled | One-page record for `BL2` (`b02d053`). |
| LR-CI-REQ-001 | Software Requirements Specification | Requirements | `docs/requirements/software-requirements-specification.md` | 0.1.0 | Baseline candidate | Initial functional and non-functional requirements. |
| LR-CI-DSN-001 | Architecture Overview | Design | `docs/design/architecture-overview.md` | 0.1.0 | Controlled | Documents implemented Next.js, TypeScript, and Prisma layers. |
| LR-CI-CFG-001 | Documentation directory structure | Configuration | `docs/` | 0.7.0 | Controlled | Contains `scmp`, `requirements`, `design`, `testing`, `configuration`, `change-control`, `baselines`, and `releases`. |
| LR-CI-CFG-002 | Node package manifest | Configuration | `package.json` | 0.2.0 | Baseline candidate | Runtime and development commands. |
| LR-CI-CFG-003 | TypeScript compiler configuration | Configuration | `tsconfig.json` | 0.1.0 | Baseline candidate | TypeScript project settings. |
| LR-CI-CFG-004 | Environment-variable template | Configuration | `.env.example` | 0.1.0 | Baseline candidate | PostgreSQL connection-string template. |
| LR-CI-SRC-001 | Next.js application | Source code | `src/app/` | 0.2.0 | Controlled | App shell, landing page, `/api/health`, `/api/lawyers`, and `/api/enquiries`. |
| LR-CI-SRC-002 | Shared server and utility modules | Source code | `src/lib/` | 0.2.0 | Controlled | Prisma client singleton, lawyer filter (`lawyers.ts`), and enquiry validation (`enquiries.ts`). |
| LR-CI-SRC-003 | Shared UI components | Source code | `src/components/LandingPage.tsx` | 0.2.0 | Controlled | Landing page UI with interactive lawyer filter (`CR-001`) and enquiry form (`CR-002`). |
| LR-CI-DB-001 | Prisma database schema | Database | `prisma/schema.prisma` | 0.1.0 | Baseline candidate | Initial `LawyerProfile` model. |
| LR-CI-TST-001 | Automated test suite | Testing | `tests/` | 0.3.0 | Controlled | Structure checks and `CR-001`/`CR-002` unit tests. |
| LR-CI-TST-002 | Test Plan and Verification Guide | Testing | `docs/testing/test-plan-and-verification.md` | 0.1.0 | Controlled | Automated verification gates and synthetic test data policy. |
| LR-CI-REL-001 | Release Records and Audit Checklist | Release | `releases/` | 0.1.0 | Controlled | Release audit checklist and `v0.2.0` baseline release record. |
| LR-CI-REL-002 | Release Management Guide | Release | `docs/releases/README.md` | 1.0.0 | Controlled | Deliverable 6 release policy, approval workflow, baseline/CR mapping, and release history. |
| LR-CI-REL-003 | Release v1.0.0 Notes | Release | `docs/releases/v1.0.0-release-notes.md` | 1.0.0 | Controlled | Release notes for `v1.0.0` – Initial Working System (`71e9ecc`). |
| LR-CI-REL-004 | Release v1.1.0 Notes | Release | `docs/releases/v1.1.0-release-notes.md` | 1.0.0 | Controlled | Release notes for `v1.1.0` – Change Request Implementations (`b02d053` / `BL2`). |
| LR-CI-REL-005 | Release Register | Release | `docs/releases/release-register.md` | 1.0.0 | Controlled | Authoritative register mapping release IDs, tags, commits, baselines, and CRs. |
| LR-CI-BLD-001 | Continuous-integration workflow | Build and deployment | `.github/workflows/ci.yml` | 0.1.0 | Baseline candidate | Runs test, lint, and build checks on pushes and pull requests. |

## Planned configuration items

The following items come from the agreed Next.js, TypeScript, PostgreSQL, and Prisma stack and are tracked under `CR-003` (deferred pending PostgreSQL provisioning and Security Review):

| CI ID | Configuration item | Category | Intended location | Initial version | Status |
| --- | --- | --- | --- | --- | --- |
| LR-CI-DB-002 | Prisma migrations | Database | `prisma/migrations/` | 0.1.0 | Planned (`CR-003`) |

## Update rule

Add a CI to this inventory when it becomes a controlled project artifact. Update its path, version, and status in the same change that adds or materially changes the artifact.
