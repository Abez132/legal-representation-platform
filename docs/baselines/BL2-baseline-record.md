# Baseline Record: BL2 – Working Prototype Baseline

| Field | Details |
| --- | --- |
| **Baseline ID** | `BL2` |
| **Baseline Name** | Working Prototype Baseline |
| **Project Name** | Online Platform for Finding and Managing Legal Representation in Addis Ababa |
| **Git Tag** | `BL2` (annotated tag) |
| **Exact Git Commit Hash** | `b02d0536dca6c058b4c3b6d2e2a987b296b6edbb` (`b02d053` — PR `#7` merge on `main`) |
| **Commit Date (Actual)** | `2026-12-21 20:22:52 +0300` (Merged by: Abenezer Yirgalem) |
| **Record Prepared Date** | `2026-12-28` |
| **Prepared By / Approval** | Group 3 (SCM Deliverable 5); Formal peer review & CCB sign-off pending on PR |

## Description

`BL2` captures the approved merged `main` state immediately after **Delivery 4 – Change Control** (Pull Request `#7`, merging `feature/scm-delivery-4-change-control` commit `a1ee06f`). It establishes the working Next.js full-stack prototype containing implemented Change Requests `CR-001` and `CR-002`, automated tests, and SCM governance records.

## Scope & Implemented Change Requests

- **`CR-001` (Implemented):** Interactive lawyer discovery search/filtering (`src/lib/lawyers.ts`, `GET /api/lawyers`, and interactive `#discovery` directory in `src/components/LandingPage.tsx`).
- **`CR-002` (Implemented):** Consultation enquiry validation and submission API (`src/lib/enquiries.ts`, `POST /api/enquiries`, and interactive `#enquiry-form` in demonstration validation mode).
- **`CR-003` (Deferred — Excluded):** Role-based authentication (`Auth.js`) and PostgreSQL `ConsultationEnquiry` migrations remain deferred pending Security Review and database provisioning.

## Key Included Configuration Items (at `BL2`)

| CI ID | Configuration Item | Repository Path at `BL2` | Version |
| --- | --- | --- | --- |
| `LR-CI-SRC-001` | Next.js application & API routes | `src/app/` (`/api/health`, `/api/lawyers`, `/api/enquiries`) | `0.2.0` |
| `LR-CI-SRC-002` | Shared server/utility modules | `src/lib/` (`prisma.ts`, `lawyers.ts`, `enquiries.ts`) | `0.2.0` |
| `LR-CI-SRC-003` | Landing page UI component | `src/components/LandingPage.tsx` | `0.2.0` |
| `LR-CI-DB-001` | Prisma PostgreSQL schema | `prisma/schema.prisma` | `0.1.0` |
| `LR-CI-TST-001` | Automated test suite | `tests/` (structure + `CR-001`/`CR-002` unit tests) | `0.3.0` |
| `LR-CI-BLD-001` | GitHub Actions CI workflow | `.github/workflows/ci.yml` | `0.1.0` |
| `LR-CI-DOC-012`..`016` | Delivery 4 Change Control docs | `docs/change-control/` (form, CRs, change log) | `1.0` |
| `LR-CI-DOC-001` | Configuration Item Inventory | `docs/configuration/ci-inventory.md` | `0.5.0` |

## Verification Evidence

- Commit verified via `git show BL2 --no-patch` resolving to `b02d0536dca6c058b4c3b6d2e2a987b296b6edbb`.
- Tree verified via `git ls-tree -r --name-only BL2` (46 controlled files including `CR-001`, `CR-002`, and `docs/change-control/`).
- Recorded Delivery 4 verification at PR `#7` (`b02d053`): `npm test` **10/10 passed**, `npm run lint` **passed**, `npx tsc --noEmit` **passed**, `npm run build` **passed**, and GitHub Actions `Validate project` passed on `b02d053`. *(PR `#7` shows "No reviews" on GitHub; formal peer review is not claimed.)*
