# Configuration Item Inventory

**Project:** Legal Representation Platform  
**Inventory version:** 0.4.0  
**Prepared:** 2026-12-07  
**Scope:** Controlled repository contents following `LR-001`, `LR-002`, and `LR-003`  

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
| LR-CI-DOC-001 | Configuration Item Inventory | Documentation | `docs/configuration/ci-inventory.md` | 0.4.0 | Controlled | This inventory. |
| LR-CI-DOC-002 | Configuration Identification and Naming Convention | Documentation | `docs/configuration/naming-convention.md` | 0.2.0 | Controlled | Identification, naming, branching, and commit rules. |
| LR-CI-DOC-003 | Initial Project Baseline | Documentation | `docs/configuration/initial-baseline.md` | 0.2.0 | Baseline candidate | Application-foundation baseline record (`LR-BL-0.2.0`). |
| LR-CI-DOC-004 | Project README | Documentation | `README.md` | 0.2.0 | Controlled | Setup, structure, verification commands, and SCM links. |
| LR-CI-DOC-005 | SCMP Repository Reference | Documentation | `docs/scmp/scmp-summary.md` | 0.1.0 | Controlled | Maps `SCMP-LR-001` / `SCI-DOC-001` v1.1 to repository rules. |
| LR-CI-DOC-006 | Change Request Register | Documentation | `docs/configuration/change-request-register.md` | 0.2.0 | Controlled | Tracks approved and active Change Requests (`LR-001`, `LR-002`, `LR-003`). |
| LR-CI-DOC-007 | Baseline Register | Documentation | `docs/configuration/baseline-register.md` | 0.1.0 | Controlled | Tracks tagged baselines (`baseline-v0.1.0`, `baseline-v0.2.0`). |
| LR-CI-DOC-008 | Contribution Guidelines | Documentation | `CONTRIBUTING.md` | 0.1.0 | Controlled | Branching, commit, verification, and PR review workflow. |
| LR-CI-DOC-009 | Project Changelog | Documentation | `CHANGELOG.md` | 0.1.0 | Controlled | Release and baseline change history. |
| LR-CI-DOC-010 | Deliverable 3 – GitHub Repository Setup Report | Documentation | `docs/Group3_Deliverable_3.pdf` | 1.0 | Controlled | Deliverable 3 repository setup record (`LR-003`). |
| LR-CI-DOC-011 | Software Configuration Management Plan (SCMP) PDF | Documentation | `docs/scmp/Group 3 SCMP V1.1.pdf` | 1.1 | Controlled | Approved `SCI-DOC-001` v1.1 PDF (`LR-003`). |
| LR-CI-REQ-001 | Software Requirements Specification | Requirements | `docs/requirements/software-requirements-specification.md` | 0.1.0 | Baseline candidate | Initial functional and non-functional requirements. |
| LR-CI-DSN-001 | Architecture Overview | Design | `docs/design/architecture-overview.md` | 0.1.0 | Controlled | Documents implemented Next.js, TypeScript, and Prisma layers. |
| LR-CI-CFG-001 | Documentation directory structure | Configuration | `docs/` | 0.4.0 | Controlled | Contains `scmp`, `requirements`, `design`, `testing`, and `configuration`. |
| LR-CI-CFG-002 | Node package manifest | Configuration | `package.json` | 0.2.0 | Baseline candidate | Runtime and development commands. |
| LR-CI-CFG-003 | TypeScript compiler configuration | Configuration | `tsconfig.json` | 0.1.0 | Baseline candidate | TypeScript project settings. |
| LR-CI-CFG-004 | Environment-variable template | Configuration | `.env.example` | 0.1.0 | Baseline candidate | PostgreSQL connection-string template. |
| LR-CI-SRC-001 | Next.js application | Source code | `src/app/` | 0.1.0 | Baseline candidate | App shell, landing page, and health endpoint. |
| LR-CI-SRC-002 | Shared server and utility modules | Source code | `src/lib/` | 0.1.0 | Baseline candidate | Prisma client singleton. |
| LR-CI-DB-001 | Prisma database schema | Database | `prisma/schema.prisma` | 0.1.0 | Baseline candidate | Initial `LawyerProfile` model. |
| LR-CI-TST-001 | Automated test suite | Testing | `tests/` | 0.2.0 | Controlled | Project and repository structure verification checks. |
| LR-CI-TST-002 | Test Plan and Verification Guide | Testing | `docs/testing/test-plan-and-verification.md` | 0.1.0 | Controlled | Automated verification gates and synthetic test data policy. |
| LR-CI-REL-001 | Release Records and Audit Checklist | Release | `releases/` | 0.1.0 | Controlled | Release audit checklist and `v0.2.0` baseline release record. |
| LR-CI-BLD-001 | Continuous-integration workflow | Build and deployment | `.github/workflows/ci.yml` | 0.1.0 | Baseline candidate | Runs test, lint, and build checks on pushes and pull requests. |

## Planned configuration items

The following items come from the agreed Next.js, TypeScript, PostgreSQL, and Prisma stack and are not yet implemented:

| CI ID | Configuration item | Category | Intended location | Initial version | Status |
| --- | --- | --- | --- | --- | --- |
| LR-CI-SRC-003 | Shared UI components | Source code | `src/components/` | 0.1.0 | Planned |
| LR-CI-DB-002 | Prisma migrations | Database | `prisma/migrations/` | 0.1.0 | Planned |

## Update rule

Add a CI to this inventory when it becomes a controlled project artifact. Update its path, version, and status in the same change that adds or materially changes the artifact.
