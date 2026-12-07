# Software Configuration Management Plan (SCMP) Repository Reference

**Project:** Online Platform for Finding and Managing Legal Representation in Addis Ababa  
**Institution:** Addis Ababa Science and Technology University (AASTU), Department of Software Engineering  
**Team:** Group 3  
**SCMP Reference:** `SCMP-LR-001` / `SCI-DOC-001`, Version 1.1  

## 1. Purpose

This document maps the approved Group 3 Software Configuration Management Plan (SCMP) to concrete repository practices, directories, naming conventions, and GitHub workflows in `legal-representation-platform`.

## 2. SCM Organization and Responsibilities (SCMP Section 4)

Group 3 members coordinate configuration management across the following SCMP roles:

| Role | Primary Responsibilities | Authority |
| --- | --- | --- |
| Project Manager / Team Lead | Coordinates tasks, tracks change requests, and enforces SCMP adherence. | Approves routine assignments; escalates major scope changes. |
| SCM Manager / Repository Maintainer | Maintains repository structure, branch rules, baselines, tags, and CI registers. | Manages repository settings, baselines, and release tags. |
| Developers | Implement approved changes on feature branches, write tests, and submit pull requests. | Commit to assigned feature branches; cannot bypass PR review rules. |
| QA / Tester | Verifies test coverage, executes verification checks, and validates release candidates. | Recommends acceptance or rejection based on verification evidence. |
| Requirements / Documentation Owner | Maintains SRS, architecture, SCMP records, and traceability. | Proposes and submits documentation updates for review. |
| Project Supervisor / Change Control Authority | Evaluates major scope, architecture, security, and academic deliverables. | Approves major changes and deliverable milestones. |

**Group 3 Members:** Abenezer Daniel (`ETS0059/15`), Abraham Sisay (`ETS0070/15`), Aelaf Anteneh (`ETS0102/15`), Abenezer Yirgalem (`ETS0052/15`), Yordanos Bekele (`ETS1368/13`).

## 3. Configuration Identification (SCMP Section 5)

Controlled artifacts follow the project identifier pattern `LR-CI-<CATEGORY>-<NUMBER>` defined in [naming-convention.md](../configuration/naming-convention.md) and tracked in [ci-inventory.md](../configuration/ci-inventory.md).

Core categories:
- `REQ`: Requirements (`docs/requirements/`)
- `ARC` / `DSN`: Architecture and design (`docs/design/`)
- `SRC`: Application source code (`src/app/`, `src/lib/`)
- `DB`: Prisma schema and migrations (`prisma/`)
- `TST`: Automated tests and test documentation (`tests/`, `docs/testing/`)
- `CFG`: Configuration files (`package.json`, `tsconfig.json`, `.env.example`, `.gitignore`)
- `BLD`: Build and CI workflows (`.github/workflows/`)
- `DOC`: Governance and project documentation (`README.md`, `CONTRIBUTING.md`, `CHANGELOG.md`, `docs/scmp/`, `docs/configuration/`)
- `REL`: Release documentation and records (`releases/`)

Approved snapshots are tracked as immutable Git tags (`baseline-v<version>` or `v<version>`).

## 4. Version Control and Branching Rules (SCMP Section 6)

- **`main`**: Protected stable branch containing only reviewed and verified changes. Direct pushes to `main` are prohibited during development.
- **Feature branches**: `feature/LR-<id>-<short-kebab-description>` originating from `main`.
- **Bugfix / Hotfix / Release branches**: `bugfix/LR-<id>-...`, `hotfix/LR-<id>-...`, `release/<version>`.
- **Commit messages**: Descriptive imperative messages prefixed with the Change Request / Issue ID, e.g. `LR-001: establish repository documentation structure`.
- **Pull Requests**: Every change must enter `main` through a Pull Request linked to a Change Request ID, verified by automated CI checks (`npm test`, `npm run lint`, `npm run build`), and peer-reviewed prior to merge.

## 5. Change Control and Status Accounting (SCMP Sections 7 & 8)

All repository changes follow the 8-step SCMP Section 7.3 workflow (Submit → Register → Assess → Decide → Implement → Verify → Merge and update → Close) and are recorded in:
- [Change Request Register](../configuration/change-request-register.md)
- [Baseline Register](../configuration/baseline-register.md)
- [Configuration Item Inventory](../configuration/ci-inventory.md)

## 6. Security and Privacy (SCMP Section 11.3)

- Never commit `.env`, `.env.local`, credentials, API keys, private keys, tokens, or real client/legal case data.
- Keep `node_modules/`, `.next/`, `generated/`, and `coverage/` excluded via `.gitignore`.
