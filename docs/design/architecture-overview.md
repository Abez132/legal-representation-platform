# Architecture Overview

**Project:** Legal Representation Platform  
**Configuration Item:** `LR-CI-DSN-001`  
**Version:** 0.1.0  
**Status:** Baseline documentation  

## 1. Purpose

This document describes the current technical architecture of the Legal Representation Platform foundation (`baseline-v0.2.0`) and clearly distinguishes implemented modules from planned future iterations.

## 2. Implemented Architecture

The application is built as a full-stack **Next.js (App Router)** project using **TypeScript**, **React**, and **Prisma ORM** targeting **PostgreSQL**.

```text
Browser / HTTP Client
        │
        ├──▶ src/app/page.tsx          (Landing page & service overview)
        ├──▶ src/app/layout.tsx        (Root HTML layout & metadata)
        └──▶ src/app/api/health/route.ts (GET /api/health operational check)
                    │
                    ▼
             src/lib/prisma.ts         (PrismaClient singleton)
                    │
                    ▼
           prisma/schema.prisma        (PostgreSQL datasource & LawyerProfile model)
```

### 2.1 Application Layer (`src/app/`)

- `src/app/layout.tsx`: Defines the root HTML shell, page metadata (`Legal Representation Platform`), and loads `src/app/globals.css`.
- `src/app/globals.css`: Provides responsive base styling (hero banner, service card grid, mobile breakpoint at `700px`) satisfying initial responsiveness requirements (`LR-NFR-001`).
- `src/app/page.tsx`: Renders the initial landing page introducing the Addis Ababa legal representation platform and three planned capability areas (finding a lawyer, managing enquiries, building trusted connections).
- `src/app/api/health/route.ts`: Exposes `GET /api/health`, returning JSON `{ "status": "ok", "service": "legal-representation-platform" }` (`LR-FR-005`).

### 2.2 Data Access Layer (`src/lib/` & `prisma/`)

- `src/lib/prisma.ts`: Instantiates and caches a singleton `PrismaClient` on `globalThis` in non-production environments to prevent connection pool exhaustion during hot reloads.
- `prisma/schema.prisma`: Configures the PostgreSQL datasource (`DATABASE_URL` supplied via environment variables per `LR-NFR-002`) and defines the initial `LawyerProfile` model (`id`, `fullName`, `practice`, `city` defaulting to `"Addis Ababa"`, `createdAt`, `updatedAt`).

## 3. Planned Iterations (Not Yet Implemented)

Per [Software Requirements Specification](../requirements/software-requirements-specification.md) and [Configuration Item Inventory](../configuration/ci-inventory.md), the following components are planned for subsequent Change Requests and are **not** present in the current baseline:

- Reusable UI components (`src/components/`)
- Prisma database migrations (`prisma/migrations/`)
- Lawyer directory search & filtering endpoints (`LR-FR-001`, `LR-FR-002`)
- Client enquiry submission & lawyer profile management workflows (`LR-FR-003`, `LR-FR-004`)
- Authentication and role-based access control
