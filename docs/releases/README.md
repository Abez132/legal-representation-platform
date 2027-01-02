# Release Management (Deliverable 6)

**Project:** Online Platform for Finding and Managing Legal Representation in Addis Ababa  
**Configuration Item:** `LR-CI-REL-002`  
**Document Version:** `1.0.0`  
**Institution:** Addis Ababa Science and Technology University (AASTU), Department of Software Engineering  
**Team:** Group 3  
**SCMP Reference:** `SCMP-LR-001` / `SCI-DOC-001`, Version 1.1 — Section 6.3 (Tagging & Versioning), Section 9 (Configuration Audits), and Section 10 (Build, Release, and Deployment Management)  

---

## 1. Purpose of Release Management

Release management ensures that every published version of `legal-representation-platform` is uniquely identified, traceable to an immutable Git commit, aligned with approved baselines and Change Requests (CRs), verified through automated quality gates, and accompanied by accurate release notes. In accordance with SCMP Section 10, releases separate validated deliverable snapshots from ongoing development work on feature branches and later documentation commits.

## 2. Release Identification and Versioning Policy

Releases use **Semantic Versioning** (`MAJOR.MINOR.PATCH`) prefixed with `v` for immutable annotated Git tags, matching `docs/configuration/naming-convention.md`:

| Segment | Increment When | Example |
| --- | --- | --- |
| `MAJOR` | First production-ready/initial working system release or incompatible breaking changes | `v1.0.0` |
| `MINOR` | Backward-compatible feature additions or approved Change Request implementations | `v1.1.0` |
| `PATCH` | Backward-compatible defect fixes or documentation-aligned maintenance patches | `v1.1.1` |

Rules:
- Release tags are **annotated** Git tags (`git tag -a v<MAJOR.MINOR.PATCH> <commit> -m "..."`) and must never be overwritten, moved, or deleted once published.
- Historical baseline tags (`BL1`, `BL2`, `baseline-v0.1.0`, `baseline-v0.2.0`) remain intact and distinct from release tags.
- A release tag must point directly to the verified historical commit containing that release's actual source tree — **not** to a later documentation commit that records the release.

## 3. Release Approval and Publication Procedure

Per SCMP Sections 9 and 10.2, each release follows this controlled workflow:

1. **Select target commit:** Inspect the Git commit graph (`git log --oneline --decorate --graph --all`) and confirm the exact historical commit representing the release scope.
2. **Check tag availability:** Verify the target tag name does not already exist locally or on `origin` (`git ls-remote --tags origin`).
3. **Inspect contents:** Verify included files, features, APIs, and Configuration Items using `git ls-tree -r --name-only <commit>` and `git diff`.
4. **Run verification gates:** Confirm automated checks pass — `npm test`, `npm run lint`, `npx tsc --noEmit`, `npm run build` — and review GitHub Actions `Validate project` CI results for the target commit.
5. **Complete audits (FCA/PCA):** Verify Functional Configuration Audit (CR traceability, passing tests) and Physical Configuration Audit (clean tree, no committed secrets, accurate release records) using `releases/release-process-and-checklist.md`.
6. **Prepare release documentation:** Author release notes in `docs/releases/v<version>-release-notes.md`, update `docs/releases/release-register.md`, and update `docs/configuration/ci-inventory.md` via a Pull Request from a feature branch.
7. **Create annotated tag & push:** Create `git tag -a v<version> <commit-hash> -m "..."` and push the tag to `origin`.
8. **Publish GitHub Release:** Publish the corresponding release entry under GitHub Releases using the exact tag, title, and verified release notes content.

## 4. Relationship Between Releases and Configuration Baselines

| Concept | Purpose | Tag Naming | Example |
| --- | --- | --- | --- |
| **Configuration Baseline** | Formal internal SCM snapshot used for change control, audits, and reproducibility. | `BL<n>` / `baseline-v<x.y.z>` | `BL1` (`fadfa47`), `baseline-v0.2.0` (`0cfffe4`), `BL2` (`b02d053`) |
| **Software Release** | Packaged, verified milestone version delivered with release notes and published on GitHub Releases. | `v<MAJOR.MINOR.PATCH>` | `v1.0.0` (`71e9ecc`), `v1.1.0` (`b02d053`) |

Why `v1.0.0` is **not** tagged on `BL1`:
- `BL1` (`fadfa47`) is the earliest documentation-only repository setup baseline (7 files under `docs/`; no application source code, `package.json`, or tests).
- `baseline-v0.2.0` (`0cfffe4`) introduced the Next.js foundation, but lacked `package-lock.json` and failed the GitHub Actions `validate` workflow (as did `9c42809`).
- `v1.0.0` (`71e9ecc`, PR `#1` merge) is the **first verified, CI-passing initial working system** on `main`.

Why `v1.1.0` **is** tagged on `BL2` (`b02d053`):
- `BL2` (`b02d053`, PR `#7` merge) is the exact approved working prototype baseline containing implemented Change Requests `CR-001` and `CR-002`, automated tests, and passing CI validation, while keeping deferred `CR-003` excluded.
- Later commits after `BL2` — such as PR `#8` (Delivery 4 PDF report), PR `#9` (`57d76b0`, landing page visual redesign), PR `#10` (Delivery 5 baselines), and PR `#11` (Delivery 5 PDF report) — are excluded from `v1.1.0` to preserve strict alignment with `BL2` and the implemented Change Requests.

## 5. Relationship Between Releases and Change Requests

- **`v1.0.0`** captures the initial working platform foundation (`PR #1`), establishing the baseline runtime before formal Delivery 3 (`LR-001`–`LR-003`) and Delivery 4 (`CR-001`–`CR-003`) changes.
- **`v1.1.0`** incorporates the completed repository-governance setup changes (`LR-001`, `LR-002`, `LR-003`, `LR-004`) and the approved, implemented Delivery 4 functional Change Requests (`CR-001` and `CR-002`).
- **`CR-003`** (Role-Based Authentication with `Auth.js` and PostgreSQL `ConsultationEnquiry` migrations) remains **Deferred / Not Implemented** and is explicitly excluded from both `v1.0.0` and `v1.1.0`.

## 6. Release History

| Version | Release Name | Target Commit | Commit Date | Publication Date | Status |
| --- | --- | --- | --- | --- | --- |
| `v1.0.0` | Initial Working System | `71e9ecc2c90e0099f3520126e5169343c59449e8` (`71e9ecc`) | `2026-11-08` | `2027-01-02` | Published ([GitHub Release](https://github.com/Abez132/legal-representation-platform/releases/tag/v1.0.0)) |
| `v1.1.0` | Change Request Implementations | `b02d0536dca6c058b4c3b6d2e2a987b296b6edbb` (`b02d053`) | `2026-12-21` | `2027-01-02` | Published ([GitHub Release](https://github.com/Abez132/legal-representation-platform/releases/tag/v1.1.0)) |

> **Note:** Earlier internal foundation records remain preserved under `releases/v0.2.0-release-record.md` and `releases/release-process-and-checklist.md` (`LR-CI-REL-001`).

## 7. GitHub Releases Location

- **Repository Releases Page:** https://github.com/Abez132/legal-representation-platform/releases
- **Release `v1.0.0` Notes:** [`v1.0.0-release-notes.md`](v1.0.0-release-notes.md)
- **Release `v1.1.0` Notes:** [`v1.1.0-release-notes.md`](v1.1.0-release-notes.md)
- **Release Register:** [`release-register.md`](release-register.md)
