# Changelog

All notable changes to the **Legal Representation Platform** are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and adheres to **Semantic Versioning** (`MAJOR.MINOR.PATCH`) per SCMP Section 6.3 (`SCMP-LR-001` / `SCI-DOC-001`, Version 1.1).

## [Unreleased]

### Added
- `LR-001`: Repository documentation structure (`docs/scmp/scmp-summary.md`, `docs/design/architecture-overview.md`), updated `README.md`, and organized SCM configuration registers (`change-request-register.md`, `baseline-register.md`, updated `ci-inventory.md`, and `naming-convention.md`).
- `LR-002`: Contribution guidelines (`CONTRIBUTING.md`), test plan and verification guide (`docs/testing/test-plan-and-verification.md`), repository structure tests (`tests/repository-structure.test.mjs`), `CHANGELOG.md`, and release management documentation (`releases/`).

## [0.2.0] - 2026-11-08 (`baseline-v0.2.0` + CI stabilization)

### Added
- Next.js App Router application shell (`src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`).
- Operational health endpoint at `GET /api/health` (`src/app/api/health/route.ts`).
- Prisma ORM setup (`src/lib/prisma.ts`, `prisma/schema.prisma`) with PostgreSQL datasource and initial `LawyerProfile` model.
- Software Requirements Specification (`docs/requirements/software-requirements-specification.md`).
- Initial automated structure and schema tests (`tests/project-structure.test.mjs`).
- GitHub Actions CI validation workflow (`.github/workflows/ci.yml`).

### Fixed
- PR #1 (`71e9ecc`): Stabilized the `validate` CI job and aligned Prisma dependency versions in `package.json` and `package-lock.json`.

## [0.1.0] - 2026-11-07 (`baseline-v0.1.0`)

### Added
- Initial configuration identification records (`docs/configuration/ci-inventory.md`, `docs/configuration/naming-convention.md`, `docs/configuration/initial-baseline.md`).
- Initial documentation directory hierarchy (`docs/configuration/`, `docs/requirements/`, `docs/design/`, `docs/scmp/`, `docs/testing/`).
