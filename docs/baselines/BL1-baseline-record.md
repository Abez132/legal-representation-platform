# Baseline Record: BL1 – Repository Setup Baseline

| Field | Details |
| --- | --- |
| **Baseline ID** | `BL1` |
| **Baseline Name** | Repository Setup Baseline |
| **Project Name** | Online Platform for Finding and Managing Legal Representation in Addis Ababa |
| **Git Tag** | `BL1` (annotated tag; co-located with historical tag `baseline-v0.1.0`) |
| **Exact Git Commit Hash** | `fadfa47213fd6c1f8d9d8889b904466bab18f356` (`fadfa47`) |
| **Commit Date (Actual)** | `2026-11-07 17:52:20 +0300` (Author: Abenezer Daniel) |
| **Record Prepared Date** | `2026-12-28` |
| **Prepared By / Approval** | Group 3 (SCM Deliverable 5); Formal peer review & CCB sign-off pending on PR |

## Description

`BL1` captures the earliest controlled snapshot in the `legal-representation-platform` repository history (`Add configuration identification records`). It establishes the initial documentation directory layout, naming and versioning conventions, and the first Configuration Item (CI) inventory.

## Scope

Included: initial `docs/` directory hierarchy (`configuration/`, `design/`, `requirements/`, `scmp/`, `testing/`) and configuration identification records. Excluded: application source code (`src/`), Prisma schema (`prisma/`), automated tests (`tests/`), CI workflow (`.github/workflows/`), and Change Control records (added in later commits).

## Included Configuration Items

| CI ID | Configuration Item | Repository Path at `BL1` | Version at `BL1` |
| --- | --- | --- | --- |
| `LR-CI-DOC-001` | Configuration Item Inventory | `docs/configuration/ci-inventory.md` | `0.1.0` |
| `LR-CI-DOC-002` | Configuration Identification and Naming Convention | `docs/configuration/naming-convention.md` | `0.1.0` |
| `LR-CI-DOC-003` | Initial Project Baseline | `docs/configuration/initial-baseline.md` | `0.1.0` |
| `LR-CI-CFG-001` | Documentation directory structure (`.gitkeep` markers) | `docs/{design,requirements,scmp,testing}/.gitkeep` | `0.1.0` |

## Verification Method & Evidence

- Commit verified via `git show BL1 --no-patch` resolving to `fadfa47213fd6c1f8d9d8889b904466bab18f356`.
- Directory contents verified via `git ls-tree -r --name-only BL1` confirming all 7 files listed above.
- Confirmed existing tag `baseline-v0.1.0` points to the same commit (`fadfa47`) without modifying or overwriting historical tags.
- **Note:** Application tests/build did not exist at `BL1`; verification of `BL1` is physical/structural inspection of the tagged Git tree.
