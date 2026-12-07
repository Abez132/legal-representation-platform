# Baseline Register

**Project:** Legal Representation Platform  
**Configuration Item:** `LR-CI-DOC-007`  
**Document version:** 0.1.0  
**SCMP Reference:** Section 5.3 (Baselines) and Section 8.2 (Baseline and Release Register)  

## Purpose

This register maintains the authoritative history of approved project baselines, their Git tags, base commits, and included configuration scope.

## Registered Baselines

| Baseline ID | Git Tag | Commit Hash | Date | Description | Status |
| --- | --- | --- | --- | --- | --- |
| `LR-BL-0.1.0` | `baseline-v0.1.0` | `fadfa47` | 2026-11-07 | Initial documentation and CI identification baseline (`docs/configuration/` records and `docs/` hierarchy). | Superseded by `LR-BL-0.2.0` |
| `LR-BL-0.2.0` | `baseline-v0.2.0` | `0cfffe4` | 2026-11-07 | Application foundation baseline adding Next.js App Router shell, `/api/health`, Prisma PostgreSQL schema, SRS, CI workflow, and initial tests. | Approved baseline |
| `LR-BL-0.2.0-ci` | `main` (PR #1) | `71e9ecc` | 2026-11-08 | Post-baseline CI validation stabilization aligning Prisma dependencies and workflow configuration. | Current `main` baseline |

## Baseline Governance Rule

Per SCMP Section 5.3, an approved baseline may only be modified through a registered Change Request (`LR-XXX`), implemented on a dedicated feature branch, verified by automated checks, and merged into `main` via Pull Request.
