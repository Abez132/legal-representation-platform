# Test Plan and Verification Guide

**Project:** Legal Representation Platform  
**Configuration Item:** `LR-CI-TST-002`  
**Document version:** 0.1.0  
**SCMP Reference:** Section 5.3 (Test Baseline), Section 9 (Configuration Audits), and Section 10.4 (Environments)  

## 1. Purpose

This document defines the automated verification strategy, test structure, and pre-merge quality gates for `legal-representation-platform`.

## 2. Test Organization (`tests/`)

Automated tests use Node.js's built-in test runner (`node --test tests/*.test.mjs`):

| Test Suite | Purpose |
| --- | --- |
| `tests/project-structure.test.mjs` | Verifies initial application files, `.env.example`, SRS presence, and PostgreSQL datasource configuration in `prisma/schema.prisma`. |
| `tests/repository-structure.test.mjs` | Verifies mandatory SCM directory layout, `.gitignore` exclusions for secrets and build outputs, and required governance/testing/release records. |

## 3. Verification Quality Gates

Every Pull Request targeting `main` and every release candidate must pass the following checks without errors:

| Check | Command | Purpose |
| --- | --- | --- |
| Automated tests | `npm test` | Executes `node --test tests/*.test.mjs`. |
| Linter | `npm run lint` | Runs `eslint .` using `eslint-config-next/core-web-vitals`. |
| Type check | `npx tsc --noEmit` | Verifies strict TypeScript compilation across `src/`. |
| Production build | `npm run build` | Builds the Next.js application (`next build`) and validates routes (`/`, `/api/health`). |

These checks align with the GitHub Actions workflow in `.github/workflows/ci.yml` (`npm test`, `npm run lint`, `npm run build` on `push` and `pull_request`).

## 4. Test Data and Environment Policy (SCMP Section 10.4)

- Automated tests in `tests/` run without requiring live production credentials or external database secrets.
- Any database-backed tests added in future iterations must use synthetic or anonymized data and isolated test databases configured via local environment variables.
