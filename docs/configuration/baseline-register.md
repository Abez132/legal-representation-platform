# Baseline Register

**Project:** Legal Representation Platform  
**Configuration Item:** `LR-CI-DOC-007`  
**Document version:** 0.2.0  
**SCMP Reference:** Section 5.3 (Baselines) and Section 8.2 (Baseline and Release Register)  

## Purpose

This register maintains the authoritative history of approved project baselines, their Git tags, base commits, and included configuration scope.

## Registered Baselines

| Baseline ID | Git Tag | Commit Hash | Date | Description | Status |
| --- | --- | --- | --- | --- | --- |
| `BL1` | `BL1` (co-located with `baseline-v0.1.0`) | `fadfa47` | 2026-11-07 | Deliverable 5 Repository Setup Baseline: initial `docs/` hierarchy, naming conventions, and initial CI inventory. | Tagged (`docs/baselines/BL1-baseline-record.md`) |
| `LR-BL-0.1.0` | `baseline-v0.1.0` | `fadfa47` | 2026-11-07 | Initial documentation and CI identification baseline (`docs/configuration/` records and `docs/` hierarchy). | Superseded by `LR-BL-0.2.0` |
| `LR-BL-0.2.0` | `baseline-v0.2.0` | `0cfffe4` | 2026-11-07 | Application foundation baseline adding Next.js App Router shell, `/api/health`, Prisma PostgreSQL schema, SRS, CI workflow, and initial tests. | Approved baseline |
| `LR-BL-0.2.0-ci` | `main` (PR #1) | `71e9ecc` | 2026-11-08 | Post-baseline CI validation stabilization aligning Prisma dependencies and workflow configuration. | Superseded by `BL2` |
| `BL2` | `BL2` | `b02d053` | 2026-12-21 | Deliverable 5 Working Prototype Baseline: merged `main` state (PR #7) containing implemented `CR-001`, `CR-002`, tests, and Delivery 4 Change Control docs. | Tagged (`docs/baselines/BL2-baseline-record.md`) |

## Baseline Governance Rule

Per SCMP Section 5.3, an approved baseline may only be modified through a registered Change Request (`LR-XXX`), implemented on a dedicated feature branch, verified by automated checks, and merged into `main` via Pull Request.
