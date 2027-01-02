# Release Register

**Project:** Online Platform for Finding and Managing Legal Representation in Addis Ababa  
**Configuration Item:** `LR-CI-REL-005`  
**Document Version:** `1.0.0`  
**Updated:** `2027-01-02`  
**SCMP Reference:** `SCMP-LR-001` / `SCI-DOC-001`, Version 1.1 — Section 8.2 (Baseline and Release Register) & Section 10 (Release Management)  

## Purpose

This register provides the authoritative mapping between published semantic release versions, their exact historical Git commits, associated configuration baselines, and included Change Requests (CRs).

## Registered Releases

| Release ID | Version | Release Name | Target Commit | Related Baseline | Included CRs | Status |
| --- | --- | --- | --- | --- | --- | --- |
| `LR-REL-1.0.0` | `v1.0.0` | Initial Working System | `71e9ecc2c90e0099f3520126e5169343c59449e8` (`71e9ecc`, PR `#1`) | Post-`baseline-v0.2.0` (`0cfffe4`) CI-stabilized foundation | None (PR `#1` CI/Prisma stabilization; precedes `LR-001`–`LR-003` and `CR-001`–`CR-003`) | Published ([v1.0.0](https://github.com/Abez132/legal-representation-platform/releases/tag/v1.0.0)) |
| `LR-REL-1.1.0` | `v1.1.0` | Change Request Implementations | `b02d0536dca6c058b4c3b6d2e2a987b296b6edbb` (`b02d053`, PR `#7`) | `BL2` (annotated tag `BL2`, same commit) | `CR-001`, `CR-002` *(plus prior repository setup PRs: `LR-001`, `LR-002`, `LR-003`, `LR-004`; `CR-003` **deferred/excluded**)* | Published ([v1.1.0](https://github.com/Abez132/legal-representation-platform/releases/tag/v1.1.0)) |

## Traceability & Notes

- **Commit vs. Documentation Date:** Target commits retain their original historical timestamps (`2026-11-08` for `v1.0.0` and `2026-12-21` for `v1.1.0`). Release documentation and tags were prepared on `2027-01-02`.
- **`CR-003` Status:** `CR-003` (Role-Based Authentication with `Auth.js` and PostgreSQL `ConsultationEnquiry` migrations) remains **deferred** pending Security Review and PostgreSQL environment provisioning and is **not** included in either release.
- **Post-`BL2` Changes Excluded from `v1.1.0`:** Commits after `b02d053` — PR `#8` (`d208495`, Delivery 4 PDF report), PR `#9` (`57d76b0`, landing page visual redesign with `public/images/`), PR `#10` (`d644020`, Delivery 5 baselines), and PR `#11` (`855f858`, Delivery 5 PDF report) — are not part of `v1.1.0`.
- **Historical Tags Preserved:** Existing baseline tags `BL1` (`fadfa47`), `baseline-v0.1.0` (`fadfa47`), `baseline-v0.2.0` (`0cfffe4`), and `BL2` (`b02d053`) remain unmodified.
- **GitHub Releases URL:** https://github.com/Abez132/legal-representation-platform/releases
