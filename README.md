# Legal Representation Platform

An online platform foundation for finding and managing legal representation in Addis Ababa, developed by **Group 3** (Department of Software Engineering, **Addis Ababa Science and Technology University — AASTU**) under the **Software Configuration Management Plan** (`SCMP-LR-001` / `SCI-DOC-001`, Version 1.1).

## Technology Stack

- **Framework:** Next.js (App Router) and React
- **Language:** TypeScript (`strict: true`)
- **Database & ORM:** PostgreSQL with Prisma ORM
- **Testing & Quality:** Node.js built-in test runner (`node --test`), ESLint, TypeScript compiler, GitHub Actions CI

## Repository Structure

```text
legal-representation-platform/
├── docs/
│   ├── configuration/   # CI inventory, naming conventions, baselines, and registers
│   ├── design/          # Architecture and data-model documentation
│   ├── requirements/    # Software Requirements Specification (SRS)
│   ├── scmp/            # SCMP reference and repository governance mapping
│   └── testing/         # Test plan and verification documentation
├── src/
│   ├── app/             # Next.js App Router pages, layout, styles, and API routes
│   └── lib/             # Shared server and database utilities (Prisma singleton)
├── tests/               # Automated verification suites
├── releases/            # Release checklists, audit records, and release notes
├── prisma/              # Prisma PostgreSQL schema
└── .github/workflows/   # GitHub Actions validation workflow
```

## Run Locally

1. Copy `.env.example` to `.env` and supply a valid PostgreSQL `DATABASE_URL`. Never commit `.env` or real credentials.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Generate the Prisma client (when working with database queries):
   ```bash
   npm run db:generate
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

The operational health endpoint is exposed at `GET /api/health`.

## Verification Commands

```bash
npm test            # Run automated Node test suite
npm run lint        # Run ESLint checks
npx tsc --noEmit    # Run TypeScript type checking
npm run build       # Verify production Next.js build
```

## Project Documentation & SCM Records

- [SCMP Repository Reference](docs/scmp/scmp-summary.md)
- [Configuration Item Inventory](docs/configuration/ci-inventory.md)
- [Configuration Identification and Naming Convention](docs/configuration/naming-convention.md)
- [Initial Project Baseline](docs/configuration/initial-baseline.md)
- [Baseline Register](docs/configuration/baseline-register.md)
- [Change Request Register](docs/configuration/change-request-register.md)
- [Change Control Documentation (Delivery 4)](docs/change-control/README.md)
- [Centralized Change Log](docs/change-control/change-log.md)
- [Software Requirements Specification](docs/requirements/software-requirements-specification.md)
- [Architecture Overview](docs/design/architecture-overview.md)
