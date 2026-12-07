# Release Management Process and Configuration Audit Checklist

**Project:** Legal Representation Platform  
**Configuration Item:** `LR-CI-REL-001`  
**Document version:** 0.1.0  
**SCMP Reference:** Section 9 (Configuration Audits and Reviews) and Section 10 (Build, Release, and Deployment Management)  

## 1. Purpose

This guide defines the controlled release procedure, pre-release Functional and Physical Configuration Audit (FCA/PCA) checklist, and rollback guidance required before tagging or deploying a release of `legal-representation-platform`.

## 2. Release Process (SCMP Section 10.2)

1. **Confirm scope and version:** Agree on the target Semantic Version (`MAJOR.MINOR.PATCH`) and included Change Requests (`LR-XXX`).
2. **Verify acceptance criteria:** Confirm every included CR is linked, reviewed, and closed in the Change Request Register.
3. **Run automated verification:** Execute `npm ci`, `npm run db:generate`, `npm test`, `npm run lint`, `npx tsc --noEmit`, and `npm run build` cleanly.
4. **Complete configuration audits:** Execute the FCA and PCA checks below and resolve any release-blocking findings.
5. **Create tag and release record:** Tag the approved commit (`v<MAJOR.MINOR.PATCH>` or `baseline-v<MAJOR.MINOR.PATCH>`) and record release notes in `releases/` and `CHANGELOG.md`.
6. **Deploy and smoke-test:** Deploy to the target environment with protected environment variables (`.env` never committed) and verify `GET /api/health` returns `200 OK`.
7. **Rollback readiness:** If a critical defect is detected, roll back to the last known-good tagged release or issue an approved `hotfix/LR-<id>-...` branch.

## 3. Configuration Audit & Release Checklist (SCMP Section 9)

### Functional Configuration Audit (FCA)
- [ ] All included changes map to approved requirements or Change Requests (`LR-XXX`).
- [ ] Automated test suites (`npm test`) pass with zero skipped or failing checks.
- [ ] Code review approvals are recorded on all merged Pull Requests.

### Physical Configuration Audit (PCA)
- [ ] Source code (`src/`), database schema (`prisma/`), tests (`tests/`), and documentation (`docs/`, `CHANGELOG.md`) match the release commit.
- [ ] No secrets, `.env` files, private keys, tokens, `node_modules/`, or `.next/` build artifacts are committed.
- [ ] `package.json` and `package-lock.json` versions and dependencies are consistent and audited.
- [ ] Release record and rollback instructions are documented in `releases/`.
